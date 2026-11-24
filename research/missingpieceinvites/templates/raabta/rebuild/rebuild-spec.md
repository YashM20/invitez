# Raabta — rebuild spec

Painterly Muslim-wedding invite: brush-stroke night sky full of glowing sky lanterns, a sandstone chhatri with the couple on its balcony, a Rajput courtyard leading to a teal runner, arched pale-green event cards with magnolias, then lilac / olive / night-sky bands whose seams are covered by vintage-car cut-outs. Bismillah opens the invite. Price INR 3999, checkout `https://rzp.io/rzp/raabta`. Source of truth for all numbers below: Part B (generated) + `layer-tree.json` / `animations.json` in this folder; component props from `../../framer-source/bKXkkad3R11VPbbI_CQgPGqCpAB9TMZPsedP0zkIb_Q.CJ6koNBh.mjs`.

## A1. Recommended stack

- **Next.js / React + Motion (framer-motion) + Lenis.** Everything maps to Motion primitives: on-load `initial→animate` springs (lanterns, names, `Tomb`), `useScroll`+`useTransform` for per-lantern parallax and the sticky-CTA drift, one infinite loop (CTA ring spin) and `whileInView` fades (Buy pill / watermark, demo only). GSAP ScrollTrigger works equally well; no layout/shared-element animation is used.
- Lenis: `SmoothScroll_Prod` (bundled Lenis, `duration = intensity / 10`) has default intensity **10 (Desktop/Tablet → `duration: 1`)** and a Phone override **20 (→ `duration: 2`)** (`overrides:{Aw9eMpwZ6:{intensity:20}}`, `Aw9eMpwZ6` = Phone). 2 s on touch devices feels laggy; use ~1.2 s or native scroll on phones.
- Breakpoints (Framer): Phone `≤809.98px`, Tablet `810–1199.98px`, Desktop `≥1200px`. Authored at 390 / 1024 / 1440 widths (page heights 14,003 / 12,969 / 12,929 px).
- Art is 100 % raster (62 images, 22.9 MB; biggest: `assets/images/nRmnaYmQ2bBU9tW5cfw8IPRDLw4.png` 1151×10259, 5.2 MB). Serve AVIF/WebP via `next/image`, and split the `Tomb` strip into viewport-sized tiles so the hero paints fast (the demo shows a white page for ~4 s on a cold mobile load).

## A2. Page shell & z-order

```
<body bg = #ffffff>                                    (root stack framer-SE5V0; no gradient — every band is an image)
  Lenis smooth scroll (whole page)
  [sticky z10] Buy pill            — DEMO ONLY (mobile: sticky top 620 → pill 246×48 at (72,636), bg rgba(255,255,255,.73) + blur(8px); desktop: (1094,27))
  [sticky z10] Music toggle        — Framer Audio, orange rgb(248,104,0); mobile 39×39 circle (radius 20, padding 10) at (321,636); desktop top-right under the pill (~1239,89), radius 8, padding 14
  [sticky z9/10] 5 × Watermark     — DEMO ONLY ("Missingpiece" logo assets/images/3vpFOuN5tHb2JuYqzoPGPaRcA.png, opacity .37) at staggered offsets
  [abs  z9] "Trans" full-screen veil inside one watermark (assets/images/CrkrJDdeoM65OHFWoOmjt0Jln9Y.png, 392×850) — demo only
  Section 1  Hero + Invite + Events + Map CTA   (m 6583px / d 6288)
  Section 2  Meet the bride & groom + SlideShow + RSVP CTA  (m 2781 / d 3252)  z3 (desktop z2)
  Section 3  Things to know + Instagram CTA      (m 3363 / d 2153)  z3
  Footer     Countdown + closing line            (m 1268 / d 1229)  z4 (desktop z3)
```
Bands 2–4 are `position:relative` stacks with a full-bleed background PNG at the bottom (`Section 2` `assets/images/CxMq9eNVYFWeipRkOH7L6BF7EV4.png` 1350×3716 on all breakpoints; `Section 3` mobile `2dFaPNHiZWIx3VvP26NqORM2vMY.png` / desktop `munXckNtNDlAiOMLLgrVsV1o.png`; `Footer` mobile `eel80jhNw27NiwQJozHWWRMaEs.png` / desktop `ySQ0SbzHWfVo1ClVjS303cCa9E.png`). Each band starts with a `Breaker` row (z2–z4) that holds an absolutely positioned **vintage car** PNG pushed up across the seam (negative top), so the car hides the hard edge between bands — the later band therefore needs a higher z-index than the previous one. Section 1 is a different construction: free-positioned art layers + flex text stacks inside `Content`.

## A3. Sections

