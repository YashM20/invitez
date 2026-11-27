# 01 — Build brief (binding for every build agent)

The user approved building on 2026-11-27, with **placeholder images from public sources for now**. Real
art comes later from agy/Gemini (see `00-plan.md` section 5). Read `00-plan.md`, `../README.md` and the
research summaries your part needs before you start.

## Layout and ownership (three agents in one shared checkout)

| path                                                                                        | owner                     |
| ------------------------------------------------------------------------------------------- | ------------------------- |
| `src/originals/core/**`, `src/router.tsx` (the `/o/` route only), the gallery link to `/o/` | **core** agent            |
| `src/originals/rann/**`, `public/o/rann/**`                                                 | **rann** agent            |
| `src/originals/opening-credits/**`, `public/o/opening-credits/**`                           | **opening-credits** agent |
| `originals/plan/STATUS.md`                                                                  | coordinator only          |

- **Routes:**
  - `/o/rann` and `/o/opening-credits`, each a lazy chunk;
  - `?g=<token>` for family links;
  - `?lang=hi|en`.

  The `/o/` routes render **without** the `TemplateFrame` and `TemplateChrome` of the recreations.

- **Never import from** `src/templates/`, `src/framer-shim/`, `src/framer-modules/`, `src/effects/`,
  `research/` or `public/t/`. Templates import only from `src/originals/core` and their own folder.
- **Core publishes its API early.** Its first commit, as soon as possible, is the types, the
  demo-content loader and stubbed section components behind a stable `src/originals/core/index.ts`.
  Template agents start with their scenes and visuals, then wire in core sections once that commit
  lands. Request any API change from the core agent through the coordinator (say it in an interim
  reply); don't edit core yourself.

## Placeholder images (for now)

- Use **public, free-to-use images** as stand-ins: Unsplash or Pexels (their licences allow free use), or
  Wikimedia Commons (CC0 / CC-BY, credit noted). Pick images that suit the concept, e.g. photos of the
  Rann of Kutch salt desert, Kutchi mirror-work textiles and torans, bhunga huts and garba for Rann; and
  candid South Asian couple and wedding photos, film-like, for Opening Credits.
- Our own shoot-out images in `originals/research/assets/shootout/agy-plus/` may also be used.
- Download them into `public/o/<template>/placeholder/` and resize/compress them with `sharp` (AVIF +
  WebP, ≤ 250 KB each, long edge ≤ 2000). List every file in
  `public/o/<template>/placeholder/PLACEHOLDERS.md` with source URL, author, licence, and "to be replaced
  by generated art".
- Code must not care whether an image is a placeholder: images come from a per-template asset manifest,
  so swapping in the real art later means changing files, not code.

## Engineering rules

- **Quality bar:** `00-plan.md` section 2, from `../research/design/teardown.md`:
  - a 4–7 s intro, at least 5 depth bands, at least 6 idle loops, an entrance for every section;
  - a countdown with before, day-of and after states;
  - per-event RSVP;
  - no letter-spacing or per-letter animation on Devanagari.
- **Performance:**
  - compositor-only animation (transform, opacity, clip-path where safe);
  - CSS scroll-driven animations first, with one shared scroll/IntersectionObserver hub as fallback;
  - loops pause off-screen;
  - `prefers-reduced-motion` respected;
  - lazy images below the fold; only the hero is preloaded;
  - fonts are Google Fonts (OFL) self-hosted with `font-display: swap`.

  Budgets per route are in `00-plan.md`; measure with Lighthouse (mobile) when your part is done.

- **Content:** everything comes from the per-couple config. The demo couple, Kavya & Siddharth, is in
  `../research/content/demo-content.json`. Follow `../research/content/sensitivity-checklist.md`
  (symbols opt-in, `partnerA`/`partnerB`, no caste fields).
- **Checks:** `bun run check` passes (oxlint + oxfmt + tsc). The existing recreations must keep working:
  run `bun run scripts/smoke.ts city --width 390` once after any change to `src/router.tsx` or shared
  config.
- **Dev server:** use your own port, e.g. `bunx vite --port 51xx --strictPort` (core 5101, rann 5102,
  opening-credits 5103), in the background, and stop it when you're done. Don't touch the shared 5199
  server.
- **Browser:** one headless browser at a time per agent. Screenshots at 390 and 1440 go in
  `originals/plan/shots/<template>/` (JPEG ≤ 200 KB) for review.
- **Commits:** commit at every checkpoint. Use `git add <specific paths>` only (never `git add -A`,
  stash, reset or checkout), write the message to a file, and pass it with `git commit -F`. Claude agents
  end the message with their Co-Authored-By line.
- **No subagents.**
