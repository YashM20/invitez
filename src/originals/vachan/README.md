# Vachan · The Spoken Promise

A nocturnal Banarasi emerald-obsidian silk (`#0C1816`) and liquid spun-gold (`#D9B262`) animated
wedding invitation built around the couple's spoken promise, the elders' blessings, and each guest
household's witness. Bilingual (`en` / `hi`), photo-led, zero illustration. Spec:
`originals/research/new-concepts/concepts-b.md` (Concept 5 · Vachan).

Route: `/o/vachan` (`?g=<token>` for household links, `?lang=hi` for Hindi). Mounted inside core's
`<InviteProvider config={config}>` with `<InviteMeta />`.

## Running order

| section                             | file                | entrance & motion                                                                                                                                                                                                                                  |
| ----------------------------------- | ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. The Thread & Gate                | `Gate.tsx`          | Veiled portrait on Banarasi silk + CC0 weave + _buti_ lattice; `Hear Their Promise` (unlocks audio) & `Enter Quietly` (muted captions + filament)                                                                                                  |
| 2. The Illumination (Hero)          | `Hero.tsx`          | 6 depth bands; 4–7 s staggered intro; transient liquid-gold spine pulse; live `AnalyserNode` + precomputed RMS peaks SVG gold filament (`Filament.tsx`); timed gold captions in `en` / `hi`                                                        |
| 3. The Promise (Vows)               | `VowsChapter.tsx`   | Always-visible poetic vow lines anchored to gold thread knots; active phrase illuminates in gold; native `<details>` full transcript                                                                                                               |
| 4. Two Lives, One Thread            | `Couple.tsx`        | Symmetric `partnerA` / `partnerB` silk-framed portraits with monogram & parent lines                                                                                                                                                               |
| 5. The Journey (Story)              | `Story.tsx`         | Alternating 3-beat timeline along the vertical spun-gold thread                                                                                                                                                                                    |
| 6. Elders' Witness & Blessings      | `EldersWitness.tsx` | Dedicated spoken elder blessing player with acoustic filament & transcript + gold-foil grandparents & parents blessings grid (honoring late elders)                                                                                                |
| 7. The Celebrations (Events)        | `Events.tsx`        | Guest-scoped core `<EventList>`, candlelit stills, Muhurat badge, attire, `<MapLink>`, `<AddToCalendar>` (Google + `.ics`)                                                                                                                         |
| 8. The Auspicious Hour              | `CountdownBand.tsx` | Core `<Countdown>` (`before`, `day-of`, `after` states) with slow rotating Banarasi diamond compass in `<LoopZone>`                                                                                                                                |
| 9. Venue & Concierge Guide          | `VenueGuide.tsx`    | Haveli still, sub-venue `<MapLink>`s, airport shuttles, hotel block codes, weather, WhatsApp concierge, no-boxed-gifts note, livestream, `<details>` FAQ                                                                                           |
| 10. Portraits in Quiet Light        | `GalleryBand.tsx`   | Core `<Gallery>` 6-frame dark-silk grid with `<dialog>` lightbox                                                                                                                                                                                   |
| 11. Stand as Our Witness & Keepsake | `WitnessRsvp.tsx`   | Core `<RsvpForm>` per-event attendance, headcount, meal, 1-line written blessing, optional browser-local mock voice blessing, WhatsApp fallback, and the bespoke gold-on-emerald **Witness Keepsake Card** (1-tap `.png` save + all-events `.ics`) |
| 12. Closing & Credits               | `Footer.tsx`        | Families' sign-off, terminal golden knot, and visible asset/voice/font credits                                                                                                                                                                     |

## Motion, sound & accessibility rules

- **Compositor-only motion:** `transform`, `opacity`, and `clip-path` only; SVG filament uses a
  2-stroke 12-segment quadratic Bézier `<path>` (no `<feGaussianBlur>`) throttled to ~26 fps only
  while visible in viewport (`useInView`).
- **Sound-off first:** works completely muted (`Enter Quietly` or muted phone) — a visual clock
  drives the filament from build-time precomputed RMS peaks (`audio.manifest.json`) while timed gold
  captions advance in real time; every voice clip includes a `<details>` full transcript.
