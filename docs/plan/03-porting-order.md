# 03 — Porting Order & Parallel Worker Batches

This plan organizes Phases 3–4 (the 13 templates remaining after `city`) for **at most 2 parallel porting workers**, minimizing merge conflicts on `src/framer-modules/` and maximizing shared-module reuse while respecting which reference captures are already on disk.

## 1. Key Findings Across All 13 Templates

### Only 1 new Framer shim API beyond City

Across all 13 remaining templates, only **one** `framer` runtime API is imported that `city` does not already exercise:

- **`useIsStaticRenderer`** — constant `() => false` in our CSR shim. Used by just 4 templates: `ayodhya` (`AnimatedLiquidBackground_Prod.js`) and `city-3` / `meenaya-2` / `raabta-2` (`ParticlesBackground_1.js`).

Every other runtime feature (`withFX` parallax/loops/scrollTransform/styleAppear, `withOptimizedAppearEffect`, `useHydratedBreakpointVariants`, `PropertyOverrides`, `RichText`, `Image`, `SlideShow`, `Countdown`, `Audio`, `SmoothScroll_Prod`) is already covered by Phase 2 (`city`).

### Reference Capture Readiness

- **8 templates have COMPLETE captures right now** (E1 breakpoints + style oracles + interactions + intro 390/1440 + E2 scroll 390/1024/1440 + E3 `scrollthrough-*.webm`):
  `city`, `city-2`, `city-3`, `meenaya`, `meenaya-2`, `ayodhya`, `beach`, `laavan`
- **6 templates are MISSING E2 scroll frames and E3 videos** (`mountain` has partial `scroll/390` only — 53 frames):
  `savethedate-city2`, `raabta`, `raabta-2`, `thalassa`, `mountain`, `whimsical`
- **Action:** kick off the deferred capture run in one background session while Batch 1 is being ported (one browser at a time, per `AGENTS.md`):
  ```bash
  python research/missingpieceinvites/_scripts/worker3/capture_reference.py \
    --slugs savethedate-city2 raabta raabta-2 thalassa mountain whimsical
  ```

### Byte-Identical Module Clusters (Pairwise Overlap, Non-Util/Vendor)

Clustering by exact SHA-256 module reuse (from `research/missingpieceinvites/framer-source/SHARED_COMPONENTS.md`) yields 5 clean families:

| Cluster                                 | Templates                                          |                  Shared Non-Util Modules | Unique Non-Page Modules Each                 | Special Engine / Gotchas                                                                                                                                                                                                                 |
| --------------------------------------- | -------------------------------------------------- | ---------------------------------------: | -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **A — City-2 / Palace-Car**             | `city-2`, `meenaya`, `raabta`, `savethedate-city2` |                    20–22 (among first 3) | 2 / 4 / 5 / 4                                | `city-2` unlocks 12 modules for `meenaya`, `raabta`, `ayodhya`. `raabta` has Arabic Bismillah in `Gotu` fallback. `savethedate-city2` is tiny (11 files, 12 assets).                                                                     |
| **B — Petals / 1400px Antique**         | `city-3`, `meenaya-2`, `raabta-2`                  |                                    23–24 | 3 / 4 / 3                                    | `ParticlesBackground_1.js` (Phase 5 TypeGPU target), `useIsStaticRenderer`, **1400px Desktop breakpoint**, no Lenis, rocking ships. `meenaya-2` ref captures include a leaked site marketing footer (clip bottom 1,321px/542px in diff). |
| **C — Beach / 64-Lantern + Shadow-Box** | `beach`, `laavan`, `thalassa`                      |                                    10–14 | 12 / 11 / 10                                 | 64-lantern appear+parallax engine, 3-up SlideShow, 3D window-display rooms. `laavan` + `thalassa` add `499px` extra text breakpoint; `laavan` uses Gurmukhi in `Gotu` fallback (preserve!).                                              |
| **D — Papercraft Idle Loops**           | `mountain`, `whimsical`                            | 8 (2 byte-identical + 10 mirrored stems) | 14 / 13                                      | 12–16 simultaneous `withFX` mirror loops, 0 parallax, 3 rotating medallions (`1002°→0` + 10s loop), Lenis intensity **30** (3.0s), `Cormorant Unicase`.                                                                                  |
| **E — WebGL2 Warp Aurora**              | `ayodhya`                                          |      12 with Cluster A, 7 with Cluster C | 15 (incl. 6 WebGL2 shader files + `warp.js`) | Only template with `AnimatedLiquidBackground_Prod.js` (WebGL2 `#version 300 es`, `useIsStaticRenderer`), sticky paper-in-envelope reveal, 3D perspective room.                                                                           |

---

## 2. Recommended Batches for 2 Parallel Workers

Keep each cluster on a **single worker** so the two workers never edit the same shared canvas components in `src/framer-modules/`.

> **One-time prep before launching Batch 1:** Add `useIsStaticRenderer` (`() => false`) to `src/framer-shim/` and ensure `scripts/port.ts` copies `siteMetadata.js` once (used by 10 templates) and copies `warp.js` transitively for `ayodhya`.

### Batch 1 — Immediate (All 7 Have Full Reference Captures Today)

