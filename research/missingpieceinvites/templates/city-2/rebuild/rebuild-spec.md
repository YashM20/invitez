# City 2 — rebuild spec

Demo https://www.missingpieceinvites.com/demos/city-2 · price INR 3999 · checkout https://rzp.io/rzp/city2

Companion files: `layer-tree.md/json` (every layer with geometry + authored CSS), `animations.json` (every motion value), `template-data.json` (editable content), `../assets-manifest.json`, original Framer sources in `../../../framer-source/src/` (page component: `../../framer-source/src/rnnTUOxVq8PHuNJnW02Z-QNi-QQMH82osuPTQxAKcn0/framerusercontent.com/modules/3rO98hA3zNhU2UJEsoQr/Xcxex6Q1XdYprUuPORAw/p2XfxrXvx.js`).

## Overview

Re-skin of **City** (same components, copy and music) with a cinematic, oil-painted bookend: a sunset Rajasthani palace hero where a teal vintage Mercedes with a "SAVE THE DATE" plate drives in, and a starry-night footer where the same car arrives at the lit palace. Event cards are text-only cartouches (no per-event paintings). Mobile 12,983px / desktop 11,288px. Full teardown: `../analysis.md`.

## How the page is built (layering model)

- Overlay anchors (`Buy button stack`, 5 `Watermark`s, `Music` with the orange City-style Audio toggle) then two frames both named `Section 1` (a 100vh **hero** and the long invite/events block), `Section 2` (lilac), `Section 3` (olive), `Footer`.
- **Hero** (100vh): `SKY` painting fills the frame; `Couple's names 3` (ABHISHEK / WEDS / KANIKA, internal appear rotate 12–15°/-10°, y 400 → 0, spring 5.2s bounce 0.2); the **CAR** layer is the star: on load it drives in from `x:-920, y:340, scale:2` to rest with a physical spring (`stiffness 70, damping 53, mass 1.6`), and as you scroll the hero away a scroll transform (`viewportThreshold 0.5`) moves it to `x:911, y:-16, scale:0.2` — it drives off into the distance. Centred with `translateX(-50%)`.
- **Invite/events block** (`Section 1` #2, background `Content` PNG): Mantra, Ganesha, family names, `Join us` (text component centred with `translate(-50%,-50%)`), names, 6 `Event Card`s (same Event Card module as City/Ayodhya; Cover image unused → text-only cards), `CTA - Location` (sticky top 10px, scroll transform y 0→80) whose ring Button links to the typo domain `https://missingpiecevites.com`.
- **Section 2 / 3** identical to City (vintage-car breakers, Mirror + Slideshow, RSVP scroll transform y→600, Things to know, Instagram y→700).
- **Footer**: `SKY` (night) + `CAR` with an **in-view entrance**: from `scale 0.13, x 560, y -100` to rest on a very heavy spring (`stiffness 34, damping 103, mass 14.1`, threshold 0.5, replays on re-entry) — the car slowly rolls in from the horizon. Countdown in cream `rgb(243,236,186)`.

## Gotchas

- The "drive-in / drive-away" pair is the only bespoke motion; everything else is City's component set — build City first and theme it.
- Mass/stiffness springs (not duration/bounce) here: port them verbatim to Motion (`{type:'spring', stiffness:70, damping:53, mass:1.6}`).


## Breakpoints

| name | media | Framer class |
|---|---|---|
| Phone | `(max-width: 809.98px)` | `.framer-v-5yvtkz` |
| Tablet | `(min-width: 810px) and (max-width: 1199.98px)` | `.framer-v-17nwvis` |
| Desktop | `(min-width: 1200px)` | `.framer-v-140rle5` |

Framer authors the page at Desktop width (1200 base frame, max-width containers) and overrides per breakpoint; mobile (Phone ≤809.98px) is the primary experience for guests (WhatsApp links).

## Typography tokens (measured on text layers, page + component internals)

**mobile**

| family | size | weight | line-height | letter-spacing | colour | transform | uses | example |
|---|---|---|---|---|---|---|---|---|
| Cormorant Upright | 20px | 400 | 20px | -1px | #f3ecba | none | 4 | You to join us in the wedding celebratio |
| Cormorant | 17px | 400 | 17px | normal | #45a086 | none | 3 | Friday, March 9th 2026 |
| Yaldevi | 15px | 400 | 18px | normal | #696b36 | none | 2 | To help you feel at ease and enjoy every |
| Cormorant Upright | 20px | 400 | 20px | -0.6px | #f3ecba | none | 2 | With the heavenly blessings of |
| Cormorant Upright | 20px | 400 | 30px | -0.6px | #f3ecba | none | 2 | —— |
| Cormorant Infant | 80px | 400 | 96px | normal | #f3ecba | none | 1 | INVITE |
| Aboreto | 21px | 400 | 25.2px | normal | #fbede2 | none | 1 | meet the |
| Aboreto | 45px | 400 | 54px | normal | #fbede2 | none | 1 | bride and groom |
| Aboreto | 50px | 400 | 60px | normal | #696b36 | none | 1 | Things to know |
| Cormorant Upright | 53px | 400 | 53.053px | normal | #f3ecba | none | 1 | The countdown begins |
| Aboreto | 40px | 400 | 48px | normal | #696b36 | none | 1 | Hashtag |
| Gotu | 15px | 400 | 22.5px | normal | #f3ecba | none | 1 | ॐ श्री गणेशाय नम |
| Aboreto | 28px | 400 | 42px | normal | #45a086 | none | 1 | Mehendi |
| Cormorant | 13px | 700 | 13px | normal | #e6d3ff | none | 1 | See the route |
| Yaldevi | 20px | 400 | 26px | normal | #fbede2 | none | 1 | We are both so delighted that you are ab |
| Aboreto | 50px | 400 | 57.87px | normal | #dcdda6 | none | 1 | See the route |
| Yaldevi | 20px | 400 | 24px | normal | #dadca3 | none | 1 | Click to open the map |
| Aboreto | 70px | 400 | 81.018px | normal | #696b36 | none | 1 | Follow |

**desktop**

| family | size | weight | line-height | letter-spacing | colour | transform | uses | example |
|---|---|---|---|---|---|---|---|---|
| Cormorant Upright | 30px | 400 | 30px | -1.5px | #f3ecba | none | 4 | You to join us in the wedding celebratio |
| Cormorant | 14px | 400 | 14px | normal | #45a086 | none | 3 | Friday, March 9th 2026 |
| Yaldevi | 20px | 400 | 24px | normal | #696b36 | none | 2 | To help you feel at ease and enjoy every |
| Cormorant Upright | 30px | 400 | 30px | -0.9px | #f3ecba | none | 2 | With the heavenly blessings of |
| Cormorant Upright | 30px | 400 | 45px | -0.9px | #f3ecba | none | 2 | —— |
| Cormorant Infant | 100px | 400 | 70px | normal | #f3ecba | none | 1 | INVITE |
| Aboreto | 30px | 400 | 36px | normal | #fbede2 | none | 1 | meet the |
| Aboreto | 70px | 400 | 84px | normal | #fbede2 | none | 1 | bride and groom |
| Aboreto | 70px | 400 | 84px | normal | #696b36 | none | 1 | Things to know |
| Cormorant Upright | 40px | 400 | 40.04px | normal | #f3ecba | none | 1 | The countdown begins |
| Aboreto | 32px | 400 | 38.4px | normal | #696b36 | none | 1 | Hashtag |
| Yaldevi | 12px | 400 | 14.4px | normal | #696b36 | none | 1 | While posting photos on social media ple |
| Gotu | 15px | 400 | 22.5px | normal | #f3ecba | none | 1 | ॐ श्री गणेशाय नम |
| Aboreto | 30px | 400 | 45px | normal | #45a086 | none | 1 | Mehendi |
| Cormorant | 14px | 700 | 14px | normal | #e6d3ff | none | 1 | See the route |
| Yaldevi | 20px | 400 | 26px | normal | #fbede2 | none | 1 | We are both so delighted that you are ab |
| Aboreto | 70px | 400 | 81.018px | normal | #dcdda6 | none | 1 | See the route |
| Yaldevi | 20px | 400 | 24px | normal | #dadca3 | none | 1 | Click to open the map |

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
| text | `#f3ecba` | 88 |
| text | `#696b36` | 44 |
| text | `#fbede2` | 38 |
| text | `#45a086` | 32 |
| text | `#000000` | 14 |
| text | `#dcdda6` | 10 |
| text | `#e6d3ff` | 4 |
| text | `#ffffff` | 4 |
| text | `#dadca3` | 2 |
| bg | `#ffffff@0.73` | 2 |
| bg | `#000000` | 2 |
| bg | `#7b8eaa` | 1 |
| bg | `#ffffff` | 1 |
| css-bg | `#ffffff` | 1 |
| css-bg | `#7b8eaa` | 1 |

Illustration palette (screenshot quantisation): `#47a186` 25%, `#bcc26b` 25%, `#cfb8a8` 18%, `#dfdea7` 11%, `#3a363a` 11%, `#80867d` 5%, `#97a2a2` 2%, `#6fad84` 0%

## Section-by-section

### 1. Buy button stack  _(demo-only)_

- layer `.framer-146lrw8` · mobile box 0,620 390×1 · desktop box 0,0 1440×1
- authored css: Desktop: align-items:center; bottom:10px; display:flex; flex:none; flex-direction:row; gap:10px; height:1px; justify-content:center; overflow:visible; padding:0px; position:sticky; top:0px; width:100%; z-index:10 | Tablet: top:650px | Phone: top:620px
- components:
  - Floating button “Floating button” [Variant 1]: Link=https://rzp.io/rzp/city2
- sticky: Buy button stack sticky top 0px z 10 (Desktop)
- motion (2 layers):
  - ×1 in-view: enter {opacity:0} -> visible [type=spring duration=3 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
  - ×1 in-view: enter {opacity:0} -> visible [type=spring duration=1 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0

### 2. Watermark ×5 (first shown)  _(demo-only)_

- layer `.framer-gmkspj` · mobile box 0,10 390×1 · desktop box 0,130 1440×1
- authored css: Desktop: align-items:center; bottom:0px; display:flex; flex:none; flex-direction:row; gap:0px; height:1px; justify-content:center; overflow:visible; padding:0px; position:sticky; top:130px; width:100%; z-index:10 | Tablet: top:50px | Phone: gap:10px; top:10px
- components:
  - Watermark “Watermark”
- assets (1):
  - `assets/images/CrkrJDdeoM65OHFWoOmjt0Jln9Y.png` — Trans (hidden on Desktop,Tablet)
- sticky: Watermark sticky top 130px z 10 (Desktop)
- motion (1 layers):
  - ×1 in-view: enter {opacity:0} -> visible [type=spring duration=3 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0

### 3. Music

- layer `.framer-1nkq9it` · mobile box 195,620 1×1 · desktop box 720,10 1×1
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:row; gap:0px; height:1px; justify-content:center; overflow:visible; padding:0px; position:sticky; top:10px; width:min-content; z-index:10 | Phone: top:620px
- components:
  - Audio “Add your music file”: Player=rgb(248, 104, 0); borderRadius=8; bottomLeftRadius=8; bottomRightRadius=8; gap=15; isMixedBorderRadius=False; Loop=True; padding=14; paddingBottom=14; paddingLeft=14; paddingPerSide=False; paddingRight=14; paddingTop=14; On Leave=True; Playing=True; Progress=rgb(255, 255, 255); Play/Pause=Tru
- sticky: Music sticky top 10px z 10 (Desktop)
- motion (1 layers):
  - ×1 loop: to {scale:1.1} [type=spring duration=1 bounce=0.15 delay=0] repeatType=mirror repeatDelay=0 pauseOffscreen=False

### 4. Section 1

- layer `.framer-z0we0n` · mobile box 0,7 390×844 · desktop box 0,6 1440×900
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:10px; height:100vh; justify-content:flex-start; overflow:visible; padding:0px; position:relative; width:100% | Phone: padding:0px 0px 150px 0px
- components:
  - Couple's names 3 “Couple's names 3” [Desktop]: Name 2=KANIKA; Name 1=ABHISHEK
- assets (1):
  - `assets/images/fLGamlH2btcCdaNTj1Bd4kvcjXQ.png` — SKY
- motion (3 layers):
  - ×1 appear(on load, optimized): {scale:2, x:-920, y:340} -> {identity} [type=spring delay=0 stiffness=70 damping=53 mass=1.6]
  - ×1 scroll-transform (trigger=onScrollTarget, viewportThreshold=0.5): @start {identity} -> @ref {scale:0.2, x:911, y:-16}
  - ×1 transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}

### 5. Section 1

- layer `.framer-1ij93pv` · mobile box 0,851 390×5484 · desktop box 0,906 1440×4475
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:10px; height:min-content; justify-content:flex-start; overflow:visible; padding:0px; position:relative; width:100% | Phone: padding:0px 0px 150px 0px
- text: “INVITE”
- components:
  - Mantra 2 “Mantra 2”: Mantra=ॐ श्री गणेशाय नम
  - Groom's family names “Groom's family names” [Desktop]: Grandparents=Smt. Lata Devi & Sm. Kamal Kapoor; Blessing of=With the heavenly blessings of ; Parents=Mrs. Reena & Mr. Rajiv Kapoor
  - Join us “Join us” [Desktop]: Join us=You to join us in the wedding celebrations of
  - Bride & Groom “Bride & Groom” [Desktop]: Name 2=Kanika; Name 1=Abhishek
  - Bride's family names “Bride's family names” [Desktop]: Parents=Mrs. Shalini & Mr. Aakash Mittal,; Relation=Daughter of
  - Event Card “Card 1” [Event Card - Desktop]: Event=Mehendi; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Rambagh, Jaipur
  - Event Card “Card 2” [Event Card - Desktop]: Event=Haldi; Time=6pm Onwards; Date=Friday, March 10th 2026; Venue=Rambagh, Jaipur
  - Event Card “Card 3” [Event Card - Desktop]: Event=Cocktail; Time=6pm Onwards; Date=Friday, March 10th 2026; Venue=Rambagh, Jaipur
  - Event Card “Card 4” [Event Card - Desktop]: Event=Engagement; Time=6pm Onwards; Date=Friday, March 11th 2026; Venue=Rambagh, Jaipur
  - Event Card “Card 5” [Event Card - Desktop]: Event=Shaadi; Time=6pm Onwards; Date=Friday, March 12th 2026; Venue=Rambagh, Jaipur
  - Event Card “Card 6” [Event Card - Desktop]: Event=Reception; Time=6pm Onwards; Date=Friday, March 17th 2026; Venue=Rambagh, Jaipur
  - CTA - 1 “CTA - Maps” [Desktop]
  - Button “Button” [Section 1]: Link=https://missingpiecevites.com
- assets (2):
  - `assets/images/Wp2k3wbpGde7a6Jnyh7KtVOAgR0.png` — Content
  - `assets/images/tjsmDC8g305SmMs98B3ABqR5QE.png` — Ganesha ji
- sticky: CTA - Location sticky top 10px z 2 (Desktop); 1xd5ngg sticky top 50px z 2 (Phone)
- motion (1 layers):
  - ×1 scroll-transform (trigger=onScrollTarget, viewportThreshold=1): @start {identity} -> @ref {y:80}

### 6. Section 2

- layer `.framer-44s8bm` · mobile box 0,6335 390×2755 · desktop box 0,5381 1440×3252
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

### 7. Section 3

- layer `.framer-1vpz21r` · mobile box 0,9090 390×2965 · desktop box 0,8633 1440×1755
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:10px; height:min-content; justify-content:flex-start; overflow:visible; padding:0px 0px 302px 0px; position:relative; width:100%; z-index:3 | Tablet: height:2268px
- text: “Things to know” · “To help you feel at ease and enjoy every moment of the celebrations, we’ve gathered a few thoughtful details we’d love for you to know before the big day.”
- components:
  - Thing to know - Info “Hashtag” [Desktop]: Info=While posting photos on social media please use the hashtag - #abkan; Title=Hashtag; Icon=assets/images/5y8vl5sZQRnq3EHTA5uUoYOFwI.png
  - Thing to know - Info “Weather” [Desktop]: Info=It will be mostly sunny with temperature reaching up to 28 degrees at the venue; Title=Weather; Icon=assets/images/ySjcx5lvJ1tclhTZAudrTerk.png
  - Thing to know - Info “Staff” [Desktop]: Info=We recommend the nearby hotel called Bhola Bhawan near the venue for the staff members; Title=Staff; Icon=assets/images/fYRKGxDRZ6jYoWaWFqoL0kvBV2M.png
  - Thing to know - Info “Parking” [Desktop]: Info=Valet parking for all our guests will be available at the venue; Title=Parking; Icon=assets/images/a6hem7eXgySxttf4hkfazX1KQg.png
  - CTA - 3 “CTA - Instagram” [Desktop]
  - Button “Button” [Section 3]: Link=https://missingpieceinvites.com
- assets (2):
  - `assets/images/munXckNtNDlAiOMLLgrVsV1o.png` — Section 3
  - `assets/images/O07fRruEj5em3moPWz2blxIGqRI.png` — Vintage car
- sticky: CTA - Instagram sticky top 10px z 1 (Desktop); Stack sticky top 10px z - (Phone); Button sticky top 10px z - (Phone)
- motion (2 layers):
  - ×1 transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
  - ×1 scroll-transform (trigger=onScrollTarget, viewportThreshold=0): @start {identity} -> @ref {y:700}

### 8. Footer

- layer `.framer-1xe1t5k` · mobile box 0,12055 390×928 · desktop box 0,10388 1440×900
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:10px; height:min-content; justify-content:flex-start; overflow:visible; padding:0px; position:relative; width:100%; z-index:3 | Phone: z-index:4
- text: “The countdown begins”
- components:
  - Countdown “Countdown”: color=rgb(243, 236, 186); Date=2026-03-10T00:00:00.000Z; Label=rgb(243, 236, 186); UTC=0
- assets (2):
  - `assets/images/SSy3qmt0CmquDCHvdD4yQabgeMI.png` — CAR
  - `assets/images/EdGEU12grE10PHMcGr2JDkUcYU.png` — SKY
- motion (2 layers):
  - ×1 in-view: enter {scale:0.13, x:560, y:-100} -> visible [type=spring delay=0 stiffness=34 damping=103 mass=14.1]; exit {scale:0.13, x:560, y:-100}; once=False threshold=0.5
  - ×1 transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}

## Animation spec (exact Framer values)

Framer springs are `{type:'spring', duration, bounce}` — in Motion use the same keys (`transition={{ type: 'spring', duration: 5.2, bounce: 0.2 }}`); in GSAP approximate with `ease: 'elastic.out(1, 0.9)'`/`power3.out` over the same duration.

- **On-load appear**: 1 layers. Distinct configs:
  - ×1 appear(on load, optimized): {scale:2, x:-920, y:340} -> {identity} [type=spring delay=0 stiffness=70 damping=53 mass=1.6]
- **In-view reveals**: 8 layers. Distinct:
  - ×6 enter {opacity:0} [type=spring duration=3 bounce=0.2 delay=0] exit {opacity:0} once=False threshold=0
  - ×1 enter {opacity:0} [type=spring duration=1 bounce=0.2 delay=0] exit {opacity:0} once=False threshold=0
  - ×1 enter {scale:0.13, x:560, y:-100} [type=spring delay=0 stiffness=34 damping=103 mass=14.1] exit {scale:0.13, x:560, y:-100} once=False threshold=0.5
- **Parallax**: 0 layers; speeds  (observed dTy/dScroll ≈ 1 − speed/100).
- **Scroll transforms**: 4:
  - CAR: appear(on load, optimized): {scale:2, x:-920, y:340} -> {identity} [type=spring delay=0 stiffness=70 damping=53 mass=1.6]; scroll-transform (trigger=onScrollTarget, viewportThreshold=0.5): @start {identity} -> @ref {scale:0.2, x:911, y:-16}; transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
  - CTA - Location: scroll-transform (trigger=onScrollTarget, viewportThreshold=1): @start {identity} -> @ref {y:80}
  - CTA - RSVP: scroll-transform (trigger=onScrollTarget, viewportThreshold=0): @start {identity} -> @ref {y:600}
  - CTA - Instagram: scroll-transform (trigger=onScrollTarget, viewportThreshold=0): @start {identity} -> @ref {y:700}
- **Loops**: Add your music file: to {scale:1.1} [type=spring duration=1 bounce=0.15 delay=0] mirror
- **Sticky layers**: Buy button stack (Desktop: top 0px, z 10); Watermark (Desktop: top 130px, z 10); Watermark (Desktop: top 130px, z 10); Watermark (Desktop: top 10px, z 10); Watermark (Desktop: top 100px, z 10); Watermark (Desktop: top 150px, z 10); Music (Desktop: top 10px, z 10); CTA - Location (Desktop: top 10px, z 2); 1xd5ngg (Phone: top 50px, z 2); CTA - RSVP (Desktop: top 10px, z 1); Stack (Desktop: top 10px, z 1); Button (Phone: top 10px, z None); CTA - Instagram (Desktop: top 10px, z 1); Stack (Phone: top 10px, z None)
- **transformTemplate**: 4 layers use `translateX(-50%)`-style centring (CAR, Vintage car)
- **Inside components**:
  - Button: loop: to {rotate:360, scale:1.1} [type=tween duration=1 delay=0 ease=[0, 0, 1, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=False (×1) | transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'} (×1)
  - Event Card: presence: {opacity:0.001} -> {identity} [type=spring duration=0.4 bounce=0.2 delay=0] (×1) | transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateY(-50%) ${t}`'} (×1)
  - Join us: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translate(-50%, -50%) ${t}`'} (×1)
  - Couple's names 3: appear(on load, optimized): {rotate:12, y:400} -> {identity} [type=spring duration=5.2 bounce=0.2 delay=0] (×1) | appear(on load, optimized): {rotate:15, y:400} -> {identity} [type=spring duration=5.2 bounce=0.2 delay=0] (×1) | appear(on load, optimized): {rotate:-10, y:400} -> {identity} [type=spring duration=5.2 bounce=0.2 delay=0] (×1)
  - Watermark: in-view: enter {opacity:0} -> visible [type=spring duration=1 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0 (×1)

## Code components (original source saved)

- **Slideshow** (`../../framer-source/src/SlideShow/framerusercontent.com/modules/zvkTOpMSuRzRhLzZZIwG/vzgdvq3ezmf3RWurtT17/SlideShow.js`): Framer's stock Slideshow (v2) code component: infinite looping carousel of slot children with autoplay every `intervalControl` seconds, spring transition (`transitionControl`), optional drag, arrows (arrowOptions), progress dots (progressOptions), fade/clipping (fadeOptions), 3D effects (effectsOptions: scale/rotate/opacity/perspective for non-active slides), pauses when off-screen unless playOffscreen. Rebuild: Embla/Swiper/Keen with loop+autoplay, or a small custom Motion carousel.
- **withoutFramerUI** (`../../framer-source/src/rnnTUOxVq8PHuNJnW02Z-QNi-QQMH82osuPTQxAKcn0/framerusercontent.com/modules/bf5QJqmnaoqAd0g5WCDp/4xSHUpcBVBhnTLj8WyYM/Combined.js`): `withoutFramerUI` code override (HOC): injects a <style> hiding `#__framer-badge-container` and the Framer editor bar. Not needed in a rebuild.
- **Audio** (`../../framer-source/src/SlideShow/framerusercontent.com/modules/NRKVbMFYrBaqL0rx532t/o1XmI0MqgEIlgDIKXNDR/Audio.js`): Framer's stock Audio player (default-utils). Renders a <div> (background colour, padding, radius) containing `<audio class='framer-audio' preload='metadata' loop>` and a 16px play/pause SVG icon (no track/time in these templates: showTrack=false, showTime=false). Starts paused (`playing:false`; autoplay is blocked anyway); clicking the icon toggles `audio.play()`/`pause()`; `pauseOnExit:true` pauses it when the player scrolls out of view (the player sits in a sticky 'Music' frame so it stays in view); `onPlayGlobalPauseOption` 'continue'. Rebuild: a fixed round button toggling a looping <audio>.
- **withoutFramerBadge** (`../../framer-source/src/Badge/framerusercontent.com/modules/VYwjUw0JbT5Xc6oJafh8/AoLWWVDKeyme3FruyPQ5/Badge.js`): `withoutFramerBadge` code override: injects CSS hiding the 'Made in Framer' badge. Not needed in a rebuild.
- **Countdown** (`../../framer-source/src/SlideShow/framerusercontent.com/modules/YA3iK3Afo27kYzYjpTSi/LbfyNKjmoEsUNmmvdFOc/Countdown.js`): Benjamin den Boer's Countdown. `difference = new Date(date).setUTCHours(pickTime) - now`; re-renders every second (setTimeout aligned to the next whole second); renders `<p>` with days/hours/minutes(/seconds) and either ':' separators (labelType=true) or custom labels D/H/M/S (labelType=false) coloured with labelColor; tabular-nums; when the date has passed it renders the literal string `00:00:00:00`. Hidden (visibility) until first client render.
- **Smooth Scroll** (`../../framer-source/src/SmoothScroll_Prod/framerusercontent.com/modules/Yppqt3Cs3Y8TZqvASnXl/PGrowqBrgWCViHduGfsA/SmoothScroll_Prod.js`): Framer-University 'Smooth Scroll' code component. Instantiates Lenis 1.1.9 (`new Lenis({duration: intensity/10})`, so intensity 10 -> duration 1.0s), drives it with a requestAnimationFrame loop, scrolls to top on mount, stops Lenis when any element has `data-frameruni-stop-scroll` or <html> has overflow:hidden (MutationObserver), adds `data-lenis-prevent` to every element with overflow:auto, and hijacks same-page #anchor links to `lenis.scrollTo(hash, {offset: -scrollMarginTop})`. Injects CSS: `html.lenis{height:auto}`, `.lenis.lenis-smooth{scroll-behavior:auto!important}`, `.lenis.lenis-stopped{overflow:hidden}`. Rebuild: `new Lenis({ duration: 1 })` + rAF loop (or lenis/react).
  - instance Smooth Scroll “Smooth Scroll”: {"Intensity (intensity)": 17}
  - instance Audio “Add your music file”: {"Player (background)": "rgb(248, 104, 0)", "borderRadius": 8, "bottomLeftRadius": 8, "bottomRightRadius": 8, "Font (font)": {}, "gap": 15, "isMixedBorderRadius": false, "Loop (loop)": true, "padding": 14, "paddingBottom": 14, "paddingLeft": 14, "paddingPerSide": false, "paddingRight": 14, "paddingTop": 14, "On Leave (pauseOnExit)": true, "Playing (playing)": true, "Progress (progress)": 0, "Progress (progressColor)": "rgb(255, 255, 255)", "Play/Pause (showPlayPause)": true, "Time (showTime)": false, "Track (showTrack)": false, "srcFile": "https://framerusercontent.com/assets/q8x7MYVF61gOLfkcxdG7dlXjxw.mp3", "Source (srcType)": "Upload", "srcUrl": "https://assets.mixkit.co/music/preview/mixk
  - instance Countdown “Countdown”: {"color": "rgb(243, 236, 186)", "Date (date)": "2026-03-10T00:00:00.000Z", "Style (displayProps)": {"dayLabel": "D", "digitCount": false, "hourLabel": "H", "labelSpace": true, "labelType": false, "minuteLabel": "M", "numberSpace": false, "secondLabel": "S", "showHours": true, "showMinutes": true, "showSeconds": false, "tabularFont": true}, "font": {"fontFamily": "\"Cormorant Upright\", \"Cormorant Upright Placeholder\", serif", "fontSize": "34px", "fontStyle": "normal", "fontWeight": 500, "letterSpacing": "0em", "lineHeight": "1em"}, "Label (labelColor)": "rgb(243, 236, 186)", "UTC (pickTime)": 0}
  - instance Slideshow “Slideshow” in Mirror: {"Align (alignment)": "center", "Arrows (arrowOptions)": {"arrowFill": "rgba(0, 0, 0, 0.2)", "arrowGap": 10, "arrowPadding": 20, "arrowPaddingBottom": 0, "arrowPaddingLeft": 0, "arrowPaddingRight": 0, "arrowPaddingTop": 0, "arrowPosition": "auto", "arrowRadius": 40, "arrowShouldFadeIn": false, "arrowShouldSpace": true, "arrowSize": 40, "showMouseControls": false}, "Auto Play (autoPlayControl)": true, "Radius (borderRadius)": 39, "Direction (direction)": "left", "Draggable (dragControl)": false, "Effects (effectsOptions)": {"effectsHover": true, "effectsOpacity": 1, "effectsPerspective": 1200, "effectsRotate": 0, "effectsScale": 1, "playOffscreen": false}, "Clipping (fadeOptions)": {"fadeAlph

## Reusable components (Framer module → role)

| component | kind | module (shared across templates if same id) | editable props |
|---|---|---|---|
| Button | generated | `3hGMPhPSvAu5LMALezCl/9zZ3pDSWm7qNhrDfaYFj/EZuXxhgL1.js` | Link |
| Mirror | generated | `5OyWF56VxJQYqiWTgnQa/HPcd19offGyWYNIkNlBx/a_Q6oz22n.js` |  |
| Slideshow | code | `zvkTOpMSuRzRhLzZZIwG/vzgdvq3ezmf3RWurtT17/SlideShow.js` | Content, Direction, Auto Play, Interval, Draggable, Current, Effects, Align, Items, Gap, Padding, Radius, Transition, Clipping, Arrows, Dots |
| Thing to know - Info | generated | `AuOiKIYLdchWvTD9o7K6/uED3qvESM3fH6ZdmeKGt/OsVK1nfP_.js` | Icon, Title, Info |
| withoutFramerUI | code | `bf5QJqmnaoqAd0g5WCDp/4xSHUpcBVBhnTLj8WyYM/Combined.js` |  |
| Mantra 2 | generated | `bNvHUyujm7kavkZtSLZ7/8cxxWwscg5H37hV8TVBZ/YR50a2vE3.js` | Mantra |
| Groom's family names | generated | `fpCxWPJUf0A1ig9Lm8PA/KcA0jJV2VFZ2ARAhQlHA/Xr_Hx494q.js` | Blessing of, Grandparents, Parents |
| Event Card | generated | `gjcUzREGaPh2jC43bgRS/ZZ17pH4mEDYYaN0XtEmB/WI5oxQl6s.js` | Event, Date, Venue, Time, Cover, Location |
| sharedStyle | generated | `oujaBZAKzhTq9rh4WOvX/AV2TFPAYsBDdiccRTHV8/LLOdYO6e3.js` |  |
| Couple's message | generated | `hdON2lKAKFiWmxNNc46b/GoWgjoNtpTr2dvMN08jV/EwMieS7LX.js` | Message |
| CTA - 1 | generated | `hnEEKf2QgtWvcvQOrCPy/EhWHJrIJj5O7KT8WG6l2/LaZ7mwlwJ.js` |  |
| Join us | generated | `iJHZkxiIuQMbeeGiDFEk/RQe783BDkZUQetGL9dio/QgMbyvyd3.js` | Join us |
| CTA - 3 | generated | `jsIPNRoNVDbm8lvr1IQM/4zdQjIMfq1T6ExQMwafb/uLaYJJx25.js` |  |
| Bride's family names | generated | `mATPsWM7ziU51gUFH98l/8CIiMIE96DgPzSizPILO/ATw0jP31y.js` | Relation, Parents |
| Audio | code | `NRKVbMFYrBaqL0rx532t/o1XmI0MqgEIlgDIKXNDR/Audio.js` | Source,  ,  , Playing, Loop, Progress, volume, Progress, Track, Player, Font, gap, Play/Pause, Track, Time, On Leave, On Play, onPlay, onPause, onEnd, onTimeUpdate |
| CTA - Instagram | generated | `qdDLNlYA1jYcqycfKg78/PZsmwJM9RYENv9mtSzmQ/zqB219G43.js` |  |
| CTA - 2 | generated | `CAYlJEtsdIJh39cSI95x/9npA7VwvCKleSurPfUCE/bMSELzOfJ.js` |  |
| Bride & Groom | generated | `rne62KFt1CUfJGZbVeaw/rbESGVHj3RSl7IcbSDf5/zy6YBh8Kk.js` | Name 1, Name 2 |
| withoutFramerBadge | code | `VYwjUw0JbT5Xc6oJafh8/AoLWWVDKeyme3FruyPQ5/Badge.js` |  |
| Countdown | code | `YA3iK3Afo27kYzYjpTSi/LbfyNKjmoEsUNmmvdFOc/Countdown.js` | Date, UTC, Style, font, color, Label, onComplete |
| Smooth Scroll | code | `Yppqt3Cs3Y8TZqvASnXl/PGrowqBrgWCViHduGfsA/SmoothScroll_Prod.js` | Intensity |
| Couple's names 3 | generated | `#framer/local/canvasComponent/k93GxDdn1/k93GxDdn1.js` | Name 1, Name 2 |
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

- [ ] **Watermark** layers (repeating “Missingpiece®” sticky overlays, in-view opacity fade) — 5 watermark frames
- [ ] **Buy button stack / Floating button** (fixed “Buy Now | INR 3999” pill → https://rzp.io/rzp/city2)
- [ ] `Trans` transparent PNG overlays inside watermark frames (phone only)
- [ ] `withoutFramerUI` / `withoutFramerBadge` code overrides (Framer badge/editor-bar hiding)
- [ ] Placeholder links (`https://wa.me/91XXXXXXXXXX`, `missingpiecedesign.com`, empty map links) → replace with real data
- [ ] Analytics (GA4 G-VCMPQ02N6E, Contentsquare, Pixelflow, events.framer.com)
