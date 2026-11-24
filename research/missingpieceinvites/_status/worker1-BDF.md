# Worker 1 Status Report — Sections B, D, F

Completed: 2026-11-24
Scope: Sections **B** (B1, B2, B3), **D** (D1, D2, D3, D4), and **F** (F1) of `research/missingpieceinvites/EXTRACTION_TODO.md`.
Scripts written to: `research/missingpieceinvites/_scripts/worker1/` (`build_source_graphs.py`, `audit_missing.py`, `download_missing_assets.py`, `build_font_and_asset_maps.py`, `inspect_d4.py`, `dedupe_js.py`, `check_live.py`, `verify_all.py`).

Boundary checks confirmed:
- Did **not** modify any `screenshots/` folder (Worker 3).
- Did **not** modify `framer-source/runtime/` (Worker 2).
- Did **not** modify `EXTRACTION_TODO.md`.

---

## Summary by Task

### B1 — Missing `framerusercontent.com/(images|assets)/…` Media
- **Scanned**: all 381 files under `framer-source/src/**` (447 unique `framerusercontent.com/(images|assets)/` URLs stripped of query strings).
- **Pre-download audit**: 22 `framerusercontent.com` URLs were not downloaded anywhere under `templates/` or `site/` (18 media files: 3 `.mp4`, 12 `.png`, 1 `.jpg`, 1 `.webp`, 1 `.svg`; plus 4 Framer-hosted `.woff2` fonts counted under B2).
- **Downloaded**: **17 / 18** missing media files succeeded (sequential HTTP requests, 0.4 s delay, browser User-Agent):
  - **Template-referenced media saved into `templates/<slug>/assets/images/`** (and appended to each template's `assets-manifest.json`):
    - `WtUtKiZfYvFe6ob7yo3S6KaxT4.png` (33,812 B) → 11 templates (`ayodhya`, `beach`, `city`, `city-2`, `city-3`, `laavan`, `meenaya`, `meenaya-2`, `raabta`, `raabta-2`, `thalassa`)
    - `VRr5oPbK8EC2e8xlsQcVIsS47c.png` (1,561 B, `siteMetadata.js` favicon) → 10 templates
    - `ID0lfmpfvPSHakowK7tCTjmSu0.png` (190,328 B) → 2 templates (`mountain`, `whimsical`)
    - `g0QcWrxr87K0ufOxIUFBakwYA8.png` (82,262 B, `AnimatedLiquidBackground_Prod.js`) → 1 template (`ayodhya`)
  - **Already-captured cross-template media copied into referencing templates** (6 entries added to manifests so every template closure is 100% self-contained: `zUjMeX1Vi81LrP1ei9hBLurabM.png` into `city-3`, `laavan`, `meenaya-2`, `raabta-2`, `thalassa`; `z8fNGgEf83GUW8GN7ddabomNq0.png` into `city`).
  - **Non-template media saved into `framer-source/assets-extra/{images,video}/`** (13 files, including all 3 `.mp4` videos `3O5nawmFw6X7Oexc8UErJBCtzE.mp4`, `MLWPbW1dUQawJLhhun3dBwpgJak.mp4`, `zRoolkcxXRg0ExPmHGlmRCRUx8I.mp4`), indexed in `framer-source/assets-extra/assets-manifest.json`.
- **Failure (1, non-template)**:
  - `https://framerusercontent.com/images/pGiXYozQ3mE4cilNOItfe2L2fUA.svg` returned **HTTP 404** (9 bytes) from Framer's CDN. Referenced only on `/contact-us` (`src/2DD-wXQlgsBGjLIfZjF_6suaOr7AJTJwiTey_KvC9ZM/.../L1UKEew8Y.js`), **not** used by any of the 14 templates.
- **Template closure coverage**: **14 / 14 templates have 0 missing media files**.

### B2 — Missing Fonts & Per-Template `font-map.json`
- **Pre-download audit**: 30 font URLs not downloaded anywhere (26 `fonts.gstatic.com/*.woff2` + 4 Framer-hosted `framerusercontent.com/assets/*.woff2`).
- **Downloaded**: **30 / 30 (100% success, 0 failures)**:
  - 17 template-referenced `fonts.gstatic.com` `.woff2` files (including `Aboreto`, `Cormorant v23/v24`, `Cormorant Infant`, `Cormorant Unicase`, `Cormorant Upright v18/v19`, `Gotu`, `Manrope v20`, `Yaldevi`) saved into every referencing template's `assets/fonts/` and appended to `assets-manifest.json`.
  - 9 non-template `fonts.gstatic.com` (`Manrope v19/v20/v23`) + 4 non-template Framer `.woff2` (`NotFoundPage.js`, `W7oLCU4_B.js`) saved into `framer-source/assets-extra/fonts/` and recorded in `framer-source/assets-extra/assets-manifest.json`.
- **Generated `templates/<slug>/assets/fonts/font-map.json`** for all **14 / 14** templates, combining:
  - `@font-face` rules from each template's `raw/demo.html` `<style data-framer-font-css>`, and
  - `addFonts(...)` declarations across each template's source closure (`source-graph.json`).
  - Entry schema: `{family, weight, style, unicode_range, url, local_path, subset, sources}`.
  - Entry counts per template: 122–129 rules (106–113 unique URLs), **0 missing local files** across all 14 templates.
  - Subsets captured across all 14 templates: `cyrillic`, `cyrillic-ext`, `devanagari` (Gotu), `greek`, `latin`, `latin-ext`, `sinhala` (Yaldevi), `vietnamese`.
  - *Script subset note*: Framer's published `<style data-framer-font-css>` and `addFonts(...)` do not declare any Gurmukhi, Tamil, or Arabic webfont subsets (e.g., `raabta`/`raabta-2`'s Arabic Bismillah uses the Gotu/system fallback as previously documented in `_groupB_summary.md`). All font URLs declared anywhere in the HTML or JS sources are now local.

