# Meenaya — rebuild spec

South-Indian (Tamil/Hindu) re-skin of the **city** template: oil-painted sky full of rising sky-lanterns over a multi-coloured temple gopuram, pink palace courtyard, teal invite band with Ganesha + Devanagari mantra, six cream oval event cards, vintage-car breakers between lilac / olive / navy damask bands, ring CTAs, countdown. Demo couple Vishu & Kavya. Price INR 3999, checkout `https://rzp.io/rzp/meenaaya`. Source of truth for all numbers below: Part B (generated) + `layer-tree.json` / `animations.json` in this folder; per-breakpoint overrides were read from the compiled page module `../../framer-source/-XZpmxfF1qm1oVTXMUajuqutYRzxhY2USEO22jmpgfI.DytGr8IV.mjs` (Phone variant id `QCtUGa31B`, Tablet `zeQhn15tT`, Desktop `y0UHjE6AP`).

## A1. Recommended stack

- **Next.js / React + Motion (framer-motion) + Lenis.** Everything used maps 1:1 to Motion: on-load `initial→animate` springs (lanterns, names, gopuram), `useScroll`+`useTransform` for parallax and for the scroll-linked CTA drift, infinite mirror loops (CTA ring pulse, music button), `whileInView` fades. No WebGL, no canvas.
- Lenis: `SmoothScroll_Prod` with `duration = intensity / 10`; intensity **20 on Phone (→ `duration: 2`), 10 on Tablet/Desktop (→ 1)** (override `{QCtUGa31B:{intensity:20}}` on a default of 10). 2 s on phones feels floaty; 1–1.2 s everywhere is a reasonable rebuild default.
- Breakpoints (Framer): Phone `≤809.98px`, Tablet `810–1199.98px`, Desktop `≥1200px`. Authored at 390 and 1440; Tablet reuses Desktop layers at 1024 (page heights: mobile 14,216 / tablet 12,498 / desktop 12,923).
- Parallax semantics (verified from `animations.json → scroll_samples`): Framer `speed s` ⇒ `translateY = scrollY × (1 − s/100)` (speed 70 → 0.3 × scroll, speed 30 → 0.7 × scroll). Implement as `useTransform(scrollY, v => v * (1 - s/100))`.
- Art is 100 % raster; the phone hero PNG `assets/images/uQ5GdDW5jaPT8LYNBYabSn2bj0.png` is 1168×12275 / 6.9 MB and the desktop Section-1 background `assets/images/cyIPT3IPm257uiP1lpxhaxTt8E.png` 1386×5741 / 4.5 MB — slice them (sky / gopuram / courtyard / teal tile) and serve AVIF; the teal band below the courtyard can be a repeating damask tile.

## A2. Page shell & z-order

```
<body bg #fff>  (white shows during cold load)
  Lenis smooth scroll (whole page)
  [sticky z10] Buy pill        — DEMO ONLY (mobile: sticky top 620 → pill (72,636) 246×48, centred, rgba(255,255,255,.73) + blur 8, radius 38.81; desktop: sticky top 0 → (1154,31))
  [sticky z10] Music toggle    — Framer Audio, bg rgb(207,47,42); mobile 40×40 radius 20 at (321,638); desktop ~28×29 radius 8 at (1240,110)
  [sticky z10] Watermark × 5 (mobile) / × 4 (desktop) — DEMO ONLY ("Missingpiece" logo assets/images/3vpFOuN5tHb2JuYqzoPGPaRcA.png, opacity .37) + "Trans" overlay assets/images/CrkrJDdeoM65OHFWoOmjt0Jln9Y.png (392×850, transparent)
  Main Container
    Section 1  Hero + Invite + Events + Map CTA                  (m [0,7] h 6797 / d h 6283)
    Section 2  Car breaker + Meet the B&G + SlideShow + RSVP CTA  (m 2781 / d 3252)   z3
    Section 3  Car breaker + Things to know + Instagram CTA       (m 3363 / d 2153)   z3
    Footer     Car breaker + Countdown + closing + gopuram        (m 1268 / d 1229)   z4 (z3 desktop)
```
Sections are stacked with `overflow: visible` for the breakers: each later section has a higher z so its full-bleed damask background PNG covers the sticky CTA of the previous section as it scrolls up. Each section's `Breaker` is a near-zero-height stack at the very top holding an absolutely-positioned vintage-car PNG (z 2–5) that straddles the band seam (the car starts ~290–450 px above the seam).

## A3. Sections

