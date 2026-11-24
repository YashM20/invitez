# Beach — rebuild spec

Demo https://www.missingpieceinvites.com/demos/beach · price INR 3999 · checkout https://rzp.io/rzp/beach

Companion files: `layer-tree.md/json` (every layer with geometry + authored CSS), `animations.json` (every motion value), `template-data.json` (editable content), `../assets-manifest.json`, original Framer sources in `../../../framer-source/src/` (page component: `../../framer-source/src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/KIeUFKAL6yh9ASi53v5G/X01Aijf2SvsAWz4D5cel/Ui__iBMEi.js`).

## Overview

Goa beach wedding (Taj Exotica) told at sunset: a pink-orange sky over the sea filled with **floating sky-lanterns**, a lantern-lit aisle with the bride's train, a violet hand-painted wave texture behind the invite and events (portraits inside woven-rattan oval frames with gold palm leaves), a golden sunburst "See the route", a teal 3D "window display" with clay bride & groom figurines, a message wall + 3-up photo carousel, a giant shell WhatsApp medallion, a full-moon Instagram CTA, and a night-sea footer with a diamond ring and the couple. Mobile 14,920px / desktop 11,768px. Full teardown: `../analysis.md`.

## How the page is built (layering model)

It is a **hybrid of City and Ayodhya**: City's lantern system on top of Ayodhya's lower-page structure.

