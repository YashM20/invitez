# Whimsical — rebuild spec

Storybook / paper-cut fairytale invite for a Christian (Western) wedding: night-sky blue paper with gold stars, gilded leaf arch, hot-air balloon with a shoe, castle on clouds, fairies, a ring-shaped waterfall. Price INR 3999, checkout `https://rzp.io/rzp/whimsical`. Source of truth for all numbers below: Part B (generated) + `layer-tree.json` / `animations.json` in this folder.

## A1. Recommended stack

- **Next.js / React + Motion (framer-motion) + Lenis.** Every Framer effect used here maps 1:1 to Motion: on-load `initial→animate` springs, `whileInView` appear effects, infinite `repeat: Infinity, repeatType: "mirror"` loops, and `useScroll`+`useTransform` for the scroll-linked ring rotation. Plain HTML/CSS + GSAP ScrollTrigger works equally well (no layout animation or shared-layout tricks are used).
- Lenis: Framer's `SmoothScroll_Prod` code component bundles Lenis with `duration = intensity / 10`; intensity is **30 on Phone/Desktop (→ `duration: 3`) and 10 on Tablet (→ 1)**. A 3 s glide is very floaty; `duration: 1.2–1.6` is a saner default for a rebuild.
- Breakpoints (Framer): Phone `≤809.98px`, Tablet `810–1199.98px`, Desktop `≥1200px`. The design is authored at 390 (phone) and 1440 (desktop) widths; Tablet mostly reuses Desktop layers with scaled sizes (`layer-tree.json → trees.tablet`).
- Art is 100 % raster: every illustration is a separate transparent PNG (1–3k px wide). Serve them through `next/image` / AVIF; the demo ships ~50 MB of PNGs.

## A2. Page shell & z-order

```
<body bg = linear-gradient(#022938 0%, #88b2a0 98%)>      (root stack, framer-uDcZZ)
  Lenis smooth scroll (whole page)
  [sticky z10] Buy pill            — DEMO ONLY (mobile: sticky top 620 → pill at y≈636, centred, 246×48; desktop: top-right 1154,27)
  [sticky z10] Music toggle        — 40×40 gold circle (rgba(171,149,70,.9)), play/pause icon; mobile bottom-right (321,639); desktop top-right (1244,99)
  [sticky z9/10] 5 × Watermark     — DEMO ONLY ("Missingpiece" logo pill, opacity .37, blend exclusion) at staggered offsets
  [abs  z9] "Trans" full-screen overlay image inside a watermark wrapper (CrkrJDdeoM65OHFWoOmjt0Jln9Y.png, 392×850) — demo/transition veil
  Section 1  Hero            (m 1408px / d 2785px)
  Section 2  Invite + Events (m 3738 / d 2731)
  Section 3  Map CTA + Meet the Bride & Groom + SlideShow (m 2542 / d 2309)
  Section 4  RSVP CTA + Things to know (m 2728 / d 1730)
  Footer     Instagram CTA + Countdown + closing line (m 1729 / d 1193)
```
Every section = `position:relative; overflow:hidden` stack with a full-bleed textured background PNG (`Content` image, e.g. Section 2 mobile `assets/images/OhKsaRXATwXiQKdJxCPeJ5gOLoY.png` 1605×9558, desktop `SPr0bvMk9Lu3lQOpXzLoknBPaJo.png`) as the bottom layer, then absolutely-positioned decorative PNG layers (z 0–2), then the text stack. Sections butt against each other; the scalloped/arched top edge of each new colour band is baked into its background PNG, not CSS.

## A3. Sections

### Hero (Section 1)
- **Layers (back→front, z):** Starbase/sky texture (z1) → "Star base 3" lower sky (z0) → Hills (z1) → Trees left/right (z1, huge, mostly off-canvas) → Centre leaves / Leaves L/R / Big leaves L/R (z1, the gilded leaf arch) → Paper borders L/R (z1, gold paper strips running full height) → Hot-air balloon + shoe (z1) → The moon (z1) → Hotel = castle on clouds (z2) → "The top" (z2: names block on the star sky + the leaf arch top) → Angels L/R + "A - vector" filigree + Bottom flowers (z2) at the bottom edge.
- **Text:** `Joshua` (Cormorant Infant 55 px) / `weds` (Cormorant Unicase 30 px) / `Vanessa` (Cormorant Upright 55 px), gold `#ac9545`, centred in the star sky above the arch. Desktop sizes in Part B.
- **On-load motion (Phone only for most):** Hotel from `y 18, opacity 0` (spring 3 s), balloon from `x -21, y 83` (spring 6 s), trees slide in from `x -65` / `x 102` (2.5 s / 5 s), leaves drop from `y -70` (5 s), big leaves from `y -200` (6 s), centre leaves from `y -100` (desktop/tablet) or `scale 1.3, y -10` (phone). All springs `bounce 0.2`.
- **Ambient loops (all breakpoints, mirror):** Hotel drifts `x 0→84` 5 s; balloon `x 16, y -24` 3.5 s; moon rocks `rotate 0→10` 3 s linear; hills bob `y 18` 5.6 s; trees sway `x ∓33` 4 s; leaves bob `y ±10–14` 4 s; ease `[0.44,0,0.56,1]` unless noted.
- Mobile vs desktop: same layer set; desktop canvas 1440×2785 with the castle and balloon much larger. Below the arch the hero continues into a diamond-ring waterfall + kneeling-proposal vignette framed by the paper borders and the two fairies (Angels).

### Invite + Events (Section 2)
- Background: deep-teal damask PNG. Floating extras: moon (left), "Hot air balloon + jotti" (right), castle (right), each with the same loop drift.
- Invite text stack (centre): host line → request line → relation line (Cormorant Upright 20 px, gold) → names `Joshua & Vanessa` (Cormorant Upright 70 px mobile / 150 px desktop, "&" 156 px) → "Daughter of" → bride's parents → "On the following events".
- **Event cards** (component `Variant 1`, 5 instances): arched illustrated portrait (`Event image`, 1696×2528 PNG shown at 244×369 mobile / ~429 wide card on desktop) with small balloon / castle-on-cloud / crescent-moon stickers overlapping the arch edge, then `Event name` (Cormorant Infant 45 px) and 4 detail lines (Cormorant 14 px: date, venue, time, attire) + "See the route" (Cormorant 14 px bold, lavender `#e6d3ff`).
- Layout: mobile = single column, card pitch ≈599 px; desktop = flex-wrap row, 3 + 2 centred (cards 429×559, gap 10, second row offset).

### Map CTA + Meet the Bride & Groom (Section 3)
- **CTA ring component** (`CTA - Location`, shared with RSVP/Instagram CTAs): a stack of 2 concentric scalloped ring PNGs (outer 1096 px on mobile, inner 716 px) centred on a solid disc, icon (ring/diamond illustration) + "See the / route" (Cormorant Upright 70 px) + "Click to open the map" (Cormorant 20 px). The outer ring **rotates continuously** (`rotate 0→365`, 10 s, mirror) **and** is scroll-linked (`rotate 1002→0` across the viewport) — implement as one `useScroll` rotate plus a CSS keyframe spin on a wrapper. Whole CTA is a link (demo: `https://missingpiecedesign.com/` placeholder → real Google Maps URL).
- Meet the… : hearts icon, "MEET THE" (Cormorant 30 px, letter-spacing 5.7 px, navy `#0c4860`), "Bride & Groom" (Cormorant Upright 90 px), couple message (Cormorant 19 px).
- **SlideShow** (Framer SlideShow code component): 4 portrait photos (`Wedding shoot 1–4`, 1080×1350 JPEG) in an oval mask (`borderRadius 300`) inside a cobalt baroque frame PNG; autoplay every **2 s**, direction left, draggable, 1 item visible, transition `spring(stiffness 200, damping 40, mass 1)`, white progress dots (4 px, gap 10, inactive opacity .5) and 40 px arrows at bottom-middle (`arrowPadding -86`). Rebuild with Embla/Keen or a Motion `AnimatePresence` slider.

### RSVP + Things to know (Section 4)
- Purple floral (rose damask) background; top edge is a scalloped cream band.
- CTA ring (WhatsApp variant): "Looking forward / to see you" (Cormorant Upright 50 px) + "Click the link to RSVP"; link `https://wa.me/91XXXXXXXXXX`.
- Things to know: header icon + "Things to know" (Cormorant Infant 60 px cream `#f6e1bb`) + intro paragraph (Cormorant Infant 20 px). 4 info items (icon 119 px + title Cormorant Upright 59 px + text Cormorant 15 px): Instagram, Weather, Attire, Parking. Mobile = vertical list; desktop = 4-column row.

