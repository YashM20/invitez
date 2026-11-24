# Raabta (`/demos/raabta`) — Porting Notes

- **Route / ID:** `/demos/raabta` (`z2hMi6BSQ`)
- **Entry source:** `framer-source/src/bKXkkad3R11VPbbI_CQgPGqCpAB9TMZPsedP0zkIb_Q/framerusercontent.com/modules/e22VsUJJAPvagNwrMWNc/oRmt3zqcxkVi0kAsOeZF/z2hMi6BSQ.js` (154 KB)
- **Closure size:** 55 resolved files (**53 to port**, 2 demo-only to strip), 35 mapped assets (~26.1 MB total; 21.8 MB images)
- **Page heights:** Mobile 14,003 px · Tablet (1024) 12,969 px · Desktop 12,929 px

## 1. Source Graph vs City

- **Already ported for City (38 byte-identical modules — tied with `meenaya` for highest direct City overlap!):**
  - Canvas components (5): `LaZ7mwlwJ.js` (`CTA1`), `XAS76Wlzw.js` (`FamilyMessage`), `bMSELzOfJ.js` (`CTA2`), `uLaYJJx25.js` (`CTA3`), `zqB219G43.js` (`CTAInstagram`)
  - Core code components (7): `Audio.js`, `Badge.js` (`withoutFramerBadge`), `Combined.js` (`withoutFramerUI`), `Countdown.js`, `SlideShow.js`, `Slider.js`, `SmoothScroll_Prod.js`
  - Shared utilities & vendor (26): `UsePageVisibility.js`, `OIjZRBmWDcIE2B6qgG1j/*` (17), `@motionone/*` + `hey-listen` + `tslib` + `lenis.mjs` (8)
- **Shared with other templates, NOT City (9 byte-identical modules — ALL already ported by `city-2`!):**
  - `ATw0jP31y.js` (`BrideSFamilyNames`), `Xr_Hx494q.js` (`GroomSFamilyNames`), `zy6YBh8Kk.js` (`BrideGroom`), `EZuXxhgL1.js` (`Button`), `EwMieS7LX.js` (`CoupleSMessage`), `OsVK1nfP_.js` (`ThingToKnowInfo`), `a_Q6oz22n.js` (`Mirror`, `[1f1b28153a]`), `LLOdYO6e3.js` (`sharedStyle`, `[c34d36a06f]`), `siteMetadata.js`
- **Unique to Raabta (5 non-page modules):**
  - `CWRlgQpy9.js` (`CoupleSNames2`, canvas component, 11.2 KB, `[d77d5408b1]`)
  - `QgMbyvyd3.js` (`JoinUs`, canvas component, 6.8 KB, `[f2eef2849d]`)
  - `WI5oxQl6s.js` (`EventCard`, canvas component, 26.2 KB, `[d919c91c90]`)
  - `YR50a2vE3.js` (`Mantra2`, canvas component, 6.0 KB, `[bef2840375]` — holds the Arabic Bismillah!)
  - `z2hMi6BSQ.js` (`metadataProvider`, metadata, 1.4 KB)

## 2. Framer Shim APIs Beyond City

- **Added vs City:** None.
- **City APIs unused here (2):** `forwardLoader`, `runTasksWithYield`.

## 3. Special Effects, Scripts & Fonts

- **58-Lantern sky engine:** Identical to City — 58 lantern layers (43 visible lantern PNGs + empty shapes, `hard-light` blend) with on-load spring rise (5.2s, bounce 0.2) + 59–60 `withFX` parallax layers (`speed: 30–70`). Phone `Tomb` strip (5.2 MB) slides up from `y: 400` (spring 5.6s, bounce 0).
- **Sticky + scroll-linked CTAs (11 sticky rules, 4 scroll transforms):** Map CTA `y 0→80`, RSVP `0→600`, Instagram `0→700` (`onScrollTarget`), plus vintage-car section breakers and CTA ring pulse loop.
- **Smooth scroll:** `SmoothScroll_Prod` (Lenis) intensity `20` on Phone (duration 2.0s), `10` on Tablet/Desktop (duration 1.0s).
- **No particles, no WebGL shaders, no Video.**
- **Arabic/Bismillah & RTL note (IMPORTANT):**
  - `YR50a2vE3.js` renders Arabic Bismillah `"بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْم"` + Latin transliteration `"Bismillahir Rahmanir Raheem"`.
  - There is **NO** `dir="rtl"` attribute or `direction: rtl` CSS rule in the source — Unicode bidi handles the Arabic run naturally inside the LTR container.
  - The text is styled with **`Gotu`** (a Devanagari/Latin font with **no Arabic glyphs**), so browsers fall back to the OS system Arabic font — **do NOT add a custom Arabic webfont**, preserve the fallback so glyph metrics match the reference capture!
  - Families: `Yaldevi`, `Cormorant`, `Cormorant Upright`, `Cormorant Infant`, `Aboreto`, `Gotu`, `Manrope` (Buy pill only).

## 4. Breakpoints & Extra Media Queries

- Standard 3 Framer breakpoints (same thresholds as City):
  - Desktop `x53egn`: `(min-width: 1200px)`
  - Tablet `18cnkkz`: `(min-width: 810px) and (max-width: 1199.98px)`
  - Phone `1ou80ls`: `(max-width: 809.98px)`
- No extra custom breakpoint widths.

## 5. Demo-Only Nodes & Links to Strip

- **Files to strip (2):** `KHQgVYK_f.js` (`Watermark`), `LpQMHSxlP.js` (`FloatingButton`).
- **Page nodes to strip (14):** Watermark containers/instances and `Buy button stack` / `FloatingButton`.
- **Demo-only links:** `https://rzp.io/rzp/raabta`, `https://missingpiecevites.com` (typo Map CTA), `https://missingpieceinvites.com` (Instagram CTA).

## 6. Known Original Bugs (Preserve vs Skip)

- **Skip (demo-only):** Typo Map CTA (`missingpiecevites.com`), vendor Instagram link (`missingpieceinvites.com`), Buy pill.
- **Preserve (part of original look/copy):**
  - Arabic Bismillah set in `Gotu` (system Arabic fallback) with no explicit `dir="rtl"`.
  - Leftover Hindu copy (`"Bhola Bhawan"`, `"#abkan"`, `"Mangni"`, `"Manjha"`, countdown at `00:00:00:00`), mismatched weekday/date labels.

## 7. Reference Captures Available

- **Status:** **INCOMPLETE — missing ALL E2 scroll frames and E3 scrollthrough videos!**
  - Present: Breakpoints `1024x768` (17 segs), `breakpoints.json`; Style oracles `390`, `1024`, `1440`; Intro `intro/390` (62), `intro/1440` (62); Interactions (33).
  - **Missing:** `scroll/390`, `scroll/1024`, `scroll/1440`, `scrollthrough-390.webm`, `scrollthrough-1440.webm`.
  - **Action before Phase 4 verification:** run `research/missingpieceinvites/_scripts/worker3/capture_reference.py --slugs raabta` (without `--quick`).

## 8. Porting Risk & Suggested Order

- **Risk:** **Low** — after `city` and `city-2`, **47 of 52 non-page files are already ported**, zero new shim APIs, identical lantern/sticky engine to City. Only small nuance is verifying OS Arabic fallback rendering matches the reference machine.
- **Suggested order:** **Batch 2 (Worker 1, as soon as deferred captures finish)** — finishes the City-2/Meenaya/Raabta cluster cleanly.
