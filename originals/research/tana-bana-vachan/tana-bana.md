# Tana Bana — Practical Research & Build Reference

_2026-11-27 · For `src/originals/tana-bana` (Concept 2 · Tana Bana: Silk & Zari — Two Threads, One Weave)._

Grounded in `originals/plan/04-tana-bana-vachan-brief.md` (sincere, dignified, couture, zero gimmicks) and `originals/research/new-concepts/concepts-a.md`.

---

## 1. Convincing Silk, Zari & Handloom Weave in CSS/SVG

The difference between ₹299 "maroon-and-gold clipart" and Raw Mango / Sabyasachi couture comes down to **matte antique gold** (never saturated `#FFD700`), **directional soft sheen** (not glossy plastic), and **micro-scale woven grain** that you feel before you consciously notice it.

### 1.1 Silk Surface Stack (3 Layers, Zero `backdrop-filter`)

Build every silk surface (default **Banarasi Garnet `#5A1721`**, swappable to **Kanjivaram Emerald `#122823`**, **Kasavu Ivory `#F7F1E4`**, or **Paithani Plum `#32162B`**) from three stacked CSS layers:

1. **Base dye + directional drape lighting** (smooth multi-stop `radial-gradient` + diagonal `linear-gradient` simulating how folded silk catches warm side-light):

```css
.tb-silk-surface {
  --silk-base: #5a1721;
  --silk-deep: #26090f;
  --silk-lumen: #742230;

  position: relative;
  background-color: var(--silk-base);
  background-image:
    radial-gradient(
      120% 80% at 22% 18%,
      color-mix(in srgb, var(--silk-lumen) 55%, transparent),
      transparent 62%
    ),
    linear-gradient(
      135deg,
      var(--silk-deep) 0%,
      var(--silk-base) 44%,
      var(--silk-lumen) 56%,
      var(--silk-deep) 100%
    );
}
```

2. **Micro-weave grain overlay (`::before`)** — either a **desaturated, seamless 256×256 px AVIF/WebP fabric tile** (≤ 12 KB, see §3) blended with `mix-blend-mode: soft-light` at `opacity: 0.14`, OR a **0 KB pure-CSS diagonal twill + warp/weft crosshatch** fallback:

```css
/* Pure-CSS warp/weft twill micro-weave (0 KB, works immediately before texture tiles land) */
.tb-silk-surface::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    repeating-linear-gradient(
      45deg,
      rgba(255, 245, 225, 0.032) 0px,
      rgba(255, 245, 225, 0.032) 1px,
      transparent 1px,
      transparent 4px
    ),
    repeating-linear-gradient(
      -45deg,
      rgba(15, 5, 8, 0.055) 0px,
      rgba(15, 5, 8, 0.055) 1px,
      transparent 1px,
      transparent 4px
    );
  /* When using a monochrome Poly Haven / ambientCG tile instead: */
  /* background-image: url("/o/tana-bana/textures/silk-weave.avif"); */
  /* background-size: 220px 220px; mix-blend-mode: soft-light; opacity: 0.14; */
}
```

> **Tussar Ivory reading sections (`#F4EDE0`):** Switch to horizontal slub-like woven texture (`repeating-linear-gradient(0deg, rgba(90, 62, 36, 0.028) 0 1px, transparent 1px 5px)` + `90deg` subtle warp at `0.018` opacity) so body text stays effortless to read (>13:1 contrast with `#1E1315` ink).

### 1.2 Antique Spun Zari Palette & Borders

Never use pure yellow `#FFD700` or chrome-white speculars. Antique spun zari (_kalabattu_) has warm brass-champagne stops:

- Shadow zari: `#8E682B`
- Antique spun zari (base): `#CFA55B`
- Highlight champagne zari: `#EDD6A3`
- Warm gold ink on ivory tussar (WCAG AA for large text/rules): `#8A6526` (use `#5E4315` for small labels on `#F4EDE0` so contrast stays ≥ 7:1).

For geometric **SVG zari borders**, define a reusable `<linearGradient id="tb-zari" x1="0%" y1="0%" x2="100%" y2="0%">`:

```xml
<linearGradient id="tb-zari" x1="0%" y1="0%" x2="100%" y2="0%">
  <stop offset="0%" stop-color="#9E7432" />
  <stop offset="30%" stop-color="#CFA55B" />
  <stop offset="52%" stop-color="#EDD6A3" />
  <stop offset="76%" stop-color="#C2954B" />
  <stop offset="100%" stop-color="#8E682B" />
</linearGradient>
```

Build the border from **1px–1.5px vector hairlines** + tiny repeating diamond _butis_ or _korvai_ temple triangles using `<pattern>` (12–16 px repeat unit, crisp at every DPR, < 1 KB inline SVG).

### 1.3 Animated Light Sweeps (Compositor-Only)

**Rule:** Never animate `background-position` on large containers (forces paint on every frame on budget Android). Instead, sweep a narrow translucent specular sheen inside an `overflow: clip` wrapper using `transform: translateX()`:

```css
.tb-zari-bar {
  position: relative;
  overflow: clip;
}

.tb-zari-bar::after {
  content: "";
  position: absolute;
  inset: -40% -25%;
  width: 38%;
  background: linear-gradient(
    105deg,
    transparent 0%,
    rgba(237, 214, 163, 0.08) 38%,
    rgba(255, 245, 218, 0.34) 50%,
    rgba(237, 214, 163, 0.08) 62%,
    transparent 100%
  );
  transform: translateX(-140%);
  pointer-events: none;
}

@media (prefers-reduced-motion: no-preference) {
  .tb-zari-bar[data-entered="true"]::after {
    animation: tb-sheen 1.8s cubic-bezier(0.22, 1, 0.36, 1) 1 forwards;
  }
}

@keyframes tb-sheen {
  to {
    transform: translateX(360%);
  }
}
```

Fire the sweep **once on section entry** (via `IntersectionObserver`), never continuously flashing across reading content.

### 1.4 Thread-Drawing Paths (_Tana_, _Bana_ & _Gathbandhan_ Knot)

Use `pathLength="1"` on every SVG `<path>` so you never need JS `getTotalLength()` layout reads:

```xml
<path
  class="tb-thread"
  d="M 50 0 C 50 180, 50 320, 50 520"
  pathLength="1"
  stroke="url(#tb-zari)"
  stroke-width="1.25"
  fill="none"
/>
```

```css
.tb-thread {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 1.1s cubic-bezier(0.33, 1, 0.68, 1);
}
.tb-thread[data-drawn="true"] {
  stroke-dashoffset: 0;
}
```

- **Signature Gate Unfurl:** Draw the centre vertical zari seam (`1.1 s`) → bloom the geometric _gathbandhan_ crest (`350 ms`, `opacity` + `scale`) → part the two silk drapes laterally via `transform: translateX(-100%)` / `translateX(100%)` over `1.4 s` (`cubic-bezier(0.19, 1, 0.22, 1)`). Use `will-change: transform` only while the gate is open/animating, then unmount or set `display: none` once parted so it consumes zero GPU memory during scroll.
- **Scroll-linked Two Threads (Family Blessings):** Two opposing curved hairlines (Partner A's warp + Partner B's weft) converge into a minimal 8-node geometric knot driven by CSS `view-timeline` / core's `--p` fallback.

### 1.5 Budget-Android Performance Checklist

- **Zero `backdrop-filter: blur()`** anywhere on silk panels or cards.
- **Zero animated SVG `<feTurbulence>` / `<feSpecularLighting>` / `<feDropShadow>` filters** — SVG filters rasterise on CPU on Mali/Adreno budget GPUs. Bake any subtle grain into a tiny static 256 px AVIF tile.
- **Keep `mix-blend-mode` off large scrolling containers** if FPS drops below 55 on Android WebView — a pre-tinted transparent PNG/AVIF weave tile with normal blending (`opacity: 0.10`) avoids creating expensive blend isolation groups!
- **Below-the-fold sections:** wrap in `content-visibility: auto; contain-intrinsic-size: auto 720px;` and mount below-the-fold sections after Gate Unfurl (same pattern as `opening-credits`, which cut TBT from 1,090 ms to 0 ms).
- **Idle loops:** wrap every ambient shimmer/breathing crest in core's `LoopZone` so animations pause off-screen, and gate under `@media (prefers-reduced-motion: no-preference)`.

