# 09 — Quality scores (authoritative re-score, 2026-11-25)

All 14 templates re-scored with the repeatable verify (f3514f6 WAAPI lockstep, f351eee sync image decode for capture frames). Earlier numbers were measured with the WAAPI flaw and are superseded.

- **Build:** `f351eee` plus the lead's then-uncommitted perf changes (router, TemplateFrame, shell.css, vite.config), now committed as `f7068a2`. Includes 254dd52 (images switch to `decoding="auto"` on load, as the runtime does).
- **Command (per slug):** `bun run scripts/verify.ts --slug <slug> --widths 390,1024,1440 --stride 2 --intro --interactions --port 4183 --no-build --out verify-reports/<slug>-q4` (preview build, one browser, verify's standard masks only).
- **Repeatability:** 3 identical full-page city 390 runs agree within 0.001% of pixels per frame (worst: 7 px).
- Masked % = pixels whose per-channel delta exceeds 18 outside the standard masks (watermark, Buy pill, petals, slideshow viewport, meenaya-2 leaked footer). Target per frame: ≤0.5%.

## Scores

Columns: avg / max masked %, frames ≤0.5% out of total (stride 2), height Δ vs reference, intro masked % at t6000 (390 and 1440 only), interactions.

| template          | width | avg % | max % | ≤0.5% | height | intro t6000 % | interactions                                   |
| ----------------- | ----: | ----: | ----: | ----: | ------ | ------------: | ---------------------------------------------- |
| ayodhya           |   390 | 2.791 | 18.72 | 17/31 | Δ0     |         22.72 | music ✓, slideshow ✓, countdown ✓              |
|                   |  1024 | 1.258 | 10.06 | 18/23 | Δ0     |               |                                                |
|                   |  1440 | 1.220 |  9.76 | 18/23 | Δ0     |         15.16 |                                                |
| beach             |   390 | 0.102 |  0.42 | 30/30 | Δ0     |          0.57 | music ✓, slideshow ✓, countdown ✓              |
|                   |  1024 | 0.073 |  0.15 | 23/23 | Δ0     |               |                                                |
|                   |  1440 | 0.052 |  0.20 | 23/23 | Δ0     |         84.25 |                                                |
| city              |   390 | 0.415 |  1.28 | 19/30 | Δ0     |          1.48 | music ✓, slideshow ✓, countdown ✓              |
|                   |  1024 | 0.097 |  0.35 | 27/27 | Δ0     |               |                                                |
|                   |  1440 | 0.060 |  0.18 | 26/26 | Δ0     |         26.93 |                                                |
| city-2            |   390 | 1.923 | 24.27 | 19/26 | Δ0     |          3.55 | music ✓, slideshow ✓, countdown ✓              |
|                   |  1024 | 1.137 | 16.63 | 20/22 | Δ0     |               |                                                |
|                   |  1440 | 1.531 | 27.61 | 19/22 | Δ0     |          2.26 |                                                |
| city-3            |   390 | 1.332 | 11.93 | 21/30 | Δ0     |          0.20 | music ✓, slideshow ✓, countdown ✓              |
|                   |  1024 | 1.407 | 10.60 | 21/30 | Δ0     |               |                                                |
|                   |  1440 | 1.102 |  5.46 | 19/30 | Δ0     |          0.00 |                                                |
| laavan            |   390 | 0.226 |  0.66 | 27/29 | Δ0     |          0.26 | music ✓, slideshow ✓, countdown ✓              |
|                   |  1024 | 0.068 |  0.18 | 23/23 | Δ0     |               |                                                |
|                   |  1440 | 0.019 |  0.05 | 23/23 | Δ0     |          0.05 |                                                |
| meenaya           |   390 | 0.403 |  2.10 | 21/28 | Δ0     |          4.42 | music ✓, slideshow ✓, countdown ✓              |
|                   |  1024 | 0.057 |  0.20 | 25/25 | Δ0     |               |                                                |
|                   |  1440 | 0.044 |  0.16 | 26/26 | Δ0     |          0.21 |                                                |
| meenaya-2         |   390 | 1.202 |  8.17 | 20/30 | Δ0     |          0.00 | music ✓, slideshow ✓, countdown ✓              |
|                   |  1024 | 1.546 | 10.08 | 21/30 | Δ0     |               |                                                |
|                   |  1440 | 1.256 |  5.28 | 19/30 | Δ0     |          0.00 |                                                |
| mountain          |   390 | 3.596 | 23.91 | 10/25 | Δ0     |         14.12 | music ✓, slideshow ✓, countdown ✓              |
|                   |  1024 | 4.308 | 37.97 |  9/26 | Δ0     |               |                                                |
|                   |  1440 | 4.763 | 31.10 |  6/22 | Δ0     |         52.22 |                                                |
| raabta            |   390 | 0.179 |  1.21 | 25/28 | Δ0     |          1.50 | music ✓, slideshow auto ✓ / dot ✗, countdown ✓ |
|                   |  1024 | 0.103 |  0.29 | 26/26 | Δ0     |               |                                                |
|                   |  1440 | 0.053 |  0.19 | 26/26 | Δ0     |          0.24 |                                                |
| raabta-2          |   390 | 1.557 |  9.20 | 16/30 | Δ0     |          0.34 | music ✓, slideshow ✓, countdown ✓              |
|                   |  1024 | 1.997 | 10.26 | 20/30 | Δ0     |               |                                                |
|                   |  1440 | 1.216 |  7.91 | 22/30 | Δ0     |          0.00 |                                                |
| savethedate-city2 |   390 | 1.857 | 15.68 |  9/11 | Δ0     |          5.61 | music —, slideshow —, countdown —              |
|                   |  1024 | 2.364 | 16.53 |   6/7 | Δ0     |               |                                                |
|                   |  1440 | 3.529 | 28.10 |   7/8 | Δ0     |          0.01 |                                                |
| thalassa          |   390 | 0.238 |  0.77 | 25/29 | Δ0     |          0.76 | music ✓, slideshow ✓, countdown ✓              |
|                   |  1024 | 0.066 |  0.34 | 23/23 | Δ0     |               |                                                |
|                   |  1440 | 0.031 |  0.09 | 23/23 | Δ0     |          0.07 |                                                |
| whimsical         |   390 | 4.893 | 25.14 |  9/24 | Δ0     |         16.70 | music ✓, slideshow ✓, countdown ✓              |
|                   |  1024 | 4.919 | 39.07 |  6/22 | Δ0     |               |                                                |
|                   |  1440 | 4.560 | 35.89 |  7/21 | Δ0     |         15.82 |                                                |

Mean of the three width averages, best to worst: beach 0.075, laavan 0.104, raabta 0.112, thalassa 0.112, meenaya 0.168, city 0.191, city-3 1.280, meenaya-2 1.335, city-2 1.530, raabta-2 1.590, ayodhya 1.757, savethedate-city2 2.584, mountain 4.222, whimsical 4.791.

**Update 2026-11-26 (4a90574):** ayodhya, city-2, city-3, meenaya, meenaya-2, mountain, raabta-2 and whimsical were re-scored after the raw-original PNG revert, on a build that also includes 870a856 (ayodhya noise-texture URL). meenaya 390 went 0.603 → 0.403% (17 → 21 of 28 frames ≤0.5%). ayodhya 390 went 2.407 → 2.791% in that run. The whole rise is one frame: y=14000 at 12.53% vs 1.50%, where the "Closet open" loop was captured closed. That build included the lead's then-uncommitted withFX.tsx work-in-progress (committed later as fbc6cf3), which shifted when effects start and so moved every loop's virtual phase. (870a856 changes no pixels: ayodhya passes no `noise` prop.) On HEAD 6805ff2, two back-to-back ayodhya 390 runs score 2.437% / 2.427% and agree within 0.009% of pixels per frame (the closet edge at y=13500/14000), so the closet loop and aurora are locked to the virtual clock. The other six moved by ≤0.5 points.

Interactions: all 13 templates that have them toggle music, autoplay the slideshow and tick the countdown. raabta's slideshow dot click registered as ✗ in this table's run; it now passes after 9ff080f (the check clicked within ~150ms of an autoplay advance, before SlideShow's startTransition update committed). The pointer is occluded by the layer "The frame" (z-index 1). **This is faithful:** on the live original the hit-test stack at the dots is demo watermark → … → "The frame" → dot (the same frame-above-dot order as ours), and the original's CSS for `.framer-4rlk9i` is identical (no `pointer-events: none`). Neon 2 found the same on raabta-2. The check should exercise the dot's handler without a coordinate click (e.g. `locator.dispatch_event('click')`) and report occlusion separately; that change is routed through the coordinator. savethedate-city2 has no music, slideshow or countdown.

## Intro (t6000)

Most templates match at t6000 (≤1.5%). Outliers:

- **beach 1440 (84%)**: reference defect; the hero image never loaded in the reference capture.
- **mountain 1440 (52%), whimsical (16–17%)**: papercraft idle-loop phase.
- **city 1440 (27%), ayodhya (15–23%)**: city's hero lantern drift; ayodhya's WebGL aurora phase.
- **savethedate-city2 390 (5.6%), meenaya 390 (5.3%)**: still settling.

## Worst 3 frames per template (masked %, width, scroll y) and suspected cause

| template          | worst frames                                               | suspected cause                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ----------------- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ayodhya           | 18.7 (390, y=13500) · 18.4 (390, 14978) · 17.4 (390, 0)    | 13500: "Closet open" opacity loop (2s hold, 1s fade) caught mid-fade. 14978/0: WebGL aurora phase; u_time accumulates per rAF and pauses off-screen. The original does exactly the same: the ported AnimatedLiquidBackground/shader_mount are the recovered source apart from import paths, with the same `useInView(ref, {once:false, amount:.1})` speed gate. So the phase depends on capture history in both; nondeterministic vs the reference. Intro t6000 at 390 (22.7%) is the aurora band (35.6% in rows 0–500); below it only 3.2% (WebM-blur of the reference intro). Nothing structural.                          |
| beach             | 0.42 (390, 500) · 0.36 (390, 3000) · 0.34 (390, 2500)      | All pass. Residual lantern-glow texture noise.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| city              | 1.28 (390, 3000) · 1.15 (390, 6500) · 1.01 (390, 6000)     | **Nondeterministic (loop phase), all 11 frames >0.5% at 390 checked:** y=2500–9500 are the Button rings ("See the route" CTAs and the RSVP ring; infinite loop scale 1↔1.1 + 360° rotate, mirror, 1s linear); y=0 is lantern appear/parallax phase. No structural diff.                                                                                                                                                                                                                                                                                                                                                      |
| city-2            | 27.6 (1440, 10388) · 24.3 (390, 12139) · 17.1 (390, 12000) | Footer "Vintage car" scroll-target appear is in the wrong state. Port gap in withFX's styleAppear targets mode (see below).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| city-3            | 11.9 (390, 14000) · 10.6 (1024, 7500) · 8.3 (1024, 13000)  | Rocking-ship idle loop phase.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| laavan            | 0.66 (390, 5500) · 0.56 (390, 3000) · 0.50 (390, 6000)     | Rattan/palm texture residue after the CDN bytes; small.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| meenaya           | 2.10 (390, 13372) · 1.03 (390, 6000) · 0.96 (390, 13000)   | 13372: footer-temple texture (no shift). Not the Buy pill: measured diff density outside the pill isn't concentrated at its edge, and its backdrop blur(8px) stays inside its box. 6ae7c44 pads the pill mask by 8px anyway (2.101 → 2.08%). 6000/13000: Button-ring loop phase. The hero frames (y=0/500, previously 1.96/2.18%) are fixed by 4a90574 (serving the CDN's raw PNG for the tower, as the mobile capture received). All other frames >0.5% at 390 are **nondeterministic (loop phase)**: y=5500/8500/11500 Button rings (route, RSVP, Instagram), y=0 (0.81%) lantern phase plus the names' text-effect phase. |
| meenaya-2         | 10.1 (1024, 7500) · 9.5 (1024, 11000) · 8.4 (1024, 13000)  | Rocking-ship idle loop phase.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| mountain          | 38.0 (1024, 500) · 31.1 (1440, 500) · 23.9 (390, 500)      | Papercraft border mirror loops (12+ simultaneous) and balloon position: loop phase.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| raabta            | 1.21 (390, 5000) · 0.72 (390, 5500) · 0.50 (390, 8000)     | Event-card ring loop phase (same Button component as city).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| raabta-2          | 10.3 (1024, 7500) · 9.1 (1024, 7000) · 8.9 (1024, 11000)   | Rocking-ship idle loop phase.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| savethedate-city2 | 28.1 (1440, 3489) · 16.5 (1024, 2861) · 15.7 (390, 4594)   | Footer CAR scroll-target appear (same gap as city-2): at the page bottom ours is at scale 0.61 and still converging, while the reference is at 1.0.                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| thalassa          | 0.77 (390, 4000) · 0.68 (390, 5000) · 0.64 (390, 2500)     | Lantern/texture residue.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| whimsical         | 38.8 (1024, 500) · 35.9 (1440, 500) · 24.9 (390, 500)      | Papercraft border mirror loops (16 simultaneous): loop phase.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |

## Footer-car port gap: FIXED in ad6027c

withFX's styleAppear targets mode now queues transitions like the runtime's `fu` (`await c.current`), with scrollY mapped to a state via `ou`/`lu`. Evidence: the reference's transforms.json at 390 shows the footer car growing to 1.0, then shrinking to ~0.43 once the queued "initial" plays, then growing again at the bottom. Our replay now follows the same curve (0.44 at y=4500 vs the reference's 0.43).

Stride-1 verify, before → after (the reference was captured at stride 1; stride 2 doesn't build up enough time history for the queued shrink to play):

- savethedate-city2 390: 1.671 → **0.058%** (y=4594 18.75 → 1.12)
- savethedate-city2 1024: 1.826 → **0.427%**
- savethedate-city2 1440: 2.643 → 2.685%. The 1440 reference capture never ran the queued shrink (the car stays 1.0 to the bottom), so this is a capture-history residual.
- city-2: unchanged. Its footer "Vintage car" isn't a targets-mode effect; still open as a cluster A residual (390 y≈12000: 22.8%).

Controls are unchanged (stride 2): city 0.415, beach 0.102, ayodhya 2.436.

## Deterministic live reference (det-ref) pilot, 2026-11-26

`--det-ref` captures the live original under the same virtual clock, WAAPI lockstep and scroll/IO flush as our candidate, so loop phase is aligned and becomes measurable. Captures go to `screenshots/reference-det/` (gitignored, never touches `reference/`). Pilot at 390, stride 2, against the build of ad6027c:

| template  | live repeatability (2 captures, worst frame) | vs wall-clock reference | vs det-ref            | frames ≤0.5%  |
| --------- | -------------------------------------------- | ----------------------- | --------------------- | ------------- |
| mountain  | 0.049%                                       | 3.596%                  | **0.423%** (max 2.46) | 10 → 17 of 25 |
| whimsical | 0.050%                                       | 4.893%                  | **0.584%** (max 2.90) | 9 → 13 of 24  |

So most of mountain's and whimsical's gap was loop phase against a wall-clock reference. Their remaining worst frames vs det-ref are small fringes on the papercraft leaf tips, the rotating medallion and scalloped edges (mountain y=0/6500; whimsical y=10500/0/8500).

## Intro timelines (Q4, cluster C/E, 2026-11-26)

Our intro was captured every 100 ms from 0–8 s with verify's WAAPI-lockstep intro harness and compared with all 61 reference intro frames per width (t0–t6000, 10 fps, DOMContentLoaded-anchored WebM). Masked % at the same timestamp:

| template | width | t0 / 1000 / 2000 / 3000 / 4000 / 5000 / 6000   |
| -------- | ----: | ---------------------------------------------- |
| beach    |   390 | 56.6 / 42.8 / 42.2 / 42.8 / 4.3 / 1.4 / 0.6    |
| beach    |  1440 | 98.6 / 98.5 / 98.7 / 98.8 / 98.8 / 84.3 / 84.3 |
| laavan   |   390 | 98.4 / 97.1 / 88.8 / 0.9 / 2.6 / 0.3 / 0.2     |
| laavan   |  1440 | 98.9 / 98.9 / 99.1 / 99.0 / 22.1 / 22.0 / 0.1  |
| thalassa |   390 | 18.7 / 38.4 / 33.7 / 13.1 / 10.2 / 1.4 / 0.8   |
| thalassa |  1440 | 98.7 / 98.7 / 98.7 / 1.6 / 1.9 / 0.3 / 0.1     |
| ayodhya  |   390 | 75.3 / 63.6 / 48.1 / 24.0 / 22.2 / 19.8 / 22.8 |
| ayodhya  |  1440 | 78.5 / 73.3 / 54.8 / 30.3 / 16.0 / 14.7 / 15.1 |

Findings:

- **The 1440 reference intros are mostly loading screens.** beach, laavan and thalassa are ~98% different until 2.5–5 s because the live page was still blank. beach never loads its hero (84% at t6000). Those stretches can't validate timing.
- **Once the reference has content, ours tracks it at a constant anchor offset:** laavan 390 +200…+300 ms (0.14–0.3% at the best offset from t3000), thalassa 1440 +500 ms (0.06–0.11%), ayodhya 390 −1700 ms (residual is the aurora). Anchors differ because the reference's t0 is DOMContentLoaded and Framer's inline appear script starts optimized-appear animations during HTML parsing, before that. Ours start at React mount.
- **thalassa 390 drifts** +600 → +1200 ms during t500–2000. Our timing is consistent with itself (the lantern transform under lockstep matches real time within sampling latency), and the spring resolution is identical to Framer's bundled motion (`getSpringOptions`/`findSpring`). So the drift comes from element groups starting at different times in the SSR original (appear script vs hydration), not from wrong durations. Not fixable faithfully in a CSR recreation; no change.
- **ayodhya 1440:** no hero zoom at desktop in either version. The reference's names are already mid-entrance at t0 (appear script), and its aurora isn't running yet within the recorded window.

## 499px text breakpoint (laavan, thalassa) at 480, 2026-11-26

Neither verify nor smoke supports 480, so this was a one-off. It uses verify's deterministic `capture_scroll_sequence` at the E1 `breakpoints/480x844` offsets and diffs against those segments. Masks come from the 390 oracle's viewport rects shifted +45 px: the watermarks and Buy pill are horizontally centred with sticky tops, so this is an approximation. There's no slideshow mask.

| template | page height (ours / ref) | errors | names font-size (≤499 band: 51px) | masked avg / max | frames ≤0.5% |
| -------- | ------------------------ | -----: | --------------------------------- | ---------------- | -----------: |
| laavan   | 14729 / 14729            |      0 | 51px                              | 0.146% / 0.46%   |        18/18 |
| thalassa | 14448 / 14448            |      0 | 51px                              | 0.424% / 4.50%   |        17/18 |

thalassa's y=9284 (4.5%) is the slideshow band (wall-clock slideshow phase, unmasked here). The computed preset sizes also hold at the boundaries: 51px at 499, 69px at 500 and 1199, 80px (laavan) / 100px (thalassa) at 1200, exactly the `pFbPMbKug.js` @media rules.

## Cluster A residuals (city, city-2, meenaya, raabta, savethedate-city2), 2026-11-26

- **city:** all 390 frames >0.5% are Button-ring and lantern loop phase (see above). The frame-over-dots slideshow occlusion is faithful, and the dot click passes (9ff080f).
- **city-2:** the footer CAR (`framer-1l5dmgg`, a scroll-target appear with a slow spring) follows the reference curve but slightly behind: scale 0.642/0.788/0.875 vs 0.653/0.814/0.908 at y=11750/12000/12139. On a near-full-frame car that's 12.5% and 22.6% at y=12000/12139 (390, stride 1). It's not the ad6027c queue (unchanged before/after) and not mainly frame cadence (`--ref-cadence` only moves it 22.76 → 22.59%). Open: a small start-time offset of the trigger.
- **meenaya:** hero fixed by 4a90574; the rest is loop phase and footer-temple texture (see above).
- **raabta:** 0.112% mean; the dot click passes (9ff080f); "The frame" occluding the dots is faithful.
- **savethedate-city2:** 390 0.058% and 1024 0.427% after ad6027c (stride 1). The 1440 bottom frame (27.4%) is a capture-history residual: the 1440 reference never ran the queued shrink.

**`--ref-cadence` (a3e729f, opt-in):** replays the reference capture's real frame cadence (settled-file mtimes, ~1.8–2.4 s per frame instead of 1.5 s). city 390 (stride 2) 0.415 → 0.391% (19 → 20 of 30); city-2 390 1.116 → 1.097%; savethedate-city2 1440 2.685 → 2.583%. Kept opt-in until it's been checked across all 14.

## Det-ref authoritative scores (Q5), batch 1, 2026-11-26

Scored against `screenshots/reference-det/`: the live original captured under the same virtual clock, WAAPI lockstep, scroll/IO flush and seeded `Math.random` (the seed script is installed on the browser context, so it applies to the live page too). Build of ad6027c, stride 2; intro and interactions included. The intro is compared with the det-ref intro: early samples differ while the live page is still loading, so t6000 is the meaningful one. Live repeatability (two captures, worst frame): mountain 0.049%, whimsical 0.050%, ayodhya 0.078% (aurora aligned).

| template          |     width | avg % | max % | ≤0.5% | height | intro t6000 % | interactions                      |
| ----------------- | --------: | ----: | ----: | ----: | ------ | ------------: | --------------------------------- |
| ayodhya           |       390 | 0.233 |  1.53 | 29/31 | Δ0     |          0.26 | music ✓, slideshow ✓, countdown ✓ |
|                   |      1024 | 0.031 |  0.04 | 23/23 | Δ0     |               |                                   |
|                   |      1440 | 0.000 |  0.00 | 23/23 | Δ0     |          0.00 |                                   |
| beach             |       390 | 0.062 |  0.34 | 30/30 | Δ0     |          0.02 | music ✓, slideshow ✓, countdown ✓ |
|                   |      1024 | 0.026 |  0.07 | 23/23 | Δ0     |               |                                   |
|                   |      1440 | 0.013 |  0.04 | 23/23 | Δ0     |          0.01 |                                   |
| city              |       390 | 0.015 |  0.22 | 30/30 | Δ0     |          0.10 | music ✓, slideshow ✓, countdown ✓ |
|                   |      1024 | 0.000 |  0.00 | 27/27 | Δ0     |               |                                   |
|                   |      1440 | 0.000 |  0.00 | 26/26 | Δ0     |          0.00 |                                   |
| city-2            |       390 | 0.147 |  2.17 | 24/26 | Δ0     |          0.68 | music ✓, slideshow ✓, countdown ✓ |
|                   |      1024 | 0.900 | 14.64 | 20/22 | Δ0     |               |                                   |
|                   |      1440 | 1.400 | 27.27 | 20/22 | Δ0     |          0.01 |                                   |
| city-3            |       390 | 0.146 |  0.50 | 30/30 | Δ0     |          0.12 | music ✓, slideshow ✓, countdown ✓ |
|                   |      1024 | 0.033 |  0.12 | 30/30 | Δ0     |               |                                   |
|                   |      1440 | 0.017 |  0.10 | 30/30 | Δ0     |          0.21 |                                   |
| laavan            | (missing) |
| meenaya           | (missing) |
| meenaya-2         | (missing) |
| mountain          | (missing) |
| raabta            | (missing) |
| raabta-2          | (missing) |
| savethedate-city2 | (missing) |
| thalassa          | (missing) |
| whimsical         | (missing) |

Frames > 0.5% in batch 1: 8, of which 6 are city-2's footer car (1440 y=10388 27.3%, 1024 y=10164 14.6%, 1024/1440 y=10000 5.1/3.5%, 390 y=12139/12000 2.2/1.6%). The other two are ayodhya 390 y=13500/14978 (1.5/0.7%). ayodhya 1024 was first captured during a live CDN stall (12 offsets timed out); 4fb6a8b now rejects such captures, and the re-capture scores 0.031%.

## Nondeterministic by design

Per 07-quality-pass.md, these aren't port bugs: idle-loop phase (ships, papercraft borders, Button rings, the closet), WebGL aurora phase, slideshow phase (masked), and reference intro captures that were recorded mid-load.
