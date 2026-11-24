# Thalassa (`/demos/thalassa`) — Porting Notes

- **Route / ID:** `/demos/thalassa` (`RIzhuPJFx`)
- **Entry source:** `framer-source/src/JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74/framerusercontent.com/modules/otHYdTTuot84TOalFzlU/p5ZPCs47oUyRAgd2oOQ9/RIzhuPJFx.js` (186 KB)
- **Closure size:** 54 resolved files (**52 to port**, 2 demo-only to strip), 44 mapped assets (~34.1 MB total; 29.4 MB images; shares MP3 with `whimsical`)
- **Page heights:** Mobile 14,448 px · Tablet (1024) 11,642 px · Desktop 11,429 px

## 1. Source Graph vs City

- **Already ported for City (33 byte-identical modules):**
  - Core code components (7): `Audio.js`, `Badge.js` (`withoutFramerBadge`), `Combined.js` (`withoutFramerUI`), `Countdown.js`, `SlideShow.js`, `Slider.js`, `SmoothScroll_Prod.js`
  - Shared utilities & vendor (26): `UsePageVisibility.js`, `OIjZRBmWDcIE2B6qgG1j/*` (17), `@motionone/*` + `hey-listen` + `tslib` + `lenis.mjs` (8)
- **Shared with other templates, NOT City (8 byte-identical modules — ALL 8 ALREADY PORTED BY `beach` + `laavan`!):**
  - Shared with `beach` & `laavan` (3): `DvdUC6gqM.js` (`FamilyMessage`, `[bb615d5525]`), `TfVJaka8I.js` (`Message`, `[b0dc15918f]`), `ZRbsVaPgC.js` (`ThingToKnowInfo`, `[f2d798b67c]`)
  - Shared with `laavan` only (4): `JP1lk4ZGx.js` (`ParentSNames`, `[d0b7150e3a]`), `fTpkHQ_TJ.js` (`CoupleSName`, `[6a2ead4cd3]`), `r2lOaxLNK.js` (`Moon`, `[3b3427439a]`), `rq8ScqC49.js` (`sharedStyle1`, `[884f5f997f]`)
  - Shared with 9 templates (1): `siteMetadata.js`
- **Unique to Thalassa (10 non-page modules — Christian/Thalassa variants of the Beach/Laavan component stems):**
  - Canvas components (6): `DtOkRSoak.js` (`FamilyNames`, `[29db7b756d]`), `RRPdHuubF.js` (`Names`, `[10abc9dc0c]`), `TY5o_js_2.js` (`CoupleSNames2`, `[5f95f42f2a]`), `aK3fHxEtT.js` (`EventCard`, `[8fc8ad0cb0]`, 33.4 KB), `dnS84hjFr.js` (`WhatsAppLink`, `[6b78325ebe]`), `jQWVylDLi.js` (`SeeTheRoute`, `[572f4d7b43]`)
  - CSS & metadata (4): `O_RrSeicO.js` (`[715c50406c]`), `pFbPMbKug.js` (`sharedStyle`, `[e57a486e78]` — carries the `499px` extra media query!), `pZtFgdZoW.js` (`sharedStyle`, `[d613650d63]`), `RIzhuPJFx.js` (`metadataProvider`)

## 2. Framer Shim APIs Beyond City

- **Added vs City:** None.
- **City APIs unused here (2):** `SmartComponentScopedContainer`, `runTasksWithYield`.

## 3. Special Effects, Scripts & Fonts

- **64-Lantern sky engine:** Identical to `beach` / `laavan` — 64 lanterns on mobile (57 on desktop), `hard-light` blend, on-load spring rise (5.2s, bounce 0.2) + 64–65 `withFX` parallax layers (`speed: 30–70`, `adjustPosition: false`), clipped at the end of `Section 1`. Note: several lanterns settle at different resting rotations per breakpoint.
- **Shadow-box window displays & CTAs (6 sticky rules):** Two 3D shadow-box `Window display` dioramas (`Section 2` cake-topper couple + `Section 4` diamond ring on rope), gold sun Map CTA, teal clam-shell WhatsApp RSVP, full-moon Instagram CTA.
- **Responsive 1/2/3-up SlideShow:** Shows 1 slide on Phone, 2 on Tablet, 3 on Desktop (80 px corner radius, 3s autoplay, spring 200/40).
- **Loops & scroll transforms:** 1 loop (hot-pink music toggle pulse), 0 scroll-linked transforms.
- **Smooth scroll:** `SmoothScroll_Prod` (Lenis) intensity `20` (duration 2.0s).
- **No particles, no WebGL shaders, no Video, no RTL.**
- **Scripts & fonts:** Latin only (Christian template, no mantra). Families: `Cormorant Upright`, `Cormorant Infant`, `Cormorant`, `Manrope` (Buy pill only). Note intentional overlapping display names (`line-height: ~0.3em`) in Section 2 and Section 4.

