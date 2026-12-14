"use client";

interface BeamTrack {
  id: string;
  axis: "x" | "y";
  offsetPx: number;
  lengthPx: number;
  durationSec: number;
  delaySec: number;
  tone: "secondary" | "sage" | "primary";
  desktopOnly?: boolean;
}

const BEAM_TRACKS: BeamTrack[] = [
  // Horizontal beams aligned to 64px grid rows
  { id: "hx-1", axis: "x", offsetPx: 128, lengthPx: 180, durationSec: 11, delaySec: -2, tone: "secondary" },
  { id: "hx-2", axis: "x", offsetPx: 256, lengthPx: 220, durationSec: 14, delaySec: -8, tone: "primary" },
  { id: "hx-3", axis: "x", offsetPx: 448, lengthPx: 160, durationSec: 9.5, delaySec: -4, tone: "sage" },
  { id: "hx-4", axis: "x", offsetPx: 640, lengthPx: 240, durationSec: 13, delaySec: -10, tone: "secondary", desktopOnly: true },
  { id: "hx-5", axis: "x", offsetPx: 832, lengthPx: 190, durationSec: 12, delaySec: -6, tone: "primary", desktopOnly: true },

  // Vertical beams aligned to 64px grid columns
  { id: "vy-1", axis: "y", offsetPx: 64, lengthPx: 170, durationSec: 10.5, delaySec: -3, tone: "secondary" },
  { id: "vy-2", axis: "y", offsetPx: 192, lengthPx: 210, durationSec: 13.5, delaySec: -9, tone: "sage" },
  { id: "vy-3", axis: "y", offsetPx: 320, lengthPx: 160, durationSec: 11.5, delaySec: -5, tone: "primary" },
  { id: "vy-4", axis: "y", offsetPx: 576, lengthPx: 220, durationSec: 12.5, delaySec: -7, tone: "secondary", desktopOnly: true },
  { id: "vy-5", axis: "y", offsetPx: 832, lengthPx: 180, durationSec: 10, delaySec: -1, tone: "sage", desktopOnly: true },
  { id: "vy-6", axis: "y", offsetPx: 1088, lengthPx: 230, durationSec: 14.5, delaySec: -11, tone: "primary", desktopOnly: true },
  { id: "vy-7", axis: "y", offsetPx: 1280, lengthPx: 190, durationSec: 11, delaySec: -6, tone: "secondary", desktopOnly: true },
];

const TONE_GRADIENTS: Record<BeamTrack["tone"], { x: string; y: string }> = {
  secondary: {
    x: "bg-gradient-to-r from-transparent via-secondary/75 dark:via-secondary/80 to-transparent",
    y: "bg-gradient-to-b from-transparent via-secondary/75 dark:via-secondary/80 to-transparent",
  },
  sage: {
    x: "bg-gradient-to-r from-transparent via-accent-sage/70 dark:via-accent-sage/75 to-transparent",
    y: "bg-gradient-to-b from-transparent via-accent-sage/70 dark:via-accent-sage/75 to-transparent",
  },
  primary: {
    x: "bg-gradient-to-r from-transparent via-primary/60 dark:via-primary/70 to-transparent",
    y: "bg-gradient-to-b from-transparent via-primary/60 dark:via-primary/70 to-transparent",
  },
};

/**
 * Fixed architectural grid with GPU-composited light beams gliding along
 * grid tracks behind the page content.
 */
export default function MovingLinesBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
    >
      {/* Subtle Architectural Grid */}
      <div className="absolute inset-0 bg-arch-grid" />

      {/* Traveling Light Beams */}
      <div className="absolute inset-0">
        {BEAM_TRACKS.map((beam) => {
          const isHorizontal = beam.axis === "x";
          return (
            <span
              key={beam.id}
              className={`absolute left-0 top-0 rounded-full ${
                isHorizontal ? "h-[1.5px] animate-beam-x" : "w-[1.5px] animate-beam-y"
              } ${TONE_GRADIENTS[beam.tone][beam.axis]} ${
                beam.desktopOnly ? "hidden md:block" : "block"
              }`}
              style={{
                ...(isHorizontal
                  ? { top: `${beam.offsetPx}px`, width: `${beam.lengthPx}px` }
                  : { left: `${beam.offsetPx}px`, height: `${beam.lengthPx}px` }),
                animationDuration: `${beam.durationSec}s`,
                animationDelay: `${beam.delaySec}s`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
