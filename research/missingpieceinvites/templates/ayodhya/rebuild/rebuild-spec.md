# Ayodhya — rebuild spec

Demo https://www.missingpieceinvites.com/demos/ayodhya · price INR 3999 · checkout https://rzp.io/rzp/ayodhyaa, https://rzp.io/rzp/mountain

Companion files: `layer-tree.md/json` (every layer with geometry + authored CSS), `animations.json` (every motion value), `template-data.json` (editable content), `../assets-manifest.json`, original Framer sources in `../../../framer-source/src/` (page component: `../../framer-source/src/igys2CUm39kITUVt4mAiEvP2jdk8CbNQhUUMkAJn8aY/framerusercontent.com/modules/APKZN71QXS1oss0PlvF6/QUp5h6afFL7YXLvhLI6n/dazcvoWKb.js`).

## Overview

Fantasy "temple in the Himalayas" invite: violet galaxy sky with an aurora over a lit mandir, folk-art couple portraits in gold rococo frames, a handmade-paper map card sliding out of a brocade envelope, a pink 3D "window display" room, a message wall + photo carousel, and a galaxy footer. Mobile 15,822px / desktop 11,676px. Full teardown: `../analysis.md`.

## How the page is built (layering model)

- Overlay anchors first (6+3 `Watermark` sticky frames, `Buy button stack`, `Music` sticky top 10px / phone 620px with a neon-green `rgb(1,255,60)` Audio toggle), then `Section 1`–`Section 4` + `Footer`.
- **Section 1 (hero, 100vh desktop)**: two image layers — `SKY` (parallax 80%) and `Mandir` (on-load appear `scale 2, y 520 → rest`, spring 3.6s bounce 0 = slow zoom-out) — plus the `Couple's names 3` component (parallax 70%, internal appear rotate 12–15° / y 400 → 0, spring 5.2s) and an **Animated Gradient Background** WebGL shader layer ("DO NOT EDIT", Lava-style warp with custom colours `rgb(0,194,194)` / `rgb(93,255,84)` / `rgba(194,89,180,.23)`) that produces the moving aurora. Hero copy fades in `opacity 0.001 → 1` spring 3s with delay 1.4s.
- **Section 2** (purple damask image fill `sJqR6OVqniA4os9dxzynmhlLp8.png`): Mantra, Ganesha, Groom's family names, INVITE, `Join us`, Bride & Groom, Bride's family names, 6 `Event Card`s (same Event Card module as City), `Spacer` (phone scroll transform y→700), then **Paper and envelope**: a 897px sticky wrapper → `Paper CTA` (sticky top 0, scroll transform `y: 0 → 700` relative to the envelope) holding the `CTA - 1` map card, and `Envelope` = `Inner` (back) + `Upper` (front flap, z 9) PNGs. Net effect: the paper card stays pinned and then sinks *into* the envelope as you scroll.
- **Section 3**: `Window display` image (pink 3D room) with "MEET THE / Bride & Groom" (Cormorant Upright 80px, magenta `#eb3db9` / pink `#f18bbd`), then `The wall` (image + 52%-opacity `Pattern image` overlay, mix-blend multiply content) with "A message from the couple" + `Message`, a 3-up **Slideshow** (draggable, interval 3s, gap 10, padding 47), and `CTA 2 - WhatsApp` = `WhatsApp link` component (556px scalloped medallion that **rotates 580° with scroll**).
- **Section 4** (raspberry texture, 1350×3716 PNG): Things to know (4 tiles with 3D-rendered icons) + `CTA - 3` Instagram (its arrow loops opacity → 0, tween 1s, delay 2s, back-ease).
- **Footer**: second shader background + `SKY` + `Painting` (forest / horse), "The countdown begins", white Countdown, appear fade with 1.4s delay.

## Gotchas

- Buy-pill bug explained by the source: the Floating button's link is `https://rzp.io/rzp/ayodhyaa`, but a breakpoint override (`overrides:{Re7a0XsbC:{oYsZVBOnc:"https://rzp.io/rzp/mountain"}}`, i.e. the Phone variant) swaps it to the **Mountain** checkout — so phone visitors buying Ayodhya pay for Mountain.
- Event dates are default placeholder "Thursday, January 25th" for all six cards (venue JW Mariott, Mussoorie).
- The shader is the only GPU-heavy piece; on low-end phones substitute a looping video or static aurora PNG.


## Breakpoints

| name | media | Framer class |
|---|---|---|
| Tablet | `(min-width: 810px) and (max-width: 1199.98px)` | `.framer-v-1re4p6l` |
| Desktop | `(min-width: 1200px)` | `.framer-v-kzhmkl` |
| Phone | `(max-width: 809.98px)` | `.framer-v-1coqv81` |

Framer authors the page at Desktop width (1200 base frame, max-width containers) and overrides per breakpoint; mobile (Phone ≤809.98px) is the primary experience for guests (WhatsApp links).

