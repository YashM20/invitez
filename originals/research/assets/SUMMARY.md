# Asset Strategy & Pipeline — Executive Summary

Date: `2026-11-27` · Scope: original T1 & T2 animated wedding-invite templates (`originals/`). Zero files copied or traced from `research/missingpieceinvites/` or `src/templates/`. Aligned with [design/concepts.md](../design/concepts.md) (`T1-A Rann`, `T2-A Opening Credits`).

## 1. Antigravity Image-Generation Capability

- **Access & model:** Exposed via built-in `image-generator` subagent wrapping `generate_image` (model ID hidden; behaves like Google Gemini/Imagen ~1 MP tier, 300 DPI sRGB JPEG with invisible SynthID watermark). See [image-gen-capabilities.md](image-gen-capabilities.md).
- **Measured resolutions:** `16:9` → `1376×768`, `1:1` → `1024×1024`, `3:4` → `896×1200` (supported ratios: `1:1`, `2:3`, `3:2`, `3:4`, `4:3`, `9:16`, `16:9`; no resolution/seed flags).
- **Strengths:** Publication-grade Indian craft illustration; **strong single- & multi-image reference conditioning** via `ImagePaths` (matched faces, outfits, and sandstone palette across 3 scenes).
- **Hard limits:** (1) **No native alpha** (opaque JPEG only); (2) **~11-call / 5-hour rolling quota** (`RESOURCE_EXHAUSTED 429 — 4h50m0s reset` hit after Style A). Use Antigravity for hero style-lock pilots, and an API-billed backend (OpenAI `gpt-image-1` — native PNG alpha — or Gemini/Imagen API) for 20–70-roll production batches using the exact same model-agnostic prompts.

## 2. Pilot Results (9 Style A Renders + Style B/C Ready-to-Run Specs)

Full-size raw masters live in gitignored `pilots/raw/`; committed pilots (≤500 KB each) and model-agnostic prompts are under [pilots/pichwai-palace/](pilots/pichwai-palace/prompts.md), [pilots/botanical-floral/](pilots/botanical-floral/prompts.md), and [pilots/risograph-editorial/](pilots/risograph-editorial/prompts.md).

- **Consistency (`pichwai-palace`):** **Passed (9.5/10).** `ImagePaths` kept identical couple faces, emerald lotus lehenga, and vermilion safa across standing cutout, varmala pose, and 2-image twilight courtyard composite.
- **Parallax separation:** **Generate layers separately, never split a single scene.** Reference-conditioned `bg-courtyard` + `mid-peacocks` + `couple-01` + `fg-arch` composited cleanly (`parallax-composite-demo.webp`); splitting `couple-03-courtyard` via `rembg` grabbed the dome behind the couple.
- **Transparency (hybrid rule):** `rembg` (`isnet-general-use`, `14s` CPU via `uvx`) is crisp on centered subjects (`couple-01`) but **destroys hollow frames** (`fg-arch`). Use connected-component `#FFFFFF` or `#FF00FF` keying + 2 px fringe decontamination for arches/torans/garlands (**avoid `#00FF00` on green Indian foliage/embroidery**, updating `concepts.md`'s brief).
- **Upscaling (Intel HD 520 Vulkan):** **Passed.** `realesrgan-ncnn-vulkan -n realesr-animevideov3 -s 2 -t 128` ran in **`18.77s`** (`1376×768` → `2752×1536`), sharp architectural filigree, 5.8× faster than `x4plus-anime` (`109.2s`). `2880×1608` 2× AVIF = **`317 KB`** (`1440px` 1× = `157 KB`).
- **SVG, textures & loop frames:** `vtracer` + `svgo` traced `motif-lotus.svg` (`120 KB` raw / ~24 KB gzip) for ≤5-color motifs. AI "seamless" plaster had a `1.40×` wrap seam (fixed to `1.02×` via 50%-offset cosine blend; prefer CC0 `ambientCG`/`Poly Haven`). AI 8-frame diya sprite sheet failed raw (missing flame #2, double flame #8, `22 px` Y drift); salvaged into a `23 KB` 6-frame aligned strip, but **CSS/SVG/Canvas loops are recommended over AI sprite sheets**.
- **Style B (`botanical-floral` + `Rann` textile) & Style C (`risograph-editorial` + `Opening Credits` demo stills):** Blocked from rendering in this run by the 5-hour quota cap; complete model-agnostic prompt suites are committed and ready for post-reset or Codex/OpenAI head-to-head runs.

## 3. Recommended Pipeline & Effort

`Model-agnostic prompt` → `Generate` → `Archive raw/` → `Select` → `Hybrid alpha (rembg portraits / #FF00FF or #FFFFFF key frames)` → `Real-ESRGAN animevideov3 2× (-t 128)` → `5-min alpha cleanup / vtracer+svgo` → `sharp AVIF+WebP (1×/2×) & FFmpeg Opus/AAC` → `PROVENANCE.md`. See [pipeline.md](pipeline.md) and [PROVENANCE-template.md](PROVENANCE-template.md).

- **T1-A (`Rann`):** ~23 visual assets + 4 OFL fonts + 1 audio track (~68 raw rolls) → **~14 hours (~2 days)**.
- **T2-A (`Opening Credits`):** ~10–12 assets (8–10 AI synthetic demo photos + grain tile + leader SVG) + 4 OFL fonts + 1 audio (~20 rolls) → **~4.5 hours (~0.5 day)**.

## 4. Licensing & Legal Guardrails ([licensed-sources.md](licensed-sources.md))

- **Fonts:** Google Fonts SIL OFL 1.1 (10 non-Cormorant Latin + Devanagari/Indic pairings, self-hosted subset WOFF2).
- **Music:** Prefer FMA / Incompetech (`CC BY 4.0`) and Musopen / FreePD (`CC0`) — 10 tracks shortlisted; **reject** YouTube Audio Library, Udio, Suno Free, and MusicGen NC weights. Use Stable Audio (<$1M revenue) or a paid buyout for clean solo _shehnai_.
- **Icons / Textures / Motion / Photos:** Lucide (ISC), Phosphor/Tabler (MIT); Poly Haven & ambientCG (CC0); skip Rive free tier (splash screen) and raw third-party Lottie kits; **never use Unsplash/Pexels recognizable faces in commercial demos** (no model releases — use AI synthetic portraits or detail shots).
- **AI images:** Commercial use permitted under Google Gemini/Imagen Terms; invisible **SynthID** persists (never strip/misrepresent); raw prompt-only outputs are **not copyrightable** in the US or India — our moat is code, choreography, layout, and human refinement.
