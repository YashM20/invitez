# T2 · Opening Credits

The wedding as a film's opening title sequence; the guests are the cast. Dark, photo-led, typographic,
bilingual (en / hi). No illustration. Spec: `originals/research/design/concepts.md` (T2-A).

Route: `/o/opening-credits` (`?g=<token>` for family links, `?lang=hi`). The route mounts `index.tsx`
inside core's `<InviteProvider config={config}>` with `<InviteMeta />`.

## Running order

| section                 | file               | entrance / motion                                                                                     |
| ----------------------- | ------------------ | ----------------------------------------------------------------------------------------------------- |
| Gate                    | `Gate.tsx`         | black frame, production line, Begin (core `AudioGate`; score fades in over 2 s)                       |
| Hero, "into the letter" | `Hero.tsx`         | ~5 s staggered intro; scroll flies into the "&" (×28) to the full-bleed photo; lower third lands      |
| Starring                | `Starring.tsx`     | clip reveal on portraits, slow push loop                                                              |
| Story                   | `Story.tsx`        | pinned, scroll-scrubbed frames with hard cuts, scroll timecode, stepped grain, bars open/close        |
| Scenes (events)         | `Scenes.tsx`       | screenplay slugs, 120 ms dip to black per scene; .ics, Google, map, RSVP per scene                    |
| Premiere (countdown)    | `Premiere.tsx`     | "Premieres in" / "Tonight" or "Today" / "Now showing · married N days"; ticking sweep ring            |
| Locations               | `Locations.tsx`    | location still and call-sheet list (sets + map links, getting there, stay, weather, desk)             |
| Contact sheet (gallery) | `ContactSheet.tsx` | film strips, edge numbers, grease-pencil circles drawn on scroll; core `Gallery` lightbox             |
| Call sheet (RSVP)       | `CallSheet.tsx`    | core `RsvpForm`: IN/OUT, headcount, meal per scene; confirmation = call times + one `.ics`            |
| End credits             | `EndCredits.tsx`   | linear roll; "and introducing" the `?g=` family; families, blessings, music licence; "The beginning." |

Motion rules: transform / opacity / clip-path only. Native CSS scroll timelines (`view-timeline`) with
core's `useScrollProgress` writing `--p` as the fallback. Idle loops sit in core `LoopZone`s (paused
off-screen) and are gated by `prefers-reduced-motion: no-preference`. Under reduced motion the dive
becomes a dissolve, the credits become a plain page and the scene dips are off. Devanagari is never
letter-spaced or split; the tracking reveal is Latin-only.

Hero depth bands, back to front: black field (tungsten haze, flicker) → photo (push-in) → lamp
(screen-blended lift) → knockout type (multiply) → credits (Devanagari names, date) → grain (24 fps
steps) → letterbox bars and slate (running timecode).

## Assets and the manifest

Everything visual comes through `assets.manifest.json`, read by `assets.tsx` (`<Photo name="…">`
renders AVIF + WebP `srcset` with the focal point). The manifest is generated:

```sh
bun src/originals/opening-credits/pipeline/photos.ts            # all photos
bun src/originals/opening-credits/pipeline/photos.ts --only=hero # just one key
```

`pipeline/sources.json` lists each photo: `key`, `src` (URL or repo-relative file), credit, `alt`,
`focus`, optional `crop` and `exposure`, and a `grade` (`morning` | `day` | `dusk` | `night`). Every
photo is graded with sharp to the shared duotone-leaning look (shadows `#14110F`, highlights `#F1E7D6`,
nudged per time of day) and exported at 480 / 960 / 1600 px wide (capped at the source, ≤ 250 KB each).
The script also writes the 256 px grain tile and `PLACEHOLDERS.md`.

Manifest keys: `hero`, `star-a`, `star-b`, `scene-mehendi`, `scene-sangeet`, `scene-haldi`,
`scene-wedding`, `scene-reception`, `location`, `story-1` … `story-8`. Which key plays which part is
in `config.ts` (hero, starring, story frames, scene per event, location, contact-sheet frames + picks).

### Swapping in the real photos

1. Put the generated photos in `originals/research/assets/shootout/agy-work-oc/`.
2. In `pipeline/sources.json`, point each key's `src` at its file, update `alt` / `focus` / credit,
   and set `"outDir": "photos"` at the top level (placeholders stay in `placeholder/` until deleted).
3. Run the pipeline. It rewrites `assets.manifest.json` and writes `CREDITS.md` next to the photos.
4. Delete `public/o/opening-credits/placeholder/` once nothing in the manifest points there.

No component changes are needed. A couple's own config is a copy of `config.ts` (core `InviteConfig`
plus the casting); an event without a `scenes` entry throws in dev.

Other assets: fonts in `public/o/opening-credits/fonts/` (Bodoni Moda, Rozha One, Anek Latin /
Devanagari; OFL texts alongside); score `public/o/opening-credits/audio/score.m4a` ("Infinite
Perspective", Kevin MacLeod, CC BY 4.0, credited in the end roll; 160 s, 72 kb/s AAC).

## Screenshots

`bun run build && bunx vite preview --port 5103`, then

```sh
uv run --with playwright --with pillow python src/originals/opening-credits/pipeline/shots.py --widths 390,1440
```

writes `originals/plan/shots/opening-credits/<width>-<stop>.jpg` (gate, hero, mid-dive, every section).

## Performance (Lighthouse mobile)

Lighthouse 12, mobile preset (Moto G Power, 4× CPU, Slow 4G), `bun run build` + `bunx vite preview
--port 5103`, `/o/opening-credits`, 2026-11-27, two runs:

| metric                      | run 1  | run 2  | budget        |
| --------------------------- | ------ | ------ | ------------- |
| Performance score           | 78     | 78     | —             |
| FCP                         | 3.79 s | 3.72 s | —             |
| LCP (the gate's title line) | 4.01 s | 4.12 s | ≤ 2.0–2.5 s ✗ |
| TBT                         | 0 ms   | 0 ms   | —             |
| CLS                         | 0.001  | 0.001  | ≤ 0.02 ✓      |
| Transfer before Begin       | 447 KB | 447 KB | ≤ 2.5 MB ✓    |
| JS transferred (gz, all)    | 110 KB | 110 KB | ≤ 80 KB ✗     |

Route JS (gz): `opening-credits` chunk **11.7 KB** + CSS 8.7 KB. Shared with Rann and all of `/o/`:
core `route` 13.8 KB, plus core `hooks` / `Gallery` / `LoopZone` ≈ 9 KB. The app's `vendor-react` is
69 KB and `index` 6 KB.

Why LCP and JS miss: the gate can't paint until the chain entry → vendor-react → core route → template
chunk has loaded and React has rendered. That chain costs about 3.7 s on Slow 4G, and React alone is
69 KB gz. The template itself adds ≈ 12 KB. The fix is outside this folder: prerender `/o/<slug>` (the
gate and hero are static) or modulepreload the route and template chunks. `00-plan.md` already keeps
prerendering as the fallback.

What this template does about it:

- Below-the-fold reels mount only after Begin, one per idle slice (TBT was 1,090 ms when everything
  mounted at once; now 0 ms).
- Off-screen sections use `content-visibility: auto`.
- Only the hero image is eager (`fetchpriority=high`); every other photo is lazy.
- Only the two Bodoni faces are preloaded.
- Anek is instanced to the axes the template uses (Latin 104 → 71 KB, Devanagari 258 → 216 KB).
