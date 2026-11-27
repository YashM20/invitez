/**
 * content-schema.ts — DRAFT content model for the originals/ wedding-invite templates (T1, T2).
 *
 * STATUS: documentation only. Not imported by any build, not part of any tsconfig. When the plan is
 * approved this moves to `originals/app/src/core/schema.ts` and gets a build-time validator.
 *
 * Design rules (see architecture.md §2):
 *  1. One `InviteConfig` per couple, authored as JSON (`couples/<slug>/invite.json`), validated at
 *     BUILD time, then compiled to a `NormalizedInvite` that is inlined into the HTML. The runtime
 *     never ships a validator, and never fetches config (no extra round trip on the LCP path).
 *  2. Times are authored as local wall-clock + IANA zone; the build precomputes UTC epoch ms. The
 *     runtime never parses date strings. Display uses Intl.DateTimeFormat with the venue zone.
 *  3. All guest-facing text is `Localized` (per-language) with a default-language fallback.
 *  4. The couple chooses *content and tokens*; the template owns *layout, motion and art*. Nothing in
 *     this file can change a template's structure, which keeps each template's quality bar intact.
 *  5. Guest-specific data travels in the URL (`?g=`), never in the config. Config is public.
 */

// ───────────────────────────── primitives ─────────────────────────────

/** BCP-47 tag. Launch set: en, hi, mr, gu, ta, te, kn, ml, bn, pa (see architecture.md §2.5). */
export type Lang = string;

/** Text per language. `default` is always required and is used as the fallback. */
export type Localized = { default: string } & Partial<Record<Lang, string>>;

/** Rich text is deliberately NOT HTML: a tiny inline subset avoids a sanitiser at runtime. */
export type LocalizedRich = Localized; // allows `**bold**` and `\n` only; parsed at build time

/** Local wall-clock time in a given IANA zone, e.g. { local: "2027-02-14T19:30", zone: "Asia/Kolkata" }. */
export interface ZonedTime {
  /** ISO 8601 local date-time without offset: `YYYY-MM-DDTHH:mm`. */
  local: string;
  /** IANA zone. Defaults to the venue's zone, then to `InviteConfig.timeZone`. */
  zone?: string;
}

export interface GeoPoint {
  lat: number;
  lng: number;
}

/** Image the build pipeline will resize and encode (AVIF + WebP). `src` is relative to the couple folder. */
export interface ImageRef {
  src: string;
  alt: Localized;
  /** Focal point 0..1 used for art-directed crops (object-position and OG crop). */
  focus?: { x: number; y: number };
  /** Optional dominant colour or blurhash-like placeholder; computed at build if omitted. */
  placeholder?: string;
}

// ───────────────────────────── people ─────────────────────────────

export interface Person {
  /** Display name per language (names are transliterated, not translated, so provide each script). */
  name: Localized;
  /** Short name used in tight places (hero monogram, greeting). */
  short?: Localized;
  role?: Localized; // "Bride", "Groom" — or omit for same-sex or role-less couples
  bio?: LocalizedRich;
  portrait?: ImageRef;
  /** Parents / guardians line shown on the Couple section, e.g. "Son of Mr. X and Mrs. Y". */
  parentsLine?: LocalizedRich;
}

export interface Family {
  id: string;
  /** Which partner this family belongs to; `both` for a joint host line. */
  side: "partner1" | "partner2" | "both";
  name: Localized; // "The Sharma family"
  members?: { name: Localized; relation?: Localized }[];
  /** Shown in the Footer "With love from" block. */
  blessing?: LocalizedRich;
}

// ───────────────────────────── venues and events ─────────────────────────────

export interface Venue {
  id: string;
  name: Localized;
  address: LocalizedRich;
  geo: GeoPoint;
  /** Google Place ID gives the most reliable Google Maps deep link; geo is the fallback. */
  googlePlaceId?: string;
  /** Free text such as "Gate 2, parking opposite the temple". */
  arrivalNotes?: LocalizedRich;
  /** IANA zone for every event held here. Default `Asia/Kolkata`. */
  timeZone?: string;
  /** Photos shown in the Venue section; optional. */
  images?: ImageRef[];
}

/**
 * Per-guest visibility. Visibility is a PRESENTATION control, not a security boundary: hidden
 * events are still in the public bundle. For truly private events use `privateDelivery`
 * (architecture.md §2.4) or send those guests a separate link/WhatsApp message.
 */
export type Audience =
  | { kind: "all" }
  /** Visible to guests that carry ANY of these tags (tags are defined by the couple, free-form). */
  | { kind: "tags"; anyOf: string[] }
  /** Visible only when the guest token's event bitmask includes this event (index in `events[]`). */
  | { kind: "listed" };

