# 00 — Recreation plan (binding)

Goal and scope: [`GOAL.md`](../../GOAL.md). Rules: [`AGENTS.md`](../../AGENTS.md). Look and feel: [`DESIGN.md`](../../DESIGN.md).
Inputs are all under `research/missingpieceinvites/`. Start with `README.md`, `framer-source/README.md`, `framer-source/runtime/API.md`, `framer-source/runtime/VERSIONS.md` and `framer-source/SHARED_COMPONENTS.md`. Per template, use `templates/<slug>/rebuild/{source-graph,asset-map,css,inline}`, `screenshots/reference/` and `assets/`.

## Stack

| concern                     | choice                                                                                                                                                                                                     |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Runtime and package manager | **Bun** (`bun install`, `bun run`, bun scripts for the asset pipeline)                                                                                                                                     |
| Build                       | **Vite** (latest; use Rolldown-powered Vite if stable) + `@vitejs/plugin-react` + TypeScript                                                                                                               |
| UI                          | React. Try the latest React 19 with the ported Framer code first. The site ships React 18.3.1, so pin 18.3.1 if the visual diff shows any behaviour difference.                                            |
| Animation                   | **motion.dev** (`motion`, `motion/react`). Alias `framer-motion` → `motion/react` for ported code. The site bundles framer-motion 14.x: match the major version if the diffs show drift.                   |
| Smooth scroll               | `lenis` 1.1.9 (the exact version the site uses)                                                                                                                                                            |
| GPU effects                 | **TypeGPU** (WebGPU) for particle and glow effects (falling petals, lantern drift), with an automatic fallback to the original Canvas2D code when WebGPU isn't available. Only behind a frame-match check. |
| Shell styling               | **Tailwind CSS v4** (`@tailwindcss/vite`), for the gallery and shell only. Template CSS stays Framer's own.                                                                                                |
| Shell components            | **ui-sdk.dev**, where its primitives fit (read its docs first; document what is used and why)                                                                                                              |
| State                       | **zustand** (shell state only: mute, reduced motion, last viewed)                                                                                                                                          |
| Lint and format             | **oxlint** + **oxfmt** (`bun run check` = oxlint + `oxfmt --check` + `tsc --noEmit`)                                                                                                                       |
| Routing                     | A minimal router (TanStack Router or a tiny custom one) with **per-template lazy chunks**                                                                                                                  |
| Verification                | Playwright (from the existing research venv or `bunx playwright`) + pixelmatch/odiff visual diffs against the reference captures                                                                           |

## Architecture

```
app/
  index.html, vite.config.ts, tsconfig.json, .oxlintrc.json, package.json (bun)
  src/
    main.tsx, router.tsx, styles/shell.css (Tailwind v4 tokens)
    shell/                 gallery, template frame, music/mute control, zustand store
    framer-shim/           our implementation of the `framer` runtime APIs the templates use (API.md);
                           Vite alias `framer` → here. Real implementations: withCSS, addFonts/getFonts,
                           useHydratedBreakpointVariants + PropertyOverrides, withOptimizedAppearEffect,
                           withFX, Image, RichText, ComponentViewportProvider/Container,
                           useVariantState/useActiveVariantCallback, Link/ResolveLinks, SVG, cx,
                           useLocaleInfo, GeneratedComponentContext. No-ops: addPropertyControls,
                           ControlType, useIsOnFramerCanvas, useMetadata, useCustomCursors, and similar.
    framer-modules/        ported shared modules (79 shared, port once): canvas components, code
                           components (SlideShow, Countdown, Audio, SmoothScroll_Prod, Particles …),
                           shared CSS. Import specifiers rewritten to local paths.
    templates/<slug>/      the page component (ported page source), with demo-only nodes removed
    base.css               framer-source/runtime/base.css
  public/t/<slug>/         optimised assets (generated, git-ignored)
  scripts/
    assets.ts              bun: copy and optimise from research (asset-map.json → AVIF/WebP at the
                           originally used srcSet widths, fonts as-is, audio as-is), and write an
                           asset manifest that maps original URLs → local URLs
    port.ts                bun: copy each template's source-graph files into src/, rewrite imports
                           (`#framer/local/...`, `https://framerusercontent.com/modules/...`, the
                           `framer` and `framer-motion` specifiers) and asset URLs; flag demo-only nodes
    verify.ts              Playwright: screenshot `/t/<slug>` exactly as the reference captures were
                           taken (same viewports, scroll offsets, intro timings, fake clock), then diff
                           and write a report
