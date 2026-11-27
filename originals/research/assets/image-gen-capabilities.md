# Image Generation Capabilities (Antigravity Harness)

Assessed: `2026-11-27` on Windows 11 (`D:\MyRepo\invitez`), running in T3 Code through the Antigravity ACP harness.

## 1. Capability Summary

| Property                          | Observed Behavior / Value                                                                                                                                                                                                                                                                    |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Main-agent exposure**           | No direct `generate_image` tool on the main agent; exposed via the built-in `image-generator` subagent (`invoke_subagent` with `TypeName: "image-generator"`).                                                                                                                               |
| **Underlying tool**               | `generate_image` (inside `image-generator`), accepting `Prompt`, `AspectRatio`, `ImageName`, and optional `ImagePaths`.                                                                                                                                                                      |
| **Underlying model**              | Not disclosed in the tool schema or response metadata. Output dimensions (~1.05–1.08 MP), 300 DPI sRGB JPEG encoding, multi-image reference fidelity, and Google harness provenance align with Google's Gemini/Imagen ~1 MP image-generation tier (with invisible SynthID watermark).        |
| **Output format & location**      | Opaque `image/jpeg` (`.jpg`, 3-channel sRGB, 300 DPI) written directly into `<appDataDir>\brain\<conversation-id>\<name>_<timestamp>.jpg`. The `image-generator` subagent cannot write directly into the repo or convert formats; the calling agent copies/converts files via shell/scripts. |
| **Max resolution**                | ~1.08 MP per image; **no explicit resolution, quality, or seed parameter** is exposed. Measured outputs: `16:9` → `1376×768`, `1:1` → `1024×1024`, `3:4` → `896×1200`.                                                                                                                       |
| **Supported aspect ratios**       | `1:1` (default), `2:3`, `3:2`, `3:4`, `4:3`, `9:16`, `16:9`.                                                                                                                                                                                                                                 |
| **Transparency / Alpha**          | **Not supported natively.** Always outputs opaque RGB JPEG (`hasAlpha: false`). Transparent assets require solid-background prompting (`#FFFFFF` or `#000000`) plus post-processing (flood-fill alpha key with edge decontamination, or `rembg` neural matting).                             |
| **Editing / Inpainting**          | **Prompt-guided image editing only** via `ImagePaths` (no binary mask-inpainting parameter). Works reliably for adding/reposing subjects or matching scene palettes, but cannot guarantee pixel-locked edits in untouched regions without manual compositing.                                |
| **Reference-image conditioning**  | **Supported & strong** via `ImagePaths` (accepts an array of one or more local file paths). Tested with 1 reference (character pose change + style-locked midground layer) and 2 simultaneous references (compositing a character sheet into an existing architectural background).          |
| **Rate limit / Quota (critical)** | Hit `RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Your quota will reset after 4h50m0s` after **~11 total `generate_image` calls** (9 returned Style A pilots + 2 internal retries on the diya sprite sheet).                                               |

---

## 2. Measured Output Specifications (Pilot A)

| Aspect Ratio | Measured Pixels | Megapixels | Raw JPEG Size | Fits `1440px @ 2×` (`2880px`) Directly?                               |
| ------------ | --------------- | ---------- | ------------- | --------------------------------------------------------------------- |
| `16:9`       | `1376 × 768`    | `1.06 MP`  | `475–1029 KB` | **No** (needs ≥2.1× upscale → `2752×1536` or `2880×1608`)             |
| `1:1`        | `1024 × 1024`   | `1.05 MP`  | `570–807 KB`  | **No** for full-bleed; **Yes** for ≤512px CSS motifs/tiles            |
| `3:4`        | `896 × 1200`    | `1.08 MP`  | `546–560 KB`  | **Yes** for mobile portrait cutouts (`≤448px @ 2×`); upscale for hero |

_Note: `9:16`, `4:3`, `2:3`, and `3:2` are supported by the tool schema (expected ~1 MP equivalents such as `768×1376` and `1152×896`), but Style B & C generation hit the 5-hour quota wall before those aspect ratios could be sampled._

---

## 3. Empirical Capability Findings

### What Works Well

