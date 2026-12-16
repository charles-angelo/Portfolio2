import { CharacterState } from "./characterAI";
import {
  CHARLES_SPEECH_ANCHOR,
  ROOM_HEIGHT,
  ROOM_WIDTH,
  RoomAmbiance,
} from "./roomData";
import { drawSpeechBubble } from "./sprites";
import { logEvent } from "@/lib/logger";

export interface RenderRoomOptions {
  character: CharacterState;
  hoveredCharacter: boolean;
  ambiance: RoomAmbiance;
  timeSec: number;
  reducedMotion: boolean;
}

const WORKSPACE_BG_SRC = "/img/pixel-workspace.png";
const PORTRAIT_SRC = "/img/sprites/charles-portrait.png";
let workspaceImage: HTMLImageElement | null = null;
let workspaceRequested = false;
let preloadPromise: Promise<void> | null = null;

function ensureWorkspaceLoaded(): HTMLImageElement | null {
  if (typeof Image === "undefined") return null;
  if (!workspaceRequested) {
    workspaceRequested = true;
    const img = new Image();
    img.src = WORKSPACE_BG_SRC;
    img.onload = () => {
      workspaceImage = img;
    };
    img.onerror = () => {
      logEvent("error", "Failed to load pixel workspace artwork", {
        component: "roomRenderer",
        action: "loadWorkspaceBg",
        src: WORKSPACE_BG_SRC,
      });
    };
  }
  return workspaceImage;
}

/**
 * Preloads the primary workspace artwork and dialogue portrait with a safe timeout
 * so the boot sequence never stalls on slow or failed network requests.
 */
export function preloadWorkspaceAssets(timeoutMs = 3500): Promise<void> {
  if (typeof Image === "undefined") return Promise.resolve();
  if (preloadPromise) return preloadPromise;

  const loadImg = (src: string, onSuccess?: (img: HTMLImageElement) => void) =>
    new Promise<void>((resolve) => {
      const img = new Image();
      img.onload = () => {
        onSuccess?.(img);
        resolve();
      };
      img.onerror = () => {
        logEvent("error", "Failed to preload workspace asset", {
          component: "roomRenderer",
          action: "preloadWorkspaceAssets",
          src,
        });
        resolve();
      };
      img.src = src;
    });

  const assetsReady = Promise.all([
    loadImg(WORKSPACE_BG_SRC, (img) => {
      workspaceImage = img;
      workspaceRequested = true;
    }),
    loadImg(PORTRAIT_SRC),
  ]).then(() => undefined);

  const timeout = new Promise<void>((resolve) => {
    window.setTimeout(resolve, timeoutMs);
  });

  preloadPromise = Promise.race([assetsReady, timeout]);
  return preloadPromise;
}

const LEFT_WINDOW_PANE: [number, number][] = [
  [1026, 134],
  [1107, 131],
  [1107, 262],
  [1026, 251],
];

const RIGHT_WINDOW_PANE: [number, number][] = [
  [1125, 130],
  [1213, 126],
  [1213, 282],
  [1200, 277],
  [1186, 271],
  [1172, 276],
  [1157, 286],
  [1156, 295],
  [1164, 304],
  [1161, 314],
  [1174, 322],
  [1174, 326],
  [1125, 326],
];

