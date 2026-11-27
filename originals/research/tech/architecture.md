# Architecture proposal — originals/ (T1, T2)

Status: research proposal, 2026-11-27. Nothing here is built. Companion files: [`SUMMARY.md`](SUMMARY.md), [`animation-stack.md`](animation-stack.md), [`performance-budget.md`](performance-budget.md), [`rsvp-and-delivery.md`](rsvp-and-delivery.md), [`content-schema.ts`](content-schema.ts), [`sources.md`](sources.md).

Items marked **(measured)** come from throwaway experiments run in a scratch dir on this machine with the repo's installed packages (bundled with `bun build --minify`, gzip level default). Items marked **(unverified)** come from one low-authority source or from memory and must be confirmed in the pilot. Everything else cites [`sources.md`](sources.md).

## 0. What the repo already taught us

From `docs/plan/08-perf-audit.md` and the shim source:

| Lesson (recreations)                                                                                              | Consequence for originals                                                                                                         |
| ----------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Per-node scroll listeners forced layout on every tick (`city`: 15 s of Style & Layout in a 4.5 s scroll; ~8 fps). | No per-element JS scroll listeners, ever. Scroll-linked motion is CSS `animation-timeline`; the JS fallback is one shared source. |
| Eager 5–10 MB images; 35–90 MB of CDN image weight per template.                                                  | Hard per-layer and per-scene byte budgets enforced in the build (fail on overrun).                                                |
| Total blocking time 16 s before fixes; the Framer runtime plus shim is 137 KB gz before any template code.        | Own tiny runtime. Static HTML first, JS only for what needs it.                                                                   |
| `typegpu` costs 77.7 KB gz for a petals effect.                                                                   | No TypeGPU. Hero effects are CSS or hand-written Canvas2D/WebGL2 (≤ 3 KB gz), lazy and optional.                                  |
| `withFX` reimplements parallax/appear/loop on `motion` values per node (main-thread, JS-driven).                  | Replace with declarative CSS timelines where the browser supports them; `Motion` WAAPI/ScrollTimeline hybrid otherwise.           |

One new measurement that shapes everything below **(measured)**:

| Bundle (minified, gz)                                                                       | Size                                             |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `react` + `react-dom/client` (`hydrateRoot`), production                                    | **65.8 KB**                                      |
| `motion/react` (`motion`, `useScroll`); bundle also pulled in React core, but not react-dom | 61.1 KB                                          |
| `motion/react` `LazyMotion` + `domAnimation` + `m` (same caveat)                            | 41.9 KB                                          |
| `motion` (vanilla) `animate` + `scroll` + `inView`                                          | 30.8 KB (the hybrid `animate` is the heavy part) |
| `motion/mini` `animate` only                                                                | 3.5 KB                                           |
| `motion` `scroll` + `inView` only                                                           | 4.4 KB                                           |
| `motion/mini` `animate` + `scroll` + `inView`                                               | **7.3 KB**                                       |
| `lenis` 1.1.9                                                                               | 3.7 KB                                           |

So a plain React 19 SPA spends ~82 % of the ≤ 80 KB initial budget on the framework alone. That decides the rendering strategy (§1).

## 1. Rendering strategy: static HTML first, React for authoring, JS islands for interaction

**Recommendation.** Author sections as React 19 components (the stack is already installed; typed props, shared primitives), but **prerender the whole page to static HTML at build time** with `react-dom/server`, one output per couple. The browser receives finished HTML + CSS; the hero is visible and the animation CSS is already running before any JS executes.

JS is split into:

1. **`core.js` (target ≤ 8 KB gz, loaded `defer`, in the head with `modulepreload`).** Guest-token resolver and greeting patch, language switch, reduced-motion flag, the shared `IntersectionObserver`/scroll hub (§1.2), the envelope/intro choreography, the music control. Vanilla TypeScript, no framework. Uses `motion/mini` (3.5 KB) only if the intro needs it.
2. **Islands, each its own lazy chunk, loaded on visibility or interaction** (`IntersectionObserver` with `rootMargin: "400px"`): `Gallery` (lightbox + swipe), `Rsvp` (form, validation, submit), `Countdown` (tiny vanilla; ticking text only), `Map/Venue` actions, effects (petals/shader). Islands are vanilla or React depending on cost: RSVP and Gallery are the only candidates for React and both can be vanilla (a form and a scroll-snap track). **React hydration is the exception, not the default.**