## Typography tokens (measured on text layers, page + component internals)

**mobile**

| family | size | weight | line-height | letter-spacing | colour | transform | uses | example |
|---|---|---|---|---|---|---|---|---|
| Cormorant Upright | 20px | 400 | 20px | -1px | #f3ecba | none | 4 | Daughter of |
| Cormorant | 14px | 400 | 14px | normal | #f3ecba | none | 3 | Thursday, January 25th |
| Cormorant Upright | 53px | 400 | 53.053px | normal | #ffffff | none | 2 | A message from the couple |
| Yaldevi | 15px | 400 | 18px | normal | #ffffff | none | 2 | To help you feel at ease and enjoy every |
| Cormorant Upright | 20px | 400 | 20px | -0.6px | #f3ecba | none | 2 | With the heavenly blessings of |
| Cormorant Upright | 20px | 400 | 30px | -0.6px | #f3ecba | none | 2 | —— |
| Cormorant Infant | 80px | 400 | 96px | normal | #f3ecba | none | 1 | INVITE |
| Cormorant Upright | 20px | 400 | 8.02px | normal | #8a0045 | none | 1 | MEET THE |
| Cormorant Upright | 80px | 400 | 24.08px | normal | #eb3db9 | none | 1 | Bride |
| Cormorant Upright | 150px | 400 | 45.15px | normal | #ffffff | none | 1 | & |
| Cormorant Upright | 80px | 400 | 24.08px | normal | #f18bbd | none | 1 | Groom |
| Aboreto | 50px | 400 | 60px | normal | #ffffff | none | 1 | Things to know |
| Gotu | 15px | 400 | 22.5px | normal | #f3ecba | none | 1 | ॐ श्री गणेशाय नम |
| Cormorant Upright | 70px | 400 | 133.07px | normal | #f3ecba | none | 1 | Abhishek |
| Cormorant Upright | 70px | 400 | 77px | normal | #f3ecba | none | 1 | & |
| Cormorant | 70px | 400 | 42.07px | normal | #f3ecba | none | 1 | Kanika |
| Cormorant Infant | 45px | 400 | 67.5px | normal | #f3ecba | none | 1 | Mehendi |
| Cormorant | 14px | 700 | 28px | normal | #e6d3ff | none | 1 | See the route |

**desktop**

| family | size | weight | line-height | letter-spacing | colour | transform | uses | example |
|---|---|---|---|---|---|---|---|---|
| Cormorant Upright | 30px | 400 | 30px | -1.5px | #f3ecba | none | 4 | Daughter of |
| Cormorant | 14px | 400 | 14px | normal | #f3ecba | none | 3 | Thursday, January 25th |
| Yaldevi | 20px | 400 | 24px | normal | #ffffff | none | 2 | To help you feel at ease and enjoy every |
| Cormorant Upright | 30px | 400 | 30px | -0.9px | #f3ecba | none | 2 | With the heavenly blessings of |
| Cormorant Upright | 30px | 400 | 45px | -0.9px | #f3ecba | none | 2 | —— |
| Cormorant Infant | 100px | 400 | 70px | normal | #f3ecba | none | 1 | INVITE |
| Cormorant Upright | 30px | 400 | 12.03px | normal | #8a0045 | none | 1 | MEET THE |
| Cormorant Upright | 100px | 400 | 30.1px | normal | #eb3db9 | none | 1 | Bride |
| Cormorant Upright | 150px | 400 | 45.15px | normal | #ffffff | none | 1 | & |
| Cormorant Upright | 100px | 400 | 30.1px | normal | #f18bbd | none | 1 | Groom |
| Cormorant Upright | 40px | 400 | 40.04px | normal | #ffffff | none | 1 | A message from the couple |
| Aboreto | 70px | 400 | 84px | normal | #ffffff | none | 1 | Things to know |
| Cormorant Upright | 60px | 400 | 60.06px | normal | #ffffff | none | 1 | The countdown begins |
| Gotu | 15px | 400 | 22.5px | normal | #f3ecba | none | 1 | ॐ श्री गणेशाय नम |
| Cormorant Upright | 150px | 400 | 285.15px | normal | #f3ecba | none | 1 | Abhishek |
| Cormorant Upright | 156px | 400 | 171.6px | normal | #f3ecba | none | 1 | & |
| Cormorant | 150px | 400 | 90.15px | normal | #f3ecba | none | 1 | Kanika |
| Cormorant Infant | 45px | 400 | 67.5px | normal | #f3ecba | none | 1 | Mehendi |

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
| text | `#f3ecba` | 102 |
| text | `#ffffff` | 88 |
| text | `#000000` | 14 |
| text | `#754875` | 14 |
| text | `#8a0045` | 12 |
| text | `#eb3db9` | 4 |
| text | `#e6d3ff` | 4 |
| text | `#f18bbd` | 2 |
| bg | `#ffffff@0.73` | 2 |
| bg | `#000000` | 2 |
| bg | `#9576a5` | 1 |
| bg | `#9e7eaf` | 1 |
| css-bg | `#9e7eaf` | 1 |
| css-bg | `#9576a5` | 1 |

