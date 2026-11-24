# 05 — Prep Report for Remaining 13 Templates

Generated from the sequential `scripts/assets.ts` run and the read-only dry-run analyzer [`scripts/prep/analyze.ts`](../../scripts/prep/analyze.ts) (reproducing `scripts/port.ts` resolution without writing to `src/`).

## Executive Summary

- **Asset pipeline (`public/t/<slug>/`):** All 13 templates exited `0` with zero missing source files or font URLs (2,848 files, 578.3 MB total across `public/t/<slug>/`). **However, a bug in `scripts/assets.ts`** (`entry.type === "images"` misses singular `"type": "image"`) left **226 raster PNG/JPEG images unoptimized** across 6 templates (`meenaya`, `meenaya-2`, `raabta`, `raabta-2`, `thalassa`, `whimsical`) — copied raw as `kind: "other"` without AVIF/WebP or `srcSet` variants.
- **Framer shim exports:** **0 missing APIs** in the current working tree (`src/framer-shim/index.ts` exports 39 symbols covering all 37 template-imported `framer` APIs, including `useIsStaticRenderer`, and `motion/react` covers all `framer-motion` imports). Committed `HEAD` (`28d80ed`) still has the placeholder `index.ts`, so porting depends on the lead landing Phase 2's shim commit.
- **Unresolved imports after `port.ts`:** 12 of 13 templates have **0 blocking unresolved imports** (the 2 `source-graph.json` unresolved entries — `lodash.js@0.3.0` and `detectAutoSizingAxis.js` — are already shimmed by `port.ts`). Only **`ayodhya`** has **2 blocking unresolved imports** (`https://framer.com/m/index-uMsj.js@PVl4bshKvCOZO36e3vK1` and transitive `warp.js`).
- **Shared-module clobber risk:** No files in `src/framer-modules/` are hand-edited yet, **but `SlideShow.js` (already on disk from `city`) will be overwritten with template-specific `/t/<slug>/images/*.svg` paths by 12 of the 13 templates**, and `port.ts:431`'s `// PORT:` guard is currently broken because it refuses to preserve files that still start with `// Ported by scripts/port.ts`.

---

## 1. Per-Template Readiness Table

| Template            | Assets OK?                    | `public/t` Files / Size | Files to Port | City-Shared on Disk (Diff?) | New Modules (`port.ts` path / Unique SHA) | Missing Shim APIs | Unresolved Imports (Blocking / Shimmed) | Demo-Only (Graph Nodes / Stripped / Missed) | Risk                                             |
| ------------------- | ----------------------------- | ----------------------: | ------------: | --------------------------- | ----------------------------------------- | ----------------: | --------------------------------------- | ------------------------------------------- | ------------------------------------------------ |
| `ayodhya`           | **Yes**                       |           295 / 59.5 MB |            47 | 24 (1: `SlideShow.js`)      | 22 / 15                                   |                 0 | **2** / 2                               | 21 / 5 / 0                                  | **High** (WebGL2 + 2 blocking `port.ts` imports) |
| `beach`             | **Yes**                       |           254 / 36.3 MB |            41 | 24 (1: `SlideShow.js`)      | 16 / 12                                   |                 0 | 0 / 2                                   | 14 / 3 / **1**                              | Low–Med                                          |
| `city-2`            | **Yes**                       |           229 / 34.9 MB |            44 | 25 (1: `SlideShow.js`)      | 18 / 2                                    |                 0 | 0 / 2                                   | 13 / 5 / 0                                  | Low                                              |
| `city-3`            | **Yes**                       |           287 / 73.7 MB |            47 | 22 (1: `SlideShow.js`)      | 24 / 3                                    |                 0 | 0 / 2\*                                 | 15 / 6 / 0                                  | Med (1400px bp + petals)                         |
| `laavan`            | **Yes**                       |           283 / 55.3 MB |            44 | 23 (1: `SlideShow.js`)      | 20 / 11                                   |                 0 | 0 / 2                                   | 14 / 3 / **1**                              | Low–Med (499px bp + Gurmukhi)                    |
| `meenaya`           | **Partial** (27 raw PNG)      |           148 / 25.2 MB |            46 | 25 (1: `SlideShow.js`)      | 20 / 4                                    |                 0 | 0 / 2                                   | 13 / 5 / 0                                  | Low _(re-run assets after fix)_                  |
| `meenaya-2`         | **Partial** (37 raw PNG/JPG)  |           160 / 45.9 MB |            47 | 23 (1: `SlideShow.js`)      | 23 / 4                                    |                 0 | 0 / 2\*                                 | 19 / 7 / 0                                  | Low–Med _(re-run assets; clip leaked footer)_    |
| `mountain`          | **Yes**                       |           384 / 93.1 MB |            41 | 24 (1: `SlideShow.js`)      | 16 / 14                                   |                 0 | 0 / 2                                   | 20 / 3 / 0                                  | Med (12 loops + missing E2/E3)                   |
| `raabta`            | **Partial** (29 raw PNG/JPEG) |           148 / 20.6 MB |            45 | 25 (1: `SlideShow.js`)      | 19 / 5                                    |                 0 | 0 / 2                                   | 15 / 5 / 0                                  | Low _(re-run assets; missing E2/E3)_             |
| `raabta-2`          | **Partial** (37 raw PNG/JPEG) |           160 / 39.1 MB |            47 | 22 (1: `SlideShow.js`)      | 24 / 3                                    |                 0 | 0 / 2\*                                 | 13 / 6 / 0                                  | Low _(re-run assets; missing E2/E3)_             |
| `savethedate-city2` | **Yes**                       |           157 / 16.0 MB |            10 | 3 (0 diffs)                 | 6 / 4                                     |                 0 | 0 / 0                                   | 12 / 3 / 0                                  | Low _(missing E2/E3)_                            |
| `thalassa`          | **Partial** (37 raw PNG/JPEG) |           163 / 30.4 MB |            44 | 23 (1: `SlideShow.js`)      | 20 / 10                                   |                 0 | 0 / 2\*                                 | 15 / 5 / **1**                              | Low–Med _(re-run assets; missing E2/E3)_         |
| `whimsical`         | **Partial** (59 raw PNG/JPEG) |           174 / 48.3 MB |            41 | 24 (1: `SlideShow.js`)      | 16 / 13                                   |                 0 | 0 / 2                                   | 15 / 3 / **1**                              | Med _(re-run assets; missing E2/E3)_             |

