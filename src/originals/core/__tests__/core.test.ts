import { describe, expect, test } from "bun:test";
import {
  bodyScript,
  collectRouteAssets,
  headScript,
  type ChunkLike,
} from "../build/first-paint-plugin";
import { FIRST_PAINTS, firstPaintBackground, validateFirstPaints } from "../first-paint";
import { buildIcs, calendarData, googleCalendarUrl, icsEscape, icsFold } from "../calendar";
import { countdownFor, countdownState } from "../countdown";
import { demoInvite as cfg } from "../demo";
import {
  assertMarathiStacks,
  fontStacksFor,
  fontVarsFor,
  stackFamilies,
  type LangFontStacks,
} from "../fonts/langFonts";
import { fontFaceCss, parseGoogleCss } from "../fonts/selfhost";
import { langAttrs, MEAL_LABELS, t, UI } from "../i18n";
import { clampVolume, fadeVolume } from "../sections/AudioGate";
import { decodeGuestToken, encodeGuestToken, resolveGuest, visibleEvents } from "../guest";
import { mapLinks } from "../maps";
import { inviteMetaTags } from "../meta";
import {
  buildSubmission,
  initialDraft,
  isRsvpClosed,
  submitRsvp,
  validateRsvp,
  whatsappText,
  whatsappUrl,
} from "../rsvp/rsvp";
import {
  eventTimes,
  formatDateSpan,
  formatDay,
  formatTimeRange,
  zonedDateKey,
  zonedToEpoch,
} from "../time";
import type { InviteConfig, InviteEvent } from "../types";

const ev = (id: string): InviteEvent => {
  const e = cfg.events.find((x) => x.id === id);
  if (!e) throw new Error(id);
  return e;
};
const ids = (events: InviteEvent[]) => events.map((e) => e.id);
const IST = "Asia/Kolkata";

describe("time zones", () => {
  test("wall clock in IST → UTC", () => {
    expect(new Date(zonedToEpoch("2027-02-20T17:00", IST)).toISOString()).toBe(
      "2027-02-20T11:30:00.000Z",
    );
  });

  test("DST zones resolve on both sides of the change", () => {
    // New York springs forward on 2027-03-14 at 02:00.
    expect(new Date(zonedToEpoch("2027-03-13T12:00", "America/New_York")).toISOString()).toBe(
      "2027-03-13T17:00:00.000Z",
    );
    expect(new Date(zonedToEpoch("2027-03-14T12:00", "America/New_York")).toISOString()).toBe(
      "2027-03-14T16:00:00.000Z",
    );
    expect(new Date(zonedToEpoch("2027-07-01T09:30", "Europe/London")).toISOString()).toBe(
      "2027-07-01T08:30:00.000Z",
    );
  });

  test("malformed local times throw", () => {
    expect(() => zonedToEpoch("20 Feb 2027", IST)).toThrow();
  });

  test("formats in the event's zone, whatever the runner's zone", () => {
    const times = eventTimes(cfg, ev("baraat-pheras"));
    expect(times.zone).toBe(IST);
    expect(formatTimeRange(times, "en")).toMatch(/^5:00\s?pm – 9:30\s?pm$/i);
    expect(formatDay(times.start, times.zone, "en")).toBe("Saturday, 20 February 2027");
    expect(formatDay(times.start, times.zone, "hi")).toContain("शनिवार");
    expect(formatDay(times.start, times.zone, "hi")).toContain("20");
    // Late-evening IST is already the next day in UTC+14 but still the 19th in IST.
    const sangeetEnd = eventTimes(cfg, ev("sangeet-cocktail")).end;
    expect(zonedDateKey(sangeetEnd, IST)).toBe("2027-02-19");
    expect(zonedDateKey(sangeetEnd, "Pacific/Kiritimati")).toBe("2027-02-20");
  });

  test("cover date span", () => {
    expect(formatDateSpan(cfg, cfg.events, "en")).toBe("19 – 21 February 2027");
    expect(formatDateSpan(cfg, [ev("haldi-chooda")], "en")).toBe("20 February 2027");
  });

  test("open-ended events default to 3 h and show only the start", () => {
    const e: InviteEvent = { ...ev("sangeet-cocktail"), ends: undefined };
    const times = eventTimes(cfg, e);
    expect(times.end - times.start).toBe(3 * 3600_000);
    expect(formatTimeRange(times, "en")).toMatch(/^7:30\s?pm$/i);
  });
});

