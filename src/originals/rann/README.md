# T1 · Rann

A Kutchi wedding stitched in mirror-work on the white salt desert, from dusk to dawn. Mounted at
`/o/rann` by the originals core route; spec in `originals/research/design/concepts.md` (T1-A).

## Structure

| file                                                                                         | what                                                                                    |
| -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `index.tsx`                                                                                  | entry: `AudioGate`, section order, demo `config` (demo couple + Rann's demo gallery)    |
| `Hero.tsx`, `hero.css`                                                                       | five bands, curtain, stitched names, toran, mirror wave, glints, scroll beat            |
| `stitch.tsx`                                                                                 | shared reveal grammar: `Patch` (slide 24 px + running-stitch outline), `SectionHead`    |
| `Couple`, `Story`, `Events`, `CountdownRoundel`, `Venue`, `GallerySection`, `Rsvp`, `Footer` | the sections, all on the core API                                                       |
| `sections.css`                                                                               | section styles                                                                          |
| `assets.json`, `assets.tsx`                                                                  | the asset manifest and `<Art>` (AVIF + WebP `<picture>`, sized, lazy unless `priority`) |
| `fonts.css`                                                                                  | self-hosted Eczar, Rasa, Shrikhand, Mukta (OFL, `font-display: swap`)                   |
| `tools/`                                                                                     | `prep.py` (placeholders), `encode.ts` (sharp → manifest), `shots.py` (review shots)     |

## Demo content

`demo.ts` moves core's demo couple from Udaipur to the white Rann (fictional camp near Dhordo,
Kutch; Bhuj airport) so the demo matches the template's world. A real couple's config replaces it.

## Motion

- **Intro (5.5 s):**
  - 0 ms: sky glow and moon;
  - 300 ms: the curtain parts sideways (2.4 s);
  - 1.4 s: the Devanagari line rises as a whole word, and the Latin names stitch per letter
    (60 ms stagger, stroke draw then fill);
  - 2.2 s: the toran drops on a spring;
  - 3.3 s: the mirror wave (25 ms stagger from the centre, WAAPI transform/opacity);
  - 4.5 s: the CTA appears.
- **Idle loops:** toran sway, curtain drapes, moon halo, moon rays, two star layers, salt shimmer,
  random mirror glints, the garba ring, and the guest-toran mirrors. Off-screen they pause
  (core `useLoopPause`).
- **Scroll:**
  - the hero bands parallax over the first viewport (CSS `scroll()` timeline) while the request
    card rises over the pinned stage;
  - the events sky changes mood per panel;
  - the venue route draws on a `view()` timeline;
  - the gallery frames sheen on entry.
- **Reduced motion:** the curtain is skipped, intros become 400 ms fades, and there are no loops,
  parallax or glints.

## Asset manifest and real art

Code only ever reads `assets.json` keys: `moon`, `heroFar`, `huts` (own layer, stood on the horizon with a contact shadow and haze), `heroNear`, `toran` (with `mirrors`,
the socket centres/radii as fractions of the image), `curtain`, `grain`, `roundelA`, `roundelB`,
`patch1..3`, `quilt`, `garbaRing`, `vignetteYoke`, `vignetteMedallion`, `vignetteVarmala`,
`gallery1..6`. Every current file is a placeholder: see `public/o/rann/placeholder/PLACEHOLDERS.md`.

To swap in the generated art:

1. Put the new intermediates (PNG with alpha where the key needs it, or JPEG) in a folder under the
   file names `encode.ts` lists in `SPECS` (e.g. `toran.png`, `hero-far.png`).
2. Run `bun run src/originals/rann/tools/encode.ts <folder> art`. That writes
   `public/o/rann/art/*` and rewrites `assets.json`.
3. If the new toran differs, re-measure its mirror sockets: edit `mirrorPx` in `encode.ts` (pixel
   centres on the new image) and re-run.
4. Layout assumptions you should keep, or else adjust the matching constants in `hero.css`:
   - `heroFar`: the horizon sits at row 0.3516 of the image;
   - `heroNear`: its top starts at 0.2116 × width below the far band's top;
   - both share one scene width.

Per-couple photos (story beats, gallery) can also come from the couple config as `ImageRef`s whose
`src` is a manifest key.

## Checks

- `bun run check`, then `uv run --with playwright python src/originals/rann/tools/shots.py` (dev
  server on 5102). Shots go to `originals/plan/shots/rann/`.

## Performance (Lighthouse mobile, `bun run build` + `vite preview --port 5102`)

Measured 2026-11-27 on this dev machine **while its CPU was pinned at 100 % by other agents**
(headless Chrome, software GL). Absolute numbers are inflated: under the same load, core's minimal
`/o/core` page scored LCP 2.3 s and TBT 140 ms. Re-measure on an idle machine before judging the budget.

| metric (mobile, simulated 4× CPU / slow 4G) | Rann                                     | budget                |
| ------------------------------------------- | ---------------------------------------- | --------------------- |
| LCP                                         | 5.8 s (curtain image; 88 % render delay) | ≤ 2.0–2.5 s           |
| CLS                                         | 0                                        | ≤ 0.02                |
| TBT                                         | 1,060–1,660 ms (runs vary with load)     | —                     |
| FCP                                         | 3.7 s                                    | —                     |
| Performance score / Accessibility           | 0.37 / 0.96                              | —                     |
| Transfer, full page                         | 1.2 MB (hero art ≈ 390 KB AVIF + fonts)  | ≤ 2.5 MB before intro |

Route JS (gzip):

- Rann hero chunk: 5.2 KB JS and 5.0 KB CSS.
- Below-the-fold chunk: 6.5 KB JS and 5.8 KB CSS, mounted after the intro or on the first scroll.
- Shared parts of the route:
  - app entry: 5.9 KB;
  - `vendor-react`: 69.7 KB;
  - core route: 13.8 KB.
- Initial total: ≈ 94.6 KB. Rann adds 5.2 KB of it.

Over 6 s of intro, main-thread task time is ≈ 1.1 s. Per-frame cost is small; disabling the letter
stitching, loops, shimmer or the size container changes it by under 10 %. Most of Lighthouse's "Other"
time is decode/raster on software GL.

Already done:

- below-the-fold sections are split out and deferred;
- image decoding is async;
- the mirrors use no blend modes or masks;
- animated keyframes use px/% only (no container units), so they stay on the compositor;
- srcset has right-sized widths.

Next levers, if the idle-machine numbers still miss:

- preload the curtain from the route's HTML (needs core: a per-template preload hook);
- serve WebP instead of AVIF for the hero layers (cheaper decode);
- a smaller curtain variant for phones.
