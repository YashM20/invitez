# City — rebuild spec

Demo https://www.missingpieceinvites.com/demos/city · price INR 3999 · checkout https://rzp.io/rzp/city

Companion files: `layer-tree.md/json` (every layer with geometry + authored CSS), `animations.json` (every motion value), `template-data.json` (editable content), `../assets-manifest.json`, original Framer sources in `../../../framer-source/src/` (page component: `../../framer-source/src/ow0mvcsi3h2xLzQbl8Pa6NDkGCvEQbxwHLLko4Oc7YM/framerusercontent.com/modules/z69gQnewZjFMj5K6KulB/b3qSxA1rTqgUNk49TXDd/F0lWk6MJJ.js`).

## Overview

Rajasthani palace wedding (Rambagh, Jaipur) in a painterly storybook style: a blue night sky full of glowing sky-lanterns over a palace *chhatri*, then colour bands (teal invite/events → lilac "meet the bride & groom" → olive "things to know" → navy footer) joined by vintage-car "breaker" illustrations. Mobile 15,233px / desktop 13,266px. Full teardown: `../analysis.md`.

## How the page is built (layering model)

- `Main Container` is a flex column of four big **image-filled sections** (`Section 1`, `Section 2`, `Section 3`, `Footer`). Each section's background is one tall PNG (`Section 1 › Content` = `assets/images/zB6koVKqO70HPnGHzeeNgMHgrUw.png`, 1386×7106) and everything else is absolutely positioned on top of it.
- Before the sections sit the **overlay anchors**: `Music`, `Buy button stack` and 11 `Watermark` frames — all `position: sticky` frames only 1px tall (top 10/0/130/100/150px) whose children are absolutely positioned. This is how Framer makes "fixed" UI that still scrolls away at the end of the page. Rebuild Music with `position: fixed`; drop Buy + Watermarks.
- **Hero** (`Section 1`): `Sky` (phone-only, parallax 70%) + `Tomb` palace (phone-only, appear `y:400→0` spring 5.6s bounce 0) + 6 `Lanterns` groups (≈50 lantern PNGs, all the same asset `DdFrH1xuj9wKnCb1V2cCwhyUujQ.png`) each with an on-load rise (`y:100–900, rotate ±10–30° → small tilt`, spring 5.2s bounce 0.2) **and** parallax 30–70% — this is the signature effect: lanterns float up on load and then drift at different speeds while scrolling. `Couple's names` component (ABHISHEK / WEDS / KANIKA) has its own parallax 70% and appear rotate 12–15°, y 400.
- **Invite → Events** live inside `Section 1` too (below the hero): Mantra component, Ganesha PNG, Groom's family names, "INVITE", Bride & Groom (script names), Bride's family names, then `Events` = 6 `Event Card` component instances (desktop variant in a 2-column wrap; phone variant 1-column). Event Card = oval-arched cover image (border-radius 180, soft shadow) + Aboreto title + Cormorant date/venue/time + "See the route" link (Location control).
- `CTA - Location` (sticky top 10px, z 2) has a scroll transform `y: 0 → 80` while it passes; it contains the `CTA - 1` text component + the ring `Button` (two concentric ellipses; ring loops `rotate 360, scale 1.1`, tween 1s linear, mirror).
- `Section 2` (lilac): `Breaker` vintage car centred with `translateX(-50%)` overlapping the band edge; "meet the / bride and groom", `Couple's message`, `Mirror` (ornate frame containing the Framer **Slideshow**: 6 jpeg slides, autoplay 2s, direction left, radius 39, dots, spring stiffness 200 / damping 40), then `CTA - RSVP` (sticky, scroll transform `y → 600`) → WhatsApp.
- `Section 3` (olive): breaker car, "Things to know" + intro, 4 `Thing to know - Info` tiles (icon/title/info), `CTA - Instagram` (scroll transform `y → 700`).
- `Footer` (navy): car breaker, "The countdown begins", `Countdown` (target 2026-03-10T00:00Z, labels D/H/M, colour `#e79300`, Cormorant Upright 34px), `Family message`, copyright.

## Gotchas

- Most visual depth is baked into PNGs; the animation layer is: lantern appear+parallax, names parallax, CTA scroll offsets, in-view fades on overlays, ring + music pulse loops.
- The Phone breakpoint overrides the Audio player to `playing: true` (attempted autoplay) and rounder radius 20; desktop keeps `playing: false`.
- Placeholder links in demo: map/instagram → `missingpiecedesign.com`, RSVP → `wa.me/91XXXXXXXXXX`.


## Breakpoints

| name | media | Framer class |
|---|---|---|
| Tablet | `(min-width: 810px) and (max-width: 1199.98px)` | `.framer-v-4tov0q` |
| Phone | `(max-width: 809.98px)` | `.framer-v-111y3eh` |
| Desktop | `(min-width: 1200px)` | `.framer-v-faqwma` |

Framer authors the page at Desktop width (1200 base frame, max-width containers) and overrides per breakpoint; mobile (Phone ≤809.98px) is the primary experience for guests (WhatsApp links).

## Typography tokens (measured on text layers, page + component internals)

**mobile**

