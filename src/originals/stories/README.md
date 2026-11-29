# Modern · Stories (`/o/stories`)

The wedding told the way this generation already holds the people they love: full-screen vertical
chapters, segmented progress bars, short muted video loops and slow-drifting photos, ending on
"You're invited, _the Sharma Family_" with one-tap RSVP. A "View as one page" mode serves elders.
Spec: `originals/research/new-concepts/modern.md` § 1. Taste and ownership:
`originals/plan/05-modern-wave1-brief.md`.

## Running order

Chapters are built in `index.tsx` and filtered by the `?g=` guest's events
(`?g=sharma-family` sees 13 chapters, `?g=rohan-mumbai` sees 9).

| #   | chapter        | media                          | advance                           | swipe up / sheet         |
| --- | -------------- | ------------------------------ | --------------------------------- | ------------------------ |
| 0   | Cover / gate   | sangeet twirl (own lead photo) | waits for **Open Invitation**     | —                        |
| 1   | The Couple     | rooftop blue hour              | auto 6.5 s                        | —                        |
| 2   | Families       | candlelight loop               | holds (elders read)               | —                        |
| 3   | Our Story      | 3 beats, 3 photos              | auto 5.5 s per beat               | —                        |
| 4…  | One per event  | graded still or loop (sangeet) | holds                             | event details            |
| n-4 | Countdown      | dusk-water loop                | auto 7 s; day-of and after states | —                        |
| n-3 | Venue & Travel | Lake Pichola                   | holds                             | travel, stays and FAQ    |
| n-2 | Gallery        | 8 frames with a sub-bar        | auto 4.5 s per frame              | 2-column grid + lightbox |
| n-1 | RSVP finale    | laughing close-up, still       | holds                             | household RSVP           |

Every event chapter has a 3-pill bar: **Map** (deep link), **Calendar** (`.ics`) and **Details ↑**.

## The engine (`StoryEngine.tsx`)

- **Tap:** right 68 % goes forward, left 32 % goes back (or restarts a loop that is more than 28 % in).
  A tap is shorter than 220 ms and moves less than 10 px. Taps on buttons, links and sheets never
  change the slide.
- **Hold** for more than 180 ms to pause the timer and the video. After 350 ms the chrome dims to 22 %.
  Releasing resumes.
- **Swipe** sideways with live drag feedback (rubber-banded at the ends). Swipe up opens the
  chapter's sheet.
- **Keyboard:** ← and → move between chapters, Space pauses, Esc closes a sheet.
  **Desktop (≥ 768 px):** a 9:16 stage over a pre-blurred 48 px ambient backdrop with flanking
  chevrons. A chapter rail appears from 1120 px.
- **Progress:** the bars are `scaleX` written from rAF, with no React renders per frame. Reading
  chapters fill and then hold with a soft pulse. Reduced motion turns off auto-advance and Ken Burns.
- **Mounting and media:** only the current chapter and its neighbours are mounted. Before Open, only
  the cover is mounted. `<video>` mounts only for the current and next chapter (decoder budget on
  budget Android) and falls back to the poster on Data-Saver, 2G, reduced motion or a stall.
- **Leaving the cover** by arrow, chevron or swipe counts as opening the invitation, so the
  timeline runs.

## Languages

en / hi (the demo couple's `languages.available`). Display type is Instrument Serif in English and
Noto Serif Devanagari in Hindi. Body type is Plus Jakarta Sans in English and Mukta in Hindi. An
`mr` stack (both fonts are Marathi-verified) is already declared, so offering Marathi only needs the
couple config plus `mr` copy. Devanagari is never letter-spaced and uses taller line-heights. The
invocation is set with ॥ dandas.

## Assets and the manifest

- `pipeline/sources.json` → `bun src/originals/stories/pipeline/photos.ts`: sharp grade, AVIF and
  WebP at 540/960/1264(1440), plus a 48 px ambient for each photo, written to `assets.manifest.json`.
- `bun src/originals/stories/pipeline/videos.ts` fetches the Mixkit clips and encodes 540×960 24 fps
  muted H.264 with faststart (≤ 1.5 MB; actual sizes 141, 227 and 890 KB), plus AVIF/WebP posters and
  ambients. It also rewrites `public/o/stories/CREDITS.md`.
- Code reads assets only through the manifest (`photoAsset`/`videoAsset` throw on a missing key).
  To swap in a real couple's photos, edit `src` in `sources.json` and re-run. Keys never change.
- The photos are our own generated demo couple (`agy-work-oc`) plus Pexels fills. The cover uses
  `06-sangeet-dancing`; it is not the Tana Bana / Vachan hero, and Monogram leads with `04`.
- `public/o/stories/CREDITS.md` is marked **COPYRIGHTED — replace before selling**. The visible
  credit sits in the finale colophon and the one-page footer.

## Screenshots

`uv run --with playwright --with pillow python src/originals/stories/pipeline/shots.py --widths 390,1440`
→ `originals/plan/shots/stories/`. The run captures every chapter (`<w>-NN-<chapter>.jpg`), the four
sheets (`<w>-sheet-*.jpg`) and the elder page. There are also `768-*` captures and Hindi captures
at 390 (`hi-390-*`).

## Performance (Lighthouse mobile)

Lighthouse 13.6, mobile preset, `bun run build` + `bunx vite preview --port 5108`, `/o/stories`,
2026-11-27, two runs:

| metric                   | run 1  | run 2  | budget     |
| ------------------------ | ------ | ------ | ---------- |
| Performance score        | 80     | 86     | —          |
| FCP / LCP                | 0.79 s | 1.08 s | ≤ 2.5 s ✓  |
| TBT                      | 764 ms | 540 ms | —          |
| CLS                      | 0.008  | 0.008  | ≤ 0.02 ✓   |
| Transfer (first load)    | 320 KB | 320 KB | ≤ 2.5 MB ✓ |
| JS transferred (gz, all) | 123 KB | 123 KB | ≤ 80 KB ✗  |

Route JS (gz): the `stories` chunk is **21.5 KB**, plus 8.5 KB of CSS (the manifest's inline
ambients are included). The rest is shared: `vendor-react` 69 KB, then core and the app entry.

About TBT: the long tasks are the document's first style and layout plus the React boot. The
machine was shared with other agents' builds and browsers during these runs. On the same machine
and in the same session, `/o/opening-credits` measured TBT **643 ms**, against 0 ms in its own
README. Treat these TBT numbers as an upper bound and re-measure on an idle machine. LCP lands at
first paint.

`?g=sharma-family` defaults to Hindi and adds about 430 KB of Devanagari fonts (Mukta 400/500/600
and Noto Serif Devanagari), at score 79 and LCP 0.8 s.

**Pending in core (coordinator):** a `stories` entry in `core/first-paint.json` (background
`#0e0d0c`, cover AVIF `imagesrcset` preload).