Why not a plain React SPA: React+ReactDOM alone is 65.8 KB gz **(measured)**, the page cannot paint until JS downloads, parses and hydrates, and on a mid-range Android that main-thread cost is the TBT/INP problem this project has already paid for once (docs/plan/08). Static HTML gives the best LCP (the hero `<img>` is in the first HTML bytes and discoverable by the preload scanner) and CLS = 0 by construction (dimensions in markup).

Why not Astro/Next/another SSG framework: the repo has Vite + React 19 + Bun. A ~100-line build script (`tools/build-couple.ts`: Vite SSR build of an entry that calls `renderToStaticMarkup`, then writes `index.html`) avoids adding a dependency and a second mental model. If that script grows past ~300 lines, adopt `vite-react-ssg` or Astro islands instead (**decision revisit trigger**, §9).

Fallback if the team wants a plain SPA anyway: keep React but (a) prerender the hero shell, (b) hydrate sections lazily with `React.lazy` + `hydrateRoot` per section, (c) accept ≈ 66 KB for the first hydration chunk and loaded after LCP. This still fits ≤ 80 KB total initial only if `core.js` stays < 14 KB. Not recommended.

### 1.1 Config flow

```
couples/<slug>/invite.json  ──validate (Valibot/Zod, build only)──►  NormalizedInvite
        │                                                                │
        │   fonts subset by the couple's own text (§2.5)                 │ inlined as <script type=application/json>
        │   images → AVIF/WebP ladders + manifest (animation-stack.md §6)                   │ OG image + .ics + QR (SVG) emitted
        ▼                                                                ▼
   tools/build-couple.ts  ───────────────────────────────►  dist/<slug>/index.html + assets/*
```

- Config is JSON on disk, typed by `content-schema.ts` (draft in this folder). The build validates with a schema library **that never ships to the browser** (Valibot is ~1 KB tree-shaken but the point is zero runtime validation).
- Per-couple build over runtime-fetched config (decision in [`rsvp-and-delivery.md`](rsvp-and-delivery.md) §6.2): the page is fully static, OG tags exist in the HTML for the WhatsApp crawler, unused sections/languages/fonts are tree-shaken out, and there is no extra network request in front of LCP.
- `NormalizedInvite` stores the **precomputed UTC epoch** for every event (§2.3), so the runtime has no date parser and no timezone library.

### 1.2 One shared source for scroll and visibility

Rule: **at most one scroll listener and one `IntersectionObserver` per page**, owned by `core.js`.

- Native path (Chrome 115+, Edge 115+, Safari 26+, Firefox 159+, Baseline since 2026-10-27): scroll-linked effects are `animation-timeline: view()/scroll()` in CSS, so JS has no scroll code at all.
- Fallback path (older Safari/iOS < 26, older Firefox/WebViews): `core.js` runs **one** passive scroll handler gated by one IO that tracks only sections near the viewport; per frame it reads `scrollY` once and writes a single CSS custom property `--p` (0..1) on each _active_ section. All layers in the section derive their transform from `--p` in CSS (`translate3d(0, calc(var(--p) * var(--depth) * 1px), 0)`). Reads and writes are batched in one `requestAnimationFrame`, so there is no layout thrash and cost scales with visible sections, not total nodes.
- The same IO also drives "play only while visible" for loops (video, sprite, canvas) via `data-live` toggling, and `will-change` promotion on the active section only.

### 1.3 Progressive enhancement order

HTML (content, readable without JS) → CSS (layout, tokens, entrance and scroll animations via `@supports`) → `core.js` (intro, greeting, language, music) → islands. If JS fails, the invitation still shows names, dates, venues, the map link and a WhatsApp RSVP link (a plain `<a href="https://wa.me/…?text=…">` rendered at build time).

## 2. Content model

The full draft is in [`content-schema.ts`](content-schema.ts). Highlights and the reasoning behind them:

### 2.1 What a couple fills in