```

**Rule:** the porting is **scripted and repeatable**. Hand edits to ported files are kept small and marked with `// PORT:` comments, so a re-port doesn't lose them.

## Performance targets (each template, mid-range Android profile)

- **JS:** ≤ 120 KB gz on the initial route (shim + motion + React), and the template chunk lazy-loaded.
- **Images:** hero images preloaded with `fetchpriority=high`, everything else lazy, AVIF first with a WebP fallback, and exact rendered dimensions, so CLS = 0.
- **Fonts:** self-hosted, preload only the hero font, keep the original unicode-range subsets.
- **Audio:** `preload="none"`, starting only after a user gesture.
- **Animation:** only composited properties (transform, opacity) at 60 fps. Heavy effects pause off-screen (IntersectionObserver) and when the tab is hidden.
- `content-visibility:auto` on below-the-fold sections only if the diffs still pass.

## Strategy: breadth first (user decision, 2026-11-24)

Get **all 14 templates ported, routed and rendering** (smoke test: renders, no errors, page height within ~10% of the reference, music, slideshow and countdown present) **before** any pixel-exact quality pass. Prefer quick work over resource-intensive work (full verify runs, deferred E2/E3 captures). Pixel-diff iteration happens afterwards, ordered by the biggest visible gaps.

## Phases (each ends with its own checks green)

| #   | phase                                                                                                                                                                                                          | done when                                                                                                                                             |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0   | **Scaffold:** `git init` (ignore `research/**` binaries, `public/t/**`, `node_modules`); bun + Vite + React + TS + Tailwind v4 + zustand + motion + lenis; oxlint/oxfmt; `bun run check`; gallery stub         | `bun run dev` serves `/`, `bun run check` is green                                                                                                    |
| 1   | **Pipelines:** `scripts/assets.ts`, `scripts/port.ts`, `scripts/verify.ts` (verify works against any URL, including the live site as a sanity test)                                                            | City's assets are optimised and City's source is ported (it doesn't compile yet)                                                                      |
| 2   | **framer shim (core) + City:** implement the shim APIs City needs, plus shared modules SlideShow/Countdown/Audio/SmoothScroll, base.css and fonts                                                              | City matches its reference at 390/1024/1440 (≤0.5% pixel diff per settled frame), the intro timeline matches, and music, slideshow and countdown work |
| 3   | **City family:** city-2, city-3, savethedate-city2                                                                                                                                                             | diffs pass                                                                                                                                            |
| 4   | **Remaining templates:** ayodhya, mountain, beach, laavan, meenaya, meenaya-2, raabta, raabta-2, whimsical, thalassa. Can run in parallel: at most 2 workers, each claiming templates in `docs/plan/STATUS.md` | all 14 diffs pass                                                                                                                                     |
| 5   | **TypeGPU effects:** petals (ParticlesBackground) and any other canvas effect. WebGPU path with frame-match; Canvas2D fallback                                                                                 | identical look, lower CPU time measured                                                                                                               |
| 6   | **Shell polish + perf:** gallery with ui-sdk.dev + motion, the gallery → template transition, a Lighthouse/bundle audit against the targets                                                                    | targets met                                                                                                                                           |

The deferred research captures (E2 scroll frames, E3 videos for mountain, raabta, raabta-2, savethedate-city2, thalassa and whimsical) are needed before phase 4 verifies those templates. Run `research/missingpieceinvites/_scripts/worker3/capture_reference.py --slugs …` (without `--quick`) when the machine is idle.

## Status

Kept in [`STATUS.md`](STATUS.md): the current phase, template claims, and the diff results per template.
