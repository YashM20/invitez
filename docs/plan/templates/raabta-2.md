# Raabta 2 (`/demos/raabta-2`) — Porting Notes

- **Route / ID:** `/demos/raabta-2` (`ZQKsydfhZ`)
- **Entry source:** `framer-source/src/Pqtr4a0vPEu7J67HOEeB4XWzKMPUH-_ga6Kg7PUqN4o/framerusercontent.com/modules/mQqPZSB4zAu09GevRqBR/Q7SImbui7il3cU6e2uTJ/ZQKsydfhZ.js` (98 KB)
- **Closure size:** 56 resolved files (**54 to port**, 2 demo-only to strip), 44 mapped assets (~43.2 MB total; 39.2 MB images)
- **Page heights:** Mobile 15,209 px · Tablet (1024) 14,825 px · Desktop 15,116 px

## 1. Source Graph vs City

- **Already ported for City (30 byte-identical modules):**
  - Core code components (5): `Audio.js`, `Combined.js` (`withoutFramerUI`), `Countdown.js`, `SlideShow.js`, `Slider.js` _(NO `SmoothScroll_Prod.js`, NO `lenis.mjs`, NO `Badge.js`)_
  - Shared utilities & vendor (25): `UsePageVisibility.js`, `OIjZRBmWDcIE2B6qgG1j/*` (17), `@motionone/*` + `hey-listen` + `tslib` (7)
- **Shared with other templates, NOT City (20 byte-identical modules — ALL 20 ALREADY PORTED BY `city-3` + `meenaya-2`!):**
  - Shared with `city-3` & `meenaya-2` (16): `ClhOBRucY.js`, `DoVf9TWIP.js`, `Fx74wAGLE.js`, `LalpB96kJ.js`, `UdyaGDSE3.js`, `br2HAvaT7.js`, `e3redO9RH.js`, `ftiPQbUw_.js`, `gqfz2vchd.js`, `j34G6PvoD.js`, `kAiZHRdIn.js`, `kDFG8xPG9.js`, `ne2YdLMMv.js`, `twZVr7RBe.js`, `ParticlesBackground_1.js` (`[ea2a62f257]`), `rwZOO6yQ4.js` (`[22473ec180]`)
  - Shared with `city-3` only (2): `Y5Bz9B2FY.js` (`CoupleNames`, `[776a4bab02]`), `xzrcXWIRo.js` (`Mirror2`, `[271bc84ffd]`)
  - Shared with `meenaya-2` only (1): `O_RrSeicO.js` (`sharedStyle`, `[55b132b2fd]`)
  - Shared with 9 templates (1): `siteMetadata.js`
- **Unique to Raabta 2 (only 3 non-page modules!):**
  - `B2tXiPaVB.js` (`EventCard2`, canvas component, 19.1 KB, `[7947936785]`)
  - `J_V2gm_ky.js` (`Mantra3`, canvas component, 6.0 KB, `[f52caeee71]` — Arabic Bismillah + `"Rahee"` typo)
  - `ZQKsydfhZ.js` (`metadataProvider`, metadata, 1.1 KB)

## 2. Framer Shim APIs Beyond City

- **Added vs City (1):** `useIsStaticRenderer` (used by `ParticlesBackground_1.js` — constant `() => false`).
- **City APIs unused here (1):** `runTasksWithYield`.

## 3. Special Effects, Scripts & Fonts

