# Whimsical (`/demos/whimsical`) — Porting Notes

- **Route / ID:** `/demos/whimsical` (`UDi18XZOt`)
- **Entry source:** `framer-source/src/-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8/framerusercontent.com/modules/jDrDL62MRClRwTkcTyAY/acbMOs8T94B65iUtFqND/UDi18XZOt.js` (127 KB)
- **Closure size:** 51 resolved files (**49 to port**, 2 demo-only to strip), 65 mapped assets (~54.0 MB total; 49.3 MB images across 92 image entries; shares MP3 with `thalassa`)
- **Page heights:** Mobile 12,152 px · Tablet (1024) 10,947 px · Desktop 10,755 px

## 1. Source Graph vs City

- **Already ported for City (32 byte-identical modules):**
  - Core code components (6): `Audio.js`, `Badge.js` (`withoutFramerBadge`), `Countdown.js`, `SlideShow.js`, `Slider.js`, `SmoothScroll_Prod.js` _(Note: uses `Combines.js` instead of `Combined.js`.)_
  - Shared utilities & vendor (26): `UsePageVisibility.js`, `OIjZRBmWDcIE2B6qgG1j/*` (17), `@motionone/*` + `hey-listen` + `tslib` + `lenis.mjs` (8)
- **Shared with other templates, NOT City (3 byte-identical modules — Mountain/Whimsical pair):**
  - `ewDP9LSUQ.js` (`FamilyMessage`, `[c49498977e]`) — shared with `mountain`
  - `Combines.js` (`withoutFramerUI`, `[470b54c35a]`) — shared with `mountain`
  - `siteMetadata.js` (`[2a622453b5]`) — shared with 9 other templates
- **Unique to Whimsical (13 non-page modules — 10 share exact component stems with `mountain`, just Whimsical SHA-256 variants):**
  - Canvas components (11): `A0vD4GNIg.js` (`CoupleSNames2`, `[3faad2faf6]`), `CWUYi2ik8.js` (`CoupleSMessage`, `[ca37a575ef]`), `EbleDXkVB.js` (`Pendant`, `[ff095e9406]`), `GIpJshyu2.js` (`CTA`, `[6b7240b09d]`), `JzSnxiEfg.js` (`ThingToKnowInfo`, `[c608659647]`), `XR3AGVIPl.js` (`CTA3`, `[94c7403478]`), `ZtWvFM0rV.js` (`FamilyNames2`, `[8dd4ec440c]`), `f0Wy1MK7k.js` (`FamilyNames`, `[388f1c99d0]`), `lc2fnjqyN.js` (`BrideAndGroomSNames`, `[f06d71bf49]`), `mCeRK9wPT.js` (`EventCard`, `[270c6ea8d6]`), `zGcOoJ4TF.js` (`CTA2`, `[8abc68e869]`)
  - CSS & metadata (2): `Yt_9XCLfK.js` (`sharedStyle`, `[1ef776dc24]`), `UDi18XZOt.js` (`metadataProvider`)

## 2. Framer Shim APIs Beyond City

- **Added vs City:** None.
- **City APIs unused here (2):** `forwardLoader`, `runTasksWithYield`.

## 3. Special Effects, Scripts & Fonts

- **Papercraft storybook idle-loop engine (12–16 `withFX` mirror loops, 0 parallax):**
  - Identical motion architecture to `mountain`: ~21 transparent PNG layers in the hero (castle drifts 84 px / 5s, hot-air balloon floats, moon rocks 10°, hills bob, trees sway, leaves breathe, fairies). Ensure `withFX` pauses loops offscreen and on hidden tab.
- **Rotating scalloped Ring CTAs (`CTA`, `CTA2`, `CTA3`):** Each outer ring combines a scroll-linked `rotate: 1002° → 0` transform with a continuous 10s spin loop.
- **On-load appear (9 appear IDs, mostly Phone-only):** Castle, balloon, trees, and leaves drop/fly in with Framer springs (`bounce: 0.2`, 2.5–6s).
- **Sticky stacks (6 sticky rules):** Overlay anchors and `Pendant` cobalt baroque oval frame wrapping `SlideShow` (4 photos, 2s autoplay).
- **Smooth scroll:** `SmoothScroll_Prod` (Lenis) intensity **`30`** (duration **3.0s**; `10` on tablet) — same as `mountain`.
- **No particles, no WebGL shaders, no lanterns, no Video, no RTL.**
- **Scripts & fonts:** Latin only (Christian template, no mantra). Families: `Cormorant Upright`, `Cormorant Infant`, `Cormorant`, **`Cormorant Unicase`** (shared with `mountain`), `Manrope` (Buy pill only).

## 4. Breakpoints & Extra Media Queries

- Standard 3 Framer breakpoints (same thresholds as City):
  - Desktop `1457vnl`: `(min-width: 1200px)`
  - Tablet `9mx1vi`: `(min-width: 810px) and (max-width: 1199.98px)`
  - Phone `f4nmex`: `(max-width: 809.98px)`
- No extra custom breakpoint widths.

## 5. Demo-Only Nodes & Links to Strip

- **Files to strip (2):** `KHQgVYK_f.js` (`Watermark`), `LpQMHSxlP.js` (`FloatingButton`).
- **Page nodes to strip (14):** Five stacked watermark layers + `"Trans"` veil + `Buy button stack` / `FloatingButton`.
- **Demo-only links:** `https://rzp.io/rzp/whimsical`, `https://www.instagram.com/missingpieceinvites/`, placeholder `missingpiecedesign.com` on map CTA.

## 6. Known Original Bugs (Preserve vs Skip)

- **Skip (demo-only):** Buy pill, vendor Instagram/placeholder links.
- **Preserve (part of original look/copy):**
  - Leftover copy: `"Mittal family is excited…"` on a Christian Italian wedding template, `"Italye"` typo, countdown at `00:00:00:00`.
  - 3-second Lenis smoothing (`intensity: 30`) — preserve verbatim.

## 7. Reference Captures Available

- **Status:** **INCOMPLETE — missing ALL E2 scroll frames and E3 scrollthrough videos!**
  - Present: Breakpoints `1024x768` (15 segs), `breakpoints.json`; Style oracles `390`, `1024`, `1440`; Intro `intro/390` (62), `intro/1440` (62); Interactions (33).
  - **Missing:** `scroll/390`, `scroll/1024`, `scroll/1440`, `scrollthrough-390.webm`, `scrollthrough-1440.webm`.
  - **Action before Phase 4 verification:** run `research/missingpieceinvites/_scripts/worker3/capture_reference.py --slugs whimsical` (without `--quick`).

## 8. Porting Risk & Suggested Order

- **Risk:** **Medium** — identical papercraft/loop/medallion risk profile to `mountain` (0 new shim APIs, 13 unique files, ~54 MB assets).
- **Suggested order:** **Batch 2 (Worker 1, immediately after `mountain`)** — shares `Combines.js`, `ewDP9LSUQ.js`, `Cormorant Unicase`, and the exact `withFX` loop+rotation patterns with `mountain`.