### Footer
- Pale-yellow damask background with a dark-blue scalloped header band.
- CTA ring (Instagram variant): "Follow the action" + "Click the link to open Instagram" → Instagram profile.
- Countdown: "The countdown begins" (Cormorant Upright 53 px violet `#44139b`) + Framer **Countdown** code component (target `2026-03-10T00:00:00Z`, `DD:HH:MM` with dots, seconds hidden, tabular nums, Cormorant Upright 34 px w500). It shows `00:00:00:00` once the date has passed.
- Closing line + "© Missing Piece 2025" (Cormorant Upright 14 px).

## A4. Shared components to build once

| Component | Props | Notes |
|---|---|---|
| `EventCard` | name, date, venue, time, attire, mapUrl, image | arched portrait + overlapping sticker; Framer component exposes exactly these props (`attire, date, event, image, location, venue`) |
| `RingCTA` | title (2 lines), subtitle, href, icon, ringImages[2], discColor | outer ring loop-spin + scroll-rotate; 3 instances (map / WhatsApp / Instagram) |
| `MusicToggle` | src, autoplay, loop | Framer Audio: `playing: true, loop: true, pauseOnExit: true`; 40 px gold circle; idle "pulse" loop `scale 1→1.1` spring 1 s mirror. Browsers block autoplay with sound, so show play icon until first tap |
| `Countdown` | targetISO, showSeconds=false | replicate Framer `Countdown` (updates each second, zero-pads, `00:00:00:00` when past) |
| `SlideShow` | slides[], intervalS=2 | see above |
| `InfoItem` | icon, title, text | Things-to-know tiles |
| `Floaty` | loop target, duration, ease | wrapper for every drifting decoration (mirror loop) |

## A5. Demo-only — drop it
- **Buy pill** (`Buy button stack`, "Buy Now / INR 3999" → rzp.io) and its appear animation.
- **5 × Watermark** layers ("Missingpiece" logo, opacity .37, blend exclusion) and the "Trans" veil overlay inside one of them.
- Framer badge / `Badge.*.mjs`, editor bar, analytics (GA `G-VCMPQ02N6E`, Contentsquare, pixelflow).
- Placeholder links: map → `missingpiecedesign.com`, WhatsApp `91XXXXXXXXXX`, Instagram → the shop's own profile.
- "© Missing Piece 2025", "Mittal family…" (copy left over from another template), layer names like `Aaditya`, `Veera`, `#BadriKiDulhania`, `ChatGPT Image Aug 20, 2025…` (leftovers from the Hindu template it was cloned from).


---

# Part B — generated reference data

Everything below is generated from `rebuild/layer-tree.json`, `rebuild/animations.json`, `raw/section-digest.json` and `assets-manifest.json` (Playwright-computed values at 390×844 mobile and 1440×900 desktop). Rects are `[x,y w×h]` in CSS px, page coordinates.

Page heights: mobile 12152px, tablet 10947px, desktop 10755px


## B1. Persistent overlays (sticky / fixed layers)

| Viewport | Layer | rect | style | contains |
|---|---|---|---|---|
| mobile | Watermark | [0,10 390×1] | position=sticky, top=10px, z=9 | Watermark, Variant 1, Missing Piece Logo |
| mobile | Buy button stack | [0,620 390×1] | position=sticky, top=620px, z=10 | Buy button stack, Variant 1, ₹ 5999 |
| mobile | Watermark | [0,10 390×1] | position=sticky, top=10px, z=9 | Watermark, Variant 1, Missing Piece Logo |
| mobile | Watermark | [0,10 390×1] | position=sticky, top=10px, z=9 | Watermark, Variant 1, Missing Piece Logo |
| mobile | Watermark | [0,10 390×1] | position=sticky, top=10px, z=9 | Watermark, Variant 1, Missing Piece Logo, Trans |
| mobile | Watermark | [0,10 390×1] | position=sticky, top=10px, z=9 | Watermark, Variant 1, Missing Piece Logo |
| mobile | Music | [195,620 1×1] | position=sticky, top=620px, z=10 | Music, Add your music file |
| desktop | Buy button stack | [0,0 1440×1] | position=sticky, top=0px, z=10 | Buy button stack, Variant 1, ₹ 5999 |
| desktop | Watermark | [0,130 1440×1] | position=sticky, top=130px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| desktop | Watermark | [0,130 1440×1] | position=sticky, top=130px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| desktop | Watermark | [0,50 1440×1] | position=sticky, top=50px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| desktop | Watermark | [0,50 1440×1] | position=sticky, top=50px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| desktop | Watermark | [0,150 1440×1] | position=sticky, top=150px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| desktop | Music | [720,10 1×1] | position=sticky, top=10px, z=10 | Music, Add your music file |

Scroll-sampled pinned layers (mobile; viewport-top stays constant while scrolling): Watermark @ 10px;  @ 652px; Variant 1 @ 652px; Missing Piece Logo @ 652px; Buy button stack @ 620px;  @ 636px; Variant 1 @ 636px; framer-1bblg9p @ 647px; ₹ 5999 @ 647px; framer-tabn6s @ 640px; ₹ 5999 @ 649px;  @ 649px;  @ 492px; Variant 1 @ 492px; Missing Piece Logo @ 492px;  @ 345px; Variant 1 @ 345px; Missing Piece Logo @ 345px;  @ 193px; Variant 1 @ 193px; Missing Piece Logo @ 193px; Trans @ 10px;  @ 59px; Variant 1 @ 59px; Missing Piece Logo @ 59px

Scroll-sampled pinned layers (tablet; viewport-top stays constant while scrolling): Buy button stack @ 650px;  @ 679px; Variant 1 @ 679px; framer-1bblg9p @ 690px; ₹ 5999 @ 690px; framer-tabn6s @ 683px; ₹ 5999 @ 692px;  @ 692px; Watermark @ 50px;  @ 252px; Variant 1 @ 252px; Missing Piece Logo @ 252px; Watermark @ 200px;  @ 505px; Variant 1 @ 505px; Missing Piece Logo @ 505px; Watermark @ 100px;  @ 191px; Variant 1 @ 191px; Missing Piece Logo @ 191px; Watermark @ 160px;  @ 569px; Variant 1 @ 569px; Missing Piece Logo @ 569px; Music @ 10px

Scroll-sampled pinned layers (desktop; viewport-top stays constant while scrolling): Buy button stack @ 0px;  @ 27px; Variant 1 @ 27px; framer-1bblg9p @ 38px; ₹ 5999 @ 38px; framer-tabn6s @ 31px; ₹ 5999 @ 40px;  @ 40px; Watermark @ 130px;  @ 449px; Variant 1 @ 449px; Missing Piece Logo @ 449px;  @ 448px; Variant 1 @ 448px; Missing Piece Logo @ 448px; Watermark @ 50px;  @ 158px; Variant 1 @ 158px; Missing Piece Logo @ 158px;  @ 375px; Variant 1 @ 375px; Missing Piece Logo @ 375px; Watermark @ 150px;  @ 630px; Variant 1 @ 630px

## B2. Sections (mobile order, with desktop counterpart)


### S0. Section 1

- **Mobile** [0,7 390×1408] · **Desktop** [0,7 1440×2785]
- Child layers: `Content`
- Assets (mobile):
  - `assets/images/psGzWz3bp2imrNpq02vFdmHgs3g.png` — layer `The top` at [0,7 390×451], 1286×1788px, 767 KB
  - `assets/images/liVQAaRjDSdoeY00NcyalGC1JA.png` — layer `Starbase 1` at [0,458 390×357], 1350×900px, 468 KB
  - `assets/images/wKiH01QNP8DMVItVBJyF9tbg.png` — layer `Hotel` at [13,652 308×232], 2892×2078px, 702 KB
  - `assets/images/zBBH7icAYR0OpqziDnEQFIFyRE.png` — layer `Hot air balloon + shoe` at [2,405 265×369], 1268×1100px, 207 KB
  - `assets/images/wHXdUM5TWv2v0SV6GoD6XjI7A8.png` — layer `The moon` at [162,797 209×215], 1130×1185px, 46 KB
  - `assets/images/B9rNrlRBfXrORwzfHvYWhPDX1Y.png` — layer `Star base 3` at [-33,1115 456×300], 1350×900px, 459 KB
  - `assets/images/HhPRLnuLh4pdr7VqoNmbDtngx28.png` — layer `Hills` at [-60,990 510×484], 3269×3090px, 1.8 MB
  - `assets/images/rEehKhdtkygCYWwZsEWl6rkOY.png` — layer `Tree (left side) ` at [-420,441 743×1078], 1661×2410px, 593 KB
  - `assets/images/ZSJY7eumK7S41MjYYufhtN01IRg.png` — layer `Tree (right side) (desktop)` at [43,326 736×1083], 3082×3950px, 2.1 MB
  - `assets/images/nv75Gi2nlNnvSJBzV4dt8hZ8FWU.png` — layer `Center leaves` at [-21,265 432×343], 711×547px, 132 KB
  - `assets/images/f7Vmkbdc4BW3zKHb26ksJL3fjE.png` — layer `Leaves - Right` at [197,310 250×198], 713×698px, 62 KB
  - `assets/images/yLyHOR0RXbyZbQFfhrMI61lFHG4.png` — layer `Leaves - Left` at [-57,310 250×198], 713×695px, 66 KB
  - `assets/images/EdEFe6n6lZU38I3Q3QjTMt9iEY.png` — layer `Paper border right` at [318,-14 72×1422], 137×2685px, 77 KB
  - `assets/images/nANJUUA3JunmZmLf3Peu7TbmMU.png` — layer `Big leaves - R` at [258,341 278×251], 839×826px, 100 KB
  - `assets/images/LjMVHbCtoHm46EvfNtJa0PczbLw.png` — layer `Paper border left` at [0,-25 72×1433], 121×2686px, 70 KB
  - `assets/images/jCuNHP5Ac6wXitZpW034izWL8.png` — layer `A - Vector (left)` at [-51,1253 179×217], 610×961px, 97 KB
  - `assets/images/zGRmbM0Kc7cI5GZh2XKWu9xP920.png` — layer `Big leaves - L` at [-146,341 278×251], 839×826px, 98 KB
  - `assets/images/6rQfdQWBH6ylEsj5Cvtu32ESw.png` — layer `A - vector (right)` at [262,1255 179×217], 610×961px, 101 KB
  - `assets/images/FZrF0IYCyry5YbaC0YGwqR4xmrU.png` — layer `Bottom flowers` at [-414,1329 1219×88], 1892×136px, 41 KB
  - `assets/images/e5vfwagH6zmWuHB5Ujg1NE2aOQg.png` — layer `Angel (left)` at [-40,1256 148×222], 636×954px, 144 KB
  - `assets/images/aP0ikkW8hCUYoFuPdaVHXUV3eK8.png` — layer `Angel (R)` at [282,1258 148×222], 636×954px, 142 KB