describe("guest tokens", () => {
  test("payload round-trips, including Devanagari names", () => {
    const token = encodeGuestToken({
      n: "मेहता परिवार",
      i: "m01",
      t: ["tier2_extended_and_friends"],
      l: "hi",
      s: 3,
    });
    expect(token).toMatch(/^[A-Za-z0-9_-]+$/);
    expect(decodeGuestToken(token)).toEqual({
      n: "मेहता परिवार",
      i: "m01",
      t: ["tier2_extended_and_friends"],
      l: "hi",
      s: 3,
      p: undefined,
      e: undefined,
    });
  });

  test("malformed tokens are rejected", () => {
    expect(decodeGuestToken("not base64 !")).toBeNull();
    expect(decodeGuestToken("abc")).toBeNull();
    expect(decodeGuestToken(encodeGuestToken({ n: "", i: "x" }))).toBeNull();
    expect(decodeGuestToken(encodeGuestToken({ n: "A", i: "x", l: "xx" as "en" }))).toBeNull();
    expect(decodeGuestToken(encodeGuestToken({ n: "A", i: "x", e: -1 }))).toBeNull();
    expect(decodeGuestToken(encodeGuestToken({ n: "x".repeat(61), i: "x" }))).toBeNull();
  });

  test("config groups resolve first", () => {
    const { guest } = resolveGuest(cfg, "sharma-family");
    expect(guest?.source).toBe("group");
    expect(guest?.seats).toBe(4);
    expect(guest?.lang).toBe("hi");
    expect(guest?.name).toBe("Sharma Family");
  });

  test("unknown tokens are reported, not thrown", () => {
    expect(resolveGuest(cfg, "nobody")).toEqual({ guest: null, invalidToken: "nobody" });
    expect(resolveGuest(cfg, null)).toEqual({ guest: null });
  });
});

describe("event visibility", () => {
  const all = ids(cfg.events);
  const forToken = (token: string | null) =>
    ids(visibleEvents(cfg, resolveGuest(cfg, token).guest));

  test("tiers scope the schedule", () => {
    expect(forToken("sharma-family")).toEqual(all);
    expect(forToken("ananya-dev")).toEqual([
      "sangeet-cocktail",
      "baraat-pheras",
      "farewell-reception",
    ]);
    expect(forToken("rohan-mumbai")).toEqual(["farewell-reception"]);
  });

  test("anonymous visitors follow guestGroups.anonymous", () => {
    expect(forToken(null)).toEqual(all);
    const strict: InviteConfig = {
      ...cfg,
      guestGroups: { ...cfg.guestGroups, anonymous: "tier3_reception_only" },
    };
    expect(ids(visibleEvents(strict, null))).toEqual(["farewell-reception"]);
  });

  test("payload bitmask adds events on top of tiers", () => {
    const token = encodeGuestToken({
      n: "Priya",
      i: "p1",
      t: ["tier3_reception_only"],
      e: 0b00001,
    });
    expect(forToken(token)).toEqual(["welcome-mehendi", "farewell-reception"]);
  });

  test('audience "all" is always visible', () => {
    const open: InviteConfig = {
      ...cfg,
      events: cfg.events.map((e) =>
        e.id === "haldi-chooda" ? { ...e, audience: "all" as const } : e,
      ),
    };
    expect(ids(visibleEvents(open, resolveGuest(open, "rohan-mumbai").guest))).toEqual([
      "haldi-chooda",
      "farewell-reception",
    ]);
  });
});

