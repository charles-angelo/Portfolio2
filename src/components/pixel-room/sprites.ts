import { ROOM_PALETTE, ROOM_WIDTH } from "./roomData";

export function drawSpeechBubble(
  ctx: CanvasRenderingContext2D,
  anchorX: number,
  anchorY: number,
  text: string
): void {
  ctx.save();
  ctx.font = "bold 20px monospace";
  const textWidth = Math.ceil(ctx.measureText(text).width);
  const padX = 16;
  const w = Math.min(440, textWidth + padX * 2);
  const h = 40;

  const bx = Math.max(
    18,
    Math.min(ROOM_WIDTH - w - 18, Math.round(anchorX - w / 2))
  );
  const by = Math.max(24, Math.round(anchorY - h - 14));

  ctx.fillStyle = "rgba(9, 16, 20, 0.55)";
  ctx.fillRect(bx + 4, by + 4, w, h);

  ctx.fillStyle = ROOM_PALETTE.outline;
  ctx.fillRect(bx - 3, by - 3, w + 6, h + 6);
  ctx.fillStyle = "#f8f4e8";
  ctx.fillRect(bx, by, w, h);

  const tailX = Math.max(bx + 18, Math.min(bx + w - 24, Math.round(anchorX)));
  ctx.fillStyle = ROOM_PALETTE.outline;
  ctx.fillRect(tailX - 3, by + h + 3, 12, 8);
  ctx.fillStyle = "#f8f4e8";
  ctx.fillRect(tailX, by + h, 6, 8);

  ctx.fillStyle = "#162a31";
  ctx.textBaseline = "middle";
  ctx.fillText(text, bx + padX, by + h / 2 + 1, w - padX * 2);
  ctx.restore();
}