- Desktop-only assets: `assets/images/mkfwcRjo0Q4e0yChswkKfBTFN7I.png` (The top)
- Text (mobile → font):
  - "Joshua" — "Cormorant Infant" 55px/203.5px w400 ls normal rgb(172, 149, 69) (layer `Abhishek`)
  - "weds" — "Cormorant Unicase" 30px/0.03px w400 ls normal rgb(172, 149, 69)
  - "Vanessa" — "Cormorant Upright" 55px/0.055px w400 ls normal rgb(172, 149, 69) (layer `Kanika`)
- Desktop type sizes: "Cormorant Infant" 80px ("Joshua"); "Cormorant Unicase" 53px ("weds"); "Cormorant Upright" 80px ("Vanessa")
- Motion:
  - ⟲15 `Hotel`: loop {"opacity": 1, "rotate": 0, "rotateX": 0, "rotateY": 0, "scale": 1, "skewX": 0, "skewY": 0, "x": 84, "y": 0} repeat=mirror transition={"delay": 0, "duration": 5, "ease": [0.44, 0, 0.56, 1], "type": "tween"}
  - ⟲17 `Hot air balloon + shoe`: loop {"opacity": 1, "rotate": 0, "rotateX": 0, "rotateY": 0, "scale": 1, "skewX": 0, "skewY": 0, "x": 16, "y": -24} repeat=mirror transition={"delay": 0, "duration": 3.5, "ease": [0.44, 0, 0.56, 1], "type": "tween"}
  - ⟲19 `The moon`: loop {"opacity": 1, "rotate": 10, "rotateX": 0, "rotateY": 0, "scale": 1, "skewX": 0, "skewY": 0, "x": 0, "y": 0} repeat=mirror transition={"delay": 0, "duration": 3, "ease": [0, 0, 1, 1], "type": "tween"}
  - ⟲20 `Hills`: loop {"opacity": 1, "rotate": 0, "rotateX": 0, "rotateY": 0, "scale": 1, "skewX": 0, "skewY": 0, "x": 0, "y": 18} repeat=mirror transition={"delay": 0, "duration": 5.6, "ease": [0, 0, 1, 1], "type": "tween"}
  - ⟲22 `Tree (left side) `: loop {"opacity": 1, "rotate": 0, "rotateX": 0, "rotateY": 0, "scale": 1, "skewX": 0, "skewY": 0, "x": -33, "y": 0} repeat=mirror transition={"delay": 0, "duration": 4, "ease": [0.44, 0, 0.56, 1], "type": "tween"}
  - ⟲24 `Tree (right side) (desktop)`: loop {"opacity": 1, "rotate": 0, "rotateX": 0, "rotateY": 0, "scale": 1, "skewX": 0, "skewY": 0, "x": 33, "y": 0} repeat=mirror transition={"delay": 0, "duration": 4, "ease": [0.44, 0, 0.56, 1], "type": "tween"}
  - ⟲25 `Center leaves`: loop {"opacity": 1, "rotate": 0, "rotateX": 0, "rotateY": 0, "scale": 1, "skewX": 0, "skewY": 0, "x": 0, "y": -10} repeat=mirror transition={"delay": 0, "duration": 4, "ease": [0.44, 0, 0.56, 1], "type": "tween"}
  - ⟲27 `Leaves - Right`: loop {"opacity": 1, "rotate": 0, "rotateX": 0, "rotateY": 0, "scale": 1, "skewX": 0, "skewY": 0, "x": 0, "y": 14} repeat=mirror transition={"delay": 0, "duration": 4, "ease": [0.44, 0, 0.56, 1], "type": "tween"}
  - ⟲29 `Leaves - Left`: loop {"opacity": 1, "rotate": 0, "rotateX": 0, "rotateY": 0, "scale": 1, "skewX": 0, "skewY": 0, "x": 0, "y": 14} repeat=mirror transition={"delay": 0, "duration": 4, "ease": [0.44, 0, 0.56, 1], "type": "tween"}
  - ⟲31 `Big leaves - R`: loop {"opacity": 1, "rotate": 0, "rotateX": 0, "rotateY": 0, "scale": 1, "skewX": 0, "skewY": 0, "x": 0, "y": -10} repeat=mirror transition={"delay": 0, "duration": 4, "ease": [0.44, 0, 0.56, 1], "type": "tween"}
  - ⟲33 `Big leaves - L`: loop {"opacity": 1, "rotate": 0, "rotateX": 0, "rotateY": 0, "scale": 1, "skewX": 0, "skewY": 0, "x": 0, "y": -10} repeat=mirror transition={"delay": 0, "duration": 4, "ease": [0.44, 0, 0.56, 1], "type": "tween"}

### S1. Section 2

- **Mobile** [0,1415 390×3738] · **Desktop** [0,2792 1440×2731]
- Child layers: `Content`
- Assets (mobile):
  - `assets/images/OhKsaRXATwXiQKdJxCPeJ5gOLoY.png` — layer `Content` at [0,1415 390×3738], 1605×9558px, 2.8 MB
  - `assets/images/wHXdUM5TWv2v0SV6GoD6XjI7A8.png` — layer `The moon` at [-99,1580 222×233], 1130×1185px, 46 KB
  - `assets/images/NCJNcvJZC0xrKHOBNNDyEtVQ8a8.png` — layer `Hot air balloon + jotti` at [265,1395 345×480], 3208×4242px, 731 KB
  - `assets/images/wKiH01QNP8DMVItVBJyF9tbg.png` — layer `Hotel` at [279,1731 231×174], 2892×2078px, 702 KB
  - `assets/images/LoSKPEWODa1GunmbO0EegZ6Nz3c.png` — layer `Event image` at [74,2114 244×369], 1696×2528px, 2.4 MB
  - `assets/images/LQC5ElMk4rqJ4rtBP5vF6B4.png` — layer `Hot air balloon + jotti` at [48,2069 141×187], 2842×2846px, 572 KB
  - `assets/images/64NTAFiZlzU2kGaVG82xflIhbqk.png` — layer `Hotel` at [-12,2327 196×178], 2892×2078px, 687 KB
  - `assets/images/X560LnKi1To2JqXFBCn9fWH5n0.png` — layer `Event image` at [74,2713 244×369], 1696×2528px, 2.3 MB
  - `assets/images/b6Th31NYMOJQv2Qdn9zyD7lSRE.png` — layer `Event image` at [74,3312 244×369], 1696×2528px, 2.1 MB
  - `assets/images/5suou0FMJMkajEAwbnuSvyUyk8.png` — layer `Event image` at [74,3911 244×369], 1696×2528px, 2.1 MB
  - `assets/images/Au6Fd8xhKZQHzSYz9pi4y994x0.png` — layer `Event image` at [74,4510 244×369], 1696×2528px, 1.9 MB
