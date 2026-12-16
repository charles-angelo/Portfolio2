"use client";

import { useEffect, useState } from "react";
import {
  CONTACT_LINKS_DATA,
  EXPERIENCES_DATA,
  FEATURED_PROJECTS_DATA,
  PORTFOLIO_PROFILE,
  SKILL_CATEGORIES_DATA,
} from "@/data/portfolio";
import { RoomAmbiance, RoomSectionId } from "./roomData";
import { logEvent } from "@/lib/logger";

interface PixelPortfolioModalProps {
  section: RoomSectionId | null;
  ambiance: RoomAmbiance;
  onClose: () => void;
  onToggleAmbiance: () => void;
  onSwitchToClassic: () => void;
}

const SECTION_META: Record<
  RoomSectionId,
  { title: string; subtitle: string; iconLabel: string }
> = {
  about: {
    title: "ABOUT CHARLES",
    subtitle: "Workspace Shelf • Professional Summary",
    iconLabel: "BIO",
  },
  skills: {
    title: "TECH BOOKSHELF",
    subtitle: "Languages, Frameworks, Databases & Tools",
    iconLabel: "STACK",
  },
  experience: {
    title: "CAREER WHITEBOARD",
    subtitle: "Work Experience & Delivered Systems",
    iconLabel: "XP",
  },
  projects: {
    title: "FEATURED PROJECTS",
    subtitle: "Triple-Monitor Showcase • Live Deployments",
    iconLabel: "SHIP",
  },
  contact: {
    title: "CONTACT TERMINAL",
    subtitle: "Email, GitHub & Social Channels",
    iconLabel: "MAIL",
  },
  availability: {
    title: "WINDOW & STATUS",
    subtitle: "Current Availability & Studio Ambiance",
    iconLabel: "LIVE",
  },
  bed: {
    title: "COZY REST CORNER",
    subtitle: "Quick Bio & Studio Ambiance",
    iconLabel: "ZZZ",
  },
};