---

## 2. Authentic Handloom & Zari Vocabulary and Motifs

Use authentic Indian handloom terminology with quiet precision—never gimmicky puns, never fake "royal" clichés.

### 2.1 Weaving & Structural Glossary (Mapped to Invite Architecture)

| Term                 | Devanagari | Authentic Meaning                                                                       | Respectful Role in _Tana Bana_                                                                                 |
| -------------------- | ---------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| **Tana**             | ताना       | Warp threads stretched lengthwise on the loom                                           | Partner A's family lineage / vertical structural thread                                                        |
| **Bana**             | बाना       | Weft threads woven crosswise through the warp                                           | Partner B's family lineage / horizontal interlacing thread                                                     |
| **Gathbandhan**      | गठबंधन      | Ceremonial knotting of the bride's & groom's garments                                   | Subtle geometric SVG knot linking both households in Family Blessings                                          |
| **Katan**            | कतान       | Pure twisted mulberry silk with crisp, luminous drape                                   | Deep jewel-tone silk folds (Gate, Hero framing, Countdown, Footer)                                             |
| **Tussar / Kosa**    | टसर        | Unbleached raw wild silk with warm ivory-gold slub texture                              | High-contrast reading ground (`#F4EDE0`) for Blessings, Itinerary, Travel, RSVP                                |
| **Zari / Kalabattu** | ज़री        | Fine spun metallic gold/silver thread wrapped around silk core                          | Hairline structural dividers, seam animation, monogram crest                                                   |
| **Kinari / Border**  | किनारी     | Decorative woven selvedge border framing the cloth                                      | Razor-thin geometric SVG top/bottom section borders                                                            |
| **Pallu / Anchal**   | पल्लू / आँचल  | Grand decorative end-piece of a drape                                                   | Opening Hero portrait frame & Closing Fold sign-off                                                            |
| **Zameen**           | ज़मीन       | The calm main field/body of the textile                                                 | Generous whitespace around photography & typography                                                            |
| **Buti / Buta**      | बुटी / बूटा  | Small scattered geometric/floral motif (_buti_) or larger anchor motif (_buta_)         | Minimal 8–12 px geometric diamond/star dividers between sections                                               |
| **Kadwa**            | कडवा       | Painstaking handloom technique where each motif is woven individually with a clean back | Aesthetic ethos: razor-clean vector linework, zero messy visual clutter                                        |
| **Meenakari**        | मीनाकारी   | Jewel-toned silk (_resham_) accents woven beside zari                                   | Subtle per-ceremony colour accent strips on event cards (Haldi turmeric, Mehendi leaf, Wedding garnet/emerald) |

### 2.2 Geometric SVG Motifs That Look Couture (Zero Clipart)

Keep every SVG strictly geometric linework (`stroke-width: 0.75–1.25px`, crisp symmetries):

- **Chauk / Diamond Lattice:** Nested lozenge (`<polygon>`) with a single central dot — references traditional _chatai_ / _buti_ geometry without figurative illustration.
- **Korvai Temple Teeth:** Ultra-fine repeating isosceles triangles (`4×6 px`) along a hairline border — subtle nod to Kanjivaram & Paithani _kinari_ edges.
- **Muthu / Rudraksha Beading:** Tiny evenly spaced 1.5 px gold dots flanking a 0.75 px solid line — adds tactile loom rhythm.
- **Gathbandhan Crest:** Two clean interlocking hairline arcs/loops (infinity/overhand knot silhouette) containing the couple's Latin + Devanagari initials.

### 2.3 Cultural Guardrails

