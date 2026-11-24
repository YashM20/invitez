# City 3 (`/demos/city-3`) — Porting Notes

- **Route / ID:** `/demos/city-3` (`Z3nUQBeos`)
- **Entry source:** `framer-source/src/Qd2i41PqrT_XtIGiEY9skDN8Rrz2cbsTqUA1pzR5m5Q/framerusercontent.com/modules/yvlGdmXuhr9Myuiy5rPG/gQ027VaWBmjjLOygNDmJ/Z3nUQBeos.js` (101 KB)
- **Closure size:** 56 resolved files (**54 to port**, 2 demo-only to strip), 46 mapped assets (~46.8 MB total)
- **Page heights:** Mobile 15,300 px · Tablet (1024) 14,957 px · Desktop 15,247 px

## 1. Source Graph vs City

- **Already ported for City (30 byte-identical modules):**
  - Core code components (5): `Audio.js`, `Combined.js` (`withoutFramerUI`), `Countdown.js`, `SlideShow.js`, `Slider.js` _(Note: NO `SmoothScroll_Prod.js`, NO `lenis.mjs`, NO `Badge.js`!)_
  - Shared utilities & vendor (25): `UsePageVisibility.js`, `OIjZRBmWDcIE2B6qgG1j/*` (17), `@motionone/*` + `hey-listen` + `tslib` (7)
- **Shared with other templates, NOT City (20 byte-identical modules — the entire City-3/Raabta-2/Meenaya-2 engine!):**
  - Shared by all 3 (`city-3`, `raabta-2`, `meenaya-2`) (16):
    - Canvas (14): `ClhOBRucY.js` (`ThingToKnowInfo2`), `DoVf9TWIP.js` (`CTA4`), `Fx74wAGLE.js` (`CTA5`), `LalpB96kJ.js` (`Button2`), `UdyaGDSE3.js` (`FamilyNames`), `br2HAvaT7.js` (`CTAInstagram2`), `e3redO9RH.js` (`JoinUs2`), `ftiPQbUw_.js` (`Button3`), `gqfz2vchd.js` (`Button4`), `j34G6PvoD.js` (`CTA6`), `kAiZHRdIn.js` (`CoupleSMessage2`), `kDFG8xPG9.js` (`CoupleSNames2`), `ne2YdLMMv.js` (`ParentSNames`), `twZVr7RBe.js` (`FamilyMessage2`)
    - Code (1): `ParticlesBackground_1.js` (`ParticlesBackground`, `[ea2a62f257]`)
    - CSS (1): `rwZOO6yQ4.js` (`sharedStyle`, `[22473ec180]`)
  - Shared with 1 sibling (3):
    - `J_V2gm_ky.js` (`Mantra3`, `[690c347e59]`) — shared with `meenaya-2`
    - `Y5Bz9B2FY.js` (`CoupleNames`, `[776a4bab02]`) — shared with `raabta-2`
    - `xzrcXWIRo.js` (`Mirror2`, `[271bc84ffd]`) — shared with `raabta-2`
  - Metadata (1): `siteMetadata.js` (`[2a622453b5]`)
- **Unique to City 3 (only 3 non-page modules!):**
  - `bhMr0UrCJ.js` (`EventCard4`, canvas component, 18.5 KB, `[a400ad3e7d]`)
  - `g7ZbE6h0_.js` (`sharedStyle`, CSS, 0.7 KB, `[9e28da6c77]`)
  - `Z3nUQBeos.js` (`metadataProvider`, metadata, 1.1 KB)

## 2. Framer Shim APIs Beyond City

- **Added vs City (1):** `useIsStaticRenderer` (used by `ParticlesBackground_1.js` — constant `() => false` in our CSR shim).
- **City APIs unused here (1):** `runTasksWithYield`.

## 3. Special Effects, Scripts & Fonts