- Desktop-only assets: `assets/images/SPr0bvMk9Lu3lQOpXzLoknBPaJo.png` (Content), `assets/images/zBBH7icAYR0OpqziDnEQFIFyRE.png` (Hot air balloon + jotti)
- Text (mobile → font):
  - "Mr. and Mrs. Thomas and Mary" — "Cormorant Upright" 20px/20px w400 ls normal rgb(172, 149, 69) (layer `With the heavenly blessings of Smt. Sita Devi & Sm. Om Puri`)
  - "Request the honor of your presence" — "Cormorant Upright" 20px/20px w400 ls normal rgb(172, 149, 69) (layer `With the heavenly blessings of Smt. Sita Devi & Sm. Om Puri`)
  - "At the marriage of their son" — "Cormorant Upright" 20px/30px w400 ls normal rgb(172, 149, 69) (layer `Mrs. Lata & Mr. Kishore Kapoor`)
  - "Joshua" — "Cormorant Upright" 70px/133.07px w400 ls normal rgb(172, 149, 69) (layer `Aaditya`)
  - "&" — "Cormorant Upright" 70px/77px w400 ls normal rgb(172, 149, 69)
  - "Vanessa" — Cormorant 70px/42.07px w400 ls normal rgb(172, 149, 69) (layer `Veera`)
  - "Daughter of" — "Cormorant Upright" 20px/20px w400 ls -1px rgb(172, 149, 69) (layer `Text 1`)
  - "Mr. and Mrs. Mirko Rastovic" — "Cormorant Upright" 20px/20px w400 ls -1px rgb(172, 149, 69) (layer `Text 2`)
  - "On the following events" — "Cormorant Upright" 20px/20px w400 ls -1px rgb(172, 149, 69) (layer `Text 3`)
  - "Welcome Party" — "Cormorant Infant" 45px/45.045px w400 ls normal rgb(172, 149, 69) (layer `Event name`)
  - "Friday, March 8th 2026" — Cormorant 14px/14px w400 ls normal rgb(172, 149, 69) (layer `Date and day`)
  - "Villa Bella Rose, Province of Como, Italy" — Cormorant 14px/14px w400 ls normal rgb(172, 149, 69) (layer `Venue`)
  - "6pm Onwards" — Cormorant 14px/14px w400 ls normal rgb(172, 149, 69) (layer `Time`)
  - "Black-Tie" — Cormorant 14px/14px w400 ls normal rgb(172, 149, 69) (layer `Attire`)
  - "See the route" — Cormorant 14px/14px w700 ls normal rgb(230, 211, 255) (layer `Map link`)
  - "Opera Night" — "Cormorant Infant" 45px/45.045px w400 ls normal rgb(172, 149, 69) (layer `Event name`)
  - "Villa Bella Rose, Province of Como, Italye" — Cormorant 14px/14px w400 ls normal rgb(172, 149, 69) (layer `Venue`)
  - "Ceremony" — "Cormorant Infant" 45px/45.045px w400 ls normal rgb(172, 149, 69) (layer `Event name`)
  - "Friday, March 9th 2026" — Cormorant 14px/14px w400 ls normal rgb(172, 149, 69) (layer `Date and day`)
  - "Cocktail" — "Cormorant Infant" 45px/45.045px w400 ls normal rgb(172, 149, 69) (layer `Event name`)
  - "Friday, March 10th 2026" — Cormorant 14px/14px w400 ls normal rgb(172, 149, 69) (layer `Date and day`)
  - "Reception" — "Cormorant Infant" 45px/45.045px w400 ls normal rgb(172, 149, 69) (layer `Event name`)
  - "Friday, March 11th 2026" — Cormorant 14px/14px w400 ls normal rgb(172, 149, 69) (layer `Date and day`)
- Desktop type sizes: "Cormorant Upright" 30px ("Mr. and Mrs. Thomas and Mary"); "Cormorant Upright" 150px ("Joshua"); "Cormorant Upright" 156px ("&"); Cormorant 150px ("Vanessa"); "Cormorant Infant" 45px ("Welcome Party"); Cormorant 14px ("Friday, March 8th 2026")

### S2. Section 3

- **Mobile** [0,5153 390×2542] · **Desktop** [0,5523 1440×2309]
- Child layers: `Content`
- Assets (mobile):
  - `assets/images/zftzqaNk2eBB4UQosVCKxLTcg.png` — layer `Content` at [0,5153 390×2593], 1605×3920px, 1.8 MB
  - `assets/images/bL4hes2ttVs9fdk2ISqeVug0dxU.png` — layer `CTA - Phone` at [-353,5067 1096×1096], 2167×2167px, 1.6 MB
  - `assets/images/gpuyLKzQFz8PbRrE1RR3LfnRWw.png` — layer `CTA - Phone` at [-163,5257 716×716], 1814×1814px, 627 KB
  - `assets/images/FMx33N0QNZEN9o98413jFSazlw.png` — layer `Location icon` at [154,5749 82×87], 585×586px, 51 KB
  - `assets/images/NmVSVg1aTrcYbgmRoP9eOE9gpw.png` — layer `Hearts` at [149,6116 93×93], 372×372px, 25 KB
  - `assets/images/ZcRhO3OIg6FxXJGYnWlxDDJdt00.png` — layer `Phone` at [-270,6716 931×931], 1123×1123px, 54 KB
  - `assets/images/C4uVdaa65I6JQXJENtPLtXzAzm4.jpeg` — layer `Wedding shoot 3` at [-422,7010 247×314], 1080×1350px, 179 KB
  - `assets/images/SdIUakYEIKxJCq0s01mrWj4BKQo.jpeg` — layer `Wedding shoot 1` at [-175,7010 247×314], 1080×1350px, 159 KB
  - `assets/images/aChwehMvk5FZArKT2uepPFSzLc.jpeg` — layer `Wedding shoot 4` at [72,7010 247×314], 1080×1350px, 169 KB
  - `assets/images/0Kj3SYeVnofFFPYZupnBgL8iF4.jpeg` — layer `Wedding shoot 2` at [319,7010 247×314], 1080×1350px, 216 KB
- Desktop-only assets: `assets/images/gBnMB6ghHljVUqx9JmFOWkp7Yh4.png` (Content)
- Text (mobile → font):
  - "See the /  / route" — "Cormorant Upright" 70px/44.8px w400 ls normal rgb(172, 149, 69) (layer `See the route`)
  - "Click to open the map" — Cormorant 20px/24px w400 ls normal rgb(172, 149, 69)
  - "MEET THE" — Cormorant 30px/36px w400 ls 5.7px rgb(12, 72, 96)
  - "Bride & Groom" — "Cormorant Upright" 90px/72px w400 ls normal rgb(12, 72, 96)
  - "We are overjoyed that you’ll be joining us as we celebrate our union and the blessing of starting ou" — Cormorant 19px/22.8px w400 ls normal rgb(12, 72, 96) (layer `Couple's message`)