Illustration palette (screenshot quantisation): `#bb4566` 18%, `#70335d` 13%, `#4b3154` 13%, `#eec1b6` 13%, `#9e9b8a` 13%, `#7b6764` 11%, `#3e2450` 9%, `#ca6681` 7%

## Section-by-section

### 1. Watermark ×6 (first shown)  _(demo-only)_

- layer `.framer-1p73rcv` · mobile box 0,843 390×1 · desktop box 0,130 1440×1
- authored css: Desktop: align-items:center; bottom:0px; display:flex; flex:none; flex-direction:row; gap:0px; height:1px; justify-content:center; overflow:visible; padding:0px; position:sticky; top:130px; width:100%; z-index:10 | Tablet: top:50px | Phone: gap:10px; top:10px
- components:
  - Watermark “Watermark”
- sticky: Watermark sticky top 130px z 10 (Desktop)

### 2. Buy button stack  _(demo-only)_

- layer `.framer-hphrkk` · mobile box 0,833 390×1 · desktop box 0,5 1440×1
- authored css: Desktop: align-items:center; bottom:10px; display:flex; flex:none; flex-direction:row; gap:10px; height:1px; justify-content:center; overflow:visible; padding:0px; position:sticky; top:0px; width:100%; z-index:10 | Tablet: top:650px | Phone: top:620px
- components:
  - Floating button “Floating button” [Variant 1]: Link=https://rzp.io/rzp/ayodhyaa
