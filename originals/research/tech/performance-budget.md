# Performance budgets and measurement — originals/

Status: research proposal, 2026-11-27. Targets an **Indian mid-range Android on 4G**. Baseline reference: the repo's own audit ([`docs/plan/08-perf-audit.md`](../../../docs/plan/08-perf-audit.md)), which used **Lighthouse 13.6.0 default mobile profile (simulated Moto G Power 412×823, 4× CPU slowdown, Slow 4G)** plus a CDP 4.5 s scroll trace at 390×844. We keep that exact profile so numbers are comparable with the recreations.

Items marked **(unverified)** need confirmation in the spike. Slow-4G constants (≈ 1.6 Mbit/s down, 150 ms RTT) are from memory of Lighthouse's defaults; read them from the report's environment block before quoting them.

## 1. Why these numbers

- Core Web Vitals "good" thresholds at the 75th percentile: **LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1** (web.dev). Poor: 4 s, 500 ms, 0.25.
- PageSpeed Insights lab runs emulate a mid-tier phone on a throttled mobile network; Lighthouse reports INP but does not put it in the performance score, so INP gets its own gate here.
- Invitations are opened from a WhatsApp tap: cold cache, one-shot visit, often on congested 4G or battery saver. There is no "second page view" to amortise a heavy first load. The budgets therefore bound the **first-visit cost**, not the cached cost.
- 1.6 Mbit/s ≈ 200 KB/s. Transfer time and the TCP/TLS round trips (≈ 4 RTT ≈ 0.6 s before the first byte of HTML on a cold connection) leave about 1.9 s for everything the LCP depends on; that is where the per-asset limits below come from.

## 2. Budgets

All numbers are gz/brotli transfer sizes unless noted. "Gate" = the build or `perf` script fails when exceeded.

### 2.1 Core Web Vitals and lab metrics (Lighthouse mobile profile above, production build served with brotli, from a static host)

| Metric                                            | Target                                                                     | Hard limit (gate)                                                      | Notes                                                                                                                                           |
| ------------------------------------------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| LCP                                               | ≤ 1.8 s                                                                    | **≤ 2.5 s**                                                            | LCP element = hero `<img>`/text in static HTML; preloaded                                                                                       |
| FCP                                               | ≤ 1.2 s                                                                    | ≤ 1.8 s                                                                | Static HTML + inlined critical CSS                                                                                                              |
| CLS                                               | 0                                                                          | **≤ 0.02**                                                             | Explicit dimensions on every image and layer box; `contain-intrinsic-size` for deferred sections; `font-display: optional` for decorative fonts |
| INP                                               | ≤ 150 ms                                                                   | **≤ 200 ms**                                                           | Taps use WAAPI/class toggles; no synchronous React render on tap; `scheduler.yield()` in long handlers                                          |
| TBT                                               | ≤ 100 ms                                                                   | ≤ 200 ms                                                               | The recreations were 1.7–16.6 s                                                                                                                 |
| TTI-like (first usable interaction: envelope tap) | ≤ 2.5 s                                                                    | ≤ 3.5 s                                                                | The tap handler must exist by then, so `core.js` is small and early                                                                             |
| Lighthouse performance score                      | ≥ 95                                                                       | ≥ 90                                                                   | Score is a smoke signal; the metrics above are the gates                                                                                        |
| Scroll                                            | 60 fps (p95 frame ≤ 16.7 ms on hardware; ≤ 20 ms in the headless 4× trace) | p95 ≤ 20 ms, no frame > 50 ms except decode bursts < 3 per full scroll | See §4: headless numbers are conservative                                                                                                       |

### 2.2 Bytes and requests (first visit, nothing cached)