### Section 1 — Hero, invite, events, map CTA
- **Layers back→front (phone):** `Sky` z0 `assets/images/j3yL0WY8Jp0Fudn00prE6XsVACw.png` (596×1514, shown 390×1108, oil-textured blue→orange) → `Names + Lanterns 2` z1 → `Lanterns 1` z2 (2 × `Lanter stack`) → `Tomb` z2 `assets/images/uQ5GdDW5jaPT8LYNBYabSn2bj0.png` at [-188,344 766×6673] (gopuram + pink courtyard with fountain + teal damask continuing down to the CTA) → `Invite` z2 → `Events` → `CTA - Location` z3 sticky → `Spacer` z3 (300 px phone / 547 desktop).
- **Desktop/Tablet:** a single background image on `Content`: `assets/images/cyIPT3IPm257uiP1lpxhaxTt8E.png` (1440×6283 box) + three lantern rows (`Lanterns 1` 172 px, `Names + Lanterns 2` 200 px, `Lanterns 3` 218 px), all `mix-blend-mode: hard-light`; `Invite` has `padding-top: 1605px` so its text starts below the painted gopuram (Ganesha at y 2341).
- **Lanterns:** one PNG `assets/images/nc35y7b0Zuw1Gp5B9Uyd0lzjxKM.png` (1024×1536, pink/rainbow glowing paper lantern) reused 13× (phone) / 22× (desktop) at 20–101 px wide, each with a resting tilt (−13° … +17°).
- **Hero names** (component `Couple's names`, props `tml4boL7l` = "Vishu", `dJVbfF52C` = "Kavya"): "VISHU" / "WEDS" / "KAVYA" — Cormorant 51/25/51 px (desktop 100/42/100), uppercase, colour `#fffdeb`, "WEDS" letter-spacing 10.5 px (17.64 desktop); centred at y 166–313 (phone).
- **Invite block** (on teal; all `#f3ecba`): mantra "ॐ श्री गणेशाय नम" Gotu 15 px → Ganesha line-art `assets/images/tjsmDC8g305SmMs98B3ABqR5QE.png` 134×134 (166 desktop) → "With the heavenly blessings of" / "Smt. Parvathi Ammal & Shri Krishnan Iyer" / "——" / "Smt. Kamakshi Ammal & Shri Srinivasan Iyer" (Cormorant Upright 20 px, ls −0.6; desktop 30) → "INVITE" Cormorant Infant 80 px (100) → "You to join us in the wedding celebrations of" (Cormorant Upright 20, ls −1) → "Vishu" Cormorant Upright 70 (150) / "&" 70 (156) / "Kavya" **Cormorant** 70 (150) → "Daughter of" / "Smt. Parvathi & Shri K. Ramaswamy" → "On the following events".
- **Event cards** (component `Event Card - Phone` / `Event Card - Desktop ` / `Tablet`; props `b0Odmcs_Z` event, `I7wqgbAd_` date, `Oz7wr6hEc` venue, `Ee2cAuq7F` time, plus unused `cover` and `location`): `Cane border` = cream oval with gold rim `assets/images/z8fNGgEf83GUW8GN7ddabomNq0.png` (328×431 phone, radius 158.24, `box-shadow 0 0 19.1px rgba(0,0,0,.8)`), `Flower` `assets/images/FLSOOveTOLX34LMuvOegzZoZ2eo.png` top-right (198×211) and `Flower 2` `assets/images/ndc7VHWOkcPiELsDteUplHBg.png` bottom-left rotated −14°. Text inside the oval: name Aboreto 28 px (30 desktop) teal `#45a086`; date/venue/time Cormorant 17 px (14 desktop) `#45a086`; "See the route" Cormorant 13 px bold `#e6d3ff`. Phone: 1 column, card box 577×472 (centred, overflowing the 390 viewport), pitch 472 px; Desktop: flex-wrap 2 columns of 480×400, gap 10 (x 235 / 725). Tablet card 322×348.
- **Map CTA** (`CTA - Location`, sticky top 10, inner stack sticky top 50): component `CTA - Maps` — "See the route" Aboreto 50 px (70 desktop) `#dcdda6`, "Click to open the map" Yaldevi 20 `#dadca3`, padding-top 200 px; below it the link frame `Section 1` (99 px tall) with `Ellipse 2` (115–141 px, 2 px border `#dcdda6`) and `Ellipse 1` (66 px, 9 px border). Link: `https://missingpiecevites.com/` (typo placeholder).
- **On-load:** `Tomb` from `y 400` spring 5.6 s bounce 0; 25 lanterns from `{rotate: ±10…30, y: 100…900}` to their resting tilt, spring 5.2 s bounce 0.2 (full list in Part B B5; a few phone targets differ, e.g. `1siadhm` → 6° phone / −7° others); the three name lines from `{y:400, rotate:12 | 15 | −10}` → 0, spring 5.2 s bounce .2; event cards `opacity .001→1` spring 0.4 s.
- **Scroll:** parallax `Sky` 70, names (`Phone` / `Desktop` stack) 70, lanterns 30–70 (one phone lantern override speed 50). `CTA - Location` scroll-transform `onScrollTarget` y 0→80 (desktop, viewport threshold 1) / 0→700 (phone, threshold 0); phone `Spacer` also gets y 0→700.
- **Loop:** `Ellipse 2` `{rotate:360, scale:1.1}` tween 1 s linear, mirror.

### Section 2 — Meet the bride & groom + RSVP
- Background `assets/images/CxMq9eNVYFWeipRkOH7L6BF7EV4.png` (lilac damask, 1350×3716; same file on desktop).
- Breaker: `Vintage car` (blue Mercedes, front view) `assets/images/T1dORVl8kMLXNd7ShMJWzCpoHtM.png` at [-79,6516 548×365] phone / [226,5797 988×658] desktop, z2 — straddles the teal/lilac seam.
- Text (`#fbede2`): "meet the" Aboreto 21 (30), "bride and groom" Aboreto 45 (70), message Yaldevi 20/26 in a 270-px (phone) / 840-px (desktop) column.
- **SlideShow** (Framer SlideShow, id `xRuhSRQYV`): 6 slots (`Wedding shoot 1–6` → HbWy…, gXWp…, VgBp…, 4moR…, 4moR…, gXWp… — 4 unique photos `assets/images/HbWyQm5QqRuXQY7LxMf5kx10akU.png`, `assets/images/gXWpfu1hEOSPMvZeJtINB07pfJU.png`, `assets/images/VgBpHrwsihOjP7HT4E3SSrxEs0.png`, `assets/images/4moRDGJdHuGozf1nEo8Y2t4pdw.png`, ~1030×1835); autoplay, interval **2 s**, direction left, drag off, 1 item, radius 39, dots (6 px, gap 7, white, inactive opacity .5, inset 40), arrows 40 px `rgba(0,0,0,.2)`. Slides 197×299 (phone) / 350×530 (desktop) behind (`z0`) the cream baroque frame `assets/images/54JwjUrKR8txnFhN4dFmme3FzoQ.png` (z1; 390×584 phone, 691×1035 desktop).
- RSVP CTA (`CTA - RSVP`, sticky top 50 / inner `Stack` sticky top 10): "Please / rsvp" Aboreto 70 `#fbede2`, "Click to message on WhatsApp" Yaldevi 20; ring variant cream `#fbede2`; link `https://wa.me/91XXXXXXXXXX`. Scroll-transform y 0→600 (phone 850).

### Section 3 — Things to know + Instagram
- Background: phone `assets/images/2dFaPNHiZWIx3VvP26NqORM2vMY.png` (596×3568 olive damask), desktop/tablet `assets/images/munXckNtNDlAiOMLLgrVsV1o.png`.
- Breaker: black vintage car `assets/images/O07fRruEj5em3moPWz2blxIGqRI.png` at [-335,9136 1060×706] phone (z5) / [-175,8762 1790×1192] desktop.
- "Things to know" Aboreto 50 (70) + intro Yaldevi 15 (20), olive `#696b36`. 4 `InfoItem`s (icon 119 px phone / 71 desktop, title Aboreto 40 (32), text Yaldevi 15 (12)): Hashtag `assets/images/5y8vl5sZQRnq3EHTA5uUoYOFwI.png` (Instagram glyph), Weather `assets/images/ySjcx5lvJ1tclhTZAudrTerk.png` (C°), Staff `assets/images/fYRKGxDRZ6jYoWaWFqoL0kvBV2M.png` (person), Parking `assets/images/a6hem7eXgySxttf4hkfazX1KQg.png` (car). Phone: vertical list (pitch ~345 px); desktop: row of 4 × 233 px, gap 10.
- Instagram CTA (sticky top 50 / inner 10): "Follow / the / action" Aboreto 70 olive (desktop "Follow" + "the action"), "Click to open our Instagram page"; ring variant olive `#696b36`; link `https://missingpieceinvites.com/`. Scroll-transform y 0→700 (phone 1100).

### Footer
- Background: phone `assets/images/tkkXhQriBw9Rr0mZOj2I9jY7IA.png` (596×2181, navy starry sky with the lit gopuram at the bottom), desktop `assets/images/7Rkp2TXFX8Lomrn68coHcBaIdpY.png` (1536×1625).
- Breaker: teal convertible `assets/images/22xXcSSm9sQYXLb74vUWOaNwXY.png` at [-199,12602 788×525] phone / [102,11134 1236×823] desktop.
- "The countdown begins" Cormorant Upright 53 (40 desktop) `#e79300`; **Countdown** target `2026-03-10T00:00:00.000Z`, `pickTime 0`, show D/H/M (seconds off), tabular, labels off, Cormorant Upright 34 w500 `#e79300` → `00:00:00:00` now; closing line + "© Missing Piece 2025" Cormorant Upright 14 `#e79300`.

