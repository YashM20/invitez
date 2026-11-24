# Design system — Missing Piece (marketing site + template layer)

Machine-readable version: `design-tokens.json`. Measured from computed styles of all 11 marketing pages at 390 px and 1440 px (`../*/raw/_extract.json` → `typo`, `radii`, `shadows`, `btns`, colour histograms) plus the Framer source (`js/sources/`) and Agents A/B's template `meta.json` files.

## 1. Character
Two deliberately separate visual worlds:
1. **The shop** (missingpieceinvites.com) — Apple-style *monochrome product page*: white canvas, black ink, one typeface (Manrope), black pill buttons, 1 px black outlines, generous whitespace, product imagery (device mock-ups, 3D icons, a 3D-render couple) doing all the colour work. A recurring "ruler" motif — 1 px rule with end ticks — frames the nav and every section label.
2. **The templates** — maximalist, hand-painted Indian-miniature / storybook illustration in saturated palettes, classical serif display type (Cormorant family, Aboreto), Devanagari/Urdu lines, slow cinematic rising animations, music.

The rebuild should keep the shop's system tiny and let each template bring its own tokens.

## 2. Typography
- **Manrope** 400/500/600/700/800 for everything on the shop. Negative tracking ≈ −0.03 em on nearly all sizes (Framer letter-spacing −3 %); body 15 px uses −0.01 em.
- Blog article bodies switch to **Inter** 18/28.8.
- Scale (desktop → phone):

| token | desktop | phone | used for |
|---|---|---|---|
| display | 49/58.8 700–800 | 36/43.2 | home hero H1 |
| display-xl | 70/84 700 | – | blog post titles |
| h1 | 30/36 700 | 31/37.2 700 | section headings (all pages) |
| card-title | 26/31.2 700–800 | 25/30 600–700 | footer CTA, subscribe, card names |
| lead | 24/29 400 | 24/29 | feature statements |
| body-lg | 20/24 400 (700 emph.) | same | about/legal copy, menu links, card names |
| body | 16/25.6 400 | same | blog/legal lists |
| body-sm | 15/19.5 400 | same | FAQ answers, footer links |
| ui | 14/16.8 600 white | 14 or 17 600 | buttons, price pills |
| ui-text | 14/16.8 400 #3b3b3b | same | card descriptions, sub-heads |
| micro | 10/12 500 #a6a6a6 | 8/9.6 | feature labels, "© Not for Re-Sale", "Select Religion" |
| menu-title | 48 800 | 48 800 | drawer "Menu" |

- Templates: **Cormorant / Cormorant Upright / Cormorant Infant / Cormorant Unicase** (names, headings), **Aboreto** (caps titles/event names), **Yaldevi** (body), **Gotu** (Devanagari mantra), Manrope only in demo chrome. All Google Fonts (OFL) — safe to reuse.

## 3. Colour
- Shop: `#ffffff` page; ink `#000` / `#1c1c1c` / `#1e1e1e`; secondary `#3b3b3b`, muted `#5e5e5e`, label `#a6a6a6`; light panels `#f7f7f7 / #f3f3f3 / #f0f0f0`; drawer overlay `rgba(0,0,0,.4)`. **No accent colour.**
- Shader cards: WebGL warp gradient, presets *Mist* (`#cfcfcf/#000/#fff`, speed 36) and *Pulse* (`#fff/#000/#fff`, speed 8).
- Templates: one palette per design, sampled from screenshots + CSS (full list in `design-tokens.json → templates.palettes`), e.g. City: sky blue `#29639e`, teal `#48a286`, ochre `#9f8540`, lantern yellow `#fecf15`, cream `#f3ecba`; Raabta 2: deep teal `#23718a` + gold `#dace9d`; Thalassa: lilac `#e6d3ff` / violet `#4e3474`.

## 4. Shape, borders, elevation
- Radii in use (count): 10 px (most), 1 px rules, **50–60 px pills**, 30/40 px cards, 20–21 px tiles, 6 px label chips, 999 px chips, 38.81 px device frames.
- Borders: 1 px solid black is the primary "surface" treatment (cards, chips, menu ring, footer CTA). Dividers `#e8e8e8`.
- Shadows are rare and used only on product imagery: carousel cards `0 32–49px 76px rgba(0,0,0,.39)`; chips `0 2px 6px rgba(0,0,0,.47)`; Load More inset `0 1px 5px rgb(99,99,99) inset`; one 8-layer "elevated" stack for floating mock-ups.

## 5. Components (shop)
| component | spec |
|---|---|
| Primary button | black `#000`, white Manrope 14/600, padding 15×30, radius 60, h 47–48; no hover state |
| Price pill | black, white 14/600 (17 on phone), padding 10, radius 30 — "INR 3999" → Razorpay |
| Chip / tab | h 40, radius 999; Default = 1 px black outline; Active = black fill |
| Section label | outlined 6 px-radius tag sitting on the tick-ruler ("New Releases", "Features", "Testimonials") |
| Product card | 1 px-bordered rounded frame, device mock (MacBook / hand-held phone) with CMS cover, eye-icon demo link, name + price pill row, description, category tag |
| Feature row | 80 px 3D icon + micro label + 24 px statement, rows split by hairlines; sticky heading column |
| How-to card | 1 px border, radius 20, media (autoplay video) + step title 14/800 + 20/400 copy |
| Comparison table | 4 cols, icon row labels, bold black "Missingpiece" column |
| Testimonial card | 280×523, radius 30, photo + gradient + quote; in a Ticker marquee |
| Accordion | "+" + 15/500 question, hairline divider; answer opacity/height reveal |
| Shader card | WebGL gradient, radius 23/29, centred heading + CTA/form |
| Drawer menu | vaul bottom sheet, white, handle 48×6 |
| Footer | 3-column (brand/help, pages, CTA card with 3D couple) + bottom bar |

## 6. Motion language
- Load-in: opacity 0→1 springs (bounce 0.2; 0.4 / 1 / 1.5 / 2.3 s) with small offsets (y −20, x −100); hero text blur(10px)+y10 → sharp, per word/character stagger.
- Ambient: 3D card ring `rotateY -360°` every 50 s (linear, perspective 800); testimonial ticker 50 px/s; slow shader swirl.
- Layout: CSS sticky heading + sticky card stack (no scroll-linked transforms on the shop).
- No hover animations; no page transitions; no smooth scroll on the shop (Lenis only on template demos).
- Templates: **y +400 → 0 over ~5.5 s spring (bounce 0)** for illustration layers, many sticky parallax layers, Lenis smooth scroll (duration 1–3 s), pulsing double-ring CTA buttons, slideshow galleries, countdown, music toggle, petal particles (City 3).

## 7. Imagery
- Shop: device mock-ups (MacBook, hand-holding-iPhone photo), glossy 3D icons (piggy bank, magnifier, camera, timer, Ganesha, padlock — AI-generated style), 3D-render bride & groom, real couple photos in testimonials.
- Templates: full-bleed painted illustrations (palaces, temples, lanterns, vintage cars, monsoon mountains, beaches), damask textures, ornate frames, Ganesha/deity line art — all PNG, often 2–4 MB each. These are Missing Piece's copyrighted assets (see `../../REBUILD_PLAN.md` §licensing).
