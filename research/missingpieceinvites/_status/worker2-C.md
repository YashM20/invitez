# Worker 2 Status Report — Section C (Framer Runtime Reverse-Engineering)

**Status:** Complete (C1–C6 all finished; `EXTRACTION_TODO.md` untouched; no `assets/` or `screenshots/` modified).

---

## 1. Deliverables Produced

| Task | Output Path(s) | Summary |
|---|---|---|
| **C1** | `research/missingpieceinvites/framer-source/runtime/types/` | Extracted `framer@3.0.4` via `npm pack`: `index.d.ts` (156 KB, 5,171 lines), `package.json`, `LICENSE.txt`, `README.md`. |
| **C2** | `research/missingpieceinvites/framer-source/runtime/pretty/` + `export-map.json` | Beautified `framer.CkRZfaDr.mjs` (21,200 lines), `motion.DWIk71gU.mjs` (7,327 lines), `react.BaQrxSvd.mjs` (6,690 lines), `script_main.dJOktoGP.mjs` (839 lines), plus `rolldown-runtime.Bi-D_2cA.mjs` & `toplevel-deps.D9ZY1xlT.mjs`. Mapped exports via VLQ source maps across all 105+ chunks: **57/92** Framer exports (100% of all public APIs imported by site chunks; remaining 35 are internal/boot exports used by `script_main` & `chunk.B3RYC8bk`), **18/50** motion exports, **13/41** react exports. |
| **C3** | `research/missingpieceinvites/framer-source/runtime/API.md` | Full runtime reverse-engineering documentation for **42 APIs** (all **37/37** APIs used by the 14 templates + 5 marketing-only APIs explicitly requested: `useActiveVariantCallback`, `SVG`, `ResolveLinks`, `useOverlayState`, `useRouter`), including signatures, internal line refs, exact math/DOM/CSS behavior, `framer-motion` interaction, inline appear-script analysis, and minimal Vite shim specs. |
| **C4** | `templates/<slug>/rebuild/css/*.css` (14/14 templates, 5–8 files each) + `framer-source/runtime/base.css` (65 KB) | Extracted & beautified every `<style>` block (`data-framer-font-css`, `data-framer-breakpoint-css`, `data-framer-css-ssr-minified`, `data-framer-html-style`, and unnamed badge-hiding `<style>` blocks). Verified that the first **54,614 bytes** of `data-framer-css-ssr-minified` are byte-identical across all 14 templates; saved once as annotated `framer-source/runtime/base.css` (plus `.ssr-variant { display: contents }`). |
| **C5** | `templates/<slug>/rebuild/inline/*` (14/14 templates, 11 files each) | Extracted every inline `<script>` from all 14 `raw/demo.html` files: pretty `.json` for `__framer__appearAnimationsContent`, `__framer__breakpoints`, and `schema-org-website`; beautified `.js` for `framer-appear-animator-engine.js`, `framer-appear-handoff-no-preference.js`, `framer-nested-links-prehydration.js`, `framer-preserve-url-params.js`, `framer-process-env-shim.js`, `framer-editorbar-preload.js`, `thirdparty-pixelflow.js`, and `thirdparty-gtag-init.js`. |
| **C6** | `research/missingpieceinvites/framer-source/runtime/VERSIONS.md` | Pinned exact runtime versions: **React `18.3.1`** (`react-dom` `18.3.1-next-f1338f8080-20240426` — **corrects earlier React 19 assumption**), **`framer-motion` `14.x` (`<= 14.14.0`, NOT `12.34.3`)**, **Lenis `1.1.9`**, **Framer site build `559aa4d`** (`Nov 17, 2026, 11:32 AM UTC`), **`@motionone/dom@10.12.0`**. |
| **Scripts** | `research/missingpieceinvites/_scripts/worker2/` | Reproducible extraction/analysis scripts (`beautify-and-map.mjs`, `scan-template-apis.mjs`, `extract-html-css-inline.mjs`, `generate-base-css.mjs`, `verify-apis-and-versions.mjs`, `check-versions.mjs`, `fingerprint-motion.mjs`, `compare-motion-14.mjs`, `extract-dts-signatures.mjs`) + JSON intermediates. |

---

## 2. Coverage Summary