- **Falling rose petals canvas (`ParticlesBackground_1.js`):** Identical props to `city-3` and `meenaya-2`: `nodeId="eZOHtd57b"`, `name="DO NOT EDIT | CHANGES IRREVERSIBLE"`, `particleCount: 60` (**Phone `RvyGgosY_` override: `30`**), `particleSize: 4`, `speed: 0.5`, `density: 3`, `rotationSpeed: 5`, `fadeDuration: 1`, `backgroundColor: "rgba(0, 0, 0, 0)"`, `petalImage: 0TbeToJpZ0axXLhIwO9c4AInc8.png`. Drops in from `y: -710` (6s spring). _Phase 5 TypeGPU replacement lives in `src/effects/petals/`._
- **On-load appear:** `Sky 2` sunset→twilight cross-fade (8.5s spring), `Structure` fort+garden rise (`y: 600, scale: 1.8` phone / `y: 1000, scale: 1.5` desktop/tablet, 5s spring), `CoupleNames` rise (`y: 600`, 5.2s spring).
- **Sailing ships (3):** `onInView` sail-in transform + `rotate: 0→1°` rocking loop (4 loops total, 6 scroll transforms, 1 parallax on `CoupleNames` speed 50).
- **Sticky stacks (11 sticky rules):** Sticky ring CTAs (`Map`, `RSVP`, `Instagram`).
- **Desktop music toggle quirk:** On Desktop (`≥1400px`), the music toggle container collapses to 1 px wide and is hidden in screenshots (visible bottom-right on mobile) — preserve this original layout!
- **No SmoothScroll / Lenis** — native scroll.
- **No WebGL shaders, no lanterns, no Video.**
- **Arabic/Bismillah & RTL note:** Same as `raabta` — Arabic `"بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْم"` in `J_V2gm_ky.js` styled with `Gotu` (system Arabic fallback, no `dir="rtl"`). Preserve verbatim. Families: `Cormorant Infant`, `Cormorant Upright`, `Cormorant`, `Aboreto`, `Yaldevi`, `Gotu`, `Manrope` (Buy pill only).

## 4. Breakpoints & Extra Media Queries

- **IMPORTANT — Desktop breakpoint is `1400px` (same as `city-3` / `meenaya-2`):**
  - Desktop `y9mu8k`: `(min-width: 1400px)`
  - Tablet `6won7l`: `(min-width: 810px) and (max-width: 1399.98px)`
  - Phone `15qjvzg`: `(max-width: 809.98px)`
- No extra custom sub-breakpoints (and does NOT have `meenaya-2`'s leaked marketing footer).

## 5. Demo-Only Nodes & Links to Strip

- **Files to strip (2):** `KHQgVYK_f.js` (`Watermark`), `LpQMHSxlP.js` (`FloatingButton`).
- **Page nodes to strip (12):** Watermark instances/containers and `Buy button stack` / `FloatingButton`.
- **Demo-only links:** `https://rzp.io/rzp/raabta2`, `https://www.missingpieceinvites.com`, `https://missingpieceinvites.com` (footer credit `"Get your wedding invite from missingpieceinvites.com"` + map/Instagram placeholders).

## 6. Known Original Bugs (Preserve vs Skip)

- **Skip (demo-only):** Footer self-promo link (`missingpieceinvites.com`), Buy pill, placeholder vendor URLs.
- **Preserve (part of original look/copy):**
  - Transliteration typo `"Bismillahir Rahmanir Rahee"` (missing final `"m"`), Arabic in `Gotu` fallback.
  - `"JW Mariott"` typo, mismatched weekdays (`"Friday, March 9th 2026"`), Hindu leftovers (`"Bhola Bhawan"`, `"#abkan"`, `"Mangni"`), countdown at `00:00:00:00`.
  - Hidden 1px desktop music toggle container.

## 7. Reference Captures Available

- **Status:** **INCOMPLETE — missing ALL E2 scroll frames and E3 scrollthrough videos!**
  - Present: Breakpoints `1024x768` (20 segs), `breakpoints.json`; Style oracles `390`, `1024`, `1440`; Intro `intro/390` (62), `intro/1440` (62); Interactions (35).
  - **Missing:** `scroll/390`, `scroll/1024`, `scroll/1440`, `scrollthrough-390.webm`, `scrollthrough-1440.webm`.
  - **Action before Phase 4 verification:** run `research/missingpieceinvites/_scripts/worker3/capture_reference.py --slugs raabta-2` (without `--quick`).

## 8. Porting Risk & Suggested Order

- **Risk:** **Low** — after `city-3` and `meenaya-2` are ported, **50 of 53 non-page files are already ported**, leaving only 3 tiny files (`B2tXiPaVB`, `J_V2gm_ky`, `ZQKsydfhZ`)!
- **Suggested order:** **Batch 2 (Worker 2, right after deferred captures finish)** — trivial drop-in completion of the `city-3` / `meenaya-2` / `raabta-2` falling-petals cluster.