describe(".ics and calendar links", () => {
  const data = calendarData(cfg, ev("baraat-pheras"), "en", "https://example.invalid/o/rann");
  const ics = buildIcs([data], Date.UTC(2026, 10, 27, 10, 0, 0));

  test("UTC times, CRLF, required fields", () => {
    expect(ics.startsWith("BEGIN:VCALENDAR\r\nVERSION:2.0\r\n")).toBe(true);
    expect(ics.endsWith("END:VCALENDAR\r\n")).toBe(true);
    expect(ics).toContain("\r\nDTSTART:20270220T113000Z\r\n");
    expect(ics).toContain("\r\nDTEND:20270220T160000Z\r\n");
    expect(ics).toContain("\r\nDTSTAMP:20261127T100000Z\r\n");
    expect(ics).toContain("UID:baraat-pheras@kavya-siddharth.invite");
    expect(ics).toContain("GEO:24.6015;73.6747");
    expect(ics.replace(/\r\n /g, "")).toContain(
      "SUMMARY:Baraat & Wedding Ceremony · Kavya & Siddharth",
    );
    expect(ics.split("\r\n").filter((l) => l.startsWith("BEGIN:VEVENT"))).toHaveLength(1);
  });

  test("escapes TEXT and folds lines at 75 octets without splitting characters", () => {
    expect(icsEscape("a,b;c\\d\ne")).toBe("a\\,b\\;c\\\\d\\ne");
    for (const line of ics.split("\r\n"))
      expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75);
    const folded = icsFold(`DESCRIPTION:${"हल्दी ".repeat(20)}`);
    expect(folded.split("\r\n ").join("")).toBe(`DESCRIPTION:${"हल्दी ".repeat(20)}`);
    const hi = buildIcs([calendarData(cfg, ev("haldi-chooda"), "hi")]);
    expect(hi.replace(/\r\n /g, "")).toContain("SUMMARY:हल्दी एवं चूड़ा रस्म · काव्या & सिद्धार्थ");
  });

  test("Google Calendar link", () => {
    const url = new URL(googleCalendarUrl(data));
    expect(url.hostname).toBe("calendar.google.com");
    expect(url.searchParams.get("dates")).toBe("20270220T113000Z/20270220T160000Z");
    expect(url.searchParams.get("location")).toContain("Lakeside Mandap Pavilion");
  });

  test("maps deep links", () => {
    const links = mapLinks(cfg.venues[0]);
    expect(links.google).toBe(
      "https://www.google.com/maps/search/?api=1&query=Fateh+Sagar+Lake%2C+Udaipur%2C+Rajasthan",
    );
    expect(links.apple).toContain("ll=24.6015%2C73.6747");
    expect(links.directions).toContain("destination=24.6015%2C73.6747");
  });
});

describe("countdown", () => {
  const at = (iso: string) => new Date(iso).getTime();

  test("before: full units until the start", () => {
    const s = countdownFor(cfg, at("2027-02-18T11:29:59Z"));
    expect(s).toEqual({
      phase: "before",
      remaining: 2 * 86_400_000 + 1000,
      days: 2,
      hours: 0,
      minutes: 0,
      seconds: 1,
    });
  });

  test("day-of: from local midnight, before and after the start", () => {
    // 00:30 IST on the 20th is still the 19th in UTC.
    expect(countdownFor(cfg, at("2027-02-19T19:00:00Z"))).toMatchObject({
      phase: "day-of",
      started: false,
    });
    expect(countdownFor(cfg, at("2027-02-20T12:00:00Z"))).toMatchObject({
      phase: "day-of",
      started: true,
    });
  });

  test("day-of continues past midnight while the event runs, then after", () => {
    const start = zonedToEpoch("2027-02-20T22:00", IST);
    const end = zonedToEpoch("2027-02-21T02:00", IST);
    expect(countdownState(zonedToEpoch("2027-02-21T01:00", IST), start, end, IST).phase).toBe(
      "day-of",
    );
    expect(countdownState(zonedToEpoch("2027-02-21T03:00", IST), start, end, IST).phase).toBe(
      "after",
    );
  });

  test("after: the next local day", () => {
    expect(countdownFor(cfg, at("2027-02-20T18:31:00Z")).phase).toBe("after");
  });
});

