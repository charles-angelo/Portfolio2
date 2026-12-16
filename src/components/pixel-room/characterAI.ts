export type CharacterActivity = "coding" | "coffee_break" | "chatting";

export interface CharacterState {
  activity: CharacterActivity;
  animTime: number;
  stateTimer: number;
  stateDuration: number;
  speechBubble: string | null;
  speechTimer: number;
  manualPaused: boolean;
}

const AMBIENT_LINES: Record<CharacterActivity, string[]> = {
  coding: [
    "Shipping ManPro updates...",
    "Optimizing multi-tenant SQL",
    "Debugging MQTT stream...",
    "Click any object to explore!",
  ],
  coffee_break: [
    "Coffee + Laravel = flow",
    "Open for new projects!",
    "Manila sunset vibes...",
    "Click me to say hello!",
  ],
  chatting: ["Hey! Ask me anything!"],
};

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export function createInitialCharacterState(): CharacterState {
  return {
    activity: "coding",
    animTime: 0,
    stateTimer: 0,
    stateDuration: 7,
    speechBubble: "Welcome! Click around!",
    speechTimer: 4.5,
    manualPaused: false,
  };
}

export function tickCharacterAI(
  state: CharacterState,
  dt: number
): CharacterState {
  const next: CharacterState = {
    ...state,
    animTime: state.animTime + dt,
    speechTimer: Math.max(0, state.speechTimer - dt),
  };

  if (next.speechTimer <= 0) {
    next.speechBubble = null;
  }

  if (next.manualPaused) {
    return next;
  }

  next.stateTimer += dt;
  if (next.stateTimer >= next.stateDuration) {
    const nextActivity: CharacterActivity =
      next.activity === "coding" ? "coffee_break" : "coding";
    next.activity = nextActivity;
    next.stateTimer = 0;
    next.stateDuration = 7 + Math.random() * 5;
    next.speechBubble = pickRandom(AMBIENT_LINES[nextActivity]);
    next.speechTimer = 3.8;
  }

  return next;
}

export function getActivityStatusLabel(activity: CharacterActivity): string {
  switch (activity) {
    case "coding":
      return "CODING AT WORKSPACE";
    case "coffee_break":
      return "COFFEE BREAK";
    case "chatting":
      return "SAYING HELLO";
  }
}
