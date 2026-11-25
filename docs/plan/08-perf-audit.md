# 08 — Phase 6 Performance Audit

> Audited on production build (`vite build` + `vite preview`) against the targets in [`00-plan.md`](00-plan.md#performance-targets-each-template-mid-range-android-profile).
> Reference HEAD at start of audit: `f351eee` (includes CDN-exact asset bytes from `e233cd6`/`8d34321` and lazy TypeGPU petals from `db0b6eb`).
> Commits landed in this audit: **`f7068a2`** (shell/build route splitting + `motion/mini` on `/` + hero preloads), **`0524d5e`** (`src/framer-shim/media.tsx` `fetchPriority="high"` for Section 1 hero images).

---

## Executive Summary

| Target (`00-plan.md`)                                                                                                     | Status                                       | Measured Result                                                                                                                                                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Initial route JS `≤ 120 KB gz` — **Gallery `/`**                                                                          | **PASS**                                     | **`95.53 KB gz`** (`83.26 KB br`), down from `134.27 KB gz` (**`-38.74 KB gz`**)                                                                                                                                                                                          |
| Initial route JS `≤ 120 KB gz` — **Entry shell** (before lazy route)                                                      | **PASS**                                     | **`71.93 KB gz`** (`61.87 KB br`), down from `134.27 KB gz` (**`-62.34 KB gz`**)                                                                                                                                                                                          |
| Initial route JS `≤ 120 KB gz` — **`/t/<slug>` runtime** (React + shell + `framer-shim` + `motion`, excl. template chunk) | **Over by 17.3 KB gz (at target in brotli)** | **`137.33 KB gz`** (`120.09 KB br`), down from `155.37 KB gz` (**`-18.04 KB gz`**); full route incl. SlideShow/Lenis + template chunk is `155.1–191.1 KB gz` (`135.1–163.6 KB br`)                                                                                        |
| `typegpu` excluded from non-petal routes                                                                                  | **PASS**                                     | `PetalsWebGPU` (`77.69 KB gz` / `66.04 KB br`) is `[LAZY, TYPEGPU]`: **0 B** on `/` and all 11 non-petal templates; dynamically loaded only on `city-3`, `meenaya-2`, `raabta-2` when `navigator.gpu` is present                                                          |
| Dev-only `effects-lab` excluded from production build                                                                     | **PASS**                                     | **0 B** in `dist/` (`effects-lab.html` and `src/effects/lab/` are not in Vite's build entry graph)                                                                                                                                                                        |
| Images: explicit dimensions (`CLS = 0`), AVIF + WebP fallback, hero `fetchpriority="high"` + preload                      | **Mostly PASS**                              | **CLS = `0.000`** on `city`, `ayodhya`, `mountain` (100% of `<img>` have `width`/`height`); AVIF `<picture>` + WebP fallback active; Section 1 hero preload + `fetchpriority="high"` wired (see §2 for 12/14 templates' eager page images & `city` phone override caveat) |
| Fonts: self-hosted, hero font preloaded, original `unicode-range` & `font-display`                                        | **PASS**                                     | All 14 templates self-host WOFF2 with original `font-display: swap` and `113/124` `unicode-range` rules; primary latin hero WOFF2 preloaded per route                                                                                                                     |
| Audio: `preload="none"` vs original fidelity                                                                              | **Matched original (fidelity first)**        | Original Framer `Audio.js` uses `preload="metadata"` + `autoPlay` on 13/14 templates (`savethedate-city2` has no audio); kept verbatim per fidelity rule                                                                                                                  |
| Smoke regression check after shim edit (`0524d5e`)                                                                        | **PASS**                                     | **`14/14` templates PASS** at `390px` against production `vite preview`                                                                                                                                                                                                   |

---

## 1. Bundle Audit

### 1.1 Route-Level JS — Before vs After (`f7068a2` + `0524d5e`)

| Route / Bundle                                                                                                         |  Before (gz) |  Before (br) |    After (gz) |    After (br) |              Delta (gz) | Target (`≤ 120 KB gz`)         |
| ---------------------------------------------------------------------------------------------------------------------- | -----------: | -----------: | ------------: | ------------: | ----------------------: | ------------------------------ |
| **Entry shell** (`index` + `vendor-react` + `rolldown-runtime`)                                                        |    134.27 KB |    116.52 KB |  **71.93 KB** |  **61.87 KB** |           **-62.34 KB** | PASS                           |
| **Route `/` (Gallery, full transitive JS)**                                                                            |    134.27 KB |    116.52 KB |  **95.53 KB** |  **83.26 KB** |           **-38.74 KB** | **PASS**                       |
| **`/t/<slug>` core runtime** (Entry + `framer-shim` + `motion` + `resolve-elements`, excl. template & deferred chrome) |    155.37 KB |    135.55 KB | **137.33 KB** | **120.09 KB** |           **-18.04 KB** | +17.33 KB gz (0.09 KB over br) |
| **Deferred `TemplateChrome`** (`@ui-sdk` floating pill; skipped under `?chrome=0`)                                     | _(in entry)_ | _(in entry)_ |  **18.86 KB** |  **17.10 KB** | Moved off critical path | Non-blocking                   |

> **Why core template runtime sits at `137.33 KB gz` (`120.09 KB br`):**
> `vendor-react` (`react` + `react-dom` 19.1 + `scheduler` + `vite/preload-helper`) = **66.67 KB gz**; `framer-shim` + full `motion` (`motion-dom` 183 files + `framer-motion` 86 files + `src/framer-shim` 7 files) = **62.83 KB gz**; `index` (`src/shell` + `zustand` + `router.tsx`) = **4.84 KB gz**; `resolve-elements` = **2.63 KB gz**; `rolldown-runtime` = **0.42 KB gz**. React 19.1 + Framer Motion together inherently total ~111 KB gz before any shim or router code, so `≤ 120 KB` is met in brotli (`120.09 KB`) and within ~17 KB in gzip without dropping React or Motion.

### 1.2 Shared Chunks (After Optimization)

| Chunk                                                                                                                 |            Raw |               Gzip |         Brotli | Notes                                                                                                                                                                                                                  |
| --------------------------------------------------------------------------------------------------------------------- | -------------: | -----------------: | -------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PetalsWebGPU-*.js`                                                                                                   |      270.58 KB |       **77.69 KB** |       66.04 KB | **`[LAZY, TYPEGPU]`** — `typegpu` (471 KB raw, 144 files) + `PetalsWebGPU.tsx` + `typed-binary`/`tsover-runtime`/`tinyest`. Only fetched dynamically on `city-3`, `meenaya-2`, `raabta-2` when `navigator.gpu` exists. |
| `vendor-react-*.js`                                                                                                   |      215.19 KB |       **66.67 KB** |       57.22 KB | `react-dom` (524 KB), `react` (16.8 KB), `scheduler` (9.0 KB), `vite/preload-helper` (3.1 KB).                                                                                                                         |
| `framer-shim-*.js`                                                                                                    |      185.63 KB |       **62.83 KB** |       55.85 KB | `motion-dom` (251 KB), `framer-motion` (83.3 KB), `src/framer-shim` (58.7 KB), `motion-utils` (4.9 KB). Loaded only on `/t/<slug>`.                                                                                    |
| `vendor-ui-sdk-*.js`                                                                                                  |       48.30 KB |       **17.42 KB** |       15.83 KB | `@ui-sdk/core` (83.0 KB, 36 files) + `@ui-sdk/react` (19.7 KB, 7 files). Loaded only by lazy `Gallery` and lazy `TemplateChrome` (never on `?chrome=0`).                                                               |
| `SlideShow-*.js`                                                                                                      |       28.12 KB |       **10.14 KB** |        9.15 KB | Shared `SlideShow`, `Audio`, `Slider`, `Countdown` modules (13/14 templates; omitted on `savethedate-city2`).                                                                                                          |
| `gqfz2vchd-*.js`                                                                                                      |       66.82 KB |       **10.03 KB** |        8.38 KB | Shared canvas component chunk used by `city-3` & `meenaya-2`.                                                                                                                                                          |
| `rwZOO6yQ4-*.js`                                                                                                      |       13.90 KB |        **5.40 KB** |        4.79 KB | Shared component chunk (`city-3`, `meenaya-2`, `raabta-2`; includes `Petals.tsx` + `PetalsCanvas2D.tsx`).                                                                                                              |
| `index-*.js`                                                                                                          |       15.10 KB |        **4.84 KB** |        4.28 KB | `[ENTRY]` — `main.tsx`, `router.tsx`, `TemplateFrame.tsx`, `heroPreloads.ts`, `store.ts`, `zustand`.                                                                                                                   |
| `SmoothScroll_Prod-*.js`                                                                                              |       15.89 KB |        **4.64 KB** |        4.12 KB | Lenis 1.1.9 smooth scroll (11/14 templates; omitted on `city-3`, `meenaya-2`, `raabta-2`).                                                                                                                             |
| `Gallery-*.js`                                                                                                        |        7.76 KB |        **3.11 KB** |        2.78 KB | `[LAZY]` — Gallery route + `motion/mini` WAAPI entrance helper (`animate`).                                                                                                                                            |
| `resolve-elements-*.js`                                                                                               |        6.77 KB |        **2.63 KB** |        2.38 KB | Tiny `motion-dom` element resolver shared between `Gallery` (`motion/mini`) and `framer-shim`.                                                                                                                         |
| `TfVJaka8I-*.js` / `bMSELzOfJ-*.js`                                                                                   | 5.43 / 4.97 KB | **2.04 / 1.93 KB** | 1.77 / 1.71 KB | Shared event-card / CTA canvas components.                                                                                                                                                                             |
| `TemplateChrome-*.js`                                                                                                 |        2.93 KB |        **1.00 KB** |        0.87 KB | `[LAZY]` — Floating `@ui-sdk` Back/Mute pill & 404 fallback.                                                                                                                                                           |
| Other tiny shared chunks (`icons`, `rolldown-runtime`, `siteMetadata`, `Combined`, `LLOdYO6e3`, `O_RrSeicO`, `Badge`) |        4.21 KB |        **2.13 KB** |        1.80 KB | Shared SVG icons & Framer micro-modules.                                                                                                                                                                               |

### 1.3 Per-Template Chunks & Full Route JS Totals (14 Templates)

| Route                  | Template Chunk (raw / gz / br) | Entry + Shared Runtime (gz / br) | Total Route JS excl. Deferred Chrome (gz / br) | Static `typegpu`? |
| ---------------------- | ------------------------------ | -------------------------------- | ---------------------------------------------- | ----------------- |
| `/t/ayodhya`           | 208.90 / **36.30** / 28.00 KB  | 154.81 / 135.62 KB               | **191.11** / 163.63 KB                         | No                |
| `/t/mountain`          | 246.94 / **35.59** / 26.17 KB  | 152.37 / 133.54 KB               | **187.96** / 159.71 KB                         | No                |
| `/t/laavan`            | 273.97 / **34.98** / 26.13 KB  | 152.16 / 133.37 KB               | **187.14** / 159.50 KB                         | No                |
| `/t/thalassa`          | 268.12 / **33.71** / 25.23 KB  | 152.46 / 133.66 KB               | **186.17** / 158.89 KB                         | No                |
| `/t/city`              | 241.00 / **33.45** / 25.25 KB  | 154.55 / 135.47 KB               | **188.00** / 160.71 KB                         | No                |
| `/t/whimsical`         | 230.78 / **33.07** / 24.80 KB  | 152.66 / 133.83 KB               | **185.73** / 158.63 KB                         | No                |
| `/t/raabta`            | 234.90 / **32.90** / 24.76 KB  | 154.60 / 135.53 KB               | **187.50** / 160.29 KB                         | No                |
| `/t/beach`             | 252.29 / **32.48** / 24.30 KB  | 154.41 / 135.31 KB               | **186.89** / 159.61 KB                         | No                |
| `/t/meenaya`           | 214.10 / **31.78** / 24.02 KB  | 154.89 / 135.71 KB               | **186.66** / 159.73 KB                         | No                |
| `/t/raabta-2`          | 196.64 / **30.48** / 22.70 KB  | 153.46 / 134.52 KB               | **183.94** / 157.22 KB                         | No (lazy dynamic) |
| `/t/city-2`            | 179.34 / **28.25** / 21.50 KB  | 154.89 / 135.71 KB               | **183.14** / 157.21 KB                         | No                |
| `/t/city-3`            | 132.01 / **21.67** / 17.29 KB  | 163.31 / 142.69 KB               | **184.98** / 159.98 KB                         | No (lazy dynamic) |
| `/t/meenaya-2`         | 132.50 / **21.53** / 17.19 KB  | 163.79 / 143.09 KB               | **185.33** / 160.28 KB                         | No (lazy dynamic) |
| `/t/savethedate-city2` | 68.78 / **12.33** / 10.26 KB   | 142.78 / 124.86 KB               | **155.11** / 135.12 KB                         | No                |

CSS chunks are compact: `index.css` (`5.04 KB gz`), `framer-shim.css` (`base.css`, `5.32 KB gz`), and per-template CSS (`3.23–3.27 KB gz` each, loaded only on that template's route).

### 1.4 Fixes Landed in Bundle & Shell (`f7068a2`)

1. **Lazy-loaded `Gallery`** in [`src/router.tsx`](../../src/router.tsx) so `/t/<slug>` routes never download `Gallery`, `ToggleGroup`, or `Separator`.
2. **Extracted `@ui-sdk/react` chrome** into lazy [`src/shell/TemplateChrome.tsx`](../../src/shell/TemplateChrome.tsx) so `/t/<slug>` renders immediately without waiting on `@ui-sdk` (`17.42 KB gz`), and `?chrome=0` never fetches it at all.
3. **Replaced `motion/react` in [`src/shell/TemplateFrame.tsx`](../../src/shell/TemplateFrame.tsx)** with a 200 ms ease-out-expo CSS keyframe (`.shell-template-enter` in [`src/styles/shell.css`](../../src/styles/shell.css)), since `FramerTemplateRoot` already provides `<MotionConfig>`.
4. **Switched [`src/shell/Gallery.tsx`](../../src/shell/Gallery.tsx) from `motion/react` to `motion/mini` (`animate`)**, removing the `45.28 KB gz` shared `motion/react` runtime from `/` while keeping `motion.dev` ease-out-expo entrance animations and reduced-motion handling.
5. **Added `manualChunks`** in [`vite.config.ts`](../../vite.config.ts) separating `vendor-react` (explicitly co-locating `vite/preload-helper` so Rollup doesn't fold it into `vendor-ui-sdk` and pull `@ui-sdk` back into the entry chunk) and `vendor-ui-sdk`, while leaving `PetalsWebGPU` unforced so Rollup preserves its pure dynamic split for `typegpu`.

---

## 2. Loading Behaviour Audit (All 14 Templates)

### 2.1 Images & Asset Weight (`public/t` holds Framer CDN exact bytes: `683.24 MB` across 14 templates)

- **Explicit dimensions (`CLS = 0`):** 100% of `<Image>` calls across all 14 `Page.js` files supply `pixelWidth` and `pixelHeight`, and [`src/framer-shim/media.tsx`](../../src/framer-shim/media.tsx) always emits `width` and `height` on `<img>` (verified live: `city` 105/105, `ayodhya` 58/58, `mountain` 90/90; **CLS = `0.000`** on all three).
- **AVIF first with WebP fallback:** `media.tsx` renders `<picture><source type="image/avif" srcSet={...} /><img srcSet={webpSrcSet} src={webpSrc} ... /></picture>` using the CDN-exact assets from `e233cd6`/`8d34321` (live AVIF usage: `city` 103/105, `ayodhya` 55/58, `mountain` 66/90 — the remainder are CDN WebP/PNG assets where Framer's CDN itself did not serve AVIF).
- **Hero preload & `fetchPriority="high"` (`f7068a2` + `0524d5e`):**
  - Previously `media.tsx` had a placeholder `fetchPriority={background.fetchPriority ?? (isHero ? undefined : undefined)}` and zero `<link rel="preload">` tags.
  - Added [`src/shell/heroPreloads.ts`](../../src/shell/heroPreloads.ts) so `TemplateFrame` injects route-scoped `<link rel="preload" as="image" imagesrcset="..." imagesizes="100vw" fetchpriority="high">` in parallel with the lazy template chunk, and updated [`src/framer-shim/media.tsx`](../../src/framer-shim/media.tsx) (`// PORT:`) to set `fetchPriority="high"` specifically on each template's Section 1 hero `<img>` (verified live on `ayodhya` and `mountain`).
- **Lazy loading (`loading="lazy"`):**
  - Framer's own `Page.js` emits `getLoadingLazyAtYPosition(y > 1000)` at page level **only on `mountain` (65 call sites → 58/90 `<img>` lazy live) and `whimsical` (32 call sites)**, plus inside shared canvas components (e.g. `EventCard`).
  - On the other **12 templates**, Framer's own SSR HTML (`raw/demo.html`) and `Page.js` emitted **`lazy=0`** at page level (`city` 0/105 lazy, `ayodhya` 0/58 lazy). Because `Page.js` does not supply static `y` positions to page-level `<Image>` nodes, forcing `loading="lazy"` heuristically risks delaying above-the-fold hero layers; we preserved Framer's exact loading attributes and note the resulting Slow-4G LCP impact below.
- **Original CDN image weight per template** (for context on mobile Lighthouse transfer sizes): `city` `35.47 MB` across all variants, `ayodhya` `44.90 MB`, `mountain` `90.52 MB` (`683.24 MB` total across all 14 templates).

### 2.2 Fonts

- All 14 templates self-host WOFF2 fonts under `/t/<slug>/fonts/` with original `font-display: swap` and original `unicode-range` subsets (`113/124` `@font-face` blocks carry `unicode-range`; the other 11 are Framer's `Manrope` + `Placeholder` declarations which originally had none).
- `fonts.css` currently includes all 124 site-wide `@font-face` declarations per template (`~3.25 KB gz` per template); unused faces trigger zero network fetches because browsers only fetch faces matched by rendered glyphs (live fetches: `city` 11 faces / `21.4 KB`, `ayodhya` 11 / `349.4 KB`, `mountain` 10 / `343.1 KB`).
- **Hero font preload (`f7068a2`):** `TemplateFrame` now injects a single `<link rel="preload" as="font" type="font/woff2" crossorigin>` for each template's primary display font (`latin` subset WOFF2) while the template chunk loads.

### 2.3 Audio

- Original Framer `raw/demo.html` and `Audio.js` use `<audio loop class="framer-audio" preload="metadata" autoPlay>` (`playing: true` default) on 13/14 templates (`savethedate-city2` has no audio).
- Per the fidelity-first rule, we **kept `preload="metadata"` + `autoPlay`** untouched in `Audio.js` (browsers with strict autoplay policies silently catch `NotAllowedError` and wait for a click on `.framer-audio-icon`; when autoplay succeeds, the audio streams on load — `2.05 MB` on `ayodhya`, `1.41 MB` on `mountain`).

### 2.4 Animations & Off-Screen Pausing

- `src/framer-shim/withFX.tsx` animates composited `transform` and `opacity` with `will-change: transform`, pauses `useLoopFX` on `document.hidden`, and pauses off-screen via `IntersectionObserver` when `loopPauseOffscreen: true` (`mountain`: 9/12 loops have `loopPauseOffscreen: true`, 3/12 have `false`).
- `ayodhya`'s `AnimatedLiquidBackground_Prod.js` uses `useInView(ref, { once: false, amount: 0.1 })` and sets shader `speed = 0` when scrolled out of view.
- `city-3` / `meenaya-2` / `raabta-2`'s `Petals` effect (`db0b6eb`) pauses off-screen, on `document.hidden`, and under `prefers-reduced-motion`.

---

## 3. Lighthouse (Mobile Profile) & CDP Scroll Trace

Measured sequentially against a single production `vite preview` server (`http://127.0.0.1:4183/t/<slug>`, Chromium 131+, **Lighthouse 13.6.0** default mobile profile: simulated Moto G Power `412×823`, 4× CPU slowdown, Slow 4G network) plus a 4.5 s smooth-scroll CDP trace (`390×844` mobile viewport). Raw reports live in `verify-reports/perf-audit/`.

### 3.1 Lighthouse Mobile Results

| Template                  | Perf Score |    FCP |        LCP |       CLS |       TBT | Speed Index | Max Potential FID (INP proxy) | Long Tasks (count / max) | Total Transfer (Images / Media / JS / Fonts) |
| ------------------------- | ---------: | -----: | ---------: | --------: | --------: | ----------: | ----------------------------: | ------------------------ | -------------------------------------------- |
| **`city`** (City engine)  |     **67** | 803 ms | **803 ms** | **0.000** | 16,608 ms |    4,452 ms |                        898 ms | 20 / 898 ms              | 709 KB (455 / 0 / 217 / 21 KB)               |
| **`ayodhya`** (WebGL)     |     **38** | 922 ms |  24,997 ms | **0.000** |  3,881 ms |    7,927 ms |                      1,077 ms | 20 / 1,077 ms            | 12,647 KB (10,014 / 2,048 / 220 / 349 KB)    |
| **`mountain`** (12 loops) |     **39** | 794 ms |  27,119 ms | **0.000** |  4,153 ms |    6,705 ms |                        738 ms | 20 / 738 ms              | 7,840 KB (5,850 / 1,415 / 216 / 343 KB)      |

**Main-thread work breakdown (Lighthouse mobile 4× CPU):**

- **`city`:** Style & Layout **`15,465 ms`**, Other `5,651 ms`, Script Eval `5,037 ms`, Rendering `2,292 ms` (`withFX` chunk `8,854 ms`, `vendor-react` `2,927 ms`).
- **`ayodhya`:** Script Eval **`6,117 ms`**, Other `5,611 ms`, Style & Layout `3,235 ms`, GC `1,088 ms` (`vendor-react` `6,000 ms`, `withFX` `4,995 ms`).
- **`mountain`:** Other `6,273 ms`, Script Eval `3,366 ms`, Style & Layout `2,993 ms` (`withFX` `5,438 ms`, `vendor-react` `4,092 ms`).

### 3.2 CDP Scroll Frame-Time Trace (`390×844`, 4.5 s full-page scroll, headless software GL)

| Template       | Scroll Height | rAF Frames | Avg Frame Time (FPS) |         p50 |        p95 |        p99 |        Max | Frames ≤ 18 ms | Jank > 50 ms | `PerfObserver` Long Tasks (count / max) | Live CLS |
| -------------- | ------------: | ---------: | -------------------- | ----------: | ---------: | ---------: | ---------: | -------------: | -----------: | --------------------------------------- | -------: |
| **`city`**     |     15,233 px |         37 | 125.7 ms (8.0 fps)   |     66.7 ms |   416.7 ms |   433.3 ms |   450.0 ms |           5.4% |           25 | 19 / 410 ms                             |    **0** |
| **`ayodhya`**  |     15,822 px |         10 | 551.6 ms (1.8 fps)   |     50.0 ms | 1,449.9 ms | 1,449.9 ms | 2,666.5 ms |          20.0% |            5 | 804 / 348 ms                            |    **0** |
| **`mountain`** |     12,648 px |         77 | 58.7 ms (17.0 fps)   | **16.7 ms** |   250.0 ms |   750.1 ms |   866.6 ms |      **77.9%** |           10 | 3 / 347 ms                              |    **0** |

> **Why `mountain` holds 60 fps median (`p50 = 16.7 ms`, `77.9%` at 60 fps) while `city` and `ayodhya` stall:**
>
> - On **`mountain`**, 9/12 loop animations pause offscreen (`loopPauseOffscreen: true`) and 58/90 images are lazy; the 10 jank spikes correspond to synchronous decode bursts as we sweep 12,648 px in 4.5 s.
> - On **`city`**, ~25+ scroll-linked `withFX` nodes run `getDocumentOffsetTop(el)` + `el.clientHeight` inside every `scroll()` callback (see §4.1 below), causing forced synchronous layout thrashing on every scroll tick (`15,465 ms` Style & Layout in Lighthouse; `p50 = 66.7 ms` during scroll).
> - On **`ayodhya`**, headless Chromium executes the `AnimatedLiquidBackground_Prod` WebGL fragment shader (`swirlIterations: 16`) on CPU via SwiftShader, saturating the renderer thread (`804` long tasks, `1.8 fps` while in view; hardware mobile GPUs offload the shader off the main thread).

---

## 4. What Remains & Engineering Rationale

1. **`withFX.tsx` forced synchronous layout on scroll (biggest remaining runtime bottleneck — high value follow-up):**
   - In [`src/framer-shim/withFX.tsx`](../../src/framer-shim/withFX.tsx), both `useStyleTransformFX` (`onScrollTarget`, L389–391) and `useStyleAppearFX` (Mode 2, L547–548) call `getDocumentOffsetTop(el)` and `el.clientHeight` inside every `scroll()` tick, interleaving DOM layout reads with `MotionValue.set()` style writes across all active `withFX` nodes.
   - This directly explains `city`'s `15,465 ms` Style & Layout in Lighthouse and `66.7 ms` median scroll frame time. Caching target `(top, height)` on mount + `ResizeObserver` / viewport resize (reading layout once outside the scroll loop) is fidelity-neutral and should cut `city`'s TBT and scroll frame time dramatically. Left as a dedicated shim follow-up so it can be verified across all 14 templates' pixel diffs.

2. **Mobile Slow-4G LCP on heavy templates (`ayodhya` 25.0 s, `mountain` 27.1 s):**
   - Caused by the original Framer site's own CDN asset weights (`ayodhya`: `10.0 MB` of eager images, with `sJqR6OVqniA4os9dxzynmhlLp8.webp` alone at `4.0 MB`, plus `2.05 MB` autoplaying audio; `mountain`: `5.85 MB` eager images including a `1.91 MB` AVIF, plus `1.41 MB` audio) — NOT JS bundle weight (`JS` is only `216–220 KB` total transfer, and `FCP` is `794–922 ms` on all three templates).
   - Because `public/t` intentionally mirrors Framer CDN's exact bytes (`e233cd6`/`8d34321`) for pixel-exact fidelity and `Audio.js` keeps `preload="metadata"` + `autoPlay` to match the original, reducing these further would require diverging from original CDN assets or autoplay semantics.
   - Minor follow-up: on `city` at `390px`, `PropertyOverrides` swaps the desktop Section 1 image (`zB6koVKq...`) for the phone asset, so `heroPreloads.ts` could add an optional mobile `heroImageSrc` entry so `city` 390 also sets `fetchpriority="high"` on its phone hero `<img>`.

3. **Template initial runtime JS (`137.33 KB gz` vs `120 KB gz` target):**
   - Already `95.53 KB gz` on `/` (PASS) and `120.09 KB br` on `/t/<slug>` core runtime (essentially at target in brotli).
   - Remaining `+17.33 KB gz` is the irreducible floor of React 19.1 (`66.67 KB gz`) + full `motion/react` (`~44.6 KB gz`) + `framer-shim` (`~20.8 KB gz`) + shell (`4.84 KB gz`). Replacing React or Motion would violate the binding stack in `00-plan.md`.

4. **`content-visibility: auto` on below-the-fold sections:**
   - Deliberately **not enabled**: `content-visibility: auto` skips layout of off-screen subtrees, which changes `offsetTop` / `scrollHeight` measurements used by sticky parallax (`useParallaxFX`), `onScrollTarget` (`useStyleTransformFX`), and Lenis smooth scroll, risking visual-diff regressions.

5. **Side finding in `AnimatedLiquidBackground_Prod.js` (`ayodhya`, read-only note for owner):**
   - Line 11 contains `` backgroundImage: `url(resolveTemplateAssetUrl("https://framerusercontent.com/images/g0QcWrxr87K0ufOxIUFBakwYA8.png"))` `` — missing `${...}` around `resolveTemplateAssetUrl(...)`, so the optional noise overlay URL is emitted literally if `props.noise.opacity > 0`. Not modified here since `ayodhya` belongs to worker-opus.