export default function PixelPortfolioModal({
  section,
  ambiance,
  onClose,
  onToggleAmbiance,
  onSwitchToClassic,
}: PixelPortfolioModalProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copyError, setCopyError] = useState<string | null>(null);

  useEffect(() => {
    if (!section) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [section, onClose]);

  if (!section) return null;

  const meta = SECTION_META[section];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopiedEmail(true);
      setCopyError(null);
      logEvent("info", "Email copied from pixel contact modal", {
        component: "PixelPortfolioModal",
        action: "copyEmail",
      });
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Clipboard unavailable";
      setCopyError("Could not access clipboard — please use the email link.");
      logEvent("error", "Failed to copy email address", {
        component: "PixelPortfolioModal",
        action: "copyEmail",
        error: msg,
      });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 sm:p-6 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pixel-modal-title"
      onClick={onClose}
    >
      <div
        className="pixel-panel w-full max-w-3xl max-h-[86vh] flex flex-col text-slate-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#102026] border-b-2 border-[#0d171c]">
          <div className="flex items-center gap-3 min-w-0">
            <span className="px-2 py-1 bg-[#94a684] text-[#0d171c] font-[family-name:var(--font-pixel)] text-[9px] shrink-0">
              {meta.iconLabel}
            </span>
            <div className="min-w-0">
              <h2
                id="pixel-modal-title"
                className="font-[family-name:var(--font-pixel)] text-xs sm:text-sm text-[#ffe29a] truncate"
              >
                {meta.title}
              </h2>
              <p className="font-[family-name:var(--font-pixel-body)] text-base sm:text-lg text-slate-300 leading-none mt-1 truncate">
                {meta.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="pixel-btn px-3 py-1.5 bg-[#e47b5d] text-[#0d171c] font-[family-name:var(--font-pixel)] text-[10px] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffe29a] cursor-pointer"
            aria-label="Close modal"
          >
            X
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 font-sans">
          {section === "about" && (
            <div className="space-y-4">
              <div className="p-4 bg-[#102026] border-2 border-[#286b75]">
                <p className="font-[family-name:var(--font-pixel)] text-xs text-[#94a684] mb-2">
                  {PORTFOLIO_PROFILE.fullName}
                </p>
                <p className="text-sm font-semibold text-[#ffe29a] mb-3">
                  {PORTFOLIO_PROFILE.role}
                </p>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  {PORTFOLIO_PROFILE.headline}
                </p>
              </div>
              <div className="p-4 bg-[#1d3942] border-2 border-[#0d171c]">
                <h3 className="font-[family-name:var(--font-pixel)] text-[10px] text-[#f5b864] mb-2">
                  SUMMARY
                </h3>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed italic">
                  &quot;{PORTFOLIO_PROFILE.summary}&quot;
                </p>
              </div>
            </div>
          )}

          {section === "skills" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SKILL_CATEGORIES_DATA.map((cat) => (
                <div
                  key={cat.id}
                  className="p-4 bg-[#102026] border-2 border-[#286b75] flex flex-col gap-3"
                >
                  <div>
                    <h3 className="font-[family-name:var(--font-pixel)] text-[10px] text-[#ffe29a]">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      {cat.desc}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.items.map((item) => (
                      <span
                        key={item.name}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#1b3640] border border-[#2f6973] text-xs font-semibold text-slate-100"
                      >
                        <span
                          className="w-2 h-2 inline-block shrink-0"
                          style={{ backgroundColor: item.color }}
                          aria-hidden="true"
                        />
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {section === "experience" && (
            <div className="space-y-4">
              {EXPERIENCES_DATA.map((exp, idx) => (
                <div
                  key={`${exp.company}-${idx}`}
                  className="p-4 bg-[#102026] border-2 border-[#286b75] space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-semibold text-[#94a684]">
                        {exp.company}
                      </p>
                    </div>
                    <span
                      className={`px-2.5 py-1 font-[family-name:var(--font-pixel)] text-[9px] border ${
                        exp.current
                          ? "bg-[#94a684] text-[#0d171c] border-[#0d171c]"
                          : "bg-[#1b3640] text-slate-200 border-[#2f6973]"
                      }`}
                    >
                      {exp.period}
                    </span>
                  </div>

                  <ul className="space-y-1.5 text-sm text-slate-200 leading-relaxed">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="text-[#94a684] font-bold">&gt;</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.projects && exp.projects.length > 0 && (
                    <div className="pt-2 border-t border-[#214c54]">
                      <p className="font-[family-name:var(--font-pixel)] text-[8px] text-slate-300 mb-2">
                        KEY PROJECTS DELIVERED
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {exp.projects.map((proj) =>
                          proj.url ? (
                            <a
                              key={proj.name}
                              href={proj.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="pixel-btn px-2.5 py-1 bg-[#1e424c] hover:bg-[#94a684] hover:text-[#0d171c] text-xs font-semibold text-slate-100"
                            >
                              {proj.name} ↗
                            </a>
                          ) : (
                            <span
                              key={proj.name}
                              className="px-2.5 py-1 bg-[#162d35] border border-[#244e57] text-xs text-slate-300"
                            >
                              {proj.name}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {section === "projects" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {FEATURED_PROJECTS_DATA.map((proj) => (
                <div
                  key={proj.id}
                  className="p-4 bg-[#102026] border-2 border-[#286b75] flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <span
                      className="inline-block px-2 py-0.5 font-[family-name:var(--font-pixel)] text-[8px] text-[#0d171c]"
                      style={{ backgroundColor: proj.accentColor }}
                    >
                      {proj.subtitle}
                    </span>
                    <h3 className="text-lg font-bold text-white">{proj.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {proj.description}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {proj.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 bg-[#1b3640] border border-[#2f6973] text-xs font-semibold text-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pixel-btn inline-flex items-center justify-center w-full py-2 bg-[#94a684] text-[#0d171c] font-[family-name:var(--font-pixel)] text-[10px]"
                    >
                      OPEN LIVE PROJECT ↗
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}

          {section === "contact" && (
            <div className="space-y-4">
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {PORTFOLIO_PROFILE.availability}
              </p>

              <div className="space-y-2.5">
                {CONTACT_LINKS_DATA.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 p-3.5 bg-[#102026] border-2 border-[#286b75] hover:border-[#94a684] transition-colors"
                  >
                    <div>
                      <span className="block font-[family-name:var(--font-pixel)] text-[8px] text-[#94a684]">
                        {item.label}
                      </span>
                      <span className="text-sm sm:text-base font-semibold text-white break-all">
                        {item.value}
                      </span>
                    </div>
                    <span className="font-[family-name:var(--font-pixel)] text-[9px] text-[#ffe29a] shrink-0">
                      OPEN ↗
                    </span>
                  </a>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="pixel-btn px-4 py-2.5 bg-[#f5b864] text-[#0d171c] font-[family-name:var(--font-pixel)] text-[10px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {copiedEmail ? "EMAIL COPIED!" : "COPY EMAIL ADDRESS"}
                </button>
                {copyError && (
                  <p className="text-xs text-[#e47b5d]" role="status">
                    {copyError}
                  </p>
                )}
              </div>
            </div>
          )}

          {section === "availability" && (
            <div className="space-y-4">
              <div className="p-4 bg-[#102026] border-2 border-[#286b75] space-y-2">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#94a684] text-[#0d171c] font-[family-name:var(--font-pixel)] text-[9px]">
                  OPEN TO WORK
                </div>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed pt-1">
                  {PORTFOLIO_PROFILE.availability}
                </p>
              </div>
              <div className="p-4 bg-[#102026] border-2 border-[#286b75] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-[family-name:var(--font-pixel)] text-[10px] text-[#ffe29a]">
                    WINDOW AMBIANCE
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">
                    Current view: {ambiance === "sunset" ? "Manila Sunset" : "Rainy Night"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onToggleAmbiance}
                  className="pixel-btn px-4 py-2 bg-[#51789c] text-white font-[family-name:var(--font-pixel)] text-[9px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffe29a]"
                >
                  SWITCH TO {ambiance === "sunset" ? "RAINY NIGHT" : "SUNSET"}
                </button>
              </div>
            </div>
          )}

          {section === "bed" && (
            <div className="space-y-4">
              <div className="p-4 bg-[#102026] border-2 border-[#286b75] space-y-2">
                <h3 className="font-[family-name:var(--font-pixel)] text-[10px] text-[#f4a68e]">
                  COZY DEV BREAK
                </h3>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  {PORTFOLIO_PROFILE.summary}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onToggleAmbiance}
                  className="pixel-btn px-4 py-2.5 bg-[#51789c] text-white font-[family-name:var(--font-pixel)] text-[9px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffe29a]"
                >
                  SWITCH TO {ambiance === "sunset" ? "RAINY NIGHT" : "SUNSET"}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="pixel-btn px-4 py-2.5 bg-[#94a684] text-[#0d171c] font-[family-name:var(--font-pixel)] text-[9px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffe29a]"
                >
                  BACK TO WORKSPACE
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#102026] border-t-2 border-[#0d171c]">
          <span className="font-[family-name:var(--font-pixel-body)] text-base text-slate-300">
            Press [ESC] to return to room
          </span>
          <button
            type="button"
            onClick={onSwitchToClassic}
            className="pixel-btn px-3 py-1.5 bg-[#1e424c] text-[#ffe29a] font-[family-name:var(--font-pixel)] text-[9px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffe29a]"
          >
            OPEN CLASSIC PAGE VIEW ↗
          </button>
        </div>
      </div>
    </div>
  );
}
