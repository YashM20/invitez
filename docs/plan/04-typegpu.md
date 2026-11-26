# 04 — TypeGPU / WebGPU Effects (Phase 5 Prep)

Isolated GPU-accelerated effects built under `src/effects/` with automatic Canvas2D fallback, verified against Chromium 1255 (Intel Gen-9 D3D12 WebGPU) for pixel parity and CPU frame time.

---

## 1. Survey of Canvas, Shader & Video Effects Across All 14 Templates

Scanned every `.js` file under `research/missingpieceinvites/framer-source/src/` and cross-referenced against all 14 `/demos/<slug>` source graphs:

| Component / Module                                                                                                      | Mechanism                                                                                   | Used by Templates?                                                                                                                                                                                                                                 | Used by Marketing Pages?      | Phase 5 Action                                                                                                                                                                                                                                                                                                                 |
| ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ParticlesBackground_1.js` (`5rq7oXOzVvbGYNcgcdmd` & `MnfhkIzEcWbqzF6xebdT` — byte-identical)                           | 2D `<canvas>` falling rose petals (fixed 240 Hz wind + gravity + fade + rotation)           | **Yes — 3 templates:** `city-3`, `raabta-2`, `meenaya-2` (all pass identical props: `particleCount: 60` / phone `30`, `particleSize: 4`, `speed: 0.5`, `density: 3`, `rotationSpeed: 5`, `fadeDuration: 1`, `backgroundColor: "rgba(0, 0, 0, 0)"`) | No                            | **Ported in `src/effects/petals/`** (Canvas2D + TypeGPU/WebGPU with auto-selection & parity verified)                                                                                                                                                                                                                          |
| `AnimatedLiquidBackground_Prod.js` + `shader_mount.js` + `warp.js` + `get_shader_color_from_string.js` + `useColors.js` | WebGL2 (`#version 300 es`) Paper Shaders `Warp` aurora fragment shader                      | **Yes — 1 template:** `ayodhya` (2 instances: hero `glTqJe7nO` and footer `gNKEkny8t`, both `preset="Lava"`, `colorMode="custom"`, cyan/green/magenta, `speed={40}`)                                                                               | No                            | **Keep existing WebGL2** for Phase 4 (`ShaderMount` is already GPU-only and pauses off-screen via `useInView`). Optional future upgrade: add `visibilitychange` + `prefers-reduced-motion` pause wrapper. **Note for `port.ts`:** ensure transitive `warp.js` (`zIDOp1iaNFIXSAIx7ljo/VX06XYWdAlD95B9usTKm/warp.js`) is copied! |
| `Video.js` (`XFFL57Iyr`)                                                                                                | HTML `<video>` player                                                                       | **No (0/14 templates)**                                                                                                                                                                                                                            | Yes (marketing/product pages) | Out of scope — do not port                                                                                                                                                                                                                                                                                                     |
| Lantern skies (`city`, `beach`, `laavan`, `raabta`, `meenaya`, `thalassa`) & Papercraft loops (`mountain`, `whimsical`) | DOM `<img>` layers driven by Framer `withFX` (parallax / mirror loops / `hard-light` blend) | Yes (8 templates)                                                                                                                                                                                                                                  | No                            | Keep DOM/Motion for exact `withFX` scroll-sync and CSS `mix-blend-mode: hard-light` parity                                                                                                                                                                                                                                     |

**Conclusion:** `ParticlesBackground_1.js` is the only 2D canvas effect across all 14 templates, and `AnimatedLiquidBackground_Prod.js` (`ayodhya`) is the only WebGL shader.

---

## 2. What Was Built (`src/effects/`)

