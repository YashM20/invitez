/**
 * Per-couple config types for the original templates (Rann, Opening Credits).
 *
 * Adapted from `originals/research/tech/content-schema.ts` and the demo pack in
 * `originals/research/content/demo-content.json`. Rules:
 *
 * - The couple chooses content and tokens; the template owns layout, motion and art.
 * - Partners are `partnerA` / `partnerB` (never bride/groom); no caste or gotra fields.
 * - Religious symbols are opt-in: no `invocation` means a secular invite.
 * - Times are local wall-clock plus an IANA zone; core converts them to UTC epochs.
 * - Guest-specific data travels in the URL (`?g=`), never in the config. Config is public, so
 *   event visibility is presentation, not security.
 */

// ───────────────────────────── primitives ─────────────────────────────

/** BCP-47 language tag. v1 ships `en` and `hi`; templates may add one more Indic language. */
export type Lang = "en" | "hi" | "gu" | "mr" | "pa";

/** Text per language. `en` is required and is the fallback for any missing language. */
export type Localized = { en: string } & Partial<Record<Exclude<Lang, "en">, string>>;

/** Local wall-clock time in an IANA zone, e.g. `{ local: "2027-02-20T17:00", zone: "Asia/Kolkata" }`. */
export interface ZonedTime {
  /** ISO 8601 local date-time without offset: `YYYY-MM-DDTHH:mm`. */
  local: string;
  /** IANA zone. Defaults to the venue's zone, then `InviteConfig.timeZone`. */
  zone?: string;
}

export interface GeoPoint {
  lat: number;
  lng: number;
}

/**
 * An image. `src` is a public URL (`/o/<template>/...`) or a key in the template's asset manifest;
 * templates resolve it, core never fetches it. `focus` (0..1) drives `object-position` crops.
 */
export interface ImageRef {
  src: string;
  alt: Localized;
  width?: number;
  height?: number;
  focus?: { x: number; y: number };
}

// ───────────────────────────── people ─────────────────────────────

export interface Partner {
  firstName: Localized;
  lastName?: Localized;
  /** Full display name per script (names are transliterated, so give each script). */
  displayName: Localized;
  /** Optional role line ("Bride", "Groom"); omit for same-sex or role-less couples. */
  role?: Localized;
  hometown?: Localized;
  bio?: Localized;
  /** Parents / guardians line, e.g. "Dr. Sunita & Mr. Mahesh Kulkarni". */
  parents?: Localized;
  siblings?: string[];
  portrait?: ImageRef;
}

export interface Family {
  id: string;
  /** Which partner this family belongs to; `both` for a joint host line. */
  side: "partnerA" | "partnerB" | "both";
  name: Localized;
  members?: { name: Localized; relation?: Localized }[];
  blessing?: Localized;
}

// ───────────────────────────── symbols (opt-in) ─────────────────────────────

/**
 * Sacred symbols are strictly opt-in (sensitivity checklist §1). `swastika` additionally needs
 * `confirmedSwastika: true`, because diaspora guests may misread it.
 */
export type SymbolId =
  | "none"
  | "ganesha_minimal"
  | "om"
  | "kalash"
  | "lotus"
  | "ik_onkar"
  | "bismillah"
  | "786"
  | "cross"
  | "navkar"
  | "swastika";

export interface Invocation {
  symbol: SymbolId;
  /** The invocation line, e.g. "॥ श्री गणेशाय नमः ॥". Shown top-centre, never over photos. */
  text?: Localized;
  /** Elders' blessing line (may include "Late" lines). */
  eldersBlessing?: Localized;
  confirmedSwastika?: boolean;
}

// ───────────────────────────── venues and events ─────────────────────────────

export interface Venue {
  id: string;
  name: Localized;
  address: Localized;
  geo: GeoPoint;
  /** Free-text search used by the Maps links when no place id exists. */
  mapQuery?: string;
  /** Google Place ID gives the most reliable Google Maps deep link. */
  googlePlaceId?: string;
  /** Explicit map URL; overrides the generated Google Maps link. */
  mapUrl?: string;
  /** IANA zone for every event held here. Default: `InviteConfig.timeZone`. */
  timeZone?: string;
  arrivalNotes?: Localized;
}