- **Template closure audit:** Walking the compiled chunk import graph from all 14 `/demos/*` routes reached **45 non-runtime chunks** (0 missed imports).
- **Framer APIs imported by the 14 templates:** **37 unique APIs** (`withCSS`, `addFonts`, `cx`, `useComponentViewport`, `useLocaleInfo`, `ControlType`, `addPropertyControls`, `useVariantState`, `RichText`, `Image`, `getLoadingLazyAtYPosition`, `withFX`, `Link`, `withOptimizedAppearEffect`, `ComponentViewportProvider`, `getFonts`, `getFontsFromSharedStyle`, `fontStore`, `SmartComponentScopedContainer`, `forwardLoader`, `Container`, `GeneratedComponentContext`, `PropertyOverrides`, `useCustomCursors`, `useHydratedBreakpointVariants`, `useIsOnFramerCanvas`, `useMetadata`, `useRouteElementId`, `withCodeBoundaryForOverrides`, `RenderTarget`, `useIsStaticRenderer`, `runTasksWithYield`, `useIsInCurrentNavigationTarget`, `Color`, `MotionValue`, `motionValue`, `animate`).
- **Documented in `API.md`:** **37 / 37 (100%)** of template-used APIs + **5 / 5** additional requested non-template APIs (`useActiveVariantCallback`, `SVG`, `ResolveLinks`, `useOverlayState`, `useRouter`) = **42 APIs documented**.
- **Notable finding:** `SVG`, `ResolveLinks`, `useActiveVariantCallback`, `useOverlayState`, and `useRouter` have **0 imports** across all 14 templates (used only by marketing / product-card pages). They are still documented in `API.md` for completeness.

---

## 3. Key Surprises & Uncertainties

