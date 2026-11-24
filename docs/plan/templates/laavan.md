# Laavan (`/demos/laavan`) — Porting Notes

- **Route / ID:** `/demos/laavan` (`v7ioiZkQ5`)
- **Entry source:** `framer-source/src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/hhp9GoWjff9HMAoAmfxn/vUz4oLhCKGHyyjO7Ye4d/v7ioiZkQ5.js` (187 KB)
- **Closure size:** 54 resolved files (**52 to port**, 2 demo-only to strip), 45 mapped assets (~41.3 MB total; 7.7 MB MP3)
- **Page heights:** Mobile 14,729 px · Tablet (1024) 11,641 px · Desktop 11,816 px

## 1. Source Graph vs City

- **Already ported for City (33 byte-identical modules):**
  - Core code components (7): `Audio.js`, `Badge.js` (`withoutFramerBadge`), `Combined.js` (`withoutFramerUI`), `Countdown.js`, `SlideShow.js`, `Slider.js`, `SmoothScroll_Prod.js`
  - Shared utilities & vendor (26): `UsePageVisibility.js`, `OIjZRBmWDcIE2B6qgG1j/*` (17), `@motionone/*` + `hey-listen` + `tslib` + `lenis.mjs` (8)
- **Shared with other templates, NOT City (7 byte-identical modules):**
  - Shared with `beach`, `thalassa` (and `ayodhya` for `Message`) (3): `DvdUC6gqM.js` (`FamilyMessage`, `[bb615d5525]`), `TfVJaka8I.js` (`Message`, `[b0dc15918f]`), `ZRbsVaPgC.js` (`ThingToKnowInfo`, `[f2d798b67c]`)
  - Shared with `thalassa` only (4): `JP1lk4ZGx.js` (`ParentSNames`, `[d0b7150e3a]`), `fTpkHQ_TJ.js` (`CoupleSName`, `[6a2ead4cd3]`), `r2lOaxLNK.js` (`Moon`, `[3b3427439a]`), `rq8ScqC49.js` (`sharedStyle1`, `[884f5f997f]`)
- **Unique to Laavan (11 non-page modules):**
  - Canvas components (8, Sikh/Laavan variants of Beach/Thalassa stems): `DtOkRSoak.js` (`FamilyNames`, `[ae31b10b2b]`), `H6x490qUt.js` (`JoinUs`, `[8bdfcec49c]`), `RRPdHuubF.js` (`Names`, `[eeec4e169d]`), `TY5o_js_2.js` (`CoupleSNames2`, `[8bf0666fb4]`), `aK3fHxEtT.js` (`EventCard`, `[e203b43829]`), `dnS84hjFr.js` (`WhatsAppLink`, `[28ba0e3449]`), `jQWVylDLi.js` (`SeeTheRoute`, `[ace3a993d6]`), `qW0bAXyVu.js` (`Mantra2`, `[f80370f569]`)
  - CSS & metadata (3): `O_RrSeicO.js` (`[7f29fb2ee7]`), `pFbPMbKug.js` (`sharedStyle`, `[33776d42b4]` — carries the `499px` extra media query!), `v7ioiZkQ5.js` (`metadataProvider`)

## 2. Framer Shim APIs Beyond City

- **Added vs City:** None.
- **City APIs unused here (2):** `SmartComponentScopedContainer`, `runTasksWithYield`.

## 3. Special Effects, Scripts & Fonts