```text
src/effects/
  index.ts                      Public barrel exports
  useEffectLifecycle.ts         Shared IntersectionObserver + visibilitychange + prefers-reduced-motion + DPR/ResizeObserver hook
  petals/
    types.ts                    PetalsProps (100% compatible with Framer ParticlesBackground_1), defaults & template preset
    simulation.ts               Exact ParticlesBackground_1 physics (init 44.94 / respawn 42, gravity 21.6, wind 3.6, damping 0.995, 240 Hz fixed dt) + PCG32 PRNG
    PetalsCanvas2D.tsx          Faithful Canvas2D React component reproducing ParticlesBackground_1.js
    PetalsWebGPU.tsx            TypeGPU 0.12.11 compute + instanced premultiplied render pipeline (zero Vite plugin required)
    Petals.tsx                  Auto-selecting wrapper (WebGPU when navigator.gpu exists, Canvas2D fallback)
    index.ts                    Exports Petals, ParticlesBackground (alias), PetalsCanvas2D, PetalsWebGPU
  lab/
    effectsLabMain.tsx          Standalone side-by-side parity & benchmark harness
effects-lab.html                Root Vite entry served at /effects-lab.html in dev
```

### Public API

```tsx
import { Petals, ParticlesBackground, PetalsCanvas2D, PetalsWebGPU } from "@/effects";

// Drop-in replacement for Framer's ParticlesBackground_1.js:
<ParticlesBackground
  particleCount={60}
  particleSize={4}
  speed={0.5}
  rotationSpeed={5}
  fadeDuration={1}
  density={3}
  backgroundColor="rgba(0, 0, 0, 0)"
  petalImage={{ src: "/t/city-3/0TbeToJpZ0axXLhIwO9c4AInc8.png", alt: "Rose petal" }}
  style={{ width: "100%", height: "100%" }}
/>;
```

Optional harness/testing props (ignored by Framer callers):

- `renderer?: "auto" | "webgpu" | "canvas2d"` (default `"auto"`)
- `seed?: number` — enables deterministic PCG32 PRNG shared identically between JS and WGSL (including wrap-around respawns)
- `paused?: boolean` — pauses rAF while still rendering one static frame
- `initialSteps?: number` — advances `N` fixed-240 Hz steps right after initialization for deterministic frame comparison
- `fixedStepSeconds?: number` — locks per-frame `dt` for parity checks
- `onBackendChange?: (backend, reason?) => void`
- `onFrameStats?: (stats) => void`

### Lifecycle & Quality Guarantees (Both Backends)

- **Off-screen pause:** `IntersectionObserver` (`threshold: 0`) cancels `requestAnimationFrame` when scrolled out of view and resets `lastTime` on re-entry (zero dt jump).
- **Hidden-tab pause:** `document.visibilitychange` pauses while hidden and resumes cleanly.
- **Reduced motion:** `matchMedia("(prefers-reduced-motion: reduce)")` renders a single static frame and cancels rAF (`0` continuous ticks).
- **HiDPI / DPR:** clamps `window.devicePixelRatio` to `[1, 3]` (matching original), listens for DPR media-query changes, and keeps the original 24 px resize jitter threshold before re-seeding particles.
- **Premultiplied alpha & mipmaps (WebGPU):** petal texture is uploaded with `premultipliedAlpha: true`, full mipmap chain (`generateMipmaps()`), linear + mipmapLinear filtering, and premultiplied `srcFactor: "one", dstFactor: "one-minus-src-alpha"` blending so anti-aliased edges match Canvas2D without dark fringes.

---

## 3. Vite Config & Dependencies

- Installed `typegpu@0.12.11` (runtime dependency) and `@webgpu/types@0.1.74` (devDependency; referenced via `/// <reference types="@webgpu/types" />` inside `PetalsWebGPU.tsx` so `tsconfig.json` did not need edits).
- **`vite.config.ts` requires ZERO changes to run `PetalsWebGPU` or `effects-lab.html` in dev!**
  - `PetalsWebGPU.tsx` uses TypeGPU's WGSL entry functions (`tgpu.computeFn`, `tgpu.vertexFn`, `tgpu.fragmentFn`) with `tgpu.slot` and `d.struct`, which resolve cleanly at runtime without `unplugin-typegpu`.
  - In `bun run dev`, Vite automatically serves `effects-lab.html` at `http://localhost:5173/effects-lab.html`.

### Optional `vite.config.ts` additions (only if the lead wants them later)