- **Falling rose petals canvas (`ParticlesBackground_1.js`):** Mounted inside hero `Structure` (`name="DO NOT EDIT | CHANGES IRREVERSIBLE"`, `nodeId="nuS2L1jeG"`). Props: `particleCount: 60` (**Phone `e0JhrL4J0` override: `30`**), `particleSize: 4`, `speed: 0.5`, `density: 3`, `rotationSpeed: 5`, `fadeDuration: 1`, `backgroundColor: "rgba(0, 0, 0, 0)"`, `petalImage: 0TbeToJpZ0axXLhIwO9c4AInc8.png` (925×1005). Drops in from `y: -710` on load (6s spring). _Phase 5 TypeGPU replacement lives in `src/effects/petals/`._
- **On-load appear:** 3 page-level appear IDs (5–8.5s opacity cross-fades + 5.2s rises), 8 `styleAppear` effects, 1 parallax (`CoupleNames`).
- **Sailing galleons (3 ship breakers):** `onInView` scroll-linked transforms (`scrollTransform` ×6) + continuous `rotate: 0→1°` rocking loops (`loops` ×4 incl. music toggle).
- **Sticky stacks (12–15 sticky rules):** Galleons and sticky ring CTAs pin across band boundaries.
- **No SmoothScroll / Lenis** — uses native browser scroll!
- **No WebGL shaders, no lanterns, no Video, no RTL.**
- **Scripts & fonts:** Devanagari mantra `"ॐ श्री गणेशाय नम"` in `Gotu`. Families: `Yaldevi`, `Cormorant Upright`, `Cormorant`, `Cormorant Infant`, `Aboreto`, `Gotu`, `Manrope` (Buy pill only).

## 4. Breakpoints & Extra Media Queries

- **IMPORTANT — Desktop breakpoint is `1400px` (NOT City's `1200px`):**
  - Desktop `h384p3`: `(min-width: 1400px)`
  - Tablet `1epvglb`: `(min-width: 810px) and (max-width: 1399.98px)`
  - Phone `geqafa`: `(max-width: 809.98px)`
- No extra custom sub-breakpoints below 810px. Standard verification viewports 390 / 1024 / 1440 hit Phone / Tablet / Desktop respectively.

## 5. Demo-Only Nodes & Links to Strip

- **Files to strip (2):** `KHQgVYK_f.js` (`Watermark`), `LpQMHSxlP.js` (`FloatingButton`).
- **Page nodes to strip (14):** Watermark containers/instances and `Buy button stack` / `FloatingButton`.
- **Demo-only links:** `https://rzp.io/rzp/city3`, `https://www.missingpieceinvites.com`, `https://missingpieceinvites.com` (footer self-promo `"Get your wedding invite from missingpieceinvites.com"` — strip/neutralize vendor link per `DESIGN.md`).

## 6. Known Original Bugs (Preserve vs Skip)

- **Skip (demo-only):** Footer self-promo link to `missingpieceinvites.com` and Buy pill.
- **Preserve (part of original look/copy):**
  - Inconsistent demo venues (W Resort Goa, Taj Exotica Goa, JW Marriott Mussoorie) and Feb vs Mar dates.
  - Devanagari mantra without visarga (`"ॐ श्री गणेशाय नम"`), countdown at `00:00:00:00`.
  - Randomness in `ParticlesBackground`: for deterministic visual diffs, seed/freeze `Math.random` or ignore the petal canvas mask during pixel diff (the live reference capture has random petal positions).

## 7. Reference Captures Available

- **Status:** **COMPLETE** (E1 + E2 + E3 all present in `templates/city-3/screenshots/reference/`).
  - Breakpoints: `1024x768` (20 segments + contact sheet), `breakpoints.json`
  - Style oracles: `390`, `1024`, `1440`
  - Intro timeline: `intro/390` (62 frames), `intro/1440` (62 frames)
  - Interactions: 35 captures
  - E2 scroll frames: `scroll/390` (119), `scroll/1024` (117), `scroll/1440` (119)
  - E3 videos: `scrollthrough-390.webm`, `scrollthrough-1440.webm`

## 8. Porting Risk & Suggested Order

- **Risk:** **Medium** — introduces `ParticlesBackground_1.js` + `useIsStaticRenderer` + 1400px Desktop breakpoint + rocking ship `onInView` transforms + 20 new shared modules; however once ported, `meenaya-2` and `raabta-2` are nearly free (only 3–4 unique files each).
- **Suggested order:** **Phase 3, first template for Worker 2** — unlocks 20 shared modules for `meenaya-2` and `raabta-2`, and already has full reference captures.