### B3 / D2 — Per-Template `rebuild/asset-map.json` & Full-Resolution Verification
- Generated `templates/<slug>/rebuild/asset-map.json` for all **14 / 14** templates.
- Each entry maps base `url` (query stripped) → `local_path`, `type`, `bytes`, `local_dimensions` (parsed from file headers), `source_declared_dimensions`, `is_full_resolution`, `demo_only_ref_only`, `scale_down_to` values, `srcset_widths`, `srcset_variants` (`{descriptor, width_px, scale_down_to, url}`), and `referenced_by`.
- **Full-resolution audit result**: **0 missing media**, **0 images smaller than source-declared dimensions** across all 14 templates (100% of raster images confirmed at full original resolution).
- Distinct `scale-down-to` values observed across sources: `[512, 1024, 2048]` (`ayodhya`, `savethedate-city2`) and `[512, 1024, 2048, 4096]` (other 12 templates).

### D1 — Per-Template Source Import Graphs (`source-graph.json` + `source-graph.md`)
- Generated `templates/<slug>/rebuild/source-graph.json` and `source-graph.md` for all **14 / 14** templates by recursively resolving all ES imports (`https://framerusercontent.com/modules/...`, `#framer/local/canvasComponent/...`, `#framer/local/css/...`, `#framer/local/webPageMetadata/...`, `#framer/local/siteMetadata/...`, `https://framer.com/m/...`, vendored `ga.jspm.io`, and relative imports) from each template's `routes.json` entry file.
- Per-template counts:

| Template | Total Files | To Port | Demo-Only Files | Unresolved | Framer APIs | Media Assets | Font Entries |
|---|---:|---:|---:|---:|---:|---:|---:|
| `ayodhya` | 57 | 55 | 2 | 2 | 36 | 51 | 125 |
| `beach` | 51 | 49 | 2 | 2 | 34 | 42 | 124 |
| `city` | 54 | 52 | 2 | 2 | 36 | 41 | 125 |
| `city-2` | 54 | 52 | 2 | 2 | 35 | 36 | 125 |
| `city-3` | 56 | 54 | 2 | 2 | 36 | 46 | 125 |
| `laavan` | 54 | 52 | 2 | 2 | 34 | 45 | 129 |
| `meenaya` | 56 | 54 | 2 | 2 | 35 | 33 | 127 |
| `meenaya-2` | 56 | 54 | 2 | 2 | 36 | 44 | 125 |
| `mountain` | 51 | 49 | 2 | 2 | 35 | 67 | 124 |
| `raabta` | 55 | 53 | 2 | 2 | 34 | 35 | 125 |
| `raabta-2` | 56 | 54 | 2 | 2 | 36 | 44 | 125 |
| `savethedate-city2` | 13 | 11 | 2 | 0 | 28 | 12 | 122 |
| `thalassa` | 54 | 52 | 2 | 2 | 34 | 44 | 128 |
| `whimsical` | 51 | 49 | 2 | 2 | 34 | 65 | 123 |

- **Demo-only items flagged**:
  - Every `/demos/<slug>` template imports 2 demo-only component files to strip: `KHQgVYK_f.js` (`Watermark`) and `LpQMHSxlP.js` (`FloatingButton` Buy-now pill), plus demo-only JSX wrapper nodes (`Watermark`, `Buy button stack`) and rendered `missingpieceinvites.com` / `rzp.io` links (separately distinguishing editor-only `addPropertyControls` descriptions).
  - Verified that `GeoPricing` / `Location_Currency` (`uPJGykgEo`) is **only** imported on marketing/product-card pages, not in any of the 14 `/demos/<slug>` template closures.