### Hero + Invite + Events (Section 1)
- **Layers (back→front, z, mobile rects):** `Sky` (z0, `assets/images/j3yL0WY8Jp0Fudn00prE6XsVACw.png` 596×1514, at [0,7 390×1108]; brush-stroke blue→peach sky) → 6 lantern rows `Lanterns 1`…`Lanterns 6` + `Names + Lanterns 2` (z1–2; each row = 2 `Lantern stack`s with `mix-blend-mode: hard-light`; 42 instances of `assets/images/DdFrH1xuj9wKnCb1V2cCwhyUujQ.png` 240×382 sized 19–101 px wide, each pre-rotated −16…+21°, + 1 × `RXBpca6GqTplpajDfA7doITJQA.png` + 13 empty `Lantern` shapes) → `Tomb` (z2, `assets/images/nRmnaYmQ2bBU9tW5cfw8IPRDLw4.png` at [-201,371 792×6071]: chhatri with the couple on its balcony → courtyard + fountain → teal damask runner that becomes the events background) → `Invite` text stack (z2, y 1035–2480) → `Events` (y 2480–5312) → `CTA - Location` (z3, sticky) → `Spacer` (z3, 300 px; desktop 547 px).
- Desktop/Tablet: `Sky` + `Tomb` are replaced by one composite background `assets/images/uBiouh876wupNLU2FX6v6If8tHQ.png` (1440×6288, image-wrapper at the bottom of `Content`); the lantern layers stay live.
- **Hero text** (`Names + Lanterns 2` → `Phone`/`Desktop` stack): "Imran" / "WEDS" / "Zoya" — Cormorant 70 / 25 / 60 px (desktop 100 / 42 / 100), `text-transform: uppercase` on the names, "WEDS" letter-spacing 10.5 px, cream `#f3ecba`, centred at y≈166–313 between two lantern stacks.
- **Invite stack** (all cream `#f3ecba`, centred): Bismillah component `Blessing of` → `بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْم` + newline + "Bismillahir Rahmanir Raheem" (Gotu 15/22.5 px) → "With the heavenly blessings of" / "Mrs. Fatima Begum & Mr. Zafar Ahmed" (Cormorant Upright 20 px, ls −0.6; desktop 30) → "——" → "Mrs. Shabana Khan & Mr. Rehan Malik" → "INVITE" (Cormorant Infant 80 px; desktop 100) → "You to join us in the wedding celebrations of" (Cormorant Upright 20, ls −1) → "Imran" (Cormorant Upright 70; desktop 150) / "&" (Cormorant Upright 70; desktop 156) / "Zoya" (Cormorant 70; desktop 150) → "Daughter of" / "Mrs. Nida Khan & Mr. Arshad Hussain" → "On the following events".
- **Event cards** (component, 6 instances `Card 1…6`, Phone variant 577 px wide centred on a 390 viewport): `Cane border` = the component's `cover` image prop (default `assets/images/z8fNGgEf83GUW8GN7ddabomNq0.png` 774×952, pale-green arched panel shown 328×431) with `Flower` (`FLSOOveTOLX34LMuvOegzZoZ2eo.png`, 198×211, overlapping the top-right corner) and `Flower 2` (`ndc7VHWOkcPiELsDteUplHBg.png`, 194×201, bottom-left); text stack (z1) inside the arch: `Event name` Aboreto 28 px (desktop 30) teal `#45a086`, then date / venue / time Cormorant 17 px (desktop 14) teal, then `Map link` "See the route" Cormorant 13 px bold underlined (container colour computed `#e6d3ff`, renders teal). Component props: `event, date, venue, time, location (link), cover`; `location` is unset in the demo, so the link has no href.
- Layout: mobile single column, card pitch 472 px (cards at y 2480, 2952, 3424, 3896, 4368, 4840); desktop 2-column grid (cover 295×377 at x 328 / 818, rows y 3892 / 4302 / 4712).
- **On-load motion** (SSR appear, identical on all breakpoints except small per-lantern differences): every lantern starts `y +100…+900, rotate −20…+30°` and springs to `y 0` and its resting tilt (e.g. `rotate −17, y 100 → rotate 10`; `rotate 20, y 400 → rotate 7`; `rotate 30, y 900 → rotate 7`) with spring(duration 5.2 s, bounce 0.2). Names: "IMRAN" from `rotate 12, y 400`, "WEDS" from `rotate 15, y 400`, "ZOYA" from `rotate −10, y 400` → 0 (spring 5.2 s, bounce 0.2). `Tomb` from `y 400` (spring 5.6 s, bounce 0). Event cards from `opacity 0.001` (spring 0.4 s). Implement as Motion `initial`/`animate` with `type:"spring", duration, bounce`.
- **Parallax** (scroll): every lantern has a Framer parallax `speed` between 30 and 70 (`__framer__parallaxTransformEnabled`, adjustPosition false, offset 0; full list in Part B → Parallax); `Sky` and the names block (`Phone`/`Desktop`) use 70. Framer speed 100 = moves with the page; lower = lags behind. Rebuild: `const y = useTransform(scrollY, v => v * (1 - speed/100))` per lantern (approximation of Framer's parallax).
- No ambient loops on the hero art.

### Map CTA (end of Section 1)
- `CTA - Location`: `position: sticky; top: 10px; z 3; padding-bottom 300px` (mobile [0,5312 390×828]), followed by a 300 px `Spacer` (desktop 547 px) so the CTA pins while the page scrolls past; scroll transform (`onScrollTarget`, threshold 1) `y 0 → 80` over its target. (A sibling entry in the module uses `y 0 → 700` on the same target, likely the Tablet/Desktop variant.)
- Content (component `CTA - Maps`): "See the route" Aboreto 50/57.9 px (desktop 70) `#dcdda6`, "Click to open the map" Yaldevi 20 px `#dadca3`; below, the ring link (`<a>` 390×99, href `https://missingpiecevites.com/` — misspelt placeholder): `Ellipse 2` 114 px circle (desktop 141) + `Ellipse 1` 66 px circle. `Ellipse 2` loops `rotate 0→360, scale 1→1.1`, tween 1 s linear, mirror. Rebuild as an SVG ring with a gap + inner circle, `motion.div animate={{rotate:360, scale:1.1}} transition={{duration:1, ease:"linear", repeat:Infinity, repeatType:"mirror"}}`.

### Meet the bride & groom + RSVP (Section 2)
- Background `assets/images/CxMq9eNVYFWeipRkOH7L6BF7EV4.png` (lilac textured paper). `Breaker` (z2, 12 px tall) holds `Vintage car` (teal Mercedes, `assets/images/T1dORVl8kMLXNd7ShMJWzCpoHtM.png`, mobile [-79,6302 548×365] i.e. 288 px above the section top; desktop [226,5803 988×658]).
- Text: "meet the" Aboreto 21 px (desktop 30) + "bride and groom" Aboreto 45 px (desktop 70), blush `#fbede2`; message Yaldevi 20/26 px, 270 px column on mobile.
- **SlideShow** (Framer SlideShow): 6 slides `Wedding shoot 1…6` (`assets/images/fKFg2vQEmI70QHKfOSr54pE7KQ4.jpeg`, `vXYo7Ef7EIsZJPtxuKuBSurXF4.jpeg`, `qHgHJGkX2jaNNoyQgK7oKCf8Kw.jpeg`, `tIzCBFSDpiJ9EVtGLkT7djLQPSA.jpeg`, `cY7IQeXj6h7Fgv6BdqdJep0Wog.jpeg`, `xXnKBz7zAAIjiwGmmUlYMqoQkg.jpeg`, ~1080×1349) behind `The frame` (z1, cream carved frame `assets/images/54JwjUrKR8txnFhN4dFmme3FzoQ.png`, mobile 390×584 / desktop 691×1035). Slide viewport 197×299 mobile / 350×530 desktop, `borderRadius 39`, 1 item visible, gap 0, autoplay every **2 s**, direction left, **drag off**, transition `spring(stiffness 200, damping 40, mass 1)`; dots 6 px white (inactive opacity .5) on a `rgba(0,0,0,.2)` pill (gap 7, inset 40); arrows 40 px, fill `rgba(0,0,0,.2)`, tap-scale 0.9.
- **RSVP CTA**: `CTA - RSVP` outer stack `sticky top 50px` (z1) with inner `Stack` `sticky top 10px`; scroll transform `y 0 → 600` (`onScrollTarget`). "Please / rsvp" Aboreto 70/81 px `#fbede2` + "Click to message on WhatsApp" Yaldevi 20 + ring link → `https://wa.me/91XXXXXXXXXX`.

### Things to know + Instagram CTA (Section 3)
- Background mobile `assets/images/2dFaPNHiZWIx3VvP26NqORM2vMY.png` (olive damask), desktop `munXckNtNDlAiOMLLgrVsV1o.png`. `Breaker` (z3) → `Vintage car` (black 1930s car, `assets/images/O07fRruEj5em3moPWz2blxIGqRI.png`, z5, `object-fit: contain`, mobile [-335,8922 1060×706], desktop [-175,8768 1790×1192]).
- "Things to know" Aboreto 50/60 px (desktop 70) olive `#696b36`; intro Yaldevi 15/18 (desktop 20).
- 4 info components (`Hashtag`, `Weather`, `Staff`, `Parking`): icon 119×119 (desktop 71×71; line-art PNGs `5y8vl5sZQRnq3EHTA5uUoYOFwI.png` Instagram-style glyph, `ySjcx5lvJ1tclhTZAudrTerk.png` "C°", `fYRKGxDRZ6jYoWaWFqoL0kvBV2M.png` person, `a6hem7eXgySxttf4hkfazX1KQg.png` car), title Aboreto 40 px (desktop 32), text Yaldevi 15 px (desktop 12), olive. Mobile vertical list (pitch ≈345 px); desktop 4-up row at y≈10200.
- **Instagram CTA**: `CTA - Instagram` sticky top 50 (inner `Stack` sticky top 10); scroll transform `y 0 → 700`. "Follow / the / action" Aboreto 70 px olive (desktop 2 lines "Follow / the action") + "Click to open our Instagram page" Yaldevi 20 + ring link → `https://missingpieceinvites.com/` (placeholder).

### Footer
- Background mobile `assets/images/eel80jhNw27NiwQJozHWWRMaEs.png` (starry night + lit palace along the bottom), desktop `ySQ0SbzHWfVo1ClVjS303cCa9E.png`. Breaker car (teal convertible, `assets/images/22xXcSSm9sQYXLb74vUWOaNwXY.png`, z5, contain, mobile [-199,12388 788×525], desktop [102,11140 1236×823]).
- "The countdown begins" Cormorant Upright 53 px (desktop 40) amber `#e79300` → Framer **Countdown** (target `2026-03-10T00:00:00.000Z`, `pickTime 0`, days/hours/minutes, seconds hidden, labels off, tabular nums, Cormorant Upright 34 px w500, colour + label colour `rgb(231,147,0)`; shows `00:00:00:00` once past) → closing line Cormorant Upright 14 px → "© Missing Piece 2025".

## A4. Shared components to build once

| Component | Props | Notes |
|---|---|---|
| `EventCard` | name, date, venue, time, mapUrl, cover | Framer props exactly `event, date, venue, time, location, cover`; cover default = pale-green arch; magnolia stickers are fixed decoration; fade-in 0.4 s on load |
| `RingCTA` | title (multi-line), subtitle, href, color | sticky wrapper + scroll drift (`y 0→80/600/700`); ring = 114 px spinning circle + 66 px inner circle; 3 instances (map / WhatsApp / Instagram) |
| `Lantern` | x, y, w, restRotate, from {y, rotate}, parallaxSpeed | ~43 per breakpoint; one PNG; `hard-light` blend on its row |
| `BreakerImage` | src, rect per breakpoint | vintage car straddling the seam between two bands |
| `MusicToggle` | src, autoplay, loop | Framer Audio: `playing: true, loop: true, volume 100, pauseOnExit: true`; orange `rgb(248,104,0)`; pulse `scale 1→1.1` spring 1 s bounce .15 mirror; browsers block autoplay with sound → show play icon until first tap (the demo shows ▶ until ~8 s) |
| `Countdown` | targetISO, showSeconds=false | as above |
| `SlideShow` | slides[], intervalS=2, radius=39 | see Section 2 |
| `InfoItem` | icon, title, text | Things-to-know tiles |
| `BismillahLine` | arabic, transliteration | Framer component `Blessing of` (layer still named `ॐ श्री गणेशाय नम`) |

## A5. Demo-only — drop it
- **Buy pill** (`Buy button stack`, "Buy Now / INR 3999" → `https://rzp.io/rzp/raabta`) and its 3 s appear animation.
- **5 × Watermark** layers ("Missingpiece" logo, opacity .37) and the "Trans" veil overlay inside one of them.
- Framer badge / `Badge.*.mjs`, the hidden `__framer-editorbar` iframe, analytics.
- Placeholder links: map → `https://missingpiecevites.com/` (typo domain), WhatsApp `91XXXXXXXXXX`, Instagram CTA → `https://missingpieceinvites.com/`; per-event map links are empty.
- "© Missing Piece 2025"; leftover copy "Bhola Bhawan", "Mangni", "#abkan"; layer names `ॐ श्री गणेशाय नम`, `With the heavenly blessings of Smt. Sita Devi & Sm. Om Puri`, `Mrs. Lata & Mr. Kishore Kapoor`, `Aaditya`, `Veera`, `#BadriKiDulhania`, `join our journey`, `ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1` (icons), `Tomb` (the chhatri strip).


---

# Part B — generated reference data

Everything below is generated from `rebuild/layer-tree.json`, `rebuild/animations.json`, `raw/section-digest.json` and `assets-manifest.json` (Playwright-computed values at 390×844 mobile and 1440×900 desktop). Rects are `[x,y w×h]` in CSS px, page coordinates.

Page heights: mobile 14003px, tablet 12969px, desktop 12929px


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

- **Mobile** [0,7 390×6583] · **Desktop** [0,7 1440×6288]
- Child layers: `Content`
- Assets (mobile):
  - `assets/images/nRmnaYmQ2bBU9tW5cfw8IPRDLw4.png` — layer `Tomb` at [-201,371 792×6071], 1151×10259px, 5.2 MB
  - `assets/images/j3yL0WY8Jp0Fudn00prE6XsVACw.png` — layer `Sky` at [0,7 390×1108], 596×1514px, 578 KB
  - `assets/images/DdFrH1xuj9wKnCb1V2cCwhyUujQ.png` — layer `Lantern` at [38,-5 101×148], 240×382px, 28 KB
  - `assets/images/RXBpca6GqTplpajDfA7doITJQA.png` — layer `Lantern` at [410,517 35×47], 323×506px, 30 KB
  - `assets/images/z8fNGgEf83GUW8GN7ddabomNq0.png` — layer `Cane border` at [31,2526 328×431], 774×952px, 122 KB
  - `assets/images/FLSOOveTOLX34LMuvOegzZoZ2eo.png` — layer `Flower` at [210,2461 198×211], 1094×1166px, 219 KB
  - `assets/images/ndc7VHWOkcPiELsDteUplHBg.png` — layer `Flower 2` at [-4,2805 194×201], 1103×1174px, 223 KB
- Desktop-only assets: `assets/images/uBiouh876wupNLU2FX6v6If8tHQ.png` (Content)
- Text (mobile → font):
  - "IMRAN" — Cormorant 70px/60px w400 ls -0.7px rgb(243, 236, 186)
  - "WEDS" — Cormorant 25px/27px w400 ls 10.5px rgb(243, 236, 186)
  - "ZOYA" — Cormorant 60px/60px w400 ls -0.6px rgb(243, 236, 186)
  - "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْم / Bismillahir Rahmanir Raheem" — Gotu 15px/22.5px w400 ls normal rgb(243, 236, 186) (layer `ॐ श्री गणेशाय नम`)
  - "With the heavenly blessings of" — "Cormorant Upright" 20px/20px w400 ls -0.6px rgb(243, 236, 186) (layer `With the heavenly blessings of Smt. Sita Devi & Sm. Om Puri`)
  - "Mrs. Fatima Begum & Mr. Zafar Ahmed" — "Cormorant Upright" 20px/20px w400 ls -0.6px rgb(243, 236, 186) (layer `With the heavenly blessings of Smt. Sita Devi & Sm. Om Puri`)
  - "——" — "Cormorant Upright" 20px/30px w400 ls -0.6px rgb(243, 236, 186) (layer `and`)
  - "Mrs. Shabana Khan & Mr. Rehan Malik" — "Cormorant Upright" 20px/30px w400 ls -0.6px rgb(243, 236, 186) (layer `Mrs. Lata & Mr. Kishore Kapoor`)
  - "INVITE" — "Cormorant Infant" 80px/96px w400 ls normal rgb(243, 236, 186)
  - "You to join us in the wedding celebrations of" — "Cormorant Upright" 20px/20px w400 ls -1px rgb(243, 236, 186)
  - "Imran" — "Cormorant Upright" 70px/133.07px w400 ls normal rgb(243, 236, 186) (layer `Aaditya`)
  - "&" — "Cormorant Upright" 70px/77px w400 ls normal rgb(243, 236, 186)
  - "Zoya" — Cormorant 70px/42.07px w400 ls normal rgb(243, 236, 186) (layer `Veera`)
  - "Daughter of" — "Cormorant Upright" 20px/20px w400 ls -1px rgb(243, 236, 186) (layer `You to join us in the wedding celebrations of`)
  - "Mrs. Nida Khan & Mr. Arshad Hussain" — "Cormorant Upright" 20px/20px w400 ls -1px rgb(243, 236, 186) (layer `You to join us in the wedding celebrations of`)
  - "On the following events" — "Cormorant Upright" 20px/20px w400 ls -1px rgb(243, 236, 186) (layer `You to join us in the wedding celebrations of`)
  - "Mehendi" — Aboreto 28px/42px w400 ls normal rgb(69, 160, 134) (layer `Event name`)
  - "Friday, March 9th 2026" — Cormorant 17px/17px w400 ls normal rgb(69, 160, 134) (layer `Date and day`)
  - "Atlantis The Royal, Dubai" — Cormorant 17px/17px w400 ls normal rgb(69, 160, 134) (layer `Venue`)
  - "6pm Onwards" — Cormorant 17px/17px w400 ls normal rgb(69, 160, 134) (layer `Time`)
  - "See the route" — Cormorant 13px/13px w700 ls normal rgb(230, 211, 255) (layer `Map link`)
  - "Manjha" — Aboreto 28px/42px w400 ls normal rgb(69, 160, 134) (layer `Event name`)
  - "Friday, March 10th 2026" — Cormorant 17px/17px w400 ls normal rgb(69, 160, 134) (layer `Date and day`)
  - "Sangeet" — Aboreto 28px/42px w400 ls normal rgb(69, 160, 134) (layer `Event name`)
  - "Engagement" — Aboreto 28px/42px w400 ls normal rgb(69, 160, 134) (layer `Event name`)
  - "Friday, March 11th 2026" — Cormorant 17px/17px w400 ls normal rgb(69, 160, 134) (layer `Date and day`)
  - "Nikah" — Aboreto 28px/42px w400 ls normal rgb(69, 160, 134) (layer `Event name`)
  - "Friday, March 12th 2026" — Cormorant 17px/17px w400 ls normal rgb(69, 160, 134) (layer `Date and day`)
  - "Walima" — Aboreto 28px/42px w400 ls normal rgb(69, 160, 134) (layer `Event name`)
  - "Friday, March 17th 2026" — Cormorant 17px/17px w400 ls normal rgb(69, 160, 134) (layer `Date and day`)
  - "Jumeirah Burj Al Arab, Dubai" — Cormorant 17px/17px w400 ls normal rgb(69, 160, 134) (layer `Venue`)
  - "See the route" — Aboreto 50px/57.87px w400 ls normal rgb(220, 221, 166) (layer `join our journey`)
  - "Click to open the map" — Yaldevi 20px/24px w400 ls normal rgb(218, 220, 163)
- Desktop type sizes: Cormorant 100px ("IMRAN"); Cormorant 42px ("WEDS"); Gotu 15px ("بِسْمِ اللّٰهِ الرَّحْمٰنِ الر"); "Cormorant Upright" 30px ("With the heavenly blessings of"); "Cormorant Infant" 100px ("INVITE"); "Cormorant Upright" 150px ("Imran"); "Cormorant Upright" 156px ("&"); Cormorant 150px ("Zoya"); Aboreto 30px ("Mehendi"); Cormorant 14px ("Friday, March 9th 2026"); Aboreto 70px ("See the route"); Yaldevi 20px ("Click to open the map")
- Links: Section 1 → https://missingpiecevites.com/
- Motion:
  - ⟲15 `Ellipse 2`: loop {"opacity": 1, "rotate": 360, "rotateX": 0, "rotateY": 0, "scale": 1.1, "skewX": 0, "skewY": 0, "x": 0, "y": 0} repeat=mirror transition={"delay": 0, "duration": 1, "ease": [0, 0, 1, 1], "type": "tween"}
  - ⟲19 `Desktop`: parallax speed=70 adjustPosition=False offset=0
  - ⟲28 `Sky`: parallax speed=70 adjustPosition=False offset=0
  - ⟲29 `Lantern`: parallax speed=70 adjustPosition=False offset=0
  - ⟲30 `Lantern`: parallax speed=30 adjustPosition=False offset=0
  - ⟲31 `Lantern`: parallax speed=30 adjustPosition=False offset=0
  - ⟲32 `Lantern`: parallax speed=30 adjustPosition=False offset=0
  - ⟲33 `Lantern`: parallax speed=50 adjustPosition=False offset=0
  - ⟲34 `Lantern`: parallax speed=40 adjustPosition=False offset=0
  - ⟲35 `Lantern`: parallax speed=60 adjustPosition=False offset=0
  - ⟲37 `Lantern`: parallax speed=70 adjustPosition=False offset=0
  - ⟲38 `Lantern`: parallax speed=40 adjustPosition=False offset=0
  - ⟲40 `Lantern`: parallax speed=60 adjustPosition=False offset=0
  - ⟲41 `Lantern`: parallax speed=70 adjustPosition=False offset=0
  - ⟲42 `Lantern`: parallax speed=70 adjustPosition=False offset=0
  - ⟲43 `Lantern`: parallax speed=50 adjustPosition=False offset=0
  - ⟲44 `Lantern`: parallax speed=60 adjustPosition=False offset=0
  - ⟲45 `Lantern`: parallax speed=70 adjustPosition=False offset=0
  - ⟲46 `Lantern`: parallax speed=50 adjustPosition=False offset=0
  - ⟲47 `Lantern`: parallax speed=50 adjustPosition=False offset=0
  - ⟲48 `Lantern`: parallax speed=70 adjustPosition=False offset=0
  - ⟲50 `Lantern`: parallax speed=70 adjustPosition=False offset=0
  - ⟲52 `Lantern`: parallax speed=40 adjustPosition=False offset=0
  - ⟲54 `Lantern`: parallax speed=40 adjustPosition=False offset=0
  - ⟲55 `Lantern`: parallax speed=40 adjustPosition=False offset=0
  - ⟲56 `Lantern`: parallax speed=40 adjustPosition=False offset=0
  - ⟲57 `Lantern`: parallax speed=55 adjustPosition=False offset=0
  - ⟲58 `Lantern`: parallax speed=60 adjustPosition=False offset=0
  - ⟲59 `Lantern`: parallax speed=47 adjustPosition=False offset=0
  - ⟲60 `Lantern`: parallax speed=50 adjustPosition=False offset=0
- Sticky inside section: CTA - Location (sticky top 10px), · (sticky top 50px)

### S1. Section 2

- **Mobile** [0,6590 390×2781] · **Desktop** [0,6295 1440×3252]
- Child layers: `Breaker`, `Meet the bride and groom`, `CTA - RSVP`
- Assets (mobile):
  - `assets/images/CxMq9eNVYFWeipRkOH7L6BF7EV4.png` — layer `Section 2` at [0,6590 390×2781], 1350×3716px, 2.3 MB
  - `assets/images/T1dORVl8kMLXNd7ShMJWzCpoHtM.png` — layer `Vintage car` at [-79,6302 548×365], 629×431px, 90 KB
  - `assets/images/54JwjUrKR8txnFhN4dFmme3FzoQ.png` — layer `The frame` at [0,7412 390×584], 506×758px, 43 KB
  - `assets/images/cY7IQeXj6h7Fgv6BdqdJep0Wog.jpeg` — layer `Wedding shoot 5` at [-295,7628 197×299], 1080×1347px, 169 KB
  - `assets/images/xXnKBz7zAAIjiwGmmUlYMqoQkg.jpeg` — layer `Wedding shoot 6` at [-98,7628 197×299], 1080×1347px, 99 KB
  - `assets/images/fKFg2vQEmI70QHKfOSr54pE7KQ4.jpeg` — layer `Wedding shoot 1` at [99,7628 197×299], 1080×1349px, 220 KB
  - `assets/images/vXYo7Ef7EIsZJPtxuKuBSurXF4.jpeg` — layer `Wedding shoot 2` at [296,7628 197×299], 1080×1349px, 279 KB
  - `assets/images/qHgHJGkX2jaNNoyQgK7oKCf8Kw.jpeg` — layer `Wedding shoot 3` at [493,7628 197×299], 1064×1232px, 139 KB
- Desktop-only assets: `assets/images/tIzCBFSDpiJ9EVtGLkT7djLQPSA.jpeg` (Wedding shoot 4)
- Text (mobile → font):
  - "meet the" — Aboreto 21px/25.2px w400 ls normal rgb(251, 237, 226)
  - "bride and groom" — Aboreto 45px/54px w400 ls normal rgb(251, 237, 226)
  - "We are both so delighted that you will be joining us to celebrate what we hope will be one of the ha" — Yaldevi 20px/26px w400 ls normal rgb(251, 237, 226) (layer `We are both so delighted that you are able to join us in celebrating what we hope will be one of the happiest days of our lives. The affection shown to us by so many people since our roka has been incredibly moving, and has touched us both deeply. We would like to take this opportunity to thank everyone most sincerely for their kindness. We are looking forward to see you at the wedding.`)
  - "Please / rsvp" — Aboreto 70px/81.018px w400 ls normal rgb(251, 237, 226) (layer `join our journey`)
  - "Click to message on WhatsApp" — Yaldevi 20px/24px w400 ls normal rgb(251, 237, 226) (layer `Click to open the map`)
- Desktop type sizes: Aboreto 30px ("meet the"); Aboreto 70px ("bride and groom"); Yaldevi 20px ("We are both so delighted that ")
- Links: Section 2 → https://wa.me/91XXXXXXXXXX
- Motion:
  - ⟲15 `Ellipse 2`: loop {"opacity": 1, "rotate": 360, "rotateX": 0, "rotateY": 0, "scale": 1.1, "skewX": 0, "skewY": 0, "x": 0, "y": 0} repeat=mirror transition={"delay": 0, "duration": 1, "ease": [0, 0, 1, 1], "type": "tween"}
  - ⟲106 `CTA - RSVP`: scroll/transform effect trigger=onScrollTarget targets="[{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}},{ref:Ue,target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:600}}]
- Sticky inside section: CTA - RSVP (sticky top 50px), Stack (sticky top 10px), · (sticky top 50px)

### S2. Section 3

- **Mobile** [0,9371 390×3363] · **Desktop** [0,9547 1440×2153]
- Child layers: `Breaker`, `Things to know section`, `CTA - Instagram`
- Assets (mobile):
  - `assets/images/2dFaPNHiZWIx3VvP26NqORM2vMY.png` — layer `Section 3` at [0,9371 390×3363], 596×3568px, 603 KB
  - `assets/images/O07fRruEj5em3moPWz2blxIGqRI.png` — layer `Vintage car` at [-335,8922 1060×706], 520×779px, 128 KB
  - `assets/images/5y8vl5sZQRnq3EHTA5uUoYOFwI.png` — layer `ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1` at [136,9987 119×119], 171×177px, 2 KB
  - `assets/images/ySjcx5lvJ1tclhTZAudrTerk.png` — layer `ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1` at [136,10332 119×119], 170×229px, 1 KB
  - `assets/images/fYRKGxDRZ6jYoWaWFqoL0kvBV2M.png` — layer `ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1` at [136,10668 119×119], 96×231px, 1 KB
  - `assets/images/a6hem7eXgySxttf4hkfazX1KQg.png` — layer `ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1` at [136,11055 119×119], 172×150px, 1 KB
- Desktop-only assets: `assets/images/munXckNtNDlAiOMLLgrVsV1o.png` (Section 3)
- Text (mobile → font):
  - "Things to know" — Aboreto 50px/60px w400 ls normal rgb(105, 107, 54)
  - "To help you feel at ease and enjoy every moment of the celebrations, we’ve gathered a few thoughtful" — Yaldevi 15px/18px w400 ls normal rgb(105, 107, 54) (layer `We are both so delighted that you are able to join us in celebrating what we hope will be one of the happiest days of our lives. The affection shown to us by so many people since our roka has been incredibly moving, and has touched us both deeply. We would like to take this opportunity to thank everyone most sincerely for their kindness. We are looking forward to see you at the wedding.`)
  - "Hashtag" — Aboreto 40px/48px w400 ls normal rgb(105, 107, 54)
  - "While posting photos on social media please use the hashtag - #abkan" — Yaldevi 15px/18px w400 ls normal rgb(105, 107, 54) (layer `#BadriKiDulhania`)
  - "Weather" — Aboreto 40px/48px w400 ls normal rgb(105, 107, 54) (layer `Hashtag`)
  - "It will be mostly sunny with temperature reaching up to 28 degrees at the venue" — Yaldevi 15px/18px w400 ls normal rgb(105, 107, 54) (layer `#BadriKiDulhania`)
  - "Staff" — Aboreto 40px/48px w400 ls normal rgb(105, 107, 54) (layer `Hashtag`)
  - "We recommend the nearby hotel called Bhola Bhawan near the venue for the staff members" — Yaldevi 15px/18px w400 ls normal rgb(105, 107, 54) (layer `#BadriKiDulhania`)
  - "Parking" — Aboreto 40px/48px w400 ls normal rgb(105, 107, 54) (layer `Hashtag`)
  - "Valet parking for all our guests will be available at the venue" — Yaldevi 15px/18px w400 ls normal rgb(105, 107, 54) (layer `#BadriKiDulhania`)
  - "Follow  /  / the  /  / action" — Aboreto 70px/81.018px w400 ls normal rgb(105, 107, 54) (layer `join our journey`)
  - "Click to open our Instagram page" — Yaldevi 20px/24px w400 ls normal rgb(105, 107, 54) (layer `Click to open the map`)
- Desktop type sizes: Aboreto 70px ("Things to know"); Yaldevi 20px ("To help you feel at ease and e"); Aboreto 32px ("Hashtag"); Yaldevi 12px ("While posting photos on social")
- Links: Section 3 → https://missingpieceinvites.com/
- Motion:
  - ⟲15 `Ellipse 2`: loop {"opacity": 1, "rotate": 360, "rotateX": 0, "rotateY": 0, "scale": 1.1, "skewX": 0, "skewY": 0, "x": 0, "y": 0} repeat=mirror transition={"delay": 0, "duration": 1, "ease": [0, 0, 1, 1], "type": "tween"}
  - ⟲108 `CTA - Instagram`: scroll/transform effect trigger=onScrollTarget targets="[{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}},{ref:qe,target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:700}}]
- Sticky inside section: CTA - Instagram (sticky top 50px), Stack (sticky top 10px), · (sticky top 10px)

### S3. Footer

- **Mobile** [0,12734 390×1268] · **Desktop** [0,11700 1440×1229]
- Child layers: `Content`
- Assets (mobile):
  - `assets/images/eel80jhNw27NiwQJozHWWRMaEs.png` — layer `Footer` at [0,12734 390×1268], 596×2043px, 331 KB
  - `assets/images/22xXcSSm9sQYXLb74vUWOaNwXY.png` — layer `Vintage car` at [-199,12388 788×525], 738×738px, 189 KB
- Desktop-only assets: `assets/images/ySQ0SbzHWfVo1ClVjS303cCa9E.png` (Footer)
- Text (mobile → font):
  - "The countdown begins" — "Cormorant Upright" 53px/53.053px w400 ls normal rgb(231, 147, 0) (layer `Title`)
  - "00:00:00:00" — "Cormorant Upright" 34px/34px w500 ls normal rgb(231, 147, 0)
  - "Our families are excited that you are able to join us in celebrating what we hope will be one of the" — "Cormorant Upright" 14px/16.8px w400 ls normal rgb(231, 147, 0) (layer `Our families are excited that you are able to join us in celebrating what we hope will be one of the happiest days of our lives.`)
  - "© Missing Piece 2025" — "Cormorant Upright" 14px/16.8px w400 ls normal rgb(231, 147, 0) (layer `Copyright`)
- Desktop type sizes: "Cormorant Upright" 40px ("The countdown begins"); "Cormorant Upright" 34px ("00:00:00:00"); "Cormorant Upright" 14px ("Our families are excited that ")

## B3. Typography tokens (computed)


**mobile** (family · size · weight · line-height · letter-spacing · colour · transform → uses, example)

| family | size | wt | lh | ls | colour | tt | n | example |
|---|---|---|---|---|---|---|---|---|
| Cormorant | 17px | 400 | 17px | normal | rgb(69, 160, 134) |  | 18 | Friday, March 9th 2026 |
| Aboreto | 28px | 400 | 42px | normal | rgb(69, 160, 134) |  | 6 | Mehendi |
| Cormorant | 13px | 700 | 13px | normal | rgb(230, 211, 255) |  | 6 | See the route |
| Yaldevi | 15px | 400 | 18px | normal | rgb(105, 107, 54) |  | 5 | To help you feel at ease and enjoy every |
| Cormorant Upright | 20px | 400 | 20px | -1px | rgb(243, 236, 186) |  | 4 | You to join us in the wedding celebratio |
| Aboreto | 40px | 400 | 48px | normal | rgb(105, 107, 54) |  | 4 | Hashtag |
| Cormorant Upright | 20px | 400 | 20px | -0.6px | rgb(243, 236, 186) |  | 2 | With the heavenly blessings of |
| Cormorant Upright | 20px | 400 | 30px | -0.6px | rgb(243, 236, 186) |  | 2 | —— |
| Cormorant Upright | 14px | 400 | 16.8px | normal | rgb(231, 147, 0) |  | 2 | Our families are excited that you are ab |
| Manrope | 22px | 600 | 26.4px | -0.44px | rgb(0, 0, 0) |  | 1 | Buy Now |
| Manrope | 18px | 600 | 21.6px | -0.36px | rgb(255, 255, 255) |  | 1 | INR 3999 |
| Cormorant | 70px | 400 | 60px | -0.7px | rgb(243, 236, 186) | uppercase | 1 | IMRAN |
| Cormorant | 25px | 400 | 27px | 10.5px | rgb(243, 236, 186) |  | 1 | WEDS |
| Cormorant | 60px | 400 | 60px | -0.6px | rgb(243, 236, 186) | uppercase | 1 | ZOYA |
| Gotu | 15px | 400 | 22.5px | normal | rgb(243, 236, 186) |  | 1 | بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْم Bi |
| Cormorant Infant | 80px | 400 | 96px | normal | rgb(243, 236, 186) |  | 1 | INVITE |
| Cormorant Upright | 70px | 400 | 133.07px | normal | rgb(243, 236, 186) |  | 1 | Imran |
| Cormorant Upright | 70px | 400 | 77px | normal | rgb(243, 236, 186) |  | 1 | & |
| Cormorant | 70px | 400 | 42.07px | normal | rgb(243, 236, 186) |  | 1 | Zoya |
| Aboreto | 50px | 400 | 57.87px | normal | rgb(220, 221, 166) |  | 1 | See the route |
| Yaldevi | 20px | 400 | 24px | normal | rgb(218, 220, 163) |  | 1 | Click to open the map |
| Aboreto | 21px | 400 | 25.2px | normal | rgb(251, 237, 226) |  | 1 | meet the |
| Aboreto | 45px | 400 | 54px | normal | rgb(251, 237, 226) |  | 1 | bride and groom |
| Yaldevi | 20px | 400 | 26px | normal | rgb(251, 237, 226) |  | 1 | We are both so delighted that you will b |
| Aboreto | 70px | 400 | 81.018px | normal | rgb(251, 237, 226) |  | 1 | Please rsvp |
| Yaldevi | 20px | 400 | 24px | normal | rgb(251, 237, 226) |  | 1 | Click to message on WhatsApp |
| Aboreto | 50px | 400 | 60px | normal | rgb(105, 107, 54) |  | 1 | Things to know |
| Aboreto | 70px | 400 | 81.018px | normal | rgb(105, 107, 54) |  | 1 | Follow   the   action |
| Yaldevi | 20px | 400 | 24px | normal | rgb(105, 107, 54) |  | 1 | Click to open our Instagram page |
| Cormorant Upright | 53px | 400 | 53.053px | normal | rgb(231, 147, 0) |  | 1 | The countdown begins |

**desktop** (family · size · weight · line-height · letter-spacing · colour · transform → uses, example)

| family | size | wt | lh | ls | colour | tt | n | example |
|---|---|---|---|---|---|---|---|---|
| Cormorant | 14px | 400 | 14px | normal | rgb(69, 160, 134) |  | 18 | Friday, March 9th 2026 |
| Aboreto | 30px | 400 | 45px | normal | rgb(69, 160, 134) |  | 6 | Mehendi |
| Cormorant | 14px | 700 | 14px | normal | rgb(230, 211, 255) |  | 6 | See the route |
| Cormorant Upright | 30px | 400 | 30px | -1.5px | rgb(243, 236, 186) |  | 4 | You to join us in the wedding celebratio |
| Aboreto | 32px | 400 | 38.4px | normal | rgb(105, 107, 54) |  | 4 | Hashtag |
| Yaldevi | 12px | 400 | 14.4px | normal | rgb(105, 107, 54) |  | 4 | While posting photos on social media ple |
| Cormorant | 100px | 400 | 60px | -1px | rgb(243, 236, 186) | uppercase | 2 | IMRAN |
| Cormorant Upright | 30px | 400 | 30px | -0.9px | rgb(243, 236, 186) |  | 2 | With the heavenly blessings of |
| Cormorant Upright | 30px | 400 | 45px | -0.9px | rgb(243, 236, 186) |  | 2 | —— |
| Yaldevi | 20px | 400 | 24px | normal | rgb(105, 107, 54) |  | 2 | To help you feel at ease and enjoy every |
| Cormorant Upright | 14px | 400 | 16.8px | normal | rgb(231, 147, 0) |  | 2 | Our families are excited that you are ab |
| Manrope | 22px | 600 | 26.4px | -0.44px | rgb(0, 0, 0) |  | 1 | Buy Now |
| Manrope | 18px | 600 | 21.6px | -0.36px | rgb(255, 255, 255) |  | 1 | INR 3999 |
| Cormorant | 42px | 400 | 60px | 17.64px | rgb(243, 236, 186) |  | 1 | WEDS |
| Gotu | 15px | 400 | 22.5px | normal | rgb(243, 236, 186) |  | 1 | بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْم Bi |
| Cormorant Infant | 100px | 400 | 70px | normal | rgb(243, 236, 186) |  | 1 | INVITE |
| Cormorant Upright | 150px | 400 | 285.15px | normal | rgb(243, 236, 186) |  | 1 | Imran |
| Cormorant Upright | 156px | 400 | 171.6px | normal | rgb(243, 236, 186) |  | 1 | & |
| Cormorant | 150px | 400 | 90.15px | normal | rgb(243, 236, 186) |  | 1 | Zoya |
| Aboreto | 70px | 400 | 81.018px | normal | rgb(220, 221, 166) |  | 1 | See the route |
| Yaldevi | 20px | 400 | 24px | normal | rgb(218, 220, 163) |  | 1 | Click to open the map |
| Aboreto | 30px | 400 | 36px | normal | rgb(251, 237, 226) |  | 1 | meet the |
| Aboreto | 70px | 400 | 84px | normal | rgb(251, 237, 226) |  | 1 | bride and groom |
| Yaldevi | 20px | 400 | 26px | normal | rgb(251, 237, 226) |  | 1 | We are both so delighted that you will b |
| Aboreto | 70px | 400 | 81.018px | normal | rgb(251, 237, 226) |  | 1 | Please rsvp |
| Yaldevi | 20px | 400 | 24px | normal | rgb(251, 237, 226) |  | 1 | Click to message on WhatsApp |
| Aboreto | 70px | 400 | 84px | normal | rgb(105, 107, 54) |  | 1 | Things to know |
| Aboreto | 70px | 400 | 81.018px | normal | rgb(105, 107, 54) |  | 1 | Follow   the action |
| Cormorant Upright | 40px | 400 | 40.04px | normal | rgb(231, 147, 0) |  | 1 | The countdown begins |
| Cormorant Upright | 34px | 500 | 34px | normal | rgb(231, 147, 0) |  | 1 | 00:00:00:00 |

Families used in rendered text: **Aboreto**, **Cormorant**, **Cormorant Infant**, **Cormorant Upright**, **Gotu**, **Manrope**, **Yaldevi**

Local font files (Google Fonts woff2 subsets, grouped by family folder; Framer loads per-unicode-range subsets):
- aboreto: 2 files, e.g. `assets/fonts/aboreto_v2_5DCXAKLhwDDQ4N8bpK3UAlyu.woff2`
- cormorant: 10 files, e.g. `assets/fonts/cormorant_v24_H4cjBXOCl9bbnla_nHIq6quyoqOOag.woff2`
- cormorantinfant: 5 files, e.g. `assets/fonts/cormorantinfant_v22_HhyCU44g9vKiM1sORYSiWeAsLN99xfs9KOOc_agJPrgvYNWZjjhzkQ.woff2`
- cormorantupright: 6 files, e.g. `assets/fonts/cormorantupright_v19_VuJrdM3I2Y35poFONtLdafkUCHw1y1vdhDXUeA.woff2`
- gotu: 4 files, e.g. `assets/fonts/gotu_v18_o-0FIpksx3QOpHsBi7h6.woff2`
- manrope: 9 files, e.g. `assets/fonts/manrope_v23_xn7gYHE41ni1AdIRggqxSuXd.woff2`
- yaldevi: 3 files, e.g. `assets/fonts/yaldevi_v17_cY9afj6VW0NMrDWtDNzCOwlPMq9SLpdxJwvyZRPyBA.woff2`
- (also downloaded but not used in visible text: 05KsVHGDmqXSBXM4yRZ65P8i0s.woff2, 1K3W8DizY3v4emK8Mb08YHxTbs.woff2, 2A4Xx7CngadFGlVV4xrO06OBHY.woff2, 3ZmXbBKToJifDV9gwcifVd1tEY.woff2, 43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2, 4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2, 5A3Ce6C9YYmCjpQx9M4inSaKU.woff2, 5HcVoGak8k5agFJSaKa4floXVu0.woff2, 5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2, 6mJuEAguuIuMog10gGvH5d3cl8.woff2, 867QObYax8ANsfX4TGEVU9YiCM.woff2, A0Wcc7NgXMjUuFdquHDrIZpzZw0.woff2, CfMzU8w2e7tHgF4T4rATMPuWosA.woff2, DOfvtmE1UplCq161m6Hj8CSQYg.woff2, DolVirEGb34pEXEp8t8FQBSK4.woff2, DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2, EOr0mi4hNtlgWNn9if640EZzXCo.woff2, FNfhX3dt4ChuLJq2PwdlxHO7PU.woff2, GIryZETIX4IFypco5pYZONKhJIo.woff2, GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2, H89BbHkbHDzlxZzxi8uPzTsp90.woff2, JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2, NeGmSOXrPBfEFIy5YZeHq17LEDA.woff2, OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2, Oyn2ZbENFdnW7mt2Lzjk1h9Zb9k.woff2, P2Bw01CtL0b9wqygO0sSVogWbo.woff2, Qx95Xyt0Ka3SGhinnbXIGpEIyP4.woff2, UjlFhCnUjxhNfep4oYBPqnEssyo.woff2, VgYFWiwsAC5OYxAycRXXvhze58.woff2, WZ367JPwf9bRW6LdTHN8rXgSjw.woff2, X5hj6qzcHUYv7h1390c8Rhm6550.woff2, Y9k9QrlZAqio88Klkmbd8VoMQc.woff2, b6Y37FthZeALduNqHicBT6FutY.woff2, cRJyLNuTJR5jbyKzGi33wU9cqIQ.woff2, cdAe8hgZ1cMyLu9g005pAW3xMo.woff2, cormorantunicase, cugnVhSraaRyANCaUtI5FV17wk.woff2, efTfQcBJ53kM2pB1hezSZ3RDUFs.woff2, gQhNpS3tN86g8RcVKYUUaKt2oMQ.woff2, gcnfba68tfm7qAyrWRCf9r34jg.woff2, hyOgCu0Xnghbimh0pE8QTvtt2AU.woff2, ia3uin3hQWqDrVloC1zEtYHWw.woff2, ky8ovPukK4dJ1Pxq74qGhOqCYI.woff2, lEJLP4R0yuCaMCjSXYHtJw72M.woff2, mkY5Sgyq51ik0AMrSBwhm9DJg.woff2, oYaAX5himiTPYuN8vLWnqBbfD2s.woff2, otTaNuNpVK4RbdlT7zDDdKvQBA.woff2, pKRFNWFoZl77qYCAIp84lN1h944.woff2, rZ5DdENNqIdFTIyQQiP5isO7M.woff2, syRNPWzAMIrcJ3wIlPIP43KjQs.woff2, tKtBcDnBMevsEEJKdNGhhkLzYo.woff2, tUSCtfYVM1I1IchuyCwz9gDdQ.woff2, u6gJwDuwB143kpNK1T1MDKDWkMc.woff2, vvNSqIj42qeQ2bvCRBIWKHscrc.woff2, wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2, xYYWaj7wCU5zSQH0eXvSaS19wo.woff2, yDtI2UI8XcEg1W2je9XPN3Noo.woff2)

## B4. Colour tokens (computed)

- Text colours (by chars): `rgb(105, 107, 54)` (543), `rgb(251, 237, 226)` (481), `rgb(69, 160, 134)` (397), `rgb(243, 236, 186)` (310), `rgb(231, 147, 0)` (179), `rgb(230, 211, 255)` (78), `rgb(218, 220, 163)` (21), `rgb(220, 221, 166)` (13), `rgb(255, 255, 255)` (8), `rgb(0, 0, 0)` (7)
- Solid backgrounds (by layer count): `rgb(255, 255, 255)` (7), `rgba(255, 255, 255, 0.73)` (1), `rgb(0, 0, 0)` (1), `rgb(248, 104, 0)` (1), `rgba(0, 0, 0, 0.2)` (1)
- Dominant screenshot colours: `#50967b` 20%, `#bcc16c` 17%, `#d1adcc` 14%, `#1e3442` 13%, `#6e5637` 8%, `#d0d28c` 8%, `#ebe7bc` 6%, `#d3be69` 5%, `#6aab85` 4%, `#bb9682` 4%

## B5. Motion spec

### On-load (SSR appear) animations

Framer runs these once on page load (initial → animate). `—` = no animation at that breakpoint.

| layer | appear-id | Phone | Tablet | Desktop/default |
|---|---|---|---|---|
| Lantern | 580408 | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) |
| Tomb | pji9v7 | from {"y": 400} → {} spring(duration 5.6s, bounce 0, delay 0) | from {"y": 400} → {} spring(duration 5.6s, bounce 0, delay 0) | from {"y": 400} → {} spring(duration 5.6s, bounce 0, delay 0) |
| Lantern | jlqrfw | from {"rotate": 20, "y": 300} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 300} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 300} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | ckzdir | from {"rotate": -20, "y": 500} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 500} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 500} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 83frrh | from {"rotate": 30, "y": 300} → {"rotate": 6} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 300} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 300} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 15rpjjx | from {"rotate": -20, "y": 300} → {"rotate": -3} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 300} → {"rotate": -3} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 300} → {"rotate": -3} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1vud5oc | from {"rotate": 10, "y": 600} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 10, "y": 600} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 10, "y": 600} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | us1zdg | from {"rotate": -20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1x4g9mw | from {"rotate": 30, "y": 300} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 300} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 300} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | g7mxb8 | from {"rotate": 20, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1ovkqq5 | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) |
| · | t6l2tj | from {"rotate": 12, "y": 400} → {} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 400} → {} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 400} → {} spring(duration 5.2s, bounce 0.2, delay 0) |
| · | ad8d1y | from {"rotate": 15, "y": 400} → {} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 15, "y": 400} → {} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 15, "y": 400} → {} spring(duration 5.2s, bounce 0.2, delay 0) |
| · | 1ons52x | from {"rotate": -10, "y": 400} → {} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 400} → {} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 400} → {} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 3c5764 | from {"rotate": -20, "y": 200} → {"rotate": 6} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 200} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 200} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | xr8um8 | from {"rotate": 12, "y": 300} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 300} → {"rotate": 17} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 300} → {"rotate": 17} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | mktbyu | from {"rotate": -10, "y": 400} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 400} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 400} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1jlibvf | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1c14cnh | from {"rotate": -20, "y": 200} → {"rotate": 6} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 200} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 200} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1oy3sr4 | from {"rotate": 12, "y": 300} → {"rotate": -4} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 300} → {"rotate": 17} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 300} → {"rotate": 17} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1n5z3u1 | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 11dniuc | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | zo72sa | from {"rotate": -10, "y": 500} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 500} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 500} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | z5qqw6 | from {"rotate": 20, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1l3by8e | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 11cdq0k | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 19b6s78 | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 6kotxv | from {"rotate": -17, "y": 100} → {"rotate": 3} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 3} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 3} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1ssyrcn | from {"rotate": -17, "y": 100} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1xnpiuh | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1qk0mr9 | from {"rotate": -20, "y": 200} → {"rotate": 6} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 200} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 200} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1soyhpd | from {"rotate": 12, "y": 300} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 300} → {"rotate": 17} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 300} → {"rotate": 17} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 3vqe7g | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1qdcszk | from {"rotate": -10, "y": 400} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 400} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 400} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 72506p | from {"rotate": 20, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | auz7ob | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 16pzyar | from {"rotate": -17, "y": 100} → {"rotate": 11} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": -10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": -10} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1d82w17 | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | mxm9w9 | from {"rotate": -17, "y": 100} → {"rotate": 3} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 3} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 3} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | swxdkf | from {"rotate": -17, "y": 100} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1rq3o8q | from {"rotate": -20, "y": 200} → {"rotate": 6} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 200} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 200} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 8rhag9 | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1ifhwra | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | p9xrcb | from {"rotate": 12, "y": 300} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 300} → {"rotate": 17} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 300} → {"rotate": 17} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 11ruyg0 | from {"rotate": -10, "y": 400} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 400} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 400} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | x8dcrz | from {"rotate": 20, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 10dvmsh | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | foo9pt | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | s3ig2n | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1ptyn4e | from {"rotate": -17, "y": 100} → {"rotate": -10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": -10} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | upm8pf | from {"rotate": -17, "y": 100} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | ai1k17 | from {"rotate": -20, "y": 200} → {"rotate": 6} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 200} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 200} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | ccdy28 | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | g4ruz3 | from {"rotate": 20, "y": 200} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1rv1tqc | from {"rotate": -10, "y": 400} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 400} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 400} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | f2ws77 | from {"rotate": 12, "y": 300} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 300} → {"rotate": 17} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 300} → {"rotate": 17} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1bw8czn | from {"rotate": 20, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1dx71j5 | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 5uss3l | from {"rotate": -17, "y": 100} → {"rotate": -16} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": -16} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": -16} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1m3uvhb | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1kryfvp | from {"rotate": -17, "y": 100} → {"rotate": 11} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 21} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 21} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | c5wmr5 | from {"rotate": -17, "y": 100} → {"rotate": 6} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 6} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 6} spring(duration 5.2s, bounce 0.2, delay 0) |
| Event Card - Desktop , Tablet, Event Card - Phone | 1m1xn83 | from {"opacity": 0.001} → {} spring(duration 0.4s, bounce 0.2, delay 0) | from {"opacity": 0.001} → {} spring(duration 0.4s, bounce 0.2, delay 0) | from {"opacity": 0.001} → {} spring(duration 0.4s, bounce 0.2, delay 0) |

### Infinite loop effects (2)

| ref | layer | loop target | repeat | transition | |
|---|---|---|---|---|---|
| ⟲15 | Ellipse 2 | {"rotate": 360, "scale": 1.1} | mirror | tween(1s, ease [0, 0, 1, 1], delay 0) | delay 0 |
| ⟲26 | Add your music file | {"scale": 1.1} | mirror | spring(duration 1s, bounce 0.15, delay 0) | delay 0 |

### Scroll-linked transform effects (4)

| ref | layer | trigger | targets (start → end) | extra |
|---|---|---|---|---|
| ⟲103 | CTA - Location | onScrollTarget | [{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}},{ref:Ie,target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:80}}] | {"__framer__transformViewportThreshold": 1} |
| ⟲104 | ? | onScrollTarget | [{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}},{ref:Ie,target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:700}}] | {"__framer__transformViewportThreshold": 0} |
| ⟲106 | CTA - RSVP | onScrollTarget | [{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}},{ref:Ue,target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:600}}] | {"__framer__transformViewportThreshold": 0} |
| ⟲108 | CTA - Instagram | onScrollTarget | [{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}},{ref:qe,target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:700}}] | {"__framer__transformViewportThreshold": 0} |

