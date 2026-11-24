# Beach (`/demos/beach`) — Porting Notes

- **Route / ID:** `/demos/beach` (`Ui__iBMEi`)
- **Entry source:** `framer-source/src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/KIeUFKAL6yh9ASi53v5G/X01Aijf2SvsAWz4D5cel/Ui__iBMEi.js` (185 KB)
- **Closure size:** 51 resolved files (**49 to port**, 2 demo-only to strip), 42 mapped assets (~38.8 MB total; ~26 MB images)
- **Page heights:** Mobile 14,920 px · Tablet (1024) 11,641 px · Desktop 11,768 px

## 1. Source Graph vs City

- **Already ported for City (33 byte-identical modules):**
  - Core code components (7): `Audio.js`, `Badge.js` (`withoutFramerBadge`), `Combined.js` (`withoutFramerUI`), `Countdown.js`, `SlideShow.js`, `Slider.js`, `SmoothScroll_Prod.js`
  - Shared utilities & vendor (26): `UsePageVisibility.js`, `OIjZRBmWDcIE2B6qgG1j/*` (17), `@motionone/*` + `hey-listen` + `tslib` + `lenis.mjs` (8)
- **Shared with other templates, NOT City (3 byte-identical modules):**
  - `DvdUC6gqM.js` (`FamilyMessage`, `[bb615d5525]`) — shared with `laavan`, `thalassa`
  - `TfVJaka8I.js` (`Message`, `[b0dc15918f]`) — shared with `ayodhya`, `laavan`, `thalassa`
  - `ZRbsVaPgC.js` (`ThingToKnowInfo`, `[f2d798b67c]`) — shared with `laavan`, `thalassa`
- **Unique to Beach (12 non-page modules):**
  - Canvas components (10 — same stems as `laavan`/`thalassa` but distinct Beach SHA-256 variants): `JP1lk4ZGx.js` (`ParentSNames`, `[7793d2e468]`), `TY5o_js_2.js` (`CoupleSNames2`, `[5d7838a8a1]`), `WWcA4xoYs.js` (`Names`, `[33970b003b]`), `dnS84hjFr.js` (`WhatsAppLink`, `[14d562046d]`), `fTpkHQ_TJ.js` (`CoupleSName`, `[120b2abc5e]`), `jQWVylDLi.js` (`SeeTheRoute`, `[44cd6e2ae9]`), `qW0bAXyVu.js` (`Mantra2`, `[c4adfa8015]`), `r2lOaxLNK.js` (`Moon`, `[d98f9c1f67]`), `sFD5X5Hsy.js` (`FamilyNames2`, `[5c98ef2baa]`), `vdZO2iG_9.js` (`EventCard`, `[4d537b2c70]`)
  - CSS & metadata (2): `O_RrSeicO.js` (`[b96ca7b96c]`), `Ui__iBMEi.js` (`metadataProvider`)

## 2. Framer Shim APIs Beyond City

- **Added vs City:** None.
- **City APIs unused here (2):** `SmartComponentScopedContainer`, `runTasksWithYield`.

## 3. Special Effects, Scripts & Fonts

- **64-Lantern sky engine:** 64 `Lantern` layers, each combining `withOptimizedAppearEffect` spring rise (`y: 100–900`, `rotate: ±10–30°`, 5.2s bounce 0.2) **and** `withFX` parallax (`speed: 30–70`). Directly exercises the `values: g` appear+parallax composition built for City. `Names` also has parallax 70% + spring rise (`y: 400`, `rotate: 12–15°`).
- **Sticky window-display rooms (6–8 sticky rules):** `Section 2 › Structure` teal 3D `Window display` room + clay-sculpture couple; sunburst Map CTA, seashell WhatsApp RSVP medallion, full-moon Instagram CTA.
- **3-up SlideShow:** Draggable, 3s autoplay, gap 10, padding 47, arrows + dots, spring 200/40 (3 visible on desktop, 1 on phone).
- **Loops & scroll transforms:** 1 loop (hot-pink music toggle `scale 1→1.1`), 0 scroll-linked transforms.
- **Smooth scroll:** `SmoothScroll_Prod` (Lenis) intensity `20` (duration 2.0s).
- **No particles, no WebGL shaders, no Video, no RTL.**
- **Scripts & fonts:** Devanagari mantra `"ॐ श्री गणेशाय नम"` in `Gotu`. Families: `Cormorant Upright`, `Cormorant`, `Cormorant Infant`, `Gotu`, `Manrope` (Buy pill only).

## 4. Breakpoints & Extra Media Queries

- Standard 3 Framer breakpoints (same thresholds as City):
  - Desktop `fk1mso`: `(min-width: 1200px)`
  - Tablet `17wdq5j`: `(min-width: 810px) and (max-width: 1199.98px)`
  - Phone `1b6hho4`: `(max-width: 809.98px)`
- No extra custom breakpoint widths.

## 5. Demo-Only Nodes & Links to Strip

- **Files to strip (2):** `KHQgVYK_f.js` (`Watermark`), `LpQMHSxlP.js` (`FloatingButton`).
- **Page nodes to strip (13):** Watermark overlays and `Buy button stack` / `FloatingButton` (which also passes an unused 45-country geo-pricing prop).
- **Demo-only links:** `https://rzp.io/rzp/beach`, placeholder `https://missingpiecedesign.com` (neutralize vendor links per `DESIGN.md`).

## 6. Known Original Bugs (Preserve vs Skip)

- **Skip (demo-only):** Dormant 45-country currency price table passed to `FloatingButton` — stripped with the Buy pill.
- **Preserve (part of original look/copy):**
  - Mixed demo venues (Taj Exotica Goa + one card saying `"JW Mariott Mussoorie"` with single `"r"`).
  - Leftover `#BadriKiDulhania` hashtag and `VEGA lodge` staff copy.
  - Devanagari mantra without final visarga (`"ॐ श्री गणेशाय नम"`).
  - Countdown at `00:00:00:00` (past date).

## 7. Reference Captures Available

- **Status:** **COMPLETE** (E1 + E2 + E3 all present in `templates/beach/screenshots/reference/`).
  - Breakpoints: `1024x768` (16 segments + contact sheet), `breakpoints.json`
  - Style oracles: `390`, `1024`, `1440`
  - Intro timeline: `intro/390` (62 frames), `intro/1440` (62 frames)
  - Interactions: 35 captures
  - E2 scroll frames: `scroll/390` (117), `scroll/1024` (91), `scroll/1440` (91)
  - E3 videos: `scrollthrough-390.webm`, `scrollthrough-1440.webm`

## 8. Porting Risk & Suggested Order

- **Risk:** **Low–Medium** — zero new shim APIs, same lantern+parallax engine as City (64 vs 59 layers), no shaders/canvas; main work is porting its 10 Beach-specific canvas components and verifying the 3-up Slideshow and window-display sticky layout.
- **Suggested order:** **Batch 1 (Worker 2, anchor for the Beach/Laavan/Thalassa family)** — ports `DvdUC6gqM`, `TfVJaka8I`, and `ZRbsVaPgC` for `laavan`, `thalassa`, and `ayodhya`, and already has full reference captures.
