/**
 * Time-zone helpers with no date library: wall-clock + IANA zone → UTC epoch, and Intl formatting
 * in the event's own zone (a guest in Toronto still sees "7:15 PM" for a 7:15 PM IST muhurat).
 */
import type { InviteConfig, InviteEvent, Lang, ZonedTime } from "./types";

const LOCAL_RE = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/;

const offsetFormatters = new Map<string, Intl.DateTimeFormat>();

function offsetFormatter(zone: string): Intl.DateTimeFormat {
  let dtf = offsetFormatters.get(zone);
  if (!dtf) {
    dtf = new Intl.DateTimeFormat("en-US", {
      timeZone: zone,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    offsetFormatters.set(zone, dtf);
  }
  return dtf;
}

/** Wall-clock parts of an instant in a zone. */
export function zonedParts(epoch: number, zone: string) {
  const parts = offsetFormatter(zone).formatToParts(new Date(epoch));
  const get = (type: Intl.DateTimeFormatPartTypes) => {
    const part = parts.find((p) => p.type === type);
    if (!part) throw new Error(`[originals/time] missing ${type} for zone ${zone}`);
    return Number(part.value);
  };
  return {
    year: get("year"),
    month: get("month"),
    day: get("day"),
    hour: get("hour") % 24,
    minute: get("minute"),
    second: get("second"),
  };
}

/** Offset of `zone` from UTC at `epoch`, in ms (IST → +19 800 000). */
export function zoneOffsetMs(epoch: number, zone: string): number {
  const p = zonedParts(epoch, zone);
  const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  return asUtc - Math.floor(epoch / 1000) * 1000;
}

/** `"2027-02-20T19:15"` in `"Asia/Kolkata"` → UTC epoch ms. Throws on a malformed string. */
export function zonedToEpoch(local: string, zone: string): number {
  const m = LOCAL_RE.exec(local);
  if (!m) throw new Error(`[originals/time] bad local time "${local}" (want YYYY-MM-DDTHH:mm)`);
  const guess = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], m[6] ? +m[6] : 0);
  const first = guess - zoneOffsetMs(guess, zone);
  const second = zoneOffsetMs(first, zone);
  return guess - second;
}

/** `YYYY-MM-DD` of an instant in a zone; compares calendar days without parsing. */
export function zonedDateKey(epoch: number, zone: string): string {
  const p = zonedParts(epoch, zone);
  return `${p.year}-${String(p.month).padStart(2, "0")}-${String(p.day).padStart(2, "0")}`;
}

export function eventZone(config: InviteConfig, event: InviteEvent): string {
  const venue = config.venues.find((v) => v.id === event.venueId);
  if (!venue)
    throw new Error(`[originals/time] event ${event.id} has unknown venue ${event.venueId}`);
  return event.starts.zone ?? venue.timeZone ?? config.timeZone;
}

export function zonedTimeToEpoch(time: ZonedTime, fallbackZone: string): number {
  return zonedToEpoch(time.local, time.zone ?? fallbackZone);
}

/** Default length used when an event has no end ("until late"). */
export const DEFAULT_EVENT_MS = 3 * 60 * 60 * 1000;

export interface EventTimes {
  start: number;
  end: number;
  /** True when `ends` was omitted and `end` is the 3 h default. */
  openEnded: boolean;
  zone: string;
}

export function eventTimes(config: InviteConfig, event: InviteEvent): EventTimes {
  const zone = eventZone(config, event);
  const start = zonedTimeToEpoch(event.starts, zone);
  const end = event.ends ? zonedTimeToEpoch(event.ends, zone) : start + DEFAULT_EVENT_MS;
  if (end <= start) throw new Error(`[originals/time] event ${event.id} ends before it starts`);
  return { start, end, openEnded: !event.ends, zone };
}

// ───────────────────────────── formatting ─────────────────────────────

const LOCALES: Record<Lang, string> = {
  en: "en-IN",
  hi: "hi-IN",
  gu: "gu-IN",
  mr: "mr-IN",
  pa: "pa-IN",
};

export function localeFor(lang: Lang): string {
  return LOCALES[lang];
}

const formatters = new Map<string, Intl.DateTimeFormat>();

function fmt(lang: Lang, zone: string, opts: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  const key = `${lang}|${zone}|${JSON.stringify(opts)}`;
  let dtf = formatters.get(key);
  if (!dtf) {
    // Western digits everywhere: the elder-friendly default and what the demo copy uses.
    dtf = new Intl.DateTimeFormat(localeFor(lang), {
      ...opts,
      timeZone: zone,
      numberingSystem: "latn",
    });
    formatters.set(key, dtf);
  }
  return dtf;
}

/** "Saturday, 20 February 2027" / "शनिवार, 20 फ़रवरी 2027". */
export function formatDay(epoch: number, zone: string, lang: Lang): string {
  return fmt(lang, zone, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(epoch);
}

/** "20 Feb" style short date. */
export function formatShortDate(epoch: number, zone: string, lang: Lang): string {
  return fmt(lang, zone, { day: "numeric", month: "short" }).format(epoch);
}

/** "7:15 pm" / "7:15 pm" (hi-IN uses "pm" too; Devanagari day-period words come from copy). */
export function formatTime(epoch: number, zone: string, lang: Lang): string {
  return fmt(lang, zone, { hour: "numeric", minute: "2-digit", hour12: true }).format(epoch);
}

/** "5:00 pm – 9:30 pm", or just the start for open-ended events. */
export function formatTimeRange(times: EventTimes, lang: Lang): string {
  const start = formatTime(times.start, times.zone, lang);
  if (times.openEnded) return start;
  return `${start} – ${formatTime(times.end, times.zone, lang)}`;
}

/** Short zone label ("IST", "GMT+5:30") for guests abroad. */
export function formatZoneName(epoch: number, zone: string, lang: Lang): string {
  const parts = fmt(lang, zone, { timeZoneName: "short", hour: "numeric" }).formatToParts(epoch);
  return parts.find((p) => p.type === "timeZoneName")?.value ?? zone;
}

/** "19 – 21 February 2027": the cover date line across all given events. */
export function formatDateSpan(config: InviteConfig, events: InviteEvent[], lang: Lang): string {
  if (events.length === 0) return "";
  const times = events.map((e) => eventTimes(config, e)).sort((a, b) => a.start - b.start);
  const first = times[0];
  const last = times[times.length - 1];
  const zone = first.zone;
  const full = fmt(lang, zone, { day: "numeric", month: "long", year: "numeric" });
  if (zonedDateKey(first.start, zone) === zonedDateKey(last.start, zone))
    return full.format(first.start);
  const a = zonedParts(first.start, zone);
  const b = zonedParts(last.start, zone);
  if (a.year === b.year && a.month === b.month) {
    return `${fmt(lang, zone, { day: "numeric" }).format(first.start)} – ${full.format(last.start)}`;
  }
  return `${fmt(lang, zone, { day: "numeric", month: "long" }).format(first.start)} – ${full.format(last.start)}`;
}
