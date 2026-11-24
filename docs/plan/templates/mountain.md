# Mountain (`/demos/mountain`) — Porting Notes

- **Route / ID:** `/demos/mountain` (`bmdQ7AEa3`)
- **Entry source:** `framer-source/src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/Iq8OD5mQqHqVpwn8rciP/XHYqvLQUXRcjGQMcpmWy/bmdQ7AEa3.js` (147 KB)
- **Closure size:** 51 resolved files (**49 to port**, 2 demo-only to strip), 67 mapped assets (~60.1 MB total; ~46 MB of full-height papercraft PNGs — heaviest image payload)
- **Page heights:** Mobile 12,648 px · Tablet (1024) 12,938 px · Desktop 11,185 px

## 1. Source Graph vs City

- **Already ported for City (32 byte-identical modules):**
  - Core code components (6): `Audio.js`, `Badge.js` (`withoutFramerBadge`), `Countdown.js`, `SlideShow.js`, `Slider.js`, `SmoothScroll_Prod.js` _(Note: uses `Combines.js` instead of `Combined.js`.)_
  - Shared utilities & vendor (26): `UsePageVisibility.js`, `OIjZRBmWDcIE2B6qgG1j/*` (17), `@motionone/*` + `hey-listen` + `tslib` + `lenis.mjs` (8)
- **Shared with other templates, NOT City (2 byte-identical modules — Mountain/Whimsical pair):**
  - `ewDP9LSUQ.js` (`FamilyMessage`, `[c49498977e]`) — shared with `whimsical`
  - `Combines.js` (`withoutFramerUI`, `[470b54c35a]`) — shared with `whimsical`
- **Unique to Mountain (14 non-page modules — 10 share exact component stems with `whimsical`, just Mountain SHA-256 variants):**
  - Canvas components (12): `A0vD4GNIg.js` (`CoupleSNames2`, `[3ba83086fe]`), `CWUYi2ik8.js` (`CoupleSMessage`, `[71fb6bf172]`), `EbleDXkVB.js` (`Pendant`, `[4de92a2507]`), `GIpJshyu2.js` (`CTA`, `[1fc2461da8]`), `JzSnxiEfg.js` (`ThingToKnowInfo`, `[d1e8321889]`), `XR3AGVIPl.js` (`CTA3`, `[c466b09e84]`), `ZtWvFM0rV.js` (`FamilyNames2`, `[76c4395acf]`), `fJW8kJ0eZ.js` (`Mantra`, `[1f8ec33e8f]`), `g8IzCUhnO.js` (`FamilyNames`, `[9bd20de3e0]`), `lc2fnjqyN.js` (`BrideAndGroomSNames`, `[bdef58d3c7]`), `qwfLMyoac.js` (`EventCard2`, `[c7703fd1b3]`), `zGcOoJ4TF.js` (`CTA2`, `[d3a5f712a0]`)
  - CSS & metadata (2): `Yt_9XCLfK.js` (`sharedStyle`, `[73e385a7dc]`), `bmdQ7AEa3.js` (`metadataProvider`)

## 2. Framer Shim APIs Beyond City

- **Added vs City:** None.
- **City APIs unused here (1):** `runTasksWithYield`.

## 3. Special Effects, Scripts & Fonts

- **Papercraft idle-loop engine (12 simultaneous `withFX` mirror loops, 0 parallax):**
  - Every hero PNG plane runs an idle mirror loop (`ease [0.44, 0, 0.56, 1]`): Shiva & big leaves `y → -10` (4s), leaves `y → 14`, hills `y → 18` (5.6s), trees `x ± 33`, moon `rotate → 10°`, cloud hotel `x → 84` (5s), hot-air balloon `x: 16, y: -24` (3.5s). Respect `loopPauseOffscreen` + `document.hidden` in `withFX` so off-screen loops don't burn mobile CPU.
- **Rotating gold CTA medallions (`CTA`, `CTA2`, `CTA3`):** Each medallion combines a scroll-linked rotation (`1002° → 0`) with a continuous 10s `rotate: 365°` idle loop.
- **On-load appear (9 appear IDs):** Dropping papercraft planes (Shiva `y: -100` 3s, leaves `y: -70` 5s, big leaves `y: -200` 6s; bounce 0.2).
- **Sticky stacks (6–11 sticky rules):** Music toggle, Buy/Watermark anchors, `Pendant` photo frame with SlideShow.
- **Smooth scroll:** `SmoothScroll_Prod` (Lenis) intensity **`30`** (duration **3.0s** — much floatier than City's 1.0s; `10` on tablet).
- **No particles, no WebGL shaders, no lanterns, no Video, no RTL.**
- **Scripts & fonts:** Devanagari mantra `"ॐ श्री गणेशाय नम"` in `Gotu`. Families: `Cormorant`, `Cormorant Upright`, `Cormorant Infant`, **`Cormorant Unicase`** (new family vs City), `Gotu`, `Manrope` (Buy pill only).

## 4. Breakpoints & Extra Media Queries

- Standard 3 Framer breakpoints (same thresholds as City):
  - Desktop `3nf04q`: `(min-width: 1200px)`
  - Tablet `1l9f9eo`: `(min-width: 810px) and (max-width: 1199.98px)`
  - Phone `124291v`: `(max-width: 809.98px)`
- No extra custom breakpoint widths.

## 5. Demo-Only Nodes & Links to Strip

- **Files to strip (2):** `KHQgVYK_f.js` (`Watermark`), `LpQMHSxlP.js` (`FloatingButton`).
- **Page nodes to strip (19):** Watermark instances/containers and `Buy button stack` / `FloatingButton` (carries dormant 45-country currency price table prop).
- **Demo-only links:** `https://rzp.io/rzp/mountain`, placeholder `missingpiecedesign.com` on map/Instagram CTAs.

## 6. Known Original Bugs (Preserve vs Skip)

- **Skip (demo-only):** Dormant 45-country currency price table passed to `FloatingButton` — stripped with Buy pill.
- **Preserve (part of original look/copy):**
  - 3-second Lenis smooth scroll duration (`intensity: 30`) — preserve verbatim (do not "tighten" to 1s).
  - Devanagari mantra without visarga, `#BadriKiDulhania`, `Amba Valley lodge`, `Mittal family`, countdown at `00:00:00:00`.

## 7. Reference Captures Available

- **Status:** **INCOMPLETE — missing E2 (1024, 1440) and E3 scrollthrough videos!**
  - Present: Breakpoints `1024x768` (17 segs), `breakpoints.json`; Style oracles `390`, `1024`, `1440`; Intro `intro/390` (62), `intro/1440` (62); Interactions (33); **partial E2 `scroll/390` (53 frames only)**.
  - **Missing:** `scroll/1024`, `scroll/1440`, `scrollthrough-390.webm`, `scrollthrough-1440.webm`.
  - **Action before Phase 4 verification:** run `research/missingpieceinvites/_scripts/worker3/capture_reference.py --slugs mountain` (without `--quick`).

## 8. Porting Risk & Suggested Order

- **Risk:** **Medium** — 0 new shim APIs, but 12 simultaneous `withFX` idle loops + scroll+loop combined rotation on 3 medallions (`1002° → 0` + `365°` loop) + 14 unique files + 60 MB asset set.
- **Suggested order:** **Batch 2 (Worker 1, paired directly with `whimsical`)** — deferred until E2/E3 captures are completed; shares `Combines.js`, `ewDP9LSUQ.js`, and the entire papercraft loop/medallion architecture with `whimsical`.