| Budget                                              | Target      | Hard limit                                         | Comment                                                                                                                                                                                                          |
| --------------------------------------------------- | ----------- | -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Initial JS (critical path)**                      | ≤ 25 KB gz  | **≤ 80 KB gz**                                     | `core.js` ≤ 8 KB + helper chunks; user's stated aim is ≤ 80 KB. A React SPA would spend ≈ 66 KB on `react`+`react-dom/client` alone **(measured)**, hence static-first ([`architecture.md`](architecture.md) §1) |
| Lazy JS (all islands, effects)                      | ≤ 60 KB gz  | ≤ 120 KB gz                                        | Loaded on visibility or interaction                                                                                                                                                                              |
| Critical CSS (inlined)                              | ≤ 8 KB gz   | ≤ 14 KB gz                                         | Hero + tokens only                                                                                                                                                                                               |
| Total CSS                                           | ≤ 18 KB gz  | ≤ 30 KB gz                                         | Tailwind output counted; per-template `@layer` bundle                                                                                                                                                            |
| HTML (prerendered, incl. inlined JSON config)       | ≤ 30 KB gz  | ≤ 50 KB gz                                         | OG tags in the first 300 KB (WhatsApp reads only that much per Meta docs)                                                                                                                                        |
| **Image bytes above the fold**                      | ≤ 140 KB    | **≤ 180 KB**                                       | Hero art + LCP; one AVIF (or WebP) ≤ 120 KB, rest SVG/CSS                                                                                                                                                        |
| Fonts above the fold                                | ≤ 40 KB     | ≤ 60 KB                                            | Text-subset WOFF2; one hero face preloaded; Indic fonts text-subset                                                                                                                                              |
| **Bytes before `load`** (HTML+CSS+JS+hero+fonts)    | ≤ 250 KB    | **≤ 400 KB**                                       | ≈ 1.3–2 s on Slow 4G                                                                                                                                                                                             |
| Image bytes per section (lazy)                      | ≤ 250 KB    | ≤ 350 KB                                           | See illustration budgets below                                                                                                                                                                                   |
| **Total page weight, full scroll of every section** | ≤ 1.6 MB    | **≤ 2.5 MB**                                       | Excludes audio and optional video; the recreations ship 35–90 MB of image variants                                                                                                                               |
| Audio                                               | not counted | ≤ 1.0 MB for a 90 s loop (AAC/Opus ≈ 64–96 kbit/s) | Fetched after the tap (or after idle on fast, non-Save-Data connections)                                                                                                                                         |
| Alpha video (optional, lazy)                        | not counted | ≤ 400 KB each, ≤ 2 per page                        |                                                                                                                                                                                                                  |
| Requests before `load`                              | ≤ 12        | ≤ 20                                               | HTTP/2 or 3 from the host                                                                                                                                                                                        |
| Third-party origins                                 | 0           | 0 on first paint (RSVP endpoint only on submit)    | Fonts, analytics, map tiles are not third-party-loaded                                                                                                                                                           |

### 2.3 Rendering and memory

| Budget                                                    | Limit                            | Why                                                                                                                                  |
| --------------------------------------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Compositor layers alive at once                           | ≤ 25                             | Each promoted layer holds GPU memory                                                                                                 |
| Decoded image memory (all live scenes)                    | ≤ 64 MB                          | `w × h × 4` bytes. 780 × 1600 RGBA = 5 MB; the Moto G Power class has 4 GB shared RAM, and Chrome evicts aggressively under pressure |
| Layers per scene / scenes live                            | ≤ 6 / ≤ 2                        | [`animation-stack.md`](animation-stack.md) §6.3                                                                                      |
| DOM nodes                                                 | ≤ 1,500 total, ≤ 400 per section | Style recalcs and `content-visibility` cost scale with it                                                                            |
| Long tasks > 50 ms during load                            | ≤ 3                              |                                                                                                                                      |
| Main-thread time in `Layout`+`Style` during a full scroll | ≤ 5 %                            | The recreation `city` was ~100 % (15.5 s in 4.5 s) before fixes                                                                      |

### 2.4 Behaviour budgets

