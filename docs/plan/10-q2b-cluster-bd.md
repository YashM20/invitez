# 10 — Q2b Quality Pass: Cluster B & Cluster D

Repeatable visual-fidelity re-baseline and forensic audit for Cluster B (`city-3`, `meenaya-2`, `raabta-2`) and Cluster D (`mountain`, `whimsical`) under the repeatable verify harness (`f3514f6` WAAPI virtual-clock lockstep, `f351eee` sync capture-frame image decode, `254dd52` `decoding="auto"`).

- **Build:** preview build at `f7068a2` (re-checked on HEAD `34ca6fa`).
- **Command:** `bun run scripts/verify.ts --slug <slug> --preview --no-build --port 4192 --widths <w> --stride 2` (with `--intro --interactions` on `390`; clean interaction re-checks in `verify-reports/{raabta-2,mountain,whimsical}-q2b-inter/`).
- **Layout & errors:** Exact **Δ0px** page height and section deltas (`sectionDeltas` `dy=0.0, dh=0.0`) at all three widths (`390`, `1024`, `1440`) and **0 console/page errors** across all 5 templates.

## Per-template scores (`09-quality-scores.md` vs Q2b re-baseline)

| Template    | Width | `09-quality-scores` avg / max % | Q2b avg / max % (`stride=2`) | Passed (`≤0.5%`) | Height (cand / ref)                         | Intro `t6000` % | Interactions                                                |
| ----------- | ----: | ------------------------------: | ---------------------------: | ---------------: | ------------------------------------------- | --------------: | ----------------------------------------------------------- |
| `city-3`    |   390 |                   1.791 / 13.24 |                1.503 / 11.93 |            21/30 | 15300 / 15300 (Δ0)                          |            0.24 | music ✓, slideshow auto ✓ / dot ✓ (`occ=True`), countdown ✓ |
|             |  1024 |                   1.405 / 10.60 |                1.407 / 10.60 |            21/30 | 14957 / 14957 (Δ0)                          |               — |                                                             |
|             |  1440 |                    1.103 / 5.46 |                 1.107 / 5.46 |            19/30 | 15247 / 15247 (Δ0)                          |            0.01 |                                                             |
| `meenaya-2` |   390 |                    1.169 / 8.17 |                1.811 / 16.49 |            20/30 | 15537 / 15537 (Δ0, 7 leaked footer skipped) |            0.00 | music ✓, slideshow auto ✓ / dot ✓ (`occ=True`), countdown ✓ |
|             |  1024 |                   1.546 / 10.08 |                1.546 / 10.08 |            21/30 | 15232 / 15232 (Δ0, 5 skipped)               |               — |                                                             |
|             |  1440 |                    1.256 / 5.28 |                 1.255 / 5.28 |            19/30 | 15522 / 15522 (Δ0, 3 skipped)               |            0.00 |                                                             |
| `raabta-2`  |   390 |                    1.432 / 8.71 |                 1.359 / 7.95 |            17/30 | 15209 / 15209 (Δ0)                          |            0.45 | music ✓, slideshow auto ✓ / dot ✓ (`occ=True`), countdown ✓ |
|             |  1024 |                   1.998 / 10.26 |                1.995 / 10.26 |            20/30 | 14825 / 14825 (Δ0)                          |               — |                                                             |
|             |  1440 |                    1.210 / 7.80 |                 1.216 / 7.91 |            22/30 | 15116 / 15116 (Δ0)                          |            0.00 |                                                             |
| `mountain`  |   390 |                   3.596 / 23.91 |                3.596 / 23.91 |            10/25 | 12648 / 12648 (Δ0)                          |           14.12 | music ✓, slideshow auto ✓ / dot ✓, countdown ✓              |
|             |  1024 |                   4.308 / 37.97 |                4.341 / 38.21 |             9/26 | 12938 / 12938 (Δ0)                          |               — |                                                             |
|             |  1440 |                   4.763 / 31.10 |                4.763 / 31.10 |             6/22 | 11185 / 11185 (Δ0)                          |           52.22 |                                                             |
| `whimsical` |   390 |                   5.044 / 24.88 |                4.912 / 24.88 |             9/24 | 12152 / 12152 (Δ0)                          |           16.70 | music ✓, slideshow auto ✓ / dot ✓, countdown ✓              |
|             |  1024 |                   4.603 / 38.76 |                4.790 / 39.00 |             6/22 | 10947 / 10947 (Δ0)                          |               — |                                                             |
|             |  1440 |                   4.560 / 35.89 |                4.560 / 35.89 |             7/21 | 10755 / 10755 (Δ0)                          |           15.91 |                                                             |