- Desktop type sizes: "Cormorant Upright" 50px ("See the

route"); Cormorant 17px ("Click to open the map"); Cormorant 30px ("MEET THE"); "Cormorant Upright" 120px ("Bride & Groom"); Cormorant 16px ("We are overjoyed that you’ll b")
- Links: Location icon → https://missingpiecedesign.com/
- Motion:
  - ⟲3 `framer-1lf3cb8`: scroll/transform effect trigger=onScroll targets=[{"target": {"opacity": 1, "rotate": 1002, "rotateX": 0, "rotateY": 0, "scale": 1, "skewX": 0, "skewY": 0, "x": 0, "y": 0}}, {"target": {"opacity": 1, "rotate": 0, "rotateX": 0, "ro

### S3. Section 4

- **Mobile** [0,7695 390×2728] · **Desktop** [0,7832 1440×1730]
- Child layers: `Content`
- Assets (mobile):
  - `assets/images/Ek4UmYDGiGa27intXXkAykog.png` — layer `Content` at [0,7695 390×2728], 1605×9264px, 3.7 MB
  - `assets/images/oSFiKdDUfaEmIzzSwVL4idotOs.png` — layer `Phone` at [-422,7540 1234×1234], 2167×2167px, 1.6 MB
  - `assets/images/KBiow1jmaeWHazxshSNGQ08lvw.png` — layer `CTA 2` at [-163,7799 716×716], 1814×1814px, 957 KB
  - `assets/images/GUNxHDQlW7tXOiQkxIgQNaqyQVw.png` — layer `WhatsApp Icon` at [146,8268 97×88], 512×512px, 54 KB
  - `assets/images/BS00HRHT5NWobvzo4WjW9UA763g.png` — layer `?` at [154,8679 82×82], 380×380px, 14 KB
  - `assets/images/bjfpWWFGZoYUJgVtmcKqFbe4k.png` — layer `ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1` at [136,9085 119×119], 405×405px, 22 KB
  - `assets/images/LAJ3Nftw1I9tvsShsVZHFUHMx0.png` — layer `ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1` at [136,9385 119×119], 343×343px, 15 KB
  - `assets/images/OWWpRVBrRQT2vkpfH6ZbEHaSso.png` — layer `ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1` at [136,9685 119×119], 334×334px, 22 KB
  - `assets/images/blObjK2qRN76PYOc8kI9PKAl2e8.png` — layer `ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1` at [136,9994 119×119], 317×317px, 11 KB
- Desktop-only assets: `assets/images/bsMApjuWNtSH6ZoQiKsathtFI.png` (Content)
- Text (mobile → font):
  - "Looking forward to see you" — "Cormorant Upright" 50px/42px w400 ls normal rgb(12, 72, 96) (layer `See the route`)
  - "Click the link to RSVP" — Cormorant 20px/24px w400 ls normal rgb(12, 72, 96) (layer `Click to open the map`)
  - "Things to know" — "Cormorant Infant" 60px/66px w400 ls normal rgb(246, 225, 187) (layer `Thing to know`)
  - "To help you feel at ease and enjoy every moment of the celebrations, we’ve gathered a few thoughtful" — "Cormorant Infant" 20px/22px w400 ls normal rgb(246, 225, 187) (layer `Message`)
  - "Instagram" — "Cormorant Upright" 59px/70.8px w400 ls normal rgb(246, 225, 187) (layer `Hashtag`)
  - "We request you tag us when you post on Instagram - @joshua8 & @vannesawilliam" — Cormorant 15px/18px w400 ls normal rgb(246, 225, 187) (layer `#BadriKiDulhania`)
  - "Weather" — "Cormorant Upright" 59px/70.8px w400 ls normal rgb(246, 225, 187) (layer `Hashtag`)
  - "It will be mostly cloudy with temperature reaching up to 22 degrees at the venue" — Cormorant 15px/18px w400 ls normal rgb(246, 225, 187) (layer `#BadriKiDulhania`)
  - "Attire" — "Cormorant Upright" 59px/70.8px w400 ls normal rgb(246, 225, 187) (layer `Hashtag`)
  - "Please bring an extra change of clothes for the pool party after the reception." — Cormorant 15px/18px w400 ls normal rgb(246, 225, 187) (layer `#BadriKiDulhania`)
  - "Parking" — "Cormorant Upright" 59px/70.8px w400 ls normal rgb(246, 225, 187) (layer `Hashtag`)
  - "Valet parking for all our guests will be available at the venue" — Cormorant 15px/18px w400 ls normal rgb(246, 225, 187) (layer `#BadriKiDulhania`)
- Desktop type sizes: "Cormorant Upright" 50px ("Looking forward to see you"); Cormorant 17px ("Click the link to RSVP"); "Cormorant Infant" 100px ("Things to know"); "Cormorant Infant" 30px ("To help you feel at ease and e"); "Cormorant Upright" 32px ("Instagram"); Cormorant 14px ("We request you tag us when you")
- Links: WhatsApp Icon → https://wa.me/91XXXXXXXXXX
- Motion:
  - ⟲0 `framer-lh7shp`: scroll/transform effect trigger=onScroll targets=[{"target": {"opacity": 1, "rotate": 1002, "rotateX": 0, "rotateY": 0, "scale": 1, "skewX": 0, "skewY": 0, "x": 0, "y": 0}}, {"target": {"opacity": 1, "rotate": 0, "rotateX": 0, "ro

### S4. Footer

- **Mobile** [0,10423 390×1729] · **Desktop** [0,9562 1440×1193]
- Child layers: `Content`
- Assets (mobile):
  - `assets/images/uHJCRyTJO5bFnINnfmo5GFo0sQ.png` — layer `Content` at [0,10423 390×1729], 1349×1808px, 586 KB
  - `assets/images/HQG5jq4If6JrtDc7Ozppg8nwO4.png` — layer `Phone` at [-378,10134 1149×1149], 2167×2167px, 1.5 MB
  - `assets/images/Aof0oMPsYxLFv2zceiax3Nj7qyU.png` — layer `CTA 2` at [-171,10344 734×734], 1814×1814px, 1011 KB
  - `assets/images/gdmN2dDmg0szS1jwXPJFJZ0xsIE.png` — layer `Instagram Icon` at [150,10836 91×71], 338×339px, 15 KB
- Text (mobile → font):
  - "Follow the action" — "Cormorant Upright" 70px/58.8px w400 ls normal rgb(254, 246, 209) (layer `See the route`)
  - "Click the link to open Instagram" — Cormorant 19px/22.8px w400 ls normal rgb(254, 246, 209) (layer `Click to open the map`)
  - "The countdown begins" — "Cormorant Upright" 53px/53.053px w400 ls normal rgb(68, 19, 155) (layer `Title`)
  - "00:00:00:00" — "Cormorant Upright" 34px/34px w500 ls normal rgb(68, 19, 155)
  - "Mittal family is excited that you are able to join us in celebrating what we hope will be one of the" — "Cormorant Upright" 14px/16.8px w400 ls normal rgb(68, 19, 155) (layer `Our families are excited that you are able to join us in celebrating what we hope will be one of the happiest days of our lives.`)
  - "© Missing Piece 2025" — "Cormorant Upright" 14px/16.8px w400 ls normal rgb(68, 19, 155) (layer `Copyright`)
- Desktop type sizes: "Cormorant Upright" 50px ("Follow the action"); Cormorant 17px ("Click the link to open Instagr"); "Cormorant Upright" 40px ("The countdown begins"); "Cormorant Upright" 34px ("00:00:00:00"); "Cormorant Upright" 14px ("Mittal family is excited that ")
- Links: Instagram Icon → https://www.instagram.com/missingpieceinvites/
- Motion:
  - ⟲1 `framer-1o38f4i`: scroll/transform effect trigger=onScroll targets=[{"target": {"opacity": 1, "rotate": 1002, "rotateX": 0, "rotateY": 0, "scale": 1, "skewX": 0, "skewY": 0, "x": 0, "y": 0}}, {"target": {"opacity": 1, "rotate": 0, "rotateX": 0, "ro

## B3. Typography tokens (computed)


**mobile** (family · size · weight · line-height · letter-spacing · colour · transform → uses, example)

| family | size | wt | lh | ls | colour | tt | n | example |
|---|---|---|---|---|---|---|---|---|
| Cormorant | 14px | 400 | 14px | normal | rgb(172, 149, 69) |  | 20 | Friday, March 8th 2026 |
| Cormorant Infant | 45px | 400 | 45.045px | normal | rgb(172, 149, 69) |  | 5 | Welcome Party |
| Cormorant | 14px | 700 | 14px | normal | rgb(230, 211, 255) |  | 5 | See the route |
| Cormorant Upright | 59px | 400 | 70.8px | normal | rgb(246, 225, 187) |  | 4 | Instagram |
| Cormorant | 15px | 400 | 18px | normal | rgb(246, 225, 187) |  | 4 | We request you tag us when you post on I |
| Cormorant Upright | 20px | 400 | 20px | -1px | rgb(172, 149, 69) |  | 3 | Daughter of |
| Cormorant Upright | 20px | 400 | 20px | normal | rgb(172, 149, 69) |  | 2 | Mr. and Mrs. Thomas and Mary |
| Cormorant Upright | 14px | 400 | 16.8px | normal | rgb(68, 19, 155) |  | 2 | Mittal family is excited that you are ab |
| Manrope | 22px | 600 | 26.4px | -0.44px | rgb(0, 0, 0) |  | 1 | Buy Now |
| Manrope | 18px | 600 | 21.6px | -0.36px | rgb(255, 255, 255) |  | 1 | INR 3999 |
| Cormorant Infant | 55px | 400 | 203.5px | normal | rgb(172, 149, 69) |  | 1 | Joshua |
| Cormorant Unicase | 30px | 400 | 0.03px | normal | rgb(172, 149, 69) |  | 1 | weds |
| Cormorant Upright | 55px | 400 | 0.055px | normal | rgb(172, 149, 69) |  | 1 | Vanessa |
| Cormorant Upright | 20px | 400 | 30px | normal | rgb(172, 149, 69) |  | 1 | At the marriage of their son |
| Cormorant Upright | 70px | 400 | 133.07px | normal | rgb(172, 149, 69) |  | 1 | Joshua |
| Cormorant Upright | 70px | 400 | 77px | normal | rgb(172, 149, 69) |  | 1 | & |
| Cormorant | 70px | 400 | 42.07px | normal | rgb(172, 149, 69) |  | 1 | Vanessa |
| Cormorant Upright | 70px | 400 | 44.8px | normal | rgb(172, 149, 69) |  | 1 | See the  route |
| Cormorant | 20px | 400 | 24px | normal | rgb(172, 149, 69) |  | 1 | Click to open the map |
| Cormorant | 30px | 400 | 36px | 5.7px | rgb(12, 72, 96) |  | 1 | MEET THE |
| Cormorant Upright | 90px | 400 | 72px | normal | rgb(12, 72, 96) |  | 1 | Bride & Groom |
| Cormorant | 19px | 400 | 22.8px | normal | rgb(12, 72, 96) |  | 1 | We are overjoyed that you’ll be joining  |
| Cormorant Upright | 50px | 400 | 42px | normal | rgb(12, 72, 96) |  | 1 | Looking forward to see you |
| Cormorant | 20px | 400 | 24px | normal | rgb(12, 72, 96) |  | 1 | Click the link to RSVP |
| Cormorant Infant | 60px | 400 | 66px | normal | rgb(246, 225, 187) |  | 1 | Things to know |
| Cormorant Infant | 20px | 400 | 22px | normal | rgb(246, 225, 187) |  | 1 | To help you feel at ease and enjoy every |
| Cormorant Upright | 70px | 400 | 58.8px | normal | rgb(254, 246, 209) |  | 1 | Follow the action |
| Cormorant | 19px | 400 | 22.8px | normal | rgb(254, 246, 209) |  | 1 | Click the link to open Instagram |
| Cormorant Upright | 53px | 400 | 53.053px | normal | rgb(68, 19, 155) |  | 1 | The countdown begins |
| Cormorant Upright | 34px | 500 | 34px | normal | rgb(68, 19, 155) |  | 1 | 00:00:00:00 |

**desktop** (family · size · weight · line-height · letter-spacing · colour · transform → uses, example)

| family | size | wt | lh | ls | colour | tt | n | example |
|---|---|---|---|---|---|---|---|---|
| Cormorant | 14px | 400 | 14px | normal | rgb(172, 149, 69) |  | 20 | Friday, March 8th 2026 |
| Cormorant Infant | 45px | 400 | 45.045px | normal | rgb(172, 149, 69) |  | 5 | Welcome Party |
| Cormorant | 14px | 700 | 14px | normal | rgb(230, 211, 255) |  | 5 | See the route |
| Cormorant Upright | 32px | 400 | 38.4px | normal | rgb(246, 225, 187) |  | 4 | Instagram |
| Cormorant | 14px | 400 | 16.8px | normal | rgb(246, 225, 187) |  | 4 | We request you tag us when you post on I |
| Cormorant Upright | 30px | 400 | 30px | -1.5px | rgb(172, 149, 69) |  | 3 | Daughter of |
| Cormorant Upright | 30px | 400 | 30px | normal | rgb(172, 149, 69) |  | 2 | Mr. and Mrs. Thomas and Mary |
| Cormorant Upright | 14px | 400 | 16.8px | normal | rgb(68, 19, 155) |  | 2 | Mittal family is excited that you are ab |
| Manrope | 22px | 600 | 26.4px | -0.44px | rgb(0, 0, 0) |  | 1 | Buy Now |
| Manrope | 18px | 600 | 21.6px | -0.36px | rgb(255, 255, 255) |  | 1 | INR 3999 |
| Cormorant Infant | 80px | 400 | 272px | normal | rgb(172, 149, 69) |  | 1 | Joshua |
| Cormorant Unicase | 53px | 400 | 111.3px | normal | rgb(172, 149, 69) |  | 1 | weds |
| Cormorant Upright | 80px | 400 | 96px | normal | rgb(172, 149, 69) |  | 1 | Vanessa |
| Cormorant Upright | 30px | 400 | 45px | normal | rgb(172, 149, 69) |  | 1 | At the marriage of their son |
| Cormorant Upright | 150px | 400 | 285.15px | normal | rgb(172, 149, 69) |  | 1 | Joshua |
| Cormorant Upright | 156px | 400 | 171.6px | normal | rgb(172, 149, 69) |  | 1 | & |
| Cormorant | 150px | 400 | 90.15px | normal | rgb(172, 149, 69) |  | 1 | Vanessa |
| Cormorant Upright | 50px | 400 | 32px | normal | rgb(172, 149, 69) |  | 1 | See the  route |
| Cormorant | 17px | 400 | 20.4px | normal | rgb(172, 149, 69) |  | 1 | Click to open the map |
| Cormorant | 30px | 400 | 36px | 5.7px | rgb(12, 72, 96) |  | 1 | MEET THE |
| Cormorant Upright | 120px | 400 | 96px | normal | rgb(12, 72, 96) |  | 1 | Bride & Groom |
| Cormorant | 16px | 400 | 19.2px | normal | rgb(12, 72, 96) |  | 1 | We are overjoyed that you’ll be joining  |
| Cormorant Upright | 50px | 400 | 42px | normal | rgb(12, 72, 96) |  | 1 | Looking forward to see you |
| Cormorant | 17px | 400 | 20.4px | normal | rgb(12, 72, 96) |  | 1 | Click the link to RSVP |
| Cormorant Infant | 100px | 400 | 110px | normal | rgb(246, 225, 187) |  | 1 | Things to know |
| Cormorant Infant | 30px | 400 | 33px | normal | rgb(246, 225, 187) |  | 1 | To help you feel at ease and enjoy every |
| Cormorant Upright | 50px | 400 | 42px | normal | rgb(254, 246, 209) |  | 1 | Follow the action |
| Cormorant | 17px | 400 | 20.4px | normal | rgb(254, 246, 209) |  | 1 | Click the link to open Instagram |
| Cormorant Upright | 40px | 400 | 40.04px | normal | rgb(68, 19, 155) |  | 1 | The countdown begins |
| Cormorant Upright | 34px | 500 | 34px | normal | rgb(68, 19, 155) |  | 1 | 00:00:00:00 |

Families used in rendered text: **Cormorant**, **Cormorant Infant**, **Cormorant Unicase**, **Cormorant Upright**, **Manrope**

Local font files (Google Fonts woff2 subsets, grouped by family folder; Framer loads per-unicode-range subsets):
- cormorant: 10 files, e.g. `assets/fonts/cormorant_v24_H4cjBXOCl9bbnla_nHIq6quyoqOOag.woff2`
- cormorantinfant: 5 files, e.g. `assets/fonts/cormorantinfant_v22_HhyCU44g9vKiM1sORYSiWeAsLN99xfs9KOOc_agJPrgvYNWZjjhzkQ.woff2`
- cormorantunicase: 5 files, e.g. `assets/fonts/cormorantunicase_v25_HI_QiZUaILtOqhqgDeXoF_n1_fTGX9vZlMIXxw.woff2`
- cormorantupright: 6 files, e.g. `assets/fonts/cormorantupright_v19_VuJrdM3I2Y35poFONtLdafkUCHw1y1vdhDXUeA.woff2`
- manrope: 9 files, e.g. `assets/fonts/manrope_v23_xn7gYHE41ni1AdIRggqxSuXd.woff2`
- (also downloaded but not used in visible text: 05KsVHGDmqXSBXM4yRZ65P8i0s.woff2, 1K3W8DizY3v4emK8Mb08YHxTbs.woff2, 2A4Xx7CngadFGlVV4xrO06OBHY.woff2, 3ZmXbBKToJifDV9gwcifVd1tEY.woff2, 43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2, 4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2, 5A3Ce6C9YYmCjpQx9M4inSaKU.woff2, 5HcVoGak8k5agFJSaKa4floXVu0.woff2, 5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2, 6mJuEAguuIuMog10gGvH5d3cl8.woff2, 867QObYax8ANsfX4TGEVU9YiCM.woff2, A0Wcc7NgXMjUuFdquHDrIZpzZw0.woff2, CfMzU8w2e7tHgF4T4rATMPuWosA.woff2, DOfvtmE1UplCq161m6Hj8CSQYg.woff2, DolVirEGb34pEXEp8t8FQBSK4.woff2, DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2, EOr0mi4hNtlgWNn9if640EZzXCo.woff2, FNfhX3dt4ChuLJq2PwdlxHO7PU.woff2, GIryZETIX4IFypco5pYZONKhJIo.woff2, GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2, H89BbHkbHDzlxZzxi8uPzTsp90.woff2, JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2, NeGmSOXrPBfEFIy5YZeHq17LEDA.woff2, OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2, Oyn2ZbENFdnW7mt2Lzjk1h9Zb9k.woff2, P2Bw01CtL0b9wqygO0sSVogWbo.woff2, Qx95Xyt0Ka3SGhinnbXIGpEIyP4.woff2, UjlFhCnUjxhNfep4oYBPqnEssyo.woff2, VgYFWiwsAC5OYxAycRXXvhze58.woff2, WZ367JPwf9bRW6LdTHN8rXgSjw.woff2, X5hj6qzcHUYv7h1390c8Rhm6550.woff2, Y9k9QrlZAqio88Klkmbd8VoMQc.woff2, aboreto, b6Y37FthZeALduNqHicBT6FutY.woff2, cRJyLNuTJR5jbyKzGi33wU9cqIQ.woff2, cdAe8hgZ1cMyLu9g005pAW3xMo.woff2, cugnVhSraaRyANCaUtI5FV17wk.woff2, efTfQcBJ53kM2pB1hezSZ3RDUFs.woff2, gQhNpS3tN86g8RcVKYUUaKt2oMQ.woff2, gcnfba68tfm7qAyrWRCf9r34jg.woff2, gotu, hyOgCu0Xnghbimh0pE8QTvtt2AU.woff2, ia3uin3hQWqDrVloC1zEtYHWw.woff2, ky8ovPukK4dJ1Pxq74qGhOqCYI.woff2, lEJLP4R0yuCaMCjSXYHtJw72M.woff2, mkY5Sgyq51ik0AMrSBwhm9DJg.woff2, oYaAX5himiTPYuN8vLWnqBbfD2s.woff2, otTaNuNpVK4RbdlT7zDDdKvQBA.woff2, pKRFNWFoZl77qYCAIp84lN1h944.woff2, rZ5DdENNqIdFTIyQQiP5isO7M.woff2, syRNPWzAMIrcJ3wIlPIP43KjQs.woff2, tKtBcDnBMevsEEJKdNGhhkLzYo.woff2, tUSCtfYVM1I1IchuyCwz9gDdQ.woff2, u6gJwDuwB143kpNK1T1MDKDWkMc.woff2, vvNSqIj42qeQ2bvCRBIWKHscrc.woff2, wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2, xYYWaj7wCU5zSQH0eXvSaS19wo.woff2, yDtI2UI8XcEg1W2je9XPN3Noo.woff2, yaldevi)

## B4. Colour tokens (computed)

- Text colours (by chars): `rgb(172, 149, 69)` (684), `rgb(246, 225, 187)` (496), `rgb(12, 72, 96)` (422), `rgb(68, 19, 155)` (179), `rgb(230, 211, 255)` (65), `rgb(254, 246, 209)` (49), `rgb(255, 255, 255)` (8), `rgb(0, 0, 0)` (7)
- Solid backgrounds (by layer count): `rgb(255, 255, 255)` (4), `rgba(255, 255, 255, 0.73)` (1), `rgb(0, 0, 0)` (1), `rgba(196, 164, 49, 0.9)` (1), `rgba(0, 0, 0, 0.2)` (1)
- Gradients: `linear-gradient(rgb(2, 41, 56) 0%, rgb(136, 178, 160) 98%)`
- Dominant screenshot colours: `#a4b79a` 14%, `#faefb1` 14%, `#002f41` 14%, `#8f9370` 12%, `#363449` 12%, `#4d414e` 10%, `#043c54` 10%, `#022432` 6%, `#53756e` 5%, `#233345` 3%

## B5. Motion spec

### On-load (SSR appear) animations

Framer runs these once on page load (initial → animate). `—` = no animation at that breakpoint.

| layer | appear-id | Phone | Tablet | Desktop/default |
|---|---|---|---|---|
| Hotel | 1f5j6rf | from {"opacity": 0.001, "y": 18} → {} spring(duration 3s, bounce 0.2, delay 0) | — | — |
| Hot air balloon + shoe | y4t8eu | from {"x": -21, "y": 83} → {} spring(duration 6s, bounce 0.2, delay 0) | — | — |
| Tree (left side)  | bh9dl9 | from {"x": -65} → {} spring(duration 2.5s, bounce 0.2, delay 0) | — | — |
| Tree (right side) (desktop) | 1ldk4kc | from {"x": 102} → {} spring(duration 5s, bounce 0.2, delay 0) | — | — |
| Center leaves | vpi71 | from {"scale": 1.3, "y": -10} → {} spring(duration 3s, bounce 0.2, delay 0) | from {"y": -100} → {} spring(duration 3s, bounce 0.2, delay 0) | from {"y": -100} → {} spring(duration 3s, bounce 0.2, delay 0) |
| Leaves - Right | 30k496 | from {"y": -70} → {} spring(duration 5s, bounce 0.2, delay 0) | from {"y": -70} → {} spring(duration 5s, bounce 0.2, delay 0) | from {"y": -70} → {} spring(duration 5s, bounce 0.2, delay 0) |
| Leaves - Left | 1jhdmfv | from {"y": -70} → {} spring(duration 5s, bounce 0.2, delay 0) | from {"y": -70} → {} spring(duration 5s, bounce 0.2, delay 0) | from {"y": -70} → {} spring(duration 5s, bounce 0.2, delay 0) |
| Big leaves - R | bacetk | from {"y": -200} → {} spring(duration 6s, bounce 0.2, delay 0) | from {"y": -200} → {} spring(duration 6s, bounce 0.2, delay 0) | from {"y": -200} → {} spring(duration 6s, bounce 0.2, delay 0) |
| Big leaves - L | 1gzk0rg | from {"y": -200} → {} spring(duration 6s, bounce 0.2, delay 0) | from {"y": -200} → {} spring(duration 6s, bounce 0.2, delay 0) | from {"y": -200} → {} spring(duration 6s, bounce 0.2, delay 0) |

### Infinite loop effects (16)

| ref | layer | loop target | repeat | transition | |
|---|---|---|---|---|---|
| ⟲0 | framer-lh7shp | {"rotate": 365} | mirror | tween(10s, ease [0.44, 0, 0.56, 1], delay 0) | delay 0 |
| ⟲1 | framer-1o38f4i | {"rotate": 365} | mirror | tween(10s, ease [0.44, 0, 0.56, 1], delay 0) | delay 0 |
| ⟲2 | framer-1rfoo3n | {"rotate": 365} | mirror | tween(10s, ease [0.44, 0, 0.56, 1], delay 0) | delay 0 |
| ⟲3 | framer-1lf3cb8 | {"rotate": 365} | mirror | tween(10s, ease [0.44, 0, 0.56, 1], delay 0) | delay 0 |
| ⟲12 | Add your music file | {"scale": 1.1} | mirror | spring(duration 1s, bounce 0.15, delay 0) | delay 0 |
| ⟲15 | Hotel | {"x": 84} | mirror | tween(5s, ease [0.44, 0, 0.56, 1], delay 0) | delay 0 |
| ⟲17 | Hot air balloon + shoe | {"x": 16, "y": -24} | mirror | tween(3.5s, ease [0.44, 0, 0.56, 1], delay 0) | delay 0 |
| ⟲19 | The moon | {"rotate": 10} | mirror | tween(3s, ease [0, 0, 1, 1], delay 0) | delay 0 |
| ⟲20 | Hills | {"y": 18} | mirror | tween(5.6s, ease [0, 0, 1, 1], delay 0) | delay 0 |
| ⟲22 | Tree (left side)  | {"x": -33} | mirror | tween(4s, ease [0.44, 0, 0.56, 1], delay 0) | delay 0 |
| ⟲24 | Tree (right side) (desktop) | {"x": 33} | mirror | tween(4s, ease [0.44, 0, 0.56, 1], delay 0) | delay 0 |
| ⟲25 | Center leaves | {"y": -10} | mirror | tween(4s, ease [0.44, 0, 0.56, 1], delay 0) | delay 0 |
| ⟲27 | Leaves - Right | {"y": 14} | mirror | tween(4s, ease [0.44, 0, 0.56, 1], delay 0) | delay 0 |
| ⟲29 | Leaves - Left | {"y": 14} | mirror | tween(4s, ease [0.44, 0, 0.56, 1], delay 0) | delay 0 |
| ⟲31 | Big leaves - R | {"y": -10} | mirror | tween(4s, ease [0.44, 0, 0.56, 1], delay 0) | delay 0 |
| ⟲33 | Big leaves - L | {"y": -10} | mirror | tween(4s, ease [0.44, 0, 0.56, 1], delay 0) | delay 0 |

### Scroll-linked transform effects (4)

| ref | layer | trigger | targets (start → end) | extra |
|---|---|---|---|---|
| ⟲0 | framer-lh7shp | onScroll | {"rotate": 1002} → {} | {} |
| ⟲1 | framer-1o38f4i | onScroll | {"rotate": 1002} → {} | {} |
| ⟲2 | framer-1rfoo3n | onScroll | {"rotate": 1002} → {} | {} |
| ⟲3 | framer-1lf3cb8 | onScroll | {"rotate": 1002} → {} | {} |

### Appear-on-scroll-into-view effects (3)

| ref | layer | enter (from) | animate (to) | transition | flags |
|---|---|---|---|---|---|
| ⟲8 | Buy button stack | {"opacity": 0} | {} | spring(duration 3s, bounce 0.2, delay 0) | once=False thr=0 exit={"opacity": 0} |
| ⟲10 | framer-1oij8ai | {"opacity": 0} | {} | spring(duration 1s, bounce 0.2, delay 0) | once=False thr=0 exit={"opacity": 0} |
| ⟲35 | Variant 1 | {"opacity": 0} | {} | spring(duration 1s, bounce 0.2, delay 0) | once=False thr=0 exit={"opacity": 0} |

### Parallax (0)

none found in page modules.

### Hover / tap (4)

| ref | layer | kind | value |
|---|---|---|---|
| ⟲39 | ? | whileTap | {"scale": 0.9} |
| ⟲40 | ? | whileTap | {"scale": 0.9} |
| ⟲46 | ? | whileTap | {"scale": 0.9} |
| ⟲47 | ? | whileTap | {"scale": 0.9} |

### Code components (props as compiled)

- ⟲5 (-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8.HAMcw04i.mjs): `{"alignment": "center", "arrowOptions": {"arrowFill": "rgba(0, 0, 0, 0.2)", "arrowGap": 16, "arrowPadding": -86, "arrowPaddingBottom": 0, "arrowPaddingLeft": 0, "arrowPaddingRight": 0, "arrowPaddingTop": 0, "arrowPosition": "bottom-mid", "arrowRadius": 40, "arrowShouldFadeIn": false, "arrowShouldSpace": false, "arrowSize": 40, "showMouseControls": false}, "autoPlayControl": true, "borderRadius": 300, "direction": "left", "dragControl": true, "effectsOptions": {"effectsHover": true, "effectsOpacity": 1, "effectsPerspective": 1200, "effectsRotate": 0, "effectsScale": 1, "playOffscreen": false}, "fadeOptions": {"fadeAlpha": 0, "fadeContent": false, "fadeInset": 0, "fadeWidth": 1, "overflow": false}, "gap": 0, "height": "100%", "id": "I1ep1hV6I", "intervalControl": 2, "itemAmount": 1, "layoutId": "I1ep1hV6I", "padding": 0, "paddingBottom": 0, "paddingLeft": 0, "paddingPerSide": false, "paddi`
- ⟲6 (-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8.HAMcw04i.mjs): `{"intensity": 10}`
- ⟲7 (-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8.HAMcw04i.mjs): `{"height": "100%", "id": "xnJYALny_", "intensity": 30, "layoutId": "xnJYALny_", "width": "100%"}`
- ⟲13 (-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8.HAMcw04i.mjs): `{"background": "rgba(171, 149, 70, 0.9)", "borderRadius": 8, "bottomLeftRadius": 8, "bottomRightRadius": 8, "font": {}, "gap": 15, "height": "100%", "id": "OLE452oOy", "isMixedBorderRadius": false, "layoutId": "OLE452oOy", "loop": true, "name": "Add your music file", "onPlayGlobalPauseOption": "continue", "padding": 14, "paddingBottom": 14, "paddingLeft": 14, "paddingPerSide": false, "paddingRight": 14, "paddingTop": 14, "pauseOnExit": true, "playing": true, "progress": 0, "progressColor": "rgb(255, 255, 255)", "showPlayPause": true, "showTime": false, "showTrack": false, "srcFile": "https://framerusercontent.com/assets/sKByii4E0DcSBy2zIyyHTxzCEt8.mp3", "srcType": "Upload", "srcUrl": "https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3", "style": {"height": "100%", "width": "100%"}, "topLeftRadius": 8, "topRightRadius": 8, "trackColor": "rgb(255, 255, 255)", "volume": `
- ⟲34 (-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8.HAMcw04i.mjs): `{"color": "rgb(68, 19, 155)", "date": "2026-03-10T00:00:00.000Z", "displayProps": {"dayLabel": "D", "digitCount": false, "hourLabel": "H", "labelSpace": true, "labelType": false, "minuteLabel": "M", "numberSpace": false, "secondLabel": "S", "showHours": true, "showMinutes": true, "showSeconds": false, "tabularFont": true}, "font": {"fontFamily": "\"Cormorant Upright\", \"Cormorant Upright Placeholder\", serif", "fontSize": "34px", "fontStyle": "normal", "fontWeight": 500, "letterSpacing": "0em", "lineHeight": "1em"}, "height": "100%", "id": "TbPKq_W1F", "labelColor": "rgb(68, 19, 155)", "layoutId": "TbPKq_W1F", "pickTime": 0, "width": "100%"}`
- ⟲37 (SmoothScroll_Prod.C52spj5S.mjs): `{"intensity": "{title:`Intensity`,type:d.Number,defaultValue:10,min:0,description:`More components at [Framer University](https://frameruni.link/cc).`}"}`
- ⟲41 (SlideShow.4lMJrd0i.mjs): `{"background": "#EBEBEB", "trackColor": "#FFFFFF", "font": {"fontSize": 12}, "progressColor": "#333333", "srcUrl": "https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3", "srcType": "URL", "pauseOnExit": true, "borderRadius": 8, "padding": 15, "progress": 0, "volume": 25, "loop": false, "playing": true, "autoPlay": true, "showTime": true, "showTrack": true, "showPlayPause": true, "onPlayGlobalPauseOption": "continue", "trackHeight": 4, "gap": 15, "height": 50, "width": 240}`
- ⟲45 (SlideShow.4lMJrd0i.mjs): `{"startFrom": "i", "direction": "c", "effectsOptions": "p", "autoPlayControl": "m", "dragControl": "h", "alignment": "v", "gap": "S", "padding": "w", "paddingPerSide": "te", "paddingTop": "D", "paddingRight": "O", "paddingBottom": "ne", "paddingLeft": "k", "itemAmount": "A", "fadeOptions": "j", "intervalControl": "N", "transitionControl": "re", "arrowOptions": "ie", "borderRadius": "ae", "progressOptions": "oe", "style": "se", "slots": "<0 slides: >"}`

### Scroll-sampled transform changes (evidence; includes time-based loops)

- mobile: Add your music file; Hotel; Hot air balloon + shoe; The moon; Hills; Tree (left side) ; Tree (right side) (desktop); Center leaves; Leaves - Right; Leaves - Left; Big leaves - R; Big leaves - L; framer-1lf3cb8; framer-lh7shp; framer-1o38f4i
- tablet: Add your music file; Hotel; Hot air balloon + shoe; The moon; Hills; Tree (left side) ; Tree (right side) (desktop); Center leaves; Leaves - Right; Leaves - Left; Big leaves - R; Big leaves - L; framer-1rfoo3n; framer-lh7shp; framer-1o38f4i
- desktop: Add your music file; Hotel; Hot air balloon + shoe; The moon; Hills; Tree (left side) ; Tree (right side) (desktop); Center leaves; Leaves - Right; Leaves - Left; Big leaves - R; Big leaves - L; framer-1rfoo3n; framer-lh7shp; framer-1o38f4i

### JS modules (../../framer-source)

| file | KB | role | features | layer names (first) |
|---|---|---|---|---|
| `framer.CkRZfaDr.mjs` | 421 | runtime library (framer) | hover, tap |  |
| `rolldown-runtime.Bi-D_2cA.mjs` | 0 | runtime/bootstrap |  |  |
| `react.BaQrxSvd.mjs` | 141 | runtime library (react) | audio, hover |  |
| `motion.DWIk71gU.mjs` | 151 | runtime library (motion) | hover, tap |  |
| `toplevel-deps.D9ZY1xlT.mjs` | 75 | runtime/bootstrap | hover, tap | Variant 1, Variant 4, Home-Desktop-Scroll, White and black, Home-Phone-Sroll, Phone View |
| `-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8.HAMcw04i.mjs` | 216 | page component (route) – contains the page layer tree + motion props | audio, countdown, slideshow, appear, scroll-transform, loop | Desktop, Phone, CTA 2, See the route, Click to open the map, WhatsApp Icon |
| `KHQgVYK_f.BtzvXOU1.mjs` | 4 | Framer smart component | appear | Variant 1, Missing Piece Logo |
| `OIjZRBmWDcIE2B6qgG1j.BbHRswbJ.mjs` | 3 | shared helper/code component | hover |  |
| `SmoothScroll_Prod.C52spj5S.mjs` | 16 | SmoothScroll code component (bundled Lenis; duration = intensity/10) | lenis |  |
| `SlideShow.4lMJrd0i.mjs` | 35 | Framer SlideShow code component (carousel: autoplay, interval, drag, arrows, dots) | audio, countdown, slideshow, hover, tap |  |
| `index.es.Dpw95zhL.mjs` | 4 | runtime/bootstrap |  |  |
| `LpQMHSxlP.BV_TjaQH.mjs` | 6 | Framer smart component |  | Variant 1, Buy button - 1999, ₹ 5999 |
| `Badge.iZHkKxBv.mjs` | 0 | runtime/bootstrap |  |  |
| `UDi18XZOt.hIiqiBgV.mjs` | 1 | page metadata (breakpoints, section anchors, SEO) |  |  |
| `siteMetadata.CQB96fIh.mjs` | 0 | page metadata (breakpoints, section anchors, SEO) |  |  |
| `script_main.dJOktoGP.mjs` | 16 | runtime/bootstrap |  |  |