- Overlay anchors: `Music` (sticky top 10px, hot-pink Audio toggle `rgba(255,50,153,0.9)`), 6 `Watermark`s, `Buy button stack` (the Floating button also receives the stale 45-country price table prop seen in Mountain).
- **Section 1** (`Structure` image fill `025XnvK41fOjF7kG0dgCunVNTcc.png`): 64 `Lantern` layers — every one has an on-load rise (`y 100–900, rotate ±10–30° → small tilt`, spring 5.2s bounce 0.2) **and** a parallax speed between 30 and 70% — exactly City's recipe with re-coloured lantern art; `Names` component (ABHISHEK / WEDS / KANIKA, parallax 70%, internal rise rotate 12–15°, y 400). Then Mantra, Ganesha, `Family names 2`, INVITE, `Couple's names 2`, `Parent's names`, 6 `Event Card`s (rattan oval frame; card internals use `translateY(-50%)` / `translate(-50%,-50%)` centring), and the `See the route` CTA (Google Maps link component).
- **Section 2**: `Window display` (teal 3D box PNG) with "MEET THE / Bride & Groom", `The wall` + 52%-style `Pattern image` overlay, "A message from the couple" + `Message`, 3-up **Slideshow** (draggable, interval 3s, gap 10, padding 47 — same settings as Ayodhya), `WhatsApp link` shell medallion (component pieces centred with `translateX(-50%)`).
- **Section 3**: Things to know (4 tiles: Hashtag #BadriKiDulhania, Weather, Staff, Parking) and the `Moon` component (Instagram CTA on a full-moon disc).
- **Section 4**: second `Window display` (night sea + ring), `Couple's names 3` (Abhishek & Kanika), "The countdown begins", white Countdown, `Family message`, copyright.

## Gotchas

- 64 parallax + 64 appear layers on one page: in a rebuild drive them from a single `useScroll` value with per-layer multipliers (one rAF), not 64 scroll listeners; consider a single pre-composited lantern sprite sheet.
- Demo map/Instagram links are placeholders (`missingpiecedesign.com`).


## Breakpoints

| name | media | Framer class |
|---|---|---|
| Tablet | `(min-width: 810px) and (max-width: 1199.98px)` | `.framer-v-17wdq5j` |
| Desktop | `(min-width: 1200px)` | `.framer-v-fk1mso` |
| Phone | `(max-width: 809.98px)` | `.framer-v-1b6hho4` |

Framer authors the page at Desktop width (1200 base frame, max-width containers) and overrides per breakpoint; mobile (Phone ≤809.98px) is the primary experience for guests (WhatsApp links).

## Typography tokens (measured on text layers, page + component internals)

**mobile**

| family | size | weight | line-height | letter-spacing | colour | transform | uses | example |
|---|---|---|---|---|---|---|---|---|
| Cormorant Upright | 20px | 400 | 20px | -1px | #e6d2ff | none | 4 | You to join us in the wedding celebratio |
| Cormorant Upright | 53px | 400 | 53.053px | normal | #ffffff | none | 2 | A message from the couple |
| Cormorant Upright | 14px | 400 | 16.8px | normal | #ffffff | none | 2 | © Missing Piece 2025 |
| Cormorant Upright | 20px | 400 | 20px | -0.6px | #e6d2ff | none | 2 | With the heavenly blessings of |
| Cormorant Upright | 20px | 400 | 30px | -0.6px | #e6d2ff | none | 2 | —— |
| Cormorant | 14px | 400 | 14px | normal | #e6d3ff | none | 2 | Taj Exotica Resort, Goa |
| Cormorant Infant | 80px | 400 | 96px | normal | #e6d2ff | none | 1 | INVITE |
| Cormorant Upright | 20px | 400 | 8.02px | normal | #eeff08 | none | 1 | MEET THE |
| Cormorant Upright | 80px | 400 | 24.08px | normal | #eb3db9 | none | 1 | Bride |
| Cormorant Upright | 150px | 400 | 45.15px | normal | #ffc581 | none | 1 | & |
| Cormorant Upright | 80px | 400 | 24.08px | normal | #ff1100 | none | 1 | Groom |
| Cormorant Infant | 60px | 400 | 66px | normal | #e6d2ff | none | 1 | Things to know |
| Cormorant Infant | 20px | 400 | 22px | normal | #e6d2ff | none | 1 | To help you feel at ease and enjoy every |
| Cormorant Upright | 60px | 400 | 18.06px | normal | #adbaff | none | 1 | Abhishek |
| Cormorant Upright | 100px | 400 | 30.1px | normal | #00eaff | none | 1 | & |
| Cormorant Upright | 60px | 400 | 18.06px | normal | #3fa9ff | none | 1 | Kanika |
| Cormorant Upright | 59px | 400 | 70.8px | normal | #e6d3ff | none | 1 | Hashtag |
| Cormorant | 15px | 400 | 18px | normal | #e6d3ff | none | 1 | While posting photos on social media ple |

**desktop**

| family | size | weight | line-height | letter-spacing | colour | transform | uses | example |
|---|---|---|---|---|---|---|---|---|
| Cormorant Upright | 30px | 400 | 30px | -1.5px | #e6d2ff | none | 4 | You to join us in the wedding celebratio |
| Cormorant | 14px | 400 | 14px | normal | #e6d3ff | none | 3 | Friday, March 9th 2026 |
| Cormorant Upright | 40px | 400 | 40.04px | normal | #ffffff | none | 2 | A message from the couple |
| Cormorant Upright | 14px | 400 | 16.8px | normal | #ffffff | none | 2 | © Missing Piece 2025 |
| Cormorant Upright | 30px | 400 | 30px | -0.9px | #e6d2ff | none | 2 | With the heavenly blessings of |
| Cormorant Upright | 30px | 400 | 45px | -0.9px | #e6d2ff | none | 2 | —— |
| Cormorant Infant | 100px | 400 | 70px | normal | #e6d2ff | none | 1 | INVITE |
| Cormorant Upright | 30px | 400 | 12.03px | normal | #eeff08 | none | 1 | MEET THE |
| Cormorant Upright | 100px | 400 | 30.1px | normal | #eb3db9 | none | 1 | Bride |
| Cormorant Upright | 150px | 400 | 45.15px | normal | #ffc581 | none | 1 | & |
| Cormorant Upright | 100px | 400 | 30.1px | normal | #ff1100 | none | 1 | Groom |
| Cormorant Infant | 100px | 400 | 110px | normal | #e6d2ff | none | 1 | Things to know |
| Cormorant Infant | 30px | 400 | 33px | normal | #e6d2ff | none | 1 | To help you feel at ease and enjoy every |
| Cormorant Upright | 100px | 400 | 30.1px | normal | #adbaff | none | 1 | Abhishek |
| Cormorant Upright | 150px | 400 | 45.15px | normal | #00eaff | none | 1 | & |
| Cormorant Upright | 100px | 400 | 30.1px | normal | #3fa9ff | none | 1 | Kanika |
| Cormorant Upright | 32px | 400 | 38.4px | normal | #e6d3ff | none | 1 | Hashtag |
| Cormorant | 14px | 400 | 16.8px | normal | #e6d3ff | none | 1 | While posting photos on social media ple |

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
| text | `#ffffff` | 70 |
| text | `#e6d3ff` | 60 |
| text | `#e6d2ff` | 48 |
| text | `#4e3474` | 24 |
| text | `#000000` | 14 |
| text | `#eeff08` | 12 |
| text | `#adbaff` | 12 |
| text | `#eb3db9` | 4 |
| bg | `#ffffff` | 2 |
| text | `#ffc581` | 2 |
| text | `#ff1100` | 2 |
| text | `#00eaff` | 2 |
| text | `#3fa9ff` | 2 |
| bg | `#ffffff@0.73` | 2 |
| bg | `#000000` | 2 |
| css-bg | `#ffffff` | 1 |

Illustration palette (screenshot quantisation): `#432b6a` 18%, `#3e2766` 16%, `#ae684c` 14%, `#deba78` 13%, `#4fb3b3` 12%, `#2d285c` 10%, `#314e73` 8%, `#6d3060` 5%

## Section-by-section

### 1. Music

- layer `.framer-1eymemb` · mobile box 195,620 1×1 · desktop box 720,10 1×1
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:row; gap:0px; height:1px; justify-content:center; overflow:visible; padding:0px; position:sticky; top:10px; width:min-content; z-index:10 | Phone: top:620px
- components:
  - Audio “Add your music file”: Player=rgba(255, 50, 153, 0.9); borderRadius=8; bottomLeftRadius=8; bottomRightRadius=8; gap=15; isMixedBorderRadius=False; Loop=True; padding=14; paddingBottom=14; paddingLeft=14; paddingPerSide=False; paddingRight=14; paddingTop=14; On Leave=True; Playing=True; Progress=rgb(255, 255, 255); Play/Pa
- sticky: Music sticky top 10px z 10 (Desktop)
- motion (1 layers):
  - ×1 loop: to {scale:1.1} [type=spring duration=1 bounce=0.15 delay=0] repeatType=mirror repeatDelay=0 pauseOffscreen=False

### 2. Watermark ×6 (first shown)  _(demo-only)_

- layer `.framer-1ay0xmc` · mobile box 0,10 390×1 · desktop box 0,130 1440×1
- authored css: Desktop: align-items:center; bottom:0px; display:flex; flex:none; flex-direction:row; gap:0px; height:1px; justify-content:center; overflow:visible; padding:0px; position:sticky; top:130px; width:100%; z-index:10 | Tablet: top:50px | Phone: gap:10px; top:10px
- components:
  - Watermark “Watermark”
- sticky: Watermark sticky top 130px z 10 (Desktop)

### 3. Buy button stack  _(demo-only)_

- layer `.framer-1ou577s` · mobile box 0,620 390×1 · desktop box 0,6 1440×1
- authored css: Desktop: align-items:center; bottom:10px; display:flex; flex:none; flex-direction:row; gap:10px; height:1px; justify-content:center; overflow:visible; padding:0px; position:sticky; top:0px; width:100%; z-index:10 | Tablet: top:650px | Phone: top:620px
- components:
  - Floating button “Floating button” [Variant 1]: JuLpviV81=IN, 3999, INR / US, 44, USD / CA, 58, CAD / GB, 31, GBP / AU, 59, AUD / NZ, 71, NZD / SG, …; Link=https://rzp.io/rzp/beach
- sticky: Buy button stack sticky top 0px z 10 (Desktop)
- motion (2 layers):
  - ×1 in-view: enter {opacity:0} -> visible [type=spring duration=3 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
  - ×1 in-view: enter {opacity:0} -> visible [type=spring duration=1 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0

### 4. Section 1 

- layer `.framer-1o77mkd` · mobile box 0,7 390×7576 · desktop box 0,7 1440×5665
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:0px; height:min-content; justify-content:flex-start; overflow:var(--overflow-clip-fallback, clip); padding:0px; position:relative; width:100%
- text: “INVITE” · “You to join us in the wedding celebrations of”
- components:
  - Names “Couple's names” [Desktop]: Name 1=Abhishek; Name 2=Kanika
  - Mantra 2 “Mantra”: Mantra=ॐ श्री गणेशाय नम
  - Family names 2 “Family names 2” [Desktop + tablet]: Blessing of=With the heavenly blessings of ; Grandparents=Smt. Lata Devi & Sm. Kamal Kapoor; Parents=Mrs. Reena & Mr. Rajiv Kapoor
  - Couple's names 2 “Couple's names 2” [Desktop + tablet]: Name 2=Kanika; Name 1=Abhishek
  - Parent's names “Family names 2” [Desktop + tablet]: Relation=Daughter of; Parents=Mrs. Shalini & Mr. Aakash Mittal,
  - Event Card “Event Card” [Event Card - Desktop]: Event=Mehendi; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Taj Exotica Resort, Goa
  - Event Card “Event Card” [Event Card - Desktop]: Event=Haldi; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Taj Exotica Resort, Goa; Image=assets/images/OAlIzV1uu4EeCKNBuX4cLuLn8Y.png
  - Event Card “Event Card” [Event Card - Desktop]: Event=Cocktail; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=JW Mariott, Mussoorie; Image=assets/images/jxOPDatjtvJcg2C0syqwr1WsHs.png
  - Event Card “Event Card” [Event Card - Desktop]: Event=Pre-wedding; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Taj Exotica Resort, Goa; Image=assets/images/5Y33OmbtexJusMZ1fuDscjVQE.png
  - Event Card “Event Card” [Event Card - Desktop]: Event=Shaadi; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Taj Exotica Resort, Goa; Image=assets/images/CQsVmcAHAC441rJAPrhg4DpJavM.png
  - Event Card “Event Card” [Event Card - Desktop]: Event=Reception; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Taj Exotica Resort, Goa; Image=assets/images/MxqBet0Uv03GGWcbtvsTlDhkVA.png
  - See the route “Google Maps link” [Desktop]: Location=missingpiecedesign.com
- assets (2):
  - `assets/images/025XnvK41fOjF7kG0dgCunVNTcc.png` — Structure
  - `assets/images/Vds0dp5DxZQ4Ua7F5vNHd4ZcoRc.png` — Ganesha ji
- motion (128 layers):
  - ×21 parallax: speed=40% offset=0 adjustPosition=False
  - ×15 parallax: speed=70% offset=0 adjustPosition=False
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

- layer `.framer-mcncn0` · mobile box 0,7583 390×2742 · desktop box 0,5672 1440×2912
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:0px; height:min-content; justify-content:flex-start; overflow:var(--overflow-clip-fallback, clip); padding:0px; position:relative; width:100% | Tablet: align-items:flex-start; height:2907px | Phone: height:2742px; z-index:0
- text: “ MEET THE” · “Bride” · “&” · “Groom” · “A message from the couple”
- components:
  - Message “Message” [Desktop + tablet]: Message=We are both so delighted that you are able to join us in celebrating what we hope will be …
  - Slideshow “Slideshow”: Align=center; Auto Play=True; Radius=0; Direction=left; Draggable=True; Gap=10; Interval=3; Items=3; Padding=47; paddingBottom=47; paddingLeft=47; paddingPerSide=False; paddingRight=47; paddingTop=47; Current=0
  - WhatsApp link “WhatsApp link”: WhatsApp=https://wa.me/91XXXXXXXXXX
- assets (3):
  - `assets/images/zdJmJrsp5OBNRteqcnlfZQErSoM.png` — Window display
  - `assets/images/vmiHxRiVTiLBELBYKuhh4QTUn4.png` — The wall
  - `assets/images/trrcGmnZNE98GqZNMGRxrszIfs.png` — Pattern image

### 6. Section 3

- layer `.framer-1geqs7m` · mobile box 0,10325 390×2626 · desktop box 0,8584 1440×1502
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:10px; height:min-content; justify-content:flex-start; overflow:var(--overflow-clip-fallback, clip); padding:200px 0px 0px 0px; position:relative; width:100% | Tablet: padding:160px 0px 0px 0px | Phone: padding:150px 0px 0px 0px
- text: “Things to know” · “To help you feel at ease and enjoy every moment of the celebrations, we’ve gathered a few thoughtful details we’d love for you to know before the big day.”
- components:
  - Thing to know - Info “Thing to know - Info” [Desktop]: Info=While posting photos on social media please use the hashtag - #BadriKiDulhania; Title=Hashtag; Icon=assets/images/v9jhccrgysVwRTdG4f3mxuVOOz0.png
  - Thing to know - Info “Thing to know - Info” [Desktop]: Info=It will be mostly cloudy with temperature reaching up to 22 degrees at the venue; Title=Weather; Icon=assets/images/9dYO8hkwMMVI342dnInQ8krMc.png
  - Thing to know - Info “Thing to know - Info” [Desktop]: Info=We recommend the nearby lodge called VEGA near the venue for the staff members; Title=Staff; Icon=assets/images/wZIvJqhyfz1r9yBcRoELP1gcVOY.png
  - Thing to know - Info “Thing to know - Info” [Desktop]: Info=Valet parking for all our guests will be available at the venue; Title=Parking; Icon=assets/images/JMNW65TcFnbnqk7tvvcKTE1FFY.png
  - Moon “Moon” [Desktop]: Instagram=https://missingpiecedesign.com
- assets (1):
  - `assets/images/oF4EOl0T8L2z0USZyrooFg4yvUo.png` — Section 3

### 7. Section 4

- layer `.framer-oj7igs` · mobile box 0,12951 390×1969 · desktop box 0,10086 1440×1682
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:0px; height:min-content; justify-content:flex-start; overflow:visible; padding:0px; position:relative; width:100%
- text: “The countdown begins” · “© Missing Piece 2025”
- components:
  - Couple's name “Couple's names 3” [Desktop]: and=&; Name 2=Kanika; Name 1=Abhishek
  - Countdown “Countdown”: color=rgb(255, 255, 255); Date=2026-03-10T00:00:00.000Z; Label=rgb(255, 255, 255); UTC=0
  - Family message “Family message”: Message=Our families are excited that you are able to join us in celebrating what we hope will be …
- assets (2):
  - `assets/images/2y7rmnnLSdctDsA2mtHKFgfu8.png` — Window display
  - `assets/images/RttAsgUe3QcIagbPWF96SYxFYE.png` — Footer

## Animation spec (exact Framer values)

Framer springs are `{type:'spring', duration, bounce}` — in Motion use the same keys (`transition={{ type: 'spring', duration: 5.2, bounce: 0.2 }}`); in GSAP approximate with `ease: 'elastic.out(1, 0.9)'`/`power3.out` over the same duration.

- **On-load appear**: 64 layers. Distinct configs:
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
  - ×1 appear(on load, optimized): {rotate:15, y:700} -> {rotate:7} [type=spring duration=5.2 bounce=0.2 delay=0]
  - ×1 appear(on load, optimized): {rotate:-20, y:400} -> {rotate:-12} [type=spring duration=5.2 bounce=0.2 delay=0]
  - ×1 appear(on load, optimized): {rotate:-20, y:400} -> {rotate:-8} [type=spring duration=5.2 bounce=0.2 delay=0]
  - ×1 appear(on load, optimized): {rotate:-20, y:400} -> {rotate:15} [type=spring duration=5.2 bounce=0.2 delay=0]
- **In-view reveals**: 2 layers. Distinct:
  - ×1 enter {opacity:0} [type=spring duration=3 bounce=0.2 delay=0] exit {opacity:0} once=False threshold=0
  - ×1 enter {opacity:0} [type=spring duration=1 bounce=0.2 delay=0] exit {opacity:0} once=False threshold=0
- **Parallax**: 64 layers; speeds 30, 40, 44, 45, 47, 48, 50, 55, 57, 58, 60, 65, 70 (observed dTy/dScroll ≈ 1 − speed/100).
- **Loops**: Add your music file: to {scale:1.1} [type=spring duration=1 bounce=0.15 delay=0] mirror
- **Sticky layers**: Music (Desktop: top 10px, z 10); Watermark (Desktop: top 130px, z 10); Watermark (Desktop: top 130px, z 10); Watermark (Desktop: top 10px, z 10); Watermark (Desktop: top 50px, z 10); Watermark (Desktop: top 50px, z 10); Watermark (Desktop: top 150px, z 10); Buy button stack (Desktop: top 0px, z 10)
- **Inside components**:
  - WhatsApp link: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'} (×3)
  - Watermark: in-view: enter {opacity:0} -> visible [type=spring duration=1 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0 (×1)
  - Event Card: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateY(-50%) ${t}`'} (×1) | transformTemplate: {'$ref': 'transformTemplate2', '$expr': '(_,t)=>`translate(-50%, -50%) ${t}`'} (×1)
  - Names: parallax: speed=70% offset=0 adjustPosition=False (×1) | appear(on load, optimized): {rotate:12, y:400} -> {identity} [type=spring duration=5.2 bounce=0.2 delay=0] (×1) | appear(on load, optimized): {rotate:15, y:400} -> {identity} [type=spring duration=5.2 bounce=0.2 delay=0] (×1) | appear(on load, optimized): {rotate:-10, y:400} -> {identity} [type=spring duration=5.2 bounce=0.2 delay=0] (×1)

## Code components (original source saved)

- **withoutFramerUI** (`../../framer-source/src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/GvlqAT9F1KRgwMIu11TJ/yYdnYY4ppA2AeGEealed/Combined.js`): `withoutFramerUI` code override (HOC): injects a <style> hiding `#__framer-badge-container` and the Framer editor bar. Not needed in a rebuild.
- **Audio** (`../../framer-source/src/SlideShow/framerusercontent.com/modules/NRKVbMFYrBaqL0rx532t/o1XmI0MqgEIlgDIKXNDR/Audio.js`): Framer's stock Audio player (default-utils). Renders a <div> (background colour, padding, radius) containing `<audio class='framer-audio' preload='metadata' loop>` and a 16px play/pause SVG icon (no track/time in these templates: showTrack=false, showTime=false). Starts paused (`playing:false`; autoplay is blocked anyway); clicking the icon toggles `audio.play()`/`pause()`; `pauseOnExit:true` pauses it when the player scrolls out of view (the player sits in a sticky 'Music' frame so it stays in view); `onPlayGlobalPauseOption` 'continue'. Rebuild: a fixed round button toggling a looping <audio>.
- **withoutFramerBadge** (`../../framer-source/src/Badge/framerusercontent.com/modules/VYwjUw0JbT5Xc6oJafh8/AoLWWVDKeyme3FruyPQ5/Badge.js`): `withoutFramerBadge` code override: injects CSS hiding the 'Made in Framer' badge. Not needed in a rebuild.
- **Countdown** (`../../framer-source/src/SlideShow/framerusercontent.com/modules/YA3iK3Afo27kYzYjpTSi/LbfyNKjmoEsUNmmvdFOc/Countdown.js`): Benjamin den Boer's Countdown. `difference = new Date(date).setUTCHours(pickTime) - now`; re-renders every second (setTimeout aligned to the next whole second); renders `<p>` with days/hours/minutes(/seconds) and either ':' separators (labelType=true) or custom labels D/H/M/S (labelType=false) coloured with labelColor; tabular-nums; when the date has passed it renders the literal string `00:00:00:00`. Hidden (visibility) until first client render.
- **Smooth Scroll** (`../../framer-source/src/SmoothScroll_Prod/framerusercontent.com/modules/Yppqt3Cs3Y8TZqvASnXl/PGrowqBrgWCViHduGfsA/SmoothScroll_Prod.js`): Framer-University 'Smooth Scroll' code component. Instantiates Lenis 1.1.9 (`new Lenis({duration: intensity/10})`, so intensity 10 -> duration 1.0s), drives it with a requestAnimationFrame loop, scrolls to top on mount, stops Lenis when any element has `data-frameruni-stop-scroll` or <html> has overflow:hidden (MutationObserver), adds `data-lenis-prevent` to every element with overflow:auto, and hijacks same-page #anchor links to `lenis.scrollTo(hash, {offset: -scrollMarginTop})`. Injects CSS: `html.lenis{height:auto}`, `.lenis.lenis-smooth{scroll-behavior:auto!important}`, `.lenis.lenis-stopped{overflow:hidden}`. Rebuild: `new Lenis({ duration: 1 })` + rAF loop (or lenis/react).
- **Slideshow** (`../../framer-source/src/SlideShow/framerusercontent.com/modules/zvkTOpMSuRzRhLzZZIwG/vzgdvq3ezmf3RWurtT17/SlideShow.js`): Framer's stock Slideshow (v2) code component: infinite looping carousel of slot children with autoplay every `intervalControl` seconds, spring transition (`transitionControl`), optional drag, arrows (arrowOptions), progress dots (progressOptions), fade/clipping (fadeOptions), 3D effects (effectsOptions: scale/rotate/opacity/perspective for non-active slides), pauses when off-screen unless playOffscreen. Rebuild: Embla/Swiper/Keen with loop+autoplay, or a small custom Motion carousel.
  - instance Smooth Scroll “Smooth Scroll”: {"Intensity (intensity)": 20}
  - instance Audio “Add your music file”: {"Player (background)": "rgba(255, 50, 153, 0.9)", "borderRadius": 8, "bottomLeftRadius": 8, "bottomRightRadius": 8, "Font (font)": {}, "gap": 15, "isMixedBorderRadius": false, "Loop (loop)": true, "padding": 14, "paddingBottom": 14, "paddingLeft": 14, "paddingPerSide": false, "paddingRight": 14, "paddingTop": 14, "On Leave (pauseOnExit)": true, "Playing (playing)": true, "Progress (progress)": 0, "Progress (progressColor)": "rgb(255, 255, 255)", "Play/Pause (showPlayPause)": true, "Time (showTime)": false, "Track (showTrack)": false, "srcFile": "https://framerusercontent.com/assets/q8x7MYVF61gOLfkcxdG7dlXjxw.mp3", "Source (srcType)": "Upload", "srcUrl": "https://assets.mixkit.co/music/previ
  - instance Slideshow “Slideshow”: {"Align (alignment)": "center", "Arrows (arrowOptions)": {"arrowFill": "rgba(0, 0, 0, 0.2)", "arrowGap": 10, "arrowPadding": 20, "arrowPaddingBottom": 0, "arrowPaddingLeft": 0, "arrowPaddingRight": 0, "arrowPaddingTop": 0, "arrowPosition": "auto", "arrowRadius": 40, "arrowShouldFadeIn": false, "arrowShouldSpace": true, "arrowSize": 40, "showMouseControls": true}, "Auto Play (autoPlayControl)": true, "Radius (borderRadius)": 0, "Direction (direction)": "left", "Draggable (dragControl)": true, "Effects (effectsOptions)": {"effectsHover": true, "effectsOpacity": 1, "effectsPerspective": 1200, "effectsRotate": 0, "effectsScale": 1, "playOffscreen": false}, "Clipping (fadeOptions)": {"fadeAlpha":
  - instance Countdown “Countdown”: {"color": "rgb(255, 255, 255)", "Date (date)": "2026-03-10T00:00:00.000Z", "Style (displayProps)": {"dayLabel": "D", "digitCount": false, "hourLabel": "H", "labelSpace": true, "labelType": false, "minuteLabel": "M", "numberSpace": false, "secondLabel": "S", "showHours": true, "showMinutes": true, "showSeconds": false, "tabularFont": true}, "font": {"fontFamily": "\"Cormorant Upright\", \"Cormorant Upright Placeholder\", serif", "fontSize": "34px", "fontStyle": "normal", "fontWeight": 500, "letterSpacing": "0em", "lineHeight": "1em"}, "Label (labelColor)": "rgb(255, 255, 255)", "UTC (pickTime)": 0}

## Reusable components (Framer module → role)

| component | kind | module (shared across templates if same id) | editable props |
|---|---|---|---|
| Parent's names | generated | `0YusnLNK8yW1kU0meLQx/4jYUOp9fYWREoXNXs4d6/JP1lk4ZGx.js` | Relation, Parents |
| Couple's name | generated | `45dz4q5Nd1mJquaYHhDO/0dJytacUr8nl0DkWVgqh/fTpkHQ_TJ.js` | Name 1, and, Name 2 |
| Thing to know - Info | generated | `9HDYA9mO3oTKd6u4RRti/S6daifW1rDlgrRwc7sbM/ZRbsVaPgC.js` | Icon, Title, Info |
| Mantra 2 | generated | `Ckw05akzs7HTK2cqTGlm/u0OkcghRZb4rneDKpnhO/qW0bAXyVu.js` | Mantra |
| withoutFramerUI | code | `GvlqAT9F1KRgwMIu11TJ/yYdnYY4ppA2AeGEealed/Combined.js` |  |
| See the route | generated | `Hg6Iciswk73vdOBF9exf/78C2wmyXfgmC2FVyw4OI/jQWVylDLi.js` | Location |
| WhatsApp link | generated | `JzhED4gEQquMibgDiuNt/ZftdCQnxw5YBKCIobrS6/dnS84hjFr.js` | WhatsApp |
| Family message | generated | `mr6diRxTWuerOOXTKNpJ/L1pHQ6to1TYJcIZ1w222/DvdUC6gqM.js` | Message |
| Audio | code | `NRKVbMFYrBaqL0rx532t/o1XmI0MqgEIlgDIKXNDR/Audio.js` | Source,  ,  , Playing, Loop, Progress, volume, Progress, Track, Player, Font, gap, Play/Pause, Track, Time, On Leave, On Play, onPlay, onPause, onEnd, onTimeUpdate |
| Couple's names 2 | generated | `sXlmhalLAaQ7xSQSwnM0/6XY6rtQ47wFkg9VgeayJ/TY5o_js_2.js` | Name 1, Name 2 |
| Message | generated | `uW5Un89YTutKb6sGfGjA/1WoDXFG06n37K31QVWae/TfVJaka8I.js` | Message |
| withoutFramerBadge | code | `VYwjUw0JbT5Xc6oJafh8/AoLWWVDKeyme3FruyPQ5/Badge.js` |  |
| Countdown | code | `YA3iK3Afo27kYzYjpTSi/LbfyNKjmoEsUNmmvdFOc/Countdown.js` | Date, UTC, Style, font, color, Label, onComplete |
| Smooth Scroll | code | `Yppqt3Cs3Y8TZqvASnXl/PGrowqBrgWCViHduGfsA/SmoothScroll_Prod.js` | Intensity |
| Moon | generated | `zObKrVtiVHvtIqEXGYDh/jhPWQ3VXDAQIzAT9yVwY/r2lOaxLNK.js` | Instagram |
| Slideshow | code | `zvkTOpMSuRzRhLzZZIwG/vzgdvq3ezmf3RWurtT17/SlideShow.js` | Content, Direction, Auto Play, Interval, Draggable, Current, Effects, Align, Items, Gap, Padding, Radius, Transition, Clipping, Arrows, Dots |
| Watermark | generated | `#framer/local/canvasComponent/KHQgVYK_f/KHQgVYK_f.js` |  |
| Floating button | generated | `#framer/local/canvasComponent/LpQMHSxlP/LpQMHSxlP.js` | Link |
| Family names 2 | generated | `#framer/local/canvasComponent/sFD5X5Hsy/sFD5X5Hsy.js` | Blessing of, Grandparents, Parents |
| Event Card | generated | `#framer/local/canvasComponent/vdZO2iG_9/vdZO2iG_9.js` | Event, Date, Image, Venue, Time |
| sharedStyle | generated | `ObwW49yG8fy1HMWNyiJA/8zsDcbfvnCnN9MfrZZSl/O_RrSeicO.js` |  |
| Names | generated | `#framer/local/canvasComponent/WWcA4xoYs/WWcA4xoYs.js` | Name 1, Name 2 |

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

- [ ] **Watermark** layers (repeating “Missingpiece®” sticky overlays, in-view opacity fade) — 0 watermark frames
- [ ] **Buy button stack / Floating button** (fixed “Buy Now | INR 3999” pill → https://rzp.io/rzp/beach)
- [ ] `Trans` transparent PNG overlays inside watermark frames (phone only)
- [ ] `withoutFramerUI` / `withoutFramerBadge` code overrides (Framer badge/editor-bar hiding)
- [ ] Placeholder links (`https://wa.me/91XXXXXXXXXX`, `missingpiecedesign.com`, empty map links) → replace with real data
- [ ] Analytics (GA4 G-VCMPQ02N6E, Contentsquare, Pixelflow, events.framer.com)
