# 04 — Tana Bana and Vachan: build brief

**User decision (2026-11-27):** build **Tana Bana** (The Weave) and **Vachan** (The Spoken Promise),
picked from the shortlist in [`03-new-concepts.md`](03-new-concepts.md).

**Specs:**

- **Tana Bana:** "Concept 2 · Tana Bana" in
  [`../research/new-concepts/concepts-a.md`](../research/new-concepts/concepts-a.md).
- **Vachan:** "Concept · Vachan" in [`../research/new-concepts/concepts-b.md`](../research/new-concepts/concepts-b.md).

Everything in [`01-build-brief.md`](01-build-brief.md) applies: ownership, core usage, never importing
from the recreations, the quality bar, performance, commits, one browser, and no subagents. The reference
for a finished template is `src/originals/opening-credits/`, which the user loved. Match its level of
polish and its structure (asset manifest, placeholder pipeline, README with perf numbers).

## The user's taste (binding)

- Sincere, dignified, premium. The test is whether a couple would choose it for the most important day of
  their lives and whether their parents would proudly forward it on WhatsApp.
- No gimmicks and no cute metaphors.
- Built from photos, typography, light, motion and CSS material feel (silk, zari, thread, brocade sheen).
  No heavy custom illustration.

## Ownership

| path                                                                                               | owner                                             |
| -------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `originals/research/tana-bana-vachan/**`                                                           | research and critique agent                       |
| `src/originals/tana-bana/**`, `public/o/tana-bana/**`                                              | tana-bana builder                                 |
| `src/originals/vachan/**`, `public/o/vachan/**`                                                    | vachan builder                                    |
| `src/originals/core/**`, `src/router.tsx`, `vite.config.ts`, `src/originals/core/first-paint.json` | coordinator / core only (ask via the coordinator) |

Routes `/o/tana-bana` and `/o/vachan` load `src/originals/<slug>/index.tsx` automatically through core's
`import.meta.glob`.

## Resources and credits

- Free sources first: Google Fonts (OFL), Pexels/Unsplash photos, Freesound and Pixabay audio, Poly Haven
  and ambientCG textures.
- **Copyrighted material is allowed for now, with credits.** List every asset in
  `public/o/<slug>/CREDITS.md` with title, author, source URL and licence. Mark non-free items
  `COPYRIGHTED — replace before selling`, and credit them visibly in the template.
- **Vachan's voice clips** (demo vows and blessings): use a clearly labelled demo voice. Use TTS or
  CC-licensed speech, credited, never a real person's voice without a licence. Show captions or a
  transcript for every clip (accessibility; elders on mute). Audio starts only after a tap.
- **Silk, zari and brocade textures:** CC0 texture photos (Poly Haven, ambientCG, Pexels) plus CSS/SVG
  sheen. Our own agy image generation can be requested through the coordinator if a texture is missing.