- **64-Lantern sky engine:** Identical to Beach — 64 `Lantern` layers with on-load spring rise (5.2s, bounce 0.2) + parallax `speed: 30–70`, plus 25 layers with phone-specific FX overrides.
- **Sticky window-display rooms (6–8 sticky rules):** Same lower-page structure as Beach (window display, 3-up Slideshow, seashell WhatsApp RSVP, moon Instagram CTA).
- **Loops & scroll transforms:** 1 loop (music toggle pulse), 0 scroll-linked transforms.
- **Smooth scroll:** `SmoothScroll_Prod` (Lenis) intensity `20` (duration 2.0s).
- **No particles, no WebGL shaders, no Video, no RTL.**
- **Gurmukhi script & font fallback (CRITICAL):** Mool Mantar `"ੴ ਸਤਿ ਨਾਮੁ ਕਰਤਾ ਪੁਰਖੁ ਨਿਰਭਉ ਨਿਰਵੈਰੁ…"` is set in `Gotu` (which only contains Devanagari + Latin glyphs, NO Gurmukhi!). Do **NOT** add a Gurmukhi webfont — the OS system fallback font is part of the live reference look. Families: `Cormorant Upright`, `Cormorant`, `Cormorant Infant`, `Gotu`, `Manrope` (Buy pill only).

## 4. Breakpoints & Extra Media Queries

- Standard 3 Framer page breakpoints:
  - Desktop `1c5acqi`: `(min-width: 1200px)`
  - Tablet `11qgj4d`: `(min-width: 810px) and (max-width: 1199.98px)`
  - Phone `1kn64p5`: `(max-width: 809.98px)`
- **Extra CSS text-style breakpoints** (from shared styles `pFbPMbKug.js` / `rq8ScqC49.js`):
  - `@media (max-width:499px) and (min-width:0)` and `@media (max-width:1199px) and (min-width:500px)` (`.framer-styles-preset-136xhwt`)
  - `@media (max-width:809px) and (min-width:0)` and `@media (max-width:1199px) and (min-width:810px)` (`.framer-styles-preset-8kmtwf`)
  - Because of `499px`, reference captures also include `480x844` and `700x844` breakpoint sets.

## 5. Demo-Only Nodes & Links to Strip

- **Files to strip (2):** `KHQgVYK_f.js` (`Watermark`), `LpQMHSxlP.js` (`FloatingButton`).
- **Page nodes to strip (13):** Watermark overlays and `Buy button stack` / `FloatingButton`.
- **Demo-only links:** `https://rzp.io/rzp/laavan`, `https://www.instagram.com/missingpieceinvites/` (neutralize vendor Instagram link if stripping vendor links; note the Google Maps link `maps.app.goo.gl/KkbUf2f8FMicTXxDA` is a real map link).

## 6. Known Original Bugs (Preserve vs Skip)

- **Preserve (part of original look/copy — DO NOT FIX):**
  - **Gurmukhi font fallback:** Mool Mantar is styled with `Gotu` (no Gurmukhi glyphs), falling back to system Gurmukhi font — preserve verbatim so pixels match reference captures.
  - Khanda image layer still named `"Ganesha ji"` in Framer source; `#BadriKiDulhania` hashtag and mixed Goa/Mussoorie venues; countdown at `00:00:00:00`.

## 7. Reference Captures Available

- **Status:** **COMPLETE** (E1 + E2 + E3 all present in `templates/laavan/screenshots/reference/`).
  - Breakpoints: `480x844` (18 segs), `700x844` (18 segs), `1024x768` (16 segs) + contact sheets, `breakpoints.json`
  - Style oracles: `390`, `1024`, `1440`
  - Intro timeline: `intro/390` (62 frames), `intro/1440` (62 frames)
  - Interactions: 35 captures
  - E2 scroll frames: `scroll/390` (115), `scroll/1024` (91), `scroll/1440` (91)
  - E3 videos: `scrollthrough-390.webm`, `scrollthrough-1440.webm`

## 8. Porting Risk & Suggested Order

- **Risk:** **Low–Medium** — structurally identical to `beach` with 0 new shim APIs; watch the `499px` typography media query in `pFbPMbKug.js` and ensure no Gurmukhi font override is introduced.
- **Suggested order:** **Batch 1 (Worker 2, right after `beach`)** — reuses `beach`'s 3 shared modules and ports 4 more (`JP1lk4ZGx`, `fTpkHQ_TJ`, `r2lOaxLNK`, `rq8ScqC49`) directly reused by `thalassa`.