export interface InviteEvent {
  /** Stable id, referenced by guest tokens, RSVP rows and calendar UIDs. Never reuse or reorder ids. */
  id: string;
  /** Free-form kind drives the default icon and the template's illustration slot. */
  kind:
    | "roka"
    | "engagement"
    | "haldi"
    | "mehendi"
    | "sangeet"
    | "baraat"
    | "wedding"
    | "reception"
    | "other";
  title: Localized;
  description?: LocalizedRich;
  starts: ZonedTime;
  /** Omit for "until late"; the .ics uses a 3 h default and the UI shows only the start. */
  ends?: ZonedTime;
  venueId: string;
  /** Dress code line: "Pastel ethnic", "Traditional — red and gold". */
  dressCode?: Localized;
  audience: Audience;
  /** Whether RSVP is collected for this event (per-event headcount). Default true. */
  rsvp?: boolean;
  /** Ritual notes / what to expect; shown in the expanded card. */
  notes?: LocalizedRich;
}

// ───────────────────────────── story, gallery, music ─────────────────────────────

export interface StoryBeat {
  id: string;
  title: Localized;
  body: LocalizedRich;
  /** Approximate date, shown as free text ("Summer 2019") so we never force a precision. */
  when?: Localized;
  image?: ImageRef;
}

export interface GalleryItem {
  image: ImageRef;
  caption?: Localized;
  /** Optional 2nd-tier "full" variant for the lightbox; omit to reuse `image`. */
  full?: ImageRef;
}

export interface Music {
  /** Our own licensed/royalty-free track; logged in assets/PROVENANCE.md. */
  track: {
    /** AAC-LC in M4A (universal). The build also emits an Opus variant when available. */
    src: string;
    title: string;
    artist?: string;
    /** Licence id (e.g. "CC0-1.0", "licence:epidemic-xyz"). The build fails when missing. */
    licence: string;
    durationSec: number;
    /** Gapless loop point; if absent the player loops with a 1.5 s fade. */
    loop?: boolean;
  };
  /** Volume 0..1 on first tap. Default 0.6. */
  startVolume?: number;
  /** Remember mute/unmute in localStorage per couple slug. Default true. */
  rememberChoice?: boolean;
}

// ───────────────────────────── RSVP, sharing ─────────────────────────────

export type RsvpMode = "form" | "whatsapp" | "both" | "off";

export interface Rsvp {
  mode: RsvpMode;
  /** Close date: the form switches to "RSVP closed — please call/WhatsApp" after this. */
  deadline?: ZonedTime;
  /** Apps Script / Worker endpoint. Required for `form` and `both`. */
  endpoint?: string;
  /** Cloudflare Turnstile site key (public). Optional hardening, see rsvp-and-delivery.md §4. */
  turnstileSiteKey?: string;
  /** E.164 number the WhatsApp message goes to, e.g. "+919800000000". Required for `whatsapp`/`both`. */
  whatsappTo?: string;
  /** Template string with {guest}, {attending}, {count}, {events}, {note}. Localized. */
  whatsappTemplate?: Localized;
  fields: {
    /** Always collected: attending yes/no/maybe per event, plus headcount ≤ `maxParty`. */
    maxParty: number;
    collectPhone?: boolean; // default false: data minimisation
    collectDietary?: boolean;
    collectNote?: boolean;
    collectSongRequest?: boolean;
  };
}

export interface Sharing {
  /** Used in <title>, og:title, share text. */
  title: Localized;
  description: Localized;
  /** Overrides the generated OG card. Otherwise the build renders 1200×630 from hero + names. */
  ogImage?: ImageRef;
  /** Canonical public URL, no guest token. Required for og:url and QR. */
  canonicalUrl: string;
  /** Pre-written WhatsApp forward text for the "share" button. {url} is replaced. */
  shareText?: Localized;
  /** `noindex` by default: invitations must not be searchable. */
  indexable?: boolean;
}

// ───────────────────────────── theme and i18n ─────────────────────────────

/**
 * Couple-level theme: a bounded set of tokens. The template maps them to its own CSS variables
 * (`--c-*`, `--font-*`, `--ease-*`) inside `@layer couple`, AFTER the template layer.
 * The build checks contrast (WCAG AA 4.5:1 for body text) and rejects palettes that fail.
 */
export interface ThemeTokens {
  /** Palette as OKLCH or sRGB hex; the build derives tints/shades for surfaces and borders. */
  palette: {
    paper: string;
    ink: string;
    accent: string;
    accent2?: string;
    /** Template-specific extra slots, validated against the template's declared list. */
    extra?: Record<string, string>;
  };
  /** Pick from the template's own font set; couples cannot add arbitrary fonts (bundle control). */
  fontPair?: string;
  /** 0 = static, 1 = full motion. Lets the couple ship a calmer invite. Default 1. */
  motionIntensity?: 0 | 0.5 | 1;
  /** Template-defined variants, e.g. T1: "haldi" | "midnight"; T2: "linen" | "ink". */
  variant?: string;
}

export interface LanguageConfig {
  /** Languages offered by the language switcher, in order. First is the default. */
  available: Lang[];
  /** If true, honour `?l=` and `navigator.languages` on first visit; guest token `l` wins. */
  autoDetect?: boolean;
  /**
   * Digit style for numerals shown by the countdown and dates: Western or the language's native
   * digits (Devanagari, Bengali…). Defaults per language: `latn` for en, native for hi/mr.
   */
  numberingSystem?: Partial<Record<Lang, string>>;
}