Notes on columns:

- **Files to Port** excludes `vendor` files (mapped to npm/shim) and demo-only files (`KHQgVYK_f.js`, `LpQMHSxlP.js`), and includes `Page.js` (+1).
- **New Modules (`port.ts` path / Unique SHA):** First number is new non-page files `port.ts` writes under `src/framer-modules/` (which currently duplicates 42 byte-identical modules across different `module_id/version` folders); second number is true SHA-256-unique non-page modules for that template (matching `03-porting-order.md`).
- **\*Regex prose hazard:** `city-3`, `meenaya-2`, `raabta-2`, and `thalassa` trigger a harmless false-positive match on `port.ts`'s `/\bfrom\s*(["']).../` regex inside JSX text (`"Get your wedding invite from"})`). See Section 5.

---

## 2. Asset Pipeline Run Details

All 13 templates were run sequentially via `bun run scripts/assets.ts <slug>` (total ~18 min, 0 non-zero exits, 0 missing media/font files). Note that `scripts/assets.ts` also wrote `src/templates/<slug>/fonts.css` and `src/templates/<slug>/asset-manifest.json` on disk (untracked; not committed here).

| Template            |     Time (s) | Raster → AVIF+WebP (+srcSet) | Copied (SVG/Audio/Raw) | Fonts Self-Hosted | Demo-Only Skipped | Raw Unoptimized Rasters (`type: "image"`) | `public/t/<slug>` Bytes |
| ------------------- | -----------: | ---------------------------- | ---------------------: | ----------------: | ----------------: | ----------------------------------------: | ----------------------: |
| `ayodhya`           |       108.99 | 47 (+44)                     |                      3 |               109 |                 1 |                                         0 |              62,399,006 |
| `beach`             |       147.07 | 38 (+33)                     |                      3 |               108 |                 1 |                                         0 |              38,085,856 |
| `city-2`            |        93.28 | 32 (+26)                     |                      3 |               109 |                 1 |                                         0 |              36,637,939 |
| `city-3`            |       174.11 | 42 (+45)                     |                      3 |               109 |                 1 |                                         0 |              77,230,928 |
| `laavan`            |       143.32 | 41 (+42)                     |                      3 |               113 |                 1 |                                         0 |              58,028,553 |
| `meenaya`           |         6.76 | 2 (+1)                       |                     30 |               111 |                 1 |                                    **27** |              26,434,492 |
| `meenaya-2`         |        15.74 | 3 (+2)                       |                     40 |               109 |                 1 |                                    **37** |              48,140,206 |
| `mountain`          |       353.93 | 63 (+73)                     |                      3 |               108 |                 1 |                                         0 |              97,606,201 |
| `raabta`            |         1.58 | 2 (+1)                       |                     32 |               109 |                 1 |                                    **29** |              21,569,275 |
| `raabta-2`          |         3.23 | 3 (+2)                       |                     40 |               109 |                 1 |                                    **37** |              41,023,597 |
| `savethedate-city2` |        24.01 | 11 (+14)                     |                      0 |               106 |                 1 |                                         0 |              16,736,067 |
| `thalassa`          |         3.29 | 3 (+2)                       |                     40 |               112 |                 1 |                                    **37** |              31,855,584 |
| `whimsical`         |         1.53 | 2 (+0)                       |                     62 |               107 |                 1 |                                    **59** |              50,606,968 |
| **Total (13)**      | **1,076.84** | **289 (+285)**               |                **262** |         **1,420** |            **13** |                                   **226** |         **606,354,666** |

---

## 3. Consolidated Missing Framer Shim APIs (Ranked)

### Missing from current working tree (`src/framer-shim/index.ts`)

**None (0 missing).** The build lead's working-tree `src/framer-shim/index.ts` already exports **39** symbols, covering 100% of the 37 `framer` APIs imported across all 13 templates (and `motion/react` exports 100% of all `framer-motion` imports).

### Full API usage across the 13 templates (for reference against committed `HEAD`, where `src/framer-shim/index.ts` is still a stub)

| Templates Using | `framer` API(s)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Exported in Working Tree?              | Notes                                                                                                                                                    |
| --------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
|     **13 / 13** | `addFonts`, `addPropertyControls`, `ComponentViewportProvider`, `Container`, `ControlType`, `cx`, `fontStore`, `GeneratedComponentContext`, `getFonts`, `getFontsFromSharedStyle`, `getLoadingLazyAtYPosition`, `Image`, `Link`, `PropertyOverrides`, `RichText`, `useComponentViewport`, `useCustomCursors`, `useHydratedBreakpointVariants`, `useIsOnFramerCanvas`, `useLocaleInfo`, `useMetadata`, `useRouteElementId`, `useVariantState`, `withCodeBoundaryForOverrides`, `withCSS`, `withFX`, `withOptimizedAppearEffect` (27 APIs) | Yes                                    | Core template APIs (also used by `city`)                                                                                                                 |
|     **12 / 13** | `animate`, `Color`, `motionValue`, `MotionValue`, `RenderTarget`, `useIsInCurrentNavigationTarget` (6 APIs)                                                                                                                                                                                                                                                                                                                                                                                                                              | Yes                                    | Unused only by `savethedate-city2`                                                                                                                       |
|     **11 / 13** | `forwardLoader`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Yes                                    | Unused by `raabta`, `whimsical`                                                                                                                          |
|      **8 / 13** | `SmartComponentScopedContainer`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Yes                                    | `city-2`, `city-3`, `meenaya`, `meenaya-2`, `mountain`, `raabta`, `raabta-2`, `whimsical`                                                                |
|      **4 / 13** | **`useIsStaticRenderer`**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | **Yes** (`src/framer-shim/css.ts:190`) | **Only API beyond `city`** — needed by `ayodhya` (`AnimatedLiquidBackground_Prod.js`) and `city-3`, `meenaya-2`, `raabta-2` (`ParticlesBackground_1.js`) |
|      **1 / 13** | `runTasksWithYield`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Yes                                    | `ayodhya` only (also used by `city`)                                                                                                                     |

---

## 4. Detailed Dry-Run Findings

### 4.1 Existing `src/framer-modules/` Diff & Clobber Check

- **Hand-edited shared modules today:** 0 files in `src/framer-modules/` differ from commit `b8305a8` or carry `// PORT:` comments yet.
- **Clobber flagged on 12/13 templates:** `src/framer-modules/zvkTOpMSuRzRhLzZZIwG/vzgdvq3ezmf3RWurtT17/SlideShow.js` (already ported for `city`) has `/t/city/images/6tTbkXggWgQCAJ4DO2QEdXXmgM.svg` and `/t/city/images/11KSGbIZoRSg4pjdnUoif6MKHI.svg` baked into line 66. Running `port.ts` on any of the other 12 SlideShow templates overwrites that file with `/t/<slug>/images/...`.
- **Three more shared modules diverge across the 13 templates** for the same reason (`rewriteAssetUrls` writing `/t/<slug>/` into shared module paths):
  - `src/framer-modules/zxW7uTDQCU5UYUcSUmbQ/x5B3OJr9aDhNs52xL2D8/siteMetadata.js` (10 templates, 2 rewritten URLs each)
  - `src/framer-modules/1tvZJtfLx4QCIQ3dp9L1/3Hl8JNhNXp9SZuYSj2fc/ClhOBRucY.js` (`city-3`, `meenaya-2`, 3 rewritten URLs each)
  - `src/framer-modules/MnfhkIzEcWbqzF6xebdT/KXrP59bbglegHutOqJNb/ParticlesBackground_1.js` (`city-3`, `meenaya-2`, 1 rewritten URL each)

