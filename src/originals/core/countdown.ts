/** Countdown state machine: `before` → `day-of` → `after`, judged in the event's own zone. */
import { eventTimes, zonedDateKey } from "./time";
import type { InviteConfig, InviteEvent } from "./types";

export type CountdownState =
  | {
      phase: "before";
      /** ms until the start. */
      remaining: number;
      days: number;
      hours: number;
      minutes: number;
      seconds: number;
    }
  | {
      phase: "day-of";
      /** ms until the start; negative once the event has begun. */
      untilStart: number;
      started: boolean;
    }
  | { phase: "after" };

/**
 * - `before`: the event's calendar day (in its zone) has not begun.
 * - `day-of`: it is the event's calendar day, or the event is still running past midnight.
 * - `after`: the day is over and the event has ended.
 */
export function countdownState(
  now: number,
  start: number,
  end: number,
  zone: string,
): CountdownState {
  const today = zonedDateKey(now, zone);
  const day = zonedDateKey(start, zone);
  if (today < day) {
    const remaining = start - now;
    const s = Math.floor(remaining / 1000);
    return {
      phase: "before",
      remaining,
      days: Math.floor(s / 86_400),
      hours: Math.floor((s % 86_400) / 3600),
      minutes: Math.floor((s % 3600) / 60),
      seconds: s % 60,
    };
  }
  if (today === day || now < end)
    return { phase: "day-of", untilStart: start - now, started: now >= start };
  return { phase: "after" };
}

/** The countdown target: `countdownTo`, else the first wedding-like event, else the first event. */
export function countdownEvent(config: InviteConfig): InviteEvent {
  if (config.countdownTo) {
    const event = config.events.find((e) => e.id === config.countdownTo);
    if (!event)
      throw new Error(
        `[originals/countdown] countdownTo "${config.countdownTo}" is not an event id`,
      );
    return event;
  }
  const wedding = config.events.find(
    (e) => e.kind === "wedding" || e.kind === "nikah" || e.kind === "anand-karaj",
  );
  const event = wedding ?? config.events[0];
  if (!event) throw new Error("[originals/countdown] config has no events");
  return event;
}

export function countdownFor(
  config: InviteConfig,
  now: number,
  event = countdownEvent(config),
): CountdownState {
  const times = eventTimes(config, event);
  return countdownState(now, times.start, times.end, times.zone);
}