| Behaviour                        | Rule                                                                                         |
| -------------------------------- | -------------------------------------------------------------------------------------------- |
| Save-Data / `effectiveType ≤ 3g` | Skip effects, optional layers and all video; keep audio on tap only                          |
| `prefers-reduced-motion: reduce` | No parallax/loops/effects; static final states; page still ≤ budgets (a smaller subset)      |
| Battery                          | No always-on rAF when off-screen; effects paused on `document.hidden`                        |
| Offline after first load         | Optional service worker caches the shell, hero and RSVP endpoint queue (not required for v1) |

## 3. Enforcement in the build (`tools/budget.ts`, runs in `build` and `check`)

Reads the built `dist/<slug>/`, brotli/gz-compresses each asset exactly as the host will, and fails on:

1. Any limit in §2.2 over its hard limit; prints a table of every asset in the critical path and its bytes.
2. Missing `width`/`height` on any `<img>`/`<video>`; missing `contain-intrinsic-size` on any `content-visibility: auto` rule.
3. A raster layer over its `maxBytes` from the art manifest; a scene over its decoded-pixel budget.
4. A `<script>` or `<link rel=stylesheet>` from a third-party origin.
5. A font file not matched by a `PROVENANCE.md` row and not text-subset (size sanity limit: a single-script text-subset WOFF2 over 60 KB fails).

`bun run check` for `originals/app` = lint + fmt check + tsc + `budget` (judge by exit code, per AGENTS.md).

## 4. Measurement plan

### 4.1 Layers of measurement

