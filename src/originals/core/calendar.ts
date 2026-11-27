/**
 * Add-to-calendar: an RFC 5545 `.ics` file built on the client (UTC times, CRLF, folded lines) and
 * a Google Calendar template link. No network, no library.
 */
import { t } from "./i18n";
import { eventTimes } from "./time";
import type { InviteConfig, InviteEvent, Lang, Venue } from "./types";

/** `20270220T113000Z`. */
export function icsDate(epoch: number): string {
  return new Date(epoch)
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");
}

/** Escapes TEXT values (RFC 5545 §3.3.11). */
export function icsEscape(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

/** Folds a content line to ≤ 75 octets, never splitting a UTF-8 sequence. */
export function icsFold(line: string): string {
  const enc = new TextEncoder();
  if (enc.encode(line).length <= 75) return line;
  const out: string[] = [];
  let current = "";
  let bytes = 0;
  let limit = 75;
  for (const ch of line) {
    const size = enc.encode(ch).length;
    if (bytes + size > limit) {
      out.push(current);
      current = "";
      bytes = 0;
      limit = 74; // continuation lines start with a space
    }
    current += ch;
    bytes += size;
  }
  out.push(current);
  return out.join("\r\n ");
}

function venueOf(config: InviteConfig, event: InviteEvent): Venue {
  const venue = config.venues.find((v) => v.id === event.venueId);
  if (!venue)
    throw new Error(`[originals/calendar] event ${event.id} has unknown venue ${event.venueId}`);
  return venue;
}

function coupleTitle(config: InviteConfig, lang: Lang): string {
  return `${t(config.partnerA.firstName, lang)} & ${t(config.partnerB.firstName, lang)}`;
}

export interface CalendarEventData {
  uid: string;
  title: string;
  description: string;
  location: string;
  start: number;
  end: number;
  url?: string;
  geo: { lat: number; lng: number };
}

export function calendarData(
  config: InviteConfig,
  event: InviteEvent,
  lang: Lang,
  url?: string,
): CalendarEventData {
  const venue = venueOf(config, event);
  const times = eventTimes(config, event);
  const lines = [
    event.subtitle && t(event.subtitle, lang),
    event.dressCode && t(event.dressCode, lang),
  ]
    .filter(Boolean)
    .join("\n");
  return {
    uid: `${event.id}@${config.slug}.invite`,
    title: `${t(event.title, lang)} · ${coupleTitle(config, lang)}`,
    description: url ? `${lines}\n\n${url}`.trim() : lines,
    location: `${t(venue.name, lang)}, ${t(venue.address, lang)}`,
    start: times.start,
    end: times.end,
    url,
    geo: venue.geo,
  };
}

/** A complete VCALENDAR for one or more events. `now` is injectable for tests. */
export function buildIcs(items: CalendarEventData[], now = Date.now()): string {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//invitez//originals//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
  ];
  for (const item of items) {
    lines.push(
      "BEGIN:VEVENT",
      `UID:${item.uid}`,
      `DTSTAMP:${icsDate(now)}`,
      `DTSTART:${icsDate(item.start)}`,
      `DTEND:${icsDate(item.end)}`,
      `SUMMARY:${icsEscape(item.title)}`,
      `LOCATION:${icsEscape(item.location)}`,
      `GEO:${item.geo.lat};${item.geo.lng}`,
    );
    if (item.description) lines.push(`DESCRIPTION:${icsEscape(item.description)}`);
    if (item.url) lines.push(`URL:${item.url}`);
    lines.push("END:VEVENT");
  }
  lines.push("END:VCALENDAR");
  return lines.map(icsFold).join("\r\n") + "\r\n";
}

/** Google Calendar "create event" link. */
export function googleCalendarUrl(item: CalendarEventData): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: item.title,
    dates: `${icsDate(item.start)}/${icsDate(item.end)}`,
    details: item.description,
    location: item.location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/** Triggers a download of an `.ics` file (browser only). */
export function downloadIcs(filename: string, ics: string): void {
  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename.endsWith(".ics") ? filename : `${filename}.ics`;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
