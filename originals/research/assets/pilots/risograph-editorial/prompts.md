# Style C Prompts — Modern T2: Risograph Editorial (`Two Inks`) + Cinematic Demo Stills (`Opening Credits`)

**Status:** Prompts authored, model-agnostic, and aligned with `originals/research/design/concepts.md` (`T2-B Two Inks` risograph zine + `T2-A Opening Credits` photo-led editorial night). **Execution deferred** due to Antigravity `generate_image` rolling quota exhaustion (`RESOURCE_EXHAUSTED 429 — 4h50m0s reset` after ~11 calls in Style A). Ready for immediate execution in a post-reset Antigravity session or head-to-head run via OpenAI `gpt-image-1` (Codex CLI).

**Why this style matters for T2:**

- `concepts.md` recommends **T2-A (`Opening Credits`)** as primary T2 (photo-led, zero illustrations, synthetic AI demo photos to eliminate Unsplash/Pexels model-release risk) and **T2-B (`Two Inks`)** as the bold graphic alternative (fluorescent pink `#FF48B0` + riso blue `#0078BF` overprint zine).
- Risograph spot-ink stickers are an ideal test case for both **colour-reduced SVG vectorisation** (`vtracer`) and **two-plate parallax/registration snapping**!

---

## 1. Consistency Series (3+ Images — Risograph Editorial Zine)

### `riso-couple-01-cover` (Master Style & Couple Reference)