## A4. Shared components to build once

| Component | Props | Notes |
|---|---|---|
| `CoupleNames` | first, joiner ("weds"), second | caps Cormorant; per-line rise-with-tilt on load; parallax 70 |
| `Lantern` | x, y, size, restRotate, fromRotate, fromY, parallaxSpeed | single PNG, `mix-blend-mode: hard-light` (desktop rows), spring 5.2 s bounce .2 |
| `InviteBlock` | mantra, deityImage, blessingLines[], names, relationLine, brideParents, eventsIntro | Gotu for Devanagari |
| `EventCard` | name, date, venue, time, mapUrl, (cover) | cream oval + 2 flower stickers; `cover` unused in this demo |
| `RingCTA` | title, subtitle, href, ringColor | 66 px ring (9 px border) + 115–141 px ring (2 px) with `scale 1→1.1` mirror loop 1 s; wrapper sticky + scroll-linked `y` drift |
| `CarBreaker` | image, rect per breakpoint | absolutely positioned across the seam; no motion |
| `SlideShow` | slides[], intervalS=2 | Embla/Keen; radius 39; inside frame PNG |
| `InfoItem` | icon, title, text | |
| `Countdown` | targetISO, showSeconds=false | zero-pads, `00:00:00:00` after the date |
| `MusicToggle` | src, loop | Framer Audio `playing: true, loop: true, pauseOnExit: true, volume 100`; idle pulse `scale 1.1` spring 1 s bounce .15 mirror; autoplay will be blocked until a tap |

## A5. Demo-only — drop it
- Buy pill (`Buy button stack`, "Buy Now / INR 3999" → `https://rzp.io/rzp/meenaaya`) and its 3 s appear fade.
- 5 (phone) / 4 (desktop) Watermark layers + "Trans" overlay.
- Framer `Badge.*.mjs`, analytics.
- Placeholder links: map → `missingpiecevites.com` (typo), WhatsApp `91XXXXXXXXXX`, Instagram → `missingpieceinvites.com`.
- City leftovers: venue "Rambagh, Jaipur" ×6, "#abkan", "Bhola Bhawan", layer names `Tomb`, `Aaditya`, `Veera`, `#BadriKiDulhania`, `Smt. Sita Devi & Sm. Om Puri`, `Mrs. Lata & Mr. Kishore Kapoor`, "roka" in the story layer name (visible copy says "Nichayathartham"); "© Missing Piece 2025".


---

# Part B — generated reference data

Everything below is generated from `rebuild/layer-tree.json`, `rebuild/animations.json`, `raw/section-digest.json` and `assets-manifest.json` (Playwright-computed values at 390×844 mobile and 1440×900 desktop). Rects are `[x,y w×h]` in CSS px, page coordinates.

Page heights: mobile 14216px, tablet 12498px, desktop 12923px


## B1. Persistent overlays (sticky / fixed layers)

| Viewport | Layer | rect | style | contains |
|---|---|---|---|---|
| mobile | Watermark | [0,10 390×1] | position=sticky, top=10px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| mobile | Watermark | [0,10 390×1] | position=sticky, top=10px, z=10 | Watermark, Variant 1, Missing Piece Logo, Trans |
| mobile | Watermark | [0,10 390×1] | position=sticky, top=10px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| mobile | Watermark | [0,10 390×1] | position=sticky, top=10px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| mobile | Watermark | [0,10 390×1] | position=sticky, top=10px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| mobile | Buy button stack | [0,620 390×1] | position=sticky, top=620px, z=10 | Buy button stack, Variant 1, ₹ 5999 |
| mobile | Music | [195,620 1×1] | position=sticky, top=620px, z=10 | Music, Add your music file |
| desktop | Watermark | [0,130 1440×1] | position=sticky, top=130px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| desktop | Watermark | [0,130 1440×1] | position=sticky, top=130px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| desktop | Watermark | [0,100 1440×1] | position=sticky, top=100px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| desktop | Watermark | [0,150 1440×1] | position=sticky, top=150px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| desktop | Buy button stack | [0,4 1440×1] | position=sticky, top=0px, z=10 | Buy button stack, Variant 1, ₹ 5999 |
| desktop | Music | [720,10 1×1] | position=sticky, top=10px, z=10 | Music, Add your music file |

Scroll-sampled pinned layers (mobile; viewport-top stays constant while scrolling): Watermark @ 10px;  @ 507px; Variant 1 @ 507px; Missing Piece Logo @ 507px;  @ 670px; Variant 1 @ 670px; Missing Piece Logo @ 670px; Trans @ 10px;  @ 357px; Variant 1 @ 357px; Missing Piece Logo @ 357px;  @ 229px; Variant 1 @ 229px; Missing Piece Logo @ 229px;  @ 54px; Variant 1 @ 54px; Missing Piece Logo @ 54px; Buy button stack @ 620px;  @ 636px; Variant 1 @ 636px; framer-1bblg9p @ 647px; ₹ 5999 @ 647px; framer-tabn6s @ 640px; ₹ 5999 @ 649px;  @ 649px

Scroll-sampled pinned layers (tablet; viewport-top stays constant while scrolling): Watermark @ 50px;  @ 252px; Variant 1 @ 252px; Missing Piece Logo @ 252px; Watermark @ 200px;  @ 505px; Variant 1 @ 505px; Missing Piece Logo @ 505px; Watermark @ 100px;  @ 191px; Variant 1 @ 191px; Missing Piece Logo @ 191px; Watermark @ 160px;  @ 569px; Variant 1 @ 569px; Missing Piece Logo @ 569px; Buy button stack @ 650px;  @ 679px; Variant 1 @ 679px; framer-1bblg9p @ 690px; ₹ 5999 @ 690px; framer-tabn6s @ 683px; ₹ 5999 @ 692px;  @ 692px; Music @ 10px

Scroll-sampled pinned layers (desktop; viewport-top stays constant while scrolling): Watermark @ 130px;  @ 449px; Variant 1 @ 449px; Missing Piece Logo @ 449px;  @ 448px; Variant 1 @ 448px; Missing Piece Logo @ 448px; Watermark @ 100px;  @ 208px; Variant 1 @ 208px; Missing Piece Logo @ 208px; Watermark @ 150px;  @ 670px; Variant 1 @ 670px; Missing Piece Logo @ 670px; Music @ 10px

## B2. Sections (mobile order, with desktop counterpart)


### S0. Section 1