Note on `raabta-2` 1440 historical `+22.5px` Section 1 delta: confirmed resolved (`scrollHeight=15116/15116`, `Section 1 dh=0.0`, `Mantra` 3 lines at `67.5px`).

## Loop inventory per scroll band

### Cluster B (`city-3`, `meenaya-2`, `raabta-2`)

| Band (`y` range)                                          | Layer(s)                                                       | Property / amplitude                                                    | Period & repeat                                            | Observed diff impact                                 |
| --------------------------------------------------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------- |
| Fixed overlay (all `y`, visible at `y=1000`, `2500`)      | `Add your music file` (`Audio`)                                | `scale: 1 ↔ 1.1`                                                        | 1s spring mirror (`pauseOffscreen: false`)                 | `0.6%–1.8%` at 390 (`y=1000`, `2500`)                |
| Ship 1 (`390`: `7000–8000`; `1024/1440`: `6500–8000`)     | `Ship` (`framer-1r8mdis` / `framer-3l8lbp` / `framer-hn9s37`)  | `rotate: 0° ↔ 1°` (`animation12`) on top of `onInView` scroll transform | 1s tween `[0.44,0,0.56,1]` mirror (`pauseOffscreen: true`) | `5.3%–16.5%` (`±7px` arc across `692×809px` rigging) |
| Ship 2 (`390`: `10000–11000`; `1024/1440`: `10000–11500`) | `Ship` (`framer-usjukz` / `framer-1gylc6e` / `framer-dunpwg`)  | `rotate: 0° ↔ 1°` (`animation12`) + `onInView` scroll transform         | 1s tween `[0.44,0,0.56,1]` mirror (`pauseOffscreen: true`) | `3.0%–9.5%`                                          |
| Ship 3 (`390`: `13000–14500`; `1024/1440`: `12500–14000`) | `Ship` (`framer-1qkpsd0` / `framer-7jzu04` / `framer-105zv3a`) | `rotate: 0° ↔ 1°` (`animation12`) + `onInView` scroll transform         | 1s tween `[0.44,0,0.56,1]` mirror (`pauseOffscreen: true`) | `3.6%–11.9%`                                         |

### Cluster D (`mountain`, `whimsical`)

| Band (`y` range)                                                 | Layer(s)                                                                 | Property / amplitude                                                                                                         | Period & repeat                                                    | Observed diff impact                                                                      |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| Fixed overlay (all `y`)                                          | `Add your music file` (`Audio`)                                          | `scale: 1 ↔ 1.1` (`animation`)                                                                                               | 1s spring mirror (`pauseOffscreen: false`)                         | `<0.5%`                                                                                   |
| Hero (`390`: `0–1000`; `1024/1440`: `0–2500`)                    | `Hotel` (`framer-wpigon` / `framer-1f5j6rf`)                             | `x: 0 ↔ 84px` (desktop), `x: 0 ↔ -18px` (mobile)                                                                             | 5s / 3.8s tween `[0.44,0,0.56,1]` mirror (`pauseOffscreen: false`) | Major contributor to `23.9%–39.0%` peak at `y=500`                                        |
| Hero (`0–2500`)                                                  | `Hot air balloon + jotti/shoe` (`framer-1jyzb6c` / `framer-y4t8eu`)      | `x: 16, y: -24` (desktop), `x: -19, y: -9` (mobile)                                                                          | 3.5s tween `[0.44,0,0.56,1]` mirror (`pauseOffscreen: false`)      | Coincidentally in-phase on `whimsical` 1024 `y=500`, confirming exact geometry            |
| Hero (`0–2500`)                                                  | `The moon` (`framer-1ccl2wx` / `framer-10wxcm5`)                         | `rotate: 0° ↔ 10°` (desktop), `0° ↔ 19°` (mobile)                                                                            | 3s linear mirror (`pauseOffscreen: true`)                          | Hero loop band                                                                            |
| Hero (`0–2500`)                                                  | `Hills` (`framer-19lh5z9` & mountain equivalent)                         | `y: 0 ↔ 18px` (`animation15`)                                                                                                | 5.6s linear mirror (`pauseOffscreen: true`)                        | `9%–19%` at `y=1000–2000`                                                                 |
| Hero (`0–2500`)                                                  | `Tree (left side)` / `Tree (right side)`                                 | `x: 0 ↔ -33px` / `+33px` (desktop), `-10px` / `+4px` (mobile)                                                                | 4s tween `[0.44,0,0.56,1]` mirror (`pauseOffscreen: true`)         | Hero loop band                                                                            |
| Hero (`0–1000`)                                                  | `Shiva` / `Center leaves`, `Leaves - L/R`, `Big leaves - L/R`            | `y: 0 ↔ -10px` / `+14px` / `+10px` (`animation24/27/29`)                                                                     | 4s / 5s tween `[0.44,0,0.56,1]` mirror (`pauseOffscreen: true`)    | `4.9%–16.7%` at `y=0` and `intro_390/1440`                                                |
| Lower CTA cards (`390`: `4500–11500`; `1024/1440`: `5000–12000`) | `CTA` (`GIpJshyu2.js`), `CTA2` (`zGcOoJ4TF.js`), `CTA3` (`XR3AGVIPl.js`) | Outer `924×924px` scalloped wheel `rotate: 0° → 365°`; inner 6-portrait peephole medallion wheel `rotate: 0° → 1002° / 365°` | 10s tween `[0.44,0,0.56,1]` loop                                   | `1.5%–11.7%` at every CTA transition band; static copy and damask backgrounds are `0.00%` |

