# Visual, Film & Interaction References — Tana Bana & Vachan

_2026-11-27 · Links only (zero downloaded copyrighted media) + analysis of what makes these references feel genuinely couture rather than template-grade._

---

## 1. Luxury Indian Textile & Craft Houses (Primary for _Tana Bana_, Material Depth for _Vachan_)

- **Raw Mango** — <https://rawmango.com/>
  - _Why study it:_ The gold standard for modern Indian handloom restraint. Deep jewel-toned silks framed against calm ivory/stone negative space; photography leads, zero decorative borders cluttering portraits, unhurried typography with zero "royal wedding" clichés.
- **Ekaya Banaras** — <https://ekaya.in/>
  - _Why study it:_ Translates authentic Banarasi _katan_, _kadwa_, and _zari_ heritage into contemporary high-fashion editorial pacing. Notice how close-up fabric texture and calm monochrome typography elevate silk without ever turning kitschy.
- **Tilfi Banaras** — <https://tilfi.com/>
  - _Why study it:_ Storytelling around craft provenance (_jangla_, _meenakari_, handloom warp/weft) paired with refined serif hierarchy and warm earthy-ivory reading grounds that elders and younger buyers both admire.
- **Sabyasachi** — <https://sabyasachi.com/>
  - _Why study it:_ Rich crimson/garnet, deep emerald, antique spun gold, and candlelit portraits that keep natural warm skin tones luminous against dark velvety shadows.
- **Good Earth** — <https://www.goodearth.in/>
  - _Why study it:_ Tussar ivory, antique brass hairlines, gentle spacing, and tactile warmth—a masterclass in keeping traditional Indian hospitality serene rather than busy.
- **Vogue India Weddings** — <https://www.vogue.in/weddings>
  - _Why study it:_ Editorial cropping, caption pacing, and how contemporary Indian bridal photography balances solemnity with joy.

---

## 2. Global High-Jewellery & Couture Maisons (Primary for _Vachan_'s Emerald/Gold & _Tana Bana_'s Sheen)

- **Cartier** — <https://www.cartier.com/> · Awwwards features:
  - _Cartier — Into the Wild_: <https://www.awwwards.com/sites/cartier-into-the-wild>
  - _365 · A Year of Cartier_: <https://www.awwwards.com/sites/365-a-year-of-cartier>
  - _Why study them:_ Nocturnal dark luxury where a single fine gold line or beam of light guides the eye; zero neon glow, ultra-disciplined spacing, and slow, weighted transitions.
- **Van Cleef & Arpels** — <https://www.vancleefarpels.com/>
  - _Why study it:_ Poetic dark-velvet storytelling, delicate geometric motifs, and gold hairline framing that feels heirloom and delicate rather than heavy.
- **Boucheron** — <https://www.boucheron.com/>
  - _Why study it:_ High-contrast editorial serif typography paired with macro light sheen and quiet luxury micro-interactions.
- **Hermès** — <https://www.hermes.com/>
  - _Why study it:_ Silk scarf craft storytelling—treating textiles as living objects with warp, weft, and tactile fold weight.

---

## 3. Indian Wedding Films & Photography Benchmarks (Emotional Tone & Voice Pacing)

- **The Wedding Filmer** — <https://www.theweddingfilmer.co.in/>
  - _Why study it (core benchmark for **Vachan**):_ Invented the modern voice-led Indian wedding film. Notice how a 15–25 second sincere spoken vow or an elder's quiet blessing—paired with restraint, silence around the words, and candlelit portraiture—creates goosebumps without melodrama.
- **House on the Clouds** — <https://www.houseontheclouds.com/>
  - _Why study it:_ Sincere, documentary-first intimacy. Never feels staged or gimmicky; couples and parents look dignified and deeply loved.