- **Mobile** [0,7 390×6797] · **Desktop** [0,6 1440×6283]
- Child layers: `Content`
- Assets (mobile):
  - `assets/images/uQ5GdDW5jaPT8LYNBYabSn2bj0.png` — layer `Tomb` at [-188,344 766×6673], 1168×12275px, 6.7 MB
  - `assets/images/j3yL0WY8Jp0Fudn00prE6XsVACw.png` — layer `Sky` at [0,7 390×1108], 596×1514px, 578 KB
  - `assets/images/nc35y7b0Zuw1Gp5B9Uyd0lzjxKM.png` — layer `Lantern` at [38,-5 101×148], 1024×1536px, 341 KB
  - `assets/images/tjsmDC8g305SmMs98B3ABqR5QE.png` — layer `Ganesha ji` at [128,1674 134×134], 279×296px, 13 KB
  - `assets/images/z8fNGgEf83GUW8GN7ddabomNq0.png` — layer `Cane border` at [31,2739 328×431], 774×952px, 122 KB
  - `assets/images/FLSOOveTOLX34LMuvOegzZoZ2eo.png` — layer `Flower` at [210,2674 198×211], 1094×1166px, 219 KB
  - `assets/images/ndc7VHWOkcPiELsDteUplHBg.png` — layer `Flower 2` at [-4,3019 194×201], 1103×1174px, 223 KB
- Desktop-only assets: `assets/images/cyIPT3IPm257uiP1lpxhaxTt8E.png` (Content)
- Text (mobile → font):
  - "VISHU" — Cormorant 51px/60px w400 ls -0.51px rgb(255, 253, 235)
  - "WEDS" — Cormorant 25px/27px w400 ls 10.5px rgb(255, 253, 235)
  - "KAVYA" — Cormorant 51px/60px w400 ls -0.51px rgb(255, 253, 235)
  - "ॐ श्री गणेशाय नम" — Gotu 15px/22.5px w400 ls normal rgb(243, 236, 186)
  - "With the heavenly blessings of" — "Cormorant Upright" 20px/20px w400 ls -0.6px rgb(243, 236, 186) (layer `With the heavenly blessings of Smt. Sita Devi & Sm. Om Puri`)
  - "Smt. Parvathi Ammal & Shri Krishnan Iyer" — "Cormorant Upright" 20px/20px w400 ls -0.6px rgb(243, 236, 186) (layer `With the heavenly blessings of Smt. Sita Devi & Sm. Om Puri`)
  - "——" — "Cormorant Upright" 20px/30px w400 ls -0.6px rgb(243, 236, 186) (layer `and`)
  - "Smt. Kamakshi Ammal & Shri Srinivasan Iyer" — "Cormorant Upright" 20px/30px w400 ls -0.6px rgb(243, 236, 186) (layer `Mrs. Lata & Mr. Kishore Kapoor`)
  - "INVITE" — "Cormorant Infant" 80px/96px w400 ls normal rgb(243, 236, 186)
  - "You to join us in the wedding celebrations of" — "Cormorant Upright" 20px/20px w400 ls -1px rgb(243, 236, 186)
  - "Vishu" — "Cormorant Upright" 70px/133.07px w400 ls normal rgb(243, 236, 186) (layer `Aaditya`)
  - "&" — "Cormorant Upright" 70px/77px w400 ls normal rgb(243, 236, 186)
  - "Kavya" — Cormorant 70px/42.07px w400 ls normal rgb(243, 236, 186) (layer `Veera`)
  - "Daughter of" — "Cormorant Upright" 20px/20px w400 ls -1px rgb(243, 236, 186) (layer `You to join us in the wedding celebrations of`)
  - "Smt. Parvathi & Shri K. Ramaswamy" — "Cormorant Upright" 20px/20px w400 ls -1px rgb(243, 236, 186) (layer `You to join us in the wedding celebrations of`)
  - "On the following events" — "Cormorant Upright" 20px/20px w400 ls -1px rgb(243, 236, 186) (layer `You to join us in the wedding celebrations of`)
  - "Mehendi" — Aboreto 28px/42px w400 ls normal rgb(69, 160, 134) (layer `Event name`)
  - "Friday, March 9th 2026" — Cormorant 17px/17px w400 ls normal rgb(69, 160, 134) (layer `Date and day`)
  - "Rambagh, Jaipur" — Cormorant 17px/17px w400 ls normal rgb(69, 160, 134) (layer `Venue`)
  - "6pm Onwards" — Cormorant 17px/17px w400 ls normal rgb(69, 160, 134) (layer `Time`)
  - "See the route" — Cormorant 13px/13px w700 ls normal rgb(230, 211, 255) (layer `Map link`)
  - "Haldi" — Aboreto 28px/42px w400 ls normal rgb(69, 160, 134) (layer `Event name`)
  - "Friday, March 10th 2026" — Cormorant 17px/17px w400 ls normal rgb(69, 160, 134) (layer `Date and day`)
  - "Sangeet" — Aboreto 28px/42px w400 ls normal rgb(69, 160, 134) (layer `Event name`)
  - "Engagement" — Aboreto 28px/42px w400 ls normal rgb(69, 160, 134) (layer `Event name`)
  - "Friday, March 11th 2026" — Cormorant 17px/17px w400 ls normal rgb(69, 160, 134) (layer `Date and day`)
  - "Muhurtham" — Aboreto 28px/42px w400 ls normal rgb(69, 160, 134) (layer `Event name`)
  - "Friday, March 12th 2026" — Cormorant 17px/17px w400 ls normal rgb(69, 160, 134) (layer `Date and day`)
  - "Reception" — Aboreto 28px/42px w400 ls normal rgb(69, 160, 134) (layer `Event name`)
  - "Friday, March 17th 2026" — Cormorant 17px/17px w400 ls normal rgb(69, 160, 134) (layer `Date and day`)
  - "See the route" — Aboreto 50px/57.87px w400 ls normal rgb(220, 221, 166) (layer `join our journey`)
  - "Click to open the map" — Yaldevi 20px/24px w400 ls normal rgb(218, 220, 163)
- Desktop type sizes: Cormorant 100px ("VISHU"); Cormorant 42px ("WEDS"); Gotu 15px ("ॐ श्री गणेशाय नम"); "Cormorant Upright" 30px ("With the heavenly blessings of"); "Cormorant Infant" 100px ("INVITE"); "Cormorant Upright" 150px ("Vishu"); "Cormorant Upright" 156px ("&"); Cormorant 150px ("Kavya"); Aboreto 30px ("Mehendi"); Cormorant 14px ("Friday, March 9th 2026"); Aboreto 70px ("See the route"); Yaldevi 20px ("Click to open the map")
- Links: Section 1 → https://missingpiecevites.com/
- Motion:
  - ⟲15 `Ellipse 2`: loop {"opacity": 1, "rotate": 360, "rotateX": 0, "rotateY": 0, "scale": 1.1, "skewX": 0, "skewY": 0, "x": 0, "y": 0} repeat=mirror transition={"delay": 0, "duration": 1, "ease": [0, 0, 1, 1], "type": "tween"}
  - ⟲17 `Desktop`: parallax speed=70 adjustPosition=False offset=0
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
  - ⟲56 `CTA - Location`: scroll/transform effect trigger=onScrollTarget targets="[{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}},{ref:xe,target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:80}}]"
