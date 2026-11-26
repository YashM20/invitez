# Status

| phase          | state                           | owner                                  | notes                                                                                                                                                                                                                                                                                                                  |
| -------------- | ------------------------------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0 scaffold     | done                            | build-lead                             | git initialized (research binaries excluded), Bun + Vite 6.4.6 + React 19.3.1 + motion 14.14.0 + lenis 1.1.9 + Tailwind v4 + zustand + oxlint/oxfmt; `bun run check` green; gallery stub at `/` and `/t/<slug>`                                                                                                        |
| 1 pipelines    | done                            | build-lead                             | `scripts/assets.ts` (37 raster images + 21 srcSet variants -> AVIF+WebP, 109 fonts self-hosted), `scripts/port.ts` (44 files ported, Watermark/FloatingButton/rzp.io stripped), `scripts/verify.ts` + `verify_runner.py` (sanity-tested on live site)                                                                  |
| 2 shim + City  | functional, pixel pass deferred | build-lead                             | core Framer runtime shim (39 exports covering all 37 template APIs, incl. `useIsStaticRenderer`), `/t/city` renders with 0 console/page errors; 390 height exact (15233/15233 Δ0), 1024 Δ+528, 1440 Δ+24; music toggle, slideshow autoplay & fake-clock countdown work; pixel pass deferred per breadth-first strategy |
| 3 City family  | quality pass in progress        | build-lead, worker-neon-2, worker-opus | smoke pass 390/1024/1440 (06-breadth-report.md); authoritative pixel scores in 09-quality-scores.md                                                                                                                                                                                                                    |
| 4 remaining    | quality pass in progress        | build-lead, worker-neon-2, worker-opus | 42/42 smoke, heights exact; pixel scores in 09-quality-scores.md (c3dc918)                                                                                                                                                                                                                                             |
| 5 TypeGPU      | done                            | worker-neon-2                          | db0b6eb: petals wired into city-3, meenaya-2, raabta-2. Canvas2D fallback bit-exact with the original; WebGPU ≤0.27/255 mean. Lazy chunk 80 KB gz, only on petal routes with `navigator.gpu`. See 04-typegpu.md                                                                                                        |
| 6 shell + perf | audit done; 6b in progress      | build-lead                             | 08-perf-audit.md (f7068a2, 0524d5e, fcdc7d0): `/` 95.5 KB gz (target ≤120), template core 137 KB gz, CLS 0. 6b: remove withFX forced layout on scroll (city 8 fps scroll, 16.6 s TBT, Lighthouse mobile)                                                                                                               |

## Quality scores (verify, masked % avg per width, stride 2; build f351eee + f7068a2; full table in 09-quality-scores.md)

Target: ≤0.5% per settled frame. "phase" = idle-loop phase vs the reference's wall-clock capture (nondeterministic).

| template          | owner (Q3)    |   390 |  1024 |  1440 | main remaining cause                                            |
| ----------------- | ------------- | ----: | ----: | ----: | --------------------------------------------------------------- |
| beach             | worker-opus   | 0.102 | 0.073 | 0.052 | passes (intro 1440 ref defect)                                  |
| laavan            | worker-opus   | 0.226 | 0.068 | 0.019 | passes; small texture residue at 390                            |
| raabta            | worker-opus   | 0.179 | 0.103 | 0.053 | slideshow dot click occluded by "The frame" (checking original) |
| thalassa          | worker-opus   | 0.238 | 0.066 | 0.031 | passes                                                          |
| city              | worker-opus   | 0.415 | 0.097 | 0.060 | Button ring + lantern loop phase at 390                         |
| meenaya           | worker-opus   | 0.603 | 0.057 | 0.044 | 390 residuals under investigation                               |
| meenaya-2         | worker-neon-2 | 1.169 | 1.546 | 1.256 | under re-baseline                                               |
| city-3            | worker-neon-2 | 1.791 | 1.405 | 1.103 | rocking-ship loop phase                                         |
| city-2            | build-lead    | 1.938 | 1.137 | 1.531 | footer car: withFX targets-mode queue gap (runtime `fu`)        |
| raabta-2          | worker-neon-2 | 1.432 | 1.998 | 1.210 | under re-baseline; 1440 Section 1 +22.5px                       |
| ayodhya           | worker-opus   | 2.407 | 1.237 | 1.200 | WebGL aurora phase, closet opacity loop                         |
| savethedate-city2 | build-lead    | 1.857 | 2.364 | 3.529 | footer car: withFX targets-mode queue gap                       |
| mountain          | worker-neon-2 | 3.596 | 4.308 | 4.763 | papercraft loop phase                                           |
| whimsical         | worker-neon-2 | 5.044 | 4.603 | 4.560 | papercraft loop phase                                           |