describe("rsvp", () => {
  const ui = { errName: "name", errNoEvent: "none", errCount: "count", errMeal: "meal" };
  const guest = resolveGuest(cfg, "ananya-dev").guest;
  const events = visibleEvents(cfg, guest);

  test("prefills from the guest link and validates per event", () => {
    const draft = initialDraft(cfg, events, guest);
    expect(draft.name).toBe("Ananya & Dev");
    expect(Object.keys(draft.answers)).toEqual(ids(events));
    expect(draft.answers["baraat-pheras"].count).toBe(2);
    expect(validateRsvp(cfg, { ...draft, name: "" }, 2, ui)).toEqual({
      name: "name",
      events: "none",
    });
    draft.answers["baraat-pheras"] = { attending: true, count: 3, meal: null };
    expect(validateRsvp(cfg, draft, 2, ui)).toEqual({
      "count:baraat-pheras": "count",
      "meal:baraat-pheras": "meal",
    });
    draft.answers["baraat-pheras"] = { attending: true, count: 2, meal: "jain" };
    draft.answers["sangeet-cocktail"] = { attending: false, count: 2, meal: null };
    expect(validateRsvp(cfg, draft, 2, ui)).toEqual({});

    const sub = buildSubmission(cfg, draft, guest, "en", 5000, Date.UTC(2026, 11, 1));
    expect(sub.guestId).toBe("ananya-dev");
    expect(sub.responses).toEqual([
      { eventId: "sangeet-cocktail", attending: false, count: 0, meal: "none" },
      { eventId: "baraat-pheras", attending: true, count: 2, meal: "jain" },
    ]);
    const text = whatsappText(cfg, sub, "en");
    expect(text).toContain("✓ Baraat & Wedding Ceremony: 2 attending");
    expect(whatsappUrl("+91 98000 00000", text)).toStartWith(
      "https://wa.me/919800000000?text=RSVP%20for",
    );
  });

  test("posts text/plain JSON (no CORS preflight) and fails loud on rejection", async () => {
    const withEndpoint: InviteConfig = {
      ...cfg,
      rsvp: { ...cfg.rsvp, endpoint: "https://script.example/exec" },
    };
    const draft = initialDraft(cfg, events, guest);
    draft.answers["farewell-reception"] = { attending: true, count: 1, meal: "veg" };
    const sub = buildSubmission(cfg, draft, guest, "en", 4000);
    let seen: RequestInit | undefined;
    const ok = (async (_url: string, init: RequestInit) => {
      seen = init;
      return new Response(JSON.stringify({ ok: true }));
    }) as unknown as typeof fetch;
    expect(await submitRsvp(withEndpoint, sub, ok)).toEqual({ mode: "endpoint" });
    expect(seen?.method).toBe("POST");
    const headers = (seen?.headers ?? {}) as Record<string, string>;
    expect(headers["Content-Type"]).toStartWith("text/plain");
    expect(JSON.parse(String(seen?.body)).guestId).toBe("ananya-dev");
    const rejecting = (async () =>
      new Response(JSON.stringify({ ok: false, error: "too fast" }))) as unknown as typeof fetch;
    expect(submitRsvp(withEndpoint, sub, rejecting)).rejects.toThrow("too fast");
  });

  test("mock mode stores to localStorage when no endpoint is set", async () => {
    const store = new Map<string, string>();
    (globalThis as { localStorage?: unknown }).localStorage ??= {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => store.set(k, v),
    };
    const sub = buildSubmission(cfg, initialDraft(cfg, events, guest), guest, "en", 4000);
    const original = console.info;
    console.info = () => undefined;
    try {
      expect(await submitRsvp(cfg, sub)).toEqual({ mode: "mock" });
    } finally {
      console.info = original;
    }
    expect(JSON.parse(localStorage.getItem("oc-rsvp:kavya-siddharth") ?? "[]")).toHaveLength(1);
  });

  test("deadline closes the form", () => {
    expect(isRsvpClosed(cfg, Date.UTC(2027, 0, 15, 18, 0))).toBe(false);
    expect(isRsvpClosed(cfg, Date.UTC(2027, 0, 15, 18, 30))).toBe(true);
  });
});