- Sticky inside section: CTA - Location (sticky top 10px), · (sticky top 50px)

### S1. Section 2

- **Mobile** [0,6804 390×2781] · **Desktop** [0,6289 1440×3252]
- Child layers: `Breaker`, `Meet the bride and groom`, `CTA - RSVP`
- Assets (mobile):
  - `assets/images/CxMq9eNVYFWeipRkOH7L6BF7EV4.png` — layer `Section 2` at [0,6804 390×2781], 1350×3716px, 2.3 MB
  - `assets/images/T1dORVl8kMLXNd7ShMJWzCpoHtM.png` — layer `Vintage car` at [-79,6516 548×365], 629×431px, 90 KB
  - `assets/images/54JwjUrKR8txnFhN4dFmme3FzoQ.png` — layer `The frame` at [0,7625 390×584], 506×758px, 43 KB
  - `assets/images/gXWpfu1hEOSPMvZeJtINB07pfJU.png` — layer `Wedding shoot 6` at [-295,7841 197×299], 1030×1840px, 459 KB
  - `assets/images/HbWyQm5QqRuXQY7LxMf5kx10akU.png` — layer `Wedding shoot 1` at [-98,7841 197×299], 1026×1834px, 514 KB
  - `assets/images/VgBpHrwsihOjP7HT4E3SSrxEs0.png` — layer `Wedding shoot 3` at [296,7841 197×299], 1028×1832px, 533 KB
  - `assets/images/4moRDGJdHuGozf1nEo8Y2t4pdw.png` — layer `Wedding shoot 4` at [493,7841 197×299], 1032×1834px, 413 KB
- Text (mobile → font):
  - "meet the" — Aboreto 21px/25.2px w400 ls normal rgb(251, 237, 226)
  - "bride and groom" — Aboreto 45px/54px w400 ls normal rgb(251, 237, 226)
  - "We are both so delighted that you are able to join us in celebrating what we hope will be one of the" — Yaldevi 20px/26px w400 ls normal rgb(251, 237, 226) (layer `We are both so delighted that you are able to join us in celebrating what we hope will be one of the happiest days of our lives. The affection shown to us by so many people since our roka has been incredibly moving, and has touched us both deeply. We would like to take this opportunity to thank everyone most sincerely for their kindness. We are looking forward to see you at the wedding.`)
  - "Please / rsvp" — Aboreto 70px/81.018px w400 ls normal rgb(251, 237, 226) (layer `join our journey`)
  - "Click to message on WhatsApp" — Yaldevi 20px/24px w400 ls normal rgb(251, 237, 226) (layer `Click to open the map`)
- Desktop type sizes: Aboreto 30px ("meet the"); Aboreto 70px ("bride and groom"); Yaldevi 20px ("We are both so delighted that ")
- Links: Section 2 → https://wa.me/91XXXXXXXXXX
- Motion:
  - ⟲15 `Ellipse 2`: loop {"opacity": 1, "rotate": 360, "rotateX": 0, "rotateY": 0, "scale": 1.1, "skewX": 0, "skewY": 0, "x": 0, "y": 0} repeat=mirror transition={"delay": 0, "duration": 1, "ease": [0, 0, 1, 1], "type": "tween"}
  - ⟲59 `CTA - RSVP`: scroll/transform effect trigger=onScrollTarget targets="[{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}},{ref:Oe,target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:600}}]
- Sticky inside section: CTA - RSVP (sticky top 50px), Stack (sticky top 10px), · (sticky top 50px)

### S2. Section 3

- **Mobile** [0,9585 390×3363] · **Desktop** [0,9541 1440×2153]
- Child layers: `Breaker`, `Things to know section`, `CTA - Instagram`
- Assets (mobile):
  - `assets/images/2dFaPNHiZWIx3VvP26NqORM2vMY.png` — layer `Section 3` at [0,9585 390×3363], 596×3568px, 603 KB
  - `assets/images/O07fRruEj5em3moPWz2blxIGqRI.png` — layer `Vintage car` at [-335,9136 1060×706], 520×779px, 128 KB
  - `assets/images/5y8vl5sZQRnq3EHTA5uUoYOFwI.png` — layer `ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1` at [136,10201 119×119], 171×177px, 2 KB
  - `assets/images/ySjcx5lvJ1tclhTZAudrTerk.png` — layer `ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1` at [136,10546 119×119], 170×229px, 1 KB
  - `assets/images/fYRKGxDRZ6jYoWaWFqoL0kvBV2M.png` — layer `ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1` at [136,10882 119×119], 96×231px, 1 KB
  - `assets/images/a6hem7eXgySxttf4hkfazX1KQg.png` — layer `ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1` at [136,11268 119×119], 172×150px, 1 KB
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
  - ⟲61 `CTA - Instagram`: scroll/transform effect trigger=onScrollTarget targets="[{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}},{ref:Me,target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:700}}]
- Sticky inside section: CTA - Instagram (sticky top 50px), Stack (sticky top 10px), · (sticky top 10px)

### S3. Footer

- **Mobile** [0,12948 390×1268] · **Desktop** [0,11694 1440×1229]
- Child layers: `Content`
- Assets (mobile):
  - `assets/images/tkkXhQriBw9Rr0mZOj2I9jY7IA.png` — layer `Footer` at [0,12948 390×1268], 596×2181px, 752 KB
  - `assets/images/22xXcSSm9sQYXLb74vUWOaNwXY.png` — layer `Vintage car` at [-199,12602 788×525], 738×738px, 189 KB