function clipWindowGlassPanes(ctx: CanvasRenderingContext2D): void {
  ctx.beginPath();
  for (const poly of [LEFT_WINDOW_PANE, RIGHT_WINDOW_PANE]) {
    poly.forEach(([x, y], idx) => {
      if (idx === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    ctx.closePath();
  }
  ctx.clip();
}

function drawAnimatedWorkspaceOverlays(
  ctx: CanvasRenderingContext2D,
  ambiance: RoomAmbiance,
  timeSec: number,
  reducedMotion: boolean
): void {
  // 1. Sunset / Rainy Night Window Overlays clipped strictly to exposed glass panes
  if (ambiance === "rainy_night") {
    ctx.save();
    clipWindowGlassPanes(ctx);

    const nightGrad = ctx.createLinearGradient(0, 126, 0, 326);
    nightGrad.addColorStop(0, "rgba(8, 20, 44, 0.58)");
    nightGrad.addColorStop(0.55, "rgba(10, 24, 50, 0.44)");
    nightGrad.addColorStop(1, "rgba(14, 28, 52, 0.34)");
    ctx.fillStyle = nightGrad;
    ctx.fillRect(1024, 126, 192, 204);

    if (!reducedMotion) {
      ctx.fillStyle = "rgba(186, 230, 253, 0.5)";
      for (let i = 0; i < 24; i++) {
        const rx = 1028 + ((i * 23 + Math.floor(timeSec * 75)) % 182);
        const ry = 128 + ((i * 29 + Math.floor(timeSec * 195)) % 196);
        ctx.fillRect(rx, ry, 2, 9);
      }
    }
    ctx.restore();
  } else if (!reducedMotion) {
    ctx.save();
    clipWindowGlassPanes(ctx);
    const stars = [
      [1044, 144],
      [1078, 146],
      [1058, 162],
      [1138, 138],
      [1182, 140],
      [1156, 158],
    ];
    stars.forEach(([sx, sy], idx) => {
      if (Math.floor(timeSec * 2.2 + idx) % 3 !== 0) {
        ctx.fillStyle = "rgba(255, 243, 209, 0.85)";
        ctx.fillRect(sx, sy, 3, 3);
      }
    });
    ctx.restore();
  }

  if (reducedMotion) return;

  // 2. Monitor & Laptop Subtle Code Cursor Blink
  if (Math.floor(timeSec * 2.5) % 2 === 0) {
    ctx.fillStyle = "rgba(180, 201, 162, 0.7)";
    ctx.fillRect(686, 318, 6, 3);
    ctx.fillStyle = "rgba(125, 211, 252, 0.7)";
    ctx.fillRect(855, 320, 6, 3);
    ctx.fillStyle = "rgba(180, 201, 162, 0.65)";
    ctx.fillRect(825, 425, 5, 3);
  }

  // 3. Coffee Mug Rising Steam (mug rim near x: 706, y: 412)
  const steamStep = Math.floor(timeSec * 3) % 4;
  ctx.fillStyle = "rgba(255, 248, 235, 0.42)";
  ctx.fillRect(703 + (steamStep % 2) * 2, 408 - steamStep * 5, 3, 7);
  ctx.fillRect(711 - (steamStep % 2) * 2, 402 - ((steamStep + 2) % 4) * 5, 3, 7);

  // 4. RGB PC Tower Front Fan Pulse (near x: 924, y: 662..740)
  const rgbColors = [
    "rgba(56, 189, 248, 0.22)",
    "rgba(232, 121, 249, 0.22)",
    "rgba(148, 166, 132, 0.22)",
  ];
  ctx.fillStyle = rgbColors[Math.floor(timeSec * 1.6) % rgbColors.length];
  ctx.fillRect(906, 654, 48, 92);
}

export function renderPixelRoom(
  ctx: CanvasRenderingContext2D,
  options: RenderRoomOptions
): void {
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, ROOM_WIDTH, ROOM_HEIGHT);

  const bg = ensureWorkspaceLoaded();
  if (bg && bg.complete && bg.naturalWidth > 0) {
    ctx.drawImage(bg, 0, 0, ROOM_WIDTH, ROOM_HEIGHT);
  } else {
    ctx.fillStyle = "#162a31";
    ctx.fillRect(0, 0, ROOM_WIDTH, ROOM_HEIGHT);
  }

  if (options.ambiance === "rainy_night") {
    ctx.save();
    ctx.fillStyle = "rgba(8, 18, 34, 0.22)";
    ctx.fillRect(0, 0, ROOM_WIDTH, ROOM_HEIGHT);
    ctx.restore();
  }

  drawAnimatedWorkspaceOverlays(
    ctx,
    options.ambiance,
    options.timeSec,
    options.reducedMotion
  );

  if (options.hoveredCharacter) {
    drawSpeechBubble(
      ctx,
      CHARLES_SPEECH_ANCHOR.x,
      CHARLES_SPEECH_ANCHOR.y,
      "Click to talk to Charles!"
    );
  } else if (options.character.speechBubble) {
    drawSpeechBubble(
      ctx,
      CHARLES_SPEECH_ANCHOR.x,
      CHARLES_SPEECH_ANCHOR.y,
      options.character.speechBubble
    );
  }
}