| family | size | weight | line-height | letter-spacing | colour | transform | uses | example |
|---|---|---|---|---|---|---|---|---|
| Cormorant Upright | 20px | 400 | 20px | -1px | #f3ecba | none | 4 | You to join us in the wedding celebratio |
| Cormorant | 17px | 400 | 17px | normal | #f3ecba | none | 3 | Friday, March 9th 2026 |
| Yaldevi | 15px | 400 | 18px | normal | #696b36 | none | 2 | To help you feel at ease and enjoy every |
| Cormorant Upright | 14px | 400 | 16.8px | normal | #e79300 | none | 2 | © Missing Piece 2025 |
| Cormorant Upright | 20px | 400 | 20px | -0.6px | #f3ecba | none | 2 | With the heavenly blessings of |
| Cormorant Upright | 20px | 400 | 30px | -0.6px | #f3ecba | none | 2 | —— |
| Cormorant Infant | 80px | 400 | 96px | normal | #f3ecba | none | 1 | INVITE |
| Aboreto | 21px | 400 | 25.2px | normal | #fbede2 | none | 1 | meet the |
| Aboreto | 45px | 400 | 54px | normal | #fbede2 | none | 1 | bride and groom |
| Aboreto | 50px | 400 | 60px | normal | #696b36 | none | 1 | Things to know |
| Cormorant Upright | 53px | 400 | 53.053px | normal | #e79300 | none | 1 | The countdown begins |
| Aboreto | 30px | 400 | 45px | normal | #f3ecba | none | 1 | Mehendi |
| Cormorant | 13px | 700 | 13px | normal | #e6d3ff | none | 1 | See the route |
| Yaldevi | 20px | 400 | 26px | normal | #fbede2 | none | 1 | We are both so delighted that you are ab |
| Aboreto | 70px | 400 | 81.018px | normal | #696b36 | none | 1 | Follow |
| Yaldevi | 20px | 400 | 24px | normal | #696b36 | none | 1 | Click to open our Instagram page |
| Aboreto | 50px | 400 | 57.87px | normal | #dcdda6 | none | 1 | See the route |
| Yaldevi | 20px | 400 | 24px | normal | #dadca3 | none | 1 | Click to open the map |

**desktop**

| family | size | weight | line-height | letter-spacing | colour | transform | uses | example |
|---|---|---|---|---|---|---|---|---|
| Cormorant Upright | 30px | 400 | 30px | -1.5px | #f3ecba | none | 4 | You to join us in the wedding celebratio |
| Cormorant | 14px | 400 | 14px | normal | #f3ecba | none | 3 | Friday, March 9th 2026 |
| Yaldevi | 20px | 400 | 24px | normal | #696b36 | none | 2 | To help you feel at ease and enjoy every |
| Cormorant Upright | 14px | 400 | 16.8px | normal | #e79300 | none | 2 | © Missing Piece 2025 |
| Cormorant Upright | 30px | 400 | 30px | -0.9px | #f3ecba | none | 2 | With the heavenly blessings of |
| Cormorant Upright | 30px | 400 | 45px | -0.9px | #f3ecba | none | 2 | —— |
| Cormorant Infant | 100px | 400 | 70px | normal | #f3ecba | none | 1 | INVITE |
| Aboreto | 30px | 400 | 36px | normal | #fbede2 | none | 1 | meet the |
| Aboreto | 70px | 400 | 84px | normal | #fbede2 | none | 1 | bride and groom |
| Aboreto | 70px | 400 | 84px | normal | #696b36 | none | 1 | Things to know |
| Cormorant Upright | 40px | 400 | 40.04px | normal | #e79300 | none | 1 | The countdown begins |
| Aboreto | 30px | 400 | 45px | normal | #f3ecba | none | 1 | Mehendi |
| Cormorant | 14px | 700 | 14px | normal | #e6d3ff | none | 1 | See the route |
| Yaldevi | 20px | 400 | 26px | normal | #fbede2 | none | 1 | We are both so delighted that you are ab |
| Aboreto | 70px | 400 | 81.018px | normal | #696b36 | none | 1 | Follow |
| Aboreto | 70px | 400 | 81.018px | normal | #dcdda6 | none | 1 | See the route |
| Yaldevi | 20px | 400 | 24px | normal | #dadca3 | none | 1 | Click to open the map |
| Gotu | 15px | 400 | 22.5px | normal | #f3ecba | none | 1 | ॐ श्री गणेशाय नम |

## Font files (from @font-face in SSR)

| family | files |
|---|---|
| Aboreto | 2 (e.g. `assets/fonts/fonts_gstatic_com__aboreto_v2_5DCXAKLhwDDQ4N8bpK3UAlyu.woff2`) |
| Cormorant | 10 (e.g. `assets/fonts/fonts_gstatic_com__cormorant_v24_H4cjBXOCl9bbnla_nHIq6qu7oqOOag.woff2`) |
| Cormorant Infant | 5 (e.g. `assets/fonts/fonts_gstatic_com__cormorantinfant_v22_HhyCU44g9vKiM1sORYSiWeAsLN99xfs9KOOc_agJPrgvYNWQjjhzkQ.woff2`) |
| Cormorant Unicase | 5 (e.g. `assets/fonts/fonts_gstatic_com__cormorantunicase_v25_HI_QiZUaILtOqhqgDeXoF_n1_fTGX9vQlMIXxw.woff2`) |
| Cormorant Upright | 6 (e.g. `assets/fonts/fonts_gstatic_com__cormorantupright_v19_VuJrdM3I2Y35poFONtLdafkUCHw1y1vShDU.woff2`) |
| Gotu | 4 (e.g. `assets/fonts/fonts_gstatic_com__gotu_v18_o-0FIpksx3QOpHQBi7h6.woff2`) |
| Inter | 56 (e.g. `assets/fonts/05KsVHGDmqXSBXM4yRZ65P8i0s.woff2`) |
| Manrope | 9 (e.g. `assets/fonts/fonts_gstatic_com__manrope_v20_xn7_YHE41ni1AdIRqAuZuw1Bx9mbZk4aE-_A87jxeN7B.woff2`) |
| Yaldevi | 3 (e.g. `assets/fonts/fonts_gstatic_com__yaldevi_v17_cY9afj6VW0NMrDWtDNzCOwlPMq9SLpdxJwvhZRPyBA.woff2`) |

