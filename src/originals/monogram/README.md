# Monogram (`/o/monogram`)

The couple launched like a fashion house (Jacquemus / Aesop): a bespoke typographic monogram
built from their initials in Latin and Devanagari, giant initials that glide and lock together on
scroll, bold colour blocks, editorial type and crisp photos. Spec: section "2. Monogram" of
`originals/research/new-concepts/modern.md`.

Query params: `?g=<token>` (guest; filters events and prefills the RSVP), `?lang=en|hi`,
`?palette=bone|terracotta|noir`, `?sheet=1` (monogram specimen sheet).

## Sections

| #   | section                   | file                | entrance / motion                                                                                                                                                     |
| --- | ------------------------- | ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | House gate                | `Gate.tsx`          | framed bone card, monogram, invocation with `॥` dandas, guest line, Enter + score                                                                                     |
| 2   | Hero: the kinetic lock-up | `Hero.tsx`          | 200svh sticky track; initials glide, rotate and settle into the monogram below the faces; rule draws in, stamp settles; header crest takes over at p ≥ 0.9            |
| 3   | The couple                | `Couple.tsx`        | host statement; two founder plates (FIG. A / B), offset grid                                                                                                          |
| 4   | The houses                | `Houses.tsx`        | both families, equal billing on sand, hairline split, elders' blessing                                                                                                |
| 5   | Our story: three notes    | `Story.tsx`         | numbered dossier, alternating photo / prose, `2022 · Mumbai` stamps                                                                                                   |
| 6   | Schedule: colour-blocked  | `Schedule.tsx`      | one band per invited event (`?g=`); 4:5 photo, time + zone, muhurat, venue, 3-swatch dress code, Maps / .ics / Google Calendar, guest note, jump to that event's RSVP |
| 7   | Countdown monolith        | `CountdownBand.tsx` | tabular numerals between hairlines, monogram watermark at 6 %; before / day-of / "Married N days"; Devanagari digits in hi                                            |
| 8   | Venue, travel & concierge | `Concierge.tsx`     | venue plate + tabbed index (getting there, stays with copyable block codes, weather + gifts + livestream, FAQ), WhatsApp desk                                         |
| 9   | Lookbook                  | `Lookbook.tsx`      | full-bleed / 2:3 diptychs / 21:9 breather, FIG. plates, core `<dialog>` lightbox                                                                                      |
| 10  | RSVP guest card           | `GuestCard.tsx`     | monogram stamp, per-event toggles, headcount stepper ≤ seats, meal pills, note, WhatsApp fallback; success shows a confirmation and a monogrammed pass PNG            |
| 11  | Keepsake mark             | `Keepsake.tsx`      | Latin / Devanagari, lockup choice, transparent / canvas ground; SVG + 2048 px PNG                                                                                     |
| 12  | Colophon                  | `Colophon.tsx`      | ink band, 96 px mark, "House of A & B · 2027", the 3 palettes, visible credits + COPYRIGHTED flag, link to the specimen sheet                                         |

Entrances: photos wipe `clip-path: inset(8% 0 0 0) → inset(0)` (650 ms), type rises 12 px
(`ui.tsx`, core `<Reveal mode="once">`). Idle loops stay sparse, as the spec asks: the hero
portrait's 20 s drift, the countdown tick and the sound EQ. Sections below the hero mount only
after the gate opens, so the first load lays out just the gate and the hero.

## The monogram engine (`monogramEngine.ts`)

One pure solver in a 400×400 space feeds `<MonogramMark>`, the hero, the exports and the pass.

- **Latin.** Initials are classified as diagonal, curved or stem. Auto mode picks:
  - **diagonal seal** for identical initials or two stems (A&A, I&J);
  - **rule & counter** for two wide letters, or two diagonals where one is wide (M&W);
  - **interlock** otherwise (K&S, A&V), with a kerning table and a canvas-coloured knockout
    halo on solid grounds only.
- **Devanagari.** Each name yields its first akshara (`Intl.Segmenter`, continued across the
  virama: काव्या → का, श्रीया → श्री). Auto mode picks:
  - **shirorekha rail** for clean aksharas. One bar is drawn exactly on Tiro Devanagari
    Marathi's measured headline (0.66–0.7275 em above the baseline; matras rise to 1.015 em,
    lower signs drop to 0.28 em, measured by canvas scan), so the two glyphs read as one line,
    with a bindu between and no double bar;
  - **vertical seal** when either akshara has a top matra or a conjunct. Spacing comes from
    the same metrics.
  - At crest size, vertical seals collapse to the rail.
  - Devanagari is never tracked, split or knocked out; it is rendered with `lang` hi/mr for
    Marathi `locl`.