`InviteConfig` = `couple` (two `Person`s), `families[]`, `timeZone`, `venues[]`, `events[]`, `hero`, `story?`, `gallery?`, `music?`, `rsvp`, `sharing`, `theme`, `languages`, `sections?`, `greetings?`. Every user-visible string is `Localized` (`{ default, hi?, mr?, … }`); the build fails when a language listed in `languages.available` lacks a string for a required field, rather than silently falling back to English (**fail loud**, matching AGENTS.md).

### 2.2 Theme is a bounded token set, not free CSS

`ThemeTokens` = palette (`paper`, `ink`, `accent`, `accent2?`, template-declared extras), `fontPair` from the template's own set, `variant`, and a `motionIntensity` of 0 / 0.5 / 1. Couples cannot add fonts or CSS: that keeps bundle size, the contrast check (WCAG AA 4.5:1 enforced at build) and each template's design quality under our control. Art (illustration layers) is **template-owned**; the couple only supplies photos and text. Per-couple art customisation is a paid service handled by us, outside the schema.

### 2.3 Dates and timezones

Authored as local wall-clock plus IANA zone (`{ local: "2027-02-14T19:30", zone: "Asia/Kolkata" }`), the way a human thinks about "7:30 pm at the venue". The build computes UTC epoch ms and stores both. Rationale: binding an event to an IANA zone keeps it correct under DST changes for guests abroad (the guidance for scheduling future events, `coordinate-global-events` in the modern-web-guidance corpus), and precomputing removes `Temporal`/date libraries from the runtime (Temporal is not safe to assume everywhere yet **(unverified for Safari/Android WebView in 2026)**). Runtime formatting uses `Intl.DateTimeFormat(lang, { timeZone: venueZone, … })`, which handles Devanagari and other native numerals via `numberingSystem` (`languages.numberingSystem`). The countdown uses `Date.now()` against the stored epoch and shows the venue-zone wall-clock beneath it ("Sun 14 Feb, 7:30 pm IST") so overseas guests see both.

Edge cases the schema handles: multi-day events (`ends`), events at venues in different zones (per-venue `timeZone`, e.g. a destination wedding), "late evening" with no end (`ends` omitted), and open-ended hero date ranges (auto-formatted from the earliest and latest event, overridable via `hero.dateLine`).

### 2.4 Guest-specific links and per-guest event visibility

URL: `https://<host>/<slug>/?g=<token>`. Token = `base64url(JSON.stringify(GuestPayload))`, short keys:

```
{ "n": "Aarav & family", "p": ["Aarav","Meera","Kabir"], "t": ["friends","mehendi"], "e": 5, "l": "hi", "i": "g017" }
```

- `n` → greeting ("Dear Aarav & family"), `p` pre-fills the RSVP party list, `t`/`e` gate event visibility, `l` picks the language, `i` is the RSVP row key (not PII).
- The generator is a CLI: `bun run links <slug> guests.csv` → writes `links.csv` with each guest's URL and a ready-to-paste WhatsApp message. The couple never sees JSON.
- **Why self-contained payload instead of an opaque token + roster:** a roster shipped to the client leaks every guest's name to every guest; a roster behind an API needs a backend. A self-contained payload exposes only that guest's own data to that guest. Optional 6-character MAC suffix catches accidental truncation when links get mangled by chat apps. **It is not a security feature**: names in a URL are readable by anyone holding the link, which is the same threat model as every WhatsApp invite today.
- **Visibility is presentation, not access control.** `Audience.tags|listed` hides events in the UI, but the config is public in the page. If a couple needs a truly private event (e.g. a family-only ceremony they do not want others to see at all), the supported answers are: (a) send those guests a separate link to a separate per-guest build that includes the event, (b) later, an optional Worker that injects the private event from KV only when a valid MAC is presented (see risks §9). The README for couples states this plainly.
- Where the token lives: **query string, not fragment**, so an optional Cloudflare Worker can read it to personalise the OG card (`rsvp-and-delivery.md` §5.1). Because the query is sent to the host, use `Referrer-Policy: strict-origin-when-cross-origin` and `<meta name="robots" content="noindex">` so tokens do not leak through outbound links or search.
- Clean-up: after the wedding the canonical page can be replaced with a "Thank you" scene; per-guest URLs keep working but stop collecting RSVPs.

