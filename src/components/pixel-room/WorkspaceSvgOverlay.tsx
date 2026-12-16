"use client";

import type { KeyboardEvent } from "react";
import {
  CHARLES_SVG_POINTS,
  ROOM_HEIGHT,
  ROOM_HOTSPOTS,
  ROOM_PALETTE,
  ROOM_WIDTH,
  RoomHotspot,
} from "./roomData";

interface WorkspaceSvgOverlayProps {
  hoveredHotspot: RoomHotspot | null;
  hoveredCharacter: boolean;
  onHoverHotspot: (hotspot: RoomHotspot | null) => void;
  onHoverCharacter: (hovered: boolean) => void;
  onSelectHotspot: (hotspot: RoomHotspot) => void;
  onSelectCharacter: () => void;
}

export default function WorkspaceSvgOverlay({
  hoveredHotspot,
  hoveredCharacter,
  onHoverHotspot,
  onHoverCharacter,
  onSelectHotspot,
  onSelectCharacter,
}: WorkspaceSvgOverlayProps) {
  const handleKeyActivate = (
    e: KeyboardEvent<SVGPolygonElement>,
    action: () => void
  ) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      action();
    }
  };

  const renderTopLabel = (hotspot: RoomHotspot) => {
    const label = hotspot.badgeText;
    const width = Math.max(88, label.length * 13 + 24);
    const height = 30;
    const x = Math.max(
      10,
      Math.min(ROOM_WIDTH - width - 10, Math.round(hotspot.badgeAnchor.x - width / 2))
    );
    const y = Math.max(
      10,
      Math.min(ROOM_HEIGHT - height - 10, Math.round(hotspot.badgeAnchor.y - height / 2))
    );

    return (
      <g className="pointer-events-none" aria-hidden="true">
        <rect
          x={x - 3}
          y={y - 3}
          width={width + 6}
          height={height + 6}
          fill={ROOM_PALETTE.outline}
        />
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          fill={ROOM_PALETTE.sageBright}
        />
        <text
          x={x + width / 2}
          y={y + height / 2 + 1}
          fill={ROOM_PALETTE.outline}
          fontSize="18"
          fontWeight="700"
          fontFamily="monospace"
          textAnchor="middle"
          dominantBaseline="middle"
        >
          {label}
        </text>
      </g>
    );
  };

  return (
    <svg
      viewBox={`0 0 ${ROOM_WIDTH} ${ROOM_HEIGHT}`}
      preserveAspectRatio="none"
      className="absolute inset-0 z-10 h-full w-full select-none"
      aria-label="Interactive workspace objects"
    >
      {/* Exact-silhouette interactive room objects (no hover highlight; label only) */}
      {ROOM_HOTSPOTS.map((hotspot) => {
        const polygon = (
          <polygon
            points={hotspot.svgPoints}
            role={hotspot.externalUrl ? undefined : "button"}
            tabIndex={hotspot.externalUrl ? undefined : 0}
            aria-label={
              hotspot.externalUrl
                ? undefined
                : `${hotspot.label}: ${hotspot.shortHint}`
            }
            onPointerEnter={(e) => {
              if (e.pointerType !== "touch") onHoverHotspot(hotspot);
            }}
            onPointerLeave={() => {
              if (hoveredHotspot?.key === hotspot.key) {
                onHoverHotspot(null);
              }
            }}
            onFocus={
              hotspot.externalUrl ? undefined : () => onHoverHotspot(hotspot)
            }
            onBlur={
              hotspot.externalUrl
                ? undefined
                : () => {
                    if (hoveredHotspot?.key === hotspot.key) {
                      onHoverHotspot(null);
                    }
                  }
            }
            onClick={
              hotspot.externalUrl ? undefined : () => onSelectHotspot(hotspot)
            }
            onKeyDown={
              hotspot.externalUrl
                ? undefined
                : (e) => handleKeyActivate(e, () => onSelectHotspot(hotspot))
            }
            fill="transparent"
            stroke="transparent"
            className="cursor-pointer outline-none focus-visible:stroke-[#b4c9a2] focus-visible:stroke-[3]"
          />
        );

        if (hotspot.externalUrl) {
          return (
            <a
              key={hotspot.key}
              href={hotspot.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${hotspot.label}: ${hotspot.shortHint}`}
              onFocus={() => onHoverHotspot(hotspot)}
              onBlur={() => {
                if (hoveredHotspot?.key === hotspot.key) {
                  onHoverHotspot(null);
                }
              }}
              onClick={() => onSelectHotspot(hotspot)}
              className="outline-none focus-visible:[&>polygon]:stroke-[#b4c9a2] focus-visible:[&>polygon]:stroke-[3]"
            >
              {polygon}
            </a>
          );
        }

        return <g key={hotspot.key}>{polygon}</g>;
      })}

      {/* Charles rendered last so his seated silhouette takes priority over overlapping edges */}
      <polygon
        points={CHARLES_SVG_POINTS}
        role="button"
        tabIndex={0}
        aria-label="Charles Angelo Cuizon: Click to talk or ask questions"
        onPointerEnter={(e) => {
          if (e.pointerType !== "touch") onHoverCharacter(true);
        }}
        onPointerLeave={() => onHoverCharacter(false)}
        onFocus={() => onHoverCharacter(true)}
        onBlur={() => onHoverCharacter(false)}
        onClick={onSelectCharacter}
        onKeyDown={(e) => handleKeyActivate(e, onSelectCharacter)}
        fill="transparent"
        stroke="transparent"
        className="cursor-pointer outline-none focus-visible:stroke-[#ffe29a] focus-visible:stroke-[3]"
      />

      {hoveredHotspot && !hoveredCharacter && renderTopLabel(hoveredHotspot)}
    </svg>
  );
}