describe("meta and fonts", () => {
  test("noindex by default, guest greeting in the title", () => {
    const { title, tags } = inviteMetaTags(cfg, resolveGuest(cfg, "rohan-mumbai").guest, "en");
    expect(title).toBe("Kavya & Siddharth — 19–21 February 2027, Udaipur · Dear Rohan");
    expect(tags.find((t) => t.id === "robots")?.content).toBe("noindex, nofollow");
  });

  test("parses Google's CSS2 response and always writes font-display: swap", () => {
    const css = `/* devanagari */
@font-face {
  font-family: 'Mukta';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url(https://fonts.gstatic.com/s/mukta/v1/a.woff2) format('woff2');
  unicode-range: U+0900-097F, U+200C-200D;
}
/* latin */
@font-face {
  font-family: 'Mukta';
  font-style: normal;
  font-weight: 400;
  src: url(https://fonts.gstatic.com/s/mukta/v1/b.woff2) format('woff2');
  unicode-range: U+0000-00FF;
}`;
    const blocks = parseGoogleCss(css);
    expect(blocks.map((b) => b.subset)).toEqual(["devanagari", "latin"]);
    expect(blocks[0].unicodeRange).toBe("U+0900-097F, U+200C-200D");
    const rule = fontFaceCss(blocks[1], "/o/rann/fonts");
    expect(rule).toContain("font-display: swap;");
    expect(rule).toContain('url("/o/rann/fonts/mukta-normal-latin-400.woff2")');
  });
});

describe("languages and per-language fonts", () => {
  const stacks: LangFontStacks = {
    en: { display: '"Eczar", serif', body: '"Mukta", sans-serif' },
    mr: { display: '"Tiro Devanagari Marathi", serif' },
  };

  test("mr is a first-class language: lang attrs, Marathi dates, guest tokens", () => {
    expect(langAttrs("mr")).toEqual({ lang: "mr", "data-script": "indic" });
    const times = eventTimes(cfg, ev("baraat-pheras"));
    expect(formatDay(times.start, times.zone, "mr")).toContain("शनिवार");
    expect(decodeGuestToken(encodeGuestToken({ n: "देशपांडे कुटुंब", i: "d1", l: "mr" }))?.l).toBe("mr");
  });

  test("stacks fall back to en role by role; mr must be declared", () => {
    expect(fontVarsFor(stacks, "mr")).toEqual({
      "--oc-font-display": '"Tiro Devanagari Marathi", serif',
      "--oc-font-body": '"Mukta", sans-serif',
    });
    expect(fontStacksFor(stacks, "hi").display).toBe('"Eczar", serif');
    expect(() => fontStacksFor({ en: stacks.en }, "mr")).toThrow('no "mr" font stack');
  });

  test("rejects Marathi stacks led by fonts without Marathi forms", () => {
    expect(() => assertMarathiStacks({ en: {}, mr: { display: "'Rozha One', serif" } })).toThrow(
      "Rozha One",
    );
    expect(() => assertMarathiStacks({ en: {}, mr: { body: "Hind, sans-serif" } })).toThrow("Hind");
    expect(() => assertMarathiStacks(stacks)).not.toThrow();
    expect(stackFamilies(' "Baloo 2" , sans-serif')).toEqual(["Baloo 2", "sans-serif"]);
  });
});

