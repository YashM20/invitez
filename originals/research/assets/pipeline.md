# End-to-End Asset Production Pipeline

Validated on `2026-11-27` on this repo's development machine (`Windows 11`, `Intel Core i5-6300U`, `Intel HD Graphics 520` with Vulkan driver `30.0.100.9865`, `Python 3.12.10`, `uv 0.11.28`, `Node v24.22.1`, `Bun 1.4.5`, `sharp`).

---

## 1. End-to-End Flow

```text
[1. Brief & Model-Agnostic Prompt]
        │  (logged in prompts.md with aspect ratio + ref list)
        ▼
[2. Generation] ──► Antigravity image-generator (hero/ref pilots, ~11 calls / 5h cap)
        │           OR API-billed Gemini/Imagen / OpenAI gpt-image-1 (production batches)
        ▼
[3. Archive Raw] ──► originals/research/assets/pilots/raw/  (or local raw/ outside git)
        │            Never edit raw masters in place; log candidate picks vs rejects
        ▼
[4. Selection & Consistency Gate]
        │  Verify faces/palette/scale across series; discard & regenerate defects
        ▼
[5. Transparency / Alpha Extraction] (for non-opaque layers)
        ├── Centered subject (couple, roundel, prop) ─► rembg (isnet-general-use, ~14s CPU)
        ├── Hollow frame / arch / toran / foliage   ─► solid-color chroma/white key + hole pass
        │                                               (NEVER rembg — destroys hollow frames!)
        └── Additive glow / diya flame              ─► pure black #000000 + CSS mix-blend-mode: screen
        ▼
[6. Upscale ≥2× for 1440px@2x (2880px)]
        │  realesrgan-ncnn-vulkan -n realesr-animevideov3 -s 2 -t 128
        │  (~18.8s per 16:9 image on Intel HD 520 Vulkan; preserves brushwork/filigree)
        ▼
[7. Clean-up & Specialty Passes]
        ├── Manual 5-min alpha touch-up (Photopea / GIMP) for trapped micro-pockets
        ├── Simple flat motifs ─► vtracer (cutout spline SVG) ─► svgo ─► <svg viewBox>
        ├── Seamless textures  ─► Prefer CC0 ambientCG / Poly Haven; else 50%-offset cosine blend
        ├── Idle loops         ─► Prefer 1 static cutout + CSS/Motion transform or SVG/shader;
        │                         if sprite sheet used, cull defective cells + centroid-align strip
        └── T2-A demo photos   ─► Shared duotone/film LUT grade via sharp
        ▼
[8. Responsive Export (sharp)]
        │  Opaque & RGBA: AVIF (q=62–68) + WebP fallback (q=80–84) at 1x (mobile/desktop) & 2x
        │  Audio: FFmpeg -> Opus (.webm/.opus, 64–96 kbps) + AAC (.m4a, 96 kbps) Safari fallback
        │  Fonts: Subsetted self-hosted WOFF2 (latin + devanagari/regional script)
        ▼
[9. Provenance & Compliance Gate]
           Append every shipped file to originals/<slug>/PROVENANCE.md + save licence proofs
```

---

## 2. Proven Benchmarks on This Machine (Intel HD 520 + i5-6300U)