- **No clichés:** Zero cartoon peacocks, elephants, palaces, kalash clipart, or ornate filigree PNGs.
- **Opt-in invocations:** Keep sacred lines (`॥ श्री गणेशाय नमः ॥`, `ੴ`, _Bismillah_, secular blessing) strictly config-driven and opt-in; default symmetric `partnerA` / `partnerB` hosting.
- **Four heritage colourways (regional universality):**
  - _Banarasi Garnet_ (`#5A1721` / `#26090F`) — North/Pan-Indian bridal classic
  - _Kanjivaram Emerald_ (`#122823` / `#091613`) — South/Pan-Indian jewel richness
  - _Kasavu Ivory & Gold_ (`#F7F1E4` / `#E9DEC8` with `#8A6526` antique zari) — Kerala / sunlit daytime elegance
  - _Paithani Plum_ (`#32162B` / `#1B0B17`) — Maharashtrian / evening heritage

---

## 3. CC0 Silk, Linen & Brocade Textures (Verified Links & Licences)

All Poly Haven and ambientCG entries below were verified directly against their live public APIs (`2026-11-27`) and are **CC0 1.0 Universal (Public Domain — zero attribution required, commercial & template-safe)**. Pexels photos are under the **Pexels License** (free use; note in `CREDITS.md`).

| Asset                                                         | Source     | Direct URL                                                                                        | Licence        | Best Use in _Tana Bana_                                                               |
| ------------------------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------- | -------------- | ------------------------------------------------------------------------------------- |
| **Crepe Satin** (`crepe_satin`)                               | Poly Haven | <https://polyhaven.com/a/crepe_satin>                                                             | CC0 1.0        | Primary silk sheen + fine satin weave tile (use `1K` diffuse/roughness map)           |
| **Quatrefoil Jacquard Fabric** (`quatrefoil_jacquard_fabric`) | Poly Haven | <https://polyhaven.com/a/quatrefoil_jacquard_fabric>                                              | CC0 1.0        | Subtle red/burgundy brocade damask texture for Gate or Hero border band               |
| **Velour Velvet** (`velour_velvet`)                           | Poly Haven | <https://polyhaven.com/a/velour_velvet>                                                           | CC0 1.0        | Soft matte depth map for deep Garnet/Plum shadow scrims                               |
| **Rough Linen** (`rough_linen`)                               | Poly Haven | <https://polyhaven.com/a/rough_linen>                                                             | CC0 1.0        | Desaturate & invert/tint for raw **Tussar Ivory (`#F4EDE0`)** woven paper-silk ground |
| **Crepe Georgette** (`crepe_georgette`)                       | Poly Haven | <https://polyhaven.com/a/crepe_georgette>                                                         | CC0 1.0        | Fine airy drape micro-grain (subtle overlay for lighter cards)                        |
| **Fabric082A** (fine smooth grey woven)                       | ambientCG  | <https://ambientcg.com/a/Fabric082A>                                                              | CC0 1.0        | Neutral grey micro-weave—ideal universal `soft-light` tile across all 4 colourways    |
| **Fabric036** (clean smooth woven)                            | ambientCG  | <https://ambientcg.com/a/Fabric036>                                                               | CC0 1.0        | Crisp plain-weave silk warp/weft grain                                                |
| **Fabric019** (white woven cloth)                             | ambientCG  | <https://ambientcg.com/a/Fabric019>                                                               | CC0 1.0        | Raw tussar / Kasavu ivory ground texture                                              |
| **Gold Silk Folds** (photo)                                   | Pexels     | <https://www.pexels.com/photo/close-up-shot-of-a-gold-textile-6037948/>                           | Pexels License | Reference or blurred metallic backdrop accent for Zari swatch/medallion               |
| **Shimmering Gold Fabric** (photo)                            | Pexels     | <https://www.pexels.com/photo/close-up-of-shimmering-gold-fabric-with-elegant-textures-4863060/>  | Pexels License | Macro zari texture reference / cropped accent strip                                   |
| **Traditional Kanchipuram Silk** (photo)                      | Pexels     | <https://www.pexels.com/photo/colorful-traditional-silk-fabrics-from-kanchipuram-india-10317127/> | Pexels License | Mood/palette colour-grading reference (do not use raw behind text)                    |

### Processing Pipeline Tip (`sharp`)

Download only the `1K` colour (albedo) map from Poly Haven or ambientCG, then process via `sharp` into a **seamless 256×256 px or 384×384 px monochrome tile**:

```ts
await sharp(inputPath)
  .resize(320, 320)
  .grayscale()
  .normalise({ lower: 15, upper: 85 }) // tame extreme dark/light blotches so tile never looks dirty
  .avif({ quality: 52 })
  .toFile("public/o/tana-bana/textures/silk-weave.avif");
```

Target **≤ 12 KB** per tile. Keeping the tile monochrome means one single 10 KB asset works across all four regional colourways (Garnet, Emerald, Kasavu, Plum).

---

## 4. Couture Fonts (OFL, Devanagari & Marathi-Safe)

Per `src/originals/core/fonts/langFonts.ts` and `originals/research/marathi/language-and-copy.md`, `useLangFonts()` **throws at runtime** if `mr` is omitted or leads with a font lacking Marathi `locl` (`ल`, `श`, eyelash `ऱ्य`). Do **not** use `Bodoni Moda` (Opening Credits), `Eczar` (Rann), `Cormorant`, or `Gotu`.

### Recommended Couture Pairing for _Tana Bana_

| Role          | Language    | Font (Google Fonts, SIL OFL 1.1)                                                  | Why It Works & Caveats                                                                                                                                                                                                                                                   |
| ------------- | ----------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Display**   | `en`        | **Prata** (400) — or **Fraunces** (300–500, opsz + italic)                        | **Prata** has sharp Didone teardrop terminals that read like couture zari embroidery (note: **400 only, no italic** — pair with _Fraunces Italic_ or avoid italic display).                                                                                              |
| **Display**   | `hi` / `mr` | **Tiro Devanagari Marathi** (400 + italic) or **Noto Serif Devanagari** (400–600) | **Tiro Devanagari Marathi** is rooted in 19th-century Nirnaya Sagar letterpress and uses Marathi `ल`/`श` as **default glyphs** (safe even on iOS Safari without `locl`). **Noto Serif Devanagari** (verified `MARATHI_FONTS`) gives 500–600 weight options on dark silk! |
| **Body / UI** | `en`        | **Plus Jakarta Sans** (400, 500, 600)                                             | Refined geometric-humanist sans with crisp tabular numerals for schedules & RSVP.                                                                                                                                                                                        |
| **Body / UI** | `hi` / `mr` | **Noto Sans Devanagari** (400, 500) or **Mukta** (400, 500, 600)                  | Both verified in `MARATHI_FONTS` with full `MAR` `locl` and eyelash `ऱ्य`.                                                                                                                                                                                                |

### Drop-in `LangFontStacks` Config

```ts
import type { LangFontStacks } from "../core";

export const TANA_BANA_FONTS: LangFontStacks = {
  en: {
    display: '"Prata", Georgia, serif',
    body: '"Plus Jakarta Sans", system-ui, sans-serif',
  },
  hi: {
    display: '"Noto Serif Devanagari", "Tiro Devanagari Marathi", serif',
    body: '"Noto Sans Devanagari", "Plus Jakarta Sans", sans-serif',
  },
  mr: {
    display: '"Tiro Devanagari Marathi", "Noto Serif Devanagari", serif',
    body: '"Noto Sans Devanagari", "Mukta", sans-serif',
  },
};
```

### Mandatory Indic Typography Hygiene

- **Zero `letter-spacing`** on `[lang="hi"]` and `[lang="mr"]` elements (`letter-spacing: 0` explicitly reset on uppercase/tracked classes).
- **Never split Devanagari into per-character `<span>`s** — animate whole lines via `clip-path: inset(0 0 100% 0) → inset(0)` + `translateY`.
- **Line height ≥ 1.6** on Devanagari body, **≥ 1.3** on Devanagari display (protects upper _matras_ and lower _ukars_).
- **Self-hosted WOFF2 subsetting:** pass `--layout-features='*'` in `pyftsubset` so OpenType `locl`/`MAR` tables are never stripped, and include `ऱ`, `ळ`, `ॲ`, `ऑ`, and Devanagari digits `०–९`.

---

## 5. Music: Shehnai, Sitar & Sarangi Instrumentals (With Licences)