### 4.2 Unresolved Imports

- **Blocking (2, both in `ayodhya`):**
  1. `AnimatedLiquidBackground_Prod.js` imports `"https://framer.com/m/index-uMsj.js@PVl4bshKvCOZO36e3vK1"`. The file is in `ayodhya/rebuild/source-graph.json` (`src/AnimatedLiquidBackground_Prod/framer.com/m/index-uMsj.js@PVl4bshKvCOZO36e3vK1.js`) and gets copied to `src/framer-modules/misc/<sha10>/index-uMsj.js@PVl4bshKvCOZO36e3vK1.js`, but `port.ts`'s `rewriteImports()` has no rule for generic `https://framer.com/m/*` specifiers, leaving the raw HTTPS URL.
  2. `q3nWgGXMhG0Ina6vgRVz/PVl4bshKvCOZO36e3vK1/index.js` re-exports from `"https://framerusercontent.com/modules/zIDOp1iaNFIXSAIx7ljo/VX06XYWdAlD95B9usTKm/warp.js"`. `port.ts` rewrites the import to `../../../zIDOp1iaNFIXSAIx7ljo/VX06XYWdAlD95B9usTKm/warp.js`, **but `warp.js` is absent from `ayodhya/rebuild/source-graph.json`**, so `port.ts` never copies it. The source file exists at `research/missingpieceinvites/framer-source/src/AnimatedLiquidBackground_Prod/framerusercontent.com/modules/zIDOp1iaNFIXSAIx7ljo/VX06XYWdAlD95B9usTKm/warp.js`.