| Layer                             | Tool                                                                                                                                                                                                                                                                                                                                                                                                                                        | What it proves                                                                                                                                                                                                           | Cost                                                                              |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| **L0 static**                     | `tools/budget.ts` on `dist/`                                                                                                                                                                                                                                                                                                                                                                                                                | Bytes, dimensions, third parties, fonts                                                                                                                                                                                  | seconds, every build                                                              |
| **L1 lab, throttled**             | **Lighthouse 13.x** CLI, mobile preset (Moto G Power, 4× CPU, Slow 4G), 5 runs, take the median; JSON saved to `verify-reports/originals-perf/`                                                                                                                                                                                                                                                                                             | LCP, FCP, CLS, TBT, bytes; main-thread breakdown                                                                                                                                                                         | ≈ 1 min per template, local; runs sequentially (AGENTS.md: one browser at a time) |
| **L2 interaction + scroll trace** | Playwright (Python, as `scripts/verify.ts` already does via `uv run --with playwright`) with CDP: `Emulation.setCPUThrottlingRate(4)`, `Network.emulateNetworkConditions`, `Tracing.start` with `devtools.timeline`, `disabled-by-default-devtools.timeline.frame`, `cc` categories; smooth-scroll the full page in 4.5 s; record frames and long tasks via `PerformanceObserver` (`longtask`, `layout-shift`, `event` for INP-like timing) | p95 frame time, long tasks, layout/style share, decode bursts, INP of the envelope tap and RSVP submit                                                                                                                   | ≈ 2 min per template                                                              |
| **L3 real device**                | One physical mid-range Android (Moto G Power class) over USB with `chrome://inspect`, a Performance trace of the same scroll, plus a thermal soak (5 min of scrolling)                                                                                                                                                                                                                                                                      | GPU-bound issues headless cannot show (the recreation audit's `ayodhya` shader ran on software GL in headless, so **headless numbers are a conservative upper bound for GPU effects and a poor proxy for raster costs**) | manual, before each release                                                       |
| **L4 field (optional)**           | `PerformanceObserver` web-vitals attribution beaconed only if the couple enables it                                                                                                                                                                                                                                                                                                                                                         | Real LCP/INP/CLS distribution by device                                                                                                                                                                                  | default off                                                                       |

### 4.2 Existing assets to reuse

- `scripts/verify.ts` / `scripts/smoke.ts` already drive Playwright via `uv run --with playwright --with pillow python` and honour `VERIFY_PYTHON`; the new `tools/perf.ts` copies that pattern (not the code: ground rule is no imports across the boundary, and `scripts/` is the recreation app's). The existing `docs/plan/08` methodology (Lighthouse + 4.5 s CDP scroll trace at 390×844) is reproduced as is.
- `bun run assets` in the root app is irrelevant to originals (it deals with the Framer assets). Originals use `tools/images.ts` (`sharp`, already a root devDependency; add to `originals/app`).
- **Gap:** the root repo has no committed perf script; the audit's raw reports live in `verify-reports/perf-audit/`. The spike's first deliverable is `tools/perf.ts`, which also becomes the CI gate.

### 4.3 Test matrix

| Axis       | Values                                                                                                                                                          |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Template   | T1, T2                                                                                                                                                          |
| Content    | typical couple; worst-case (long Devanagari names, 6 events, 40 gallery photos); minimal (no story/gallery/music)                                               |
| Language   | en, hi (Devanagari), ta or ml (stress shaping/line height)                                                                                                      |
| Connection | Slow 4G (gate), Fast 4G, Save-Data                                                                                                                              |
| Mode       | normal, `prefers-reduced-motion`, native scroll timelines forced off (`?nosda`), JS disabled (content must remain readable and RSVP-by-WhatsApp link must work) |
| Browsers   | Chromium (gate), WebKit (Playwright) for layout and the fallback hub; Firefox 159+ for native timelines; a real iPhone before release                           |

### 4.4 Release gate (all must hold)

LCP ≤ 2.5 s median of 5 runs, CLS ≤ 0.02, TBT ≤ 200 ms, initial JS ≤ 80 KB gz, bytes before load ≤ 400 KB, total ≤ 2.5 MB, scroll p95 frame ≤ 20 ms in the throttled trace and a clean real-device trace, INP ≤ 200 ms on the envelope tap, RSVP submit and language switch.

## 5. Where the budget goes (worked example, hero-first page)

| Item                                                        | KB (gz/br)      | Notes                                                                                                      |
| ----------------------------------------------------------- | --------------- | ---------------------------------------------------------------------------------------------------------- |
| HTML                                                        | 22              | Prerendered all sections, inlined config JSON                                                              |
| Critical CSS inline                                         | 7               |                                                                                                            |
| Remaining CSS (deferred, `media="print"` swap or `preload`) | 9               |                                                                                                            |
| `core.js`                                                   | 7               | Guest token, hub, intro, music                                                                             |
| Hero image (AVIF)                                           | 110             | LCP                                                                                                        |
| Display font (text-subset, WOFF2)                           | 24              | Preloaded                                                                                                  |
| Body font                                                   | 18              | `font-display: swap`                                                                                       |
| **Before `load` total**                                     | **≈ 197**       | ≈ 1 s transfer + ≈ 0.6 s handshake on Slow 4G → LCP ≈ 1.8 s plausible **(estimate; confirm in the spike)** |
| Scene 2–6 images                                            | 5 × 200 = 1,000 | Lazy, IO-driven                                                                                            |
| Island JS (RSVP + gallery)                                  | 25              |                                                                                                            |
| **Total (excluding audio)**                                 | **≈ 1.25 MB**   | Well under the 2.5 MB limit                                                                                |

## 6. Risks to the budget

1. **Indic font text-subset savings are assumed, not measured.** If subsetting is less effective than expected, the 24 KB display face grows; mitigate with one script-specific static weight instead of a variable font.
2. **AVIF-with-alpha decode time** on the target class is unmeasured (no authoritative benchmark found). Pilot with `ImageDecodeTask` traces and WebP-first ordering if needed ([`animation-stack.md`](animation-stack.md) §6.2).
3. **Headless trace ≠ real GPU.** Always confirm on a real device (L3).
4. **Slow-4G lab ≠ India's real field distribution.** Real 4G in Indian cities is often faster than Lighthouse's Slow 4G but with higher variance and congestion; Slow 4G is a deliberately conservative gate. Field data (L4) is optional and opt-in.
5. **WhatsApp in-app browser behaviour** on iOS and some Android builds may differ (extra memory pressure, no service workers). Test via a real chat link, not only direct URLs.