## Colour tokens (frequency across measured layers + authored CSS)

| role | colour | count |
|---|---|---|
| text | `#f3ecba` | 98 |
| text | `#696b36` | 44 |
| text | `#fbede2` | 38 |
| text | `#e79300` | 24 |
| text | `#000000` | 14 |
| text | `#dcdda6` | 10 |
| text | `#e6d3ff` | 4 |
| text | `#ffffff` | 4 |
| bg | `#29639e` | 2 |
| text | `#dadca3` | 2 |
| bg | `#ffffff@0.73` | 2 |
| bg | `#000000` | 2 |
| css-bg | `#29639e` | 1 |

Illustration palette (screenshot quantisation): `#ffffff` 46%, `#48a286` 14%, `#4fa688` 13%, `#9f8540` 10%, `#71572e` 7%, `#bdbd80` 3%, `#fecf15` 3%, `#87a682` 1%

## Section-by-section

### 1. Music

- layer `.framer-pqdohn` · mobile box 195,620 1×1 · desktop box 720,10 1×1
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:row; gap:0px; height:1px; justify-content:center; overflow:visible; padding:0px; position:sticky; top:10px; width:min-content; z-index:10 | Phone: top:620px
- components:
  - Audio “Add your music file”: Player=rgb(248, 104, 0); borderRadius=8; bottomLeftRadius=8; bottomRightRadius=8; gap=15; isMixedBorderRadius=False; Loop=True; padding=14; paddingBottom=14; paddingLeft=14; paddingPerSide=False; paddingRight=14; paddingTop=14; On Leave=True; Playing=False; Progress=rgb(255, 255, 255); Play/Pause=Tr
- sticky: Music sticky top 10px z 10 (Desktop)
- motion (1 layers):
  - ×1 loop: to {scale:1.1} [type=spring duration=1 bounce=0.15 delay=0] repeatType=mirror repeatDelay=0 pauseOffscreen=False

### 2. Buy button stack  _(demo-only)_

- layer `.framer-ise8hm` · mobile box 0,620 390×1 · desktop box 0,1 1440×1
- authored css: Desktop: align-items:center; bottom:10px; display:flex; flex:none; flex-direction:row; gap:0px; height:1px; justify-content:center; overflow:visible; padding:0px; position:sticky; top:0px; width:100%; z-index:10 | Tablet: top:650px | Phone: gap:10px; top:620px
- components:
  - Floating button “Floating button” [Variant 1]: Link=https://rzp.io/rzp/city
