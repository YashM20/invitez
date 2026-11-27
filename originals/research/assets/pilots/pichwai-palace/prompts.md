# Style A Prompts & Results — Pichwai / Rajput Miniature Palace (`pichwai-palace`)

Generated & benchmarked: `2026-11-27` using Antigravity `image-generator` (`generate_image`).
Full-size raw JPEGs archived in `originals/research/assets/pilots/raw/pichwai-palace/` (gitignored). All committed WebP/SVG assets in this folder are compressed ≤500 KB (`10.9–364.8 KB`).

---

## Summary of Empirical Results

| Test                                    | Asset(s)                                                                                                | Result                                                     | Key Takeaway                                                                                                                                                                                                                                                                                                                                                                    |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Base scene (16:9)**                   | `bg-courtyard.webp` (`217.4 KB`; raw `1376×768`)                                                        | **Pass**                                                   | Rich, symmetrical Rajasthani miniature grammar on first roll; empty central stage ready for parallax.                                                                                                                                                                                                                                                                           |
| **Couple consistency (3 images)**       | `couple-01-standing.webp` → `couple-02-varmala.webp` → `couple-03-courtyard.webp`                       | **Pass (9.5/10)**                                          | `ImagePaths` preserved faces, emerald lotus lehenga, vermilion dupatta, ivory sherwani, vermilion safa + kalgi across pose change and 2-image scene compositing.                                                                                                                                                                                                                |
| **Layer separation (4-layer parallax)** | `bg-courtyard` + `mid-peacocks` + `couple-01` + `fg-arch` → `parallax-composite-demo.webp` (`364.8 KB`) | **Pass (separate layers)** / **Fail (single-scene split)** | Generating separate layers conditioned on `bg-courtyard` matched sandstone & pigment palettes accurately. Splitting `couple-03-courtyard` via `rembg` failed (grabbed sandstone chhatri dome behind couple).                                                                                                                                                                    |
| **Transparency extraction**             | `couple-01-standing.webp`, `fg-arch.webp`, `mid-peacocks.webp`                                          | **Hybrid required**                                        | `rembg` (`isnet-general-use`, `14s` CPU) is razor-sharp on centered portraits (`couple-01`) but **destroys hollow frames** (`fg-arch`: erased left pillar & top lotuses). Connected-component `#FFFFFF` key + 2 px fringe decontamination kept all frame detail, leaving minor warm-tinted micro-pockets near marigolds (5 min manual cleanup, or prompt on `#FF00FF` magenta). |
| **2× Upscaling (Intel HD 520)**         | `upscale-compare-bicubic-v3x2-x4anime.webp` (`102.8 KB`)                                                | **Pass**                                                   | `realesrgan-ncnn-vulkan` (`realesr-animevideov3 -s 2 -t 128`) ran in **`18.77 s`** on Intel HD 520 Vulkan (`1376×768` → `2752×1536`); crisp architectural filigree vs blurry bicubic, 5.8× faster & less cel-flattened than `realesrgan-x4plus-anime` (`109.23 s`). `2880×1608` AVIF = **`317 KB`** (`1440px` 1× = `157 KB`).                                                   |
| **SVG vectorisation**                   | `motif-lotus.svg`                                                                                       | **Pass (for flat ≤5-color art)**                           | `vtracer` traced the 5-color lotus medallion cleanly in `<1 s` (`viewBox="0 0 512 512"`). Fine stipple dots increase path count; simpler motifs vectorise under `30–50 KB` after `svgo`.                                                                                                                                                                                        |
| **Seamless texture**                    | `tex-plaster-seamless.webp` (`10.9 KB`, `512×512`)                                                      | **Needs post-fix**                                         | Raw AI output had `1.40×` H / `1.24×` V wrap-seam pixel delta (faint visible cross-seam on 50% roll). 50%-offset cosine-blend reduced H seam to **`1.02×`**. Prefer CC0 `ambientCG` / `Poly Haven` for production.                                                                                                                                                              |
| **Small loop frames (8-frame diya)**    | `sprite-diya-raw-8f.webp` (`44.6 KB`) → `sprite-diya-culled-6f.webp` (`23.0 KB`)                        | **Partial / Unreliable raw**                               | Even after 3 automated retries, raw 8-frame grid dropped flame #2, doubled flame #8, and drifted `6.8 px` X / `22 px` Y across cells. Culling 2 bad frames + bowl-centroid alignment salvaged a clean 6-frame strip (`mix-blend-mode: screen`), but CSS/SVG/Canvas loops are far more reliable for production.                                                                  |

---

## Exact Model-Agnostic Prompts & Settings

### 1. `bg-courtyard` (Parallax Background)