## Ship `onInView` scroll-transform parity (Cluster B)

Live Playwright probe against the preview build at `390×844` compared Ship 1's computed transform against `research/missingpieceinvites/templates/<slug>/screenshots/reference/scroll/390/transforms.json`:

| Template & node                                            | `scrollY` | Reference `(scale, x, y)`      | Candidate `(scale, x, y)`       | Delta                |
| ---------------------------------------------------------- | --------: | ------------------------------ | ------------------------------- | -------------------- |
| `meenaya-2` (`framer-3l8lbp`, `692×809`, `offsetTop=7648`) |      7000 | `(0.69691, 333.399, -227.318)` | `(0.69691, 333.399, -227.318)`  | `0.000` (6 sig figs) |
|                                                            |      7250 | `(0.82052, 197.429, -134.611)` | `(0.820519, 197.429, -134.611)` | `0.000` (6 sig figs) |
|                                                            |      7500 | `(0.94413, 61.4586, -41.9036)` | `(0.944129, 61.4586, -41.9036)` | `0.000` (6 sig figs) |
|                                                            |      7750 | `(1, 0, 0)`                    | `(1, 0, 0)`                     | `0.000`              |
| `city-3` (`framer-1r8mdis`, `692×809`, `offsetTop=7586`)   |      7000 | `(0.72756, 299.679, -204.326)` | `(0.727565, 299.679, -204.326)` | `0.000` (6 sig figs) |
|                                                            |      7250 | `(0.85117, 163.708, -111.619)` | `(0.851174, 163.708, -111.619)` | `0.000` (6 sig figs) |
|                                                            |      7500 | `(0.97478, 27.7379, -18.9122)` | `(0.974784, 27.7379, -18.9122)` | `0.000` (6 sig figs) |
|                                                            |      7750 | `(1, 0, 0)`                    | `(1, 0, 0)`                     | `0.000`              |

`PropertyOverrides` on the mobile breakpoint clears `fitImageDimension: undefined` as in the original runtime, keeping `height: 809px` exact.

## `"The frame"` occluding slideshow dots on the live original (`raabta-2` / Cluster B)

In `research/missingpieceinvites/templates/raabta-2/raw/layers-desktop.json` (`id: 252`) and `layers-mobile.json` (`id: 243`), the decorative mirror overlay `"The frame"` (`framer-umirp`, `rect: [375, 8876, 691, 1035]` desktop / `[-74, 8967, 539, 807]` mobile) carries `z-index: 1` over the `Mirror2` slideshow controls with default `pointer-events`. The occlusion reported by `verify_runner.py` (`pointerOccluded=True (The frame)`) is therefore faithful to the live original site, not a port bug.

## `mountain` `intro_1440` `t6000` reference capture defect (`52.22%`)

Inspecting `research/missingpieceinvites/templates/mountain/screenshots/reference/intro/1440/t*.jpg` and `compare_t0000/t1500/t6000.jpg`:

- `t0000.jpg`–`t1300.jpg` (`8.4 KB` each): blank white screen before the live site's first paint.
- `t1400.jpg`–`t5200.jpg` (`118–120 KB` each): only the tiled starry sky texture had loaded.
- `t5300.jpg`–`t6000.jpg` (`168 KB` each): side floral borders and balloon finally appeared, while the top curved arch PNG (`Abhishek weds Kanika`) and `Shiva` garland PNG still had not finished loading from Framer's CDN by `t=6000ms`.

Our candidate loads and renders the complete hero immediately; the `52.22%` `t6000` score is a live-reference capture defect analogous to `beach 1440`.