- **Stories by Joseph Radhik** — <https://www.storiesbyjosephradhik.com/>
  - _Why study it:_ Colour-grading benchmark for both templates—lush jewel tones (garnet, emerald, gold) with velvety lifted blacks and natural warm skin highlights so photos never clash with dark silk or tussar backgrounds.
- **The Wedding Story** — <https://www.theweddingstory.in/>
  - _Why study it:_ Multi-generational warmth—giving parents and grandparents real screen dignity alongside the couple.

---

## 4. Relevant Codrops Interactive & Motion Demos

- **SVG Clip-Path Text Animations** — <https://tympanus.net/codrops/2024/01/17/svg-clip-path-text-animations/>
  - _Relevance (both templates):_ Clean whole-line mask reveals that never split Indic characters into per-letter spans, keeping Devanagari _shirorekha_ and Marathi _jodakshare_ intact.
- **Shape Slideshow with Clip-Path** — <https://tympanus.net/codrops/2021/03/10/shape-slideshow-with-clip-path/>
  - _Relevance (**Tana Bana**):_ Overdamped curtain/drape reveals using compositor-friendly `clip-path` and `transform`—ideal reference for silk fold parting and portrait reveals.
- **Fullscreen Clip-Path Transitions** — <https://tympanus.net/codrops/2019/10/16/fullscreen-clip-path-transitions/>
  - _Relevance (**Tana Bana** & **Vachan**):_ Framing full-bleed portraits cleanly into structured editorial layouts without jarring cuts.
- **Creative Audio Visualizers** — <https://tympanus.net/codrops/2018/03/06/creative-audio-visualizers/>
  - _Relevance (**Vachan**):_ Minimal single-line acoustic wave geometry. (Note: borrow the visual restraint of a single vibrating string, but implement it in Vachan via our lightweight 5-point SVG `<path>` + precomputed `peaks.json` rather than heavy p5.js/canvas!)
- **Audio Reactive Shaders with Three.js and Shader Park** — <https://tympanus.net/codrops/2023/02/07/audio-reactive-shaders-with-three-js-and-shader-park/>
  - _Relevance (**Vachan**, cautionary study):_ Shows how smooth amplitude damping (slow attack, gentle decay) makes sound feel organic rather than jittery—apply that exact easing math (`amp += (target - amp) * 0.22`) to our SVG gold filament while skipping WebGL entirely for ₹10K Android performance.

---

## 5. What Makes These References Feel Premium (vs. What Breaks the Spell)

| Premium Signal (Do This)                                                                                 | Template-Killer (Avoid This)                                                               |
| -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| **Matte antique gold (`#CFA55B` → `#EDD6A3`)** with subtle directional sheen                             | Saturated `#FFD700` yellow borders, bevelled 3D drop shadows, or nonstop sparkling glitter |
| **Generous breathing room (_zameen_):** 35–45% calm silk or tussar space around photos & names           | Crowding every viewport with ornaments, badges, corner flourishes, and floating pills      |
| **Overdamped, weighted motion (`cubic-bezier(0.19, 1, 0.22, 1)`):** cloth and light settle slowly        | Bouncy springs, fast pop-ins, or noisy equaliser bars bouncing wildly during a solemn vow  |
| **Unified photo colour grading:** warm shadows harmonised to `#1A0E10` (Tana Bana) or `#0E1A18` (Vachan) | Raw ungraded bright-white daytime stock photos pasted like harsh rectangles onto dark silk |
| **Restrained micro-texture:** 8–14% opacity weave grain you _feel_ before you notice                     | High-contrast busy brocade patterns behind body paragraphs that ruin elder readability     |
| **Dignified copy & hierarchy:** calm family honorifics, clear dates/venues, effortless RSVP              | Cute UI metaphors, playful emoji clutter, or burying the date/venue behind gimmicks        |
| **Silence & sound with poise:** tap-gated audio, smooth 1.8 s fade-in, always-visible transcripts        | Autoplay audio, clipped harsh TTS, or content hidden behind a Play button for muted elders |