- Desktop-only assets: `assets/images/7Rkp2TXFX8Lomrn68coHcBaIdpY.png` (Footer)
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
| Cormorant | 51px | 400 | 60px | -0.51px | rgb(255, 253, 235) | uppercase | 2 | VISHU |
| Cormorant Upright | 20px | 400 | 20px | -0.6px | rgb(243, 236, 186) |  | 2 | With the heavenly blessings of |
| Cormorant Upright | 20px | 400 | 30px | -0.6px | rgb(243, 236, 186) |  | 2 | —— |
| Cormorant Upright | 14px | 400 | 16.8px | normal | rgb(231, 147, 0) |  | 2 | Our families are excited that you are ab |
| Manrope | 22px | 600 | 26.4px | -0.44px | rgb(0, 0, 0) |  | 1 | Buy Now |
| Manrope | 18px | 600 | 21.6px | -0.36px | rgb(255, 255, 255) |  | 1 | INR 3999 |
| Cormorant | 25px | 400 | 27px | 10.5px | rgb(255, 253, 235) |  | 1 | WEDS |
| Gotu | 15px | 400 | 22.5px | normal | rgb(243, 236, 186) |  | 1 | ॐ श्री गणेशाय नम |
| Cormorant Infant | 80px | 400 | 96px | normal | rgb(243, 236, 186) |  | 1 | INVITE |
| Cormorant Upright | 70px | 400 | 133.07px | normal | rgb(243, 236, 186) |  | 1 | Vishu |
| Cormorant Upright | 70px | 400 | 77px | normal | rgb(243, 236, 186) |  | 1 | & |
| Cormorant | 70px | 400 | 42.07px | normal | rgb(243, 236, 186) |  | 1 | Kavya |
| Aboreto | 50px | 400 | 57.87px | normal | rgb(220, 221, 166) |  | 1 | See the route |
| Yaldevi | 20px | 400 | 24px | normal | rgb(218, 220, 163) |  | 1 | Click to open the map |
| Aboreto | 21px | 400 | 25.2px | normal | rgb(251, 237, 226) |  | 1 | meet the |
| Aboreto | 45px | 400 | 54px | normal | rgb(251, 237, 226) |  | 1 | bride and groom |
| Yaldevi | 20px | 400 | 26px | normal | rgb(251, 237, 226) |  | 1 | We are both so delighted that you are ab |
| Aboreto | 70px | 400 | 81.018px | normal | rgb(251, 237, 226) |  | 1 | Please rsvp |
| Yaldevi | 20px | 400 | 24px | normal | rgb(251, 237, 226) |  | 1 | Click to message on WhatsApp |
| Aboreto | 50px | 400 | 60px | normal | rgb(105, 107, 54) |  | 1 | Things to know |
| Aboreto | 70px | 400 | 81.018px | normal | rgb(105, 107, 54) |  | 1 | Follow   the   action |
| Yaldevi | 20px | 400 | 24px | normal | rgb(105, 107, 54) |  | 1 | Click to open our Instagram page |
| Cormorant Upright | 53px | 400 | 53.053px | normal | rgb(231, 147, 0) |  | 1 | The countdown begins |
| Cormorant Upright | 34px | 500 | 34px | normal | rgb(231, 147, 0) |  | 1 | 00:00:00:00 |

**desktop** (family · size · weight · line-height · letter-spacing · colour · transform → uses, example)

| family | size | wt | lh | ls | colour | tt | n | example |
|---|---|---|---|---|---|---|---|---|
| Cormorant | 14px | 400 | 14px | normal | rgb(69, 160, 134) |  | 18 | Friday, March 9th 2026 |
| Aboreto | 30px | 400 | 45px | normal | rgb(69, 160, 134) |  | 6 | Mehendi |
| Cormorant | 14px | 700 | 14px | normal | rgb(230, 211, 255) |  | 6 | See the route |
| Cormorant Upright | 30px | 400 | 30px | -1.5px | rgb(243, 236, 186) |  | 4 | You to join us in the wedding celebratio |
| Aboreto | 32px | 400 | 38.4px | normal | rgb(105, 107, 54) |  | 4 | Hashtag |
| Yaldevi | 12px | 400 | 14.4px | normal | rgb(105, 107, 54) |  | 4 | While posting photos on social media ple |
| Cormorant | 100px | 400 | 60px | -1px | rgb(255, 253, 235) | uppercase | 2 | VISHU |
| Cormorant Upright | 30px | 400 | 30px | -0.9px | rgb(243, 236, 186) |  | 2 | With the heavenly blessings of |
| Cormorant Upright | 30px | 400 | 45px | -0.9px | rgb(243, 236, 186) |  | 2 | —— |
| Yaldevi | 20px | 400 | 24px | normal | rgb(105, 107, 54) |  | 2 | To help you feel at ease and enjoy every |
| Cormorant Upright | 14px | 400 | 16.8px | normal | rgb(231, 147, 0) |  | 2 | Our families are excited that you are ab |
| Manrope | 22px | 600 | 26.4px | -0.44px | rgb(0, 0, 0) |  | 1 | Buy Now |
| Manrope | 18px | 600 | 21.6px | -0.36px | rgb(255, 255, 255) |  | 1 | INR 3999 |
| Cormorant | 42px | 400 | 60px | 17.64px | rgb(255, 253, 235) |  | 1 | WEDS |
| Gotu | 15px | 400 | 22.5px | normal | rgb(243, 236, 186) |  | 1 | ॐ श्री गणेशाय नम |
| Cormorant Infant | 100px | 400 | 70px | normal | rgb(243, 236, 186) |  | 1 | INVITE |
| Cormorant Upright | 150px | 400 | 285.15px | normal | rgb(243, 236, 186) |  | 1 | Vishu |
| Cormorant Upright | 156px | 400 | 171.6px | normal | rgb(243, 236, 186) |  | 1 | & |
| Cormorant | 150px | 400 | 90.15px | normal | rgb(243, 236, 186) |  | 1 | Kavya |
| Aboreto | 70px | 400 | 81.018px | normal | rgb(220, 221, 166) |  | 1 | See the route |
| Yaldevi | 20px | 400 | 24px | normal | rgb(218, 220, 163) |  | 1 | Click to open the map |
| Aboreto | 30px | 400 | 36px | normal | rgb(251, 237, 226) |  | 1 | meet the |
| Aboreto | 70px | 400 | 84px | normal | rgb(251, 237, 226) |  | 1 | bride and groom |
| Yaldevi | 20px | 400 | 26px | normal | rgb(251, 237, 226) |  | 1 | We are both so delighted that you are ab |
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

- Text colours (by chars): `rgb(105, 107, 54)` (543), `rgb(251, 237, 226)` (461), `rgb(69, 160, 134)` (340), `rgb(243, 236, 186)` (259), `rgb(231, 147, 0)` (179), `rgb(230, 211, 255)` (78), `rgb(218, 220, 163)` (21), `rgb(255, 253, 235)` (14), `rgb(220, 221, 166)` (13), `rgb(255, 255, 255)` (8)
- Solid backgrounds (by layer count): `rgb(255, 255, 255)` (6), `rgba(255, 255, 255, 0.73)` (1), `rgb(0, 0, 0)` (1), `rgb(207, 47, 42)` (1), `rgba(0, 0, 0, 0.2)` (1)
- Dominant screenshot colours: `#4a9a81` 19%, `#babf6c` 16%, `#1e3c48` 12%, `#cd9cac` 10%, `#c9cd86` 9%, `#e6e4b6` 8%, `#716053` 8%, `#60aa88` 6%, `#d1b3ac` 6%, `#a0927a` 6%

## B5. Motion spec

### On-load (SSR appear) animations

Framer runs these once on page load (initial → animate). `—` = no animation at that breakpoint.