1. **React is `18.3.1`, not `19.x`:** `react.BaQrxSvd.mjs` explicitly declares `React.version = "18.3.1"` and `ReactDOM.version = "18.3.1-next-f1338f8080-20240426"`.
2. **`framer-motion` is `14.x`, not `12.34.3`:** `framer@3.0.4` on npm is stale (published Mar 2026) and lists `framer-motion@12.34.3`, whereas the site's `motion.DWIk71gU.mjs` (published Nov 17, 2026) contains `ViewTimeline`, `pathRotation`, and `layoutAnchor` — all absent in `12.34.3` and present in `14.14.0` (published Nov 13, 2026). *Uncertainty:* Exact patch number inside `14.x` (`<= 14.14.0`) cannot be proven from string literals since Rolldown strips version banners.
3. **`withFX` + `withOptimizedAppearEffect` stacking via `values: g`:** When a node (like the City/Beach/Laavan/Thalassa lanterns) has both `withOptimizedAppearEffect` (5.2s spring rise) and `withFX` (parallax scroll speed), Framer's `withFX` passes `values={g}` to `<motion.div>` so `framer-motion` animates `g.y` while `style.y` is `useTransform([..., parallaxY, g.y, ...], sum)`. *Uncertainty:* Must be smoke-tested in Vite with `framer-motion@14.14.0` in Step 2; fallback is driving `g` directly with `animate()` inside `withFX`'s `useEffect` (identical to Framer's own `__smartComponentFX` path `ru()`).
4. **Optional features not yet audited per-template:** Whether any of the 14 templates use `RichText`'s `effect` (per-character/word/line reveal) or `Image`'s `lightbox` prop; both are documented in `API.md` and straightforward to add if Step 2's source-closure audit spots them.
5. **Per-template `.hidden-<hash>` CSS:** Even in CSR-only Vite, page sources attach static classes like `hidden-faqwma hidden-4tov0q` to breakpoint-conditional nodes. Our Vite wrapper must emit each template's `@media (...) { .hidden-<hash> { display: none !important } }` (already extracted in `templates/<slug>/rebuild/css/02-framer-breakpoint-css.css`) alongside `base.css`.

---

## 4. Recommended `framer` Shim Design for Step 2 (`src/framer-shim/`)

Total estimated shim size: **~650–800 lines of clean TypeScript** split into 6 small modules, zero proprietary code.

### A. Real Implementations Needed (12 APIs — ~600 lines)
1. **`withFX` (~220 lines):** Full 5-subsystem engine (`parallax` via `useScroll` + one-shot `IntersectionObserver`, `styleTransform` via `scroll()` + `offsetTop` chain + optional spring `.attach()`, `styleAppear` via `IntersectionObserver` / scroll targets / scroll direction, `loop` with `mirror`/`loop` + `loopRepeatDelay` + offscreen/visibility pause, `presence` + `values` composition). Multiplicative `scale`/`opacity`, additive `x`/`y`/`rotate*`/`skew*`.
2. **`useVariantState` (~70 lines):** `baseVariant`, `gestureVariant` (`error > loading > pressed > hover`), `cycleOrder` + `CycleVariantState`, `transitions`, `gestureHandlers`, `classNames`, `addVariantProps`, `setVariant`/`setGestureState`.
3. **`RichText` (~85 lines):** `data-framer-component-type="RichTextContainer"`, `verticalAlignment`, `viewBox`/`viewBoxScale` SVG `foreignObject` fit-text mode, recursive `Zg` adding `"framer-text"` + `stylesPresetsClassNames[tag]`, `text` override, `<ol>` `--max-list-digits`.
4. **`Image` (~70 lines) + `getLoadingLazyAtYPosition` (3 lines):** `<motion[as]>` → `<div data-framer-background-image-wrapper="true">` → `<img>` with `fit` (`fill`/`fit`/`stretch`/`tile`), `positionX/Y`, `fitImageDimension` aspect ratio, local asset URL rewriting via template asset map. `y > 1000 ? "lazy" : undefined`.
5. **`useHydratedBreakpointVariants` (~35 lines) + `PropertyOverrides` (~25 lines) + `GeneratedComponentContext` (5 lines):** `window.matchMedia` listener returning `[active, active]`; CSR-only `React.cloneElement` merging `overrides[breakpoint]` onto child; React context.
6. **`withCSS` (~35 lines):** `useInsertionEffect` injecting component CSS rules into `<style data-framer-css="true">` (after global `base.css`), deduped by component ID / rule string.
7. **`Container` & `SmartComponentScopedContainer` (~45 lines):** Strip Framer metadata props, wrap in `LayoutGroup` (`Container`) / `<motion[as]>` vs plain `<as>`, optional ErrorBoundary.
8. **`Link` (~45 lines):** Clone `href`, `target`, `rel` onto child; smooth-scroll `#hash` anchors; nested-link `<span data-nested-link="true">` fallback via `LinkContext`.
9. **`ComponentViewportProvider` & `useComponentViewport` (~20 lines):** Context `{ width, height, y }` + `cloneElement` forwarding ref/props.
10. **`useRouteElementId` (~10 lines):** Context lookup `anchors[id] ?? id` populated from `routes.json`.
11. **`withOptimizedAppearEffect` (~10 lines):** Pass-through `forwardRef` stripping the `optimized` prop (CSR `framer-motion` drives appear directly; no SSR WAAPI handoff needed).
12. **`withCodeBoundaryForOverrides` (~15 lines):** Memoized `override(Component)` wrapped in `forwardRef` (or direct pass-through for stripped demo-only overrides).

### B. Trivial Helpers, Constants & Re-exports (13 APIs — ~80 lines)
- `cx`: `(...a) => a.filter(Boolean).join(" ")`
- `ControlType`: 38-key string enum constant
- `RenderTarget`: `{ canvas: "CANVAS", export: "EXPORT", thumbnail: "THUMBNAIL", preview: "PREVIEW", current: () => "PREVIEW", hasRestrictions: () => false }`
- `useMetadata`: `useEffect(() => { if (m?.title) document.title = m.title }, [m?.title])`
- `addFonts` / `getFonts` / `getFontsFromSharedStyle`: attach/return `.fonts` array
- `runTasksWithYield`: `async (tasks) => Promise.allSettled(tasks.map((fn) => fn()))`
- `MotionValue`, `motionValue`, `animate`: direct `export { MotionValue, motionValue, animate } from "framer-motion"`
- `Color`: minimal `(c) => ({ toValue: () => String(c) })` stub

### C. Pure No-Ops / Constant Stubs (8 APIs — ~25 lines)
- `addPropertyControls`: `() => {}`
- `fontStore`: `{ isSelectorLoaded: () => true, loadFonts: async () => ({ newlyLoadedFontCount: 0 }), loadWebFontsFromSelectors: async () => [], loadMissingFonts: async () => {} }` (matches Framer's own production runtime!)
- `useLocaleInfo`: `() => ({ activeLocale: undefined, contentLocale: undefined, locales: [], setLocale: () => {} })`
- `forwardLoader`: `async () => undefined`
- `useCustomCursors`: `() => {}`
- `useIsOnFramerCanvas`: `() => false`
- `useIsStaticRenderer`: `() => false`
- `useIsInCurrentNavigationTarget`: `() => true`

### D. Global CSS & HTML Setup per Template
1. Import `framer-source/runtime/base.css` once globally at app entry (before any `withCSS` component styles).
2. Import the template's local `@font-face` stylesheet (rewritten from `01-framer-font-css.css` to local `assets/fonts/`).
3. Inject the template's `02-framer-breakpoint-css.css` (`.hidden-<hash>` media queries) and `04-framer-html-style.css` (`html body { background: ... }`).
4. Do **not** include any of the 11 inline `<script>` tags from `raw/demo.html` (all are SSR-only, editor-only, or third-party analytics).
