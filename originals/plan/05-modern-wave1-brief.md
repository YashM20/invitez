# 05 — Modern wave 1: Stories, Monogram, Weekend (build brief)

**User decision (2026-11-27):** build the locked modern queue in two waves of Neon agents.

- **Wave 1 (this brief):** **Stories**, **Monogram**, **Weekend**.
- **Wave 2:** Issue and Atelier.

**Specs:** `originals/research/new-concepts/modern.md`:

| template | section               | note                                                                                                                                                                                 |
| -------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Stories  | "1. Stories"          | full write-up                                                                                                                                                                        |
| Monogram | "2. Monogram"         | full write-up                                                                                                                                                                        |
| Weekend  | "Concept A · Weekend" | short. The builder first expands it into a full spec (narrative, look, motion) at the top of its README, following the structure of the Stories and Monogram write-ups, then builds. |

Everything in [`01-build-brief.md`](01-build-brief.md) applies: ownership, core usage, never importing
from the recreations, the quality bar, performance, commits, one browser, and no subagents. The reference
for a finished template is `src/originals/opening-credits/`, which the user loved. Match its polish and
its structure (asset manifest, placeholder pipeline, README with Lighthouse numbers). Also see the two
newest finished templates, `src/originals/tana-bana/` and `src/originals/vachan/`.

## The user's taste (binding)

- **Modern and contemporary**, not heritage or generic. Heritage concepts were rejected as "too old".
- **Sincere and premium.** The test is whether a couple would choose it for the most important day of
  their lives and whether their parents would proudly forward it.
- **No gimmicks.** An airport board and a night sky were rejected.
- **Built from** photos, video, typography, motion and layout. No heavy illustration.

## Ownership and slugs

| path                                                        | owner                                                                     |
| ----------------------------------------------------------- | ------------------------------------------------------------------------- |
| `src/originals/stories/**`, `public/o/stories/**`           | stories builder                                                           |
| `src/originals/monogram/**`, `public/o/monogram/**`         | monogram builder                                                          |
| `src/originals/weekend/**`, `public/o/weekend/**`           | weekend builder                                                           |
| `originals/research/modern-wave1/**`                        | critique agent                                                            |
| `src/originals/core/**`, `src/router.tsx`, `vite.config.ts` | coordinator only (ask via an interim reply, e.g. for a first-paint entry) |

Routes `/o/<slug>` load automatically through core's `import.meta.glob`.

## Photos, video and credits

- **Use our own generated demo couple first.** There are 6 consistent film-look photos in
  `originals/research/assets/shootout/agy-work-oc/` (web copies) and its `raw/` (full size). Run them
  through your template's sharp pipeline.
- Fill gaps with Pexels or Unsplash photos and free stock video (Pexels Videos, Mixkit, Coverr), short
  loops compressed with ffmpeg (H.264 + VP9/AV1 where it helps, ≤ 1.5 MB per loop, poster frames,
  muted, lazy).
- **Copyrighted material is allowed for now, with credits:** `public/o/<slug>/CREDITS.md` plus a visible
  credit, marked `COPYRIGHTED — replace before selling`.
- Don't reuse the hero photo that Tana Bana and Vachan already share. Give each template its own lead
  image.