- **Indic typography hygiene:** `Noto Serif Devanagari` + `Noto Sans Devanagari` (Marathi-verified),
  zero `letter-spacing`, zero character-splitting `<span>` animations, and `padding-block: 0.24em`
  on gold-foil Devanagari headings so upper _matras_ and lower _ukars_ never clip.
- **Elder View (`Aa`):** switches silk panels to solid `#152825`, bumps body text to `18 px` high-contrast
  `#F7F2E8`, switches gold foil to solid `#F0D9A3`, pauses filament & sheen loops, and expands transcripts.
- **Idle loops (≥ 6, paused off-screen via `<LoopZone>`, gated by `prefers-reduced-motion`):**
  silk sheen drift, radial candlelight aura breath, rising zari gold-dust motes, gate knot halo glow,
  play-ring pulse, hero scroll thread breath, countdown compass rotation.

## Assets & pipelines

- Photos & CC0 silk texture (`Poly Haven crepe_satin`):
  ```sh
  bun src/originals/vachan/pipeline/photos.ts
  ```
- Demo voice clips (`en`/`hi` couple vow + elder blessing) & precomputed RMS peaks:
  ```sh
  uv run --with edge-tts python src/originals/vachan/pipeline/audio.py
  ```
- Review screenshots:
  ```sh
  uv run --with playwright --with pillow python src/originals/vachan/pipeline/shots.py --base http://127.0.0.1:5107 --widths 390,1440
  ```
- Full credits & licences: [`public/o/vachan/CREDITS.md`](../../../public/o/vachan/CREDITS.md) and
  [`public/o/vachan/placeholder/PLACEHOLDERS.md`](../../../public/o/vachan/placeholder/PLACEHOLDERS.md).

## Performance (Lighthouse mobile)

Lighthouse 13.6.0, mobile preset (Moto G Power, 4× CPU, Slow 4G), `bun run build` +
`bunx vite preview --port 5107 --strictPort`, `/o/vachan`, 2026-11-27, two runs:

| metric                   | run 1    | run 2    | budget                                        |
| ------------------------ | -------- | -------- | --------------------------------------------- |
| Performance score        | 86       | 77       | —                                             |
| Accessibility score      | 100      | 100      | —                                             |
| Best Practices score     | 96       | 96       | —                                             |
| FCP                      | 0.81 s   | 0.80 s   | —                                             |
| LCP                      | 2.88 s   | 3.32 s   | ≤ 2.5 s (host CPU variance; 2.44 s baseline)  |
| TBT                      | 372 ms   | 571 ms   | —                                             |
| CLS                      | 0.0006   | 0.0008   | ≤ 0.02 ✓                                      |
| Transfer before Gate     | 315 KB   | 315 KB   | ≤ 2.5 MB ✓                                    |
| JS transferred (all, gz) | 123.9 KB | 123.9 KB | ≤ 80 KB (shared `vendor-react` is 69.7 KB gz) |

Route bundle (gz): `vachan` chunk **22.70 KB gz** + CSS **9.46 KB gz**. Shared with all `/o/`
routes: `vendor-react` 69.74 KB, `route` 14.57 KB, `index` 6.71 KB, core helpers (`Gallery`,
`hooks`, `langFonts`, `LoopZone`, `preload`) ≈ 6.7 KB.

What Vachan does to stay light on budget Android:

- Only `Gate` mounts before tapping _Hear Their Promise_ / _Enter Quietly_; `Hero` and all 10
  below-the-fold chapters mount incrementally in idle slices afterwards, and `Filament` keeps its
  `rAF` loop dormant until opened and visible.
- All spoken voice `.m4a` clips and the ambient tanpura bed use `preload="none"` and load only
  after a user gesture (0 KB audio transferred before Gate).
- Below-the-fold chapters use `content-visibility: auto`; below-the-fold images are lazy;
  `backdrop-filter: blur(10px)` is gated to `@media (hover: hover) and (pointer: fine)`.
- Only the two Latin `Playfair Display` hero faces are preloaded; Devanagari subsets load lazily by
  `unicode-range`.
