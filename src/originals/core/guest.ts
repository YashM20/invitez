/**
 * Guest links: `?g=<token>`. A token is either a `guestGroups.groups[].token` from the config, or
 * base64url(JSON GuestPayload) minted for an ad-hoc guest. Visibility is presentation only.
 */
import type { GuestPayload, InviteConfig, InviteEvent, Lang, ResolvedGuest } from "./types";

const LANGS: readonly Lang[] = ["en", "hi", "gu", "mr", "pa"];

function toBase64Url(bytes: Uint8Array): string {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(text: string): Uint8Array {
  const b64 = text.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(b64 + "=".repeat((4 - (b64.length % 4)) % 4));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

/** Mints a `?g=` token for an ad-hoc guest (UTF-8 safe, so Devanagari names work). */
export function encodeGuestToken(payload: GuestPayload): string {
  return toBase64Url(new TextEncoder().encode(JSON.stringify(payload)));
}

function isStringArray(v: unknown): v is string[] {
  return Array.isArray(v) && v.every((x) => typeof x === "string");
}

/** Decodes and validates a payload token; returns null for anything malformed. */
export function decodeGuestToken(token: string): GuestPayload | null {
  if (!/^[A-Za-z0-9_-]+$/.test(token)) return null;
  let raw: unknown;
  try {
    raw = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(fromBase64Url(token)));
  } catch {
    return null; // not base64url JSON: the caller reports the token as invalid
  }
  if (typeof raw !== "object" || raw === null) return null;
  const p = raw as Record<string, unknown>;
  if (typeof p.n !== "string" || p.n.length === 0 || p.n.length > 60) return null;
  if (typeof p.i !== "string" || p.i.length === 0 || p.i.length > 40) return null;
  if (p.p !== undefined && !(isStringArray(p.p) && p.p.length <= 8)) return null;
  if (p.t !== undefined && !isStringArray(p.t)) return null;
  if (p.e !== undefined && !(Number.isInteger(p.e) && (p.e as number) >= 0)) return null;
  if (p.l !== undefined && !LANGS.includes(p.l as Lang)) return null;
  if (p.s !== undefined && !(Number.isInteger(p.s) && (p.s as number) > 0)) return null;
  return {
    n: p.n,
    i: p.i,
    p: p.p as string[] | undefined,
    t: p.t as string[] | undefined,
    e: p.e as number | undefined,
    l: p.l as Lang | undefined,
    s: p.s as number | undefined,
  };
}

export interface GuestResolution {
  guest: ResolvedGuest | null;
  /** Set when `?g=` was present but matched nothing; the page renders as anonymous. */
  invalidToken?: string;
}

/** Resolves `?g=`: config groups first, then a payload token. */
export function resolveGuest(config: InviteConfig, token: string | null): GuestResolution {
  if (!token) return { guest: null };
  const group = config.guestGroups.groups.find((g) => g.token === token);
  if (group) {
    return {
      guest: {
        id: group.token,
        source: "group",
        greeting: group.greeting,
        name: group.greeting.en.replace(/^Dear\s+/i, ""),
        members: group.members ?? [],
        seats: group.seats,
        saparivar: group.saparivar ?? false,
        tiers: group.tiers,
        lang: group.lang,
      },
    };
  }
  const payload = decodeGuestToken(token);
  if (!payload) return { guest: null, invalidToken: token };
  return {
    guest: {
      id: payload.i,
      source: "payload",
      greeting: { en: `Dear ${payload.n}`, hi: `प्रिय ${payload.n}` },
      name: payload.n,
      members: payload.p ?? [],
      seats: payload.s ?? config.rsvp.maxParty,
      saparivar: false,
      tiers: payload.t ?? [],
      eventMask: payload.e,
      lang: payload.l,
    },
  };
}

/** Events a guest (or the anonymous visitor, `guest = null`) sees, in config order. */
export function visibleEvents(config: InviteConfig, guest: ResolvedGuest | null): InviteEvent[] {
  if (!guest) {
    const anon = config.guestGroups.anonymous;
    if (anon === "all") return config.events;
    return config.events.filter((e) => e.audience === "all" || e.audience.includes(anon));
  }
  return config.events.filter((event, index) => {
    if (event.audience === "all") return true;
    if (guest.eventMask !== undefined && (guest.eventMask & (1 << index)) !== 0) return true;
    return event.audience.some((tier) => guest.tiers.includes(tier));
  });
}

/** Builds a full guest link for a group token or payload. */
export function guestLink(baseUrl: string, token: string, lang?: Lang): string {
  const url = new URL(baseUrl);
  url.searchParams.set("g", token);
  if (lang) url.searchParams.set("lang", lang);
  return url.toString();
}