| layer | appear-id | Phone | Tablet | Desktop/default |
|---|---|---|---|---|
| Tomb | 1cfzdyr | from {"y": 400} → {} spring(duration 5.6s, bounce 0, delay 0) | from {"y": 400} → {} spring(duration 5.6s, bounce 0, delay 0) | from {"y": 400} → {} spring(duration 5.6s, bounce 0, delay 0) |
| Lantern | 12wpmed | from {"rotate": 20, "y": 300} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 300} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 300} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 2bl6fw | from {"rotate": -20, "y": 500} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 500} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 500} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1siadhm | from {"rotate": 30, "y": 300} → {"rotate": 6} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 300} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 300} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1xpipw5 | from {"rotate": -20, "y": 300} → {"rotate": -3} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 300} → {"rotate": -3} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 300} → {"rotate": -3} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1r3tcz | from {"rotate": 10, "y": 600} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 10, "y": 600} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 10, "y": 600} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | c1i2v5 | from {"rotate": -20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1bwprq9 | from {"rotate": 30, "y": 300} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 300} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 300} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | kszaj6 | from {"rotate": 20, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1bk4qhm | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1s5q1ao | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) |
| · | t7d3wo | from {"rotate": 12, "y": 400} → {} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 400} → {} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 400} → {} spring(duration 5.2s, bounce 0.2, delay 0) |
| · | 1p5h4t7 | from {"rotate": 15, "y": 400} → {} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 15, "y": 400} → {} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 15, "y": 400} → {} spring(duration 5.2s, bounce 0.2, delay 0) |
| · | 11b7scn | from {"rotate": -10, "y": 400} → {} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 400} → {} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 400} → {} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | biwwie | from {"rotate": -20, "y": 200} → {"rotate": 6} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 200} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 200} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | q69f1i | from {"rotate": 12, "y": 300} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 300} → {"rotate": 17} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 300} → {"rotate": 17} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 163otf3 | from {"rotate": -10, "y": 400} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 400} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 400} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1o9oje1 | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1o3jqlw | from {"rotate": -20, "y": 200} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 200} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 200} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | xpc46a | from {"rotate": 12, "y": 300} → {"rotate": 17} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 300} → {"rotate": 17} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 300} → {"rotate": 17} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 19r367y | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1hjwut3 | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | iqseav | from {"rotate": -10, "y": 500} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 500} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 500} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 9uv0ki | from {"rotate": 30, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1c71jih | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 3dgf1s | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | k0jwu3 | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | tahx5l | from {"rotate": -17, "y": 100} → {"rotate": 3} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 3} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 3} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1gp0k7w | from {"rotate": -17, "y": 100} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) |
| Event Card - Desktop , Tablet, Event Card - Phone | 1m1xn83 | from {"opacity": 0.001} → {} spring(duration 0.4s, bounce 0.2, delay 0) | from {"opacity": 0.001} → {} spring(duration 0.4s, bounce 0.2, delay 0) | from {"opacity": 0.001} → {} spring(duration 0.4s, bounce 0.2, delay 0) |

### Infinite loop effects (2)

| ref | layer | loop target | repeat | transition | |
|---|---|---|---|---|---|
| ⟲15 | Ellipse 2 | {"rotate": 360, "scale": 1.1} | mirror | tween(1s, ease [0, 0, 1, 1], delay 0) | delay 0 |
| ⟲26 | Add your music file | {"scale": 1.1} | mirror | spring(duration 1s, bounce 0.15, delay 0) | delay 0 |

### Scroll-linked transform effects (4)

| ref | layer | trigger | targets (start → end) | extra |
|---|---|---|---|---|
| ⟲56 | CTA - Location | onScrollTarget | [{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}},{ref:xe,target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:80}}] | {"__framer__transformViewportThreshold": 1} |
| ⟲57 | ? | onScrollTarget | [{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}},{ref:xe,target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:700}}] | {"__framer__transformViewportThreshold": 0} |
| ⟲59 | CTA - RSVP | onScrollTarget | [{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}},{ref:Oe,target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:600}}] | {"__framer__transformViewportThreshold": 0} |
| ⟲61 | CTA - Instagram | onScrollTarget | [{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}},{ref:Me,target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:700}}] | {"__framer__transformViewportThreshold": 0} |

### Appear-on-scroll-into-view effects (3)

| ref | layer | enter (from) | animate (to) | transition | flags |
|---|---|---|---|---|---|
| ⟲0 | Variant 1 | {"opacity": 0} | {} | spring(duration 1s, bounce 0.2, delay 0) | once=False thr=0 exit={"opacity": 0} |
| ⟲20 | Buy button stack | {"opacity": 0} | {} | spring(duration 3s, bounce 0.2, delay 0) | once=False thr=0 exit={"opacity": 0} |
| ⟲22 | framer-u6ph2m | {"opacity": 0} | {} | spring(duration 1s, bounce 0.2, delay 0) | once=False thr=0 exit={"opacity": 0} |

### Parallax (27)

| ref | layer | speed | adjust | offset |
|---|---|---|---|---|
| ⟲17 | Desktop | speed 70 | adjust False | offset 0 |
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
| ⟲49 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲50 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲51 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲52 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲53 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲54 | Lantern | speed 40 | adjust False | offset 0 |

### Hover / tap (4)

| ref | layer | kind | value |
|---|---|---|---|
| ⟲2 | ? | whileTap | {"scale": 0.9} |
| ⟲3 | ? | whileTap | {"scale": 0.9} |
| ⟲9 | ? | whileTap | {"scale": 0.9} |
| ⟲10 | ? | whileTap | {"scale": 0.9} |

### Code components (props as compiled)

