/**
 * Live Horizon rules: which light belongs to which gathering, and how the guest's events group
 * into days. Pure functions; the React state lives in `HorizonContext.tsx`.
 */
import type { InviteEvent } from "../core";
import type { HorizonPhase, WeekendConfig, WeekendDayMeta } from "./config";

export const PHASES: readonly HorizonPhase[] = ["morning", "golden", "evening"];

/** Wall-clock hour → light: before 15:00 morning, 15:00–18:29 golden, from 18:30 evening. */
export function phaseForLocal(local: string): HorizonPhase {
  const [h, m] = local.slice(11, 16).split(":").map(Number);
  const minutes = h * 60 + m;
  if (minutes < 15 * 60) return "morning";
  if (minutes < 18 * 60 + 30) return "golden";
  return "evening";
}

export function phaseForEvent(cfg: WeekendConfig, event: InviteEvent): HorizonPhase {
  return cfg.eventsMeta[event.id]?.horizon ?? phaseForLocal(event.starts.local);
}

/** "13:00" from the event's wall-clock start (always the venue's zone). */
export function clockLabel(event: InviteEvent): string {
  return event.starts.local.slice(11, 16);
}

export interface WeekendDay {
  meta: WeekendDayMeta;
  events: InviteEvent[];
}

/** The guest's visible events grouped by venue-local date, in the weekend's day order. */
export function groupByDay(cfg: WeekendConfig, events: InviteEvent[]): WeekendDay[] {
  const days: WeekendDay[] = [];
  for (const meta of cfg.days) {
    const own = events
      .filter((e) => e.starts.local.slice(0, 10) === meta.dateKey)
      .sort((a, b) => a.starts.local.localeCompare(b.starts.local));
    if (own.length > 0) days.push({ meta, events: own });
  }
  const placed = days.reduce((n, d) => n + d.events.length, 0);
  if (placed !== events.length) {
    const orphan = events.find((e) => !cfg.days.some((d) => e.starts.local.startsWith(d.dateKey)));
    throw new Error(`[weekend] event "${orphan?.id}" falls on no day in config.days`);
  }
  return days;
}