Audio **must** stay `preload="none"`, start only after the user taps **"Unfold the Invitation"** (via core `AudioGate`), fade in smoothly over 1.8–2.0 s, and expose a persistent mute button. Encode final track to **64–80 kbps AAC `.m4a`** (≤ 600–900 KB for a 60–90 s loop).

### Ranked Usable Options

| #   | Track / Source                                   | Artist                                     | Instruments / Vibe                                        | Licence                                                                                       | Link & Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --- | ------------------------------------------------ | ------------------------------------------ | --------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | **Santoor And Tabla At Assi Ghat, Varanasi**     | Samuel Corwin                              | Santoor, soft tabla — authentic Banaras evening warmth    | **CC BY 4.0** (commercial-safe, credit in Footer + `CREDITS.md`)                              | [Chosic / FMA](https://www.chosic.com/track-url/28091/santoor-and-tabla-at-assi-ghat-varanasi-by-samuel-corwin/)                                                                                                                                                                                                                                                                                                                                                   |
| 2   | **Dhaka**                                        | Kevin MacLeod                              | Sarod, dilruba (bowed string like sarangi), tanpura drone | **CC BY 4.0** (commercial-safe, credit required)                                              | [Incompetech — Dhaka](https://incompetech.com/music/royalty-free/index.php?search=Dhaka) · Calm, stately, dignified                                                                                                                                                                                                                                                                                                                                                |
| 3   | **Vadodora Chill Mix**                           | Kevin MacLeod                              | Sitar, bansuri flute, tanpura, light percussion           | **CC BY 4.0** (commercial-safe, credit required)                                              | [Incompetech — Vadodora](https://incompetech.com/music/royalty-free/index.php?search=Vadodora) · Warm gentle scroll bed                                                                                                                                                                                                                                                                                                                                            |
| 4   | **A Man Approaches with Bowed Sitar, Rishikesh** | Samuel Corwin                              | Bowed sitar + atmospheric drone                           | **CC BY 4.0** (commercial-safe, credit required)                                              | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Samuel_Corwin_-_01_-_A_Man_Approaches_with_Bowed_Sitar_Rishikesh.ogg) / [FMA](https://freemusicarchive.org/music/Samuel_Corwin/)                                                                                                                                                                                                                                                                       |
| 5   | **sarangi1** + **Tanpura 10** (layered drone)    | `sarman1234` / `sankalp`                   | Solo acoustic sarangi + big acoustic tanpura drone        | **CC0 1.0** (Public Domain)                                                                   | [Freesound](https://freesound.org/) — search `sarangi1 sarman1234` and `Tanpura 10 sankalp` (verify CC0 badge on download)                                                                                                                                                                                                                                                                                                                                         |
| 6   | **Indian Sarangi Pack**                          | `Johnnydhol` (The Dhol Foundation Archive) | Bowed sarangi phrases with natural sympathetic resonance  | **CC BY** (credit required)                                                                   | [Freesound](https://freesound.org/) — search `Johnnydhol sarangi`                                                                                                                                                                                                                                                                                                                                                                                                  |
| 7   | **Shehnai (Honest Gap + Options)**               | Various                                    | Authentic auspicious wedding shehnai                      | **Pixabay Content License** (hosted invites only; save cert) OR **Commission / Stable Audio** | Clean studio CC0/CC-BY solo shehnai does **not** exist on FMA/Incompetech. For the prototype: either use **Dhaka / Vadodora / Santoor at Assi Ghat (CC BY 4.0)** right now, OR pull a clean Pixabay shehnai instrumental (save licence cert; mark clearly in `public/o/tana-bana/CREDITS.md`). If using any copyrighted reference track temporarily, mark `COPYRIGHTED — replace before selling` in `CREDITS.md` and credit it visibly in the Closing Fold footer. |

> **Recommendation for fast build today:** Ship with **Kevin MacLeod — _Dhaka_** (sarod + dilruba + tanpura, CC BY 4.0) or **Samuel Corwin — _Santoor And Tabla At Assi Ghat, Varanasi_** (CC BY 4.0) — both are verified clean, dignified, zero Content ID risk, and match the Banarasi silk mood immediately without sounding cheesy.