export type EventKind =
  | "roka"
  | "engagement"
  | "haldi"
  | "mehendi"
  | "sangeet"
  | "baraat"
  | "wedding"
  | "nikah"
  | "anand-karaj"
  | "reception"
  | "other";

/**
 * Who sees an event: `"all"`, or the guest-group tier ids that see it. Visibility is presentation
 * only: hidden events are still in the public bundle.
 */
export type Audience = "all" | string[];

export interface InviteEvent {
  /** Stable id, used by guest tokens, RSVP rows and calendar UIDs. Never reuse or reorder. */
  id: string;
  kind: EventKind;
  title: Localized;
  subtitle?: Localized;
  starts: ZonedTime;
  /** Omit for "until late"; the .ics then uses a 3 h default and the UI shows only the start. */
  ends?: ZonedTime;
  venueId: string;
  dressCode?: Localized;
  /** Exact muhurat / ritual timings line. */
  muhurat?: Localized;
  etiquetteNote?: Localized;
  kidsWelcome?: boolean;
  audience: Audience;
  /** Whether RSVP is collected for this event. Default true. */
  rsvp?: boolean;
  /** Per-event symbol (inter-faith invites put symbols on their own ceremony card). Opt-in. */
  symbol?: SymbolId;
  /** Per-event accent colour; never a North-Indian default. */
  colour?: string;
}

// ───────────────────────────── guests ─────────────────────────────

export interface GuestTier {
  id: string;
  label: string;
}

/** A named household link: `?g=<token>`. */
export interface GuestGroup {
  token: string;
  /** Tier ids (or free tags) that gate `InviteEvent.audience`. */
  tiers: string[];
  greeting: Localized;
  /** Seats reserved; caps the RSVP headcount. */
  seats: number;
  /** Household-inclusive invite ("saparivar"). */
  saparivar?: boolean;
  /** Party member names, prefilled into the RSVP form. */
  members?: string[];
  lang?: Lang;
}

export interface GuestGroups {
  tiers: GuestTier[];
  /** What a visitor without `?g=` sees: every event, or one tier's events. */
  anonymous: "all" | string;
  groups: GuestGroup[];
}

/**
 * Ad-hoc guest payload for links minted without a config entry:
 * `?g=` + base64url(JSON.stringify(GuestPayload)).
 */
export interface GuestPayload {
  /** Display name or group line, e.g. "Aarav & family". Max 60 chars. */
  n: string;
  /** Party member names for the RSVP form. Max 8. */
  p?: string[];
  /** Tier ids / tags. */
  t?: string[];
  /** Bitmask of events (bit i = `events[i]`), OR-ed with the tiers. */
  e?: number;
  /** Preferred language. */
  l?: Lang;
  /** Short opaque guest id used as the RSVP row key. */
  i: string;
  /** Seats; defaults to `rsvp.maxParty`. */
  s?: number;
}

/** A guest resolved from `?g=`; this is all sections ever see. */
export interface ResolvedGuest {
  /** RSVP row key: group token or payload id. */
  id: string;
  source: "group" | "payload";
  greeting: Localized;
  /** Name for the RSVP form and WhatsApp message. */
  name: string;
  members: string[];
  seats: number;
  saparivar: boolean;
  tiers: string[];
  eventMask?: number;
  lang?: Lang;
}

// ───────────────────────────── story, gallery, music ─────────────────────────────

export interface StoryBeat {
  id: string;
  /** Free-text date ("2022", "Summer 2019"). */
  when?: Localized;
  title: Localized;
  body: Localized;
  image?: ImageRef;
}

export interface GalleryItem {
  image: ImageRef;
  caption?: Localized;
  /** Larger variant for the lightbox; omit to reuse `image`. */
  full?: ImageRef;
}

export interface Music {
  /** Our own licensed track; logged in the template's PROVENANCE.md. */
  src: string;
  title: string;
  artist?: string;
  /** Licence id, e.g. "CC0-1.0". Required. */
  licence: string;
  /** Volume 0..1 after the fade-in. Default 0.6. */
  volume?: number;
  /** Fade-in length in ms. Default 1500. */
  fadeMs?: number;
}

