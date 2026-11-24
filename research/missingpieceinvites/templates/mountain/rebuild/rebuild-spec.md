# Mountain — rebuild spec

Demo https://www.missingpieceinvites.com/demos/mountain · price INR 3999 · checkout https://rzp.io/rzp/mountain

Companion files: `layer-tree.md/json` (every layer with geometry + authored CSS), `animations.json` (every motion value), `template-data.json` (editable content), `../assets-manifest.json`, original Framer sources in `../../../framer-source/src/` (page component: `../../framer-source/src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/Iq8OD5mQqHqVpwn8rciP/XHYqvLQUXRcjGQMcpmWy/bmdQ7AEa3.js`).

## Overview

Hill-station wedding (The Savoy, Mussoorie) in a **layered paper-cut** style: a deep-teal starry night with a crescent moon, paper-cut hills framed by gilded paper borders, twin Ganesha figures and an Om, a diamond-ring "proposal" vignette, hot-air balloons drifting past a hotel, event portraits in gold-rimmed arches, a mint damask "meet the bride & groom" with a pendant-shaped photo frame, a purple floral "things to know" and a cream footer. Mobile 12,648px / desktop 11,185px. Full teardown: `../analysis.md`.

## How the page is built (layering model)

- Overlay anchors: `Music` (sticky top 10px; Audio toggle in translucent gold `rgba(171,149,70,0.9)`), 9 `Watermark`s, `Buy button stack`. Smooth Scroll intensity is **30** here (Lenis duration 3.0s — noticeably floatier than City's 10).
- **Section 1 (hero)**: a stack of paper-cut PNG planes, each its own layer so they can move independently — `Starbase 1` / `Star base 3` (phone variant `Star base (Phone)`), `The moon`, `The top`, `Hills`, `Paper border left/right`, `G - Vector (left/right)` (gold filigree), `Bottom flowers`, `Ganesha ji (left/right)`, `Om` (centred with `translateX(-50%)`), plus the `Bride and Groom's Names` component. Motion is all **gentle idle loops** (mirror; ease [0.44,0,0.56,1] unless noted): `Shiva` and `Big leaves - L/R` bob `y → -10` (4s), `Leaves - Left/Right` `y → 14` (4s), `Hills` `y → 18` (5.6s linear), `Tree (left side)` / `Tree (right side) (desktop)` drift `x → -33 / +33` (4s), `The moon` rocks `rotate → 10°` (3s linear); plus on-load drops `Shiva y -100` (spring 3s), `Leaves y -70` (5s), `Big leaves y -200` (6s), all bounce 0.2, so the paper layers settle into place.
- **Section 2** (`Content` damask fill): `Mantra`, Ganesha, `Family names` (blessings, grandparents, parents), INVITE, `Couple's names 2`, `Family names 2` (relation/parents), 6 × `Event Card 2` (arched portrait `Image` + text; card internals centre with `translateY(-50%)`), and two ambient props: `Hotel` (loop `x → 84`, 5s) and `Hot air balloon + jotti` (loop `x 16, y -24`, 3.5s) floating across the band, `The moon` again.
- **Section 3** (mint): `CTA - Location` (component `CTA`: ring medallion that **rotates with scroll** from `rotate 1002°` to 0 and idles with a 10s `rotate 365°` mirror loop), "MEET THE / Bride & Groom", `Couple's message`, `Pendant` component ("Wedding shoot" — the jewel/pendant photo frame with the slideshow), `Hearts`.
- **Section 4** (purple): `CTA 2 - WhatsApp link` (same rotating medallion), Things to know (4 tiles). **Footer** (cream): `CTA 3 - Instagram`, Countdown in violet `rgb(68,19,155)`, `Family message` ("Mittal family is excited…").

## Gotchas

- The page passes a stale prop `JuLpviV81` to the Floating (Buy) button containing a **45-country local-currency price table** ("IN, 3999, INR / US, 44, USD / GB, 31, GBP / AE, 152, AED …"); the current Floating-button component no longer declares that control, so it is dead data — evidence of an earlier geo-pricing experiment.
- No parallax; depth comes from many separately-looping PNG planes — keep each as its own absolutely positioned `<img>` with `will-change: transform` and pause loops off-screen (`pauseOffscreen: true` in Framer).


## Breakpoints

| name | media | Framer class |
|---|---|---|
| Tablet | `(min-width: 810px) and (max-width: 1199.98px)` | `.framer-v-1l9f9eo` |
| Desktop | `(min-width: 1200px)` | `.framer-v-3nf04q` |
| Phone | `(max-width: 809.98px)` | `.framer-v-124291v` |

Framer authors the page at Desktop width (1200 base frame, max-width containers) and overrides per breakpoint; mobile (Phone ≤809.98px) is the primary experience for guests (WhatsApp links).

## Typography tokens (measured on text layers, page + component internals)

**mobile**

| family | size | weight | line-height | letter-spacing | colour | transform | uses | example |
|---|---|---|---|---|---|---|---|---|
| Cormorant Upright | 20px | 400 | 20px | -1px | #ac9545 | none | 4 | You to join us in the wedding celebratio |
| Cormorant | 14px | 400 | 14px | normal | #ac9545 | none | 3 | Friday, March 7th 2026 |
| Cormorant Upright | 14px | 400 | 16.8px | normal | #44139b | none | 2 | © Missing Piece 2025 |
| Cormorant Upright | 20px | 400 | 20px | -0.6px | #ac9545 | none | 2 | With the heavenly blessings of |
| Cormorant Upright | 20px | 400 | 30px | -0.6px | #ac9545 | none | 2 | —— |
| Cormorant Infant | 80px | 400 | 96px | normal | #ac9545 | none | 1 | INVITE |
| Cormorant | 30px | 400 | 36px | 5.7px | #0c4860 | none | 1 | MEET THE |
| Cormorant Upright | 90px | 400 | 72px | normal | #0c4860 | none | 1 | Bride & Groom |
| Cormorant Infant | 60px | 400 | 66px | normal | #f6e1bb | none | 1 | Things to know |
| Cormorant Infant | 20px | 400 | 22px | normal | #f6e1bb | none | 1 | To help you feel at ease and enjoy every |
| Cormorant Upright | 53px | 400 | 53.053px | normal | #44139b | none | 1 | The countdown begins |
| Cormorant Upright | 70px | 400 | 44.8px | normal | #ac9545 | none | 1 | See the |
| Cormorant | 20px | 400 | 24px | normal | #ac9545 | none | 1 | Click to open the map |
| Cormorant Upright | 50px | 400 | 42px | normal | #0c4860 | none | 1 | Looking forward to see you |
| Cormorant | 20px | 400 | 24px | normal | #0c4860 | none | 1 | Click the link to RSVP |
| Cormorant Upright | 70px | 400 | 133.07px | normal | #ac9545 | none | 1 | Abhishek |
| Cormorant Upright | 70px | 400 | 77px | normal | #ac9545 | none | 1 | & |
| Cormorant | 70px | 400 | 42.07px | normal | #ac9545 | none | 1 | Kanika |

**desktop**

| family | size | weight | line-height | letter-spacing | colour | transform | uses | example |
|---|---|---|---|---|---|---|---|---|
| Cormorant Upright | 30px | 400 | 30px | -1.5px | #ac9545 | none | 4 | You to join us in the wedding celebratio |
| Cormorant | 14px | 400 | 14px | normal | #ac9545 | none | 3 | Friday, March 7th 2026 |
| Cormorant Upright | 14px | 400 | 16.8px | normal | #44139b | none | 2 | © Missing Piece 2025 |
| Cormorant Upright | 30px | 400 | 30px | -0.9px | #ac9545 | none | 2 | With the heavenly blessings of |
| Cormorant Upright | 30px | 400 | 45px | -0.9px | #ac9545 | none | 2 | —— |
| Cormorant Infant | 100px | 400 | 70px | normal | #ac9545 | none | 1 | INVITE |
| Cormorant | 30px | 400 | 36px | 5.7px | #0c4860 | none | 1 | MEET THE |
| Cormorant Upright | 120px | 400 | 96px | normal | #0c4860 | none | 1 | Bride & Groom |
| Cormorant Infant | 100px | 400 | 110px | normal | #f6e1bb | none | 1 | Things to know |
| Cormorant Infant | 30px | 400 | 33px | normal | #f6e1bb | none | 1 | To help you feel at ease and enjoy every |
| Cormorant Upright | 40px | 400 | 40.04px | normal | #44139b | none | 1 | The countdown begins |
| Cormorant Upright | 50px | 400 | 32px | normal | #ac9545 | none | 1 | See the |
| Cormorant | 17px | 400 | 20.4px | normal | #ac9545 | none | 1 | Click to open the map |
| Cormorant Upright | 50px | 400 | 42px | normal | #0c4860 | none | 1 | Looking forward to see you |
| Cormorant | 17px | 400 | 20.4px | normal | #0c4860 | none | 1 | Click the link to RSVP |
| Cormorant Upright | 150px | 400 | 285.15px | normal | #ac9545 | none | 1 | Abhishek |
| Cormorant Upright | 156px | 400 | 171.6px | normal | #ac9545 | none | 1 | & |
| Cormorant | 150px | 400 | 90.15px | normal | #ac9545 | none | 1 | Kanika |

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
| text | `#ac9545` | 112 |
| text | `#0c4860` | 28 |
| text | `#f6e1bb` | 26 |
| text | `#44139b` | 20 |
| text | `#000000` | 16 |
| text | `#fef6d1` | 14 |
| text | `#ffffff` | 4 |
| text | `#e6d3ff` | 4 |
| bg | `#ffffff@0.73` | 2 |
| bg | `#000000` | 2 |
| bg | `#ffffff` | 1 |
| css-bg | `#ffffff` | 1 |

Illustration palette (screenshot quantisation): `#282828` 28%, `#8d9f85` 21%, `#092b38` 19%, `#2f434d` 18%, `#392c3a` 7%, `#282e2f` 2%, `#282827` 1%, `#28252b` 0%

## Section-by-section

### 1. Music

- layer `.framer-10izldj` · mobile box 195,620 1×1 · desktop box 720,10 1×1
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:row; gap:0px; height:1px; justify-content:center; overflow:visible; padding:0px; position:sticky; top:10px; width:min-content; z-index:10 | Phone: top:620px
- components:
  - Audio “Add your music file”: Player=rgba(171, 149, 70, 0.9); borderRadius=8; bottomLeftRadius=8; bottomRightRadius=8; gap=15; isMixedBorderRadius=False; Loop=True; padding=14; paddingBottom=14; paddingLeft=14; paddingPerSide=False; paddingRight=14; paddingTop=14; On Leave=True; Playing=False; Progress=rgb(255, 255, 255); Play/P
- sticky: Music sticky top 10px z 10 (Desktop)
- motion (1 layers):
  - ×1 loop: to {scale:1.1} [type=spring duration=1 bounce=0.15 delay=0] repeatType=mirror repeatDelay=0 pauseOffscreen=False

### 2. Watermark ×9 (first shown)  _(demo-only)_

- layer `.framer-bo7x1i` · mobile box 0,10 390×1 · desktop box 0,130 1440×1
- authored css: Desktop: align-items:center; bottom:0px; display:flex; flex:none; flex-direction:row; gap:0px; height:1px; justify-content:center; overflow:visible; padding:0px; position:sticky; top:130px; width:100%; z-index:10 | Tablet: top:50px | Phone: gap:10px; top:10px
- components:
  - Watermark “Watermark”
- sticky: Watermark sticky top 130px z 10 (Desktop)

### 3. Buy button stack  _(demo-only)_

- layer `.framer-13h1j0t` · mobile box 0,620 390×1 · desktop box 0,9 1440×1
- authored css: Desktop: align-items:center; bottom:10px; display:flex; flex:none; flex-direction:row; gap:10px; height:1px; justify-content:center; overflow:visible; padding:0px; position:sticky; top:0px; width:100%; z-index:10 | Tablet: top:650px | Phone: top:620px
- components:
  - Floating button “Floating button” [Variant 1]: JuLpviV81=IN, 3999, INR / US, 44, USD / CA, 58, CAD / GB, 31, GBP / AU, 59, AUD / NZ, 71, NZD / SG, …; Link=https://rzp.io/rzp/mountain
- sticky: Buy button stack sticky top 0px z 10 (Desktop)
- motion (2 layers):
  - ×1 in-view: enter {opacity:0} -> visible [type=spring duration=3 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
  - ×1 in-view: enter {opacity:0} -> visible [type=spring duration=1 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0

### 4. Section 1

- layer `.framer-139e2on` · mobile box 0,11 390×1408 · desktop box 0,10 1440×2785
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:0px; height:min-content; justify-content:flex-start; overflow:visible; padding:0px; position:relative; width:100% | Phone: justify-content:flex-end; z-index:0
- components:
  - Bride and Groom's Names “Bride and Groom's Names” [Desktop]: Name 2=Kanika; Name 1=Abhishek
- assets (15):
  - `assets/images/liVQAaRjDSdoeY00NcyalGC1JA.png` — Section 1
  - `assets/images/mkfwcRjo0Q4e0yChswkKfBTFN7I.png` — The top
  - `assets/images/liVQAaRjDSdoeY00NcyalGC1JA.png` — Starbase 1
  - `assets/images/wHXdUM5TWv2v0SV6GoD6XjI7A8.png` — The moon
  - `assets/images/B9rNrlRBfXrORwzfHvYWhPDX1Y.png` — Star base 3
  - `assets/images/B9rNrlRBfXrORwzfHvYWhPDX1Y.png` — Star base (Phone) (hidden on Desktop,Tablet)
  - `assets/images/UN1gFmlTxQh3vQN5XLotZTdM.png` — Hills
  - `assets/images/EdEFe6n6lZU38I3Q3QjTMt9iEY.png` — Paper border right
  - `assets/images/LjMVHbCtoHm46EvfNtJa0PczbLw.png` — Paper border left
  - `assets/images/O8OgsmAHClxaPrCg7jS8lEFVO8E.png` — G - Vector (left)
  - `assets/images/LGk7fDm17zukhruB2ql24Jgzaq0.png` — G - vector (right)
  - `assets/images/FZrF0IYCyry5YbaC0YGwqR4xmrU.png` — Bottom flowers
  - `assets/images/yjx8LdCZh3g7FOCG3NXovDQMCL4.png` — Ganesha ji (left)
  - `assets/images/UqYB865gcmj8qfTeafdMPsbmoFs.png` — Ganesha ji (right)
  - `assets/images/HvPxJF5tlETfDdKrl00JuLQppA.png` — Om 
- motion (18 layers):
  - ×3 loop: to {y:-10} [type=tween duration=4 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
  - ×2 transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
  - ×2 appear(on load, optimized): {y:-70} -> {identity} [type=spring duration=5 bounce=0.2 delay=0]
  - ×2 loop: to {y:14} [type=tween duration=4 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
  - ×2 appear(on load, optimized): {y:-200} -> {identity} [type=spring duration=6 bounce=0.2 delay=0]
  - ×1 loop: to {x:84} [type=tween duration=5 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=False
  - ×1 loop: to {x:16, y:-24} [type=tween duration=3.5 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=False
  - ×1 loop: to {rotate:10} [type=tween duration=3 delay=0 ease=[0, 0, 1, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
  - ×1 loop: to {y:18} [type=tween duration=5.6 delay=0 ease=[0, 0, 1, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
  - ×1 loop: to {x:-33} [type=tween duration=4 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
  - ×1 loop: to {x:33} [type=tween duration=4 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
  - ×1 appear(on load, optimized): {y:-100} -> {identity} [type=spring duration=3 bounce=0.2 delay=0]

### 5. Section 2

- layer `.framer-vp0bm4` · mobile box 0,1419 390×4791 · desktop box 0,2795 1440×3158
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:0px; height:min-content; justify-content:flex-start; overflow:var(--overflow-clip-fallback, clip); padding:0px; position:relative; width:100%; z-index:1
- text: “INVITE” · “You to join us in the wedding celebrations of”
- components:
  - Mantra “Mantra”: Mantra=ॐ श्री गणेशाय नम / 
  - Family names “Family names” [Desktop + tablet]: Parents=Mrs. Reena & Mr. Rajiv Kapoor; Grandparents=Smt. Lata Devi & Sm. Kamal Kapoor; Blessing of=With the heavenly blessings of 
  - Couple's names 2 “Couple's names 2” [Desktop and tablet]: Name 1=Abhishek; Name 2=Kanika
  - Family names 2 “Family names 2” [Desktop + tablet]: Relation=Daughter of; Parents=Mrs. Shalini & Mr. Aakash Mittal,
  - Event Card 2 “Event Card 2”: Image=assets/images/yNeMJ3XWsMsSoStbhfEnKuV0.png; Venue=The Savoy, Mussoorie; Date=Friday, March 7th 2026; Time=6pm Onwards; Event=Mehendi
  - Event Card 2 “Event Card 2”: Image=assets/images/q06YGCStDPz1XyP6VJhYfoPp5w8.png; Venue=The Savoy, Mussoorie; Date=Friday, March 8th 2026; Time=6pm Onwards; Event=Haldi
  - Event Card 2 “Event Card 2”: Image=assets/images/GSbqcDKqnrwlakZFBrW7dNukUr8.png; Venue=The Savoy, Mussoorie; Date=Friday, March 8th 2026; Time=6pm Onwards; Event=Cocktail
  - Event Card 2 “Event Card 2”: Image=assets/images/UrvYrWOHdNQYDDGmVMsVSKysPBk.png; Venue=The Savoy, Mussoorie; Date=Friday, March 9th 2026; Time=6pm Onwards; Event=Pre-Wedding
  - Event Card 2 “Event Card 2”: Image=assets/images/eA9goNWysRXKpdvsAU4PsytxrKg.png; Venue=The Savoy, Mussoorie; Date=Friday, March 10th 2026; Time=6pm Onwards; Event=Shaadi
  - Event Card 2 “Event Card 2”: Image=assets/images/9pEmEhJuFoKRIlxeoHts3mi4.png; Venue=The Savoy, Mussoorie; Date=Friday, March 11th 2026; Time=6pm Onwards; Event=Reception
- assets (5):
  - `assets/images/SPr0bvMk9Lu3lQOpXzLoknBPaJo.png` — Content
  - `assets/images/PyU8hByuFeV32eoPq4qDye3jQ18.png` — Ganesha ji
  - `assets/images/wHXdUM5TWv2v0SV6GoD6XjI7A8.png` — The moon
  - `assets/images/LQC5ElMk4rqJ4rtBP5vF6B4.png` — Hot air balloon + jotti
  - `assets/images/wKiH01QNP8DMVItVBJyF9tbg.png` — Hotel

### 6. Section 3

- layer `.framer-msu6hn` · mobile box 0,6210 390×2542 · desktop box 0,5953 1440×2309
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:0px; height:min-content; justify-content:flex-start; overflow:visible; padding:0px; position:relative; width:100% | Phone: height:2542px
- text: “MEET THE” · “Bride & Groom”
- components:
  - CTA “CTA - Location” [CTA - Desktop]: Location=missingpiecedesign.com
  - Couple's message “Couple's message” [Desktop + tablet]: Message=We are both so delighted that you are able to join us in celebrating what we hope will be …
  - Pendant “Wedding shoot” [Desktop]
- assets (2):
  - `assets/images/gBnMB6ghHljVUqx9JmFOWkp7Yh4.png` — Content
  - `assets/images/NmVSVg1aTrcYbgmRoP9eOE9gpw.png` — Hearts

### 7. Section 4

- layer `.framer-82chy7` · mobile box 0,8752 390×2728 · desktop box 0,8262 1440×1730
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:0px; height:min-content; justify-content:flex-start; overflow:visible; padding:0px; position:relative; width:100%
- text: “Things to know” · “To help you feel at ease and enjoy every moment of the celebrations, we’ve gathered a few thoughtful details we’d love for you to know before the big day.”
- components:
  - CTA 2 “CTA 2 - WhatsApp link” [Desktop]: WhatsApp=https://wa.me/91XXXXXXXXXX
  - Thing to know - Info “Thing to know - Info” [Desktop]: Info=While posting photos on social media please use the hashtag - #BadriKiDulhania; Title=Hashtag
  - Thing to know - Info “Thing to know - Info” [Desktop]: Info=It will be mostly cloudy with temperature reaching up to 22 degrees at the venue; Title=Weather; Icon=assets/images/LAJ3Nftw1I9tvsShsVZHFUHMx0.png
  - Thing to know - Info “Thing to know - Info” [Desktop]: Info=We recommend the nearby lodge called Amba Valley near the venue for the staff members; Title=Staff; Icon=assets/images/OWWpRVBrRQT2vkpfH6ZbEHaSso.png
  - Thing to know - Info “Thing to know - Info” [Desktop]: Info=Valet parking for all our guests will be available at the venue; Title=Parking; Icon=assets/images/blObjK2qRN76PYOc8kI9PKAl2e8.png
- assets (2):
  - `assets/images/bsMApjuWNtSH6ZoQiKsathtFI.png` — Content
  - `assets/images/BS00HRHT5NWobvzo4WjW9UA763g.png` — ?

### 8. Footer

- layer `.framer-105zzlt` · mobile box 0,11480 390×1168 · desktop box 0,9992 1440×1193
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:0px; height:min-content; justify-content:flex-start; overflow:visible; padding:0px; position:relative; width:100%
- text: “The countdown begins” · “© Missing Piece 2025”
- components:
  - CTA 3 “CTA 3 - Instagram” [Desktop + tablet]: Link=missingpiecedesign.com
  - Countdown “Countdown”: color=rgb(68, 19, 155); Date=2026-03-10T00:00:00.000Z; Label=rgb(68, 19, 155); UTC=0
  - Family message “Family message” [Desktop + tablet]: Message=Mittal family is excited that you are able to join us in celebrating what we hope will be …
- assets (1):
  - `assets/images/uHJCRyTJO5bFnINnfmo5GFo0sQ.png` — Content

## Animation spec (exact Framer values)

Framer springs are `{type:'spring', duration, bounce}` — in Motion use the same keys (`transition={{ type: 'spring', duration: 5.2, bounce: 0.2 }}`); in GSAP approximate with `ease: 'elastic.out(1, 0.9)'`/`power3.out` over the same duration.

- **On-load appear**: 5 layers. Distinct configs:
  - ×2 appear(on load, optimized): {y:-70} -> {identity} [type=spring duration=5 bounce=0.2 delay=0]
  - ×2 appear(on load, optimized): {y:-200} -> {identity} [type=spring duration=6 bounce=0.2 delay=0]
  - ×1 appear(on load, optimized): {y:-100} -> {identity} [type=spring duration=3 bounce=0.2 delay=0]
- **In-view reveals**: 2 layers. Distinct:
  - ×1 enter {opacity:0} [type=spring duration=3 bounce=0.2 delay=0] exit {opacity:0} once=False threshold=0
  - ×1 enter {opacity:0} [type=spring duration=1 bounce=0.2 delay=0] exit {opacity:0} once=False threshold=0
- **Parallax**: 0 layers; speeds  (observed dTy/dScroll ≈ 1 − speed/100).
- **Loops**: Add your music file: to {scale:1.1} [type=spring duration=1 bounce=0.15 delay=0] mirror; Hotel: to {x:84} [type=tween duration=5 delay=0 ease=[0.44, 0, 0.56, 1]] mirror; Hot air balloon + jotti: to {x:16, y:-24} [type=tween duration=3.5 delay=0 ease=[0.44, 0, 0.56, 1]] mirror; The moon: to {rotate:10} [type=tween duration=3 delay=0 ease=[0, 0, 1, 1]] mirror; Hills: to {y:18} [type=tween duration=5.6 delay=0 ease=[0, 0, 1, 1]] mirror; Tree (left side) : to {x:-33} [type=tween duration=4 delay=0 ease=[0.44, 0, 0.56, 1]] mirror; Tree (right side) (desktop): to {x:33} [type=tween duration=4 delay=0 ease=[0.44, 0, 0.56, 1]] mirror; Shiva: to {y:-10} [type=tween duration=4 delay=0 ease=[0.44, 0, 0.56, 1]] mirror; Leaves - Right: to {y:14} [type=tween duration=4 delay=0 ease=[0.44, 0, 0.56, 1]] mirror; Leaves - Left: to {y:14} [type=tween duration=4 delay=0 ease=[0.44, 0, 0.56, 1]] mirror; Big leaves - R: to {y:-10} [type=tween duration=4 delay=0 ease=[0.44, 0, 0.56, 1]] mirror; Big leaves - L: to {y:-10} [type=tween duration=4 delay=0 ease=[0.44, 0, 0.56, 1]] mirror
- **Sticky layers**: Music (Desktop: top 10px, z 10); Watermark (Desktop: top 130px, z 10); Watermark (Desktop: top 130px, z 10); Watermark (Desktop: top 10px, z 10); Watermark (Desktop: top 150px, z 10); Watermark (Desktop: top 150px, z 10); Watermark (Desktop: top 150px, z 10); Watermark (Desktop: top 150px, z 10); Watermark (Desktop: top 100px, z 10); Watermark (Desktop: top 100px, z 10); Buy button stack (Desktop: top 0px, z 10)
- **transformTemplate**: 2 layers use `translateX(-50%)`-style centring (Om , Shiva)
- **Inside components**:
  - CTA: scroll-transform (trigger=onScroll, viewportThreshold=None): @start {rotate:1002} -> @start {identity}; loop: to {rotate:365} [type=tween duration=10 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True (×2) | transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'} (×2) | transformTemplate: {'$ref': 'transformTemplate2', '$expr': '(_,t)=>`translate(-50%, -50%) ${t}`'} (×1) | transformTemplate: {'$ref': 'transformTemplate3', '$expr': '(_,t)=>`translateY(-50%) ${t}`'} (×1)
  - CTA 2: scroll-transform (trigger=onScroll, viewportThreshold=None): @start {rotate:1002} -> @start {identity}; loop: to {rotate:365} [type=tween duration=10 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True (×1) | transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateY(-50%) ${t}`'} (×1)
  - CTA 3: scroll-transform (trigger=onScroll, viewportThreshold=None): @start {rotate:1002} -> @start {identity}; loop: to {rotate:365} [type=tween duration=10 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True (×1) | transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateY(-50%) ${t}`'} (×1)
  - Watermark: in-view: enter {opacity:0} -> visible [type=spring duration=1 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0 (×1)
  - Event Card 2: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateY(-50%) ${t}`'} (×1)

## Code components (original source saved)

- **Audio** (`../../framer-source/src/SlideShow/framerusercontent.com/modules/NRKVbMFYrBaqL0rx532t/o1XmI0MqgEIlgDIKXNDR/Audio.js`): Framer's stock Audio player (default-utils). Renders a <div> (background colour, padding, radius) containing `<audio class='framer-audio' preload='metadata' loop>` and a 16px play/pause SVG icon (no track/time in these templates: showTrack=false, showTime=false). Starts paused (`playing:false`; autoplay is blocked anyway); clicking the icon toggles `audio.play()`/`pause()`; `pauseOnExit:true` pauses it when the player scrolls out of view (the player sits in a sticky 'Music' frame so it stays in view); `onPlayGlobalPauseOption` 'continue'. Rebuild: a fixed round button toggling a looping <audio>.
- **Slideshow** (`../../framer-source/src/SlideShow/framerusercontent.com/modules/zvkTOpMSuRzRhLzZZIwG/vzgdvq3ezmf3RWurtT17/SlideShow.js`): Framer's stock Slideshow (v2) code component: infinite looping carousel of slot children with autoplay every `intervalControl` seconds, spring transition (`transitionControl`), optional drag, arrows (arrowOptions), progress dots (progressOptions), fade/clipping (fadeOptions), 3D effects (effectsOptions: scale/rotate/opacity/perspective for non-active slides), pauses when off-screen unless playOffscreen. Rebuild: Embla/Swiper/Keen with loop+autoplay, or a small custom Motion carousel.
- **withoutFramerBadge** (`../../framer-source/src/Badge/framerusercontent.com/modules/VYwjUw0JbT5Xc6oJafh8/AoLWWVDKeyme3FruyPQ5/Badge.js`): `withoutFramerBadge` code override: injects CSS hiding the 'Made in Framer' badge. Not needed in a rebuild.
- **Countdown** (`../../framer-source/src/SlideShow/framerusercontent.com/modules/YA3iK3Afo27kYzYjpTSi/LbfyNKjmoEsUNmmvdFOc/Countdown.js`): Benjamin den Boer's Countdown. `difference = new Date(date).setUTCHours(pickTime) - now`; re-renders every second (setTimeout aligned to the next whole second); renders `<p>` with days/hours/minutes(/seconds) and either ':' separators (labelType=true) or custom labels D/H/M/S (labelType=false) coloured with labelColor; tabular-nums; when the date has passed it renders the literal string `00:00:00:00`. Hidden (visibility) until first client render.
- **Smooth Scroll** (`../../framer-source/src/SmoothScroll_Prod/framerusercontent.com/modules/Yppqt3Cs3Y8TZqvASnXl/PGrowqBrgWCViHduGfsA/SmoothScroll_Prod.js`): Framer-University 'Smooth Scroll' code component. Instantiates Lenis 1.1.9 (`new Lenis({duration: intensity/10})`, so intensity 10 -> duration 1.0s), drives it with a requestAnimationFrame loop, scrolls to top on mount, stops Lenis when any element has `data-frameruni-stop-scroll` or <html> has overflow:hidden (MutationObserver), adds `data-lenis-prevent` to every element with overflow:auto, and hijacks same-page #anchor links to `lenis.scrollTo(hash, {offset: -scrollMarginTop})`. Injects CSS: `html.lenis{height:auto}`, `.lenis.lenis-smooth{scroll-behavior:auto!important}`, `.lenis.lenis-stopped{overflow:hidden}`. Rebuild: `new Lenis({ duration: 1 })` + rAF loop (or lenis/react).
  - instance Smooth Scroll “Smooth Scroll”: {"Intensity (intensity)": 30}
  - instance Audio “Add your music file”: {"Player (background)": "rgba(171, 149, 70, 0.9)", "borderRadius": 8, "bottomLeftRadius": 8, "bottomRightRadius": 8, "Font (font)": {}, "gap": 15, "isMixedBorderRadius": false, "Loop (loop)": true, "padding": 14, "paddingBottom": 14, "paddingLeft": 14, "paddingPerSide": false, "paddingRight": 14, "paddingTop": 14, "On Leave (pauseOnExit)": true, "Playing (playing)": false, "Progress (progress)": 0, "Progress (progressColor)": "rgb(255, 255, 255)", "Play/Pause (showPlayPause)": true, "Time (showTime)": false, "Track (showTrack)": false, "srcFile": "https://framerusercontent.com/assets/q8x7MYVF61gOLfkcxdG7dlXjxw.mp3", "Source (srcType)": "Upload", "srcUrl": "https://assets.mixkit.co/music/prev
  - instance Countdown “Countdown”: {"color": "rgb(68, 19, 155)", "Date (date)": "2026-03-10T00:00:00.000Z", "Style (displayProps)": {"dayLabel": "D", "digitCount": false, "hourLabel": "H", "labelSpace": true, "labelType": false, "minuteLabel": "M", "numberSpace": false, "secondLabel": "S", "showHours": true, "showMinutes": true, "showSeconds": false, "tabularFont": true}, "font": {"fontFamily": "\"Cormorant Upright\", \"Cormorant Upright Placeholder\", serif", "fontSize": "34px", "fontStyle": "normal", "fontWeight": 500, "letterSpacing": "0em", "lineHeight": "1em"}, "Label (labelColor)": "rgb(68, 19, 155)", "UTC (pickTime)": 0}
  - instance Slideshow “Slideshow” in Pendant: {"Align (alignment)": "center", "Arrows (arrowOptions)": {"arrowFill": "rgba(0, 0, 0, 0.2)", "arrowGap": 16, "arrowPadding": -86, "arrowPaddingBottom": 0, "arrowPaddingLeft": 0, "arrowPaddingRight": 0, "arrowPaddingTop": 0, "arrowPosition": "bottom-mid", "arrowRadius": 40, "arrowShouldFadeIn": false, "arrowShouldSpace": false, "arrowSize": 40, "showMouseControls": false}, "Auto Play (autoPlayControl)": true, "Radius (borderRadius)": 300, "Direction (direction)": "left", "Draggable (dragControl)": true, "Effects (effectsOptions)": {"effectsHover": true, "effectsOpacity": 1, "effectsPerspective": 1200, "effectsRotate": 0, "effectsScale": 1, "playOffscreen": false}, "Clipping (fadeOptions)": {"

## Reusable components (Framer module → role)

| component | kind | module (shared across templates if same id) | editable props |
|---|---|---|---|
| withoutFramerUI | code | `ARSCASCs3P87M8ILZHgl/N7RR1xOegaoAjsjuts7D/Combines.js` |  |
| CTA | generated | `bwVDTxuBSmffXptcChRc/CXJtMSGOQEFShKBdkusD/GIpJshyu2.js` | Location |
| CTA 2 | generated | `CmKxT0DaxzhbLgJY2wAL/H2fgcZoxQOnYI2vo6MxD/zGcOoJ4TF.js` | WhatsApp |
| Couple's names 2 | generated | `CnBJCRh4y62r4xwm4BFt/g9wEad5QhuKhzioyLrrq/A0vD4GNIg.js` | Name 1, Name 2 |
| Bride and Groom's Names | generated | `huvah29N4LJKvjIGNw7z/jex59MKsdB993grhxxSW/lc2fnjqyN.js` | Name 1, Name 2 |
| Thing to know - Info | generated | `j17ZvLEuUOLpG3DscbGt/0RwGY2bVMiVMbaDaXheE/JzSnxiEfg.js` | Icon, Title, Info |
| Mantra | generated | `l4GVhsnZIPJbWHE7DR9f/R76Ug8DBmfG0wgn7XIgS/fJW8kJ0eZ.js` | Mantra |
| Audio | code | `NRKVbMFYrBaqL0rx532t/o1XmI0MqgEIlgDIKXNDR/Audio.js` | Source,  ,  , Playing, Loop, Progress, volume, Progress, Track, Player, Font, gap, Play/Pause, Track, Time, On Leave, On Play, onPlay, onPause, onEnd, onTimeUpdate |
| CTA 3 | generated | `QurFyIH2jeyo9gQomiFv/hE1Sj9euL7rgFjE3OlHa/XR3AGVIPl.js` | Link |
| Pendant | generated | `rQN9pigkb2gJMTiTcq5I/zCKLRgHUQqmikYXGCRc0/EbleDXkVB.js` |  |
| Slideshow | code | `zvkTOpMSuRzRhLzZZIwG/vzgdvq3ezmf3RWurtT17/SlideShow.js` | Content, Direction, Auto Play, Interval, Draggable, Current, Effects, Align, Items, Gap, Padding, Radius, Transition, Clipping, Arrows, Dots |
| Couple's message | generated | `ul9CnOUu4Qphpg1PHT9a/rxctZzwM0lV1kz1bE8rq/CWUYi2ik8.js` | Message |
| withoutFramerBadge | code | `VYwjUw0JbT5Xc6oJafh8/AoLWWVDKeyme3FruyPQ5/Badge.js` |  |
| Countdown | code | `YA3iK3Afo27kYzYjpTSi/LbfyNKjmoEsUNmmvdFOc/Countdown.js` | Date, UTC, Style, font, color, Label, onComplete |
| Smooth Scroll | code | `Yppqt3Cs3Y8TZqvASnXl/PGrowqBrgWCViHduGfsA/SmoothScroll_Prod.js` | Intensity |
| Family names 2 | generated | `YTw2HfXl7b7Y5rMmTIDp/GyCgOFEhbuQp9XA8xWiD/ZtWvFM0rV.js` | Relation, Parents |
| Family message | generated | `zQJKH5huCwuSd6zURpGZ/VBgAy4i05bhLEkFSXXEz/ewDP9LSUQ.js` | Message |
| Family names | generated | `#framer/local/canvasComponent/g8IzCUhnO/g8IzCUhnO.js` | Blessing of, Grandparents, Parents |
| Watermark | generated | `#framer/local/canvasComponent/KHQgVYK_f/KHQgVYK_f.js` |  |
| Floating button | generated | `#framer/local/canvasComponent/LpQMHSxlP/LpQMHSxlP.js` | Link |
| Event Card 2 | generated | `#framer/local/canvasComponent/qwfLMyoac/qwfLMyoac.js` | Image, Event, Date, Venue, Time |
| sharedStyle | generated | `UiN86NjWbCSpc3kmTlUm/q1Spmxhobal2KBAZJjls/Yt_9XCLfK.js` |  |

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
- [ ] **Buy button stack / Floating button** (fixed “Buy Now | INR 3999” pill → https://rzp.io/rzp/mountain)
- [ ] `Trans` transparent PNG overlays inside watermark frames (phone only)
- [ ] `withoutFramerUI` / `withoutFramerBadge` code overrides (Framer badge/editor-bar hiding)
- [ ] Placeholder links (`https://wa.me/91XXXXXXXXXX`, `missingpiecedesign.com`, empty map links) → replace with real data
- [ ] Analytics (GA4 G-VCMPQ02N6E, Contentsquare, Pixelflow, events.framer.com)
