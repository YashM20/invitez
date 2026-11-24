# Meenaya (`/demos/meenaya`) — Porting Notes

- **Route / ID:** `/demos/meenaya` (`nKQpHmBXO`)
- **Entry source:** `framer-source/src/-XZpmxfF1qm1oVTXMUajuqutYRzxhY2USEO22jmpgfI/framerusercontent.com/modules/mGinzKa7rLPp2rFADrxC/Xs9hqqyZLo97F8nUeVXO/nKQpHmBXO.js` (128 KB)
- **Closure size:** 56 resolved files (**54 to port**, 2 demo-only to strip), 33 mapped assets (~30.8 MB total; 26.7 MB images)
- **Page heights:** Mobile 14,216 px · Tablet (1024) 12,498 px · Desktop 12,923 px

## 1. Source Graph vs City

- **Already ported for City (38 byte-identical modules — highest direct overlap with City!):**
  - Canvas components (5): `LaZ7mwlwJ.js` (`CTA1`), `XAS76Wlzw.js` (`FamilyMessage`), `bMSELzOfJ.js` (`CTA2`), `uLaYJJx25.js` (`CTA3`), `zqB219G43.js` (`CTAInstagram`)
  - Core code components (7): `Audio.js`, `Badge.js` (`withoutFramerBadge`), `Combined.js` (`withoutFramerUI`), `Countdown.js`, `SlideShow.js`, `Slider.js`, `SmoothScroll_Prod.js`
  - Shared utilities & vendor (26): `UsePageVisibility.js`, `OIjZRBmWDcIE2B6qgG1j/*` (17), `@motionone/*` + `hey-listen` + `tslib` + `lenis.mjs` (8)
- **Shared with other templates, NOT City (11 byte-identical modules — ALL already ported by `city-2`!):**
  - `ATw0jP31y.js` (`BrideSFamilyNames`), `Xr_Hx494q.js` (`GroomSFamilyNames`), `zy6YBh8Kk.js` (`BrideGroom`), `EZuXxhgL1.js` (`Button`), `EwMieS7LX.js` (`CoupleSMessage`), `OsVK1nfP_.js` (`ThingToKnowInfo`), `QgMbyvyd3.js` (`JoinUs`), `WI5oxQl6s.js` (`EventCard`), `YR50a2vE3.js` (`Mantra2`), `LLOdYO6e3.js` (`sharedStyle`), `siteMetadata.js`
- **Unique to Meenaya (only 4 non-page modules!):**
  - `a_Q6oz22n.js` (`Mirror`, canvas component, 12.3 KB, `[ccee7021ed]`)
  - `ykp_6Qqjq.js` (`CoupleSNames`, canvas component, 11.5 KB, `[f1ee8b72f6]`)
  - `BlJD2usrt.js` (`sharedStyle`, CSS, 4.7 KB, `[ca794d0533]`)
  - `nKQpHmBXO.js` (`metadataProvider`, metadata, 1.3 KB)

## 2. Framer Shim APIs Beyond City

- **Added vs City:** None.
- **City APIs unused here (1):** `runTasksWithYield`.

## 3. Special Effects, Scripts & Fonts

- **Lantern sky + gopuram:** Same engine as City, with fewer lanterns (13 on mobile, 22 on desktop — 26–27 parallax + on-load spring rise layers, `hard-light` blend on desktop). Phone `Tomb` PNG (6.9 MB) rises from `y: 400` (spring 5.6s, bounce 0).
- **Sticky + scroll-linked CTAs (11 sticky rules, 4 scroll transforms):** Identical to City (`Map` `y 0→80/700`, `RSVP` `600/850`, `Instagram` `700/1100`), plus vintage-car section breakers.
- **Loops:** 1 page-level loop (music toggle pulse) + CTA ring pulse inside `Button`.
- **Smooth scroll:** `SmoothScroll_Prod` (Lenis) intensity `20` on Phone (duration 2.0s), `10` on Tablet/Desktop (duration 1.0s).
- **No particles, no WebGL shaders, no Video, no RTL.**
- **Scripts & fonts:** **No Tamil script** — only Devanagari mantra `"ॐ श्री गणेशाय नम"` in `Gotu`. Families identical to City: `Yaldevi`, `Cormorant`, `Cormorant Upright`, `Cormorant Infant`, `Aboreto`, `Gotu`, `Manrope` (Buy pill only).

## 4. Breakpoints & Extra Media Queries

- Standard 3 Framer page breakpoints:
  - Desktop `1y2hfxk`: `(min-width: 1200px)`
  - Tablet `1ix6lmh`: `(min-width: 810px) and (max-width: 1199.98px)`
  - Phone `rw19y8`: `(max-width: 809.98px)`
- **Extra CSS text-style media queries** (from `BlJD2usrt.js`, `.framer-styles-preset-1beymaa`):
  - `@media (max-width:1199px) and (min-width:810px)` and `@media (max-width:809px) and (min-width:0)` (captured at `700x844` and `1024x768` in reference breakpoints).

## 5. Demo-Only Nodes & Links to Strip

- **Files to strip (2):** `KHQgVYK_f.js` (`Watermark`), `LpQMHSxlP.js` (`FloatingButton`).
- **Page nodes to strip (12):** Watermark overlays and `Buy button stack` / `FloatingButton`.
- **Demo-only links:** `https://rzp.io/rzp/meenaaya`, `https://missingpiecevites.com` (typo Map CTA), `https://missingpieceinvites.com` (Instagram CTA).

## 6. Known Original Bugs (Preserve vs Skip)

- **Skip (demo-only):** Typo domain `https://missingpiecevites.com` on Map CTA, vendor Instagram link, Buy pill (`meenaaya` double-a).
- **Preserve (part of original look/copy):**
  - Leftover City copy (`"Rambagh, Jaipur"` on every event card, `"#abkan"`, `"Bhola Bhawan"`, plain cream ovals with no ceremony paintings).
  - Devanagari mantra without visarga (`"ॐ श्री गणेशाय नम"`), no Tamil script, countdown at `00:00:00:00`.

## 7. Reference Captures Available

- **Status:** **COMPLETE** (E1 + E2 + E3 all present in `templates/meenaya/screenshots/reference/`).
  - Breakpoints: `700x844` (17 segs), `1024x768` (17 segs) + contact sheets, `breakpoints.json`
  - Style oracles: `390`, `1024`, `1440`
  - Intro timeline: `intro/390` (62 frames), `intro/1440` (62 frames)
  - Interactions: 33 captures
  - E2 scroll frames: `scroll/390` (111), `scroll/1024` (97), `scroll/1440` (101)
  - E3 videos: `scrollthrough-390.webm`, `scrollthrough-1440.webm`

## 8. Porting Risk & Suggested Order

- **Risk:** **Low** — near 1:1 re-skin of City + City 2; after `city` and `city-2` are ported, **49 of 53 non-page files are already ported**, leaving only 4 tiny files (`a_Q6oz22n`, `ykp_6Qqjq`, `BlJD2usrt`, `nKQpHmBXO`).
- **Suggested order:** **Batch 1 (Worker 1, immediately after `city-2`)** — virtually zero new code and full reference captures already exist.
