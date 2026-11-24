# Save the date — rebuild spec

Demo https://www.missingpieceinvites.com/demos/savethedate-city2 · price INR 1999 · checkout https://rzp.io/rzp/savethedatecity2

Companion files: `layer-tree.md/json` (every layer with geometry + authored CSS), `animations.json` (every motion value), `template-data.json` (editable content), `../assets-manifest.json`, original Framer sources in `../../../framer-source/src/` (page component: `../../framer-source/src/fuKaX0xNTpfD20C0tbLCacIHnDkaOiy8nYJMUcwcyJM/framerusercontent.com/modules/cozsW6wVCyfgbxa0tskv/Y23KzZPih9QlziannV6e/AiXqSsjUI.js`).

## Overview

A **Save-the-date** micro-site (INR 1999, half the price of the full invites) "based on City 2": the City 2 sunset hero (couple driving off in the teal "SAVE THE DATE" Mercedes), a lilac damask block with "Save the date / for the following events" and 6 pale-green oval event cartouches (name, date, venue, time — no images, no map links), "Formal invite to follow", and the City 2 starry-night footer with the car. No music, countdown, RSVP, gallery, mantra or family names. Mobile 5,438px / desktop 4,389px.

## How the page is built (layering model)

- Overlay anchors: 3 + 2 `Watermark`s and `Buy button stack` (Floating button in its **"Buy button - 1999"** variant → `https://rzp.io/rzp/savethedatecity2`). No Music frame (Smooth Scroll code component is present).
- **Section 1 (hero, 100vh)**: `SKY` painting + `Couple's names 4` (ABHISHEK / WEDS / KANIKA) + the `CAR` with City 2's drive-in (`x:-920, y:340, scale:2 → rest`, spring stiffness 70 / damping 53 / mass 1.6) and scroll-away (`→ x:911, y:-16, scale:0.2`, viewportThreshold 0.5).
- **Section 2** (lilac damask `CxMq9eNVYFWeipRkOH7L6BF7EV4.png` — the same file as City's Section 2): "Save the date" (Aboreto, plum `#820050`), "FOR THE FOLLWING EVENTS" (sic), 6 × `Event Card 2` (green oval panels; desktop 2-column), "Formal invite to follow".
- **Footer**: `SKY` (night) + `CAR` arriving with the heavy in-view spring (`scale 0.13, x 560, y -100 → rest`, stiffness 34 / damping 103 / mass 14.1, threshold 0.5) + `Couple's names 4` again.

## Gotchas

- Typo in the shipped copy: "FOLLWING".
- Card 1 has `Time = "Dinner"` and an empty venue — the cards are free-text, not structured date/time fields.
- The Floating button again receives the stale geo-price table prop (here 1999-based: "IN, 1999, INR / US, 22, USD / …").


## Breakpoints

| name | media | Framer class |
|---|---|---|
| Phone | `(max-width: 809.98px)` | `.framer-v-jwicln` |
| Desktop | `(min-width: 1200px)` | `.framer-v-19iovep` |
| Tablet | `(min-width: 810px) and (max-width: 1199.98px)` | `.framer-v-4ksu2c` |

Framer authors the page at Desktop width (1200 base frame, max-width containers) and overrides per breakpoint; mobile (Phone ≤809.98px) is the primary experience for guests (WhatsApp links).

## Typography tokens (measured on text layers, page + component internals)

**mobile**

| family | size | weight | line-height | letter-spacing | colour | transform | uses | example |
|---|---|---|---|---|---|---|---|---|
| Cormorant | 17px | 400 | 17px | normal | #820050 | none | 3 | Friday, March 9th 2026 |
| Aboreto | 45px | 400 | 54px | normal | #820050 | none | 1 | Save the date |
| Aboreto | 21px | 400 | 25.2px | normal | #820050 | none | 1 | FOR THE FOLLWING EVENTS |
| Aboreto | 35px | 400 | 42px | normal | #820050 | none | 1 | Formal invite to follow |
| Aboreto | 28px | 400 | 42px | normal | #820050 | none | 1 | Mehendi |
| Manrope | 22px | 600 | 26.4px | -0.44px | #000000 | none | 1 | Buy Now |
| Manrope | 18px | 600 | 21.6px | -0.36px | #ffffff | none | 1 | INR 1999 |

**desktop**

| family | size | weight | line-height | letter-spacing | colour | transform | uses | example |
|---|---|---|---|---|---|---|---|---|
| Cormorant | 14px | 400 | 14px | normal | #820050 | none | 3 | Friday, March 9th 2026 |
| Aboreto | 70px | 400 | 84px | normal | #820050 | none | 2 | Save the date |
| Aboreto | 30px | 400 | 36px | normal | #820050 | none | 1 | FOR THE FOLLWING EVENTS |
| Aboreto | 28px | 400 | 42px | normal | #820050 | none | 1 | Mehendi |
| Manrope | 22px | 600 | 26.4px | -0.44px | #000000 | none | 1 | Buy Now |
| Manrope | 18px | 600 | 21.6px | -0.36px | #ffffff | none | 1 | INR 1999 |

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
| text | `#820050` | 48 |
| text | `#f3ecba` | 24 |
| text | `#000000` | 14 |
| text | `#ffffff` | 4 |
| bg | `#ffffff@0.73` | 2 |
| bg | `#000000` | 2 |
| bg | `#7e8da8` | 1 |
| bg | `#ffffff` | 1 |
| css-bg | `#ffffff` | 1 |
| css-bg | `#7e8da8` | 1 |

Illustration palette (screenshot quantisation): `#d5abbf` 19%, `#cccf91` 18%, `#c69cb3` 14%, `#e8e5af` 13%, `#2c262d` 11%, `#675861` 11%, `#a18b98` 9%, `#c3abb2` 1%

## Section-by-section

### 1. Watermark ×3 (first shown)  _(demo-only)_

- layer `.framer-ii6v2e` · mobile box 0,10 390×1 · desktop box 0,130 1440×1
- authored css: Desktop: align-items:center; bottom:0px; display:flex; flex:none; flex-direction:row; gap:0px; height:1px; justify-content:center; overflow:visible; padding:0px; position:sticky; top:130px; width:100%; z-index:10 | Tablet: top:50px | Phone: gap:10px; top:10px
- components:
  - Watermark “Watermark”
- sticky: Watermark sticky top 130px z 10 (Desktop)

### 2. Buy button stack  _(demo-only)_

- layer `.framer-qwlorg` · mobile box 0,620 390×1 · desktop box 0,2 1440×1
- authored css: Desktop: align-items:center; bottom:10px; display:flex; flex:none; flex-direction:row; gap:10px; height:1px; justify-content:center; overflow:visible; padding:0px; position:sticky; top:0px; width:100%; z-index:10 | Tablet: top:650px | Phone: top:620px
- components:
  - Floating button “Floating button” [Buy button - 1999]: JuLpviV81=IN, 1999, INR / US, 22, USD / CA, 29, CAD / GB, 16, GBP / AU, 30, AUD / NZ, 35, NZD / SG, …; Link=https://rzp.io/rzp/savethedatecity2
- sticky: Buy button stack sticky top 0px z 10 (Desktop)
- motion (2 layers):
  - ×1 in-view: enter {opacity:0} -> visible [type=spring duration=3 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
  - ×1 in-view: enter {opacity:0} -> visible [type=spring duration=1 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0

### 3. Watermark ×2 (first shown)  _(demo-only)_

- layer `.framer-15afyjz` · mobile box 0,10 390×1 · desktop box 0,100 1440×1
- authored css: Desktop: align-items:center; bottom:0px; display:flex; flex:none; flex-direction:row; gap:0px; height:1px; justify-content:center; overflow:visible; padding:0px; position:sticky; top:100px; width:100%; z-index:10 | Phone: gap:10px; top:10px
- components:
  - Watermark “Watermark”
- sticky: Watermark sticky top 100px z 10 (Desktop)

### 4. Section 1

- layer `.framer-1hns9li` · mobile box 0,6 390×844 · desktop box 0,5 1440×900
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:10px; height:100vh; justify-content:flex-start; overflow:visible; padding:0px; position:relative; width:100% | Phone: padding:0px 0px 150px 0px
- components:
  - Couple's names 4 “Couple's names 4” [Desktop]: Name 2=KANIKA; Name 1=ABHISHEK
- assets (1):
  - `assets/images/hrK85fLz3JMomYR8SI0Gn21Lnn0.png` — SKY
- motion (3 layers):
  - ×1 appear(on load, optimized): {scale:2, x:-920, y:340} -> {identity} [type=spring delay=0 stiffness=70 damping=53 mass=1.6]
  - ×1 scroll-transform (trigger=onScrollTarget, viewportThreshold=0.5): @start {identity} -> @ref {scale:0.2, x:911, y:-16}
  - ×1 transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}

### 5. Section 2

- layer `.framer-txexzy` · mobile box 0,850 390×3659 · desktop box 0,905 1440×2584
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:10px; height:min-content; justify-content:flex-start; overflow:visible; padding:0px 0px 14px 0px; position:relative; width:100%; z-index:2 | Phone: z-index:3
- text: “Save the date” · “FOR THE FOLLWING EVENTS” · “Formal invite to follow”
- components:
  - Event Card 2 “Card 1” [Event Card - Desktop]: Event=Mehendi; Time=Dinner; Date=Friday, March 9th 2026; Venue=
  - Event Card 2 “Card 2” [Event Card - Desktop]: Event=Haldi; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Rambagh, Jaipur
  - Event Card 2 “Card 3” [Event Card - Desktop]: Event=Cocktail; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Rambagh, Jaipur
  - Event Card 2 “Card 4” [Event Card - Desktop]: Event=Engagement; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Rambagh, Jaipur
  - Event Card 2 “Card 5” [Event Card - Desktop]: Event=Wedding; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Rambagh, Jaipur
  - Event Card 2 “Card 6” [Event Card - Desktop]: Event=Reception; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Rambagh, Jaipur
- assets (1):
  - `assets/images/CxMq9eNVYFWeipRkOH7L6BF7EV4.png` — Section 2

### 6. Footer

- layer `.framer-5wrwfi` · mobile box 0,4509 390×928 · desktop box 0,3489 1440×900
- authored css: Desktop: align-items:center; display:flex; flex:none; flex-direction:column; gap:10px; height:100vh; justify-content:flex-start; overflow:visible; padding:0px; position:relative; width:100% | Phone: height:110.00000000000001vh; padding:0px 0px 150px 0px
- components:
  - Couple's names 4 “Couple's names 4” [Desktop]: Name 2=KANIKA; Name 1=ABHISHEK
- assets (2):
  - `assets/images/clLMX5bth1i8qD0b5VCyPsk9Y.png` — CAR
  - `assets/images/RRiUZwMvzreuyDIstbsPzVMHMI.png` — SKY
- motion (2 layers):
  - ×1 in-view: enter {scale:0.13, x:560, y:-100} -> visible [type=spring delay=0 stiffness=34 damping=103 mass=14.1]; exit {scale:0.13, x:560, y:-100}; once=False threshold=0.5
  - ×1 transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}

## Animation spec (exact Framer values)

Framer springs are `{type:'spring', duration, bounce}` — in Motion use the same keys (`transition={{ type: 'spring', duration: 5.2, bounce: 0.2 }}`); in GSAP approximate with `ease: 'elastic.out(1, 0.9)'`/`power3.out` over the same duration.

- **On-load appear**: 1 layers. Distinct configs:
  - ×1 appear(on load, optimized): {scale:2, x:-920, y:340} -> {identity} [type=spring delay=0 stiffness=70 damping=53 mass=1.6]
- **In-view reveals**: 3 layers. Distinct:
  - ×1 enter {opacity:0} [type=spring duration=3 bounce=0.2 delay=0] exit {opacity:0} once=False threshold=0
  - ×1 enter {opacity:0} [type=spring duration=1 bounce=0.2 delay=0] exit {opacity:0} once=False threshold=0
  - ×1 enter {scale:0.13, x:560, y:-100} [type=spring delay=0 stiffness=34 damping=103 mass=14.1] exit {scale:0.13, x:560, y:-100} once=False threshold=0.5
- **Parallax**: 0 layers; speeds  (observed dTy/dScroll ≈ 1 − speed/100).
- **Scroll transforms**: 1:
  - CAR: appear(on load, optimized): {scale:2, x:-920, y:340} -> {identity} [type=spring delay=0 stiffness=70 damping=53 mass=1.6]; scroll-transform (trigger=onScrollTarget, viewportThreshold=0.5): @start {identity} -> @ref {scale:0.2, x:911, y:-16}; transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
- **Sticky layers**: Watermark (Desktop: top 130px, z 10); Watermark (Desktop: top 130px, z 10); Watermark (Desktop: top 10px, z 10); Buy button stack (Desktop: top 0px, z 10); Watermark (Desktop: top 100px, z 10); Watermark (Desktop: top 150px, z 10)
- **transformTemplate**: 2 layers use `translateX(-50%)`-style centring (CAR)
- **Inside components**:
  - Event Card 2: presence: {opacity:0.001} -> {identity} [type=spring duration=0.4 bounce=0.2 delay=0] (×1)
  - Watermark: in-view: enter {opacity:0} -> visible [type=spring duration=1 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0 (×1)
  - Couple's names 4: appear(on load, optimized): {rotate:12, y:400} -> {identity} [type=spring duration=5.2 bounce=0.2 delay=0] (×1) | appear(on load, optimized): {rotate:15, y:400} -> {identity} [type=spring duration=5.2 bounce=0.2 delay=0] (×1) | appear(on load, optimized): {rotate:-10, y:400} -> {identity} [type=spring duration=5.2 bounce=0.2 delay=0] (×1)

## Code components (original source saved)

- **withoutFramerUI** (`../../framer-source/src/Combined/framerusercontent.com/modules/7wXqoERiHTSMxB25xTrE/XPZJvKN07Zfc55wA6jzA/Combined.js`): `withoutFramerUI` code override (HOC): injects a <style> hiding `#__framer-badge-container` and the Framer editor bar. Not needed in a rebuild.
- **withoutFramerUI1** (`../../framer-source/src/fuKaX0xNTpfD20C0tbLCacIHnDkaOiy8nYJMUcwcyJM/framerusercontent.com/modules/lJ4NLrafDPJeOdNpfgy8/XpGTiKIzIbvx4nNLHgmT/Combined.js`): `withoutFramerUI` code override (HOC): injects a <style> hiding `#__framer-badge-container` and the Framer editor bar. Not needed in a rebuild.
- **withoutFramerBadge** (`../../framer-source/src/Badge/framerusercontent.com/modules/VYwjUw0JbT5Xc6oJafh8/AoLWWVDKeyme3FruyPQ5/Badge.js`): `withoutFramerBadge` code override: injects CSS hiding the 'Made in Framer' badge. Not needed in a rebuild.
- **Smooth Scroll** (`../../framer-source/src/SmoothScroll_Prod/framerusercontent.com/modules/Yppqt3Cs3Y8TZqvASnXl/PGrowqBrgWCViHduGfsA/SmoothScroll_Prod.js`): Framer-University 'Smooth Scroll' code component. Instantiates Lenis 1.1.9 (`new Lenis({duration: intensity/10})`, so intensity 10 -> duration 1.0s), drives it with a requestAnimationFrame loop, scrolls to top on mount, stops Lenis when any element has `data-frameruni-stop-scroll` or <html> has overflow:hidden (MutationObserver), adds `data-lenis-prevent` to every element with overflow:auto, and hijacks same-page #anchor links to `lenis.scrollTo(hash, {offset: -scrollMarginTop})`. Injects CSS: `html.lenis{height:auto}`, `.lenis.lenis-smooth{scroll-behavior:auto!important}`, `.lenis.lenis-stopped{overflow:hidden}`. Rebuild: `new Lenis({ duration: 1 })` + rAF loop (or lenis/react).
  - instance Smooth Scroll “Smooth Scroll”: {"Intensity (intensity)": 16}

## Reusable components (Framer module → role)

| component | kind | module (shared across templates if same id) | editable props |
|---|---|---|---|
| withoutFramerUI | code | `7wXqoERiHTSMxB25xTrE/XPZJvKN07Zfc55wA6jzA/Combined.js` |  |
| withoutFramerUI1 | code | `lJ4NLrafDPJeOdNpfgy8/XpGTiKIzIbvx4nNLHgmT/Combined.js` |  |
| withoutFramerBadge | code | `VYwjUw0JbT5Xc6oJafh8/AoLWWVDKeyme3FruyPQ5/Badge.js` |  |
| Smooth Scroll | code | `Yppqt3Cs3Y8TZqvASnXl/PGrowqBrgWCViHduGfsA/SmoothScroll_Prod.js` | Intensity |
| Event Card 2 | generated | `ytkLUi3nX1uleOCG07Nn/rmDnmvLDeZTpwJ6Gj21c/jd8hscT2D.js` | Event, Date, Venue, Time |
| Watermark | generated | `#framer/local/canvasComponent/KHQgVYK_f/KHQgVYK_f.js` |  |
| Floating button | generated | `#framer/local/canvasComponent/LpQMHSxlP/LpQMHSxlP.js` | Link |
| Couple's names 4 | generated | `#framer/local/canvasComponent/waLOL4EMC/waLOL4EMC.js` | Name 1, Name 2 |
| sharedStyle | generated | `WrUaTfgYAWEqAQFdKBNZ/CEK9rjbwcuRuDP2sk32G/IV16t0P77.js` |  |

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
- [ ] **Buy button stack / Floating button** (fixed “Buy Now | INR 3999” pill → https://rzp.io/rzp/savethedatecity2)
- [ ] `Trans` transparent PNG overlays inside watermark frames (phone only)
- [ ] `withoutFramerUI` / `withoutFramerBadge` code overrides (Framer badge/editor-bar hiding)
- [ ] Placeholder links (`https://wa.me/91XXXXXXXXXX`, `missingpiecedesign.com`, empty map links) → replace with real data
- [ ] Analytics (GA4 G-VCMPQ02N6E, Contentsquare, Pixelflow, events.framer.com)