- **Already shimmed by `port.ts` (2 per template, 12 templates; 0 on `savethedate-city2`):**
  - `https://framer.com/m/framer/lodash.js@0.3.0` → `src/framer-shim/lodash-throttle.ts`
  - `https://framerusercontent.com/modules/8CkHAZatUz1UR8jNTcfD/HwbnIAZlUmQ2oTpcLkaH/detectAutoSizingAxis.js` → `src/framer-shim/detect-auto-sizing.ts`

### 4.3 Demo-Only Stripping Gaps & Unrewritten Asset URLs

- All 13 templates cleanly strip `KHQgVYK_f` (`Watermark`), `LpQMHSxlP` (`FloatingButton`), `https://rzp.io/...`, and `missingpiece(?:in)?vites.com`.
- **Leftover vendor links missed by `port.ts` (4 templates):**
  - `beach`: `https://missingpiecedesign.com`
  - `laavan`, `thalassa`, `whimsical`: `https://www.instagram.com/missingpieceinvites/`
- **Unrewritten `.woff2` URLs in `addFonts()` metadata (4 templates, 7 Inter URLs each):**
  - `laavan` (`RRPdHuubF.js`), `meenaya` (`ykp_6Qqjq.js`), `savethedate-city2` (`waLOL4EMC.js`), `thalassa` (`RRPdHuubF.js`) retain 7 `https://framerusercontent.com/assets/*.woff2` URLs inside `addFonts(...)`. Harmless today while `addFonts()` only stores metadata and `fonts.css` serves all fonts locally.

---

## 5. Recommendations for the Build Lead (`scripts/port.ts` & `scripts/assets.ts`)