- **Aspect ratio:** `3:4`
- **Reference images:** None
- **Prompt:**
  > Contemporary two-color risograph zine cover illustration of a joyful modern Indian couple clinking brass chai glasses, rendered strictly in two spot inks—fluorescent pink (#FF48B0) and riso cobalt blue (#0078BF), with deep violet emerging only where the two inks overprint—on warm off-white newsprint paper (#F5F0E6). Bold graphic mid-century editorial shapes, subtle halftone dot grain, slight authentic 2-pixel print misregistration, playful minimalist faces, generous paper margin around the couple. No text, no borders, no traditional wedding clichés.

### `riso-couple-02-dance` (Reference-Conditioned Variation 1)

- **Aspect ratio:** `3:4`
- **Reference images:** `["riso-couple-01-cover"]`
- **Prompt:**
  > Using the exact same stylized modern Indian couple (same haircuts, glasses/features, simplified graphic attire), exact two-color fluorescent pink (#FF48B0) and riso cobalt blue (#0078BF) spot-ink palette, halftone grain, and slight print misregistration from the reference image, illustrate the couple mid-dance at a sangeet celebration surrounded by floating geometric music notes and stars, isolated on flat warm off-white paper (#F5F0E6). No text, no border.

### `riso-couple-03-scooter` (Reference-Conditioned Variation 2)

- **Aspect ratio:** `16:9`
- **Reference images:** `["riso-couple-01-cover"]`
- **Prompt:**
  > Using the exact same stylized modern Indian couple and exact two-color fluorescent pink (#FF48B0) and riso cobalt blue (#0078BF) risograph zine style from the reference image, illustrate them riding a vintage Indian scooter together with a trailing ribbon of tiny geometric marigold shapes, centered on flat warm off-white paper (#F5F0E6) with wide margins. No text, no border.

---

## 2. Parallax / Two-Plate Layer Separation

### `riso-layer-pink-plate` (Spot Ink Plate 1 — for CSS `mix-blend-mode: multiply` registration snap)

- **Aspect ratio:** `16:9`
- **Reference images:** None
- **Prompt:**
  > Single-ink risograph print plate in pure fluorescent pink (#FF48B0) ONLY on completely flat solid pure white (#FFFFFF) background: playful scattered celebratory Indian wedding zine motifs (two stylized brass dhol drums, fireworks bursts, and scalloped ticket stars) with halftone dot shading, arranged around the left and right edges leaving the center empty for typography. Strictly monochrome pink on pure white so it can be layered with CSS multiply blend mode. No blue ink, no text.

### `riso-layer-blue-plate` (Spot Ink Plate 2 — for CSS `mix-blend-mode: multiply`)

- **Aspect ratio:** `16:9`
- **Reference images:** `["riso-layer-pink-plate"]`
- **Prompt:**
  > Companion single-ink risograph print plate in pure riso cobalt blue (#0078BF) ONLY on completely flat solid pure white (#FFFFFF) background: bold geometric linework accents, twinkling diamond sparkles, and stylized lotus stamps aligned to complement the framing layout of the reference image while keeping the center open. Strictly monochrome blue on pure white for CSS multiply overprint layering. No pink ink, no text.
- **Pipeline note:** Because CSS `mix-blend-mode: multiply` makes pure white `#FFFFFF` optically transparent automatically, **two-ink riso layers need zero alpha channel** (opaque AVIF/WebP compresses 2–3× smaller than RGBA)!

---

## 3. Vectorisation Target (SVG Sticker via `vtracer`)

### `riso-motif-mithai`

- **Aspect ratio:** `1:1`
- **Reference images:** None
- **Prompt:**
  > Flat two-color risograph rubber-stamp sticker of a stacked Indian mithai sweet box tied with a bow and a tiny diamond sparkle, using strictly solid fluorescent pink (#FF48B0) and solid cobalt blue (#0078BF) flat shapes with clean graphic silhouettes on a completely flat solid pure white (#FFFFFF) background. No halftone dots, no paper grain, no shadow, no text. Ideal for clean SVG vectorization.

---

## 4. Seamless Texture (Newsprint / Risograph Grain)

### `riso-tex-newsprint`

- **Aspect ratio:** `1:1`
- **Reference images:** None
- **Prompt:**
  > Seamless tileable top-down scan of uncoated warm off-white risograph print paper (#F5F0E6) with very fine matte cellulose speckles and subtle archival print grain, completely flat uniform lighting with zero vignette and zero directional shadows. No ink, no motifs, no text.

---

## 5. Small Loop Frames (6-Frame Risograph Spark / Stamp Loop)

### `riso-sprite-spark`

- **Aspect ratio:** `16:9`
- **Reference images:** None
- **Prompt:**
  > 2D animation sprite sheet arranged in a strict 3 columns by 2 rows grid (6 evenly spaced frames total) on a flat solid pure white (#FFFFFF) background. Each cell shows a bold two-color risograph (fluorescent pink #FF48B0 and cobalt blue #0078BF) geometric eight-point wedding firework star burst at the exact same center point, pulsing outward from compact star (frame 1) through expanding rays (frames 2–4) and fading dots (frames 5–6) in a crisp hand-printed 8 fps stop-motion loop. No grid lines, no numbers, no text.

---

## 6. Bonus `concepts.md` Alignment Prompts (T2-A `Opening Credits` Synthetic Demo Stills)

Because Unsplash/Pexels couple photos lack commercial model releases, `T2-A Opening Credits` demo galleries should use **AI-generated synthetic couple stills** (logged transparently in `PROVENANCE.md` and replaced by buyer uploads in production):

- **`credits-demo-couple-rooftop` (`16:9`):**
  > Candid 35mm editorial cinema still of a joyful South Asian couple in contemporary evening attire laughing together on a dimly lit urban rooftop terrace at blue hour, warm tungsten string lights softly blurred in the background, subtle 35mm Kodak Portra film grain, shallow depth of field, warm highlights and deep charcoal shadows (#0E0D0C), cinematic letterbox framing. No text, no watermark.
- **`credits-demo-mehendi-chai` (`3:2`):**
  > Intimate close-up 35mm editorial film photograph of a bride's hands with intricate fresh dark mehendi patterns holding a warm terracotta kulhad cup of steaming masala chai, moody warm tungsten side lighting against a deep near-black background (#0E0D0C), fine natural film grain, shallow depth of field. No faces, no text.
- **`credits-demo-lawn-night` (`16:9`):**
  > Wide architectural cinema still of an intimate Indian farmhouse garden courtyard at night prepared for a wedding dinner, glowing overhead warm tungsten festoon bulbs, empty linen-draped tables with brass candles, deep night sky, moody 35mm anamorphic film grain, rich dark shadows. No people, no text.