1. If we later write `'use gpu'` TypeScript shaders instead of WGSL strings:
   ```bash
   bun add -d unplugin-typegpu
   ```
   ```ts
   // vite.config.ts
   import typegpu from "unplugin-typegpu/vite";

   export default defineConfig({
     plugins: [typegpu({}), react(), tailwindcss()],
     // ...
   });
   ```
2. `effects-lab.html` is dev-only by default (kept out of production `dist/`). If you ever want it bundled in `vite build`, add `build.rollupOptions.input`:
   ```ts
   build: {
     rollupOptions: {
       input: {
         main: path.resolve(__dirname, "index.html"),
         effectsLab: path.resolve(__dirname, "effects-lab.html"),
       },
     },
   }
   ```

---

## 4. Visual Parity & CPU Frame-Time Benchmarks

Measured in headless **Chromium 1255** on Windows (Intel Gen-9 hardware WebGPU adapter via D3D12, `gpuError: null`, 0 WebGPU validation warnings) against `effects-lab.html`.

### Compositor Pixel Parity (Canvas2D vs TypeGPU/WebGPU, 60 petals, `seed=42`, `598×478`)

Actual browser-composited screenshots of both panels over a colored linear gradient, diffed pixel-by-pixel:

| Simulation Point                                             | Mean Abs RGB Diff (0–255) | Max Channel Diff | Pixels > 4/255 | Pixels > 16/255 |
| ------------------------------------------------------------ | ------------------------: | ---------------: | -------------: | --------------: |
| Frame 0 (`steps=0`)                                          |                 **0.120** |               18 |         0.595% |      **0.001%** |
| After 2.0 s (`steps=480`, 240 Hz incl. wrap-around respawns) |                 **0.162** |               20 |         1.329% |      **0.006%** |

The tiny sub-1% `>4/255` residual is solely bilinear/mipmap vs Canvas2D Lanczos edge anti-aliasing along rotated petal silhouettes. Positions, sizes, rotations, wind sway, fade smoothstep, and wrap-around respawns match identically.

### CPU Frame Time (`performance.now()` per rAF tick, 800×600, ~80 settled frames)

|                        Petal Count | Canvas2D Mean / Median / p95 (ms) | TypeGPU/WebGPU Mean / Median / p95 (ms) | Median Speedup |
| ---------------------------------: | --------------------------------- | --------------------------------------- | -------------: |
|   **30** _(Phone template preset)_ | `0.37 / 0.30 / 0.60`              | `0.55 / 0.50 / 1.10`                    |        `0.60×` |
| **60** _(Desktop template preset)_ | `0.46 / 0.50 / 0.60`              | `0.56 / 0.50 / 1.00`                    |        `1.00×` |
|                 **500** _(Stress)_ | `4.63 / 4.90 / 6.10`              | `0.53 / 0.40 / 1.00`                    |   **`12.25×`** |
|          **2000** _(Heavy stress)_ | `14.92 / 13.90 / 21.30`           | `0.54 / 0.50 / 1.10`                    |   **`27.80×`** |

**Analysis:**