## 4. Breakpoints & Extra Media Queries

- Standard 3 Framer page breakpoints:
  - Desktop `jha1kb`: `(min-width: 1200px)`
  - Tablet `x6yb53`: `(min-width: 810px) and (max-width: 1199.98px)`
  - Phone `12lqr5j`: `(max-width: 809.98px)`
- **Extra CSS text-style breakpoints** (same as `laavan`, from `pFbPMbKug.js` / `rq8ScqC49.js`):
  - `@media (max-width:499px) and (min-width:0)` and `@media (max-width:1199px) and (min-width:500px)` (`.framer-styles-preset-136xhwt`)
  - `@media (max-width:809px) and (min-width:0)` and `@media (max-width:1199px) and (min-width:810px)` (`.framer-styles-preset-8kmtwf`)
  - Reference captures therefore include `480x844`, `700x844`, and `1024x768` breakpoint sets.

## 5. Demo-Only Nodes & Links to Strip

- **Files to strip (2):** `KHQgVYK_f.js` (`Watermark`), `LpQMHSxlP.js` (`FloatingButton`).
- **Page nodes to strip (14):** Six stacked watermark layers + `"Trans"` transparent overlay veil + `Buy button stack` / `FloatingButton`.
- **Demo-only links:** `https://rzp.io/rzp/meenaaya` (wrong demo Buy link!), `https://rzp.io/rzp/thalassa`, `https://www.missingpieceinvites.com` (footer credit), `https://www.instagram.com/missingpieceinvites/`. _(Keep the real Google Maps link `maps.app.goo.gl/KkbUf2f8FMicTXxDA`.)_

## 6. Known Original Bugs (Preserve vs Skip)

- **Skip (demo-only):** Demo Buy pill links to `rzp.io/rzp/meenaaya` instead of `thalassa` — stripped with `FloatingButton`; footer credit link to `missingpieceinvites.com`.
- **Preserve (part of original look/copy):**
  - Mobile footer `Content` stack (922 px) overflows clipped `Footer` (784 px) — preserve clipping behavior verbatim.
  - Overlapping ~0.3em line-height on `"Bride & Groom"` and closing `"Joshua & Vanessa"` names.
  - Copy slips: `"Monday, 4th Feb 2026"`, `"Friday, March 9th 2026"`, `"Looking forward to see you"`, countdown target `2026-02-04` at `00:00:00:00`.

## 7. Reference Captures Available

- **Status:** **INCOMPLETE — missing ALL E2 scroll frames and E3 scrollthrough videos!**
  - Present: Breakpoints `480x844` (18 segs), `700x844` (18 segs), `1024x768` (16 segs), `breakpoints.json`; Style oracles `390`, `1024`, `1440`; Intro `intro/390` (62), `intro/1440` (62); Interactions (37).
  - **Missing:** `scroll/390`, `scroll/1024`, `scroll/1440`, `scrollthrough-390.webm`, `scrollthrough-1440.webm`.
  - **Action before Phase 4 verification:** run `research/missingpieceinvites/_scripts/worker3/capture_reference.py --slugs thalassa` (without `--quick`).

## 8. Porting Risk & Suggested Order

- **Risk:** **Low–Medium** — structurally identical to `beach` and `laavan`, 0 new shim APIs, reuses 8 shared modules from `beach` + `laavan`. Watch the `499px` typography media query and breakpoint-varying lantern resting rotations.
- **Suggested order:** **Batch 2 (Worker 2, after deferred captures finish)** — completes the `beach` → `laavan` → `thalassa` family cleanly.
