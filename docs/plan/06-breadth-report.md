# 06 — Breadth report (2026-11-25)

The breadth-first phase is **done**. All 14 templates are ported, lazy-routed and pass the smoke test at 390, 1024 and 1440. The run was 42/42 on HEAD `728594d` via `bun run scripts/smoke.ts <slugs> --width 390,1024,1440`.

**Smoke pass** means all of the following:

- the page renders (not blank) with 0 console or page errors;
- the page height is within 10% of `style-oracle-<width>.json`;
- the audio control, slideshow and countdown are present wherever the original has them;
- the slideshow is visible (computed opacity above 0.5 and slides inside the viewport).

## Results

Every template's height matches the reference **exactly** at all three widths. The one exception is meenaya-2: its reference captures include a leaked marketing-site footer (1321, 896 and 542px at 390, 1024 and 1440), and its invite-only height is exact. savethedate-city2 has no audio, slideshow or countdown in the original.

| template          | 390   | 1024  | 1440  | owner         |
| ----------------- | ----- | ----- | ----- | ------------- |
| ayodhya           | exact | exact | exact | worker-opus   |
| beach             | exact | exact | exact | worker-opus   |
| city              | exact | exact | exact | build-lead    |
| city-2            | exact | exact | exact | build-lead    |
| city-3            | exact | exact | exact | worker-neon-2 |
| laavan            | exact | exact | exact | worker-opus   |
| meenaya           | exact | exact | exact | build-lead    |
| meenaya-2         | -7.8% | -5.6% | -3.4% | worker-neon-2 |
| mountain          | exact | exact | exact | worker-neon-2 |
| raabta            | exact | exact | exact | build-lead    |
| raabta-2          | exact | exact | exact | worker-neon-2 |
| savethedate-city2 | exact | exact | exact | build-lead    |
| thalassa          | exact | exact | exact | worker-opus   |
| whimsical         | exact | exact | exact | worker-neon-2 |

## Fixes found during breadth

| commit    | fix                                                                                                                                                                                                                              |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `6e261ff` | `port.ts`: `// PORT:` guard, per-template asset resolution in shared modules, ayodhya imports, vendor-URL stripping, the `from` regex                                                                                            |
| `f488699` | SlideShow duplicate React keys                                                                                                                                                                                                   |
| `137f1cd` | `<picture>` inherits `border-radius` (oval event-card covers)                                                                                                                                                                    |
| `352b1b5` | `withFX` `onScrollTarget` faithfully ported from the runtime's `mu`/`ou` (ayodhya paper card, the "See the route" CTAs); `<StrictMode>` removed, because its dev double render left every slideshow at opacity 0.001             |
| `7928535` | missing scroll-target channels default to `CHANNEL_DEFAULTS`                                                                                                                                                                     |
| `728594d` | the page root is mounted with `data-framer-root` and `min-height:100vh;width:auto` as Framer's router does. Before this, pages sat at their 810/1200px design width at 1024/1440, with a gutter and wrapped rows (up to +1198px) |
| `be05f22` | the smoke runner fails a present-but-invisible slideshow                                                                                                                                                                         |

## Biggest remaining gaps (input for the quality pass)

Cross-cutting (fix once, re-verify all):

1. ~~**A ~12px strip at the top of the hero**~~ **Not a bug** (worker-opus, Q1). The live original keeps the 1px sticky wrappers in flow too, and the style oracle puts Section 1 at y=13 (city) and y=6–7 (meenaya, raabta), the same as ours on all 14 templates × 3 widths. The strip seen in smoke `top.png` is timing: the shot is taken before the hero AVIF paints. `verify.ts` must wait for the hero image to decode.
2. **Determinism for pixel diffs:** the countdown reads `00:00:00:00` because the demo dates are past; ayodhya's WebGL `u_time`, the petals' RNG and the withFX idle loops all run on the wall clock. `verify.ts` needs the frozen clock it was designed with, and the petals need seeding or masking.
3. **Audio icon:** headless Chromium allows autoplay, so we show "pause" where the reference shows "play". Match the reference's autoplay policy in `verify.ts` rather than changing the template.
4. **`onScrollTarget` timing sensitivity:** the "See the route" CTA lands 40–50px off at mid-page in beach and laavan, and the cluster B CTA is sensitive to scroll speed. Confirm with matched scroll offsets.
5. **Intro timelines** haven't been compared yet (the smoke test only captures the settled state).

Per template: raabta-2 at 1440 has Section 1 22.5px taller than the original (Section 2 at 8002.6 vs 7980.1). The 3D window-display rooms (beach, laavan, thalassa, ayodhya) and the medallion rotations and papercraft loop phases (mountain, whimsical) haven't been compared frame by frame. The 499px text breakpoint (laavan, thalassa) hasn't been exercised. Once, ayodhya's paper-card images failed to paint in headless.

Not a bug: several original illustrations have "Missingpiece" **baked into the raster** (city's arch lintel and car plate, city-2's palace wall, the savethedate-city2 car). These are the original assets, used as-is.

Reference captures still missing: E2 scroll frames and E3 videos for mountain, raabta, raabta-2, savethedate-city2, thalassa and whimsical (the deferred heavy capture run).

## Next: quality pass

Pixel diffs via `verify.ts` per template at 390, 1024 and 1440 plus the intro, ordered by visible gap. Fix the cross-cutting items 1–3 first, because they change every template's diff.