- **Settings:** `AspectRatio: 16:9`, `ImagePaths: none` · Raw: `1376×768` JPEG (`1029 KB`) → WebP `217.4 KB` (2× upscaled `2880×1608` AVIF: `317 KB`).
- **Prompt:**
  > Original Indian Pichwai and Rajput miniature-inspired illustrated twilight palace courtyard background, wide 16:9 architectural view. Deep indigo night sky dotted with delicate gold-leaf stars and a crescent moon above carved warm sandstone jharokha arches and domes. Calm stepped lotus pond in the lower third reflecting warm golden lamplight. Flat miniature-painting perspective, rich mineral pigments (indigo, emerald green, terracotta sandstone, antique gold leaf), visible fine brushwork on textured cotton paper, serene balanced symmetry, empty central courtyard space suitable as a parallax background layer. No people, no text, no watermark, no border frame.
- **Outcome:** Worked on attempt 1. Clean symmetrical depth plane with open floor for placing couple/copy.

### 2. `couple-01-standing` (Master Couple Reference — Consistency #1)

- **Settings:** `AspectRatio: 3:4`, `ImagePaths: none` · Raw: `896×1200` JPEG (`546 KB`) → RGBA WebP `107.4 KB`.
- **Prompt:**
  > Original Indian Pichwai and Rajput miniature-inspired illustration of a smiling Indian wedding couple standing side by side, full-body portrait isolated on a completely flat, solid pure white (#FFFFFF) background with no cast shadow on the ground. The bride wears a deep emerald-green silk lehenga with antique gold lotus embroidery and a translucent vermilion red dupatta over one shoulder, wearing a crescent gold maang tikka and pearl necklace. The groom wears an ivory raw-silk sherwani with fine gold brocade collar, a deep vermilion turban (safa) with a small emerald feather brooch (kalgi), and an antique gold stole. Flat miniature painting linework, fine mineral pigment brushwork, warm dignified expressions, centered with generous white margin around them. No text, no border, no background elements.
- **Outcome:** Worked cleanly on attempt 1. Both `rembg` (`isnet-general-use`, `14s`) and flood-white-key extracted razor-sharp RGBA without damaging the groom's ivory sherwani.

### 3. `couple-02-varmala` (Consistency #2 — Single-Reference Pose Change)

- **Settings:** `AspectRatio: 3:4`, `ImagePaths: [couple-01-standing]` · Raw: `896×1200` JPEG → RGBA WebP `114.3 KB`.
- **Prompt:**
  > Using the exact same Indian wedding couple from the reference image—keeping their exact faces, outfits (bride's deep emerald-green silk lehenga with antique gold lotus embroidery, vermilion dupatta, crescent gold maang tikka, pearl necklace; groom's ivory raw-silk brocade sherwani, vermilion safa with emerald kalgi brooch, antique gold stole) and exact Pichwai/Rajput miniature painting style—show them turned slightly toward each other holding a festive jasmine-and-marigold wedding garland (varmala) between them in a joyful ceremony pose. Isolated on a completely flat solid pure white (#FFFFFF) background with no cast shadow. No text, no border.
- **Outcome:** Strong consistency. Faces, lehenga embroidery, jewelry, turban, and line weight matched `couple-01` almost verbatim while adding the varmala garland naturally.

### 4. `couple-03-courtyard` (Consistency #3 — Two-Reference Scene Composite)

- **Settings:** `AspectRatio: 16:9`, `ImagePaths: [couple-01-standing, bg-courtyard]` · Raw: `1376×768` JPEG → WebP `218.8 KB`.
- **Prompt:**
  > Combine the exact same Indian wedding couple from the first reference image into the exact twilight palace courtyard from the second reference image. Place the couple centered in the open courtyard just behind the stepped lotus pond, holding hands and looking warmly toward the viewer, dressed in their exact same emerald-and-vermilion lehenga and ivory-and-vermilion sherwani. Keep the exact same sandstone jharokha architecture, indigo starry sky, and lotus pond lighting. Consistent miniature painting style throughout. No text, no border.
- **Outcome:** Impressive multi-image fusion (preserved both the exact couple and exact stars/moon/courtyard). However, attempting to split the couple back out via `rembg` grabbed the chhatri dome behind them—confirming that **separate layer generation** beats single-scene splitting for parallax.

### 5. `mid-peacocks` (Parallax Midground Layer)

- **Settings:** `AspectRatio: 16:9`, `ImagePaths: [bg-courtyard]` · Raw: `1376×768` JPEG → RGBA WebP `149.4 KB`.
- **Prompt:**
  > Midground parallax layer matching the exact warm sandstone, indigo, emerald, and antique-gold Pichwai miniature painting style of the reference image: two symmetrical carved sandstone garden pillars on the far left and far right edges with a pair of perched royal peacocks and lush potted banana leaves and marigolds at their bases. Keep the entire middle 60% and surrounding background completely flat solid pure white (#FFFFFF) with crisp painted silhouettes so it can be cleanly cut out as a transparent midground layer. No cast shadows on white, no text, no people.
- **Outcome:** Palette & sandstone carving matched `bg-courtyard`. Smart white-key extracted the frame cleanly except tiny warm-tinted pockets between lower marigold stems (needs 2 min manual touch-up or `#FF00FF` magenta backdrop).

### 6. `fg-arch` (Parallax Foreground Layer)

- **Settings:** `AspectRatio: 16:9`, `ImagePaths: none` · Raw: `1376×768` JPEG (`719 KB`) → RGBA WebP `218.3 KB`.
- **Prompt:**
  > Foreground parallax framing layer in Indian Pichwai miniature painting style: a symmetrical scalloped sandstone and antique-gold jharokha arch framing only the top, left, and right edges, draped with lush pink blooming lotuses, broad deep-emerald lotus leaves, and hanging jasmine buds along the top arch. The entire center opening and exterior background must be completely flat solid pure white (#FFFFFF) with crisp painted edges so it can be cleanly cut out as a foreground overlay. Rich mineral pigments, fine brushwork, no gradients in the white area, no text, no people.
- **Outcome:** Gorgeous arch. **Key finding:** `rembg isnet-general-use` failed completely on this hollow frame (deleted left pillar & lotuses); connected-component white keying succeeded and composited cleanly in `parallax-composite-demo.webp`.

### 7. `motif-lotus` (Vectorisation Target → `motif-lotus.svg`)

- **Settings:** `AspectRatio: 1:1`, `ImagePaths: none` · Raw: `1024×1024` JPEG (`570 KB`) → SVG via `vtracer` + `svgo`.
- **Prompt:**
  > Single symmetrical Pichwai-style sacred pink lotus blossom medallion with two curved emerald leaves and simple antique-gold line accents, flat graphic miniature illustration with clean bold outlines and limited flat color fills (5 colors: deep indigo, vermilion, soft lotus pink, emerald green, antique gold), centered on a pure flat solid white (#FFFFFF) background with wide empty margin. Simple clean shapes suitable for vectorizing to SVG. No texture grain, no shadow, no text.
- **Outcome:** Clean flat graphic output; `vtracer` produced an accurate color SVG without manual redrawing.

### 8. `tex-plaster` (Seamless Texture Test → `tex-plaster-seamless.webp`)

- **Settings:** `AspectRatio: 1:1`, `ImagePaths: none` · Raw: `1024×1024` JPEG (`807 KB`) → seamless `512×512` WebP `10.9 KB`.
- **Prompt:**
  > Seamless tileable texture of aged Rajasthani warm ivory lime-plaster (araish) and handmade cotton rag paper with subtle mottled mineral pigment grain and very faint warm ochre patina, completely flat even lighting with zero vignette and zero directional shadows so all four edges wrap seamlessly when tiled. Top-down orthographic view, subtle tactile surface suitable as a website background texture. No patterns, no motifs, no borders, no text.
- **Outcome:** Visually uniform, but programmatic 50%-roll testing revealed a faint wrap seam (`1.40×` H / `1.24×` V edge delta). Applying a 50%-offset cosine blend reduced the horizontal edge delta to `1.02×`.

### 9. `sprite-diya` (8-Frame Loop Test → `sprite-diya-raw-8f.webp` & `sprite-diya-culled-6f.webp`)

- **Settings:** `AspectRatio: 16:9`, `ImagePaths: none` · Raw: `1376×768` JPEG (`475 KB`, 3 attempts) → raw WebP `44.6 KB`, culled & aligned 6-frame strip `23.0 KB`.
- **Prompt:**
  > 2D animation sprite sheet arranged in a strict 4 columns by 2 rows grid (8 evenly spaced frames total) on a flat solid pure black (#000000) background. Each cell shows the exact same ornate Indian brass oil lamp (diya) centered at the exact same scale and position in Indian miniature painted style; only the warm golden-orange flame changes smoothly across the 8 frames in a seamless flickering loop (frame 1 gentle upright flame, frame 2 slight lean right, frame 3 taller bright flicker, frame 4 lean left, frame 5 compact warm glow, frame 6 gentle sway right, frame 7 bright tall tip, frame 8 returning to upright frame 1). Consistent brass lamp shape, color, and position across all 8 cells. No grid lines, no numbers, no text.
- **Outcome:** **Failed as a raw zero-edit sheet** (after 3 retries, frame 2 lost its flame, frame 8 hallucinated a double flame, and cell bowls drifted up to `22 px` vertically and `6.8 px` horizontally). Salvaged into a usable 6-frame strip (`sprite-diya-culled-6f.webp`) by culling frames 2 & 8 and centroid-aligning the brass bowls. **Recommendation:** generate a single static lamp + animate the flame in CSS/SVG/Canvas instead of multi-frame AI sprite sheets.
