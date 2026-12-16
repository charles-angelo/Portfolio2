"use client";

import { useSyncExternalStore } from "react";
import ClassicPortfolio from "@/components/ClassicPortfolio";
import PixelRoomPortfolio from "@/components/pixel-room/PixelRoomPortfolio";
import { logEvent } from "@/lib/logger";

type PortfolioViewMode = "pixel" | "classic";

const VIEW_CHANGE_EVENT = "portfolio-view-change";

function subscribeViewMode(callback: () => void): () => void {
  window.addEventListener("popstate", callback);
  window.addEventListener(VIEW_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(VIEW_CHANGE_EVENT, callback);
  };
}

function getClientViewMode(): PortfolioViewMode {
  const params = new URLSearchParams(window.location.search);
  return params.get("view") === "pixel" ? "pixel" : "classic";
}

function getServerViewMode(): PortfolioViewMode {
  return "classic";
}

export default function Home() {
  const viewMode = useSyncExternalStore(
    subscribeViewMode,
    getClientViewMode,
    getServerViewMode
  );

  const switchMode = (nextMode: PortfolioViewMode) => {
    logEvent("info", "Switched portfolio view mode", {
      component: "Home",
      action: "switchMode",
      nextMode,
    });

    const url = new URL(window.location.href);
    if (nextMode === "pixel") {
      url.searchParams.set("view", "pixel");
    } else {
      url.searchParams.delete("view");
    }
    window.history.replaceState({}, "", url.toString());
    window.dispatchEvent(new Event(VIEW_CHANGE_EVENT));
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  if (viewMode === "classic") {
    return <ClassicPortfolio onEnterPixelRoom={() => switchMode("pixel")} />;
  }

  return <PixelRoomPortfolio onSwitchToClassic={() => switchMode("classic")} />;
}