// ───────────────────────────── sections ─────────────────────────────

/** Sections the page can render, in default order. The template decides which it supports. */
export type SectionId =
  | "hero"
  | "couple"
  | "story"
  | "events"
  | "countdown"
  | "venue"
  | "gallery"
  | "rsvp"
  | "footer";

export interface SectionOverride {
  enabled?: boolean;
  /** Section heading override (otherwise the template's per-language UI string). */
  heading?: Localized;
}

// ───────────────────────────── the root ─────────────────────────────

export interface InviteConfig {
  /** Schema version; the build migrates older configs. */
  schema: 1;
  /** URL-safe, lowercase; used as folder name, path and RSVP sheet key. */
  slug: string;
  /** "t1" | "t2" (and later ids). Decides components, art and CSS. */
  template: string;

  couple: { partner1: Person; partner2: Person };
  families: Family[];

  /** Default zone for anything without one. */
  timeZone: string; // "Asia/Kolkata"

  /** Date the headline countdown targets. Defaults to the earliest `wedding` event. */
  countdownTo?: { eventId: string };

  venues: Venue[];
  events: InviteEvent[];

  /** Hero copy: tagline and the date line; the date line can be auto-formatted from the events. */
  hero: {
    tagline: Localized;
    image?: ImageRef; // optional photo layer in templates that allow it
    dateLine?: Localized; // overrides the auto-formatted date range
  };

  story?: { heading?: Localized; beats: StoryBeat[] };
  gallery?: { heading?: Localized; items: GalleryItem[] };
  music?: Music;
  rsvp: Rsvp;
  sharing: Sharing;

  theme: ThemeTokens;
  languages: LanguageConfig;

  /** Per-section toggles and heading overrides. */
  sections?: Partial<Record<SectionId, SectionOverride>>;

  /** Optional greeting templates, see GuestToken. `{name}` and `{names}` are substituted. */
  greetings?: {
    withName?: Localized; // "Dear {name},"
    withGroup?: Localized; // "Dear {names},"
    anonymous?: Localized; // "Dear friends and family,"
  };

  /** Free-text footer note, e.g. "No gifts, please" or a hashtag. */
  footerNote?: LocalizedRich;
}

// ───────────────────────────── guest links ─────────────────────────────

/**
 * Guest-specific link: `https://<host>/<slug>/?g=<token>`.
 *
 * `token` = base64url(JSON.stringify(GuestPayload)) with short keys, optionally + "." + 6-char MAC
 * for tamper-evidence of accidental edits. It carries NO secret, only presentation data. Names in
 * a URL are visible to anyone with the link; this is expected for a WhatsApp invitation, and the
 * recipient is the only person who has the link.
 *
 * Why in the query and not the fragment: a Worker can optionally read `?g=` to personalise the
 * OG card (rsvp-and-delivery.md §5.1). Sent by the generator CLI from a CSV of guests.
 */
export interface GuestPayload {
  /** Display name, or the group line: "Aarav & family". Max 60 chars. */
  n: string;
  /** Names for the RSVP form (party members), in order. Max 8. Optional. */
  p?: string[];
  /** Tags that gate `Audience.tags` events. */
  t?: string[];
  /** Bitmask of events (bit i = `events[i]`) for `Audience.listed`. */
  e?: number;
  /** Preferred language. */
  l?: Lang;
  /** Short opaque guest id used as the RSVP row key (not PII). */
  i: string;
}

/** Result of resolving the URL against the config; this is all the sections ever see. */
export interface GuestContext {
  payload: GuestPayload | null;
  greeting: string;
  visibleEventIds: string[];
  lang: Lang;
}

// ───────────────────────────── build output ─────────────────────────────

/** What the build inlines into the HTML (`<script type="application/json" id="invite">`). */
export interface NormalizedInvite {
  config: Omit<InviteConfig, "schema">;
  /** Epoch ms per event, precomputed from `local` + `zone`. The runtime never parses strings. */
  eventEpochs: Record<string, { start: number; end?: number }>;
  /** Hashed asset manifest: each ImageRef.src → { avif, webp, width, height, bytes }[]. */
  assets: Record<
    string,
    { w: number; h: number; variants: { type: string; url: string; w: number }[] }
  >;
  /** Fonts needed for the languages offered (so only those @font-face rules are emitted). */
  fonts: { family: string; lang: Lang[]; url: string; unicodeRange?: string }[];
  buildId: string;
}

/** Row appended to the RSVP sink (Sheet/D1). Kept flat so it maps 1:1 to a spreadsheet row. */
export interface RsvpSubmission {
  slug: string;
  guestId: string | null;
  name: string;
  /** eventId → attending count (0 = declined). */
  responses: Record<string, number>;
  phone?: string;
  dietary?: string;
  note?: string;
  songRequest?: string;
  lang: Lang;
  submittedAtUtc: string;
  /** Honeypot: must be empty. Time-trap: ms between render and submit (reject < 2000). */
  hp: "";
  elapsedMs: number;
  turnstileToken?: string;
}