| Stage                                  | Tool & Exact Settings                                                          | Measured Result on Style A (`1376×768` / `896×1200`)                                                                                             | Verdict                                                                        |
| -------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| **Background removal (portraits)**     | `uvx --from "rembg[cpu,cli]" rembg i -m isnet-general-use`                     | `13.5–14.9 s` warm on CPU (`179 MB` one-time model fetch); razor-sharp edges, ivory sherwani preserved                                           | **Use for centered subjects**                                                  |
| **Background removal (hollow frames)** | `rembg isnet-general-use` on `fg-arch.jpg`                                     | Erased left pillar + top lotuses + hollowed arch                                                                                                 | **DO NOT USE on frames**                                                       |
| **Background removal (hollow frames)** | Connected-component `#FFFFFF` / `#FF00FF` key + 2 px fringe decontamination    | `3.95 s` on CPU; preserves all pillars/lotuses; requires 2–5 min manual touch-up on tiny JPEG-tinted pockets (or generate on `#FF00FF` magenta!) | **Use for arches, torans, garlands**                                           |
| **Single-scene splitting**             | `rembg` on `couple-03-courtyard.jpg`                                           | Grabbed sandstone dome behind couple's heads + left hole in bg                                                                                   | **DO NOT split single scenes**; always generate layers separately              |
| **Upscaling (2×, preferred)**          | `realesrgan-ncnn-vulkan.exe -n realesr-animevideov3 -s 2 -t 128`               | **`18.77 s`** on Intel HD 520 Vulkan (`1376×768` → `2752×1536`); crisp sandstone filigree, zero oversmoothing                                    | **Default upscaler**                                                           |
| **Upscaling (4×, optional)**           | `realesrgan-ncnn-vulkan.exe -n realesrgan-x4plus-anime -s 4 -t 128`            | `109.23 s` on Intel HD 520 Vulkan (`1376×768` → `5504×3072`); slightly cel-flattens fine brushwork                                               | Use only for bold flat-line art                                                |
| **SVG vectorisation**                  | Python `vtracer` (`colormode="color"`, `hierarchical="cutout"`, `512px` input) | `< 1.0 s`; clean scalable `<svg viewBox="0 0 512 512">`                                                                                          | Use for simple ≤5-color motifs                                                 |
| **Seamless texture fix**               | 50%-offset cosine cross-fade (NumPy/Pillow)                                    | Horizontal wrap seam delta dropped `1.40×` → **`1.02×`**; `512×512` WebP = `10.9 KB`                                                             | Use if AI texture needed; prefer CC0 ambientCG/Poly Haven                      |
| **Sprite sheet cleanup**               | 8-frame AI diya grid → cull 2 broken frames + bowl-centroid alignment          | Raw grid had 2 broken cells (`#2` unlit, `#8` double flame) + `6.8 px` X / `22 px` Y drift; aligned 6-frame strip (`1536×256`) = `23.0 KB` WebP  | Prefer CSS/SVG loops; cull+align only when raster frame animation is essential |
| **Final AVIF / WebP export**           | `sharp` (already in `package.json`)                                            | `2880×1608` 2× bg = **`317 KB` AVIF** (`498 KB` WebP); `1440×804` 1× bg = **`157 KB` AVIF**                                                      | Always ship `<picture>` AVIF + WebP                                            |

### Critical Windows Gotchas Found & Solved

1. **Windows `MAX_PATH` breaks `onnxruntime` inside deep venv paths:** Installing `rembg` inside a >220-character path triggers `ImportError: DLL load failed while importing onnxruntime_pybind11_state: The filename or extension is too long`. **Fix:** always run via `uvx --from "rembg[cpu,cli]"` (caches in short `%LOCALAPPDATA%\uv\cache`) or place venv at `C:\tools\asset-venv`.
2. **Intel HD 520 Vulkan VRAM safety:** Always pass `-t 128` to `realesrgan-ncnn-vulkan.exe` to prevent 1 GB iGPU out-of-memory errors.
3. **Never default to `#00FF00` green-screen on Indian motifs:** Emerald lehengas, leaf threads (`Rann`), betel leaves (`Alpona`), and botanical foliage suffer green-spill halos. Match the key color to an **absent hue**: `#FFFFFF` (with exterior+hole flood-key) for dark-outlined art, `#FF00FF` pure magenta for light/white-edged florals or textiles, and `#000000` black for additive flames/glows (`mix-blend-mode: screen`).

---

## 3. Tool Installs (Windows Commands)

Run once on a dev workstation (no admin privileges required; all free & open-source):

```powershell
# 1. Core JS/TS image optimizer (sharp) — ALREADY INSTALLED in this repo
bun install

# 2. Portable Real-ESRGAN Vulkan upscaler (Intel HD 520 / AMD / NVIDIA)
New-Item -ItemType Directory -Force -Path "$env:USERPROFILE\tools\realesrgan" | Out-Null
curl.exe -sSL "https://github.com/xinntao/Real-ESRGAN/releases/download/v0.2.5.0/realesrgan-ncnn-vulkan-20220424-windows.zip" -o "$env:TEMP\realesrgan.zip"
Expand-Archive -Path "$env:TEMP\realesrgan.zip" -DestinationPath "$env:USERPROFILE\tools\realesrgan" -Force
Remove-Item "$env:TEMP\realesrgan.zip"

# 3. Neural background removal (rembg via uvx — avoids Windows MAX_PATH)
# Requires uv (already installed: uv 0.11.28)
uvx --from "rembg[cpu,cli]" rembg i -m isnet-general-use input.jpg output.png

# 4. Short-path Python asset venv for vtracer + Pillow + NumPy + SciPy (chroma key / seam / sprite tools)
uv venv C:\tools\invitez-assets --python 3.12
uv pip install --python C:\tools\invitez-assets\Scripts\python.exe vtracer pillow numpy scipy

# 5. SVG optimizer (optional CLI via bunx)
bunx svgo --version

# 6. Audio transcoding (FFmpeg — ALREADY INSTALLED on this machine)
ffmpeg -i source.wav -c:a libopus -b:a 80k -vn output.opus
ffmpeg -i source.wav -c:a aac -b:a 96k -movflags +faststart -vn output.m4a
```

### Generation Backend Strategy (Solving the ~11-Image / 5-Hour Cap)