### 2.5 i18n, Indic scripts, font subsetting

**Language model.** `languages.available` is an ordered list (first = default). Launch set for the Indian market: `en, hi, mr, gu, ta, te, kn, ml, bn, pa` (templates declare which they support; a language needs its font fallback tested in both templates). The page is prerendered **once in the default language**, and language switch is client-side: all localized strings live in the inlined JSON, each translatable node carries `data-i18n="path"`, and the switcher swaps `textContent`, `lang` and `dir` (`dir` stays `ltr` for every Indic script; Urdu/Arabic would need `rtl`, not in scope). A guest whose token carries `l: "hi"` gets Hindi on first paint via a **tiny inline head script** that sets `document.documentElement.lang` and picks the right prerendered string before first paint, preventing a flash of English. For maximum LCP safety, couples that go mostly-Hindi can set the default language to `hi` at build.

Alternative considered: one prerendered HTML file per language (`/slug/`, `/slug/hi/`). It is the cleanest for SEO and WhatsApp previews in the guest's language, doubles build output, and breaks the one-link-per-guest model; keep as a later option (`languages.prerender: "all"`), not v1.

**Fonts.** Principles:

1. **Self-host WOFF2**, `font-display: swap` for body, `optional` for decorative display fonts so late fonts never swap and shift layout. Preload only the hero display font that paints the LCP text.
2. **Subset by the couple's own text.** The build gathers every string for every offered language (names, event titles, dates rendered with each numbering system, UI strings) and runs `fonttools pyftsubset --text-file=… --layout-features='*' --flavor=woff2`. A couple's Devanagari text is a few hundred unique code points; the full Noto Sans Devanagari variable font covers thousands of glyphs. I did not measure the delta in this research (no suitable font file is licensed into this repo yet); the pilot must record "full vs text-subset" bytes per script **(unverified assumption: ≥ 70 % smaller)**.
3. **Never subset away shaping tables.** Indic scripts need GSUB/GPOS (conjuncts, reph, matras reorder). `--layout-features='*'` keeps them; `--glyphs`-only or "Unicode range only" subsetting can silently break conjuncts. Test with a conjunct-heavy sample string per script (`क्ष त्र ज्ञ श्र`, Tamil `க்ஷ`, Malayalam chillus).
4. **Generic fallback subsets** via `unicode-range` for the offered scripts, so a language the guest does not use is never downloaded. Google's own pattern is per-script subsets with `unicode-range` split (`developers.googleblog.com`, Fontsource `devanagari` subset files) **(Fontsource splits by script; the 2×2 split is a Google Fonts convention)**.
5. Variable fonts (`wght`) over multiple static weights when ≥ 2 weights are used (one file); static single weight when only one weight is needed.
6. Font licences: OFL fonts only; each logged in `assets/PROVENANCE.md` (README ground rule). Noto Sans/Serif Devanagari and the other Noto Indic families are OFL (Google Fonts metadata).
7. `lang` attribute on every localized node, so font fallback, hyphenation and line-breaking (`word-break`, `line-break`) are script-correct. Line-height tokens per script (`--lh-devanagari: 1.7`; Indic scripts need more than Latin).
8. **User-typed text** (RSVP names, notes) uses the system UI font stack, so we never need a glyph outside the subset.

## 3. Component architecture

### 3.1 Layers

```
originals/app/src/
  core/        pure TypeScript, no React: config load, guest token, i18n, time, calendar (.ics),
               share (maps/wa.me links), scroll hub, reduced-motion, audio engine
  primitives/  Section, Stage, Layer, Reveal, Picture, LocalizedText, Countdown, MusicToggle,
               RsvpForm, AddToCalendar, MapButton, Lightbox, Marquee/Ticker (shared building blocks)
  sections/    Hero, Couple, Story, Events, Countdown, Venue, Gallery, Rsvp, Footer
               (semantic markup + slots; no look of their own)
  templates/
    t1/        tokens.css, layout.css, art manifest, scene compositions, intro (envelope)
    t2/        tokens.css, layout.css, art manifest, scene compositions, intro
  tools/       build-couple.ts, links.ts, og.ts, fonts.ts, images.ts, perf.ts
```