- sticky: Buy button stack sticky top 0px z 10 (Desktop)
- motion (2 layers):
  - ×1 in-view: enter {opacity:0} -> visible [type=spring duration=3 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
  - ×1 in-view: enter {opacity:0} -> visible [type=spring duration=1 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0

### 3. Watermark ×11 (first shown)  _(demo-only)_

- layer `.framer-1js350o` · mobile box 0,10 390×1 · desktop box 0,130 1440×1
- authored css: Desktop: align-items:center; bottom:0px; display:flex; flex:none; flex-direction:row; gap:0px; height:1px; justify-content:center; overflow:visible; padding:0px; position:sticky; top:130px; width:100%; z-index:10 | Tablet: top:50px | Phone: gap:10px; top:10px
- components:
  - Watermark “Watermark”
- assets (1):
  - `assets/images/CrkrJDdeoM65OHFWoOmjt0Jln9Y.png` — Trans (hidden on Desktop,Tablet)
- sticky: Watermark sticky top 130px z 10 (Desktop)
- motion (1 layers):
  - ×1 in-view: enter {opacity:0} -> visible [type=spring duration=3 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0

### 4. Section 1

- layer `.framer-1fokm58` · mobile box 0,13 390×7834 · desktop box 0,12 1440×6619
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:0px; height:min-content; justify-content:flex-start; overflow:visible; padding:0px; position:relative; width:100% | Phone: padding:0px 0px 150px 0px
- text: “INVITE” · “You to join us in the wedding celebrations of”
- components:
  - Couple's names “Couple's names” [Desktop]: Name 2=KANIKA; Name 1=ABHISHEK
  - Mantra 2 “Mantra 2”: Mantra=ॐ श्री गणेशाय नम
  - Groom's family names “Groom's family names” [Desktop]: Grandparents=Smt. Lata Devi & Sm. Kamal Kapoor; Blessing of=With the heavenly blessings of ; Parents=Mrs. Reena & Mr. Rajiv Kapoor
  - Bride & Groom “Bride & Groom” [Desktop]: Name 2=Kanika; Name 1=Abhishek
  - Bride's family names “Bride's family names” [Desktop]: Parents=Mrs. Shalini & Mr. Aakash Mittal,; Relation=Daughter of
  - Event Card “Card 1” [Event Card - Desktop]: Event=Mehendi; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Rambagh, Jaipur; Cover=assets/images/CNV6TocAsqo6UUj7gdvty3taNis.png
  - Event Card “Card 2” [Event Card - Desktop]: Event=Haldi; Time=6pm Onwards; Date=Friday, March 10th 2026; Venue=Rambagh, Jaipur; Cover=assets/images/ilKKBhhoD0X40ZA48v6MUD0xHTQ.png
  - Event Card “Card 3” [Event Card - Desktop]: Event=Cocktail; Time=6pm Onwards; Date=Friday, March 10th 2026; Venue=Rambagh, Jaipur; Cover=assets/images/htQi0piLzHvxkwFwbPxlEETcA.png
  - Event Card “Card 4” [Event Card - Desktop]: Event=Engagement; Time=6pm Onwards; Date=Friday, March 11th 2026; Venue=Rambagh, Jaipur; Cover=assets/images/8Nc49Xc8QbB3fF9mx1UviUwNeQ.png
  - Event Card “Card 5” [Event Card - Desktop]: Event=Shaadi; Time=6pm Onwards; Date=Friday, March 12th 2026; Venue=Rambagh, Jaipur; Cover=assets/images/34SrI1zlhLkfkozzxLlLm8PLms.png
  - Event Card “Card 6” [Event Card - Desktop]: Event=Reception; Time=6pm Onwards; Date=Friday, March 17th 2026; Venue=Rambagh, Jaipur; Cover=assets/images/pFKy8iRQp3lncy4CEbWSxa5yE3g.png
  - CTA - 1 “CTA - Maps” [Desktop]
  - Button “Button” [Section 1]: Link=https://missingpiecedesign.com
- assets (7):
  - `assets/images/zB6koVKqO70HPnGHzeeNgMHgrUw.png` — Content
  - `assets/images/jJZW7uwTksfHCLIrIzPYHn8sk.png` — Tomb (hidden on Desktop,Tablet)
  - `assets/images/j3yL0WY8Jp0Fudn00prE6XsVACw.png` — Sky (hidden on Desktop,Tablet)
  - `assets/images/DdFrH1xuj9wKnCb1V2cCwhyUujQ.png` — Lantern
  - `assets/images/DdFrH1xuj9wKnCb1V2cCwhyUujQ.png` — Lantern (hidden on Phone)
  - `assets/images/RXBpca6GqTplpajDfA7doITJQA.png` — Lantern
  - `assets/images/tjsmDC8g305SmMs98B3ABqR5QE.png` — Ganesha ji
- sticky: CTA - Location sticky top 10px z 2 (Desktop); 1hf1odt sticky top 50px z 2 (Phone)
- motion (119 layers):
  - ×17 parallax: speed=40% offset=0 adjustPosition=False
  - ×14 parallax: speed=70% offset=0 adjustPosition=False
  - ×9 appear(on load, optimized): {rotate:20, y:400} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
  - ×8 parallax: speed=50% offset=0 adjustPosition=False
  - ×7 appear(on load, optimized): {rotate:-17, y:100} -> {rotate:10} [type=spring duration=5.2 bounce=0.2 delay=0]
  - ×5 parallax: speed=60% offset=0 adjustPosition=False
  - ×5 appear(on load, optimized): {rotate:30, y:900} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
  - ×5 appear(on load, optimized): {rotate:-18, y:400} -> {rotate:-8} [type=spring duration=5.2 bounce=0.2 delay=0]
  - ×5 appear(on load, optimized): {rotate:-20, y:200} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
  - ×5 appear(on load, optimized): {rotate:12, y:300} -> {rotate:17} [type=spring duration=5.2 bounce=0.2 delay=0]
  - ×4 appear(on load, optimized): {rotate:-10, y:400} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
  - ×3 parallax: speed=30% offset=0 adjustPosition=False

### 5. Section 2

- layer `.framer-1lew6c4` · mobile box 0,7847 390×2755 · desktop box 0,6631 1440×3252
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:10px; height:min-content; justify-content:flex-start; overflow:visible; padding:0px 0px 700px 0px; position:relative; width:100%; z-index:2 | Phone: z-index:3
- text: “meet the” · “ bride and groom”
- components:
  - Couple's message “Couple's message” [Variant 1]: Message=We are both so delighted that you are able to join us in celebrating what we hope will be …
  - Mirror “Mirror” [Desktop]
  - CTA - Instagram “CTA - RSVP”
  - Button “Button” [Section 2]: Link=https://wa.me/91XXXXXXXXXX
- assets (2):
  - `assets/images/CxMq9eNVYFWeipRkOH7L6BF7EV4.png` — Section 2
  - `assets/images/T1dORVl8kMLXNd7ShMJWzCpoHtM.png` — Vintage car
- sticky: CTA - RSVP sticky top 10px z 1 (Desktop); Stack sticky top 10px z 1 (Desktop)
- motion (2 layers):
  - ×1 transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
  - ×1 scroll-transform (trigger=onScrollTarget, viewportThreshold=0): @start {identity} -> @ref {y:600}

### 6. Section 3

- layer `.framer-1dnsgee` · mobile box 0,10602 390×3363 · desktop box 0,9883 1440×2153
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:10px; height:min-content; justify-content:flex-start; overflow:visible; padding:0px 0px 700px 0px; position:relative; width:100%; z-index:3 | Tablet: height:2268px
- text: “Things to know” · “To help you feel at ease and enjoy every moment of the celebrations, we’ve gathered a few thoughtful details we’d love for you to know before the big day.”
- components:
  - Thing to know - Info “Hashtag” [Desktop]: Info=While posting photos on social media please use the hashtag - #abkan; Title=Hashtag; Icon=assets/images/5y8vl5sZQRnq3EHTA5uUoYOFwI.png
  - Thing to know - Info “Weather” [Desktop]: Info=It will be mostly sunny with temperature reaching up to 28 degrees at the venue; Title=Weather; Icon=assets/images/ySjcx5lvJ1tclhTZAudrTerk.png
  - Thing to know - Info “Staff” [Desktop]: Info=We recommend the nearby hotel called Bhola Bhawan near the venue for the staff members; Title=Staff; Icon=assets/images/fYRKGxDRZ6jYoWaWFqoL0kvBV2M.png
  - Thing to know - Info “Parking” [Desktop]: Info=Valet parking for all our guests will be available at the venue; Title=Parking; Icon=assets/images/a6hem7eXgySxttf4hkfazX1KQg.png
  - CTA - 3 “CTA - Instagram” [Desktop]
  - Button “Button” [Section 3]: Link=missingpiecedesign.com
- assets (2):
  - `assets/images/munXckNtNDlAiOMLLgrVsV1o.png` — Section 3
  - `assets/images/O07fRruEj5em3moPWz2blxIGqRI.png` — Vintage car
- sticky: CTA - Instagram sticky top 10px z 1 (Desktop); Stack sticky top 10px z - (Phone); Button sticky top 10px z - (Phone)
- motion (2 layers):
  - ×1 transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
  - ×1 scroll-transform (trigger=onScrollTarget, viewportThreshold=0): @start {identity} -> @ref {y:700}

### 7. Footer

- layer `.framer-yu00m3` · mobile box 0,13965 390×1268 · desktop box 0,12036 1440×1229
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:10px; height:min-content; justify-content:flex-start; overflow:visible; padding:0px 0px 700px 0px; position:relative; width:100%; z-index:3 | Tablet: height:1856px | Phone: z-index:4
- text: “The countdown begins” · “© Missing Piece 2025”
- components:
  - Countdown “Countdown”: color=rgb(231, 147, 0); Date=2026-03-10T00:00:00.000Z; Label=rgb(231, 147, 0); UTC=0
  - Family message “Family message” [Desktop]: Message=Our families are excited that you are able to join us in celebrating what we hope will be …
- assets (2):
  - `assets/images/ySQ0SbzHWfVo1ClVjS303cCa9E.png` — Footer
  - `assets/images/22xXcSSm9sQYXLb74vUWOaNwXY.png` — Vintage car
- motion (1 layers):
  - ×1 transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}

## Animation spec (exact Framer values)

Framer springs are `{type:'spring', duration, bounce}` — in Motion use the same keys (`transition={{ type: 'spring', duration: 5.2, bounce: 0.2 }}`); in GSAP approximate with `ease: 'elastic.out(1, 0.9)'`/`power3.out` over the same duration.

- **On-load appear**: 59 layers. Distinct configs:
  - ×9 appear(on load, optimized): {rotate:20, y:400} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
  - ×7 appear(on load, optimized): {rotate:-17, y:100} -> {rotate:10} [type=spring duration=5.2 bounce=0.2 delay=0]
  - ×5 appear(on load, optimized): {rotate:30, y:900} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
  - ×5 appear(on load, optimized): {rotate:-18, y:400} -> {rotate:-8} [type=spring duration=5.2 bounce=0.2 delay=0]
  - ×5 appear(on load, optimized): {rotate:-20, y:200} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
  - ×5 appear(on load, optimized): {rotate:12, y:300} -> {rotate:17} [type=spring duration=5.2 bounce=0.2 delay=0]
  - ×4 appear(on load, optimized): {rotate:-10, y:400} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
  - ×3 appear(on load, optimized): {rotate:-17, y:100} -> {rotate:-13} [type=spring duration=5.2 bounce=0.2 delay=0]
  - ×2 appear(on load, optimized): {rotate:30, y:300} -> {rotate:-7} [type=spring duration=5.2 bounce=0.2 delay=0]
  - ×2 appear(on load, optimized): {rotate:-17, y:100} -> {rotate:3} [type=spring duration=5.2 bounce=0.2 delay=0]
  - ×2 appear(on load, optimized): {rotate:-17, y:100} -> {rotate:-10} [type=spring duration=5.2 bounce=0.2 delay=0]
  - ×1 appear(on load, optimized): {y:400} -> {identity} [type=spring duration=5.6 bounce=0 delay=0]
  - ×1 appear(on load, optimized): {rotate:20, y:300} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
  - ×1 appear(on load, optimized): {rotate:-20, y:500} -> {rotate:-8} [type=spring duration=5.2 bounce=0.2 delay=0]
  - ×1 appear(on load, optimized): {rotate:-20, y:300} -> {rotate:-3} [type=spring duration=5.2 bounce=0.2 delay=0]
- **In-view reveals**: 13 layers. Distinct:
  - ×12 enter {opacity:0} [type=spring duration=3 bounce=0.2 delay=0] exit {opacity:0} once=False threshold=0
  - ×1 enter {opacity:0} [type=spring duration=1 bounce=0.2 delay=0] exit {opacity:0} once=False threshold=0
- **Parallax**: 59 layers; speeds 30, 40, 44, 45, 47, 48, 50, 55, 57, 58, 60, 65, 70 (observed dTy/dScroll ≈ 1 − speed/100).
- **Scroll transforms**: 3:
  - CTA - Location: scroll-transform (trigger=onScrollTarget, viewportThreshold=1): @start {identity} -> @ref {y:80}
  - CTA - RSVP: scroll-transform (trigger=onScrollTarget, viewportThreshold=0): @start {identity} -> @ref {y:600}
  - CTA - Instagram: scroll-transform (trigger=onScrollTarget, viewportThreshold=0): @start {identity} -> @ref {y:700}
- **Loops**: Add your music file: to {scale:1.1} [type=spring duration=1 bounce=0.15 delay=0] mirror
- **Sticky layers**: Music (Desktop: top 10px, z 10); Buy button stack (Desktop: top 0px, z 10); Watermark (Desktop: top 130px, z 10); Watermark (Desktop: top 130px, z 10); Watermark (Desktop: top 130px, z 10); Watermark (Desktop: top 130px, z 10); Watermark (Desktop: top 130px, z 10); Watermark (Desktop: top 130px, z 10); Watermark (Desktop: top 10px, z 10); Watermark (Desktop: top 100px, z 10); Watermark (Desktop: top 100px, z 10); Watermark (Desktop: top 100px, z 10); Watermark (Desktop: top 150px, z 10); CTA - Location (Desktop: top 10px, z 2); 1hf1odt (Phone: top 50px, z 2); CTA - RSVP (Desktop: top 10px, z 1); Stack (Desktop: top 10px, z 1); Button (Phone: top 10px, z None); CTA - Instagram (Desktop: top 10px, z 1); Stack (Phone: top 10px, z None)
- **transformTemplate**: 3 layers use `translateX(-50%)`-style centring (Vintage car)
- **Inside components**:
  - Event Card: presence: {opacity:0.001} -> {identity} [type=spring duration=0.4 bounce=0.2 delay=0] (×1) | transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateY(-50%) ${t}`'} (×1)
  - Button: loop: to {rotate:360, scale:1.1} [type=tween duration=1 delay=0 ease=[0, 0, 1, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=False (×1) | transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'} (×1)
  - Watermark: in-view: enter {opacity:0} -> visible [type=spring duration=1 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0 (×1)
  - Couple's names: parallax: speed=70% offset=0 adjustPosition=False (×1) | appear(on load, optimized): {rotate:12, y:400} -> {identity} [type=spring duration=5.2 bounce=0.2 delay=0] (×1) | appear(on load, optimized): {rotate:15, y:400} -> {identity} [type=spring duration=5.2 bounce=0.2 delay=0] (×1) | appear(on load, optimized): {rotate:-10, y:400} -> {identity} [type=spring duration=5.2 bounce=0.2 delay=0] (×1)

## Code components (original source saved)

- **withoutFramerUI1** (`../../framer-source/src/ow0mvcsi3h2xLzQbl8Pa6NDkGCvEQbxwHLLko4Oc7YM/framerusercontent.com/modules/0Q4jpKmUMX7yUfqh6Se8/bwW6LfUD28LjIvlMJKbC/Combined.js`): `withoutFramerUI` code override (HOC): injects a <style> hiding `#__framer-badge-container` and the Framer editor bar. Not needed in a rebuild.
- **withoutFramerUI** (`../../framer-source/src/Combined/framerusercontent.com/modules/7wXqoERiHTSMxB25xTrE/XPZJvKN07Zfc55wA6jzA/Combined.js`): `withoutFramerUI` code override (HOC): injects a <style> hiding `#__framer-badge-container` and the Framer editor bar. Not needed in a rebuild.
- **Slideshow** (`../../framer-source/src/SlideShow/framerusercontent.com/modules/zvkTOpMSuRzRhLzZZIwG/vzgdvq3ezmf3RWurtT17/SlideShow.js`): Framer's stock Slideshow (v2) code component: infinite looping carousel of slot children with autoplay every `intervalControl` seconds, spring transition (`transitionControl`), optional drag, arrows (arrowOptions), progress dots (progressOptions), fade/clipping (fadeOptions), 3D effects (effectsOptions: scale/rotate/opacity/perspective for non-active slides), pauses when off-screen unless playOffscreen. Rebuild: Embla/Swiper/Keen with loop+autoplay, or a small custom Motion carousel.
- **Audio** (`../../framer-source/src/SlideShow/framerusercontent.com/modules/NRKVbMFYrBaqL0rx532t/o1XmI0MqgEIlgDIKXNDR/Audio.js`): Framer's stock Audio player (default-utils). Renders a <div> (background colour, padding, radius) containing `<audio class='framer-audio' preload='metadata' loop>` and a 16px play/pause SVG icon (no track/time in these templates: showTrack=false, showTime=false). Starts paused (`playing:false`; autoplay is blocked anyway); clicking the icon toggles `audio.play()`/`pause()`; `pauseOnExit:true` pauses it when the player scrolls out of view (the player sits in a sticky 'Music' frame so it stays in view); `onPlayGlobalPauseOption` 'continue'. Rebuild: a fixed round button toggling a looping <audio>.
- **withoutFramerBadge** (`../../framer-source/src/Badge/framerusercontent.com/modules/VYwjUw0JbT5Xc6oJafh8/AoLWWVDKeyme3FruyPQ5/Badge.js`): `withoutFramerBadge` code override: injects CSS hiding the 'Made in Framer' badge. Not needed in a rebuild.
- **Countdown** (`../../framer-source/src/SlideShow/framerusercontent.com/modules/YA3iK3Afo27kYzYjpTSi/LbfyNKjmoEsUNmmvdFOc/Countdown.js`): Benjamin den Boer's Countdown. `difference = new Date(date).setUTCHours(pickTime) - now`; re-renders every second (setTimeout aligned to the next whole second); renders `<p>` with days/hours/minutes(/seconds) and either ':' separators (labelType=true) or custom labels D/H/M/S (labelType=false) coloured with labelColor; tabular-nums; when the date has passed it renders the literal string `00:00:00:00`. Hidden (visibility) until first client render.
- **Smooth Scroll** (`../../framer-source/src/SmoothScroll_Prod/framerusercontent.com/modules/Yppqt3Cs3Y8TZqvASnXl/PGrowqBrgWCViHduGfsA/SmoothScroll_Prod.js`): Framer-University 'Smooth Scroll' code component. Instantiates Lenis 1.1.9 (`new Lenis({duration: intensity/10})`, so intensity 10 -> duration 1.0s), drives it with a requestAnimationFrame loop, scrolls to top on mount, stops Lenis when any element has `data-frameruni-stop-scroll` or <html> has overflow:hidden (MutationObserver), adds `data-lenis-prevent` to every element with overflow:auto, and hijacks same-page #anchor links to `lenis.scrollTo(hash, {offset: -scrollMarginTop})`. Injects CSS: `html.lenis{height:auto}`, `.lenis.lenis-smooth{scroll-behavior:auto!important}`, `.lenis.lenis-stopped{overflow:hidden}`. Rebuild: `new Lenis({ duration: 1 })` + rAF loop (or lenis/react).
  - instance Smooth Scroll “Smooth Scroll”: {"Intensity (intensity)": 10}
  - instance Audio “Add your music file”: {"Player (background)": "rgb(248, 104, 0)", "borderRadius": 8, "bottomLeftRadius": 8, "bottomRightRadius": 8, "Font (font)": {}, "gap": 15, "isMixedBorderRadius": false, "Loop (loop)": true, "padding": 14, "paddingBottom": 14, "paddingLeft": 14, "paddingPerSide": false, "paddingRight": 14, "paddingTop": 14, "On Leave (pauseOnExit)": true, "Playing (playing)": false, "Progress (progress)": 0, "Progress (progressColor)": "rgb(255, 255, 255)", "Play/Pause (showPlayPause)": true, "Time (showTime)": false, "Track (showTrack)": false, "srcFile": "https://framerusercontent.com/assets/q8x7MYVF61gOLfkcxdG7dlXjxw.mp3", "Source (srcType)": "Upload", "srcUrl": "https://assets.mixkit.co/music/preview/mix
  - instance Countdown “Countdown”: {"color": "rgb(231, 147, 0)", "Date (date)": "2026-03-10T00:00:00.000Z", "Style (displayProps)": {"dayLabel": "D", "digitCount": false, "hourLabel": "H", "labelSpace": true, "labelType": false, "minuteLabel": "M", "numberSpace": false, "secondLabel": "S", "showHours": true, "showMinutes": true, "showSeconds": false, "tabularFont": true}, "font": {"fontFamily": "\"Cormorant Upright\", \"Cormorant Upright Placeholder\", serif", "fontSize": "34px", "fontStyle": "normal", "fontWeight": 500, "letterSpacing": "0em", "lineHeight": "1em"}, "Label (labelColor)": "rgb(231, 147, 0)", "UTC (pickTime)": 0}
  - instance Slideshow “Slideshow” in Mirror: {"Align (alignment)": "center", "Arrows (arrowOptions)": {"arrowFill": "rgba(0, 0, 0, 0.2)", "arrowGap": 10, "arrowPadding": 20, "arrowPaddingBottom": 0, "arrowPaddingLeft": 0, "arrowPaddingRight": 0, "arrowPaddingTop": 0, "arrowPosition": "auto", "arrowRadius": 40, "arrowShouldFadeIn": false, "arrowShouldSpace": true, "arrowSize": 40, "showMouseControls": false}, "Auto Play (autoPlayControl)": true, "Radius (borderRadius)": 39, "Direction (direction)": "left", "Draggable (dragControl)": false, "Effects (effectsOptions)": {"effectsHover": true, "effectsOpacity": 1, "effectsPerspective": 1200, "effectsRotate": 0, "effectsScale": 1, "playOffscreen": false}, "Clipping (fadeOptions)": {"fadeAlph

## Reusable components (Framer module → role)

| component | kind | module (shared across templates if same id) | editable props |
|---|---|---|---|
| withoutFramerUI1 | code | `0Q4jpKmUMX7yUfqh6Se8/bwW6LfUD28LjIvlMJKbC/Combined.js` |  |
| withoutFramerUI | code | `7wXqoERiHTSMxB25xTrE/XPZJvKN07Zfc55wA6jzA/Combined.js` |  |
| Bride's family names | generated | `BN48kMn1XWPb30CS9IWC/lRqIYmPNGf7cv39WGbfl/ATw0jP31y.js` | Relation, Parents |
| Event Card | generated | `brUFgZnbkTu8PCM2qDTG/SHyYbAt3SHMgTUDTQ8e7/WI5oxQl6s.js` | Event, Date, Venue, Time, Cover, Location |
| sharedStyle | generated | `oujaBZAKzhTq9rh4WOvX/vsNLRuc1dzh79Eff5Aty/LLOdYO6e3.js` |  |
| Couple's message | generated | `cdZ5Sdzt92f4U1sgbRuC/ujZDDGjyRQKBfiZCKafW/EwMieS7LX.js` | Message |
| CTA - 3 | generated | `ESR8Oo84NVAzYfXC6SGv/stzcLiforN3r60DOsprq/uLaYJJx25.js` |  |
| Family message | generated | `fJZ6CkMVkwvOMQoG9OwM/J18QqvQ4QlQArr3PN8Eg/XAS76Wlzw.js` | Message |
| Mirror | generated | `H8w2035B5WSFYKVXU2Qi/RQZQW5pv9EmNk5kicPSa/a_Q6oz22n.js` |  |
| Slideshow | code | `zvkTOpMSuRzRhLzZZIwG/vzgdvq3ezmf3RWurtT17/SlideShow.js` | Content, Direction, Auto Play, Interval, Draggable, Current, Effects, Align, Items, Gap, Padding, Radius, Transition, Clipping, Arrows, Dots |
| CTA - 1 | generated | `Ha3lXmQqY0rJU7cfZD5V/PSTQqmlpJdP8XfNo7osu/LaZ7mwlwJ.js` |  |
| Mantra 2 | generated | `HeV83KyWePEoDT7geuDk/2MVSH6qJvZA8WgBSQZ2m/YR50a2vE3.js` | Mantra |
| Bride & Groom | generated | `i22s5ayFQn0qk5Nxrt77/TzUQLn4NxM5EDHiOFSWs/zy6YBh8Kk.js` | Name 1, Name 2 |
| Audio | code | `NRKVbMFYrBaqL0rx532t/o1XmI0MqgEIlgDIKXNDR/Audio.js` | Source,  ,  , Playing, Loop, Progress, volume, Progress, Track, Player, Font, gap, Play/Pause, Track, Time, On Leave, On Play, onPlay, onPause, onEnd, onTimeUpdate |
| CTA - Instagram | generated | `oInpOSi1nXLuOAwjP2j6/a7KXUikLaVuECEFKI9xY/zqB219G43.js` |  |
| CTA - 2 | generated | `CAYlJEtsdIJh39cSI95x/9npA7VwvCKleSurPfUCE/bMSELzOfJ.js` |  |
| Button | generated | `Px3e6tyv6LsJ09vXvc2G/Zj9aHcmxTXwIFtOJQ7ps/EZuXxhgL1.js` | Link |
| withoutFramerBadge | code | `VYwjUw0JbT5Xc6oJafh8/AoLWWVDKeyme3FruyPQ5/Badge.js` |  |
| Thing to know - Info | generated | `X2HSxUlBXDJXrvwdkzuT/p0g4J0D7ITW3ofM7i2wW/OsVK1nfP_.js` | Icon, Title, Info |
| Countdown | code | `YA3iK3Afo27kYzYjpTSi/LbfyNKjmoEsUNmmvdFOc/Countdown.js` | Date, UTC, Style, font, color, Label, onComplete |
| Smooth Scroll | code | `Yppqt3Cs3Y8TZqvASnXl/PGrowqBrgWCViHduGfsA/SmoothScroll_Prod.js` | Intensity |
| Groom's family names | generated | `#framer/local/canvasComponent/BclWdeL5p/BclWdeL5p.js` | Blessing of, Grandparents, Parents |
| Watermark | generated | `#framer/local/canvasComponent/KHQgVYK_f/KHQgVYK_f.js` |  |
| Floating button | generated | `#framer/local/canvasComponent/LpQMHSxlP/LpQMHSxlP.js` | Link |
| Couple's names | generated | `#framer/local/canvasComponent/zvIaNCbKi/zvIaNCbKi.js` | Name 1, Name 2 |

## Recommended implementation (plain web stack)

- **Stack**: Next.js/React + `motion` (Framer Motion — same spring model, so the values above port 1:1) + `lenis` (duration 1.0 = Framer SmoothScroll intensity 10). Plain-HTML alternative: CSS sticky + GSAP ScrollTrigger + Lenis.
- **Page shell**: one column; each `Section N` is a full-bleed block whose background is the section's PNG/JPG fill (`object-fit: cover`, Framer `fit: fill`) with `position: relative`; decorative layers are absolutely positioned children; z-order follows the layer order in `layer-tree.md` (later sibling = on top) plus explicit `z-index` from the authored CSS.
- **Breakpoints**: Phone ≤809.98px, Tablet 810–1199.98px, Desktop ≥1200px. Phone-only/desktop-only layers are listed with `hidden on …` — render both and toggle with media queries (Framer does the same with `hidden-<hash>` classes).
- **Sticky layers**: use `position: sticky; top: <value>` exactly as authored (the 1px-tall sticky frames are pin anchors whose absolutely-positioned children float over the content — e.g. Music, Buy pill, Watermarks).
- **On-load appear**: render the `initial` state in SSR (inline transform) and animate to rest after hydration — Motion `initial`/`animate` with `transition={{type:'spring', duration, bounce}}`.
- **Parallax**: `const { scrollY } = useScroll(); const y = useTransform(scrollY, v => v * (1 - speed/100))` applied relative to the layer's start position (`adjustPosition:false` → no initial offset).
- **Scroll transforms**: `useScroll({ target: ref, offset: ['start end', 'end start'] })` → `useTransform(progress, [0,1], [start, end])` using the targets in `animations.json`.
- **In-view reveals**: Motion `whileInView` with `viewport={{ once: false, amount: threshold }}`; exit state = `__framer__exit`.
- **Reusable components** to build once and share across the template family: EventCard (variant per breakpoint, props name/date/time/venue/mapUrl/cover), FamilyNames (blessing line / grandparents / parents / relation), CoupleNames (hero caps) + BrideGroom (script names), Mantra, CTA block (title + 'Click…' subtitle + RingButton link with looping ring rotation), ThingToKnow tile (icon/title/text), MessageBlock, Slideshow frame (Mirror), Countdown, MusicToggle (sticky round button + looping <audio>), Watermark + BuyPill (demo only).
- **Assets**: use the originals in `assets/images` (Framer served `?scale-down-to=` variants; generate responsive sizes yourself — many sources are 5–10k px tall PNGs, convert to AVIF/WebP).

## Demo-only things to drop

- [ ] **Watermark** layers (repeating “Missingpiece®” sticky overlays, in-view opacity fade) — 11 watermark frames
- [ ] **Buy button stack / Floating button** (fixed “Buy Now | INR 3999” pill → https://rzp.io/rzp/city)
- [ ] `Trans` transparent PNG overlays inside watermark frames (phone only)
- [ ] `withoutFramerUI` / `withoutFramerBadge` code overrides (Framer badge/editor-bar hiding)
- [ ] Placeholder links (`https://wa.me/91XXXXXXXXXX`, `missingpiecedesign.com`, empty map links) → replace with real data
- [ ] Analytics (GA4 G-VCMPQ02N6E, Contentsquare, Pixelflow, events.framer.com)
