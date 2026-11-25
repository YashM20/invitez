# 09 — Quality scores (authoritative re-score, 2026-11-25)

All 14 templates re-scored with the repeatable verify (f3514f6 WAAPI lockstep, f351eee sync image decode for capture frames). Earlier numbers were measured with the WAAPI flaw and are superseded.

- **Build:** `f351eee` plus the lead's then-uncommitted perf changes (router, TemplateFrame, shell.css, vite.config), now committed as `f7068a2`. Includes 254dd52 (images switch to `decoding="auto"` on load, as the runtime does).
- **Command (per slug):** `bun run scripts/verify.ts --slug <slug> --widths 390,1024,1440 --stride 2 --intro --interactions --port 4183 --no-build --out verify-reports/<slug>-q4` (preview build, one browser, verify's standard masks only).
- **Repeatability:** 3 identical full-page city 390 runs agree within 0.001% of pixels per frame (worst: 7 px).
- Masked % = pixels whose per-channel delta exceeds 18 outside the standard masks (watermark, Buy pill, petals, slideshow viewport, meenaya-2 leaked footer). Target per frame: ≤0.5%.

## Scores

Columns: avg / max masked %, frames ≤0.5% out of total (stride 2), height Δ vs reference, intro masked % at t6000 (390 and 1440 only), interactions.

| template | width | avg % | max % | ≤0.5% | height | intro t6000 % | interactions |
|---|---:|---:|---:|---:|---|---:|---|
| ayodhya | 390 | 2.407 | 18.73 | 17/31 | Δ0 | 22.72 | music ✓, slideshow ✓, countdown ✓ |
|  | 1024 | 1.237 | 9.98 | 18/23 | Δ0 |  |  |
|  | 1440 | 1.200 | 9.46 | 18/23 | Δ0 | 15.16 |  |
| beach | 390 | 0.102 | 0.42 | 30/30 | Δ0 | 0.57 | music ✓, slideshow ✓, countdown ✓ |
|  | 1024 | 0.073 | 0.15 | 23/23 | Δ0 |  |  |
|  | 1440 | 0.052 | 0.20 | 23/23 | Δ0 | 84.25 |  |
| city | 390 | 0.415 | 1.28 | 19/30 | Δ0 | 1.48 | music ✓, slideshow ✓, countdown ✓ |
|  | 1024 | 0.097 | 0.35 | 27/27 | Δ0 |  |  |
|  | 1440 | 0.060 | 0.18 | 26/26 | Δ0 | 26.93 |  |
| city-2 | 390 | 1.938 | 24.30 | 19/26 | Δ0 | 3.55 | music ✓, slideshow ✓, countdown ✓ |
|  | 1024 | 1.137 | 16.63 | 20/22 | Δ0 |  |  |
|  | 1440 | 1.531 | 27.61 | 19/22 | Δ0 | 2.26 |  |
| city-3 | 390 | 1.791 | 13.24 | 20/30 | Δ0 | 0.21 | music ✓, slideshow ✓, countdown ✓ |
|  | 1024 | 1.405 | 10.60 | 21/30 | Δ0 |  |  |
|  | 1440 | 1.103 | 5.46 | 20/30 | Δ0 | 0.00 |  |
| laavan | 390 | 0.226 | 0.66 | 27/29 | Δ0 | 0.26 | music ✓, slideshow ✓, countdown ✓ |
|  | 1024 | 0.068 | 0.18 | 23/23 | Δ0 |  |  |
|  | 1440 | 0.019 | 0.05 | 23/23 | Δ0 | 0.05 |  |
| meenaya | 390 | 0.603 | 2.18 | 17/28 | Δ0 | 5.29 | music ✓, slideshow ✓, countdown ✓ |
|  | 1024 | 0.057 | 0.20 | 25/25 | Δ0 |  |  |
|  | 1440 | 0.044 | 0.16 | 26/26 | Δ0 | 0.21 |  |
| meenaya-2 | 390 | 1.169 | 8.17 | 20/30 | Δ0 | 0.00 | music ✓, slideshow ✓, countdown ✓ |
|  | 1024 | 1.546 | 10.08 | 21/30 | Δ0 |  |  |
|  | 1440 | 1.256 | 5.28 | 19/30 | Δ0 | 0.00 |  |
| mountain | 390 | 3.596 | 23.91 | 10/25 | Δ0 | 14.37 | music ✓, slideshow ✓, countdown ✓ |
|  | 1024 | 4.308 | 37.97 | 9/26 | Δ0 |  |  |
|  | 1440 | 4.763 | 31.10 | 6/22 | Δ0 | 52.21 |  |
| raabta | 390 | 0.179 | 1.21 | 25/28 | Δ0 | 1.50 | music ✓, slideshow auto ✓ / dot ✗, countdown ✓ |
|  | 1024 | 0.103 | 0.29 | 26/26 | Δ0 |  |  |
|  | 1440 | 0.053 | 0.19 | 26/26 | Δ0 | 0.24 |  |
| raabta-2 | 390 | 1.432 | 8.71 | 17/30 | Δ0 | 0.19 | music ✓, slideshow ✓, countdown ✓ |
|  | 1024 | 1.998 | 10.26 | 20/30 | Δ0 |  |  |
|  | 1440 | 1.210 | 7.80 | 22/30 | Δ0 | 0.00 |  |
| savethedate-city2 | 390 | 1.857 | 15.68 | 9/11 | Δ0 | 5.61 | music —, slideshow —, countdown — |
|  | 1024 | 2.364 | 16.53 | 6/7 | Δ0 |  |  |
|  | 1440 | 3.529 | 28.10 | 7/8 | Δ0 | 0.01 |  |
| thalassa | 390 | 0.238 | 0.77 | 25/29 | Δ0 | 0.76 | music ✓, slideshow ✓, countdown ✓ |
|  | 1024 | 0.066 | 0.34 | 23/23 | Δ0 |  |  |
|  | 1440 | 0.031 | 0.09 | 23/23 | Δ0 | 0.07 |  |
| whimsical | 390 | 5.044 | 24.88 | 9/24 | Δ0 | 16.70 | music ✓, slideshow ✓, countdown ✓ |
|  | 1024 | 4.603 | 38.76 | 6/22 | Δ0 |  |  |
|  | 1440 | 4.560 | 35.89 | 7/21 | Δ0 | 15.91 |  |

Mean of the three width averages, best to worst: beach 0.075, laavan 0.104, raabta 0.112, thalassa 0.112, city 0.191, meenaya 0.235, meenaya-2 1.324, city-3 1.433, city-2 1.536, raabta-2 1.547, ayodhya 1.615, savethedate-city2 2.584, mountain 4.222, whimsical 4.736.

Interactions: all 13 templates that have them toggle music, autoplay the slideshow and tick the countdown. One exception: **raabta's slideshow dot click** didn't register, because the pointer was occluded by a layer named "The frame". Check whether the original's dots are also under it. savethedate-city2 has no music, slideshow or countdown.

## Intro (t6000)

Most templates match at t6000 (≤1.5%). Outliers:
- **beach 1440 (84%)**: reference defect; the hero image never loaded in the reference capture.
- **mountain 1440 (52%), whimsical (16–17%)**: papercraft idle-loop phase.
- **city 1440 (27%), ayodhya (15–23%)**: city's hero lantern drift; ayodhya's WebGL aurora phase.
- **savethedate-city2 390 (5.6%), meenaya 390 (5.3%)**: still settling.

## Worst 3 frames per template (masked %, width, scroll y) and suspected cause

| template | worst frames | suspected cause |
|---|---|---|
| ayodhya | 18.7 (390, y=13500) · 17.6 (390, 14978) · 17.5 (390, 0) | 13500: "Closet open" opacity loop (2s hold, 1s fade) caught mid-fade. 14978/0: WebGL aurora phase; u_time accumulates per rAF and pauses off-screen, so it depends on capture history. Both are nondeterministic vs the reference. |
| beach | 0.42 (390, 500) · 0.36 (390, 3000) · 0.34 (390, 2500) | All pass. Residual lantern-glow texture noise. |
| city | 1.28 (390, 3000) · 1.15 (390, 6500) · 1.01 (390, 6000) | The "See the route" Button ring: an infinite loop (scale 1↔1.1 + 360° rotate, mirror, 1s linear) in a different phase from the reference. Also lantern appear/parallax phase. |
| city-2 | 27.6 (1440, 10388) · 24.3 (390, 12139) · 17.1 (390, 12000) | Footer "Vintage car" scroll-target appear is in the wrong state. Port gap in withFX's styleAppear targets mode (see below). |
| city-3 | 13.2 (390, 7500) · 11.9 (390, 14000) · 10.6 (1024, 7500) | Rocking-ship idle loop phase. |
| laavan | 0.66 (390, 5500) · 0.56 (390, 3000) · 0.50 (390, 6000) | Rattan/palm texture residue after the CDN bytes; small. |
| meenaya | 2.18 (390, 500) · 2.10 (390, 13372) · 1.96 (390, 0) | 0/500: hero tower served as CDN WebP (the reference saw an unstable AVIF/PNG mix). 13372: event-card art texture. |
| meenaya-2 | 10.1 (1024, 7500) · 9.5 (1024, 11000) · 8.4 (1024, 13000) | Rocking-ship idle loop phase. |
| mountain | 38.0 (1024, 500) · 31.1 (1440, 500) · 23.9 (390, 500) | Papercraft border mirror loops (12+ simultaneous) and balloon position: loop phase. |
| raabta | 1.21 (390, 5000) · 0.72 (390, 5500) · 0.50 (390, 8000) | Event-card ring loop phase (same Button component as city). |
| raabta-2 | 10.3 (1024, 7500) · 9.1 (1024, 7000) · 8.9 (1024, 11000) | Rocking-ship idle loop phase. |
| savethedate-city2 | 28.1 (1440, 3489) · 16.5 (1024, 2861) · 15.7 (390, 4594) | Footer CAR scroll-target appear (same gap as city-2): at the page bottom ours is at scale 0.61 and still converging, while the reference is at 1.0. |
| thalassa | 0.77 (390, 4000) · 0.68 (390, 5000) · 0.64 (390, 2500) | Lantern/texture residue. |
| whimsical | 38.8 (1024, 500) · 35.9 (1440, 500) · 24.9 (390, 500) | Papercraft border mirror loops (16 simultaneous): loop phase. |

## Known port gap (needs a withFX.tsx change; withFX is currently being edited by the lead)

**styleAppear "targets" mode doesn't serialize transitions.** The runtime's appear hook (`fu` in framer.CkRZfaDr.mjs) runs every transition through `u()`, which first does `await c.current`: a new state's animation only starts after the previous one has finished. The reference proves it. savethedate-city2's footer car (`framer-11krvpj`, spring mass 14.1 / stiffness 34 / damping 103) is still growing toward scale 1 at y=0 after the capture's pre-scroll, and stays at 1.0 from y=2000 on (`reference/scroll/1440/transforms.json`). Our `useStyleAppearFX` Mode 2 calls `stopAll()` and starts the new target immediately, so scrolling back up reverses the car and it never catches up. Fix: keep a pending-promise ref, chain each state's `animateChannels` after the previous completion (resolve on all channel controls' `finished`), and don't stop the running one. This affects city-2 and savethedate-city2 (the footer car) and any other template using `__framer__targets`.

## Nondeterministic by design

Per 07-quality-pass.md, these aren't port bugs: idle-loop phase (ships, papercraft borders, Button rings, the closet), WebGL aurora phase, slideshow phase (masked), and reference intro captures that were recorded mid-load.