| Order | Worker 1 (Clusters A + E)                                                                           | Worker 2 (Clusters B + C)                 | Shared Modules Unlocked                                                                                                                                                                        |
| ----: | --------------------------------------------------------------------------------------------------- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1** | **`city-2`** _(Phase 3, Low risk)_                                                                  | **`city-3`** _(Phase 3, Med risk)_        | W1 unlocks 12 modules for `meenaya`/`raabta`/`ayodhya`. W2 unlocks **20 modules** (incl. `ParticlesBackground_1.js`) for `meenaya-2`/`raabta-2`.                                               |
| **2** | **`meenaya`** _(Phase 4, Low risk)_                                                                 | **`meenaya-2`** _(Phase 4, Low–Med risk)_ | W1 has only 4 unique files left! W2 has only 4 unique files + `O_RrSeicO.js` left (remember to clip leaked shop footer in `meenaya-2` diff).                                                   |
| **3** | _(wait for W2 to commit `beach` or coordinate `TfVJaka8I.js`)_ **`ayodhya`** _(Phase 4, High risk)_ | **`beach`** _(Phase 4, Low–Med risk)_     | W2 unlocks `DvdUC6gqM`, `TfVJaka8I`, `ZRbsVaPgC`. W1 tackles the only WebGL2 shader template (`AnimatedLiquidBackground_Prod` + `warp.js`) with all 5 City-2 family components already ported. |
| **4** | **`savethedate-city2`** _(Phase 3, Low risk — port + E1/intro verify now; E2/E3 after capture)_     | **`laavan`** _(Phase 4, Low–Med risk)_    | W2 unlocks 4 more modules (`JP1lk4ZGx`, `fTpkHQ_TJ`, `r2lOaxLNK`, `rq8ScqC49`) for `thalassa`, validates `499px` breakpoint + Gurmukhi fallback.                                               |

**Cross-worker touchpoint in Batch 1:** Only **two** files are shared across Worker 1 and Worker 2:

1. `siteMetadata.js` (`[2a622453b5]`) — port once in Phase 2/3 prep before parallel split.
2. `TfVJaka8I.js` (`Message`, `[b0dc15918f]`) — shared by `beach`/`laavan`/`thalassa` (W2) and `ayodhya` (W1). Let W2 land `beach` before W1 starts `ayodhya` (or deduplicate deterministically by SHA-256 in `scripts/port.ts`).

### Batch 2 — After Deferred E2/E3 Captures Complete (Remaining 5 Templates)

| Order | Worker 1 (Cluster A tail + Cluster D)         | Worker 2 (Clusters B + C tails)                                  | Why This Pairing Works                                                                                                                                                    |
| ----: | --------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **5** | **`raabta`** _(Low risk, 5 unique files)_     | **`raabta-2`** _(Low risk, 3 unique files)_                      | Zero shared files between W1 and W2; both are fast completions of already-ported engines (verify Arabic `Gotu` fallback on both).                                         |
| **6** | **`mountain`** _(Med risk, 14 unique files)_  | **`thalassa`** _(Low–Med risk, 10 unique files)_                 | Zero shared files between W1 and W2. W1 validates the 12-loop papercraft + 1002° medallion engine + Lenis 3.0s; W2 finishes Cluster C (`499px` breakpoint + 64 lanterns). |
| **7** | **`whimsical`** _(Med risk, 13 unique files)_ | _(free for Phase 5 TypeGPU integration or Phase 6 shell polish)_ | Reuses `Combines.js` + `ewDP9LSUQ.js` + exact papercraft loop engine from `mountain`.                                                                                     |

---

## 3. Summary Risk & Verification Checklist

| Template            | Risk     | Extra Shim APIs       | Extra Breakpoints       | Special Gotchas                                              | Full Ref Captures?              |
| ------------------- | -------- | --------------------- | ----------------------- | ------------------------------------------------------------ | ------------------------------- |
| `city-2`            | Low      | —                     | —                       | Car drive-in/away; 2 unique files                            | Yes                             |
| `meenaya`           | Low      | —                     | `809px` / `1199px` text | 4 unique files; no Tamil script                              | Yes                             |
| `savethedate-city2` | Low      | —                     | `809px` / `1199px` text | Tiny (11 files); preserve `"FOLLWING"` typo                  | **No (E2/E3 missing)**          |
| `city-3`            | Med      | `useIsStaticRenderer` | **1400px Desktop**      | Petals canvas; no Lenis; rocking ships                       | Yes                             |
| `meenaya-2`         | Low–Med  | `useIsStaticRenderer` | **1400px Desktop**      | Petals canvas; clip leaked shop footer in diff               | Yes _(incl. leaked footer)_     |
| `raabta-2`          | Low      | `useIsStaticRenderer` | **1400px Desktop**      | 3 unique files; Arabic in `Gotu`; hidden desktop audio       | **No (E2/E3 missing)**          |
| `raabta`            | Low      | —                     | —                       | 5 unique files; Arabic in `Gotu`; 58 lanterns                | **No (E2/E3 missing)**          |
| `beach`             | Low–Med  | —                     | —                       | 64 lanterns + 3-up SlideShow + window display                | Yes                             |
| `laavan`            | Low–Med  | —                     | **`499px`** text        | 64 lanterns; preserve Gurmukhi in `Gotu` fallback            | Yes                             |
| `thalassa`          | Low–Med  | —                     | **`499px`** text        | 64 lanterns; overlapping ~0.3em names; mobile footer clip    | **No (E2/E3 missing)**          |
| `ayodhya`           | **High** | `useIsStaticRenderer` | —                       | **WebGL2 Warp shader** (`warp.js`); 3D room; envelope reveal | Yes                             |
| `mountain`          | Med      | —                     | —                       | 12 idle loops; 1002° medallions; Lenis 3.0s; 60 MB           | **Partial (`scroll/390` only)** |
| `whimsical`         | Med      | —                     | —                       | 16 idle loops; 1002° medallions; Lenis 3.0s; 54 MB           | **No (E2/E3 missing)**          |