### 3.2 Sections are headless; templates are skins

A section component renders **semantic HTML with stable `data-*` hooks and named slots** (`<Section id="events" data-scene="…">`), reads data through the `core` selectors, and contains no visual styling beyond layout-neutral defaults. A template then provides, per section:

- a **layout recipe** (CSS: grid/flow/snap, spacing scale),
- a **scene** (the art layers and which `ParallaxLayer`s sit behind/before the content, animation-stack.md §6),
- optional **replacement components** for any section (T2 may replace `Events` completely instead of skinning it).

This is the "headless + skin + slot override" pattern: sections guarantee behaviour and accessibility (heading levels, landmark roles, focus order, `aria-live` on the countdown), skins decide appearance. T1 and T2 share ~70 % of the code (everything in `core/` and `primitives/`) and ~0 % of the look.

### 3.3 How T1 and T2 share primitives but look nothing alike

| Concern         | Shared primitive                                                      | T1                                                                                        | T2                                                                                                                 |
| --------------- | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Scroll model    | `Stage` with `mode: "flow" \| "pinned" \| "snap" \| "horizontal"`     | continuous vertical scroll through layered illustrated scenes (`flow` + `pinned` moments) | a different model: e.g. `snap` full-height chapters or `horizontal` track (decided in `design/`, no coupling here) |
| Motion language | `Reveal` (variants as CSS custom properties: distance, ease, stagger) | soft, long eases, drift, parallax depth                                                   | crisp, short, typographic reveals, little or no depth                                                              |
| Intro           | `Intro` slot + `core/audio` tap-gate                                  | envelope opens                                                                            | whatever design chooses; same gate and same audio engine                                                           |
| Art             | `Layer`/`Picture` + build-time ladders                                | transparent layered illustration                                                          | photo-forward or type-led; may use zero raster art                                                                 |
| Type & colour   | CSS tokens (§3.4)                                                     | its own font pair + palette                                                               | its own font pair + palette                                                                                        |
| Event cards     | `Events` section (data + a11y)                                        | illustrated tiles                                                                         | list/timeline/ticket, own CSS                                                                                      |

Shared motion/interaction code is language-neutral (timings come from tokens), so T2 does not inherit T1's feel by accident. A contract test renders both templates with a worst-case config (very long names in Devanagari, 6 events, 40 gallery images, missing optional blocks) and asserts no overflow, CLS = 0, and a11y checks pass for each template. This doubles as the `break-ui` pass for content variation.

### 3.4 Theming with CSS variables

Three token tiers in `@layer`s so ordering is explicit and specificity wars are impossible:

```css
@layer reset, tokens, base, template, couple;

/* tokens: primitive → semantic, defined by the template */
@layer tokens {
  :root {
    --c-paper: oklch(0.97 0.01 85); /* from couple.theme.palette.paper */
    --c-ink: oklch(0.25 0.02 40);
    --c-accent: oklch(0.62 0.17 35);
    --surface: var(--c-paper);
    --on-surface: var(--c-ink);
    --ease-soft: cubic-bezier(0.22, 1, 0.36, 1);
    --reveal-distance: 24px;
    --motion: 1; /* 0 | 0.5 | 1 from theme.motionIntensity, 0 when reduced-motion */
  }
}
```

- The couple's palette is injected by the build as a short `<style>` block (a dozen variables) in `@layer couple`; derived tints/shades are computed at build with OKLCH math so the runtime stays arithmetic-free. Contrast is checked at build.
- Tailwind v4 is already in the stack. **Recommendation:** use it _inside_ templates for layout utilities only if the generated CSS for a template stays small (budget ≤ 18 KB gz CSS per route, `performance-budget.md`); otherwise hand-written CSS with `@layer` is smaller and more art-directable. `@theme` maps to the same token names so both approaches share variables. Decision deferred to the pilot (measure).
- `prefers-reduced-motion` and the couple's `motionIntensity` both resolve into one custom property, `--motion` (0 disables spatial motion in CSS via `calc(var(--reveal-distance) * var(--motion))` and in JS via the same variable read once).