1. **[P0 — `scripts/assets.ts:167,221`] Accept singular `"image"` as well as `"images"`:**
   Six templates' `asset-map.json` use `"type": "image"`, causing 226 raster PNG/JPEG images to bypass Sharp AVIF/WebP/srcSet encoding and land in `asset-manifest.json` as `kind: "other"` (and 12 SVGs as `kind: "other"` instead of `"svg"`). Change `entry.type === "images"` to `entry.type === "images" || entry.type === "image"`, delete the raw `.png`/`.jpg`/`.jpeg` files in those 6 `public/t/<slug>/images/` folders, and re-run `bun run assets -- meenaya meenaya-2 raabta raabta-2 thalassa whimsical --force`.
2. **[P0 — `scripts/port.ts`] Unblock `ayodhya` WebGL2 shader imports:**
   - In `rewriteImports()`, resolve generic `https://framer.com/m/<file>` specifiers against `fileEntry.imports_resolved` (or `fileTargetBySourcePath`) so `https://framer.com/m/index-uMsj.js@PVl4bshKvCOZO36e3vK1` rewrites to the ported `misc/<sha10>/index-uMsj.js@PVl4bshKvCOZO36e3vK1.js`.
   - When rewriting a `https://framerusercontent.com/modules/<id>/<ver>/<file>` import whose target isn't in `sg.files` (such as `warp.js`), recursively locate and port the file from `framer-source/src/` (or fail loudly instead of emitting a broken relative import).
3. **[P1 — `scripts/port.ts:431`] Fix `// PORT:` preservation guard:**
   Line 431 currently checks `existing.includes("// PORT:") && !existing.startsWith("// Ported by scripts/port.ts")`, while line 472 prepends `// Ported by scripts/port.ts from ...` to every ported file. Any hand edit marked `// PORT:` inside a ported file (e.g. `Audio.js` shell-mute wiring) will be silently clobbered unless the author also deletes line 1. Remove the `!existing.startsWith(...)` clause (and keep `port.ts`'s own auto-generated strip annotations distinct from `// PORT:`, e.g. `/* PORT-AUTO: ... */`, so `Page.js` re-ports stay clean).
4. **[P1 — `scripts/port.ts:124–167,459`] Stop baking `/t/<slug>/` paths into shared `src/framer-modules/` files:**
   Rewriting asset URLs inside shared modules (`SlideShow.js`, `siteMetadata.js`, `ClhOBRucY.js`, `ParticlesBackground_1.js`) causes every new template port to overwrite the shared file with its own slug. Copy shared-module assets (at minimum the two SlideShow arrow SVGs and default petal PNG) into `public/shared/images/` (already noted in `port.ts:132`) or resolve them via runtime manifest lookup.
5. **[P2 — `scripts/port.ts:109`] Optional SHA-256 deduplication for `src/framer-modules/`:**
   Keying module paths by `module_id/version/filename` duplicates **42 byte-identical modules** across multiple folders (e.g. `Combined.js` in 11 folders; `LaZ7mwlwJ.js`, `ATw0jP31y.js`, `Xr_Hx494q.js`, `zy6YBh8Kk.js` in 4 folders each; `raabta-2`'s shared `city-3` components in separate folders). Either deduplicate by SHA-256 so hand edits apply once, or leave as-is intentionally to avoid cross-worker merge conflicts.
6. **[P2 — `scripts/port.ts:200`] Extend demo-link stripping:**
   Also strip `https?://(?:www\.)?missingpiecedesign\.com[^\s"'`)]*`and`https?://(?:www\.)?instagram\.com/missingpieceinvites[^\s"'`)]*` so `beach`, `laavan`, `thalassa`, and `whimsical` have zero leftover vendor links.
7. **[P2 — `scripts/port.ts:315`] Tighten import-rewrite regex:**
   `/(\bfrom\s*)(["'])([^"']+)\2/g` currently matches inside JSX prose strings (`"Get your wedding invite from"})`) on 4 templates (`city-3`, `meenaya-2`, `raabta-2`, `thalassa`). Restrict matching to `import`/`export` statements (e.g. start-of-statement / after `;` or `}` with `import` or `export`) so future prose cannot be rewritten accidentally.
8. **[P3 — `scripts/port.ts`] Add `--dry-run` flag:**
   Consider porting the reporting logic from `scripts/prep/analyze.ts` into a `--dry-run` flag on `scripts/port.ts` once the above fixes land.