- sticky: Buy button stack sticky top 0px z 10 (Desktop)
- motion (2 layers):
  - ×1 in-view: enter {opacity:0} -> visible [type=spring duration=3 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
  - ×1 in-view: enter {opacity:0} -> visible [type=spring duration=1 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0

### 3. Watermark ×3 (first shown)  _(demo-only)_

- layer `.framer-1prg4x9` · mobile box 0,843 390×1 · desktop box 0,100 1440×1
- authored css: Desktop: align-items:center; bottom:0px; display:flex; flex:none; flex-direction:row; gap:0px; height:1px; justify-content:center; overflow:visible; padding:0px; position:sticky; top:100px; width:100%; z-index:10 | Phone: gap:10px; top:10px
- components:
  - Watermark “Watermark”
- sticky: Watermark sticky top 100px z 10 (Desktop)

### 4. Music

- layer `.framer-56dvpr` · mobile box 195,620 1×1 · desktop box 720,10 1×1
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:row; gap:0px; height:1px; justify-content:center; overflow:visible; padding:0px; position:sticky; top:10px; width:min-content; z-index:10 | Phone: top:620px
- components:
  - Audio “Add your music file”: Player=rgb(1, 255, 60); borderRadius=8; bottomLeftRadius=8; bottomRightRadius=8; gap=15; isMixedBorderRadius=False; Loop=True; padding=14; paddingBottom=14; paddingLeft=14; paddingPerSide=False; paddingRight=14; paddingTop=14; On Leave=True; Playing=True; Progress=rgb(255, 255, 255); Play/Pause=True
- sticky: Music sticky top 10px z 10 (Desktop)
- motion (1 layers):
  - ×1 loop: to {scale:1.1} [type=spring duration=1 bounce=0.15 delay=0] repeatType=mirror repeatDelay=0 pauseOffscreen=False

### 5. Section 1

- layer `.framer-73padj` · mobile box 0,1 390×1429 · desktop box 0,10 1440×900
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:10px; height:100vh; justify-content:flex-start; overflow:visible; padding:0px; position:relative; width:100% | Phone: gap:93px; height:min-content; z-index:1
- components:
  - Couple's names 3 “Couple's names” [Desktop]: Name 2=KANIKA; Name 1=ABHISHEK
  - Animated Gradient Background “DO NOT EDIT”: color1=rgb(0, 194, 194); color2=rgb(93, 255, 84); color3=rgba(194, 89, 180, 0.23); Colors=custom; distortion=12; offset=0; preset=Lava; preview=True; proportion=35; radius=0px; rotation=0; scale=1; shape=Checks; shapeSize=10; softness=100; speed=40; swirl=80; Iterations=10
- assets (2):
  - `assets/images/666jIu8GqJkTAxsEQ3cH5muauI.png` — Mandir
  - `assets/images/029a9GHX2dVCFCMm9hyBUsUfK8Y.png` — SKY
- motion (4 layers):
  - ×1 parallax: speed=70% offset=0 adjustPosition=False
  - ×1 appear(on load, optimized): {scale:2, y:520} -> {identity} [type=spring duration=3.6 bounce=0 delay=0]
  - ×1 parallax: speed=80% offset=0 adjustPosition=False
  - ×1 appear(on load, optimized): {opacity:0.001} -> {identity} [type=spring duration=3 bounce=0.2 delay=1.4]

### 6. Section 2

- layer `.framer-1isa6os` · mobile box 0,1430 390×7199 · desktop box 0,910 1440×4834
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:10px; height:min-content; justify-content:flex-start; overflow:var(--overflow-clip-fallback, clip); padding:92px 0px 0px 0px; position:relative; width:100%; z-index:2 | Tablet: padding:99px 0px 0px 0px
- text: “INVITE”
- components:
  - Mantra 2 “Mantra 2”: Mantra=ॐ श्री गणेशाय नम
  - Groom's family names “Groom's family names” [Desktop]: Grandparents=Smt. Lata Devi & Sm. Kamal Kapoor; Blessing of=With the heavenly blessings of ; Parents=Mrs. Reena & Mr. Rajiv Kapoor
  - Join us “Join us” [Desktop]: Join us=You to join us in the wedding celebrations of
  - Bride & Groom “Bride & Groom” [Desktop]: Name 2=Kanika; Name 1=Abhishek
  - Bride's family names “Bride's family names” [Desktop]: Parents=Mrs. Shalini & Mr. Aakash Mittal,; Relation=Daughter of
  - Event Card “Card 1” [Event Card - Desktop]: Date=Thursday, January 25th ; Time=6pm Onwards; Venue=JW Mariott, Mussoorie; Event=Mehendi; Cover=assets/images/zUjMeX1Vi81LrP1ei9hBLurabM.png
  - Event Card “Card 2” [Event Card - Desktop]: Date=Thursday, January 25th ; Time=6pm Onwards; Venue=JW Mariott, Mussoorie; Event=Haldi; Cover=assets/images/OAlIzV1uu4EeCKNBuX4cLuLn8Y.png
  - Event Card “Card 3” [Event Card - Desktop]: Date=Thursday, January 25th ; Time=6pm Onwards; Venue=JW Mariott, Mussoorie; Event=Cocktail; Cover=assets/images/jxOPDatjtvJcg2C0syqwr1WsHs.png
  - Event Card “Card 4” [Event Card - Desktop]: Date=Thursday, January 25th ; Time=6pm Onwards; Venue=JW Mariott, Mussoorie; Event=Pre-Wedding; Cover=assets/images/5Y33OmbtexJusMZ1fuDscjVQE.png
  - Event Card “Card 5” [Event Card - Desktop]: Date=Thursday, January 25th ; Time=6pm Onwards; Venue=JW Mariott, Mussoorie; Event=Shaadi; Cover=assets/images/CQsVmcAHAC441rJAPrhg4DpJavM.png
  - Event Card “Card 6” [Event Card - Desktop]: Date=Thursday, January 25th ; Time=6pm Onwards; Venue=JW Mariott, Mussoorie; Event=Reception; Cover=assets/images/MxqBet0Uv03GGWcbtvsTlDhkVA.png
  - CTA - 1 “CTA - Map location” [Desktop]: Location=missingpieceinvites.com
- assets (4):
  - `assets/images/sJqR6OVqniA4os9dxzynmhlLp8.png` — Section 2
  - `assets/images/tjsmDC8g305SmMs98B3ABqR5QE.png` — Ganesha ji
  - `assets/images/XwSCDVqVhhtF52j1Mhe9pVs31M.png` — Upper
  - `assets/images/mMubCJzGVyMYNAhiO2JLkyiGgw.png` — Inner
- sticky: 1joa6vh sticky top None z 8 (Desktop); Paper CTA sticky top 0px z 2 (Desktop); 1uizx46 sticky top 0px z - (Desktop)
- motion (1 layers):
  - ×1 scroll-transform (trigger=onScrollTarget, viewportThreshold=0): @start {identity} -> @ref {y:700}

### 7. Section 3

- layer `.framer-1d4iyl4` · mobile box 0,8629 390×2812 · desktop box 0,5744 1440×3111
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:0px; height:min-content; justify-content:flex-start; overflow:var(--overflow-clip-fallback, clip); padding:0px; position:relative; width:100% | Tablet: align-items:flex-start; height:2907px | Phone: height:2812px; z-index:0
- text: “ MEET THE” · “Bride” · “&” · “Groom” · “A message from the couple”
- components:
  - Message “Message” [Desktop + tablet]: Message=We are both so delighted that you are able to join us in celebrating what we hope will be …
  - Slideshow “Slideshow”: Align=center; Auto Play=True; Radius=0; Direction=left; Draggable=True; Gap=10; Interval=3; Items=3; Padding=47; paddingBottom=47; paddingLeft=47; paddingPerSide=False; paddingRight=47; paddingTop=47; Current=0
  - WhatsApp link “WhatsApp link”: WhatsApp=https://wa.me/91XXXXXXXXXX
- assets (3):
  - `assets/images/Up2dmqG7VgOf4btMkhyEeOTbR44.png` — Window display
  - `assets/images/uZiaiEL4J3lPM2aXG9YlWEMZKY.png` — The wall
  - `assets/images/trrcGmnZNE98GqZNMGRxrszIfs.png` — Pattern image

### 8. Section 4

- layer `.framer-1e0t2r1` · mobile box 0,11441 390×3096 · desktop box 0,8855 1440×1964
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:10px; height:min-content; justify-content:flex-start; overflow:visible; padding:0px 0px 150px 0px; position:relative; width:100%; z-index:3 | Tablet: height:2268px
- text: “Things to know” · “To help you feel at ease and enjoy every moment of the celebrations, we’ve gathered a few thoughtful details we’d love for you to know before the big day.”
- components:
  - Thing to know - Info “Hashtag” [Desktop]: Info=While posting photos on social media please use the hashtag - #abkan; Title=Hashtag; Icon=assets/images/qQsLMWCbeOJm50MQ7EuHoJbNBIE.png
  - Thing to know - Info “Weather” [Desktop]: Info=It will be mostly sunny with temperature reaching up to 28 degrees at the venue; Title=Weather; Icon=assets/images/eh0MXMgJNdCezSv38vDmJz4Z8.png
  - Thing to know - Info “Staff” [Desktop]: Info=We recommend the nearby hotel called Bhola Bhawan near the venue for the staff members; Title=Staff; Icon=assets/images/H1XLZBrqJXvldiwuiLJhdAgmoA.png
  - Thing to know - Info “Parking” [Desktop]: Info=Valet parking for all our guests will be available at the venue; Title=Parking; Icon=assets/images/GlxAM5HHeTA4mv2kx1b6sMBouc.png
  - CTA - 3 “CTA - Instagram” [Desktop]
  - Button “Button” [Section 3]: Link=https://missingpieceinvites.com
- assets (1):
  - `assets/images/n1TeM36NsKhaZDeeSh0GRzTTlPU.png` — Section 4
- sticky: Stack sticky top 10px z - (Phone); Button sticky top 10px z - (Phone)

### 9. Footer

- layer `.framer-qevy0i` · mobile box 0,14537 390×1275 · desktop box 0,10819 1440×857
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:10px; height:min-content; justify-content:flex-start; overflow:visible; padding:0px; position:relative; width:100%; z-index:3 | Phone: z-index:4
- text: “The countdown begins”
- components:
  - Countdown “Countdown”: color=rgb(255, 255, 255); Date=2026-03-10T00:00:00.000Z; Label=rgb(255, 255, 255); UTC=0
  - Animated Gradient Background “DO NOT EDIT”: color1=rgb(0, 194, 194); color2=rgb(93, 255, 84); color3=rgba(194, 89, 180, 0.23); Colors=custom; distortion=12; offset=0; preset=Lava; preview=True; proportion=35; radius=0px; rotation=0; scale=1; shape=Checks; shapeSize=10; softness=100; speed=40; swirl=80; Iterations=10
- assets (2):
  - `assets/images/gMTHcVijsFNGaCi4D30lqpfszs.png` — SKY
  - `assets/images/ETMXcrWF2ZKOfWgem8WdNS7O4o.png` — Painting
- motion (1 layers):
  - ×1 appear(on load, optimized): {opacity:0.001} -> {identity} [type=spring duration=3 bounce=0.2 delay=1.4]

## Animation spec (exact Framer values)

Framer springs are `{type:'spring', duration, bounce}` — in Motion use the same keys (`transition={{ type: 'spring', duration: 5.2, bounce: 0.2 }}`); in GSAP approximate with `ease: 'elastic.out(1, 0.9)'`/`power3.out` over the same duration.

- **On-load appear**: 3 layers. Distinct configs:
  - ×2 appear(on load, optimized): {opacity:0.001} -> {identity} [type=spring duration=3 bounce=0.2 delay=1.4]
  - ×1 appear(on load, optimized): {scale:2, y:520} -> {identity} [type=spring duration=3.6 bounce=0 delay=0]
- **In-view reveals**: 2 layers. Distinct:
  - ×1 enter {opacity:0} [type=spring duration=3 bounce=0.2 delay=0] exit {opacity:0} once=False threshold=0
  - ×1 enter {opacity:0} [type=spring duration=1 bounce=0.2 delay=0] exit {opacity:0} once=False threshold=0
- **Parallax**: 2 layers; speeds 70, 80 (observed dTy/dScroll ≈ 1 − speed/100).
- **Scroll transforms**: 1:
  - Paper CTA: scroll-transform (trigger=onScrollTarget, viewportThreshold=0): @start {identity} -> @ref {y:700}
- **Loops**: Add your music file: to {scale:1.1} [type=spring duration=1 bounce=0.15 delay=0] mirror
- **Sticky layers**: Watermark (Desktop: top 130px, z 10); Watermark (Desktop: top 130px, z 10); Watermark (Desktop: top 10px, z 10); Watermark (Desktop: top 150px, z 10); Watermark (Desktop: top 150px, z 10); Watermark (Desktop: top 150px, z 10); Watermark (Desktop: top 150px, z 10); Watermark (Desktop: top 100px, z 10); Watermark (Desktop: top 100px, z 10); Buy button stack (Desktop: top 0px, z 10); Music (Desktop: top 10px, z 10); 1joa6vh (Desktop: top None, z 8); Paper CTA (Desktop: top 0px, z 2); 1uizx46 (Desktop: top 0px, z None); Stack (Phone: top 10px, z None); Button (Phone: top 10px, z None)
- **Inside components**:
  - Couple's names 3: parallax: speed=70% offset=0 adjustPosition=False (×1) | appear(on load, optimized): {rotate:12, y:400} -> {identity} [type=spring duration=5.2 bounce=0.2 delay=0] (×1) | appear(on load, optimized): {rotate:15, y:400} -> {identity} [type=spring duration=5.2 bounce=0.2 delay=0] (×1) | appear(on load, optimized): {rotate:-10, y:400} -> {identity} [type=spring duration=5.2 bounce=0.2 delay=0] (×1)
  - Join us: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translate(-50%, -50%) ${t}`'} (×1)
  - Event Card: presence: {opacity:0.001} -> {identity} [type=spring duration=0.4 bounce=0.2 delay=0] (×1) | transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateY(-50%) ${t}`'} (×1)
  - CTA - 1: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'} (×2)
  - CTA - 3: loop: to {opacity:0} [type=tween duration=1 delay=2 ease=[0.7, -0.35, 0.3, 1.35]] repeatType=loop repeatDelay=0 pauseOffscreen=False; transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'} (×1)
  - WhatsApp link: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'} (×3) | scroll-transform (trigger=onScroll, viewportThreshold=None): @start {identity} -> @start {rotate:580} (×1)
  - Button: loop: to {rotate:360, scale:1.1} [type=tween duration=1 delay=0 ease=[0, 0, 1, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=False (×1) | transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'} (×1)
  - Watermark: in-view: enter {opacity:0} -> visible [type=spring duration=1 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0 (×1)

## Code components (original source saved)

- **withoutFramerUI** (`../../framer-source/src/Combined/framerusercontent.com/modules/7wXqoERiHTSMxB25xTrE/XPZJvKN07Zfc55wA6jzA/Combined.js`): `withoutFramerUI` code override (HOC): injects a <style> hiding `#__framer-badge-container` and the Framer editor bar. Not needed in a rebuild.
- **Audio** (`../../framer-source/src/SlideShow/framerusercontent.com/modules/NRKVbMFYrBaqL0rx532t/o1XmI0MqgEIlgDIKXNDR/Audio.js`): Framer's stock Audio player (default-utils). Renders a <div> (background colour, padding, radius) containing `<audio class='framer-audio' preload='metadata' loop>` and a 16px play/pause SVG icon (no track/time in these templates: showTrack=false, showTime=false). Starts paused (`playing:false`; autoplay is blocked anyway); clicking the icon toggles `audio.play()`/`pause()`; `pauseOnExit:true` pauses it when the player scrolls out of view (the player sits in a sticky 'Music' frame so it stays in view); `onPlayGlobalPauseOption` 'continue'. Rebuild: a fixed round button toggling a looping <audio>.
- **Animated Gradient Background** (`../../framer-source/src/AnimatedLiquidBackground_Prod/framerusercontent.com/modules/xx99X8dO7V1Egbc8GwnH/ghH1aHLmGZ0iE7qXDFVk/AnimatedLiquidBackground_Prod.js`): Framer-University 'Animated Gradient Background' (layer named 'DO NOT EDIT'): a WebGL warp shader (Paper Shaders `ShaderMount` + `warpFragmentShader`) with presets Prism/Lava/Plasma/Pulse/Vortex/Mist or custom colours (color1-3, proportion, softness, distortion, swirl, shape Checks/Stripes/Edge, scale, rotation, speed). Animates only while in view (useInView amount 0.1); speed = cubicBezier(.65,0,.88,.77)(speed/100)*5. Rebuild: `@paper-design/shaders-react` <Warp/> with the same params, or a pre-rendered looping video/gradient.
- **Countdown** (`../../framer-source/src/SlideShow/framerusercontent.com/modules/YA3iK3Afo27kYzYjpTSi/LbfyNKjmoEsUNmmvdFOc/Countdown.js`): Benjamin den Boer's Countdown. `difference = new Date(date).setUTCHours(pickTime) - now`; re-renders every second (setTimeout aligned to the next whole second); renders `<p>` with days/hours/minutes(/seconds) and either ':' separators (labelType=true) or custom labels D/H/M/S (labelType=false) coloured with labelColor; tabular-nums; when the date has passed it renders the literal string `00:00:00:00`. Hidden (visibility) until first client render.
- **Smooth Scroll** (`../../framer-source/src/SmoothScroll_Prod/framerusercontent.com/modules/Yppqt3Cs3Y8TZqvASnXl/PGrowqBrgWCViHduGfsA/SmoothScroll_Prod.js`): Framer-University 'Smooth Scroll' code component. Instantiates Lenis 1.1.9 (`new Lenis({duration: intensity/10})`, so intensity 10 -> duration 1.0s), drives it with a requestAnimationFrame loop, scrolls to top on mount, stops Lenis when any element has `data-frameruni-stop-scroll` or <html> has overflow:hidden (MutationObserver), adds `data-lenis-prevent` to every element with overflow:auto, and hijacks same-page #anchor links to `lenis.scrollTo(hash, {offset: -scrollMarginTop})`. Injects CSS: `html.lenis{height:auto}`, `.lenis.lenis-smooth{scroll-behavior:auto!important}`, `.lenis.lenis-stopped{overflow:hidden}`. Rebuild: `new Lenis({ duration: 1 })` + rAF loop (or lenis/react).
- **Slideshow** (`../../framer-source/src/SlideShow/framerusercontent.com/modules/zvkTOpMSuRzRhLzZZIwG/vzgdvq3ezmf3RWurtT17/SlideShow.js`): Framer's stock Slideshow (v2) code component: infinite looping carousel of slot children with autoplay every `intervalControl` seconds, spring transition (`transitionControl`), optional drag, arrows (arrowOptions), progress dots (progressOptions), fade/clipping (fadeOptions), 3D effects (effectsOptions: scale/rotate/opacity/perspective for non-active slides), pauses when off-screen unless playOffscreen. Rebuild: Embla/Swiper/Keen with loop+autoplay, or a small custom Motion carousel.
  - instance Smooth Scroll “Smooth Scroll”: {"Intensity (intensity)": 0}
  - instance Audio “Add your music file”: {"Player (background)": "rgb(1, 255, 60)", "borderRadius": 8, "bottomLeftRadius": 8, "bottomRightRadius": 8, "Font (font)": {}, "gap": 15, "isMixedBorderRadius": false, "Loop (loop)": true, "padding": 14, "paddingBottom": 14, "paddingLeft": 14, "paddingPerSide": false, "paddingRight": 14, "paddingTop": 14, "On Leave (pauseOnExit)": true, "Playing (playing)": true, "Progress (progress)": 0, "Progress (progressColor)": "rgb(255, 255, 255)", "Play/Pause (showPlayPause)": true, "Time (showTime)": false, "Track (showTrack)": false, "srcFile": "https://framerusercontent.com/assets/jvNWZpzIVC6ztmWqc4f1j7AFNC0.mp3", "Source (srcType)": "Upload", "srcUrl": "https://assets.mixkit.co/music/preview/mixk
  - instance Slideshow “Slideshow”: {"Align (alignment)": "center", "Arrows (arrowOptions)": {"arrowFill": "rgba(0, 0, 0, 0.2)", "arrowGap": 10, "arrowPadding": 20, "arrowPaddingBottom": 0, "arrowPaddingLeft": 0, "arrowPaddingRight": 0, "arrowPaddingTop": 0, "arrowPosition": "auto", "arrowRadius": 40, "arrowShouldFadeIn": false, "arrowShouldSpace": true, "arrowSize": 40, "showMouseControls": true}, "Auto Play (autoPlayControl)": true, "Radius (borderRadius)": 0, "Direction (direction)": "left", "Draggable (dragControl)": true, "Effects (effectsOptions)": {"effectsHover": true, "effectsOpacity": 1, "effectsPerspective": 1200, "effectsRotate": 0, "effectsScale": 1, "playOffscreen": false}, "Clipping (fadeOptions)": {"fadeAlpha":
  - instance Countdown “Countdown”: {"color": "rgb(255, 255, 255)", "Date (date)": "2026-03-10T00:00:00.000Z", "Style (displayProps)": {"dayLabel": "D", "digitCount": false, "hourLabel": "H", "labelSpace": true, "labelType": false, "minuteLabel": "M", "numberSpace": false, "secondLabel": "S", "showHours": true, "showMinutes": true, "showSeconds": false, "tabularFont": true}, "font": {"fontFamily": "\"Cormorant Upright\", \"Cormorant Upright Placeholder\", serif", "fontSize": "54px", "fontStyle": "normal", "fontWeight": 500, "letterSpacing": "0em", "lineHeight": "1em"}, "Label (labelColor)": "rgb(255, 255, 255)", "UTC (pickTime)": 0}

## Reusable components (Framer module → role)

| component | kind | module (shared across templates if same id) | editable props |
|---|---|---|---|
| Groom's family names | generated | `5M7lBWa31dsMLOPAQJ0G/F4mYBZ0WabDuLyHZWqc3/Xr_Hx494q.js` | Blessing of, Grandparents, Parents |
| withoutFramerUI | code | `7wXqoERiHTSMxB25xTrE/XPZJvKN07Zfc55wA6jzA/Combined.js` |  |
| Bride's family names | generated | `BN48kMn1XWPb30CS9IWC/ypi6yubeah0E0FG2zYfh/ATw0jP31y.js` | Relation, Parents |
| Couple's names 3 | generated | `dtrP5QgHcTlZgUsLOalJ/eRhJSY8luzXNX56Zq8mJ/I34x2gSub.js` | Name 1, Name 2 |
| Mantra 2 | generated | `HeV83KyWePEoDT7geuDk/zXzyWKbMQCttkeprtn6t/YR50a2vE3.js` | Mantra |
| Bride & Groom | generated | `i22s5ayFQn0qk5Nxrt77/RzJ3eLaHzQHDnGQZdDBA/zy6YBh8Kk.js` | Name 1, Name 2 |
| Join us | generated | `k9sLHZeMsSYJvyFSN8VL/URrfiUM05LQ3E9LevgCA/QgMbyvyd3.js` | Join us |
| Event Card | generated | `mZUBSwmaq03oooQLqf18/AxHiGOfbofvICmbQuiHU/WI5oxQl6s.js` | Event, Date, Time, Venue, Cover, Location |
| sharedStyle | generated | `slesSBzffGIwlMmYalGI/emxxYyzgfNmXZE0hjxXI/O_RrSeicO.js` |  |
| Audio | code | `NRKVbMFYrBaqL0rx532t/o1XmI0MqgEIlgDIKXNDR/Audio.js` | Source,  ,  , Playing, Loop, Progress, volume, Progress, Track, Player, Font, gap, Play/Pause, Track, Time, On Leave, On Play, onPlay, onPause, onEnd, onTimeUpdate |
| Thing to know - Info | generated | `qNqSpEU7waXCIk5OvP7e/0d6YDVydeLLtLburTMYI/OsVK1nfP_.js` | Icon, Title, Info |
| Message | generated | `uW5Un89YTutKb6sGfGjA/1WoDXFG06n37K31QVWae/TfVJaka8I.js` | Message |
| Animated Gradient Background | code | `xx99X8dO7V1Egbc8GwnH/ghH1aHLmGZ0iE7qXDFVk/AnimatedLiquidBackground_Prod.js` | preset, preview, Colors, color1, color2, color3, noise, rotation, proportion, scale, speed, distortion, swirl, Iterations, softness, offset, shape, shapeSize, radius |
| CTA - 1 | generated | `y7lZAeYvuNnyyhgFDdHU/YrvcosOf57rr3k2hiUJY/LaZ7mwlwJ.js` | Location |
| Countdown | code | `YA3iK3Afo27kYzYjpTSi/LbfyNKjmoEsUNmmvdFOc/Countdown.js` | Date, UTC, Style, font, color, Label, onComplete |
| CTA - 3 | generated | `ykOHDzX6ibJe6mXSLTZD/fHYn1ZbY3Z42t41x2HN7/uLaYJJx25.js` |  |
| Smooth Scroll | code | `Yppqt3Cs3Y8TZqvASnXl/PGrowqBrgWCViHduGfsA/SmoothScroll_Prod.js` | Intensity |
| WhatsApp link | generated | `zfO33XHWW5OtJyel2tY1/51PSapffpvjEWdVDIuQW/lvb3P08z7.js` | WhatsApp |
| Slideshow | code | `zvkTOpMSuRzRhLzZZIwG/vzgdvq3ezmf3RWurtT17/SlideShow.js` | Content, Direction, Auto Play, Interval, Draggable, Current, Effects, Align, Items, Gap, Padding, Radius, Transition, Clipping, Arrows, Dots |
| Button | generated | `zY3Zu4ItpHvbw9MytMg9/Bs5Q3UxIR07MjMYZiw6P/EZuXxhgL1.js` | Link |
| Watermark | generated | `#framer/local/canvasComponent/KHQgVYK_f/KHQgVYK_f.js` |  |
| Floating button | generated | `#framer/local/canvasComponent/LpQMHSxlP/LpQMHSxlP.js` | Link |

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
- [ ] **Buy button stack / Floating button** (fixed “Buy Now | INR 3999” pill → https://rzp.io/rzp/ayodhyaa)
- [ ] `Trans` transparent PNG overlays inside watermark frames (phone only)
- [ ] `withoutFramerUI` / `withoutFramerBadge` code overrides (Framer badge/editor-bar hiding)
- [ ] Placeholder links (`https://wa.me/91XXXXXXXXXX`, `missingpiecedesign.com`, empty map links) → replace with real data
- [ ] Analytics (GA4 G-VCMPQ02N6E, Contentsquare, Pixelflow, events.framer.com)