1. **Illustration craft & Indian art grammar:** Original Pichwai / Rajput miniature linework, mineral-pigment palettes, and architectural symmetry came out publication-grade on the first attempt (`bg-courtyard.jpg`, `fg-arch.jpg`, `motif-lotus.jpg`).
2. **Character & style consistency (`ImagePaths`):**
   - **Single-reference pose change** (`couple-01-standing` → `couple-02-varmala`): Preserved faces, emerald lotus-embroidered lehenga, vermilion dupatta, ivory brocade sherwani, vermilion safa with emerald kalgi, and jewelry while changing hand pose to hold a jasmine-and-marigold varmala garland.
   - **Multi-image compositing** (`couple-01-standing` + `bg-courtyard` → `couple-03-courtyard`): Placed the exact couple inside the exact courtyard (preserving stars, crescent moon, arches, and lotus pond) with matched miniature lighting.
   - **Style-locked parallax midground** (`bg-courtyard` → `mid-peacocks`): Matched sandstone tone, carving density, and pigment palette on a clean `#FFFFFF` canvas for alpha extraction.
3. **Vector-ready flat motifs:** Prompting for "clean bold outlines, 5 flat colors, no texture grain, wide white margin" produced `motif-lotus.jpg`, which traced cleanly with `vtracer`.

### Limitations & Failure Modes

1. **No native alpha transparency:** Opaque JPEG output introduces minor JPEG compression ringing near high-contrast edges on `#FFFFFF` backgrounds. Pure white `#FFFFFF` flood-fill keying + 2 px fringe decontamination works cleanly on hard-edged illustrations, _provided_ the subject has an intact outer contour (preventing interior ivory/white garments like a sherwani or jasmine buds from leaking).
2. **Multi-frame sprite sheets are unreliable for exact loops:** Asking for an 8-frame (`4×2`) diya flicker grid (`sprite-diya.jpg`) kept the brass bowl impressively consistent, but even after 3 attempts, frame 2 dropped its flame completely and frame 8 hallucinated a second center flame. **Workaround:** generate 1 clean static base + animate flame/sway with CSS/SVG/Canvas/WebGL, or cull defective frames and re-align the remaining 5–6 good cells.
3. **"Seamless" textures are not mathematically tileable:** `tex-plaster.jpg` looked evenly lit visually, but 50%-offset seam testing measured a **1.40× higher horizontal pixel delta** (`6.47` vs `4.64`) and **1.24× higher vertical delta** (`5.88` vs `4.74`) across the wrap boundary, leaving a faint visible cross-seam when tiled. Post-processing (offset-blend/mirror-tile) or CC0 Poly Haven / ambientCG textures is required.
4. **Hard ~11-image / 5-hour quota ceiling:** A single illustrated wedding template requires ~20–35 final assets (~60–100 raw generations including rejects). Antigravity's built-in `generate_image` is great for hero exploration and reference tests, **not** viable alone for full production batches unless spread across several days or paired with an API-billed image backend (e.g., Gemini/Imagen API, OpenAI `gpt-image-1` via Codex CLI/API).

---

## 4. Model-Agnostic Prompting Standard (for Head-to-Head Evaluation)

All pilot prompts under `pilots/<style>/prompts.md` are written **model-agnostically** (no Midjourney `--ar`/`--sref` flags, no Stable Diffusion `(weight:1.3)` syntax, no vendor-specific style tokens) so the exact same prompts can be run through OpenAI's image generator (`gpt-image-1` / Codex CLI) or Imagen 3/4 API for direct A/B comparison:

- **Structure:** `[Asset role & framing]` + `[Subject & cultural details]` + `[Art medium & palette]` + `[Background / isolation constraint]` + `[Negative constraints as plain English: "No text, no border, no cast shadow"]`.
- **Aspect ratio** and **Reference image(s)** are recorded in structured metadata outside the prompt string so each backend maps them to its native parameter (`ImagePaths` in Antigravity, `images.edit` / reference input in OpenAI).
- **Color-key rule for transparent layers:** Request `completely flat solid pure white (#FFFFFF) background, crisp outer contour, no cast shadows` for painted layers (never chroma-green on foliage/emerald Indian palettes), or `completely flat solid pure black (#000000)` for additive glow/flame layers (`mix-blend-mode: screen`).
