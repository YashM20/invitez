# Step 1: Extraction and reverse-engineering, what remains

Goal reminder ([GOAL.md](../../GOAL.md)): a Vite app with **only the 14 templates**, **pixel-exact with full animation**.
Step 1 must leave nothing on the original site that step 2 would need to go back for. Step 2 (recreation) starts only after every item here is ✅.

Audit run 2026-11-24 (read-only checks on the existing capture).

---

## A. Already done (verified)
| item | evidence |
|---|---|
| Original Framer React source for all routes (111 chunks, 379 source files) | `framer-source/` + `routes.json` (route → page source) |
| All media referenced by each template **page source** downloaded | audit: page-source media URLs vs `assets-manifest.json`: **0 missing in all 14** |
| Music for every template (save-the-date has none by design) | 13 × audio in manifests |
| SSR HTML (all breakpoints in markup), rendered HTML, `__framer__appearAnimationsContent` present | `templates/<slug>/raw/` (14/14) |
| Screenshots mobile 390 @2x and desktop 1440, intro frames + intro videos | `templates/<slug>/screenshots/` |
| Layer trees, animation values, editable-content JSON, build guides | `templates/<slug>/rebuild/` |

---

## B. Gaps found: missing files
| # | task | detail | done when |
|---|---|---|---|
| B1 | **Download 22 media files referenced only in component sources** | Mostly from shared components bundled into each page chunk: 3 × `.mp4`, PNGs and woff2 under `framerusercontent.com/assets/`. Some may be in variants that never rendered during the crawl (hover, desktop-only or state variants), so get them all. | every `framerusercontent.com/(images\|assets)/…` URL in `framer-source/src/**` exists locally |
| B2 | **Download 30 font files referenced in sources but not captured** | `fonts.gstatic.com` files (Cormorant / Aboreto / … weights and styles that `addFonts` declares but the page didn't load during the crawl) plus Framer-hosted woff2. Script subsets (Devanagari, Gurmukhi, Tamil, Arabic) must be included. | every font URL in sources is local; `fonts/font-map.json` maps family + weight + style + unicode-range → file |
| B3 | **Full-resolution check** | Confirm every image is the original (query stripped) and also record the `scale-down-to` variants the source uses in `srcSet`. The recreation will regenerate the same widths. | `asset-map.json` per template (see D2) |

## C. Framer runtime reverse-engineering (biggest remaining item)
The page sources import **57 APIs from `framer`**. That runtime is proprietary: **npm `framer@3.0.4` only has type definitions** (it depends on `framer-motion@12.34.3`). The implementation exists only as the minified served chunk `framer-source/framer.CkRZfaDr.mjs` (431 KB, no source map). We need its behaviour documented well enough to write a faithful shim.

| # | task | output |
|---|---|---|
| C1 | Download `framer@3.0.4` type definitions (API signatures, prop shapes) | `framer-source/runtime/types/` |
| C2 | Beautify `framer.CkRZfaDr.mjs`, `motion.*.mjs`, `react.*.mjs`; build an export → internal-name map from the minified export table | `framer-source/runtime/pretty/`, `export-map.json` |
| C3 | **Document each API the templates use** (≈40): signature, behaviour, DOM/CSS it emits, edge cases. Priority order: `withOptimizedAppearEffect` (+ the inline appear-handoff script), `withFX` (scroll transforms / parallax / scroll-speed / presence / loop effects), `useHydratedBreakpointVariants` + `PropertyOverrides` + `__framer__breakpoints`, `withCSS` (injection order, dedupe), `Image` (srcSet/sizes, `getLoadingLazyAtYPosition`), `RichText`, `ComponentViewportProvider`/`useComponentViewport`, `Container`/`SmartComponentScopedContainer`, `useVariantState`/`useActiveVariantCallback` (variant transitions, hover/tap), `Link`/`ResolveLinks`, `SVG`, `addFonts`/`getFonts`/`fontStore`/`getFontsFromSharedStyle`, `cx`, `useLocaleInfo`, `GeneratedComponentContext`, `forwardLoader`, `withCodeBoundaryForOverrides`, `useRouteElementId`, `useOverlayState`, `runTasksWithYield`. Out of scope: CMS/query and form APIs (marketing only). | `framer-source/runtime/API.md` |
| C4 | **Extract runtime-injected CSS** from SSR HTML, per template: the 4 unnamed `<style>` blocks, `data-framer-html-style`, `data-framer-breakpoint-css`, `data-framer-font-css`, `data-framer-css-ssr-minified`. Split them into framer base/reset CSS (shared), font-face CSS and component CSS. | `templates/<slug>/rebuild/css/*.css` + `framer-source/runtime/base.css` |
| C5 | **Extract inline scripts/data** per template: `__framer__appearAnimationsContent` (JSON), `__framer__breakpoints`, the inline appear-animator script, and any other inline `<script>` | `templates/<slug>/rebuild/inline/` |
| C6 | **Pin exact library versions**: framer-motion (types say 12.34.3; confirm from the motion chunk), React 19.x, Lenis version inside `SmoothScroll_Prod` | `framer-source/runtime/VERSIONS.md` |

## D. Per-template source closure (what exactly to port)
| # | task | output |
|---|---|---|
| D1 | For each template, walk the import graph: page source → canvas components (`#framer/local/canvasComponent/*`) → code components (SlideShow, Countdown, Audio, SmoothScroll, Particles…) → shared CSS (`#framer/local/css/*`) → utils, and resolve every import to a file in `framer-source/src/`. Mark the **demo-only** nodes to strip: Watermark, Buy pill, GeoPricing/Location_Currency, and the `missingpiece` links. | `templates/<slug>/rebuild/source-graph.json` + `.md` |
| D2 | Asset map: every media URL in the template's source closure → local file (+ `srcSet` widths used) | `templates/<slug>/rebuild/asset-map.json` |
| D3 | Shared vs unique: which components and modules are common across templates (one port serves many) | `framer-source/SHARED_COMPONENTS.md` |
| D4 | Dedupe: the 14 identical copies of the 111 chunks in `templates/*/assets/other/js/` (~28 MB each) → keep `framer-source/` only and update references in the template docs | ~360 MB freed |

## E. Ground-truth captures (needed to *verify* exactness in step 2)
| # | task | detail |
|---|---|---|
| E1 | **Missing breakpoints** | Every template splits at 810 px. Laavan, Thalassa, Meenaya, Meenaya-2 and Save-the-date also have rules at 1199 / 809 / 709 / 499. Capture **tablet (e.g. 1024)** and each extra sub-breakpoint width (e.g. 480, 700) for those templates. |
| E2 | **Fixed-offset scroll frames** | For each template at 390 / 1024 / 1440: scroll to every N px (e.g. 250), wait until settled, take a screenshot. This is the diff oracle for sticky layers, parallax and scroll transforms. Also sample transforms with no settling wait, to capture mid-scroll values. |
| E3 | **Scroll-through videos** | A steady-speed full scroll recording (mobile + desktop) per template, as motion reference. |
| E4 | **Intro timeline** | Frames every 100 ms for the first ~6 s after load (appear springs are 5.2–5.6 s long). Today only 0 / 1.5 / 4 s exist. |
| E5 | **Interaction states** | Music toggle (playing/paused icon and behaviour), each slideshow slide + arrow/autoplay timing, desktop hover states on CTAs/cards, link targets. **Countdown running**: all demo dates have passed (shows 00:00:00:00), so capture with Playwright's clock set before the target date. |
| E6 | **Computed-style oracle** | Per element (keyed by `data-framer-name`) bounding box + key computed styles at settled state for 390 / 1024 / 1440. The existing layer trees cover mobile and desktop for the main nodes; extend to tablet and all nodes. |

## F. Housekeeping
| # | task |
|---|---|
| F1 | Record the build fingerprint (`script_main.dJOktoGP.mjs`, `framer.CkRZfaDr.mjs` hashes, capture date) and add a small re-check script that tells us if the live site has changed since. |
| F2 | Scope: product-card pages, marketing pages and business research are **out of scope** for the recreation. They are already captured; leave them and do no more work on them. |

---

## Definition of done for step 1
- [ ] B1–B3: every media and font URL in the template source closures is local, with `font-map.json` and `asset-map.json`
- [ ] C1–C6: `runtime/API.md` covers every API the templates use; base CSS and inline scripts extracted; versions pinned
- [ ] D1–D4: `source-graph.json` per template, shared-component list, duplicates removed
- [ ] E1–E6: tablet/sub-breakpoint shots, scroll-offset frames, scroll videos, 100 ms intro timeline, interaction states (incl. live countdown), computed-style oracle
- [ ] F1: build fingerprint recorded

## Suggested execution (respecting the machine limit: at most 2 parallel workers, no nested agents)
1. **B + D + F**: scripted downloads and static analysis, light. I can do these inline.
2. **C**: runtime reverse-engineering, a reading-heavy task. One agent, or inline.
3. **E**: browser captures, heavy (Chromium). Run one template at a time, sequentially, in a single worker.

When all items are ✅, write the full step-2 recreation plan (Vite app structure, `framer` shim design, porting order, verification loop) based on what C and D find.

---
## Progress (2026-11-24, 21:30)
- **B, C, D, F: ✅ done** (see `_status/worker1-BDF.md`, `_status/worker2-C.md`).
- **E, all captures (E1–E6): ✅ done for 8 templates:** city, ayodhya, beach, city-2, city-3, laavan, meenaya, meenaya-2.
- **E, quick pass (E1 breakpoints, E4 intro, E5 interactions incl. live countdown, E6 style oracle): ✅ done for 6 templates:** mountain, raabta, raabta-2, savethedate-city2, thalassa, whimsical.
- **Deferred for later (slow and resource-heavy), for those 6 templates only:**
  - **E2:** fixed-offset scroll frames. Mountain may have a few partial frames from an interrupted run.
  - **E3:** scroll-through videos.

  To finish them, run `_scripts/worker3/capture_reference.py --slugs mountain raabta raabta-2 savethedate-city2 thalassa whimsical` (without `--quick`). It resumes and does only what's missing, about 10–20 minutes per template.
- Per-template capture logs: `_status/worker3-E.log`. Each template's capture manifest is under `templates/<slug>/screenshots/reference/`.