- The specimen sheet (`?sheet=1`) shows K&S, A&A, M&W, I&J, A&V, Q&J, क&स, का&सि, श्री&प्रि and
  Marathi ल&श. Each appears at card, 56 px and 28 px crest size, plus a live pair tester.

### Kinetic hero

Each moving piece is the same SVG drawn with a subset of parts (`<MonogramSvg parts>`), so the
locked frame is pixel-identical to the mark. Each glyph is drawn twice:

- espresso ink behind the portrait;
- ivory inside the portrait's clip.

A letter is therefore ink on bone and ivory over the photo at every scroll position, with no
veil and no halo over photographs. Only `transform` and `opacity` animate. Chromium runs it on a
native `view-timeline`; elsewhere core's `--p` hub drives it through a smoothstep. Under reduced
motion the hero renders pre-locked with no track.

## Palettes, languages, fonts

- 3 palettes: Atelier Bone & Espresso (default), Terracotta & Sun, and Noir & Ivory. In Noir the
  wedding band stays alabaster, so no sacred ceremony sits on black. Switch in the colophon or
  with `?palette=`.
- en/hi, because the demo's events, story and FAQ exist in both. Marathi is ready: there is a
  Marathi-safe `mr` stack (Tiro Devanagari Marathi + Noto Sans Devanagari), and the MG copy and
  config names have `mr`. A Marathi couple adds `"mr"` to `languages.available` together with
  Marathi content.
- Self-hosted fonts (OFL): Fraunces (variable, normal + italic), DM Sans, IBM Plex Mono, Tiro
  Devanagari Marathi and Noto Sans Devanagari. Devanagari loads only via `unicode-range` when it
  is used. DM Sans and Noto are variable fonts and are served as one file each.

## Media

- Our generated demo couple (`originals/research/assets/shootout/agy-work-oc/`) plus Pexels
  stills, graded by `pipeline/photos.ts` from `pipeline/sources.json` into AVIF + WebP.
- The hero is `04-laughing-closeup`, not the agy-plus rooftop photo that Tana Bana and Vachan
  share.
- Credits are in `public/o/monogram/CREDITS.md` and visible in the colophon, marked
  "COPYRIGHTED — replace before selling".
- Screenshots: `bun run build`, then `bunx vite preview --port 5109`, then
  `uv run --with playwright --with pillow python src/originals/monogram/pipeline/shots.py --base http://localhost:5109 [--widths 390,768,1440] [--query "lang=hi&g=sharma-family" --suffix=-hi] [--sheet]`.

## Performance (Lighthouse mobile)

Lighthouse 13.6, mobile preset, `bun run build` + `bunx vite preview --port 5109 --strictPort`,
`/o/monogram`, 2026-11-29. Runs 2 and 3 were taken after deferring the below-fold sections
until the gate opens; run 1 is the baseline before that change.

| metric                | run 1 (before) | run 2  | run 3  |
| --------------------- | -------------- | ------ | ------ |
| Performance score     | 51             | 72     | 71     |
| FCP                   | 0.8 s          | 0.8 s  | 0.8 s  |
| LCP                   | 4.5 s          | 4.2 s  | 4.2 s  |
| TBT                   | 4,130 ms       | 560 ms | 580 ms |
| CLS                   | 0.003          | 0.002  | 0.002  |
| Speed Index           | 4.7 s          | 2.4 s  | 2.4 s  |
| Transfer (first load) | 475 KB         | 421 KB | 421 KB |

- Route chunk: `monogram` JS is **25.5 KB gz** and its CSS is 9.6 KB gz. Shared vendor-react is
  70 KB.
- The LCP element is the hero photo (62 KB AVIF). Its 0.52 s resource-load delay is the route's
  JS discovering it. **Open:** a `monogram` entry in core's `first-paint.json` (background
  `#F6F2EB`, ink `#181614`, preload `hero-480.avif` + Fraunces normal) would remove that delay
  and the `#111` body behind the bone page. That file is core-owned, so this has been requested.