- **Exploration / Hero Style Lock:** Antigravity `image-generator` (free in harness, strong `ImagePaths` multi-reference fidelity; budget ≤8 calls per 5-hour window to stay under the ~11-call limit).
- **Production Batches (20–35 final assets = 60–100 raw rolls):** Use a pay-as-you-go API backend with the exact same model-agnostic prompts from `prompts.md`:
  - **OpenAI `gpt-image-1`** (supports native transparent PNG alpha `"background": "transparent"` + reference editing! Eliminates most chroma-keying cleanup on hollow frames — strong candidate for head-to-head test via Codex CLI).
  - **Google Gemini / Imagen API** (Vertex AI or AI Studio paid tier — removes the 5-hour rolling cap while keeping identical Pichwai/craft aesthetics).

---

## 4. Asset Count & Effort Estimates per Template

Aligned directly with the recommended concepts in `originals/research/design/concepts.md`:

### Template 1: **T1-A · `Rann` (Kutchi Embroidered Salt Desert)** — _Recommended T1_

| Asset Group                                                                                                   | Final Count                               | Est. Raw Rolls (3×) | Processing Chain                                                                   | Effort (Hours)          |
| ------------------------------------------------------------------------------------------------------------- | ----------------------------------------- | ------------------- | ---------------------------------------------------------------------------------- | ----------------------- |
| Hero planes (`moon`, `far salt + bhungas`, `near salt crust`, `dupatta halves ×2`, `toran`, `border corners`) | 7 RGBA + 1 CSS sky                        | ~22                 | Key (`#FF00FF` / `rembg`) + `realesr-animevideov3` 2× + manual cleanup + AVIF/WebP | 4.5 h                   |
| Couple appliqué roundels (`×2`) + Story patches (`×3`)                                                        | 5 RGBA                                    | ~15                 | `ImagePaths` style lock + `rembg` + 2× upscale + AVIF/WebP                         | 2.5 h                   |
| Event vignettes (`×5–6`) + Garba dancer ring (`×1`)                                                           | 7 RGBA                                    | ~21                 | `ImagePaths` lock + key/rembg + 2× upscale + AVIF/WebP                             | 3.5 h                   |
| Quilt map (`×1`) + Mirror photo frames (`×2`) + Thread texture tile (`×1`)                                    | 4 (2 RGBA, 2 opaque)                      | ~10                 | CC0 linen tile from ambientCG + key/upscale for frames/map                         | 1.5 h                   |
| Stitch SVG paths + Fonts (`Eczar`, `Rasa`, `Shrikhand`, `Mukta`) + Audio (`1` track) + Provenance             | Code + 4 fonts + 1 audio                  | —                   | Font subsetting, FFmpeg Opus/AAC, `PROVENANCE.md`                                  | 2.0 h                   |
| **Total T1-A (`Rann`)**                                                                                       | **~23 visual assets + 4 fonts + 1 audio** | **~68 generations** | **Above-the-fold phone budget: ≤900 KB AVIF**                                      | **~14 hours (~2 days)** |

_(Runner-up **T1-B · `Alpona`**: ~13 raster layers + 5 SVG motifs/alpona paths, ~40 raw generations, **~9–10 hours**, lower illustration risk.)_

### Template 2: **T2-A · `Opening Credits` (Photo-Led Cinema Title Sequence)** — _Recommended T2_

| Asset Group                                                                                                    | Final Count                                  | Est. Raw Rolls      | Processing Chain                                                                 | Effort (Hours)            |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------- | ------------------- | -------------------------------------------------------------------------------- | ------------------------- |
| Synthetic AI demo couple/venue photos (for public template demo — avoids Unsplash model-release risk)          | 8–10 opaque                                  | ~20                 | `ImagePaths` couple lock + 2× upscale + shared duotone LUT (`sharp`) + AVIF/WebP | 2.5 h                     |
| 256 px 24 fps film grain tile (`×1`) + optional SVG film leader (`×1`)                                         | 2                                            | —                   | Procedural/CC0 noise tile (≤30 KB) + hand-coded SVG                              | 0.5 h                     |
| Fonts (`Bodoni Moda`, `Rozha One`, `Anek Latin/Devanagari`) + Audio (`1` cinematic/ambient track) + Provenance | 4 fonts + 1 audio                            | —                   | WOFF2 subsetting, FFmpeg Opus/AAC, `PROVENANCE.md`                               | 1.5 h                     |
| **Total T2-A (`Opening Credits`)**                                                                             | **~10–12 visual assets + 4 fonts + 1 audio** | **~20 generations** | **Zero illustration budget; buyer uploads replace demo photos**                  | **~4.5 hours (~0.5 day)** |

_(Alternative **T2-B · `Two Inks` Risograph**: ~10–14 SVG stickers/stamps via `vtracer` + 2-plate multiply art + CC0 paper grain tile + `sharp` two-ink halftone pipeline script → ~30 raw generations, **~7–8 hours**.)_
