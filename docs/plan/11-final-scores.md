# 11 — Final scores (2026-11-26)

Closed per the user ("better than average, ~90% there, no need to spend more"). Each cell is the best available score as avg / max masked % (frames ≤0.5% / total, source):

- **det-ref:** against the live original captured under the same virtual clock (authoritative; loop and aurora phase aligned).
- **wall-clock:** against the original reference captures, stride 2 (q4).
- **wall-clock s1:** stride 1, after ad6027c.

Builds: ad6027c (det-ref, s1) and f351eee/4a90574 (q4). Full history in 09-quality-scores.md.

| template          | 390                                 | 1024                                 | 1440                                 | height | interactions                      |
| ----------------- | ----------------------------------- | ------------------------------------ | ------------------------------------ | ------ | --------------------------------- |
| ayodhya           | 0.233 / 1.53 (29/31, det-ref)       | 0.031 / 0.04 (23/23, det-ref)        | 0.000 / 0.00 (23/23, det-ref)        | Δ0     | music ✓, slideshow ✓, countdown ✓ |
| beach             | 0.062 / 0.34 (30/30, det-ref)       | 0.026 / 0.07 (23/23, det-ref)        | 0.013 / 0.04 (23/23, det-ref)        | Δ0     | music ✓, slideshow ✓, countdown ✓ |
| city              | 0.015 / 0.22 (30/30, det-ref)       | 0.000 / 0.00 (27/27, det-ref)        | 0.000 / 0.00 (26/26, det-ref)        | Δ0     | music ✓, slideshow ✓, countdown ✓ |
| city-2            | 0.147 / 2.17 (24/26, det-ref)       | 0.671 / 16.63 (38/42, wall-clock s1) | 1.233 / 25.85 (39/43, wall-clock s1) | Δ0     | music ✓, slideshow ✓, countdown ✓ |
| city-3            | 0.146 / 0.50 (30/30, det-ref)       | 0.033 / 0.12 (30/30, det-ref)        | 0.017 / 0.10 (30/30, det-ref)        | Δ0     | music ✓, slideshow ✓, countdown ✓ |
| laavan            | 0.226 / 0.66 (27/29, wall-clock)    | 0.068 / 0.18 (23/23, wall-clock)     | 0.019 / 0.05 (23/23, wall-clock)     | Δ0     | music ✓, slideshow ✓, countdown ✓ |
| meenaya           | 0.403 / 2.10 (21/28, wall-clock)    | 0.057 / 0.20 (25/25, wall-clock)     | 0.044 / 0.16 (26/26, wall-clock)     | Δ0     | music ✓, slideshow ✓, countdown ✓ |
| meenaya-2         | 1.202 / 8.17 (20/30, wall-clock)    | 1.546 / 10.08 (21/30, wall-clock)    | 1.256 / 5.28 (19/30, wall-clock)     | Δ0     | music ✓, slideshow ✓, countdown ✓ |
| mountain          | 0.423 / 2.46 (17/25, det-ref)       | 4.308 / 37.97 (9/26, wall-clock)     | 4.763 / 31.10 (6/22, wall-clock)     | Δ0     | music ✓, slideshow ✓, countdown ✓ |
| raabta            | 0.179 / 1.21 (25/28, wall-clock)    | 0.103 / 0.29 (26/26, wall-clock)     | 0.053 / 0.19 (26/26, wall-clock)     | Δ0     | music ✓, slideshow ✓, countdown ✓ |
| raabta-2          | 1.557 / 9.20 (16/30, wall-clock)    | 1.997 / 10.26 (20/30, wall-clock)    | 1.216 / 7.91 (22/30, wall-clock)     | Δ0     | music ✓, slideshow ✓, countdown ✓ |
| savethedate-city2 | 0.058 / 1.12 (19/20, wall-clock s1) | 0.427 / 5.03 (12/13, wall-clock s1)  | 2.685 / 28.27 (13/15, wall-clock s1) | Δ0     | —                                 |
| thalassa          | 0.238 / 0.77 (25/29, wall-clock)    | 0.066 / 0.34 (23/23, wall-clock)     | 0.031 / 0.09 (23/23, wall-clock)     | Δ0     | music ✓, slideshow ✓, countdown ✓ |
| whimsical         | 0.584 / 2.90 (13/24, det-ref)       | 4.919 / 39.07 (6/22, wall-clock)     | 4.560 / 35.89 (7/21, wall-clock)     | Δ0     | music ✓, slideshow ✓, countdown ✓ |

All 14 have exact page heights at 390/1024/1440 and 0 console/page errors in these runs. savethedate-city2 has no music, slideshow or countdown. raabta's slideshow dot click is ✓ after 9ff080f (re-verified); "The frame" occluding the dots is faithful to the original.

## Known gaps

- **city-2 footer car** (1024/1440 up to 27%, 390 2%): under det-ref the original's car has arrived at the page bottom while ours is still at its initial state. Unresolved: either the targets-mode queue diverges from the runtime's `fu`/`u()` (queued "initial" vs coalescing with the next "animate") or the trigger element (`ref9`) sits at a different offset at 1440.
- **savethedate-city2 1440 bottom frame** (27%): same footer-car mechanism; not re-checked under det-ref.
- **Wall-clock-only scores are loop phase** (not re-scored under det-ref before close): meenaya-2, raabta-2 (rocking ships), mountain/whimsical at 1024/1440 (papercraft loops). The det-ref pilot shows this class collapses: mountain 390 3.60 → 0.42%, whimsical 390 4.89 → 0.58%.
- **mountain/whimsical fringes** vs det-ref (leaf tips, medallion, scallops, ≤2.9%): not investigated (sub-pixel rounding on rotated layers is the suspect).
- **ayodhya 390 y=13500/14978** vs det-ref (1.5/0.7%): closet-loop edge and aurora fringe.
- **Intro timelines:** the 1440 reference intros are mostly loading screens. Where content exists, ours tracks at a constant anchor offset (SSR appear-script start vs our CSR mount). thalassa 390 drifts by group start time. det-ref intros match from t4000.
- **`--ref-cadence`:** left opt-in and undecided; det-ref shares cadence on both sides, so it's likely moot.
- **Not covered:** det-ref for laavan, meenaya, meenaya-2, mountain/whimsical 1024/1440, raabta, raabta-2, savethedate-city2 and thalassa (batch 2/3 dropped at close); stride-1 det-ref final run skipped.
