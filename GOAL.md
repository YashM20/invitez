# Project goal (from the user, 2026-11-24)

Recreate the **wedding-invite templates** of https://www.missingpieceinvites.com/ as a **small Vite app, templates only**: no marketing site, editor, payments or backend. They must look **exactly the same as the originals, with the full animations**. This is for personal use only.

## Steps

1. **Reverse-engineer and extract everything needed from their site.** Mostly done; the remaining work is listed in [`research/missingpieceinvites/EXTRACTION_TODO.md`](research/missingpieceinvites/EXTRACTION_TODO.md). **This step must be finished before step 2 starts.**
2. **Recreate the templates exactly as they are.** Not started. The full plan gets written only after step 1 is complete (the sketch below is preliminary).
3. **The user will share next plans after step 2.**

> Scope note: `research/missingpieceinvites/REBUILD_PLAN.md` was written before this goal was clarified. It proposes Next.js, an admin editor, RSVP and payments, which are **out of scope**. Use it only for its component/animation mapping notes. This file sets the scope.

---

## Step 1: extraction status (what's captured so far; remaining gaps are in EXTRACTION_TODO.md)

Everything lives in `research/missingpieceinvites/` (start at its `README.md`).

| what                                                                                                | where                                                                      | status                                                                                                                     |
| --------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| **Original Framer React source** of every page and component (from public source maps)              | `research/missingpieceinvites/framer-source/` (`README.md`, `routes.json`) | ✅ all 14 template pages + all shared components + code components (SmoothScroll, SlideShow, Countdown, Audio, Particles…) |
| All media (illustrations, photos, textures, music, video, fonts) at original resolution             | `templates/<slug>/assets/` + `assets-manifest.json` (URL → local file)     | ✅ 14/14, 0 missing                                                                                                        |
| Reference screenshots (mobile 390 @2x, desktop 1440), intro frames/videos                           | `templates/<slug>/screenshots/`                                            | ✅ 14/14                                                                                                                   |
| Raw + rendered HTML (SSR markup, CSS, appear-animation data)                                        | `templates/<slug>/raw/`                                                    | ✅ 14/14                                                                                                                   |
| Layer trees with measured layout, animation values, editable-content JSON, per-template build guide | `templates/<slug>/rebuild/`                                                | ✅ 14/14                                                                                                                   |
| Shared content schema                                                                               | `templates/_schema.md`                                                     | ✅                                                                                                                         |
| Template comparisons, families, shared component inventory                                          | `templates/_groupA_summary.md`, `_groupB_summary.md`                       | ✅                                                                                                                         |
| Site-wide fonts/colours                                                                             | `site/_tech/design-tokens.json`, `design-system.md`                        | ✅                                                                                                                         |

**The 14 templates:** ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, savethedate-city2, thalassa, whimsical.

## Step 2: approach (documented, not started)

**Recommended: port the recovered Framer source into Vite instead of hand-rewriting it.** The generated source already contains the exact layer tree, CSS, breakpoints and motion config. A hand rewrite can only approximate it.

- **Stack:** Vite + TypeScript (JS for ported files) + the **same versions the site ships**: React 18.3.1, framer-motion 14.x (≤14.14.0), Lenis 1.1.9 (see `research/missingpieceinvites/framer-source/runtime/VERSIONS.md`).
- **`framer` shim:** alias `framer` → `src/framer-shim/` and implement only the runtime APIs the template pages use (≈40 of the 57; list in `framer-source/README.md`). The hard ones are `withOptimizedAppearEffect`/`withFX` (appear + scroll transforms), `useHydratedBreakpointVariants` + `PropertyOverrides` (breakpoints), `Image` (responsive images), `RichText`, `ComponentViewportProvider`/`Container`, `addFonts`. The rest are trivial or no-ops (`addPropertyControls`, `useIsOnFramerCanvas`, `useMetadata`, …).
- **Per template:** copy its page source + the canvas components it imports + code components → `src/templates/<slug>/`, and resolve `#framer/local/...` and `https://framerusercontent.com/modules/...` imports to local files.
- **Assets:** rewrite every `framerusercontent.com/images|assets/...` URL to the local file via `assets-manifest.json`. Self-host fonts from `assets/fonts/`.
- **Drop the demo-only parts:** the "Missingpiece®" watermark, the Buy-now pill and GeoPricing/Location_Currency.
- **Routing:** `/` = simple list of the 14 templates, `/<slug>` = the template.
- **Verify exactness:** use Playwright to screenshot each recreated template at 390 and 1440 and diff it against `templates/<slug>/screenshots/`. Compare intro frames at 0/1.5/4 s.
- **Order:** City first (it is the reference template and the most complete docs), then the City family (city-2, city-3, savethedate-city2), then the rest.

Rejected alternatives:

- Bundling their compiled `framer.*.mjs` runtime directly is exact but opaque, brittle and proprietary.
- A hand rewrite from the specs is cleaner code but won't be pixel-exact.

## Constraints

- **Personal use only.** Their illustrations, photos, icons, copy and music are copyrighted (Blue Beryl Enterprise). The fonts are Google Fonts (OFL) and free to reuse.
- **Machine limits:** run 1–2 subagents at a time (max 3), and subagents must not start their own subagents.