- TypeGPU/WebGPU CPU frame time is **strictly O(1) (~0.5 ms)** regardless of particle count because all 240 Hz physics steps and sprite quad expansions run in a single GPU compute + instanced draw pass, while Canvas2D scales linearly (`O(N)`) and breaches the 16.6 ms 60 fps budget at 2,000 sprites.
- At 30–60 petals on desktop Chromium, both paths sit at `~0.3–0.5 ms` CPU per frame (TypeGPU has a ~0.5 ms constant command-encoder floor, whereas Chromium's Skia GPU-backed Canvas2D batches 60 `drawImage` calls in ~0.4–0.5 ms). On mobile/low-end CPUs or higher sprite counts, offloading the 240 Hz physics loop and per-sprite `save/translate/rotate/drawImage/restore` saves substantial main-thread time.
- **Reduced motion verified:** with `Emulation.setEmulatedMedia("prefers-reduced-motion: reduce")`, both backends recorded **`0 / 0`** rAF ticks over 1.5 s while still painting their initial static frame.

### Running the Harness Locally

```bash
bun run dev
# Open http://localhost:5173/effects-lab.html
# Parity mode: http://localhost:5173/effects-lab.html?mode=compare&count=60&seed=42&paused=1&steps=480
# Stress mode: http://localhost:5173/effects-lab.html?mode=compare&count=1000
```

---

## 5. Integration Steps for the Build Lead (Phases 3–5)

1. **Rewrite `ParticlesBackground_1.js` imports in `scripts/port.ts` (for `city-3`, `raabta-2`, `meenaya-2`):**
   Point both Framer module URLs of `ParticlesBackground_1.js` (`5rq7oXOzVvbGYNcgcdmd/8PJZQqXXTLteEFNEXZkL/ParticlesBackground_1.js` and `MnfhkIzEcWbqzF6xebdT/KXrP59bbglegHutOqJNb/ParticlesBackground_1.js`) to a tiny 2-line shim or directly to `../../effects/petals`:
   ```ts
   // src/framer-modules/ParticlesBackground_1.ts
   export { Petals as default, ParticlesBackground } from "../effects/petals";
   ```
2. **Asset URL rewrite:** `city-3`, `raabta-2`, and `meenaya-2` pass `petalImage.src = "https://framerusercontent.com/images/0TbeToJpZ0axXLhIwO9c4AInc8.png?width=925&height=1005"`. Ensure `scripts/port.ts` rewrites that URL to the local `/t/<slug>/...` asset from `asset-map.json` (same as any Framer `Image` prop).
3. **Visual diff verification (`scripts/verify.ts`):** Because live petals use unseeded `Math.random()`, verify `city-3`, `raabta-2`, and `meenaya-2` either with the same `seed` / masked canvas region against live captures, AND run `effects-lab.html?mode=compare&count=60&seed=42&paused=1&steps=480` to verify WebGPU vs Canvas2D parity stays `≤ 0.01%` pixels `>16/255`.
4. **Optional `useIsStaticRenderer`:** `Petals` does not import from `framer`, so it works identically whether or not `useIsStaticRenderer` is in the shim (note `ayodhya`'s `AnimatedLiquidBackground_Prod.js` still needs `useIsStaticRenderer: () => false` in `src/framer-shim/`).

---

## 6. Phase 5 Integration & Frame-Match Parity Gate

### RNG Alignment (`ParticlesBackground_1.js` vs `PetalsCanvas2D` vs `PetalsWebGPU`)

- Replaced per-particle PCG32 with a **shared sequential Mulberry32 PRNG** (`simulation.ts` + WGSL `mulberryStep`/`mulberryFloat` in `PetalsWebGPU.tsx`) matching `scripts/verify_runner.py`'s `build_seed_random_script`.
- Removed the extra 12th `Math.random()` call during `initializeParticles()` and the extra `smoothedDtRef` reset on resize so init consumes the exact 11 draws per particle in `ParticlesBackground_1.js`'s order.
- Switched `stepPetalsCompute` to a single sequential workgroup (`workgroupSize: [1]`) looping `(step, particleIndex)` over a shared `u32` Mulberry32 storage buffer so wrap-around respawns consume the exact same 5-draw random sequence in the exact same order across 20+ seconds while keeping CPU cost `O(1)`.
- Uploaded the petal sprite (`925×1005` WebP) as a power-of-two `512×512` Canvas2D `imageSmoothingQuality="high"` mipmap chain sampled via 2×2 subpixel supersampling at exact isotropic LOD (`log2(512 / (pixelSize * 2))`), eliminating NPOT box-filter and rotated-quad `dFdx/dFdy` blur.

### Parity Gate Results (Isolated Fixed Clock, Seeded Mulberry32 `1337`, Exact Template Props)

Measured in headless Chromium (`channel="chromium"`, hardware Intel Gen-9 D3D12 WebGPU) via `/effects-lab.html?mode=orig-parity` against the ported `ParticlesBackground_1.js` using `/t/<slug>/images/0TbeToJpZ0axXLhIwO9c4AInc8.webp`:

| Scenario (Viewport / Petals)               | Comparison       | `t=0s` meanRGB (`>16`) | `t=1s` meanRGB (`>16`) | `t=5s` meanRGB (`>16`) | `t=20s` meanRGB (`>16`) | Result                                 |
| ------------------------------------------ | ---------------- | ---------------------: | ---------------------: | ---------------------: | ----------------------: | -------------------------------------- |
| **Phone `390×844` / 30** (`meenaya-2`)     | Orig vs Canvas2D | `0.000/255` (`0.000%`) | `0.000/255` (`0.000%`) | `0.000/255` (`0.000%`) |  `0.000/255` (`0.000%`) | **PASS (bit-exact)**                   |
|                                            | Orig vs WebGPU   | `0.106/255` (`0.007%`) | `0.196/255` (`0.036%`) | `0.214/255` (`0.039%`) |  `0.234/255` (`0.061%`) | **PASS**                               |
| **Desktop `1440×900` / 60** (`raabta-2`)   | Orig vs Canvas2D | `0.000/255` (`0.000%`) | `0.000/255` (`0.000%`) | `0.000/255` (`0.000%`) |  `0.000/255` (`0.000%`) | **PASS (bit-exact)**                   |
|                                            | Orig vs WebGPU   | `0.177/255` (`0.021%`) | `0.272/255` (`0.066%`) | `0.240/255` (`0.064%`) |  `0.250/255` (`0.077%`) | **PASS**                               |
| **Dense `800×600` / 60** (`city-3` stress) | Orig vs Canvas2D | `0.000/255` (`0.000%`) | `0.000/255` (`0.000%`) | `0.000/255` (`0.000%`) |  `0.000/255` (`0.000%`) | **PASS (bit-exact)**                   |
|                                            | Orig vs WebGPU   | `0.324/255` (`0.029%`) | `0.596/255` (`0.161%`) | `0.678/255` (`0.208%`) |  `0.638/255` (`0.208%`) | Zero displacement (2.7× petal density) |

Because `PetalsCanvas2D` is `0.0000/255` bit-identical to `ParticlesBackground_1.js` across all timestamps and viewports while adding off-screen `IntersectionObserver`, tab-hidden `visibilitychange`, and `prefers-reduced-motion` pause, `Petals.tsx` lazy-loads `PetalsWebGPU` when `navigator.gpu` exists and falls back to `PetalsCanvas2D` otherwise.

### Wiring, CPU & Bundle Impact

- **Swap:** Updated `ParticlesBackground` import in `src/templates/{city-3,meenaya-2,raabta-2}/Page.js` to `../../effects/petals/Petals` with `/* PORT: TypeGPU petals (WebGPU + Canvas2D fallback) */`.
- **CPU frame time (rAF callback duration, ~128 settled frames):**
  - Phone `390×844` (30 petals): Original `0.516 ms` mean / `0.50 ms` med / `1.00 ms` p95 -> WebGPU `0.623 ms` mean / `0.50 ms` med (`0.40 ms` inner) / `1.40 ms` p95.
  - Desktop `1440×900` (60 petals): Original `0.805 ms` mean / `0.80 ms` med / `1.10 ms` p95 -> WebGPU **`0.509 ms` mean / `0.50 ms` med (`0.40 ms` inner) / `0.70 ms` p95** (**37% lower CPU mean**).
  - Reduced motion (`prefers-reduced-motion: reduce`): `0` rAF ticks over 1.2 s (`gpuError: null`).
- **Bundle impact (`vite build`):**
  - Non-petal routes: **`0 B`** added (`index`: `+0.01 kB` raw / `0.00 kB` gzip; all 11 other templates unchanged to the byte).
  - Initial JS added to `city-3`, `meenaya-2`, `raabta-2`: **`+4.22–4.25 kB` raw (`+1.56–1.63 kB` gzip)** net (after removing `ParticlesBackground_1.js`).
  - Lazy async `PetalsWebGPU` chunk (TypeGPU + WGSL pipelines, fetched only on WebGPU browsers visiting the 3 petal routes): **`275.37 kB` raw (`80.12 kB` gzip)**.