### Appear-on-scroll-into-view effects (3)

| ref | layer | enter (from) | animate (to) | transition | flags |
|---|---|---|---|---|---|
| ⟲0 | Variant 1 | {"opacity": 0} | {} | spring(duration 1s, bounce 0.2, delay 0) | once=False thr=0 exit={"opacity": 0} |
| ⟲22 | Buy button stack | {"opacity": 0} | {} | spring(duration 3s, bounce 0.2, delay 0) | once=False thr=0 exit={"opacity": 0} |
| ⟲24 | framer-1uvcvla | {"opacity": 0} | {} | spring(duration 1s, bounce 0.2, delay 0) | once=False thr=0 exit={"opacity": 0} |

### Parallax (60)

| ref | layer | speed | adjust | offset |
|---|---|---|---|---|
| ⟲19 | Desktop | speed 70 | adjust False | offset 0 |
| ⟲28 | Sky | speed 70 | adjust False | offset 0 |
| ⟲29 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲30 | Lantern | speed 30 | adjust False | offset 0 |
| ⟲31 | Lantern | speed 30 | adjust False | offset 0 |
| ⟲32 | Lantern | speed 30 | adjust False | offset 0 |
| ⟲33 | Lantern | speed 50 | adjust False | offset 0 |
| ⟲34 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲35 | Lantern | speed 60 | adjust False | offset 0 |
| ⟲37 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲38 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲39 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲40 | Lantern | speed 60 | adjust False | offset 0 |
| ⟲41 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲42 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲43 | Lantern | speed 50 | adjust False | offset 0 |
| ⟲44 | Lantern | speed 60 | adjust False | offset 0 |
| ⟲45 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲46 | Lantern | speed 50 | adjust False | offset 0 |
| ⟲47 | Lantern | speed 50 | adjust False | offset 0 |
| ⟲48 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲50 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲52 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲53 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲54 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲55 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲56 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲57 | Lantern | speed 55 | adjust False | offset 0 |
| ⟲58 | Lantern | speed 60 | adjust False | offset 0 |
| ⟲59 | Lantern | speed 47 | adjust False | offset 0 |
| ⟲60 | Lantern | speed 50 | adjust False | offset 0 |
| ⟲62 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲64 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲65 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲67 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲68 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲69 | Lantern | speed 50 | adjust False | offset 0 |
| ⟲70 | Lantern | speed 45 | adjust False | offset 0 |
| ⟲72 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲73 | Lantern | speed 50 | adjust False | offset 0 |
| ⟲75 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲76 | Lantern | speed 55 | adjust False | offset 0 |
| ⟲77 | Lantern | speed 58 | adjust False | offset 0 |
| ⟲79 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲80 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲81 | Lantern | speed 55 | adjust False | offset 0 |
| ⟲82 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲83 | Lantern | speed 65 | adjust False | offset 0 |
| ⟲84 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲86 | Lantern | speed 65 | adjust False | offset 0 |
| ⟲87 | Lantern | speed 50 | adjust False | offset 0 |
| ⟲89 | Lantern | speed 60 | adjust False | offset 0 |
| ⟲91 | Lantern | speed 44 | adjust False | offset 0 |
| ⟲93 | Lantern | speed 48 | adjust False | offset 0 |
| ⟲95 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲96 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲97 | Lantern | speed 57 | adjust False | offset 0 |
| ⟲98 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲100 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲101 | Lantern | speed 65 | adjust False | offset 0 |

