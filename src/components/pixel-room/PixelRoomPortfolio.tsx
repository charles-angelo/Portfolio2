"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { logEvent } from "@/lib/logger";
import CharacterDialogueModal from "./CharacterDialogueModal";
import {
  CharacterActivity,
  CharacterState,
  createInitialCharacterState,
  getActivityStatusLabel,
  tickCharacterAI,
} from "./characterAI";
import PixelPortfolioModal from "./PixelPortfolioModal";
import {
  ROOM_HEIGHT,
  ROOM_WIDTH,
  RoomAmbiance,
  RoomHotspot,
  RoomSectionId,
} from "./roomData";
import { renderPixelRoom } from "./roomRenderer";
import { soundFx } from "./soundFx";
import WorkspaceBootScreen from "./WorkspaceBootScreen";
import WorkspaceSvgOverlay from "./WorkspaceSvgOverlay";

interface PixelRoomPortfolioProps {
  onSwitchToClassic: () => void;
}

const DOCK_ITEMS: { id: RoomSectionId; label: string }[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
  { id: "availability", label: "Status" },
];

export default function PixelRoomPortfolio({
  onSwitchToClassic,
}: PixelRoomPortfolioProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const charStateRef = useRef<CharacterState>(createInitialCharacterState());
  const hoveredCharRef = useRef<boolean>(false);

  const [activeSection, setActiveSection] = useState<RoomSectionId | null>(null);
  const [dialogueOpen, setDialogueOpen] = useState(false);
  const [hoveredHotspot, setHoveredHotspot] = useState<RoomHotspot | null>(null);
  const [hoveredCharacter, setHoveredCharacter] = useState(false);
  const [ambiance, setAmbiance] = useState<RoomAmbiance>("sunset");
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [activityLabel, setActivityLabel] = useState<string>(
    getActivityStatusLabel("coding")
  );
  const [currentActivity, setCurrentActivity] =
    useState<CharacterActivity>("coding");
  const [canvasError, setCanvasError] = useState<string | null>(null);
  const [bootComplete, setBootComplete] = useState<boolean>(false);

  const ambianceRef = useRef<RoomAmbiance>(ambiance);
  const modalOpenRef = useRef<boolean>(false);
  const bootCompleteRef = useRef<boolean>(bootComplete);

  useEffect(() => {
    ambianceRef.current = ambiance;
    modalOpenRef.current = activeSection !== null || dialogueOpen;
    bootCompleteRef.current = bootComplete;
  }, [ambiance, activeSection, dialogueOpen, bootComplete]);

  const handleOpenSection = useCallback((id: RoomSectionId) => {
    soundFx.play("open");
    hoveredCharRef.current = false;
    setHoveredCharacter(false);
    setHoveredHotspot(null);
    setDialogueOpen(false);
    setActiveSection(id);
    logEvent("info", "Opened pixel workspace section", {
      component: "PixelRoomPortfolio",
      action: "openSection",
      sectionId: id,
    });
  }, []);

  const handleSelectHotspot = useCallback(
    (hotspot: RoomHotspot) => {
      if (hotspot.externalUrl) {
        soundFx.play("open");
        hoveredCharRef.current = false;
        setHoveredCharacter(false);
        setHoveredHotspot(null);
        logEvent("info", "Opened external hotspot link", {
          component: "PixelRoomPortfolio",
          action: "openExternalLink",
          hotspotKey: hotspot.key,
          url: hotspot.externalUrl,
        });
        return;
      }
      handleOpenSection(hotspot.id);
    },
    [handleOpenSection]
  );

  const handleOpenDialogue = useCallback(() => {
    soundFx.play("talk");
    hoveredCharRef.current = false;
    setHoveredCharacter(false);
    setHoveredHotspot(null);
    setActiveSection(null);
    charStateRef.current = {
      ...charStateRef.current,
      activity: "chatting",
      manualPaused: true,
      speechBubble: "Hey! Ask me anything!",
      speechTimer: 3,
    };
    setCurrentActivity("chatting");
    setActivityLabel(getActivityStatusLabel("chatting"));
    setDialogueOpen(true);
  }, []);

  const handleCloseModals = useCallback(() => {
    soundFx.play("close");
    setActiveSection(null);
    setDialogueOpen(false);
    charStateRef.current = {
      ...charStateRef.current,
      activity: "coding",
      manualPaused: false,
      stateTimer: 0,
    };
  }, []);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundFx.setEnabled(next);
    if (next) {
      soundFx.play("open");
    }
  };

  const handleToggleAmbiance = () => {
    soundFx.play("action");
    setAmbiance((prev) => (prev === "sunset" ? "rainy_night" : "sunset"));
  };

  const handleHoverHotspot = useCallback((hotspot: RoomHotspot | null) => {
    setHoveredHotspot((prev) => {
      if (hotspot && prev?.key !== hotspot.key) {
        soundFx.play("hover");
      }
      return hotspot;
    });
  }, []);

  const handleHoverCharacter = useCallback((hovered: boolean) => {
    hoveredCharRef.current = hovered;
    setHoveredCharacter((prev) => {
      if (hovered && !prev) {
        soundFx.play("hover");
      }
      return hovered;
    });
  }, []);

  // Main Canvas Animation Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      logEvent("error", "Failed to acquire 2D canvas context", {
        component: "PixelRoomPortfolio",
        action: "initCanvas",
      });
      queueMicrotask(() => {
        setCanvasError("2D Canvas rendering is unavailable in this browser.");
      });
      return;
    }

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = reducedMotionQuery.matches;
    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
    };
    reducedMotionQuery.addEventListener("change", handleMotionChange);

    let rafId = 0;
    let lastTime = performance.now();
    let elapsedSec = 0;
    let lastUiSync = 0;

    const frame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsedSec += dt;

      if (!modalOpenRef.current) {
        charStateRef.current = tickCharacterAI(charStateRef.current, dt);
      }

      if (elapsedSec - lastUiSync > 0.25) {
        lastUiSync = elapsedSec;
        const nextAct = charStateRef.current.activity;
        setCurrentActivity((prev) => (prev === nextAct ? prev : nextAct));
        setActivityLabel(getActivityStatusLabel(nextAct));
      }

      renderPixelRoom(ctx, {
        character: charStateRef.current,
        hoveredCharacter: hoveredCharRef.current,
        ambiance: ambianceRef.current,
        timeSec: elapsedSec,
        reducedMotion,
      });

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      reducedMotionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  // Keyboard Shortcuts (E to Talk / C for Classic View)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) {
        return;
      }

      if (e.code === "KeyE" && bootCompleteRef.current && !modalOpenRef.current) {
        e.preventDefault();
        handleOpenDialogue();
      }

      if (e.code === "KeyC" && bootCompleteRef.current && !modalOpenRef.current) {
        onSwitchToClassic();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [handleOpenDialogue, onSwitchToClassic]);

  const handleBootComplete = useCallback(() => {
    setBootComplete(true);
  }, []);

  return (
    <div className="min-h-dvh w-full bg-[#0b171c] text-slate-100 flex flex-col justify-between p-2 sm:p-4 lg:p-5 select-none">
      {!bootComplete && <WorkspaceBootScreen onComplete={handleBootComplete} />}
      {/* Top Pixel HUD Bar */}
      <header className="w-full max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2 pb-2 sm:pb-3">
        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 bg-[#162a31] border-2 border-[#0d171c] shadow-[0_3px_0_#070e11]">
            <span className="font-[family-name:var(--font-pixel)] text-[10px] sm:text-xs text-[#ffe29a]">
              {PORTFOLIO_PROFILE.monogram}
            </span>
          </div>
          <div>
            <h1 className="font-[family-name:var(--font-pixel)] text-[10px] sm:text-xs text-white leading-tight">
              {PORTFOLIO_PROFILE.fullName.toUpperCase()}
            </h1>
            <p className="font-[family-name:var(--font-pixel-body)] text-base sm:text-lg text-[#94a684] leading-none">
              {PORTFOLIO_PROFILE.role} • Workspace Mode
            </p>
          </div>
        </div>

        {/* Live Status Pill */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-[#12242b] border-2 border-[#23545e]">
          <span className="w-2 h-2 bg-[#94a684] animate-pulse" aria-hidden="true" />
          <span className="font-[family-name:var(--font-pixel)] text-[9px] text-slate-200">
            CHARLES: {activityLabel}
          </span>
        </div>

        {/* Right HUD Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleToggleAmbiance}
            className="pixel-btn px-2.5 py-1.5 bg-[#1b3640] text-slate-100 font-[family-name:var(--font-pixel)] text-[8px] sm:text-[9px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffe29a]"
            aria-label={`Switch room ambiance, currently ${ambiance}`}
          >
            {ambiance === "sunset" ? "SUNSET" : "NIGHT"}
          </button>

          <button
            type="button"
            onClick={handleToggleSound}
            className={`pixel-btn px-2.5 py-1.5 font-[family-name:var(--font-pixel)] text-[8px] sm:text-[9px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffe29a] ${
              soundEnabled
                ? "bg-[#94a684] text-[#0d171c]"
                : "bg-[#1b3640] text-slate-300"
            }`}
            aria-pressed={soundEnabled}
          >
            SFX: {soundEnabled ? "ON" : "OFF"}
          </button>

          <button
            type="button"
            onClick={onSwitchToClassic}
            className="pixel-btn px-3 py-1.5 bg-[#f5b864] text-[#0d171c] font-[family-name:var(--font-pixel)] text-[8px] sm:text-[9px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            CLASSIC VIEW ↗
          </button>
        </div>
      </header>

      {/* Main 2D Pixel Art Workspace Viewport */}
      <main className="w-full max-w-6xl mx-auto flex-1 flex flex-col items-center justify-center my-1">
        {canvasError ? (
          <div className="pixel-panel p-6 max-w-md text-center space-y-4">
            <p className="font-[family-name:var(--font-pixel)] text-xs text-[#e47b5d]">
              PIXEL WORKSPACE UNAVAILABLE
            </p>
            <p className="text-sm text-slate-200">{canvasError}</p>
            <button
              type="button"
              onClick={onSwitchToClassic}
              className="pixel-btn px-4 py-2 bg-[#94a684] text-[#0d171c] font-[family-name:var(--font-pixel)] text-[10px] cursor-pointer"
            >
              OPEN CLASSIC PORTFOLIO
            </button>
          </div>
        ) : (
          <div className="relative w-full max-w-[calc(72dvh*16/9)] mx-auto aspect-video bg-[#0f2329] border-4 border-[#071014] shadow-[0_12px_0_#060d10] overflow-hidden">
            <canvas
              ref={canvasRef}
              width={ROOM_WIDTH}
              height={ROOM_HEIGHT}
              className="w-full h-full block pixelated"
              aria-hidden="true"
            />

            <WorkspaceSvgOverlay
              hoveredHotspot={hoveredHotspot}
              hoveredCharacter={hoveredCharacter}
              onHoverHotspot={handleHoverHotspot}
              onHoverCharacter={handleHoverCharacter}
              onSelectHotspot={handleSelectHotspot}
              onSelectCharacter={handleOpenDialogue}
            />
          </div>
        )}
      </main>

      {/* Bottom Accessible Quick-Inspect Dock */}
      <footer className="w-full max-w-6xl mx-auto pt-2 sm:pt-3 space-y-2">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={handleOpenDialogue}
            className="pixel-btn px-3 py-2 bg-[#e47b5d] text-[#0d171c] font-[family-name:var(--font-pixel)] text-[9px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffe29a]"
          >
            TALK TO CHARLES
          </button>

          {DOCK_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleOpenSection(item.id)}
              className={`pixel-btn px-3 py-2 font-[family-name:var(--font-pixel)] text-[9px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffe29a] ${
                activeSection === item.id || hoveredHotspot?.id === item.id
                  ? "bg-[#94a684] text-[#0d171c]"
                  : "bg-[#162a31] text-slate-100 hover:bg-[#1f3b45]"
              }`}
            >
              {item.label.toUpperCase()}
            </button>
          ))}
        </div>

        <p className="text-center font-[family-name:var(--font-pixel-body)] text-sm sm:text-base text-slate-400">
          <span className="sm:hidden">
            Tap any object, Charles, or button below to explore
          </span>
          <span className="hidden sm:inline">
            Click any object in the workspace or Charles to interact • [E] Talk to Charles • [C] Classic View
          </span>
        </p>
      </footer>

      {/* Modals */}
      <PixelPortfolioModal
        section={activeSection}
        ambiance={ambiance}
        onClose={handleCloseModals}
        onToggleAmbiance={handleToggleAmbiance}
        onSwitchToClassic={onSwitchToClassic}
      />

      {dialogueOpen && (
        <CharacterDialogueModal
          open={dialogueOpen}
          currentActivity={currentActivity}
          onClose={handleCloseModals}
          onOpenSection={handleOpenSection}
          onSwitchToClassic={onSwitchToClassic}
        />
      )}
    </div>
  );
}