describe("audio fade", () => {
  test("volume stays in [0, 1] even when rAF time precedes the start", () => {
    expect(fadeVolume(-16, 1500, 0.6)).toBe(0);
    expect(fadeVolume(750, 1500, 0.6)).toBeCloseTo(0.3);
    expect(fadeVolume(5000, 1500, 0.6)).toBe(0.6);
    expect(fadeVolume(100, 0, 0.6)).toBe(0.6);
    expect(fadeVolume(5000, 1500, 1.4)).toBe(1);
    expect(clampVolume(Number.NaN)).toBe(0);
  });
});

describe("Marathi UI strings", () => {
  test("every core UI string and meal label has Marathi", () => {
    for (const [key, text] of Object.entries(UI))
      expect([key, text.mr]).not.toContainEqual(undefined);
    for (const text of Object.values(MEAL_LABELS)) expect(text.mr).toBeTruthy();
    expect(t(UI.submit, "mr")).toBe("उत्तर पाठवा");
  });
});

describe("first paint", () => {
  const chunk = (fileName: string, extra: Partial<ChunkLike> = {}): ChunkLike => ({
    type: "chunk",
    fileName,
    ...extra,
  });
  const bundle: Record<string, ChunkLike> = {
    entry: chunk("assets/index.js", { isEntry: true, imports: ["assets/vendor-react.js"] }),
    react: chunk("assets/vendor-react.js"),
    route: chunk("assets/route.js", {
      moduleIds: [
        String.raw`D:\repo\src\originals\core\route.tsx`,
        String.raw`D:\repo\src\originals\core\demo.ts`,
      ],
      imports: ["assets/vendor-react.js", "assets/hooks.js"],
      viteMetadata: { importedCss: new Set(["assets/hooks.css"]) },
    }),
    hooks: chunk("assets/hooks.js"),
    oc: chunk("assets/oc.js", {
      facadeModuleId: "/repo/src/originals/opening-credits/index.tsx",
      imports: ["assets/route.js", "assets/hooks.js", "assets/Gallery.js"],
      viteMetadata: { importedCss: new Set(["assets/oc.css"]) },
    }),
    gallery: chunk("assets/Gallery.js"),
    css: { type: "asset", fileName: "assets/oc.css" },
  };

  test("collects the route + template chunks, minus what the entry already loads", () => {
    expect(collectRouteAssets(bundle, ["opening-credits"])).toEqual({
      "opening-credits": {
        js: ["/assets/route.js", "/assets/hooks.js", "/assets/oc.js", "/assets/Gallery.js"],
        css: ["/assets/hooks.css", "/assets/oc.css"],
      },
    });
    expect(() => collectRouteAssets(bundle, ["rann"])).toThrow("src/originals/rann/index.tsx");
  });

  test("first-paint.json is valid, never white, and covers the shipped templates", () => {
    expect(Object.keys(FIRST_PAINTS)).toEqual(expect.arrayContaining(["opening-credits", "rann"]));
    expect(firstPaintBackground("unknown")).not.toMatch(/^#fff/i);
    const bad = { templates: { x: { ...FIRST_PAINTS.rann, background: "#FFFFFF" } } };
    expect(() => validateFirstPaints(bad)).toThrow("must not be white");
    expect(() => validateFirstPaints({ templates: { x: { title: "" } } })).toThrow();
  });

  test("the inline scripts do nothing outside /o/<slug>", () => {
    const head = headScript({});
    expect(head).toContain("if(!m)return;");
    expect(head).toContain("if(!p)return;");
    expect(bodyScript()).toContain("if(!p)return;");
  });
});