Interactions: music, slideshow and countdown pass on all 13 templates that have them; the one exception is raabta's dot click. All heights are Δ0 at every width.

## Breadth smoke results (390x844, `scripts/smoke.ts`, 2026-11-25; 1024/1440 also pass, see 06-breadth-report.md)

Pass = renders, 0 console/page errors, height within 10% of reference, audio/slideshow/countdown present where the original has them. Outputs: `verify-reports/smoke/<slug>/` (git-ignored).

| template          | owner         | 390 height (ours/ref)                     | errors | audio/slideshow/countdown | result |
| ----------------- | ------------- | ----------------------------------------- | ------ | ------------------------- | ------ |
| city              | build-lead    | 15233/15233                               | 0      | y/y/y                     | PASS   |
| city-2            | build-lead    | 12983/12983                               | 0      | y/y/y                     | PASS   |
| meenaya           | build-lead    | 14216/14216                               | 0      | y/y/y                     | PASS   |
| raabta            | build-lead    | 14003/14003                               | 0      | y/y/y                     | PASS   |
| savethedate-city2 | build-lead    | 5438/5438                                 | 0      | none in original          | PASS   |
| city-3            | worker-neon-2 | 15300/15300                               | 0      | y/y/y                     | PASS   |
| meenaya-2         | worker-neon-2 | 15537/16858 (-7.8%, leaked footer in ref) | 0      | y/y/y                     | PASS   |
| raabta-2          | worker-neon-2 | 15209/15209                               | 0      | y/y/y                     | PASS   |
| mountain          | worker-neon-2 | 12648/12648                               | 0      | y/y/y                     | PASS   |
| whimsical         | worker-neon-2 | 12152/12152                               | 0      | y/y/y                     | PASS   |
| ayodhya           | worker-opus   | 15822/15822                               | 0      | y/y/y                     | PASS   |
| beach             | worker-opus   | 14920/14920                               | 0      | y/y/y                     | PASS   |
| laavan            | worker-opus   | 14729/14729                               | 0      | y/y/y                     | PASS   |
| thalassa          | worker-opus   | 14448/14448                               | 0      | y/y/y                     | PASS   |

Known gaps for the quality pass: slideshow visibility wasn't checked before 352b1b5 (StrictMode fix); music icon shows "pause" in headless (check autoplay-before-gesture); countdown shows 00:00:00:00 because the demo dates are past; an intermittent ayodhya paper-card image not drawing in headless.

Prep for 13 templates: see 05-prep-report.md

## Open pipeline issues (from 05-prep-report.md), fix before phase 3

- [x] `assets.ts` ignored `"type": "image"` (singular) → 226 rasters in meenaya, meenaya-2, raabta, raabta-2, thalassa and whimsical weren't optimised. Fixed by the coordinator; assets re-run with `--force`.
- [x] `port.ts`: ayodhya has 2 unresolved imports: `framer.com/m/index-uMsj.js@PVl4bshKvCOZO36e3vK1` (AnimatedLiquidBackground_Prod) and `warp.js`, which is missing from ayodhya's source-graph.
- [x] `port.ts`: the `// PORT:` guard still overwrites hand edits unless line 1 is also deleted. Make "file contains `// PORT:`" alone enough to protect it.
- [x] `port.ts`: per-template asset rewriting bakes `/t/<slug>/…` into **shared** modules (SlideShow.js differs for 12 of 13 templates; also siteMetadata.js, ClhOBRucY.js, ParticlesBackground_1.js). Shared modules need template-relative asset resolution (e.g. a per-template asset base from context), not hard-coded slugs.
- [x] `port.ts`: vendor URLs left unstripped (missingpiecedesign.com on beach; instagram.com/missingpieceinvites on laavan, thalassa and whimsical), and the `from "…"` import regex falsely matches JSX text on 4 templates.