// ───────────────────────────── RSVP, sharing ─────────────────────────────

export type MealChoice = "veg" | "jain" | "halal" | "vegan" | "none";

export interface RsvpConfig {
  mode: "form" | "whatsapp" | "both" | "off";
  /**
   * Google Apps Script web-app URL. Unset means mock mode: submissions are logged to
   * localStorage (key `oc-rsvp:<slug>`) and the console.
   */
  endpoint?: string;
  deadline?: ZonedTime;
  /** E.164 number the WhatsApp confirmation goes to, e.g. "+919800000000". */
  whatsappTo?: string;
  /** Default max party size when the guest has no `seats`. */
  maxParty: number;
  meals: MealChoice[];
  collectNote?: boolean;
}

export interface Sharing {
  title: Localized;
  description: Localized;
  /** 1200×630 JPEG. */
  ogImage?: ImageRef;
  /** Canonical public URL without a guest token. */
  canonicalUrl?: string;
  /** `noindex, nofollow` unless true. Default false. */
  indexable?: boolean;
}

// ───────────────────────────── theme ─────────────────────────────

/** Bounded couple tokens; the template maps them onto its own CSS variables. */
export interface ThemeTokens {
  palette: {
    paper: string;
    ink: string;
    accent: string;
    accent2?: string;
    extra?: Record<string, string>;
  };
  /** Template-defined variant, e.g. Rann "dusk" | "dawn". */
  variant?: string;
  /** 0 = static, 1 = full motion. Default 1. */
  motionIntensity?: 0 | 0.5 | 1;
}

// ───────────────────────────── extras ─────────────────────────────

export interface Copy {
  hostLine: Localized;
  requestLine: Localized;
  closingLine: Localized;
  signOff: Localized;
}

export interface Travel {
  airport?: { name: Localized; note: Localized };
  stays?: { name: Localized; code?: string; note: Localized }[];
  weather?: Localized;
  desk?: { name: Localized; phone?: string; email?: string };
}

export interface FaqItem {
  id: string;
  q: Localized;
  a: Localized;
}

export interface Livestream {
  eventId: string;
  url: string;
  note: Localized;
  starts: ZonedTime;
}

// ───────────────────────────── the root ─────────────────────────────

export interface InviteConfig {
  schema: 1;
  /** URL-safe, lowercase; RSVP sheet key and localStorage namespace. */
  slug: string;
  languages: { available: Lang[]; default: Lang };
  /** Default IANA zone. */
  timeZone: string;

  partnerA: Partner;
  partnerB: Partner;
  /** "K & S". */
  monogram: string;
  families: Family[];
  /** Opt-in. Absent = secular. */
  invocation?: Invocation;
  copy: Copy;
  city: Localized;
  /** Overrides the auto-formatted date range on the cover. */
  dateLine?: Localized;

  venues: Venue[];
  events: InviteEvent[];
  /** Countdown target; defaults to the first `wedding`-like event, then the first event. */
  countdownTo?: string;

  guestGroups: GuestGroups;
  greetings: { anonymous: Localized };

  story?: { heading: Localized; beats: StoryBeat[] };
  gallery?: { heading?: Localized; items: GalleryItem[] };
  music?: Music;
  rsvp: RsvpConfig;
  sharing: Sharing;
  theme: ThemeTokens;

  travel?: Travel;
  faq?: FaqItem[];
  gifting?: Localized;
  livestream?: Livestream;
  hashtag?: string;
}

/** Row posted to the RSVP sink. Flat so it maps 1:1 to a spreadsheet row. */
export interface RsvpSubmission {
  slug: string;
  guestId: string | null;
  name: string;
  phone?: string;
  /** Per event: attending, headcount (0 when declining), meal. */
  responses: { eventId: string; attending: boolean; count: number; meal: MealChoice }[];
  note?: string;
  lang: Lang;
  submittedAtUtc: string;
  /** Honeypot: must be empty. */
  hp: string;
  /** ms between render and submit; the sheet rejects < 2000. */
  elapsedMs: number;
}
