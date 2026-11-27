# Style B Prompts — Botanical / Floral Gouache & Alpona-Vellum

**Status:** Prompts authored, model-agnostic, and aligned with `originals/research/design/concepts.md` (`T1-A Rann` / `T1-B Alpona` craft grammar + 2026 pressed-flower/vellum stationery trend). **Execution deferred** due to Antigravity `generate_image` rolling quota exhaustion (`RESOURCE_EXHAUSTED 429 — 4h50m0s reset` after ~11 calls in Style A). Ready for immediate execution in a post-reset Antigravity session or head-to-head run via OpenAI `gpt-image-1` (Codex CLI).

**Key lesson carried from Style A & `concepts.md`:**

- Avoid chroma-green (`#00FF00`) on botanical foliage (green spill contaminates sage/mango/betel leaves). Use **`#FFFFFF` pure white** for dark-outlined gouache assets, or **`#FF00FF` pure magenta** for white-edged florals (mogra jasmine blossoms, white alpona/conch shells) when keying without `rembg`.
- Keep all prompts model-agnostic so Antigravity and OpenAI outputs can be compared side-by-side.

---

## 1. Motif Consistency Series (3+ Images)

### `botanical-crest-01` (Master Motif Reference)

- **Aspect ratio:** `1:1`
- **Reference images:** None
- **Prompt:**
  > Delicate Indian botanical gouache and pressed-flower illustration of a symmetrical circular wedding crest: intertwined stems of white mogra jasmine blossoms, soft blush-pink lotus petals, two tender sage-green mango leaves, and two tiny burnt-saffron marigold buds tied at the base with a fine antique-gold silk ribbon. Crisp fine botanical watercolor-and-gouache detailing, centered on a completely flat pure solid white (#FFFFFF) background with generous white margin. No shadow, no text, no monogram letters.

### `botanical-crest-02-arch` (Reference-Conditioned Variation 1)

- **Aspect ratio:** `3:4`
- **Reference images:** `["botanical-crest-01"]`
- **Prompt:**
  > Using the exact same botanical gouache painting style, flower species, and muted sage, blush-pink, cream, and burnt-saffron pigment palette from the reference image, paint an open arched doorway garland made from the same white mogra jasmine blossoms, blush lotus petals, sage mango leaves, and antique-gold silk ribbon bows framing the top and sides of a vertical 3:4 invitation frame. Keep the entire central interior and outer margin completely flat solid pure white (#FFFFFF) with crisp outer edges. No shadow, no text.

### `botanical-crest-03-divider` (Reference-Conditioned Variation 2)

- **Aspect ratio:** `16:9`
- **Reference images:** `["botanical-crest-01"]`
- **Prompt:**
  > Using the exact same delicate Indian botanical gouache style and palette from the reference image, paint a horizontal symmetrical floral section divider: a central blush-pink lotus flanked by gracefully extending white mogra jasmine sprigs, sage mango leaves, and a trailing antique-gold silk ribbon. Centered horizontally on a completely flat solid pure white (#FFFFFF) background with generous empty margin above and below. No shadow, no text.

---

## 2. Parallax Layer Separation (Mobile 9:16 Stack)

### `botanical-hero-bg` (Background Layer)

- **Aspect ratio:** `9:16`
- **Reference images:** None
- **Prompt:**
  > Vertical 9:16 mobile wedding-invitation background in delicate Indian botanical gouache style: warm translucent vellum and pale cream handmade cotton paper sky with soft atmospheric morning mist, delicate distant silhouettes of botanical neem and banyan branches softly painted along the very bottom third in muted sage and warm olive wash, leaving the upper two-thirds airy and light for typography. Fine natural paper grain, quiet luxury. No people, no text, no border.

### `botanical-fg-garland` (Foreground Alpha Layer)

- **Aspect ratio:** `9:16`
- **Reference images:** `["botanical-crest-01"]`
- **Prompt:**
  > Foreground parallax botanical framing layer for a vertical 9:16 wedding invite, matching the exact gouache style of the reference image: delicate hand-painted hanging clusters of white mogra jasmine buds, soft blush lotus flowers, and slender sage mango leaves cascading gracefully from the top corners and left/right upper edges only. Use a completely flat solid pure magenta (#FF00FF) background everywhere outside the painted foliage (to preserve delicate white jasmine petals cleanly during keying). No drop shadow, no gradients on the magenta background, no text.

---

## 3. Vectorisation Target (SVG via `vtracer`)

### `botanical-motif-sprig`

- **Aspect ratio:** `4:3`
- **Reference images:** None
- **Prompt:**
  > Simple flat botanical ink-and-gouache illustration of a single graceful curved Indian jasmine (mogra) sprig with three white blossoms, two buds, and four sage-green leaves, rendered with clean crisp dark-olive line contours and 4 flat unshaded pigment fills (dark olive, muted sage, soft warm cream, antique gold) on a completely flat solid pure white (#FFFFFF) background. Clean minimal graphic shapes ideal for vectorizing to SVG. No watercolor bleed, no paper texture, no text.

---

## 4. Seamless Texture (Cotton Paper / Vellum)

### `botanical-tex-cotton`

- **Aspect ratio:** `1:1`
- **Reference images:** None
- **Prompt:**
  > Seamless tileable top-down macro scan of warm off-white handmade Indian cotton rag paper with very subtle deckle fibers and faint translucent vellum grain, completely uniform flat lighting with zero vignette and zero directional shadows so all four edges wrap smoothly. Suitable as a subtle repeating web background. No objects, no text, no border.
- **Expected post-processing:** Apply the 50%-offset cosine-blend seamless pass (proven in Style A) or substitute a CC0 `Paper` texture from `ambientCG`.

---

## 5. Small Loop Frames (6-Frame Swaying Flower Test)

### `botanical-sprite-sway`

- **Aspect ratio:** `16:9`
- **Reference images:** None
- **Prompt:**
  > 2D animation sprite sheet arranged in a strict 3 columns by 2 rows grid (6 evenly spaced frames total) on a flat solid pure white (#FFFFFF) background. Each cell shows the exact same single delicate botanical pink lotus flower on a slender curved sage stem anchored at the exact same bottom-center point; only the flower head and stem sway gently left and right in a smooth 6-frame breeze loop (frame 1 upright center, frame 2 slight lean right, frame 3 gentle peak right, frame 4 returning center, frame 5 slight lean left, frame 6 gentle peak left). Identical petal count, colors, stem length, and anchor position across all 6 cells. No grid lines, no numbers, no text.
- **Pipeline comparison note:** Compare against animating a **single static cut-out lotus** with CSS `transform-origin: bottom center` + gentle `rotate(-3deg → 3deg)` keyframe (0 KB extra frames, guaranteed 60 fps, zero frame-to-frame petal drift).

---

## 6. Bonus `concepts.md` Alignment Prompts (T1-A Rann Textile Pilot)

Added after `originals/research/design/concepts.md` recommended **Rann (T1-A)** for T1:

- **`rann-toran-fg` (`16:9`):**
  > Hand-embroidered Kutchi textile door hanging (toran) of scalloped triangular fabric flaps along the top edge only, stitched in madder red (#B3262E) and marigold (#E3A21A) chain-stitch embroidery on deep indigo cotton with 15 empty round mirror-work (abhla) ring sockets. Crisp woven cloth edges, isolated on completely flat solid pure magenta (#FF00FF) background with zero cast shadow. No people, no text.
- **`rann-couple-roundel-bride` (`1:1`):**
  > Circular Kutchi appliqué and chain-stitch embroidered textile portrait medallion of a smiling Gujarati bride in a madder-red bandhani chaniya choli with delicate gold thread outlines and tiny white mirror-work border stitches, flat handmade folk-textile craft aesthetic, isolated on completely flat solid pure white (#FFFFFF) background. No shadow, no text.