- ⟲4 (SlideShow.4lMJrd0i.mjs): `{"background": "#EBEBEB", "trackColor": "#FFFFFF", "font": {"fontSize": 12}, "progressColor": "#333333", "srcUrl": "https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3", "srcType": "URL", "pauseOnExit": true, "borderRadius": 8, "padding": 15, "progress": 0, "volume": 25, "loop": false, "playing": true, "autoPlay": true, "showTime": true, "showTrack": true, "showPlayPause": true, "onPlayGlobalPauseOption": "continue", "trackHeight": 4, "gap": 15, "height": 50, "width": 240}`
- ⟲8 (SlideShow.4lMJrd0i.mjs): `{"startFrom": "i", "direction": "c", "effectsOptions": "p", "autoPlayControl": "m", "dragControl": "h", "alignment": "v", "gap": "S", "padding": "w", "paddingPerSide": "te", "paddingTop": "D", "paddingRight": "O", "paddingBottom": "ne", "paddingLeft": "k", "itemAmount": "A", "fadeOptions": "j", "intervalControl": "N", "transitionControl": "re", "arrowOptions": "ie", "borderRadius": "ae", "progressOptions": "oe", "style": "se", "slots": "<0 slides: >"}`
- ⟲14 (SmoothScroll_Prod.C52spj5S.mjs): `{"intensity": "{title:`Intensity`,type:d.Number,defaultValue:10,min:0,description:`More components at [Framer University](https://frameruni.link/cc).`}"}`
- ⟲16 (-XZpmxfF1qm1oVTXMUajuqutYRzxhY2USEO22jmpgfI.DytGr8IV.mjs): `{"alignment": "center", "arrowOptions": {"arrowFill": "rgba(0, 0, 0, 0.2)", "arrowGap": 10, "arrowPadding": 20, "arrowPaddingBottom": 0, "arrowPaddingLeft": 0, "arrowPaddingRight": 0, "arrowPaddingTop": 0, "arrowPosition": "auto", "arrowRadius": 40, "arrowShouldFadeIn": false, "arrowShouldSpace": true, "arrowSize": 40, "showMouseControls": false}, "autoPlayControl": true, "borderRadius": 39, "direction": "left", "dragControl": false, "effectsOptions": {"effectsHover": true, "effectsOpacity": 1, "effectsPerspective": 1200, "effectsRotate": 0, "effectsScale": 1, "playOffscreen": false}, "fadeOptions": {"fadeAlpha": 0, "fadeContent": false, "fadeInset": 0, "fadeWidth": 25, "overflow": false}, "gap": 0, "height": "100%", "id": "xRuhSRQYV", "intervalControl": 2, "itemAmount": 1, "layoutId": "xRuhSRQYV", "padding": 0, "paddingBottom": 0, "paddingLeft": 0, "paddingPerSide": false, "paddingRight`
- ⟲23 (-XZpmxfF1qm1oVTXMUajuqutYRzxhY2USEO22jmpgfI.DytGr8IV.mjs): `{"intensity": 20}`
- ⟲24 (-XZpmxfF1qm1oVTXMUajuqutYRzxhY2USEO22jmpgfI.DytGr8IV.mjs): `{"height": "100%", "id": "V_PIztxMX", "intensity": 10, "layoutId": "V_PIztxMX", "width": "100%"}`
- ⟲27 (-XZpmxfF1qm1oVTXMUajuqutYRzxhY2USEO22jmpgfI.DytGr8IV.mjs): `{"background": "rgb(207, 47, 42)", "borderRadius": 8, "bottomLeftRadius": 8, "bottomRightRadius": 8, "font": {}, "gap": 15, "height": "100%", "id": "t0KDSP9qy", "isMixedBorderRadius": false, "layoutId": "t0KDSP9qy", "loop": true, "name": "Add your music file", "onPlayGlobalPauseOption": "continue", "padding": 14, "paddingBottom": 14, "paddingLeft": 14, "paddingPerSide": false, "paddingRight": 14, "paddingTop": 14, "pauseOnExit": true, "playing": true, "progress": 0, "progressColor": "rgb(255, 255, 255)", "showPlayPause": true, "showTime": false, "showTrack": false, "srcFile": "https://framerusercontent.com/assets/q8x7MYVF61gOLfkcxdG7dlXjxw.mp3", "srcType": "Upload", "srcUrl": "https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3", "style": {"height": "100%", "width": "100%"}, "topLeftRadius": 8, "topRightRadius": 8, "trackColor": "rgb(255, 255, 255)", "volume": 100, "wi`
- ⟲62 (-XZpmxfF1qm1oVTXMUajuqutYRzxhY2USEO22jmpgfI.DytGr8IV.mjs): `{"color": "rgb(231, 147, 0)", "date": "2026-03-10T00:00:00.000Z", "displayProps": {"dayLabel": "D", "digitCount": false, "hourLabel": "H", "labelSpace": true, "labelType": false, "minuteLabel": "M", "numberSpace": false, "secondLabel": "S", "showHours": true, "showMinutes": true, "showSeconds": false, "tabularFont": true}, "font": {"fontFamily": "\"Cormorant Upright\", \"Cormorant Upright Placeholder\", serif", "fontSize": "34px", "fontStyle": "normal", "fontWeight": 500, "letterSpacing": "0em", "lineHeight": "1em"}, "height": "100%", "id": "QP5ZESFq5", "labelColor": "rgb(231, 147, 0)", "layoutId": "QP5ZESFq5", "pickTime": 0, "width": "100%"}`

### Scroll-sampled transform changes (evidence; includes time-based loops)

- mobile: Add your music file; Sky; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Phone; Lantern; Lantern; Lantern; Lantern; CTA - Location; Ellipse 2; Spacer; CTA - RSVP; Ellipse 2; CTA - Instagram; Ellipse 2
- tablet: Add your music file; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Desktop; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; CTA - Location; Ellipse 2; CTA - RSVP; Ellipse 2
- desktop: Add your music file; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Desktop; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; CTA - Location; Ellipse 2; CTA - RSVP; Ellipse 2

### JS modules (../../framer-source)

| file | KB | role | features | layer names (first) |
|---|---|---|---|---|
| `toplevel-deps.D9ZY1xlT.mjs` | 75 | runtime/bootstrap | hover, tap | Variant 1, Variant 4, Home-Desktop-Scroll, White and black, Home-Phone-Sroll, Phone View |
| `rolldown-runtime.Bi-D_2cA.mjs` | 0 | runtime/bootstrap |  |  |
| `motion.DWIk71gU.mjs` | 151 | runtime library (motion) | hover, tap |  |
| `react.BaQrxSvd.mjs` | 141 | runtime library (react) | audio, hover |  |
| `index.es.Dpw95zhL.mjs` | 4 | runtime/bootstrap |  |  |
| `KHQgVYK_f.BtzvXOU1.mjs` | 4 | Framer smart component | appear | Variant 1, Missing Piece Logo |
| `SlideShow.4lMJrd0i.mjs` | 35 | Framer SlideShow code component (carousel: autoplay, interval, drag, arrows, dots) | audio, countdown, slideshow, hover, tap |  |
| `OIjZRBmWDcIE2B6qgG1j.BbHRswbJ.mjs` | 3 | shared helper/code component | hover |  |
| `SmoothScroll_Prod.C52spj5S.mjs` | 16 | SmoothScroll code component (bundled Lenis; duration = intensity/10) | lenis |  |
| `bMSELzOfJ.C_lwmCl2.mjs` | 5 | Framer smart component |  | Desktop, Phone, CTA - 1, join our journey, Click to open the map |
| `LpQMHSxlP.BV_TjaQH.mjs` | 6 | Framer smart component |  | Variant 1, Buy button - 1999, ₹ 5999 |
| `Badge.iZHkKxBv.mjs` | 0 | runtime/bootstrap |  |  |
| `LLOdYO6e3.BY8YnmRV.mjs` | 0 | shared helper/code component |  |  |
| `siteMetadata.CQB96fIh.mjs` | 0 | page metadata (breakpoints, section anchors, SEO) |  |  |
| `nKQpHmBXO.BJbH1WWh.mjs` | 1 | page metadata (breakpoints, section anchors, SEO) |  |  |
| `script_main.dJOktoGP.mjs` | 16 | runtime/bootstrap |  |  |
| `-XZpmxfF1qm1oVTXMUajuqutYRzxhY2USEO22jmpgfI.DytGr8IV.mjs` | 219 | page component (route) – contains the page layer tree + motion props | audio, countdown, slideshow, appear, scroll-transform, loop, parallax | Section 1, Section 3, Section 2, Ellipse 2, Ellipse 1, Desktop |
| `framer.CkRZfaDr.mjs` | 421 | runtime library (framer) | hover, tap |  |
