# City 3 — rebuild spec

Demo https://www.missingpieceinvites.com/demos/city-3 · price INR 3999 · checkout https://rzp.io/rzp/city3

Companion files: `layer-tree.md/json` (every layer with geometry + authored CSS), `animations.json` (every motion value), `template-data.json` (editable content), `../assets-manifest.json`, original Framer sources in `../../../framer-source/src/` (page component: `../../framer-source/src/Qd2i41PqrT_XtIGiEY9skDN8Rrz2cbsTqUA1pzR5m5Q/framerusercontent.com/modules/yvlGdmXuhr9Myuiy5rPG/gQ027VaWBmjjLOygNDmJ/Z3nUQBeos.js`).

## Overview

Mughal-miniature heritage-fort invite and the **original source of the City family** (its layer names/demo copy appear as leftovers in City/City 2): a sky-blue fort on a hill with falling rose petals, a botanical garden breaker, ochre parchment invite + events in gilded rococo frames, a white-sailed galleon that sails into each colour band, grey-marble "meet the couple" with a silver mirror slideshow, copper "things to know", navy footer. Mobile 15,300px / desktop 15,247px. Full teardown: `../analysis.md`.

## How the page is built (layering model)

- Overlay anchors: `Buy button stack`, 6 `Watermark`s, `Music` (sticky, pink Audio toggle). Then `Section 1` (hero + invite + events), `Section 2` (marble), `Section 3` (copper), `Footer` (navy).
- **Hero**: `Sky 1` (2490×1666) under `Sky 2` (2543×1692) — Sky 2 fades in over Sky 1 on load (`opacity 0.001 → 1`, spring 8.5s bounce 0) so the sky slowly changes colour; `Couple's names` (Abhishek / weds / Kanika, 1200px wide, centred with `translateX(-50%)`, parallax 50%); `Structure` = the fort painting (1469×3408) rising on load from `scale 1.5, y 1000` (Phone: `scale 1.8, y 600`) → rest, spring 5s bounce 0; inside it the **ParticlesBackground** canvas (60 rose petals desktop / 30 phone, speed 0.5, rotation 5°/s, density 3) which itself drops in from `y:-710` (spring 6s).
- **Invite + events** sit on an unnamed 1444×4489 parchment image fill: Mantra, Ganesha, `Family names` (blessing/grandparents/parents), `Join us 2`, `Couple's names 2`, `Family names 2` (relation/parents), 6 × `Event Card 4` (a different Event Card module from City's: image prop is called `Image`), `CTA - Location` (sticky, scroll transform y→770).
- **Ship** (one PNG per band: Section 2, Section 3, Footer): `scroll-transform` with trigger **onInView** from `scale 0.6, x 440, y -300` → rest (sails in from the top-right when the band enters) **plus** a gentle rocking loop `rotate 0 → 1°` (tween 1s, ease [0.44,0,0.56,1], mirror, paused off-screen), centred with `translateX(-50%)`.
- Section 2: `Couple's message 2`, `Mirror 2` (silver baroque frame + Slideshow), `CTA - RSVP` (scroll transform y→600). Section 3: 4 × `Thing to know - Info 2`, Instagram CTA (y→700). Footer: Countdown (white), `Family message 2`, self-promo credit "Get your wedding invite from missingpieceinvites.com".

## Gotchas

- Phone overrides: fort rise is stronger on phone (scale 1.8/y 600) and particle count halves (30) — keep both.
- Event venues in the demo are inconsistent (Goa/Mussoorie) — demo data, not a bug in the layout.
- Two canvas/animation-heavy layers (petals + long springs) — respect `prefers-reduced-motion` in a rebuild.


## Breakpoints

| name | media | Framer class |
|---|---|---|
| Phone | `(max-width: 809.98px)` | `.framer-v-geqafa` |
| Tablet | `(min-width: 810px) and (max-width: 1399.98px)` | `.framer-v-1epvglb` |
| Desktop | `(min-width: 1400px)` | `.framer-v-h384p3` |

Framer authors the page at Desktop width (1200 base frame, max-width containers) and overrides per breakpoint; mobile (Phone ≤809.98px) is the primary experience for guests (WhatsApp links).

## Typography tokens (measured on text layers, page + component internals)

**mobile**

| family | size | weight | line-height | letter-spacing | colour | transform | uses | example |
|---|---|---|---|---|---|---|---|---|
| Cormorant Upright | 20px | 400 | 20px | -1px | #000000 | none | 4 | You to join us in the wedding celebratio |
| Cormorant | 14px | 400 | 14px | normal | #000000 | none | 3 | Monday, 4th Feb 2026 |
| Yaldevi | 15px | 400 | 18px | normal | #ffffff | none | 2 | To help you feel at ease and enjoy every |
| Cormorant Upright | 14px | 400 | 16.8px | normal | #ffffff | none | 2 | © Missing Piece 2026 |
| Aboreto | 70px | 400 | 81.018px | normal | #ffffff | none | 2 | Follow |
| Yaldevi | 20px | 400 | 24px | normal | #ffffff | none | 2 | Click to open our Instagram page |
| Cormorant Upright | 20px | 400 | 20px | -0.6px | #000000 | none | 2 | With the heavenly blessings of |
| Cormorant Upright | 20px | 400 | 30px | -0.6px | #000000 | none | 2 | —— |
| Cormorant Infant | 80px | 400 | 96px | normal | #000000 | none | 1 | INVITE |
| Aboreto | 21px | 400 | 25.2px | normal | #ffffff | none | 1 | meet the |
| Aboreto | 45px | 400 | 54px | normal | #ffffff | none | 1 | bride and groom |
| Aboreto | 50px | 400 | 60px | normal | #ffffff | none | 1 | Things to know |
| Cormorant Upright | 53px | 400 | 53.053px | normal | #ffffff | none | 1 | The countdown begins |
| Aboreto | 40px | 400 | 48px | normal | #ffffff | none | 1 | Hashtag |
| Gotu | 15px | 400 | 22.5px | normal | #000000 | none | 1 | ॐ श्री गणेशाय नम |
| Yaldevi | 20px | 400 | 26px | normal | #ffffff | none | 1 | We are both so delighted that you will b |
| Aboreto | 50px | 400 | 57.87px | normal | #000000 | none | 1 | See the route |
| Yaldevi | 20px | 400 | 24px | normal | #000000 | none | 1 | Click to open the map |

**desktop**

| family | size | weight | line-height | letter-spacing | colour | transform | uses | example |
|---|---|---|---|---|---|---|---|---|
| Cormorant Upright | 30px | 400 | 30px | -1.5px | #000000 | none | 4 | You to join us in the wedding celebratio |
| Yaldevi | 20px | 400 | 24px | normal | #ffffff | none | 3 | To help you feel at ease and enjoy every |
| Cormorant | 14px | 400 | 14px | normal | #000000 | none | 3 | Monday, 4th Feb 2026 |
| Aboreto | 70px | 400 | 84px | normal | #ffffff | none | 2 | bride and groom |
| Cormorant Upright | 14px | 400 | 16.8px | normal | #ffffff | none | 2 | © Missing Piece 2026 |
| Aboreto | 70px | 400 | 81.018px | normal | #ffffff | none | 2 | Follow |
| Cormorant Upright | 30px | 400 | 30px | -0.9px | #000000 | none | 2 | With the heavenly blessings of |
| Cormorant Upright | 30px | 400 | 45px | -0.9px | #000000 | none | 2 | —— |
| Cormorant Infant | 100px | 400 | 70px | normal | #000000 | none | 1 | INVITE |
| Aboreto | 30px | 400 | 36px | normal | #ffffff | none | 1 | meet the |
| Cormorant Upright | 40px | 400 | 40.04px | normal | #ffffff | none | 1 | The countdown begins |
| Aboreto | 32px | 400 | 38.4px | normal | #ffffff | none | 1 | Hashtag |
| Yaldevi | 12px | 400 | 14.4px | normal | #ffffff | none | 1 | While posting photos on social media ple |
| Gotu | 15px | 400 | 22.5px | normal | #000000 | none | 1 | ॐ श्री गणेशाय नम |
| Yaldevi | 20px | 400 | 26px | normal | #ffffff | none | 1 | We are both so delighted that you will b |
| Aboreto | 70px | 400 | 81.018px | normal | #000000 | none | 1 | See the route |
| Yaldevi | 20px | 400 | 24px | normal | #000000 | none | 1 | Click to open the map |
| Cormorant Upright | 150px | 400 | 285.15px | normal | #000000 | none | 1 | Abhishek |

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
| text | `#000000` | 110 |
| text | `#ffffff` | 110 |
| text | `#dace9d` | 12 |
| text | `#e6d3ff` | 4 |
| bg | `#ffffff@0.73` | 2 |
| bg | `#000000` | 2 |
| bg | `#23718a` | 1 |
| bg | `#ffffff` | 1 |
| css-bg | `#ffffff` | 1 |
| css-bg | `#23718a` | 1 |

Illustration palette (screenshot quantisation): `#c28938` 18%, `#b07729` 17%, `#bdb299` 14%, `#6f5332` 14%, `#96886b` 10%, `#9a6228` 10%, `#422a1c` 9%, `#b39970` 6%

## Section-by-section

### 1. Buy button stack  _(demo-only)_

- layer `.framer-1iohd28` · mobile box 0,620 390×1 · desktop box 0,1 1440×1
- authored css: Desktop: align-items:center; bottom:10px; display:flex; flex:none; flex-direction:row; gap:10px; height:1px; justify-content:center; overflow:visible; padding:0px; position:sticky; top:0px; width:100%; z-index:10 | Tablet: top:650px | Phone: top:620px
- components:
  - Floating button “Floating button” [Variant 1]: Link=https://rzp.io/rzp/city3
- sticky: Buy button stack sticky top 0px z 10 (Desktop)
- motion (2 layers):
  - ×1 in-view: enter {opacity:0} -> visible [type=spring duration=3 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
  - ×1 in-view: enter {opacity:0} -> visible [type=spring duration=1 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0

### 2. Watermark ×6 (first shown)  _(demo-only)_

- layer `.framer-g3m3gs` · mobile box 0,10 390×1 · desktop box 0,130 1440×1
- authored css: Desktop: align-items:center; bottom:0px; display:flex; flex:none; flex-direction:row; gap:0px; height:1px; justify-content:center; overflow:visible; padding:0px; position:sticky; top:130px; width:100%; z-index:10 | Tablet: top:50px | Phone: gap:10px; top:10px
- components:
  - Watermark “Watermark”
- assets (1):
  - `assets/images/CrkrJDdeoM65OHFWoOmjt0Jln9Y.png` — Trans (hidden on Desktop,Tablet)
- sticky: Watermark sticky top 130px z 10 (Desktop)
- motion (1 layers):
  - ×1 in-view: enter {opacity:0} -> visible [type=spring duration=3 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0

### 3. Section 1

- layer `.framer-d59tq5` · mobile box 0,8 390×8274 · desktop box 0,7 1440×8104
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:0px; height:min-content; justify-content:center; overflow:visible; padding:20px 0px 0px 0px; position:relative; width:100%
- text: “INVITE”
- components:
  - Couple names “Couple's names” [Desktop + Tablet]: Name 2=Kanika; Name 1=Abhishek; weds=weds
  - ParticlesBackground “DO NOT EDIT | CHANGES IRREVERSIBLE”: Background Color=rgba(0, 0, 0, 0); Density=3; Fade In (s)=1; Particle Count=60; Particle Size=4; Petal Image=assets/images/0TbeToJpZ0axXLhIwO9c4AInc8.png; Rotation (deg/s)=5; Speed=0.5
  - Mantra 3 “Mantra”: Mantra=ॐ श्री गणेशाय नम 
  - Family names “Family names” [Desktop + tablet]: Blessing of=With the heavenly blessings of ; Grandparents=Smt. Seema Bajaj W/o Late Sh. Rajesh Bajaj; Parents=Mrs. Vandana & Kishore Bajaj
  - Join us 2 “Join us 2” [Desktop]: Join us=You to join us in the wedding celebrations of
  - Couple's names 2 “Couple's names 2” [Desktop + tablet]: Name 2=Kanika; Name 1=Abhishek
  - Parent's names “Family names 2” [Desktop + tablet]: Relation=Daughter of; Parents=Mrs. Manisha & Ajay Gupta
  - Event Card 4 “Card 1” [Event Card - Desktop]: Event=Mehendi; Time=9pm Onwards; Date=Monday, 4th Feb 2026; Venue=W Resort, Goa; Image=assets/images/CNV6TocAsqo6UUj7gdvty3taNis.png
  - Event Card 4 “Card 2” [Event Card - Desktop]: Event=Haldi; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Taj Exotica Resort, Goa; Image=assets/images/ilKKBhhoD0X40ZA48v6MUD0xHTQ.png
  - Event Card 4 “Card 3” [Event Card - Desktop]: Event=Cocktail; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=JW Mariott, Mussoorie; Image=assets/images/htQi0piLzHvxkwFwbPxlEETcA.png
  - Event Card 4 “Card 4” [Event Card - Desktop]: Event=Pre-wedding; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Taj Exotica Resort, Goa; Image=assets/images/8Nc49Xc8QbB3fF9mx1UviUwNeQ.png
  - Event Card 4 “Card 5” [Event Card - Desktop]: Event=Wedding; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Taj Exotica Resort, Goa; Image=assets/images/34SrI1zlhLkfkozzxLlLm8PLms.png
  - Event Card 4 “Card 6” [Event Card - Desktop]: Event=Reception; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Taj Exotica Resort, Goa; Image=assets/images/pFKy8iRQp3lncy4CEbWSxa5yE3g.png
  - CTA - 4 “CTA - Maps” [Desktop]
  - Button 2 “Button 2” [Section 1]: Link=https://www.missingpieceinvites.com
- assets (5):
  - `assets/images/gKsY2P8sUeXBBBzdDqRJVpTculc.png` — Sky 1
  - `assets/images/qUuqco2TPJUjr5uWkN006wLOfI.png` — Sky 2
  - `assets/images/J2r4aVMfKUOZD2KYdUAFMfBRaw.png` — Structure
  - `assets/images/IAX16zUfGQTloBuJOM0fcz3v7k.png` — 
  - `assets/images/GMRjVJbfA2L4bvUzZ54Rr8.png` — Ganesha ji
- sticky: CTA - Location sticky top 10px z 2 (Desktop); g225y5 sticky top 50px z 2 (Phone)
- motion (6 layers):
  - ×1 appear(on load, optimized): {opacity:0.001} -> {identity} [type=spring duration=8.5 bounce=0 delay=0]
  - ×1 parallax: speed=50% offset=0 adjustPosition=False
  - ×1 transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
  - ×1 appear(on load, optimized): {scale:1.5, y:1000} -> {identity} [type=spring duration=5 bounce=0 delay=0]
  - ×1 appear(on load, optimized): {y:-710} -> {identity} [type=spring duration=6 bounce=0 delay=0]
  - ×1 scroll-transform (trigger=onScrollTarget, viewportThreshold=0): @start {identity} -> @ref {y:770}

### 4. Section 2

- layer `.framer-49k5o9` · mobile box 0,8282 390×2847 · desktop box 0,8111 1440×3592
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:10px; height:min-content; justify-content:flex-start; overflow:visible; padding:0px 0px 700px 0px; position:relative; width:100%; z-index:2 | Phone: z-index:3
- text: “meet the” · “ bride and groom”
- components:
  - Couple's message 2 “Couple's message 2” [Variant 1]: Message=We are both so delighted that you will be joining us to celebrate what we hope will be one…
  - Mirror 2 “Mirror 2” [Desktop]
  - CTA - Instagram 2 “CTA - RSVP”
  - Button 3 “Button 3” [Section 2]: Link=https://wa.me/91XXXXXXXXXX
- assets (2):
  - `assets/images/cpPypiM3PFYQnzrnBmK66Dq7ro.png` — Section 2
  - `assets/images/IhUDN6Bwcj491i9A6OaNfTh4hg.png` — Ship
- sticky: CTA - RSVP sticky top 10px z 1 (Desktop); Stack sticky top 10px z 1 (Desktop)
- motion (4 layers):
  - ×1 scroll-transform (trigger=onInView, viewportThreshold=None): @start {scale:0.6, x:440, y:-300} -> @start {identity}
  - ×1 loop: to {rotate:1} [type=tween duration=1 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
  - ×1 transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
  - ×1 scroll-transform (trigger=onScrollTarget, viewportThreshold=0): @start {identity} -> @ref {y:600}

### 5. Section 3

- layer `.framer-1xpva98` · mobile box 0,11129 390×3363 · desktop box 0,11703 1440×2363
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:10px; height:min-content; justify-content:flex-start; overflow:visible; padding:0px 0px 700px 0px; position:relative; width:100%; z-index:3 | Tablet: height:2268px
- text: “Things to know” · “To help you feel at ease and enjoy every moment of the celebrations, we’ve gathered a few thoughtful details we’d love for you to know before the big day.”
- components:
  - Thing to know - Info 2 “Hashtag” [Desktop]: Info=While posting photos on social media please use the hashtag - #abkan; Title=Hashtag; Icon=assets/images/4t1aa7PACXoKhBZnZQ7i0Sc2aLo.png
  - Thing to know - Info 2 “Weather” [Desktop]: Info=It will be mostly sunny with temperature reaching up to 28 degrees at the venue; Title=Weather; Icon=assets/images/ziIA5B1Flh5GuKzvgM5tqUhZejc.png
  - Thing to know - Info 2 “Staff” [Desktop]: Info=We recommend the nearby hotel called Bhola Bhawan near the venue for the staff members; Title=Staff; Icon=assets/images/iOVJURPvq6iKJsMidYeq6YUYB8Q.png
  - Thing to know - Info 2 “Parking” [Desktop]: Info=Valet parking for all our guests will be available at the venue; Title=Parking; Icon=assets/images/E9bu9f7YkQujVXJLXvbfR8M391c.png
  - CTA - 6 “CTA - Instagram” [Desktop]
  - Button 4 “Button 4” [Section 3]: Link=https://missingpieceinvites.com
- assets (2):
  - `assets/images/20GbrZ6LNaT0KlWFdWrLMFNdQ.png` — Section 3
  - `assets/images/TVSK54fqggGzN89RsJ8aYh1izU.png` — Ship
- sticky: CTA - Instagram sticky top 10px z 1 (Desktop); Stack sticky top 10px z - (Phone); Button 4 sticky top 10px z - (Phone)
- motion (4 layers):
  - ×1 scroll-transform (trigger=onInView, viewportThreshold=None): @start {scale:0.6, x:440, y:-300} -> @start {identity}
  - ×1 loop: to {rotate:1} [type=tween duration=1 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
  - ×1 transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
  - ×1 scroll-transform (trigger=onScrollTarget, viewportThreshold=0): @start {identity} -> @ref {y:700}

### 6. Footer

- layer `.framer-f3tmrx` · mobile box 0,14492 390×808 · desktop box 0,14066 1440×1181
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:10px; height:min-content; justify-content:flex-start; overflow:visible; padding:0px 0px 618px 0px; position:relative; width:100%; z-index:3 | Tablet: height:auto | Phone: padding:0px 0px 206px 0px; z-index:4
- text: “The countdown begins” · “© Missing Piece 2026  / Get your wedding invite from / missingpieceinvites.com”
- components:
  - Countdown “Countdown”: color=rgb(255, 255, 255); Date=2026-03-10T00:00:00.000Z; Label=rgb(255, 255, 255); UTC=0
  - Family message 2 “Family message 2” [Desktop]: Message=Our families are excited that you are able to join us in celebrating what we hope will be …
- assets (2):
  - `assets/images/z0aDoWhbHrkZy3vlCeavJxqXns.png` — Footer
  - `assets/images/sGHqwQkhigAeUfsA2LlVMrxjE48.png` — Ship
- motion (3 layers):
  - ×1 scroll-transform (trigger=onInView, viewportThreshold=None): @start {scale:0.6, x:440, y:-300} -> @start {identity}
  - ×1 loop: to {rotate:1} [type=tween duration=1 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
  - ×1 transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}

## Animation spec (exact Framer values)

Framer springs are `{type:'spring', duration, bounce}` — in Motion use the same keys (`transition={{ type: 'spring', duration: 5.2, bounce: 0.2 }}`); in GSAP approximate with `ease: 'elastic.out(1, 0.9)'`/`power3.out` over the same duration.

- **On-load appear**: 3 layers. Distinct configs:
  - ×1 appear(on load, optimized): {opacity:0.001} -> {identity} [type=spring duration=8.5 bounce=0 delay=0]
  - ×1 appear(on load, optimized): {scale:1.5, y:1000} -> {identity} [type=spring duration=5 bounce=0 delay=0]
  - ×1 appear(on load, optimized): {y:-710} -> {identity} [type=spring duration=6 bounce=0 delay=0]
- **In-view reveals**: 8 layers. Distinct:
  - ×7 enter {opacity:0} [type=spring duration=3 bounce=0.2 delay=0] exit {opacity:0} once=False threshold=0
  - ×1 enter {opacity:0} [type=spring duration=1 bounce=0.2 delay=0] exit {opacity:0} once=False threshold=0
- **Parallax**: 1 layers; speeds 50 (observed dTy/dScroll ≈ 1 − speed/100).
- **Scroll transforms**: 6:
  - CTA - Location: scroll-transform (trigger=onScrollTarget, viewportThreshold=0): @start {identity} -> @ref {y:770}
  - Ship: scroll-transform (trigger=onInView, viewportThreshold=None): @start {scale:0.6, x:440, y:-300} -> @start {identity}; loop: to {rotate:1} [type=tween duration=1 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True; transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
  - CTA - RSVP: scroll-transform (trigger=onScrollTarget, viewportThreshold=0): @start {identity} -> @ref {y:600}
  - Ship: scroll-transform (trigger=onInView, viewportThreshold=None): @start {scale:0.6, x:440, y:-300} -> @start {identity}; loop: to {rotate:1} [type=tween duration=1 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True; transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
  - CTA - Instagram: scroll-transform (trigger=onScrollTarget, viewportThreshold=0): @start {identity} -> @ref {y:700}
  - Ship: scroll-transform (trigger=onInView, viewportThreshold=None): @start {scale:0.6, x:440, y:-300} -> @start {identity}; loop: to {rotate:1} [type=tween duration=1 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True; transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
- **Loops**: Add your music file: to {scale:1.1} [type=spring duration=1 bounce=0.15 delay=0] mirror; Ship: to {rotate:1} [type=tween duration=1 delay=0 ease=[0.44, 0, 0.56, 1]] mirror; Ship: to {rotate:1} [type=tween duration=1 delay=0 ease=[0.44, 0, 0.56, 1]] mirror; Ship: to {rotate:1} [type=tween duration=1 delay=0 ease=[0.44, 0, 0.56, 1]] mirror
- **Sticky layers**: Music (Desktop: top 10px, z 10); Buy button stack (Desktop: top 0px, z 10); Watermark (Desktop: top 130px, z 10); Watermark (Desktop: top 130px, z 10); Watermark (Desktop: top 10px, z 10); Watermark (Desktop: top 100px, z 10); Watermark (Desktop: top 100px, z 10); Watermark (Desktop: top 150px, z 10); CTA - Location (Desktop: top 10px, z 2); g225y5 (Phone: top 50px, z 2); CTA - RSVP (Desktop: top 10px, z 1); Stack (Desktop: top 10px, z 1); Button 4 (Phone: top 10px, z None); CTA - Instagram (Desktop: top 10px, z 1); Stack (Phone: top 10px, z None)
- **transformTemplate**: 4 layers use `translateX(-50%)`-style centring (Couple's names, Ship)
- **Inside components**:
  - Button 3: loop: to {rotate:360, scale:1.1} [type=tween duration=1 delay=0 ease=[0, 0, 1, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=False (×1) | transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'} (×1)
  - Join us 2: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translate(-50%, -50%) ${t}`'} (×1)
  - Button 2: loop: to {rotate:360, scale:1.1} [type=tween duration=1 delay=0 ease=[0, 0, 1, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=False (×1) | transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'} (×1)
  - Button 4: loop: to {rotate:360, scale:1.1} [type=tween duration=1 delay=0 ease=[0, 0, 1, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=False (×1) | transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'} (×1)
  - Couple names: appear(on load, optimized): {rotate:12, y:600} -> {identity} [type=spring duration=5.2 bounce=0 delay=0] (×1) | appear(on load, optimized): {rotate:15, y:600} -> {identity} [type=spring duration=5.2 bounce=0 delay=0] (×1) | appear(on load, optimized): {rotate:-10, y:600} -> {identity} [type=spring duration=5.2 bounce=0 delay=0] (×1)
  - Watermark: in-view: enter {opacity:0} -> visible [type=spring duration=1 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0 (×1)

## Code components (original source saved)

- **withoutFramerUI** (`../../framer-source/src/Qd2i41PqrT_XtIGiEY9skDN8Rrz2cbsTqUA1pzR5m5Q/framerusercontent.com/modules/6iHEGLPSuycIgSgIPJLn/jQGnuT2C7VO6OOC0dStx/Combined.js`): `withoutFramerUI` code override (HOC): injects a <style> hiding `#__framer-badge-container` and the Framer editor bar. Not needed in a rebuild.
- **ParticlesBackground** (`../../framer-source/src/gqfz2vchd/framerusercontent.com/modules/MnfhkIzEcWbqzF6xebdT/KXrP59bbglegHutOqJNb/ParticlesBackground_1.js`): Custom canvas particle system (layer 'DO NOT EDIT | CHANGES IRREVERSIBLE'): N rose-petal sprites (Petal Image PNG) fall with gravity (21.6*speed*density px/s^2), a per-particle sine 'wind' drift, damping 0.995, random spin (rotationSpeed) and a fade-in over fadeDuration; fixed-timestep loop with smoothed dt, DPR-aware canvas, respawn at top. Props seen: count 60, size 4, density 3, fade-in 1s, transparent bg. Rebuild: copy the canvas loop (≈150 lines) or use tsParticles with an image shape.
- **Audio** (`../../framer-source/src/SlideShow/framerusercontent.com/modules/NRKVbMFYrBaqL0rx532t/o1XmI0MqgEIlgDIKXNDR/Audio.js`): Framer's stock Audio player (default-utils). Renders a <div> (background colour, padding, radius) containing `<audio class='framer-audio' preload='metadata' loop>` and a 16px play/pause SVG icon (no track/time in these templates: showTrack=false, showTime=false). Starts paused (`playing:false`; autoplay is blocked anyway); clicking the icon toggles `audio.play()`/`pause()`; `pauseOnExit:true` pauses it when the player scrolls out of view (the player sits in a sticky 'Music' frame so it stays in view); `onPlayGlobalPauseOption` 'continue'. Rebuild: a fixed round button toggling a looping <audio>.
- **Slideshow** (`../../framer-source/src/SlideShow/framerusercontent.com/modules/zvkTOpMSuRzRhLzZZIwG/vzgdvq3ezmf3RWurtT17/SlideShow.js`): Framer's stock Slideshow (v2) code component: infinite looping carousel of slot children with autoplay every `intervalControl` seconds, spring transition (`transitionControl`), optional drag, arrows (arrowOptions), progress dots (progressOptions), fade/clipping (fadeOptions), 3D effects (effectsOptions: scale/rotate/opacity/perspective for non-active slides), pauses when off-screen unless playOffscreen. Rebuild: Embla/Swiper/Keen with loop+autoplay, or a small custom Motion carousel.
- **Countdown** (`../../framer-source/src/SlideShow/framerusercontent.com/modules/YA3iK3Afo27kYzYjpTSi/LbfyNKjmoEsUNmmvdFOc/Countdown.js`): Benjamin den Boer's Countdown. `difference = new Date(date).setUTCHours(pickTime) - now`; re-renders every second (setTimeout aligned to the next whole second); renders `<p>` with days/hours/minutes(/seconds) and either ':' separators (labelType=true) or custom labels D/H/M/S (labelType=false) coloured with labelColor; tabular-nums; when the date has passed it renders the literal string `00:00:00:00`. Hidden (visibility) until first client render.
  - instance Audio “Add your music file”: {"Player (background)": "rgb(255, 0, 94)", "borderRadius": 8, "bottomLeftRadius": 8, "bottomRightRadius": 8, "Font (font)": {}, "gap": 15, "isMixedBorderRadius": false, "Loop (loop)": true, "padding": 14, "paddingBottom": 14, "paddingLeft": 14, "paddingPerSide": false, "paddingRight": 14, "paddingTop": 14, "On Leave (pauseOnExit)": true, "Playing (playing)": true, "Progress (progress)": 11, "Progress (progressColor)": "rgb(255, 255, 255)", "Play/Pause (showPlayPause)": true, "Time (showTime)": false, "Track (showTrack)": false, "srcFile": "https://framerusercontent.com/assets/kY6M0obZkyuh7pFgV0uVgg9FfU.mp3", "Source (srcType)": "Upload", "srcUrl": "https://assets.mixkit.co/music/preview/mixk
  - instance Countdown “Countdown”: {"color": "rgb(255, 255, 255)", "Date (date)": "2026-03-10T00:00:00.000Z", "Style (displayProps)": {"dayLabel": "D", "digitCount": false, "hourLabel": "H", "labelSpace": true, "labelType": false, "minuteLabel": "M", "numberSpace": false, "secondLabel": "S", "showHours": true, "showMinutes": true, "showSeconds": false, "tabularFont": true}, "font": {"fontFamily": "\"Cormorant Upright\", \"Cormorant Upright Placeholder\", serif", "fontSize": "34px", "fontStyle": "normal", "fontWeight": 500, "letterSpacing": "0em", "lineHeight": "1em"}, "Label (labelColor)": "rgb(255, 255, 255)", "UTC (pickTime)": 0}
  - instance Slideshow “Slideshow” in Mirror 2: {"Align (alignment)": "center", "Arrows (arrowOptions)": {"arrowFill": "rgba(0, 0, 0, 0.2)", "arrowGap": 10, "arrowPadding": 20, "arrowPaddingBottom": 0, "arrowPaddingLeft": 0, "arrowPaddingRight": 0, "arrowPaddingTop": 0, "arrowPosition": "auto", "arrowRadius": 40, "arrowShouldFadeIn": false, "arrowShouldSpace": true, "arrowSize": 40, "showMouseControls": false}, "Auto Play (autoPlayControl)": true, "Radius (borderRadius)": 39, "Direction (direction)": "left", "Draggable (dragControl)": false, "Effects (effectsOptions)": {"effectsHover": true, "effectsOpacity": 1, "effectsPerspective": 1200, "effectsRotate": 0, "effectsScale": 1, "playOffscreen": false}, "Clipping (fadeOptions)": {"fadeAlph

## Reusable components (Framer module → role)

| component | kind | module (shared across templates if same id) | editable props |
|---|---|---|---|
| Thing to know - Info 2 | generated | `1tvZJtfLx4QCIQ3dp9L1/3Hl8JNhNXp9SZuYSj2fc/ClhOBRucY.js` | Icon, Title, Info |
| Button 3 | generated | `48PRepyL4Jprj6ANRnKQ/M5K40ZzirXKXElGezj3u/ftiPQbUw_.js` | Link |
| Mantra 3 | generated | `4vS622qw5omtNDQ2SByX/1nU7netFgTqXqkqPmTjg/J_V2gm_ky.js` | Mantra |
| withoutFramerUI | code | `6iHEGLPSuycIgSgIPJLn/jQGnuT2C7VO6OOC0dStx/Combined.js` |  |
| Join us 2 | generated | `9jZUNfRel81YslBbL7Nb/iXO0D5BllpMzDvjzpAb0/e3redO9RH.js` | Join us |
| CTA - 6 | generated | `BKHQUjpaSRIlxlp07fYY/hrIhMRlq0fY9nnQvgeIy/j34G6PvoD.js` |  |
| Couple's message 2 | generated | `EED4UkmPHrwb71dxaC94/Pv9Yp0dR0QIlTaDiRBwc/kAiZHRdIn.js` | Message |
| Family message 2 | generated | `EkNLUrjAQiVAGL3a269O/utpcz6HhlgIGQ0o1twwf/twZVr7RBe.js` | Message |
| CTA - Instagram 2 | generated | `F5rEbgiFbC3tRsk2IVq6/QoNWYMpPUOBFEuH35MRF/br2HAvaT7.js` |  |
| CTA - 5 | generated | `bGC8reWHKacWXhSAz3H4/6wQmHiojION5gAv66KLE/Fx74wAGLE.js` |  |
| Button 2 | generated | `hueziw6JhFdN0nh6aI2E/t7K7cYgou1BonZWCAz4K/LalpB96kJ.js` | Link |
| CTA - 4 | generated | `JTZ1dhByvcur1IodC88z/EqRkzVpGv1kDSvcXTBBF/DoVf9TWIP.js` |  |
| Parent's names | generated | `m1M5IJRyq1XdlZJEgv2w/70GlHrS9iHnvHEjakMdI/ne2YdLMMv.js` | Relation, Parents |
| ParticlesBackground | code | `MnfhkIzEcWbqzF6xebdT/KXrP59bbglegHutOqJNb/ParticlesBackground_1.js` | Particle Count, Density, Particle Size, Speed, Rotation (deg/s), Fade In (s), Petal Image, Background Color |
| Audio | code | `NRKVbMFYrBaqL0rx532t/o1XmI0MqgEIlgDIKXNDR/Audio.js` | Source,  ,  , Playing, Loop, Progress, volume, Progress, Track, Player, Font, gap, Play/Pause, Track, Time, On Leave, On Play, onPlay, onPause, onEnd, onTimeUpdate |
| Family names | generated | `OK6Lsj6mhXvuLcpgZprt/kCgjk03lS508a5cpBNME/UdyaGDSE3.js` | Blessing of, Grandparents, Parents |
| Couple's names 2 | generated | `reMhLpbxNWMowoNSYLlA/F3VMhlkFEpAGkuD6kF2Q/kDFG8xPG9.js` | Name 1, Name 2 |
| Button 4 | generated | `uAQSYTDU3L75u2VVDFdJ/pxLe8uTZ6eZza2zAi7xW/gqfz2vchd.js` | Link |
| Couple names | generated | `vSqktDH7C4E4ziYr6XzQ/kHCqfT6cL7ELbVo5xHWO/Y5Bz9B2FY.js` | Name 1, weds, Name 2 |
| Mirror 2 | generated | `WuvYGU6kMS40DAhQxQ6K/jWSDFK51SHxRl1amPe0i/xzrcXWIRo.js` |  |
| Slideshow | code | `zvkTOpMSuRzRhLzZZIwG/vzgdvq3ezmf3RWurtT17/SlideShow.js` | Content, Direction, Auto Play, Interval, Draggable, Current, Effects, Align, Items, Gap, Padding, Radius, Transition, Clipping, Arrows, Dots |
| Countdown | code | `YA3iK3Afo27kYzYjpTSi/LbfyNKjmoEsUNmmvdFOc/Countdown.js` | Date, UTC, Style, font, color, Label, onComplete |
| Event Card 4 | generated | `#framer/local/canvasComponent/bhMr0UrCJ/bhMr0UrCJ.js` | Event, Date, Image, Venue, Time, Location |
| sharedStyle | generated | `AKQSauPkl7syVkxXdasT/riOajvzODwuJcM9WKn1c/rwZOO6yQ4.js` |  |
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

- [ ] **Watermark** layers (repeating “Missingpiece®” sticky overlays, in-view opacity fade) — 6 watermark frames
- [ ] **Buy button stack / Floating button** (fixed “Buy Now | INR 3999” pill → https://rzp.io/rzp/city3)
- [ ] `Trans` transparent PNG overlays inside watermark frames (phone only)
- [ ] `withoutFramerUI` / `withoutFramerBadge` code overrides (Framer badge/editor-bar hiding)
- [ ] Placeholder links (`https://wa.me/91XXXXXXXXXX`, `missingpiecedesign.com`, empty map links) → replace with real data
- [ ] Analytics (GA4 G-VCMPQ02N6E, Contentsquare, Pixelflow, events.framer.com)
