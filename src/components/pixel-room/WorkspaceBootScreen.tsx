"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { logEvent } from "@/lib/logger";
import { preloadWorkspaceAssets } from "./roomRenderer";

interface WorkspaceBootScreenProps {
  onComplete: () => void;
}

const BOOT_SESSION_KEY = "ca_workspace_booted";
const TOTAL_SEGMENTS = 12;

interface BootLine {
  label: string;
  status: string;
  accentColor: string;
}

const BOOT_LINES: BootLine[] = [
  {
    label: "MOUNTING PIXEL WORKSPACE",
    status: "[OK]",
    accentColor: "#94a684",
  },
  {
    label: "STACK: REACT · LARAVEL · MYSQL · MQTT",
    status: "[OK]",
    accentColor: "#94a684",
  },
  {
    label: "LINKING INTERACTIVE OBJECTS",
    status: "[OK]",
    accentColor: "#94a684",
  },
  {
    label: "BREWING COFFEE",
    status: "[READY]",
    accentColor: "#f5b864",
  },
];

function markBootSession(): void {
  try {
    window.sessionStorage.setItem(BOOT_SESSION_KEY, "1");
  } catch (err) {
    logEvent("warn", "Unable to persist workspace boot session flag", {
      component: "WorkspaceBootScreen",
      action: "markBootSession",
      error: err instanceof Error ? err.message : "Storage unavailable",
    });
  }
}

function hasBootedThisSession(): boolean {
  try {
    return window.sessionStorage.getItem(BOOT_SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

export default function WorkspaceBootScreen({
  onComplete,
}: WorkspaceBootScreenProps) {
  const [visibleLines, setVisibleLines] = useState<number>(1);
  const [filledSegments, setFilledSegments] = useState<number>(3);
  const [exiting, setExiting] = useState<boolean>(false);
  const finishedRef = useRef<boolean>(false);

  const finishBoot = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    markBootSession();
    setFilledSegments(TOTAL_SEGMENTS);
    setVisibleLines(BOOT_LINES.length);
    setExiting(true);
    window.setTimeout(() => {
      onComplete();
    }, 240);
  }, [onComplete]);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const alreadyBooted = hasBootedThisSession();

    const assetsPromise = preloadWorkspaceAssets();

    if (alreadyBooted || reducedMotion) {
      assetsPromise.then(() => {
        if (!finishedRef.current) {
          finishedRef.current = true;
          markBootSession();
          onComplete();
        }
      });
      return;
    }

    const timers: number[] = [];
    let minBeatDone = false;
    let assetsDone = false;

    const tryComplete = () => {
      if (minBeatDone && assetsDone) {
        finishBoot();
      }
    };

    timers.push(
      window.setTimeout(() => {
        setVisibleLines(2);
        setFilledSegments(6);
      }, 320),
      window.setTimeout(() => {
        setVisibleLines(3);
        setFilledSegments(9);
      }, 640),
      window.setTimeout(() => {
        setVisibleLines(4);
        setFilledSegments(11);
      }, 940),
      window.setTimeout(() => {
        minBeatDone = true;
        tryComplete();
      }, 1220)
    );

    assetsPromise.then(() => {
      assetsDone = true;
      tryComplete();
    });

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [finishBoot, onComplete]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "Enter" || e.code === "Escape") {
        e.preventDefault();
        finishBoot();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [finishBoot]);

  const percent = Math.round((filledSegments / TOTAL_SEGMENTS) * 100);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Charles Angelo Cuizon developer workspace"
      onClick={finishBoot}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#060d10] p-4 transition-opacity duration-250 motion-reduce:transition-none cursor-pointer ${
        exiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div
        aria-hidden="true"
        className="crt-scanlines pointer-events-none fixed inset-0 z-10"
      />

      <div
        onClick={(e) => e.stopPropagation()}
        className="pixel-panel animate-crt-on relative z-20 w-full max-w-xl max-h-[92dvh] overflow-y-auto p-5 sm:p-7 space-y-5 text-slate-100 cursor-default"
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between gap-3 border-b-2 border-[#0d171c] pb-3">
          <div className="min-w-0">
            <p className="font-[family-name:var(--font-pixel)] text-[10px] sm:text-xs text-[#ffe29a] truncate">
              CA_OS v2.6 // {PORTFOLIO_PROFILE.fullName.toUpperCase()}
            </p>
            <p className="font-[family-name:var(--font-pixel-body)] text-base sm:text-lg text-[#94a684] leading-none mt-1">
              {PORTFOLIO_PROFILE.role}
            </p>
          </div>

          <button
            type="button"
            onClick={finishBoot}
            className="pixel-btn shrink-0 px-2.5 py-1.5 bg-[#1b3640] text-slate-100 hover:bg-[#254956] font-[family-name:var(--font-pixel)] text-[8px] sm:text-[9px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffe29a]"
          >
            SKIP
          </button>
        </div>

        {/* BIOS Boot Log */}
        <div className="bg-[#0c181d] border-2 border-[#214c54] p-3.5 sm:p-4 space-y-2.5 min-h-[132px]">
          {BOOT_LINES.slice(0, visibleLines).map((line) => (
            <div
              key={line.label}
              className="flex items-center justify-between gap-3 font-[family-name:var(--font-pixel-body)] text-base sm:text-lg leading-tight"
            >
              <span className="text-slate-200 truncate">
                <span className="text-[#94a684] mr-1.5">&gt;</span>
                {line.label}
              </span>
              <span
                className="font-[family-name:var(--font-pixel)] text-[8px] sm:text-[9px] shrink-0"
                style={{ color: line.accentColor }}
              >
                {line.status}
              </span>
            </div>
          ))}
        </div>

        {/* Chunky 8-Bit Segmented Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between font-[family-name:var(--font-pixel)] text-[8px] sm:text-[9px] text-slate-300">
            <span>INITIALIZING STUDIO</span>
            <span className="text-[#ffe29a]">{percent}%</span>
          </div>

          <div
            className="grid grid-cols-12 gap-1 p-1.5 bg-[#0c181d] border-2 border-[#0d171c]"
            aria-hidden="true"
          >
            {Array.from({ length: TOTAL_SEGMENTS }).map((_, idx) => {
              const active = idx < filledSegments;
              return (
                <div
                  key={idx}
                  className={`h-3 sm:h-4 transition-colors duration-150 motion-reduce:transition-none ${
                    active ? "bg-[#94a684]" : "bg-[#162a31]"
                  }`}
                />
              );
            })}
          </div>
        </div>

        <p className="text-center font-[family-name:var(--font-pixel-body)] text-sm sm:text-base text-slate-400">
          Click anywhere or press [SPACE] / [ENTER] to skip
        </p>
      </div>
    </div>
  );
}
