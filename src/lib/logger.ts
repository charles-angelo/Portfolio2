export type LogLevel = "info" | "warn" | "error";

export interface LogContext {
  component: string;
  action: string;
  [key: string]: string | number | boolean | undefined;
}

/**
 * Emits structured JSON logs for UI boundaries, mode transitions, and error context.
 */
export function logEvent(level: LogLevel, message: string, context: LogContext): void {
  const payload = {
    timestamp: new Date().toISOString(),
    level,
    message,
    ...context,
  };

  if (level === "error") {
    console.error(JSON.stringify(payload));
  } else if (level === "warn") {
    console.warn(JSON.stringify(payload));
  } else if (process.env.NODE_ENV !== "production") {
    console.info(JSON.stringify(payload));
  }
}