### Hover / tap (4)

| ref | layer | kind | value |
|---|---|---|---|
| ⟲4 | ? | whileTap | {"scale": 0.9} |
| ⟲5 | ? | whileTap | {"scale": 0.9} |
| ⟲11 | ? | whileTap | {"scale": 0.9} |
| ⟲12 | ? | whileTap | {"scale": 0.9} |

### Code components (props as compiled)

- ⟲2 (SmoothScroll_Prod.C52spj5S.mjs): `{"intensity": "{title:`Intensity`,type:d.Number,defaultValue:10,min:0,description:`More components at [Framer University](https://frameruni.link/cc).`}"}`
- ⟲6 (SlideShow.4lMJrd0i.mjs): `{"background": "#EBEBEB", "trackColor": "#FFFFFF", "font": {"fontSize": 12}, "progressColor": "#333333", "srcUrl": "https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3", "srcType": "URL", "pauseOnExit": true, "borderRadius": 8, "padding": 15, "progress": 0, "volume": 25, "loop": false, "playing": true, "autoPlay": true, "showTime": true, "showTrack": true, "showPlayPause": true, "onPlayGlobalPauseOption": "continue", "trackHeight": 4, "gap": 15, "height": 50, "width": 240}`
- ⟲10 (SlideShow.4lMJrd0i.mjs): `{"startFrom": "i", "direction": "c", "effectsOptions": "p", "autoPlayControl": "m", "dragControl": "h", "alignment": "v", "gap": "S", "padding": "w", "paddingPerSide": "te", "paddingTop": "D", "paddingRight": "O", "paddingBottom": "ne", "paddingLeft": "k", "itemAmount": "A", "fadeOptions": "j", "intervalControl": "N", "transitionControl": "re", "arrowOptions": "ie", "borderRadius": "ae", "progressOptions": "oe", "style": "se", "slots": "<0 slides: >"}`
- ⟲16 (bKXkkad3R11VPbbI_CQgPGqCpAB9TMZPsedP0zkIb_Q.CJ6koNBh.mjs): `{"alignment": "center", "arrowOptions": {"arrowFill": "rgba(0, 0, 0, 0.2)", "arrowGap": 10, "arrowPadding": 20, "arrowPaddingBottom": 0, "arrowPaddingLeft": 0, "arrowPaddingRight": 0, "arrowPaddingTop": 0, "arrowPosition": "auto", "arrowRadius": 40, "arrowShouldFadeIn": false, "arrowShouldSpace": true, "arrowSize": 40, "showMouseControls": false}, "autoPlayControl": true, "borderRadius": 39, "direction": "left", "dragControl": false, "effectsOptions": {"effectsHover": true, "effectsOpacity": 1, "effectsPerspective": 1200, "effectsRotate": 0, "effectsScale": 1, "playOffscreen": false}, "fadeOptions": {"fadeAlpha": 0, "fadeContent": false, "fadeInset": 0, "fadeWidth": 25, "overflow": false}, "gap": 0, "height": "100%", "id": "xRuhSRQYV", "intervalControl": 2, "itemAmount": 1, "layoutId": "xRuhSRQYV", "padding": 0, "paddingBottom": 0, "paddingLeft": 0, "paddingPerSide": false, "paddingRight`
- ⟲20 (bKXkkad3R11VPbbI_CQgPGqCpAB9TMZPsedP0zkIb_Q.CJ6koNBh.mjs): `{"intensity": 20}`
- ⟲21 (bKXkkad3R11VPbbI_CQgPGqCpAB9TMZPsedP0zkIb_Q.CJ6koNBh.mjs): `{"height": "100%", "id": "c6wRh_T7z", "intensity": 10, "layoutId": "c6wRh_T7z", "width": "100%"}`
- ⟲27 (bKXkkad3R11VPbbI_CQgPGqCpAB9TMZPsedP0zkIb_Q.CJ6koNBh.mjs): `{"background": "rgb(248, 104, 0)", "borderRadius": 8, "bottomLeftRadius": 8, "bottomRightRadius": 8, "font": {}, "gap": 15, "height": "100%", "id": "tZGvHpyZZ", "isMixedBorderRadius": false, "layoutId": "tZGvHpyZZ", "loop": true, "name": "Add your music file", "onPlayGlobalPauseOption": "continue", "padding": 14, "paddingBottom": 14, "paddingLeft": 14, "paddingPerSide": false, "paddingRight": 14, "paddingTop": 14, "pauseOnExit": true, "playing": true, "progress": 2, "progressColor": "rgb(255, 255, 255)", "showPlayPause": true, "showTime": false, "showTrack": false, "srcFile": "https://framerusercontent.com/assets/7dqA8jlZHij9fuyhj602jarV4eg.mp3", "srcType": "Upload", "srcUrl": "https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3", "style": {"height": "100%", "width": "100%"}, "topLeftRadius": 8, "topRightRadius": 8, "trackColor": "rgb(255, 255, 255)", "volume": 100, "w`
- ⟲109 (bKXkkad3R11VPbbI_CQgPGqCpAB9TMZPsedP0zkIb_Q.CJ6koNBh.mjs): `{"color": "rgb(231, 147, 0)", "date": "2026-03-10T00:00:00.000Z", "displayProps": {"dayLabel": "D", "digitCount": false, "hourLabel": "H", "labelSpace": true, "labelType": false, "minuteLabel": "M", "numberSpace": false, "secondLabel": "S", "showHours": true, "showMinutes": true, "showSeconds": false, "tabularFont": true}, "font": {"fontFamily": "\"Cormorant Upright\", \"Cormorant Upright Placeholder\", serif", "fontSize": "34px", "fontStyle": "normal", "fontWeight": 500, "letterSpacing": "0em", "lineHeight": "1em"}, "height": "100%", "id": "jzHlEdvhI", "labelColor": "rgb(231, 147, 0)", "layoutId": "jzHlEdvhI", "pickTime": 0, "width": "100%"}`

### Scroll-sampled transform changes (evidence; includes time-based loops)

- mobile: Add your music file; Sky; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Phone; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern
- tablet: Add your music file; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Desktop; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern
- desktop: Add your music file; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Desktop; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern

### JS modules (../../framer-source)

| file | KB | role | features | layer names (first) |
|---|---|---|---|---|
| `LpQMHSxlP.BV_TjaQH.mjs` | 6 | Framer smart component |  | Variant 1, Buy button - 1999, ₹ 5999 |
| `KHQgVYK_f.BtzvXOU1.mjs` | 4 | Framer smart component | appear | Variant 1, Missing Piece Logo |
| `rolldown-runtime.Bi-D_2cA.mjs` | 0 | runtime/bootstrap |  |  |
| `index.es.Dpw95zhL.mjs` | 4 | runtime/bootstrap |  |  |
| `Badge.iZHkKxBv.mjs` | 0 | runtime/bootstrap |  |  |
| `OIjZRBmWDcIE2B6qgG1j.BbHRswbJ.mjs` | 3 | shared helper/code component | hover |  |
| `siteMetadata.CQB96fIh.mjs` | 0 | page metadata (breakpoints, section anchors, SEO) |  |  |
| `bMSELzOfJ.C_lwmCl2.mjs` | 5 | Framer smart component |  | Desktop, Phone, CTA - 1, join our journey, Click to open the map |
| `z2hMi6BSQ.DaNEXbMa.mjs` | 1 | page metadata (breakpoints, section anchors, SEO) |  |  |
| `SmoothScroll_Prod.C52spj5S.mjs` | 16 | SmoothScroll code component (bundled Lenis; duration = intensity/10) | lenis |  |
| `SlideShow.4lMJrd0i.mjs` | 35 | Framer SlideShow code component (carousel: autoplay, interval, drag, arrows, dots) | audio, countdown, slideshow, hover, tap |  |
| `script_main.dJOktoGP.mjs` | 16 | runtime/bootstrap |  |  |
| `toplevel-deps.D9ZY1xlT.mjs` | 75 | runtime/bootstrap | hover, tap | Variant 1, Variant 4, Home-Desktop-Scroll, White and black, Home-Phone-Sroll, Phone View |
| `bKXkkad3R11VPbbI_CQgPGqCpAB9TMZPsedP0zkIb_Q.CJ6koNBh.mjs` | 238 | page component (route) – contains the page layer tree + motion props | audio, countdown, slideshow, appear, scroll-transform, loop, parallax | Variant 1, ॐ श्री गणेशाय नम, Desktop, Phone, You to join us in the wedding celebrations of, CTA - 1 |
| `react.BaQrxSvd.mjs` | 141 | runtime library (react) | audio, hover |  |
| `motion.DWIk71gU.mjs` | 151 | runtime library (motion) | hover, tap |  |
| `framer.CkRZfaDr.mjs` | 421 | runtime library (framer) | hover, tap |  |