### 3.5 Section catalogue

| Section     | Data                                | Behaviour owned by the primitive                                                                                 | Notes                                                                              |
| ----------- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Hero        | names, date line, tagline, hero art | LCP image slot with `fetchpriority="high"`; intro gate; greeting line ("Dear Aarav & family")                    | The only section whose assets are preloaded.                                       |
| Couple      | two `Person`s, families             | portrait reveal; localized parents line                                                                          |                                                                                    |
| Story       | `StoryBeat[]`                       | scroll-chaptered reveal; text-first (works with images off)                                                      |                                                                                    |
| Events      | `InviteEvent[]` filtered by guest   | per-event "Add to calendar" and "Directions"; expandable details (`<details>`)                                   | Visibility from guest context.                                                     |
| Countdown   | `countdownTo` epoch                 | one vanilla ticker; `aria-live="off"`, labelled for screen readers; stops at 0, switches to "Today!"/"Thank you" | Counts only while visible (IO), computes from `Date.now()`, no drift accumulation. |
| Venue / Map | `Venue`                             | deep links (Google/Apple/geo), copy-address, no iframe                                                           | Static art map, not a tile embed (MBs of tiles).                                   |
| Gallery     | `GalleryItem[]`                     | CSS scroll-snap track, lazy images, lightbox via View Transition or `<dialog>`                                   | Island.                                                                            |
| RSVP        | `Rsvp`, guest party                 | form → endpoint, honeypot, time-trap, Turnstile optional, offline queue, WhatsApp confirmation                   | Island; keyboard and screen-reader first.                                          |
| Music       | `Music`                             | tap-gate unlock, mute toggle, `visibilitychange` pause, Media Session                                            | See `rsvp-and-delivery.md` §1 and `animation-stack.md`.                            |
| Footer      | families blessing, note, share      | share (Web Share API, falls back to `wa.me`), QR                                                                 |                                                                                    |

## 4. Folder and build layout: separate package, not new routes

**Recommendation: a separate Vite app at `originals/app/` with its own `package.json`, `vite.config.ts`, `tsconfig.json`, lint config and lockfile, with no imports crossing the boundary in either direction.**

```
originals/
  README.md  plan/  research/
  app/                      # the only code root
    package.json            # name: @invitez/originals, own deps (react, motion, valibot, sharp, fonttools wrapper)
    vite.config.ts  tsconfig.json  .oxlintrc.json  .oxfmtrc.json
    src/ …                  # §3.1
    couples/<slug>/invite.json, photos/
    assets/                 # our art + PROVENANCE.md (ground rule)
    tools/                  # build/links/og/fonts/perf scripts
```

Reasons, in order of weight:

1. **Legal separation.** The copyrighted recreations live in `src/`, `public/t/`, `research/`. A separate package makes "nothing from there ships in originals" a mechanical property: `originals/app/package.json` has no workspace link to the root, the tsconfig has no path to `../../src`, and an `oxlint` rule (`no-restricted-imports` on `../../**`, `**/research/**`, `**/framer*`) fails the build on any crossing. Extracting to its own repo is `git subtree split --prefix=originals -b originals-only` (or `git filter-repo --subdirectory-filter originals`), with zero code changes.
2. **Dependency hygiene.** The root app depends on `@ui-sdk/*`, `typegpu`, `lenis`, the Framer shim; originals must not inherit any of them. Own `node_modules` makes accidental use a compile error.
3. **Different build.** The originals app is an SSG pipeline producing per-couple static folders; the root app is an SPA with route-level code-splitting. Different Vite configs, different budgets (`≤ 80 KB` vs the root's `≤ 120 KB`).
4. **Tooling isolation.** Root `bun run check` today runs `oxlint`/`oxfmt` over the whole repo (root `.oxlintrc.json` ignores only the listed paths, and root `tsconfig.json` `include` is `src`, `scripts`, `vite.config.ts`, so tsc already skips `originals/`). Add `originals/**` to root `ignorePatterns` for both lint and fmt, and give `originals/app` its own `check` script; CI runs both.

Rejected: new routes inside the existing Vite app. It would share one dependency graph with the copyrighted code (hard to prove clean provenance), pull the shim/typegpu/lenis into the module graph by accident, and make the later extraction a surgery job.

Scripts to expose in `originals/app/package.json`: `dev`, `build` (all couples), `build:couple -- <slug>`, `links -- <slug> guests.csv`, `perf -- <slug>`, `check` (lint + fmt check + tsc + the budget gate). The `check` script follows the repo's rule: judge by exit code.

## 5. Quality gates in the build (cheap to add, expensive to skip)

- **Budget gate** (`performance-budget.md` §2): `build` fails when initial JS gz, CSS gz, hero bytes, per-layer bytes or per-scene decoded-memory exceed limits.
- **Provenance gate:** every file under `assets/` and every `music.track` must have a `PROVENANCE.md` row with licence; the build fails otherwise.
- **Dimension gate:** every `<img>` has `width`/`height`; every layer has an explicit aspect-ratio box (CLS = 0).
- **Contrast gate:** couple palette vs both surfaces at AA.
- **i18n gate:** every `Localized` required by the config has every offered language.
- **Reduced-motion gate:** a Playwright run with `prefers-reduced-motion: reduce` asserts that no transform animations are running (`document.getAnimations()` filtered by property).

## 6. Observability without third-party scripts

No analytics SDK. Optional: `PerformanceObserver` for LCP/CLS/INP via the `web-vitals`-style attribution in ≤ 1 KB, sent with `navigator.sendBeacon` to the same RSVP endpoint only when the couple enables it and the guest has not enabled Save-Data. Default off. Reason: personal-data minimisation and bundle size.

## 7. Where this differs from the recreations

|         | Recreations (`src/`)                                                | Originals                                      |
| ------- | ------------------------------------------------------------------- | ---------------------------------------------- |
| Runtime | Framer runtime + shim + `motion` (≈ 137 KB gz before template code) | static HTML + ≤ 8 KB core + lazy islands       |
| Scroll  | per-node `withFX` listeners batched in a shim                       | CSS scroll/view timelines; one shared fallback |
| Images  | CDN-exact originals (up to 90 MB per template)                      | build-time ladders under hard byte budgets     |
| Audio   | `preload="metadata"` + `autoPlay` (fidelity)                        | tap-gate, `preload="none"` until engaged       |
| Effects | typegpu 77 KB gz                                                    | CSS/Canvas2D/WebGL2 ≤ 3 KB, lazy, optional     |

## 8. Phased adoption (informs the plan, not scope of this task)

1. Spike (1–2 days): static-first skeleton with one scene, CSS `view()` parallax, `core.js` hub, budget gate; measure LCP/INP/scroll trace on the Moto G Power profile. This is the go/no-go for §1.
2. Content pipeline: schema, build, fonts, images, OG, `.ics`, links CLI.
3. T1 sections; T2 sections.
4. RSVP and delivery.

## 9. Risks and open questions

Collected centrally in [`SUMMARY.md`](SUMMARY.md#risks-and-open-questions); the architecture-specific ones:

1. **Static-first vs React comfort.** The team knows React; the recommended runtime is mostly vanilla. Mitigation: React remains the authoring layer and prerender engine; spike decides. Revisit trigger: if `build-couple.ts` exceeds ~300 lines or islands need more than two React-hydrated components, move to Astro or `vite-react-ssg`.
2. **Language switch without per-language prerender** may flash on slow phones if the default language differs from the guest's. Mitigation: inline head script applied before first paint, plus per-guest default via token. Needs a CLS check with Hindi (taller line-height).
3. **Private events cannot be truly private** in a static bundle. The couple needs to know. Optional Worker later.
4. **`content-visibility: auto` + scroll-driven timelines on the same subtree** are both new interactions. Test that off-screen sections with `content-visibility: auto` still animate correctly when they enter (known edge: timelines attach to the subject's box, which `content-visibility` preserves via `contain-intrinsic-size`). Spike item.
5. **Font subsetting dependency** (`fonttools`, Python) in a Bun repo. Alternatives: `subset-font` (npm, HarfBuzz WASM) keeps the toolchain in JS. Choose in the pilot, using the conjunct-heavy test strings.
6. **Tailwind v4 CSS size** vs hand-written CSS per template (§3.4).
