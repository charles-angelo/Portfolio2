"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { CharacterActivity } from "./characterAI";
import { RoomSectionId } from "./roomData";

interface CharacterDialogueModalProps {
  open: boolean;
  currentActivity: CharacterActivity;
  onClose: () => void;
  onOpenSection: (section: RoomSectionId) => void;
  onSwitchToClassic: () => void;
}

type DialogueTopic = "greeting" | "about" | "work" | "hire";

const DIALOGUE_TEXT: Record<DialogueTopic, string> = {
  greeting:
    "Hey there! I'm Charles Angelo Cuizon. Welcome to my workspace! Click any monitor, whiteboard, bookshelf, phone, or window in the room to explore my projects, skills, and experience.",
  about:
    "I'm a BSIT graduate and Full Stack Web Developer focused on React, Laravel, and MySQL. Right now I maintain and scale ManPro Payroll HRMS.",
  work:
    "I've built multi-tenant enterprise payroll systems at Infinity Hub, shipped 8+ Laravel & Blade websites at R Web Solutions, and engineered a real-time MQTT GPS vehicle tracker.",
  hire:
    "Yes! I'm currently open to freelance opportunities and full-time developer roles. Check my Contact Terminal or switch to Classic View to grab my links.",
};

export default function CharacterDialogueModal({
  open,
  currentActivity,
  onClose,
  onOpenSection,
  onSwitchToClassic,
}: CharacterDialogueModalProps) {
  const [topic, setTopic] = useState<DialogueTopic>("greeting");

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/65 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="charles-dialogue-title"
      onClick={onClose}
    >
      <div
        className="pixel-panel w-full max-w-2xl max-h-[88dvh] overflow-y-auto p-4 sm:p-5 text-slate-100 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Row: Portrait + Speech */}
        <div className="flex flex-col sm:flex-row gap-4 items-start">
          <div className="shrink-0 border-2 border-[#0d171c] bg-[#102026] p-1">
            <Image
              src="/img/sprites/charles-portrait.png"
              alt="Pixel portrait of Charles Angelo Cuizon"
              width={80}
              height={80}
              className="w-20 h-20 pixelated block"
              unoptimized
            />
          </div>

          <div className="flex-1 min-w-0 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2
                  id="charles-dialogue-title"
                  className="font-[family-name:var(--font-pixel)] text-xs text-[#ffe29a]"
                >
                  {PORTFOLIO_PROFILE.firstName.toUpperCase()}
                </h2>
                <p className="font-[family-name:var(--font-pixel-body)] text-base text-[#94a684] leading-none mt-1">
                  {PORTFOLIO_PROFILE.role} • {currentActivity.replace("_", " ")}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="pixel-btn px-2.5 py-1 bg-[#e47b5d] text-[#0d171c] font-[family-name:var(--font-pixel)] text-[9px] cursor-pointer"
                aria-label="Close dialogue"
              >
                X
              </button>
            </div>

            <div className="p-3 bg-[#102026] border-2 border-[#286b75] min-h-[72px]">
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                {DIALOGUE_TEXT[topic]}
              </p>
            </div>
          </div>
        </div>

        {/* Chat Topics */}
        <div className="space-y-2">
          <p className="font-[family-name:var(--font-pixel)] text-[8px] text-slate-300">
            ASK CHARLES:
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTopic("about")}
              className="pixel-btn px-3 py-1.5 bg-[#1e424c] text-xs font-semibold text-white cursor-pointer"
            >
              Who are you?
            </button>
            <button
              type="button"
              onClick={() => setTopic("work")}
              className="pixel-btn px-3 py-1.5 bg-[#1e424c] text-xs font-semibold text-white cursor-pointer"
            >
              What have you built?
            </button>
            <button
              type="button"
              onClick={() => setTopic("hire")}
              className="pixel-btn px-3 py-1.5 bg-[#1e424c] text-xs font-semibold text-white cursor-pointer"
            >
              Are you open to hire?
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenSection("contact");
              }}
              className="pixel-btn px-3 py-1.5 bg-[#f5b864] text-[#0d171c] text-xs font-bold cursor-pointer"
            >
              Open Contact Links
            </button>
          </div>
        </div>

        {/* Quick Jump Sections */}
        <div className="pt-2 border-t-2 border-[#0d171c] space-y-2">
          <p className="font-[family-name:var(--font-pixel)] text-[8px] text-[#94a684]">
            EXPLORE WORKSPACE SECTIONS:
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenSection("projects");
              }}
              className="pixel-btn px-3 py-1.5 bg-[#94a684] text-[#0d171c] font-[family-name:var(--font-pixel)] text-[8px] cursor-pointer"
            >
              FEATURED PROJECTS
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenSection("experience");
              }}
              className="pixel-btn px-3 py-1.5 bg-[#e47b5d] text-[#0d171c] font-[family-name:var(--font-pixel)] text-[8px] cursor-pointer"
            >
              CAREER WHITEBOARD
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenSection("skills");
              }}
              className="pixel-btn px-3 py-1.5 bg-[#51789c] text-white font-[family-name:var(--font-pixel)] text-[8px] cursor-pointer"
            >
              TECH BOOKSHELF
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenSection("availability");
              }}
              className="pixel-btn px-3 py-1.5 bg-[#364d59] text-white font-[family-name:var(--font-pixel)] text-[8px] cursor-pointer"
            >
              WINDOW &amp; STATUS
            </button>
            <button
              type="button"
              onClick={onSwitchToClassic}
              className="pixel-btn px-3 py-1.5 bg-[#102026] text-[#ffe29a] font-[family-name:var(--font-pixel)] text-[8px] cursor-pointer ml-auto"
            >
              CLASSIC VIEW ↗
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