- **Unresolved imports (2, shared across 13 templates; 0 in `savethedate-city2`)**:
  1. `https://framer.com/m/framer/lodash.js@0.3.0` imported by `Slider.js` (`{ throttle }`) — absent from published `.mjs.map` (not bundled in `SlideShow.4lMJrd0i.mjs.map`; note `Audio.js` sets `showTrack: false` on all templates, and `throttle` is a trivial 10-line helper in step 2).
  2. `https://framerusercontent.com/modules/8CkHAZatUz1UR8jNTcfD/HwbnIAZlUmQ2oTpcLkaH/detectAutoSizingAxis.js` imported by the `default-utils` barrel (`src/OIjZRBmWDcIE2B6qgG1j/.../index.js`) — unused by any template component, so Rolldown tree-shook it out of the published sourcemap.

### D3 — Shared vs Unique Components (`framer-source/SHARED_COMPONENTS.md`)
- Written `research/missingpieceinvites/framer-source/SHARED_COMPONENTS.md`:
  - **81 byte-identical shared modules** (used by ≥2 templates: 79 to port once + 2 demo-only to strip).
  - **38 multi-variant component stems** (same Framer component filename/ID, customized per template or family — e.g., `EventCard` / `WI5oxQl6s.js`, `O_RrSeicO.js`).
  - **112 template-unique non-page modules**.
  - **37 distinct `framer` runtime APIs** used across all 14 template closures (ranked by template usage count).

### D4 — Deduplication of `templates/<slug>/assets/other/js/`
- **Pre-deletion verification**: Hashed all **8,372 files** (`384,395,928` bytes / `366.59 MiB`) across all 14 `templates/<slug>/assets/other/js/` directories against `framer-source/`:
  - 8,358 / 8,358 `.mjs`, `.mjs.map`, and `src/**` files: **100% SHA-256 byte-identical** (0 mismatches, 0 extras).
  - 14 / 14 `js-index.json` files: identical 111-entry content (`sorted equal: True`, differing only in JSON array order vs `framer-source/js-index.json`).
- **Doc reference rewriting**: Updated **68** `.md` and `.json` files under `research/missingpieceinvites/templates/` (~1,769 occurrences of `assets/other/js` rewritten to relative `framer-source/` equivalents; all modified JSON validated). Post-rewrite scan confirmed **0 remaining `assets/other/js` references** under `templates/`.
- **Deleted**: All 8,372 duplicate files (`*.mjs`, `*.mjs.map`, `src/`, `js-index.json`) and empty `assets/other/js/` directories across all 14 templates.
- **Space freed**: **384,395,928 bytes (366.59 MiB)**.

### F1 — Build Fingerprint & Live Check Script
- Written `research/missingpieceinvites/framer-source/BUILD_FINGERPRINT.md` with capture date (`2026-11-24`), published HTML comment (`Nov 17, 2026, 11:32 AM UTC`), site ID (`3bR6R2YrHoycodLqL6z8ep`), generator (`Framer 559aa4d`), and SHA-256 hashes + sizes for `script_main.dJOktoGP.mjs`, `framer.CkRZfaDr.mjs`, `motion.DWIk71gU.mjs`, `react.BaQrxSvd.mjs`, `rolldown-runtime.Bi-D_2cA.mjs`, and `toplevel-deps.D9ZY1xlT.mjs`.
- Written `research/missingpieceinvites/_scripts/worker1/check_live.py` and tested it against `https://www.missingpieceinvites.com/`:
  - Result: **`UNCHANGED`** (exit code `0`, all 6 core runtime chunk names match live homepage).

---

## Final Verification (`verify_all.py`)
- `Missing media in src/**`: `1` (`pGiXYozQ3mE4cilNOItfe2L2fUA.svg` — HTTP 404 on `/contact-us`, non-template).
- `Missing fonts in src/**`: `0`.
- `Missing template closure media / fonts / smaller-than-declared images`: `0` across all 14 templates.
- `Broken local_path in any template assets-manifest.json / font-map.json / asset-map.json`: `0`.
- `Leftover assets/other/js references or files under templates/`: `0`.
- `TOTAL VERIFICATION ISSUES: 0`.

## Open Issues / Notes for Step 2
1. **Non-template 404 SVG**: `https://framerusercontent.com/images/pGiXYozQ3mE4cilNOItfe2L2fUA.svg` returns 404 from Framer CDN (marketing `/contact-us` only; no impact on the 14 templates).
2. **2 tree-shaken imports in 13 templates**: `Slider.js` → `lodash.js@0.3.0` (`throttle`) and `default-utils/index.js` → `detectAutoSizingAxis.js` (unused re-export). Provide a tiny `throttle` helper (or omit unused `Slider` when `showTrack: false`) and drop the unused `detectAutoSizingAxis` export during step-2 porting.
3. **Arabic/Gurmukhi/Tamil webfont note**: Framer did not bundle Gurmukhi/Tamil/Arabic `@font-face` files on the original site (only `devanagari` via Gotu and `sinhala` via Yaldevi plus Latin/Cyrillic/Greek/Vietnamese); Arabic Bismillah in `raabta`/`raabta-2` renders via browser system fallback, matching the original site.
