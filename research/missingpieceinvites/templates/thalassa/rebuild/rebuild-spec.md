# Thalassa — rebuild spec

Sunset-beach **floating sky-lantern** invite for a Christian (Western) wedding: a painted beach altar at sunset, ~60 glowing paper lanterns that rise on load and drift with parallax, a purple aisle that turns into the page texture, gold rattan-ring event cards, a gold-sun map CTA, teal "shadow-box" window scenes, a clam-shell RSVP, a full-moon Instagram CTA and a night-blue countdown footer. Price INR 3999, checkout `https://rzp.io/rzp/thalassa` (the demo's own Buy pill wrongly links to `https://rzp.io/rzp/meenaaya`). Source of truth for all numbers below: Part B (generated) + `layer-tree.json` / `animations.json` in this folder; Framer prop values were read from the page module `../../framer-source/JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74.C9szum0o.mjs`.

## A1. Recommended stack

- **Next.js / React + Motion (framer-motion) + Lenis.** Thalassa needs only three motion primitives: on-load `initial→animate` springs (lanterns + hero names), **scroll parallax** (`useScroll` + `useTransform`, or a plain `translateY = scrollY × (1 − speed/100)` on a rAF/Lenis scroll callback), and `whileInView` fades (demo chrome only). There are no ambient loops apart from the music-button pulse, and no scroll-linked rotations. Plain HTML/CSS + a tiny parallax script works just as well.
- Lenis: Framer's `SmoothScroll_Prod` bundles Lenis with `duration = intensity / 10`. Thalassa sets **intensity 20 at all breakpoints (one value in the module, no overrides) → `duration: 2`**. Keep 1.2–1.6 for a rebuild. The SmoothScroll instance is wrapped in a code override that injects `#__framer-badge-container { display:none !important }` (hides the Framer badge) — not needed in a rebuild.
- Breakpoints (Framer): Phone `≤809.98px` (hash `12lqr5j`), Tablet `810–1199.98px` (`x6yb53`), Desktop `≥1200px` (`jha1kb`). In the page module's `overrides` the Phone variant id is `y5tTf0uaz` and Tablet `hOmbHYHis` (inferred: the `y5tTf0uaz` SlideShow override — 1 item, padding 26 — matches the measured mobile layout). Authored at 390 / 1024 / 1440; heights mobile 14,448 / tablet 11,642 / desktop 11,429 px.
- Art is 100 % raster. The Section 1 background is a single 693×12592 PNG (4.6 MB) on phone and a 1347×4645 PNG (2.9 MB) on desktop; five event portraits are 1696×2528 PNG (1.9–2.5 MB each). Re-encode to AVIF/WebP, slice the hero background into stacked tiles, and give the hero a dark/solid fallback colour so the white hero names are never white-on-white while it loads (the demo shows a blank white page for ~2.5 s and white names on white until ~8 s).

## A2. Page shell & z-order

```
<body bg = #ffffff (no page gradient; every section paints its own background image)>
  Lenis smooth scroll (whole page, duration 2)
  [sticky z10] Buy pill            — DEMO ONLY → rzp.io/rzp/meenaaya (wrong slug). mobile: sticky top 620 → pill 246×48 at (72,636); desktop: sticky top 0 → (1154,27)
  [sticky z10] Music toggle        — Framer Audio, hot pink. mobile: 40×41 circle at (321,639), bg rgba(253,58,153,.9), radius 20, pad 10;
                                     desktop: ≈29×30 square at (979,39), bg rgba(255,50,153,.9), radius 8; pulse loop scale 1→1.1
  [sticky z10] 6 × Watermark (mobile) / 5 × (desktop) — DEMO ONLY: "Missingpiece" logo pill (assets/images/3vpFOuN5tHb2JuYqzoPGPaRcA.png),
                                     opacity .37, blend exclusion, 343×77 (m) / 327×73 (d) at staggered offsets
  [abs  z9] "Trans" 392×850 overlay inside one mobile watermark — assets/images/CrkrJDdeoM65OHFWoOmjt0Jln9Y.png is FULLY TRANSPARENT (alpha 0)
  Section 1  Hero/lantern sky + Invite + Events + Sun map CTA   (m 7304px / d 5326)   overflow clip
  Section 2  Window display "Meet the Bride & Groom" + Message + SlideShow + Shell RSVP   (m 2742 / d 2912)
  Section 3  Things to know + Moon Instagram CTA   (m 2669 / d 1502)
  Section 4  Window display closing names + Footer (countdown, closing line, credit)   (m 1725 / d 1682)
```
Sections are flex-column stacks that butt against each other. Each has a background image layer at the bottom: Section 1 the one tall `Structure` painting (`fit: cover`); Section 2 a `Window display` PNG then `The wall` teal gradient PNG plus `Pattern image` (opacity .52); Section 3 a purple swirl PNG; Section 4 a second `Window display` PNG then the navy `Footer` PNG. Decorative PNGs and text stacks sit above it (z 1–10). Colour transitions are painted into the images, not built in CSS. **Section 1 `overflow: clip` matters**: it is what hides parallaxing lanterns once they drift past the sun CTA.

## A3. Sections

### Hero + lantern sky (Section 1, top)
- **Layers (back→front):**
  1. `Structure` background — mobile `assets/images/QxCj6eoHIK02vQBQC80q9Ed7HsI.png`, desktop `assets/images/025XnvK41fOjF7kG0dgCunVNTcc.png`; z1, `fit: cover`, spans the **whole** Section 1. Top: sunset sky + sea + groom at a flower-pillar altar + guests. Below that the bride's purple aisle widens into the purple texture that sits behind the invite and events.
  2. **Lantern rows:** `Lanterns` / `Lantern stack` flex rows, all `mix-blend-mode: hard-light`. Mobile rows sit at y 8 (86 h), 94–310 (the "Heading + Lanterns" row that also holds the names), 310, 482, 658, 830 and 1002 (172–176 h each). Desktop rows sit at y 7, 179 (heading row, 200 h), 379, 597 (343 h), 940 and 1158. There are **64 `Lantern` layers on mobile and 57 on desktop**, sized 20×29 to 120×183 px on mobile and up to 251×366 px on desktop. Almost all use `assets/images/6tUL6N8p40INoMoTwAhxIStFQEM.png` (1024×1536); a few use `assets/images/ILYwQmiM0BwCQXyWZOmYDs1das.png` (1059×1589). Each has its own resting rotation; a few lanterns per row carry z10 so they pass in front of the names.
  3. `Couple's names` component (variant layer is named `Desktop` on all breakpoints), centred in the heading row: mobile 120×154 at (130,125), desktop 473×200 at (483,179).
- **Text:**
  - `JOSHUA` / `VANESSA`: Cormorant 51px/37px, ls −0.51px, uppercase, white; desktop 100px/60px, ls −1px.
  - `WEDS`: Cormorant 25px/60px, ls 10.5px; desktop 42px, ls 17.64px.
- **On-load motion (SSR appear, same on Phone/Tablet/Desktop unless noted):**
  - Every lantern animates **from `{y: +100…+900, rotate: ±10…30°}` to its resting rotation**, e.g. `1tiiaeb` from `rotate 15, y 700` → `rotate 7`, and `1vavgm0` from `rotate 20 (phone) / 30 (tablet, desktop), y 900` → `rotate 7`. All lanterns use `spring(duration 5.2s, bounce 0.2, delay 0)`.
  - The names rise the same way: `JOSHUA` from `rotate 12, y 400`, `WEDS` from `rotate 15, y 400`, `VANESSA` from `rotate −10, y 400` → identity.
  - The full per-lantern table is in Part B5. Phone-specific resting angles differ for `lllnyp, iar5re, 1jz15mb, 130rqgs, 1ijpfwv, 15jr4sw, yrill3, mesk3o, 9oknds, 1bfbz8f, 18ttpfx, vol7n8, 1j0gw0o` (and `1br8mp5` rests at 8° on tablet only).
- **Scroll parallax (the signature effect):**
  - Every lantern plus the names component has Framer parallax: `speed` 30–70 (mostly 40 / 50 / 70), `adjustPosition: false`, `offset: 0`.
  - Measured: `translateY = scrollY × (1 − speed/100)` from page top, linear and unbounded. For example, speed 40 gives +253.2px at scrollY 422 and +8,162px at 13,604; speed 70 gives +0.3 px per px of scroll.
  - Lanterns therefore drift down at 30–70 % of scroll speed (they appear to rise slowly against the page) across the invite and event cards. They are clipped at Section 1's bottom edge.
  - Implement with one scroll listener and per-element factors (or Motion `useTransform(scrollY, v => v * (1 - speed/100))`).
- **Mobile vs desktop:** same concept. Desktop uses the wider painting, larger lanterns and 2–3 rows fewer.

### Invite (Section 1 → `Invite`)
- Mobile [0,1174 390×1181], with `padding-top: 580` so the text starts at y≈1754 on the purple aisle. Desktop [0,1330 1440×1448].
- **Text stack** (centred, lavender `rgb(230,210,255)`):
  - Host / request / relation lines (`Mr. and Mrs. Thomas and Mary`, `Request the honor of your presence`, `At the marriage of their son`): Cormorant Upright 20px/20px, ls −0.6px; desktop 30px.
  - `Joshua`: Cormorant Upright 70px/133px; desktop 150px.
  - `&`: Cormorant Upright 70px/77px; desktop 156px.
  - `Vanessa`: **Cormorant** (not Upright) 70px/42px; desktop 150px.
  - `Family names 2` component: `Daughter of` and `Mr. and Mrs. Mirko Rastovic` (Cormorant Upright 20px, ls −1px), then a 46px gap, then `On the following events`.
- No own motion; lanterns parallax over it.

### Events (Section 1 → `Events`, z2)
- **Event card** (`Event Card - Phone` / `Event Card - Desktop`, props `event, date, time, venue, location, attire, image`), layers back→front:
  1. `Cane border` gold rattan oval ring, `assets/images/igxDnCEjBozB9NGYPnTUlljFk.png` (mobile 378×461).
  2. `Left gold leaves` palm frond, `assets/images/lkjJYEzOGIA7bz1eXTWpMfHpsjc.png` (415×414, top-left, overflowing).
  3. `Right gold leaves`: the same PNG at 595×595, rotated 210° (`matrix(-0.866,-0.5,0.5,-0.866)`), bottom-right.
  4. `Inside` portrait, z1: arched mask (radius 113.76px mobile / 83.48px desktop), 197×296 mobile / 158×237 desktop, centred in the ring.
- **Portraits:**
  - Welcome Party: `assets/images/LoSKPEWODa1GunmbO0EegZ6Nz3c.png`
  - Opera Night: `assets/images/X560LnKi1To2JqXFBCn9fWH5n0.png`
  - Ceremony: `assets/images/4fHc4bl78ifelzGvtoSGzYTp28.png`
  - Cocktail: `assets/images/5suou0FMJMkajEAwbnuSvyUyk8.png`
  - Reception: `assets/images/Au6Fd8xhKZQHzSYz9pi4y994x0.png`
- **Text** (lavender `rgb(230,211,255)`):
  - `Event name`: Cormorant Infant 55px/82.5px (desktop 45px).
  - `Date and day`: Cormorant 17px (desktop 14px).
  - `Venue`, `Time`, `Attire`: Cormorant 14px/14px.
  - `Map link` "See the route": Cormorant 14px/28px w700, underlined. Text only in the demo; no per-event href captured.
- **Layout:**
  - Mobile: single column, card stack 577×752 with 50px top padding, pitch 767px, from y 2355 to 6245.
  - Desktop: flex-wrap, cards 480×519, row gap 80px, column gap 10px. Arranged **2 + 2 + 1** (x 235 and 725, then the 5th centred at x 480), rows at y 2778, 3377 and 3976.
- No motion on cards.

### Sun map CTA (Section 1 → `CTA 1 - Location`, z2)
- `Google Maps link` component:
  - Gold sun PNG `assets/images/eJP5CWHTXk7vpBFwgKNnevhWwso.png`: 884×945 on mobile (bleeds off both edges, centred), 718×768 on desktop.
  - Centred over it: "See the / route" (Cormorant Upright 120px/76.8px on mobile, 90px on desktop; purple `rgb(78,52,116)`) and "Click to open the map" (Cormorant 17px).
  - Floral map-pin icon `assets/images/iS3ts4kTWQdx3wHxV4eRWhlM6GY.png` (76×114). **Only this icon is the link** → `https://maps.app.goo.gl/KkbUf2f8FMicTXxDA`. In a rebuild make the whole sun the link.
- No motion.

### Meet the Bride & Groom (Section 2 → `Structure` / `Window display`, z2)
- **Background:** teal 3D shadow-box room opening onto the sea, with the couple as a cake-topper figurine on a tiered cake under a floral arch.
  - Mobile: `assets/images/mj25duGiUpfC7a6C23F79AWhRQ.png`, 390×947.
  - Desktop: `assets/images/wgilolwZ1fZqJrgAxnJIth4BFNI.png`, 1440×1039.
- **Text** (`Meet the bride & groom` stack, z10; padding-top 97 on mobile, 220 on desktop):
  - `MEET THE`: Cormorant Upright 20px, line-height 8px, neon yellow `rgb(238,255,8)`; desktop 30px.
  - Then a 48px gap and a deliberately overlapping stack with line-height ≈ 0.3em:
    - `Bride`: 80px, pink `rgb(235,61,185)`.
    - `&`: 150px, peach `rgb(255,197,129)`.
    - `Groom`: 80px, red `rgb(255,17,0)`.
    - Desktop sizes: 100 / 150 / 100px.
  - These colours appear nowhere else. Consider re-toning them to the palette.
- No motion.

### Message + SlideShow + Shell RSVP (Section 2 → `The wall`)
- **Background** (`The wall`, z0, `padding-bottom: 200`):
  - Teal gradient PNG `assets/images/vmiHxRiVTiLBELBYKuhh4QTUn4.png`.
  - `Pattern image` (line-floral) `assets/images/trrcGmnZNE98GqZNMGRxrszIfs.png`: absolute, opacity .52.
- **Message** (z2, padding 86 / 40 / 73):
  - "A message from the couple": Cormorant Upright 53px on mobile, 40px on desktop, white.
  - Message: Cormorant Upright 20px/22px **w500** on mobile, 30px on desktop, white, centred, 310px wide on mobile, 840px on desktop.
- **SlideShow** (Framer SlideShow, node `GNi76LDY5`, z4):
  - Container height 528 on mobile, 588 on desktop.
  - **6 slides** in this order:
    1. `assets/images/SdIUakYEIKxJCq0s01mrWj4BKQo.jpeg`
    2. `assets/images/LENdqLGZfQLT3Zxa1eREfKCcmI.jpeg`
    3. `assets/images/0Kj3SYeVnofFFPYZupnBgL8iF4.jpeg`
    4. `assets/images/C4uVdaa65I6JQXJENtPLtXzAzm4.jpeg`
    5. `assets/images/sFkGSaEvHpEqgVJaIZWEiY0Pg.jpeg`
    6. `assets/images/KlQOCMPl0XkN6S7OIiOgs23Y.jpeg`
  - Slides are 1080×1350 JPEGs, layer `Wedding shoot (Do not delete)`, slide radius 80px.
  - Shared settings: `autoPlayControl: true`, `intervalControl: 3` s, `direction: left`, `dragControl: true`, `alignment: center`, `gap: 10`, `startFrom: 0`, transition `spring(stiffness 200, damping 40, mass 1)`, `effectsHover: true`, `effectsPerspective: 1200`, `playOffscreen: false`.
  - Per breakpoint:
    - **Desktop** — `itemAmount: 3`, padding 47, arrows `auto` (side), 40px, fill `rgba(0,0,0,.2)`, mouse controls on. Dots: 10px, gap 10, fill white, inactive opacity .5, bg `rgba(0,0,0,.2)`, inset 10.
    - **Tablet** — `itemAmount: 2`, mouse controls off.
    - **Phone** — `itemAmount: 1`, padding 26 (slides 338×476). Arrows `bottom-mid`, fill `rgba(63,160,171,.43)`, arrowGap 100, arrowPadding 5, arrowPaddingBottom −26; arrow SVGs `assets/images/6tTbkXggWgQCAJ4DO2QEdXXmgM.svg` / `assets/images/11KSGbIZoRSg4pjdnUoif6MKHI.svg`. Dots bg `rgb(68,165,173)`, inset −22.
  - Arrow buttons have `whileTap: scale 0.9`.
- **Shell RSVP** (`CTA 2 - WhatsApp`, `WhatsApp link` component; z1 on mobile, z3 on desktop; padding-top 95 on mobile, 50 on desktop):
  - Teal clam shell `assets/images/0OP0chhTYt5XIODuolhFrRLMEXI.png`, 556×556 at every breakpoint (bleeds 83px off each side on mobile).
  - Inside the shell: "Looking forward / to see you" (Cormorant Upright 60px/48px, white) and "Click the link to RSVP" (Cormorant 17.61px).
  - Pearl WhatsApp button `assets/images/nlWOMLIMhz1MNMSV0qDfTHbCJUc.png` (119×119) → `https://wa.me/91XXXXXXXXXX` (placeholder). Only the pearl is the link.

### Things to know + Moon CTA (Section 3)
- **Background:** purple swirl texture `assets/images/oF4EOl0T8L2z0USZyrooFg4yvUo.png` (`fit: cover`, padding-top 150).
- **Title block:**
  - "Things to know": Cormorant Infant 60px/66px on mobile, 100px on desktop, lavender `rgb(230,210,255)`.
  - Intro: Cormorant Infant 20px/22px on mobile, 30px on desktop.
- **4 InfoItems**, each with a lavender floral line icon:
  - Instagram: `assets/images/v9jhccrgysVwRTdG4f3mxuVOOz0.png`
  - Weather: `assets/images/9dYO8hkwMMVI342dnInQ8krMc.png`
  - Attire: `assets/images/bKXt6DkwRZae9s3CQASZkOZGA.png`
  - Parking: `assets/images/JMNW65TcFnbnqk7tvvcKTE1FFY.png`
  - Icon size 119px on mobile, 71px on desktop.
  - Title: Cormorant Upright 59px/70.8px on mobile, 32px on desktop.
  - Text: Cormorant 15px/18px on mobile, 14px on desktop.
  - Mobile is a column with 204px gaps (y 10578 → 11754); desktop is a 4-up row of 233px tiles at y 8823.
- **Moon CTA** (`Moon`, padding-top 180 on mobile, 150/100 on desktop):
  - Full moon `assets/images/unZZWhOkyxdkg8F1mKw33yJK5pQ.png`: 755×789 on mobile (bleeds), 500×523 on desktop.
  - "Follow / the action": Cormorant Upright 80px/59.2px on mobile, 64px on desktop; purple `rgb(78,52,116)`.
  - "Click to open Instagram": Cormorant 20px.
  - Instagram glyph `assets/images/a419J1KdzVtZR9Jh5dZ3Lyu6RU.png` (89×98 on mobile, 78×86 on desktop) → Instagram URL. Only the glyph is the link.
- No motion.

### Closing names + Footer (Section 4)
- **`Window display`:** night-sea shadow box with the illustrated couple pulling a giant diamond ring down on a rope.
  - Mobile: `assets/images/BNJySXU2cl7CeaztfJ1nRX8VQ.png`, 390×941.
  - Desktop: `assets/images/2y7rmnnLSdctDsA2mtHKFgfu8.png`, 1440×1079.
  - The `Couple's names 3` component sits at the top (padding-top 140 on mobile, 317 on desktop). Line-height ≈ 0.3em, so the names overlap:
    - `Joshua` (layer misnamed `Bride`): Cormorant Upright 60px, `rgb(173,186,255)`.
    - `&`: 100px, `rgb(0,234,255)`.
    - `Vanessa` (layer `Groom`): 60px, `rgb(63,169,255)`.
    - Desktop: 100 / 150 px.
- **`Footer`:**
  - Background: navy line-floral texture `assets/images/RttAsgUe3QcIagbPWF96SYxFYE.png` (padding-bottom 200).
  - Content (z2, centred, white):
    - "The countdown begins": Cormorant Upright 53px on mobile, 40px on desktop.
    - **Countdown**: target `2026-02-04T00:00:00.000Z`, `pickTime 0`. `displayProps`: labels off (`labelType: false`; D/H/M/S defined), hours and minutes on, `showSeconds: false`, `tabularFont: true`. Colour white; Cormorant Upright 34px w500, line-height 1em. Renders `00:00:00:00` once the date has passed.
    - Closing line: Cormorant Upright 14px/16.8px.
    - Credit "© Missing Piece 2026 / Get your wedding invite from / missingpieceinvites.com" (link to `https://www.missingpieceinvites.com/`).
  - On mobile the `Content` stack (922px) is taller than the 784px clipped footer. Give it auto height in a rebuild.

## A4. Shared components to build once

| Component | Props | Notes |
|---|---|---|
| `LanternField` / `Lantern` | lanterns[] {x, y, w, h, restRotate, fromY, fromRotate, parallaxSpeed, src, z} | on-load spring 5.2 s bounce .2 from `{y, rotate}`; parallax `y += scrollY·(1−speed/100)`; `mix-blend-mode: hard-light` on the row; parent must clip |
| `CoupleNames` | first, joiner, second, variant (`hero-caps` / `invite` / `overlap`) | 3 uses: hero caps (with rise-in + parallax 70), invite block, closing overlap in Section 4 |
| `EventCard` | event, date, time, venue, location (map URL), attire, image | rattan ring + 2 palm leaves + arched portrait; Framer exposes exactly these props |
| `IconCTA` | art (sun / shell / moon), title (2 lines), subtitle, icon, href, textColor | 3 instances: map (sun, purple text), RSVP (shell, white text, pearl WhatsApp), Instagram (moon, purple text); make the whole art clickable |
| `WindowDisplay` | image (m/d), overlay content | shadow-box scene + absolutely stacked heading (Sections 2 and 4) |
| `SlideShow` | slides[], itemsVisible {phone 1, tablet 2, desktop 3}, intervalS=3 | see above; Embla/Keen or Motion slider |
| `InfoItem` | icon, title, text | Things-to-know tiles |
| `Countdown` | targetISO, showSeconds=false | updates each second, zero-pads, `00:00:00:00` when past |
| `MusicToggle` | src, autoplay, loop | Framer Audio `playing: true, loop: true, pauseOnExit: true, volume 100`, play/pause icon only; pink pill (phone radius 20 / desktop 8); pulse loop `scale 1→1.1` spring 1 s (bounce .1 phone / .15 others) mirror. Show play icon until first tap (autoplay is blocked) |

## A5. Demo-only — drop it
- **Buy pill** (`Buy button stack`, "Buy Now / INR 3999", Manrope; its layers are named `₹ 5999`) linking to `https://rzp.io/rzp/meenaaya`, plus its appear animation (spring 3 s). Module `LpQMHSxlP` also contains a `Buy button - 1999` variant.
- **Watermarks**: 6 on mobile, 5 on desktop ("Missingpiece" logo `assets/images/3vpFOuN5tHb2JuYqzoPGPaRcA.png`, opacity .37, blend exclusion, appear fade 1 s). Also the fully transparent "Trans" overlay PNG inside one of them.
- The Framer badge (and the SmoothScroll override that hides it with CSS), the editor bar, and analytics (GA `G-VCMPQ02N6E`, Contentsquare, PixelFlow).
- Placeholder links: WhatsApp `91XXXXXXXXXX`, and Instagram → the shop's own profile (`https://www.instagram.com/missingpieceinvites/`). The map link is a real Google Maps short link, but it belongs to the demo couple and must be replaced.
- The footer credit "© Missing Piece 2026 / Get your wedding invite from missingpieceinvites.com".
- Leftover layer names from the Hindu template it was cloned from: `Aaditya`, `Veera`, `#BadriKiDulhania`, `With the heavenly blessings of Smt. Sita Devi & Sm. Om Puri`, `Mrs. Lata & Mr. Kishore Kapoor`, `ChatGPT Image Aug 20, 2025 at …`.
- The swapped `Bride` / `Groom` layer names in `Couple's names 3`.
- The demo date strings have wrong weekdays: "Monday, 4th Feb 2026" (actually a Wednesday) and "Friday, March 9th 2026" (actually a Monday).


---

# Part B — generated reference data

Everything below is generated from `rebuild/layer-tree.json`, `rebuild/animations.json`, `raw/section-digest.json` and `assets-manifest.json` (Playwright-computed values at 390×844 mobile and 1440×900 desktop). Rects are `[x,y w×h]` in CSS px, page coordinates.

Page heights: mobile 14448px, tablet 11642px, desktop 11429px


## B1. Persistent overlays (sticky / fixed layers)

| Viewport | Layer | rect | style | contains |
|---|---|---|---|---|
| mobile | Buy button stack | [0,620 390×1] | position=sticky, top=620px, z=10 | Buy button stack, Variant 1, ₹ 5999 |
| mobile | Watermark | [0,10 390×1] | position=sticky, top=10px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| mobile | Watermark | [0,10 390×1] | position=sticky, top=10px, z=10 | Watermark, Variant 1, Missing Piece Logo, Trans |
| mobile | Watermark | [0,10 390×1] | position=sticky, top=10px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| mobile | Watermark | [0,10 390×1] | position=sticky, top=10px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| mobile | Watermark | [0,10 390×1] | position=sticky, top=10px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| mobile | Watermark | [0,10 390×1] | position=sticky, top=10px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| mobile | Music | [195,620 1×1] | position=sticky, top=620px, z=10 | Music, Add your music file |
| desktop | Buy button stack | [0,0 1440×1] | position=sticky, top=0px, z=10 | Buy button stack, Variant 1, ₹ 5999 |
| desktop | Watermark | [0,130 1440×1] | position=sticky, top=130px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| desktop | Watermark | [0,130 1440×1] | position=sticky, top=130px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| desktop | Watermark | [0,100 1440×1] | position=sticky, top=100px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| desktop | Watermark | [0,100 1440×1] | position=sticky, top=100px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| desktop | Watermark | [0,150 1440×1] | position=sticky, top=150px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| desktop | Music | [720,10 1×1] | position=sticky, top=10px, z=10 | Music, Add your music file |

Scroll-sampled pinned layers (mobile; viewport-top stays constant while scrolling): Buy button stack @ 620px;  @ 636px; Variant 1 @ 636px; framer-1bblg9p @ 647px; ₹ 5999 @ 647px; framer-tabn6s @ 640px; ₹ 5999 @ 649px;  @ 649px; Watermark @ 10px;  @ 507px; Variant 1 @ 507px; Missing Piece Logo @ 507px;  @ 670px; Variant 1 @ 670px; Missing Piece Logo @ 670px; Trans @ 10px;  @ 357px; Variant 1 @ 357px; Missing Piece Logo @ 357px;  @ 229px; Variant 1 @ 229px; Missing Piece Logo @ 229px;  @ 54px; Variant 1 @ 54px; Missing Piece Logo @ 54px

Scroll-sampled pinned layers (tablet; viewport-top stays constant while scrolling): Buy button stack @ 650px;  @ 679px; Variant 1 @ 679px; framer-1bblg9p @ 690px; ₹ 5999 @ 690px; framer-tabn6s @ 683px; ₹ 5999 @ 692px;  @ 692px; Watermark @ 50px;  @ 252px; Variant 1 @ 252px; Missing Piece Logo @ 252px; Watermark @ 200px;  @ 505px; Variant 1 @ 505px; Missing Piece Logo @ 505px; Watermark @ 100px;  @ 191px; Variant 1 @ 191px; Missing Piece Logo @ 191px; Watermark @ 160px;  @ 569px; Variant 1 @ 569px; Missing Piece Logo @ 569px; Music @ 10px

Scroll-sampled pinned layers (desktop; viewport-top stays constant while scrolling): Buy button stack @ 0px;  @ 27px; Variant 1 @ 27px; framer-1bblg9p @ 38px; ₹ 5999 @ 38px; framer-tabn6s @ 31px; ₹ 5999 @ 40px;  @ 40px; Watermark @ 130px;  @ 449px; Variant 1 @ 449px; Missing Piece Logo @ 449px;  @ 448px; Variant 1 @ 448px; Missing Piece Logo @ 448px; Watermark @ 100px;  @ 208px; Variant 1 @ 208px; Missing Piece Logo @ 208px;  @ 508px; Variant 1 @ 508px; Missing Piece Logo @ 508px; Watermark @ 150px;  @ 670px; Variant 1 @ 670px

## B2. Sections (mobile order, with desktop counterpart)


### S0. Section 1 

- **Mobile** [0,8 390×7304] · **Desktop** [0,7 1440×5326]
- Child layers: `Structure`
- Assets (mobile):
  - `assets/images/QxCj6eoHIK02vQBQC80q9Ed7HsI.png` — layer `Structure` at [0,8 390×7304], 693×12592px, 4.6 MB
  - `assets/images/6tUL6N8p40INoMoTwAhxIStFQEM.png` — layer `Lantern` at [-3,21 42×61], 1024×1536px, 631 KB
  - `assets/images/ILYwQmiM0BwCQXyWZOmYDs1das.png` — layer `Lantern` at [200,702 57×83], 1059×1589px, 678 KB
  - `assets/images/LoSKPEWODa1GunmbO0EegZ6Nz3c.png` — layer `Inside` at [96,2511 197×296], 1696×2528px, 2.4 MB
  - `assets/images/igxDnCEjBozB9NGYPnTUlljFk.png` — layer `Cane border` at [6,2423 378×461], 1024×1536px, 387 KB
  - `assets/images/lkjJYEzOGIA7bz1eXTWpMfHpsjc.png` — layer `Left gold leaves` at [-135,2304 415×414], 2914×2891px, 1023 KB
  - `assets/images/X560LnKi1To2JqXFBCn9fWH5n0.png` — layer `Inside` at [96,3278 197×296], 1696×2528px, 2.3 MB
  - `assets/images/4fHc4bl78ifelzGvtoSGzYTp28.png` — layer `Inside` at [96,4045 197×296], 1696×2528px, 2.0 MB
  - `assets/images/5suou0FMJMkajEAwbnuSvyUyk8.png` — layer `Inside` at [96,4812 197×296], 1696×2528px, 2.1 MB
  - `assets/images/Au6Fd8xhKZQHzSYz9pi4y994x0.png` — layer `Inside` at [96,5579 197×296], 1696×2528px, 1.9 MB
  - `assets/images/eJP5CWHTXk7vpBFwgKNnevhWwso.png` — layer `Phone` at [-247,6306 884×945], 1024×1024px, 75 KB
  - `assets/images/iS3ts4kTWQdx3wHxV4eRWhlM6GY.png` — layer `ChatGPT Image Aug 20, 2025 at 01_02_57 PM 1` at [157,6875 76×114], 1024×1536px, 122 KB
- Desktop-only assets: `assets/images/025XnvK41fOjF7kG0dgCunVNTcc.png` (Structure)
- Text (mobile → font):
  - "JOSHUA" — Cormorant 51px/37px w400 ls -0.51px rgb(255, 255, 255)
  - "WEDS" — Cormorant 25px/60px w400 ls 10.5px rgb(255, 255, 255)
  - "VANESSA" — Cormorant 51px/37px w400 ls -0.51px rgb(255, 255, 255)
  - "Mr. and Mrs. Thomas and Mary" — "Cormorant Upright" 20px/20px w400 ls -0.6px rgb(230, 210, 255) (layer `With the heavenly blessings of Smt. Sita Devi & Sm. Om Puri`)
  - "Request the honor of your presence" — "Cormorant Upright" 20px/20px w400 ls -0.6px rgb(230, 210, 255) (layer `With the heavenly blessings of Smt. Sita Devi & Sm. Om Puri`)
  - "At the marriage of their son" — "Cormorant Upright" 20px/30px w400 ls -0.6px rgb(230, 210, 255) (layer `Mrs. Lata & Mr. Kishore Kapoor`)
  - "Joshua" — "Cormorant Upright" 70px/133.07px w400 ls normal rgb(230, 210, 255) (layer `Aaditya`)
  - "&" — "Cormorant Upright" 70px/77px w400 ls normal rgb(230, 210, 255)
  - "Vanessa" — Cormorant 70px/42.07px w400 ls normal rgb(230, 210, 255) (layer `Veera`)
  - "Daughter of" — "Cormorant Upright" 20px/20px w400 ls -1px rgb(230, 210, 255) (layer `Daughter of...`)
  - "Mr. and Mrs. Mirko Rastovic" — "Cormorant Upright" 20px/20px w400 ls -1px rgb(230, 210, 255) (layer `Names`)
  - "On the following events" — "Cormorant Upright" 20px/20px w400 ls -1px rgb(230, 210, 255) (layer `You to join us in the wedding celebrations of`)
  - "Welcome Party" — "Cormorant Infant" 55px/82.5px w400 ls normal rgb(230, 211, 255) (layer `Event name`)
  - "Monday, 4th Feb 2026" — Cormorant 17px/17px w400 ls normal rgb(230, 211, 255) (layer `Date and day`)
  - "Villa Bella Rose, Province of Como, Italy" — Cormorant 14px/14px w400 ls normal rgb(230, 211, 255) (layer `Venue`)
  - "9pm Onwards" — Cormorant 14px/14px w400 ls normal rgb(230, 211, 255) (layer `Time`)
  - "Black-Tie" — Cormorant 14px/14px w400 ls normal rgb(230, 211, 255) (layer `Attire`)
  - "See the route" — Cormorant 14px/28px w700 ls normal rgb(230, 211, 255) (layer `Map link`)
  - "Opera Night" — "Cormorant Infant" 55px/82.5px w400 ls normal rgb(230, 211, 255) (layer `Event name`)
  - "Friday, March 9th 2026" — Cormorant 17px/17px w400 ls normal rgb(230, 211, 255) (layer `Date and day`)
  - "6pm Onwards" — Cormorant 14px/14px w400 ls normal rgb(230, 211, 255) (layer `Time`)
  - "Ceremony" — "Cormorant Infant" 55px/82.5px w400 ls normal rgb(230, 211, 255) (layer `Event name`)
  - "Cocktail" — "Cormorant Infant" 55px/82.5px w400 ls normal rgb(230, 211, 255) (layer `Event name`)
  - "Reception" — "Cormorant Infant" 55px/82.5px w400 ls normal rgb(230, 211, 255) (layer `Event name`)
  - "See the /  / route" — "Cormorant Upright" 120px/76.8px w400 ls normal rgb(78, 52, 116) (layer `See the route`)
  - "Click to open the map" — Cormorant 17px/20.4px w400 ls normal rgb(78, 52, 116)
- Desktop type sizes: Cormorant 100px ("JOSHUA"); Cormorant 42px ("WEDS"); "Cormorant Upright" 30px ("Mr. and Mrs. Thomas and Mary"); "Cormorant Upright" 150px ("Joshua"); "Cormorant Upright" 156px ("&"); Cormorant 150px ("Vanessa"); "Cormorant Infant" 45px ("Welcome Party"); Cormorant 14px ("Monday, 4th Feb 2026"); "Cormorant Upright" 90px ("See the

route"); Cormorant 17px ("Click to open the map")
- Links: ChatGPT Image Aug 20, 2025 at 01_02_57 PM 1 → https://maps.app.goo.gl/KkbUf2f8FMicTXxDA
- Motion:
  - ⟲14 `Desktop`: parallax speed=70 adjustPosition=False offset=0
  - ⟲22 `Lantern`: parallax speed=70 adjustPosition=False offset=0
  - ⟲23 `Lantern`: parallax speed=70 adjustPosition=False offset=0
  - ⟲24 `Lantern`: parallax speed=40 adjustPosition=False offset=0
  - ⟲25 `Lantern`: parallax speed=40 adjustPosition=False offset=0
  - ⟲26 `Lantern`: parallax speed=40 adjustPosition=False offset=0
  - ⟲27 `Lantern`: parallax speed=40 adjustPosition=False offset=0
  - ⟲28 `Lantern`: parallax speed=70 adjustPosition=False offset=0
  - ⟲29 `Lantern`: parallax speed=30 adjustPosition=False offset=0
  - ⟲30 `Lantern`: parallax speed=30 adjustPosition=False offset=0
  - ⟲31 `Lantern`: parallax speed=30 adjustPosition=False offset=0
  - ⟲32 `Lantern`: parallax speed=50 adjustPosition=False offset=0
  - ⟲33 `Lantern`: parallax speed=40 adjustPosition=False offset=0
  - ⟲34 `Lantern`: parallax speed=60 adjustPosition=False offset=0
  - ⟲36 `Lantern`: parallax speed=70 adjustPosition=False offset=0
  - ⟲37 `Lantern`: parallax speed=40 adjustPosition=False offset=0
  - ⟲38 `Lantern`: parallax speed=40 adjustPosition=False offset=0
  - ⟲39 `Lantern`: parallax speed=60 adjustPosition=False offset=0
  - ⟲40 `Lantern`: parallax speed=70 adjustPosition=False offset=0
  - ⟲41 `Lantern`: parallax speed=70 adjustPosition=False offset=0
  - ⟲42 `Lantern`: parallax speed=50 adjustPosition=False offset=0
  - ⟲43 `Lantern`: parallax speed=60 adjustPosition=False offset=0
  - ⟲44 `Lantern`: parallax speed=70 adjustPosition=False offset=0
  - ⟲45 `Lantern`: parallax speed=50 adjustPosition=False offset=0
  - ⟲46 `Lantern`: parallax speed=50 adjustPosition=False offset=0
  - ⟲47 `Lantern`: parallax speed=70 adjustPosition=False offset=0
  - ⟲49 `Lantern`: parallax speed=70 adjustPosition=False offset=0
  - ⟲51 `Lantern`: parallax speed=40 adjustPosition=False offset=0
  - ⟲52 `Lantern`: parallax speed=40 adjustPosition=False offset=0
  - ⟲53 `Lantern`: parallax speed=40 adjustPosition=False offset=0

### S1. Section 2

- **Mobile** [0,7312 390×2742] · **Desktop** [0,5333 1440×2912]
- Child layers: `Structure`, `The wall`
- Assets (mobile):
  - `assets/images/mj25duGiUpfC7a6C23F79AWhRQ.png` — layer `Window display` at [0,7312 390×947], 693×1633px, 272 KB
  - `assets/images/vmiHxRiVTiLBELBYKuhh4QTUn4.png` — layer `The wall` at [0,8259 390×1795], 1349×2021px, 206 KB
  - `assets/images/trrcGmnZNE98GqZNMGRxrszIfs.png` — layer `Pattern image` at [0,8259 390×1795], 1349×2024px, 217 KB
  - `assets/images/sFkGSaEvHpEqgVJaIZWEiY0Pg.jpeg` — layer `Wedding shoot (Do not delete)` at [-670,8899 338×476], 1080×1350px, 132 KB
  - `assets/images/KlQOCMPl0XkN6S7OIiOgs23Y.jpeg` — layer `Wedding shoot (Do not delete)` at [-322,8899 338×476], 1080×1350px, 215 KB
  - `assets/images/SdIUakYEIKxJCq0s01mrWj4BKQo.jpeg` — layer `Wedding shoot (Do not delete)` at [26,8899 338×476], 1080×1350px, 159 KB
  - `assets/images/LENdqLGZfQLT3Zxa1eREfKCcmI.jpeg` — layer `Wedding shoot (Do not delete)` at [374,8899 338×476], 1080×1350px, 207 KB
  - `assets/images/0Kj3SYeVnofFFPYZupnBgL8iF4.jpeg` — layer `Wedding shoot (Do not delete)` at [722,8899 338×476], 1080×1350px, 216 KB
  - `assets/images/6tTbkXggWgQCAJ4DO2QEdXXmgM.svg` — layer `The wall` at [105,9387 40×40], 0 KB
  - `assets/images/11KSGbIZoRSg4pjdnUoif6MKHI.svg` — layer `The wall` at [245,9387 40×40], 0 KB
  - `assets/images/0OP0chhTYt5XIODuolhFrRLMEXI.png` — layer `Variant 1` at [-83,9496 556×556], 601×601px, 38 KB
  - `assets/images/nlWOMLIMhz1MNMSV0qDfTHbCJUc.png` — layer `WhatsApp Link` at [136,9833 119×119], 1024×1024px, 85 KB
- Desktop-only assets: `assets/images/wgilolwZ1fZqJrgAxnJIth4BFNI.png` (Window display), `assets/images/C4uVdaa65I6JQXJENtPLtXzAzm4.jpeg` (Wedding shoot (Do not delete))
- Text (mobile → font):
  - "MEET THE" — "Cormorant Upright" 20px/8.02px w400 ls normal rgb(238, 255, 8)
  - "Bride" — "Cormorant Upright" 80px/24.08px w400 ls normal rgb(235, 61, 185)
  - "&" — "Cormorant Upright" 150px/45.15px w400 ls normal rgb(255, 197, 129)
  - "Groom" — "Cormorant Upright" 80px/24.08px w400 ls normal rgb(255, 17, 0)
  - "A message from the couple" — "Cormorant Upright" 53px/53.053px w400 ls normal rgb(255, 255, 255) (layer `Title`)
  - "We are overjoyed that you’ll be joining us as we celebrate our union and the blessing of starting ou" — "Cormorant Upright" 20px/22.02px w500 ls normal rgb(255, 255, 255) (layer `Message`)
  - "Looking forward to see you" — "Cormorant Upright" 60px/48px w400 ls normal rgb(255, 255, 255)
  - "Click the link to RSVP" — Cormorant 17.61px/21.132px w400 ls normal rgb(255, 255, 255)
- Desktop type sizes: "Cormorant Upright" 30px ("MEET THE"); "Cormorant Upright" 100px ("Bride"); "Cormorant Upright" 150px ("&"); "Cormorant Upright" 40px ("A message from the couple"); "Cormorant Upright" 60px ("Looking forward to see you"); Cormorant 17.61px ("Click the link to RSVP")
- Links: WhatsApp Link → https://wa.me/91XXXXXXXXXX

### S2. Section 3

- **Mobile** [0,10054 390×2669] · **Desktop** [0,8245 1440×1502]
- Child layers: `Things to know - Title`, `Information`, `Moon`
- Assets (mobile):
  - `assets/images/oF4EOl0T8L2z0USZyrooFg4yvUo.png` — layer `Section 3` at [0,10054 390×2669], 1344×1784px, 323 KB
  - `assets/images/v9jhccrgysVwRTdG4f3mxuVOOz0.png` — layer `ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1` at [136,10517 119×119], 266×266px, 6 KB
  - `assets/images/9dYO8hkwMMVI342dnInQ8krMc.png` — layer `ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1` at [136,10862 119×119], 280×280px, 5 KB
  - `assets/images/bKXt6DkwRZae9s3CQASZkOZGA.png` — layer `ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1` at [136,11207 119×119], 1024×1024px, 68 KB
  - `assets/images/JMNW65TcFnbnqk7tvvcKTE1FFY.png` — layer `ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1` at [136,11561 119×119], 256×256px, 7 KB
  - `assets/images/unZZWhOkyxdkg8F1mKw33yJK5pQ.png` — layer `Phone` at [-182,11934 755×789], 508×531px, 94 KB
  - `assets/images/a419J1KdzVtZR9Jh5dZ3Lyu6RU.png` — layer `ChatGPT Image Aug 20, 2025 at 01_02_57 PM 1` at [150,12379 89×98], 236×260px, 5 KB
- Text (mobile → font):
  - "Things to know" — "Cormorant Infant" 60px/66px w400 ls normal rgb(230, 210, 255) (layer `Thing to know`)
  - "To help you feel at ease and enjoy every moment of the celebrations, we’ve gathered a few thoughtful" — "Cormorant Infant" 20px/22px w400 ls normal rgb(230, 210, 255) (layer `Message`)
  - "Instagram" — "Cormorant Upright" 59px/70.8px w400 ls normal rgb(230, 211, 255) (layer `Hashtag`)
  - "We request you tag us when you post on Instagram - @joshua8 & @vannesawilliam" — Cormorant 15px/18px w400 ls normal rgb(230, 211, 255) (layer `#BadriKiDulhania`)
  - "Weather" — "Cormorant Upright" 59px/70.8px w400 ls normal rgb(230, 211, 255) (layer `Hashtag`)
  - "It will be mostly cloudy with temperature reaching up to 22 degrees at the venue" — Cormorant 15px/18px w400 ls normal rgb(230, 211, 255) (layer `#BadriKiDulhania`)
  - "Attire" — "Cormorant Upright" 59px/70.8px w400 ls normal rgb(230, 211, 255) (layer `Hashtag`)
  - "Please bring an extra change of clothes for the pool party after the reception." — Cormorant 15px/18px w400 ls normal rgb(230, 211, 255) (layer `#BadriKiDulhania`)
  - "Parking" — "Cormorant Upright" 59px/70.8px w400 ls normal rgb(230, 211, 255) (layer `Hashtag`)
  - "Valet parking for all our guests will be available at the venue" — Cormorant 15px/18px w400 ls normal rgb(230, 211, 255) (layer `#BadriKiDulhania`)
  - "Follow /  / the action" — "Cormorant Upright" 80px/59.2px w400 ls normal rgb(78, 52, 116) (layer `Follow the action`)
  - "Click to open Instagram" — Cormorant 20px/24px w400 ls normal rgb(78, 52, 116)
- Desktop type sizes: "Cormorant Infant" 100px ("Things to know"); "Cormorant Infant" 30px ("To help you feel at ease and e"); "Cormorant Upright" 32px ("Instagram"); Cormorant 14px ("We request you tag us when you"); "Cormorant Upright" 64px ("Follow

the action"); Cormorant 20px ("Click to open Instagram")
- Links: ChatGPT Image Aug 20, 2025 at 01_02_57 PM 1 → https://www.instagram.com/missingpieceinvites/

### S3. Section 4

- **Mobile** [0,12723 390×1725] · **Desktop** [0,9747 1440×1682]
- Child layers: `Window display`, `Footer`
- Assets (mobile):
  - `assets/images/BNJySXU2cl7CeaztfJ1nRX8VQ.png` — layer `Window display` at [0,12723 390×941], 693×1633px, 296 KB
  - `assets/images/RttAsgUe3QcIagbPWF96SYxFYE.png` — layer `Footer` at [0,13664 390×784], 1336×624px, 121 KB
- Desktop-only assets: `assets/images/2y7rmnnLSdctDsA2mtHKFgfu8.png` (Window display)
- Text (mobile → font):
  - "Joshua" — "Cormorant Upright" 60px/18.06px w400 ls normal rgb(173, 186, 255) (layer `Bride`)
  - "&" — "Cormorant Upright" 100px/30.1px w400 ls normal rgb(0, 234, 255)
  - "Vanessa" — "Cormorant Upright" 60px/18.06px w400 ls normal rgb(63, 169, 255) (layer `Groom`)
  - "The countdown begins" — "Cormorant Upright" 53px/53.053px w400 ls normal rgb(255, 255, 255) (layer `Title`)
  - "00:00:00:00" — "Cormorant Upright" 34px/34px w500 ls normal rgb(255, 255, 255)
  - "Our families are excited that you are able to join us in celebrating what we hope will be one of the" — "Cormorant Upright" 14px/16.8px w400 ls normal rgb(255, 255, 255) (layer `Our families are excited that you are able to join us in celebrating what we hope will be one of the happiest days of our lives.`)
  - "© Missing Piece 2026 /  / Get your wedding invite from /  / missingpieceinvites.com" — "Cormorant Upright" 14px/16.8px w400 ls normal rgb(255, 255, 255) (layer `Copyright`)
- Desktop type sizes: "Cormorant Upright" 100px ("Joshua"); "Cormorant Upright" 150px ("&"); "Cormorant Upright" 40px ("The countdown begins"); "Cormorant Upright" 34px ("00:00:00:00"); "Cormorant Upright" 14px ("Our families are excited that ")

## B3. Typography tokens (computed)


**mobile** (family · size · weight · line-height · letter-spacing · colour · transform → uses, example)

| family | size | wt | lh | ls | colour | tt | n | example |
|---|---|---|---|---|---|---|---|---|
| Cormorant | 14px | 400 | 14px | normal | rgb(230, 211, 255) |  | 15 | Villa Bella Rose, Province of Como, Ital |
| Cormorant Infant | 55px | 400 | 82.5px | normal | rgb(230, 211, 255) |  | 5 | Welcome Party |
| Cormorant | 17px | 400 | 17px | normal | rgb(230, 211, 255) |  | 5 | Monday, 4th Feb 2026 |
| Cormorant | 14px | 700 | 28px | normal | rgb(230, 211, 255) |  | 5 | See the route |
| Cormorant Upright | 59px | 400 | 70.8px | normal | rgb(230, 211, 255) |  | 4 | Instagram |
| Cormorant | 15px | 400 | 18px | normal | rgb(230, 211, 255) |  | 4 | We request you tag us when you post on I |
| Cormorant Upright | 20px | 400 | 20px | -1px | rgb(230, 210, 255) |  | 3 | Daughter of |
| Cormorant | 51px | 400 | 37px | -0.51px | rgb(255, 255, 255) | uppercase | 2 | JOSHUA |
| Cormorant Upright | 20px | 400 | 20px | -0.6px | rgb(230, 210, 255) |  | 2 | Mr. and Mrs. Thomas and Mary |
| Cormorant Upright | 53px | 400 | 53.053px | normal | rgb(255, 255, 255) |  | 2 | A message from the couple |
| Cormorant Upright | 14px | 400 | 16.8px | normal | rgb(255, 255, 255) |  | 2 | Our families are excited that you are ab |
| Manrope | 22px | 600 | 26.4px | -0.44px | rgb(0, 0, 0) |  | 1 | Buy Now |
| Manrope | 18px | 600 | 21.6px | -0.36px | rgb(255, 255, 255) |  | 1 | INR 3999 |
| Cormorant | 25px | 400 | 60px | 10.5px | rgb(255, 255, 255) |  | 1 | WEDS |
| Cormorant Upright | 20px | 400 | 30px | -0.6px | rgb(230, 210, 255) |  | 1 | At the marriage of their son |
| Cormorant Upright | 70px | 400 | 133.07px | normal | rgb(230, 210, 255) |  | 1 | Joshua |
| Cormorant Upright | 70px | 400 | 77px | normal | rgb(230, 210, 255) |  | 1 | & |
| Cormorant | 70px | 400 | 42.07px | normal | rgb(230, 210, 255) |  | 1 | Vanessa |
| Cormorant Upright | 120px | 400 | 76.8px | normal | rgb(78, 52, 116) |  | 1 | See the  route |
| Cormorant | 17px | 400 | 20.4px | normal | rgb(78, 52, 116) |  | 1 | Click to open the map |
| Cormorant Upright | 20px | 400 | 8.02px | normal | rgb(238, 255, 8) |  | 1 | MEET THE |
| Cormorant Upright | 80px | 400 | 24.08px | normal | rgb(235, 61, 185) |  | 1 | Bride |
| Cormorant Upright | 150px | 400 | 45.15px | normal | rgb(255, 197, 129) |  | 1 | & |
| Cormorant Upright | 80px | 400 | 24.08px | normal | rgb(255, 17, 0) |  | 1 | Groom |
| Cormorant Upright | 20px | 500 | 22.02px | normal | rgb(255, 255, 255) |  | 1 | We are overjoyed that you’ll be joining  |
| Cormorant Upright | 60px | 400 | 48px | normal | rgb(255, 255, 255) |  | 1 | Looking forward to see you |
| Cormorant | 17.61px | 400 | 21.132px | normal | rgb(255, 255, 255) |  | 1 | Click the link to RSVP |
| Cormorant Infant | 60px | 400 | 66px | normal | rgb(230, 210, 255) |  | 1 | Things to know |
| Cormorant Infant | 20px | 400 | 22px | normal | rgb(230, 210, 255) |  | 1 | To help you feel at ease and enjoy every |
| Cormorant Upright | 80px | 400 | 59.2px | normal | rgb(78, 52, 116) |  | 1 | Follow  the action |

**desktop** (family · size · weight · line-height · letter-spacing · colour · transform → uses, example)

| family | size | wt | lh | ls | colour | tt | n | example |
|---|---|---|---|---|---|---|---|---|
| Cormorant | 14px | 400 | 14px | normal | rgb(230, 211, 255) |  | 20 | Monday, 4th Feb 2026 |
| Cormorant Infant | 45px | 400 | 67.5px | normal | rgb(230, 211, 255) |  | 5 | Welcome Party |
| Cormorant | 14px | 700 | 28px | normal | rgb(230, 211, 255) |  | 5 | See the route |
| Cormorant Upright | 32px | 400 | 38.4px | normal | rgb(230, 211, 255) |  | 4 | Instagram |
| Cormorant | 14px | 400 | 16.8px | normal | rgb(230, 211, 255) |  | 4 | We request you tag us when you post on I |
| Cormorant Upright | 30px | 400 | 30px | -1.5px | rgb(230, 210, 255) |  | 3 | Daughter of |
| Cormorant | 100px | 400 | 60px | -1px | rgb(255, 255, 255) | uppercase | 2 | JOSHUA |
| Cormorant Upright | 30px | 400 | 30px | -0.9px | rgb(230, 210, 255) |  | 2 | Mr. and Mrs. Thomas and Mary |
| Cormorant Upright | 40px | 400 | 40.04px | normal | rgb(255, 255, 255) |  | 2 | A message from the couple |
| Cormorant Upright | 14px | 400 | 16.8px | normal | rgb(255, 255, 255) |  | 2 | Our families are excited that you are ab |
| Manrope | 22px | 600 | 26.4px | -0.44px | rgb(0, 0, 0) |  | 1 | Buy Now |
| Manrope | 18px | 600 | 21.6px | -0.36px | rgb(255, 255, 255) |  | 1 | INR 3999 |
| Cormorant | 42px | 400 | 60px | 17.64px | rgb(255, 255, 255) |  | 1 | WEDS |
| Cormorant Upright | 30px | 400 | 45px | -0.9px | rgb(230, 210, 255) |  | 1 | At the marriage of their son |
| Cormorant Upright | 150px | 400 | 285.15px | normal | rgb(230, 210, 255) |  | 1 | Joshua |
| Cormorant Upright | 156px | 400 | 171.6px | normal | rgb(230, 210, 255) |  | 1 | & |
| Cormorant | 150px | 400 | 90.15px | normal | rgb(230, 210, 255) |  | 1 | Vanessa |
| Cormorant Upright | 90px | 400 | 57.6px | normal | rgb(78, 52, 116) |  | 1 | See the  route |
| Cormorant | 17px | 400 | 20.4px | normal | rgb(78, 52, 116) |  | 1 | Click to open the map |
| Cormorant Upright | 30px | 400 | 12.03px | normal | rgb(238, 255, 8) |  | 1 | MEET THE |
| Cormorant Upright | 100px | 400 | 30.1px | normal | rgb(235, 61, 185) |  | 1 | Bride |
| Cormorant Upright | 150px | 400 | 45.15px | normal | rgb(255, 197, 129) |  | 1 | & |
| Cormorant Upright | 100px | 400 | 30.1px | normal | rgb(255, 17, 0) |  | 1 | Groom |
| Cormorant Upright | 30px | 500 | 33.03px | normal | rgb(255, 255, 255) |  | 1 | We are overjoyed that you’ll be joining  |
| Cormorant Upright | 60px | 400 | 48px | normal | rgb(255, 255, 255) |  | 1 | Looking forward to see you |
| Cormorant | 17.61px | 400 | 21.132px | normal | rgb(255, 255, 255) |  | 1 | Click the link to RSVP |
| Cormorant Infant | 100px | 400 | 110px | normal | rgb(230, 210, 255) |  | 1 | Things to know |
| Cormorant Infant | 30px | 400 | 33px | normal | rgb(230, 210, 255) |  | 1 | To help you feel at ease and enjoy every |
| Cormorant Upright | 64px | 400 | 47.36px | normal | rgb(78, 52, 116) |  | 1 | Follow  the action |
| Cormorant | 20px | 400 | 24px | normal | rgb(78, 52, 116) |  | 1 | Click to open Instagram |

Families used in rendered text: **Cormorant**, **Cormorant Infant**, **Cormorant Upright**, **Manrope**

Local font files (Google Fonts woff2 subsets, grouped by family folder; Framer loads per-unicode-range subsets):
- cormorant: 10 files, e.g. `assets/fonts/cormorant_v24_H4cjBXOCl9bbnla_nHIq6quyoqOOag.woff2`
- cormorantinfant: 5 files, e.g. `assets/fonts/cormorantinfant_v22_HhyCU44g9vKiM1sORYSiWeAsLN99xfs9KOOc_agJPrgvYNWZjjhzkQ.woff2`
- cormorantupright: 6 files, e.g. `assets/fonts/cormorantupright_v19_VuJrdM3I2Y35poFONtLdafkUCHw1y1vdhDXUeA.woff2`
- manrope: 9 files, e.g. `assets/fonts/manrope_v23_xn7gYHE41ni1AdIRggqxSuXd.woff2`
- (also downloaded but not used in visible text: 05KsVHGDmqXSBXM4yRZ65P8i0s.woff2, 1K3W8DizY3v4emK8Mb08YHxTbs.woff2, 2A4Xx7CngadFGlVV4xrO06OBHY.woff2, 3ZmXbBKToJifDV9gwcifVd1tEY.woff2, 43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2, 4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2, 5A3Ce6C9YYmCjpQx9M4inSaKU.woff2, 5HcVoGak8k5agFJSaKa4floXVu0.woff2, 5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2, 6mJuEAguuIuMog10gGvH5d3cl8.woff2, 867QObYax8ANsfX4TGEVU9YiCM.woff2, A0Wcc7NgXMjUuFdquHDrIZpzZw0.woff2, CfMzU8w2e7tHgF4T4rATMPuWosA.woff2, DOfvtmE1UplCq161m6Hj8CSQYg.woff2, DolVirEGb34pEXEp8t8FQBSK4.woff2, DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2, EOr0mi4hNtlgWNn9if640EZzXCo.woff2, FNfhX3dt4ChuLJq2PwdlxHO7PU.woff2, GIryZETIX4IFypco5pYZONKhJIo.woff2, GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2, H89BbHkbHDzlxZzxi8uPzTsp90.woff2, JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2, NeGmSOXrPBfEFIy5YZeHq17LEDA.woff2, OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2, Oyn2ZbENFdnW7mt2Lzjk1h9Zb9k.woff2, P2Bw01CtL0b9wqygO0sSVogWbo.woff2, Qx95Xyt0Ka3SGhinnbXIGpEIyP4.woff2, UjlFhCnUjxhNfep4oYBPqnEssyo.woff2, VgYFWiwsAC5OYxAycRXXvhze58.woff2, WZ367JPwf9bRW6LdTHN8rXgSjw.woff2, X5hj6qzcHUYv7h1390c8Rhm6550.woff2, Y9k9QrlZAqio88Klkmbd8VoMQc.woff2, aboreto, b6Y37FthZeALduNqHicBT6FutY.woff2, cRJyLNuTJR5jbyKzGi33wU9cqIQ.woff2, cdAe8hgZ1cMyLu9g005pAW3xMo.woff2, cormorantunicase, cugnVhSraaRyANCaUtI5FV17wk.woff2, efTfQcBJ53kM2pB1hezSZ3RDUFs.woff2, gQhNpS3tN86g8RcVKYUUaKt2oMQ.woff2, gcnfba68tfm7qAyrWRCf9r34jg.woff2, gotu, hyOgCu0Xnghbimh0pE8QTvtt2AU.woff2, ia3uin3hQWqDrVloC1zEtYHWw.woff2, ky8ovPukK4dJ1Pxq74qGhOqCYI.woff2, lEJLP4R0yuCaMCjSXYHtJw72M.woff2, mkY5Sgyq51ik0AMrSBwhm9DJg.woff2, oYaAX5himiTPYuN8vLWnqBbfD2s.woff2, otTaNuNpVK4RbdlT7zDDdKvQBA.woff2, pKRFNWFoZl77qYCAIp84lN1h944.woff2, rZ5DdENNqIdFTIyQQiP5isO7M.woff2, syRNPWzAMIrcJ3wIlPIP43KjQs.woff2, tKtBcDnBMevsEEJKdNGhhkLzYo.woff2, tUSCtfYVM1I1IchuyCwz9gDdQ.woff2, u6gJwDuwB143kpNK1T1MDKDWkMc.woff2, vvNSqIj42qeQ2bvCRBIWKHscrc.woff2, wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2, xYYWaj7wCU5zSQH0eXvSaS19wo.woff2, yDtI2UI8XcEg1W2je9XPN3Noo.woff2, yaldevi)

## B4. Colour tokens (computed)

- Text colours (by chars): `rgb(230, 211, 255)` (855), `rgb(255, 255, 255)` (685), `rgb(230, 210, 255)` (333), `rgb(78, 52, 116)` (76), `rgb(238, 255, 8)` (8), `rgb(0, 0, 0)` (7), `rgb(63, 169, 255)` (7), `rgb(173, 186, 255)` (6), `rgb(235, 61, 185)` (5), `rgb(255, 17, 0)` (5)
- Solid backgrounds (by layer count): `rgb(255, 255, 255)` (7), `rgba(63, 160, 171, 0.43)` (2), `rgba(255, 255, 255, 0.73)` (1), `rgb(0, 0, 0)` (1), `rgba(253, 58, 153, 0.9)` (1), `rgb(68, 165, 173)` (1)
- Dominant screenshot colours: `#3f2967` 18%, `#54b2b5` 12%, `#b26b4a` 12%, `#472e6d` 12%, `#2a2e5c` 10%, `#345277` 9%, `#daa752` 9%, `#261b40` 8%, `#e2d6b4` 8%, `#7d305a` 3%

## B5. Motion spec

### On-load (SSR appear) animations

Framer runs these once on page load (initial → animate). `—` = no animation at that breakpoint.

| layer | appear-id | Phone | Tablet | Desktop/default |
|---|---|---|---|---|
| Lantern | 1tiiaeb | from {"rotate": 15, "y": 700} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 15, "y": 700} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 15, "y": 700} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 19dczlk | from {"rotate": -20, "y": 400} → {"rotate": -12} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 400} → {"rotate": -12} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 400} → {"rotate": -12} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 98sln5 | from {"rotate": -20, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1gxmsna | from {"rotate": -20, "y": 400} → {"rotate": 15} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 400} → {"rotate": 15} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 400} → {"rotate": 15} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1ecmnx7 | from {"rotate": 20, "y": 400} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1u999tw | from {"rotate": -12, "y": 300} → {"rotate": -6} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -12, "y": 300} → {"rotate": -6} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -12, "y": 300} → {"rotate": -6} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | ef85ow | from {"rotate": 20, "y": 300} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 300} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 300} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1ib7j8d | from {"rotate": -20, "y": 500} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 500} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 500} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | lllnyp | from {"rotate": 30, "y": 300} → {"rotate": 6} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 300} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 300} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 7ny4ab | from {"rotate": -20, "y": 300} → {"rotate": -3} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 300} → {"rotate": -3} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 300} → {"rotate": -3} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 8xzhyw | from {"rotate": 10, "y": 600} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 10, "y": 600} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 10, "y": 600} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1k8emj6 | from {"rotate": -20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1c6va6f | from {"rotate": 30, "y": 300} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 300} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 300} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1vavgm0 | from {"rotate": 20, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | yclhki | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | x2hvbu | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) |
| · | wdsxhx | from {"rotate": 12, "y": 400} → {} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 400} → {} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 400} → {} spring(duration 5.2s, bounce 0.2, delay 0) |
| · | 1s58apk | from {"rotate": 15, "y": 400} → {} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 15, "y": 400} → {} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 15, "y": 400} → {} spring(duration 5.2s, bounce 0.2, delay 0) |
| · | sa86fl | from {"rotate": -10, "y": 400} → {} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 400} → {} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 400} → {} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | iar5re | from {"rotate": -20, "y": 200} → {"rotate": 6} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 200} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 200} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1jz15mb | from {"rotate": 12, "y": 300} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 300} → {"rotate": 17} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 300} → {"rotate": 17} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | k4fpxm | from {"rotate": -10, "y": 400} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 400} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 400} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | izwcqc | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 130rqgs | from {"rotate": -20, "y": 200} → {"rotate": 6} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 200} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 200} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1ijpfwv | from {"rotate": 12, "y": 300} → {"rotate": -4} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 300} → {"rotate": 17} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 300} → {"rotate": 17} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1bqf5y2 | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 4ukwr7 | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | rzq4c2 | from {"rotate": -10, "y": 500} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 500} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 500} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | m30f8z | from {"rotate": 20, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1tvn8nh | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1hktkce | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 14e0hp2 | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1la5qn4 | from {"rotate": -17, "y": 100} → {"rotate": 3} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 3} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 3} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1b2up1m | from {"rotate": -17, "y": 100} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 128wq6h | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 15jr4sw | from {"rotate": -20, "y": 200} → {"rotate": 6} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 200} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 200} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | yrill3 | from {"rotate": 12, "y": 300} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 300} → {"rotate": 17} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 300} → {"rotate": 17} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1hc6m63 | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1e6488 | from {"rotate": -10, "y": 400} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 400} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 400} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 16h3l1p | from {"rotate": 20, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 14remje | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | mesk3o | from {"rotate": -17, "y": 100} → {"rotate": 11} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": -10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": -10} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | vvrii | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | evoi83 | from {"rotate": -17, "y": 100} → {"rotate": 3} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 3} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 3} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 13zqisd | from {"rotate": -17, "y": 100} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 9oknds | from {"rotate": -20, "y": 200} → {"rotate": 6} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 200} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 200} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1uaizvi | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | ru7xra | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1bfbz8f | from {"rotate": 12, "y": 300} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 300} → {"rotate": 17} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 300} → {"rotate": 17} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | hti7pl | from {"rotate": -10, "y": 400} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 400} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 400} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 8xi0n1 | from {"rotate": 20, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 17vps68 | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1f5rleg | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1wzg2d0 | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1br8mp5 | from {"rotate": -17, "y": 100} → {"rotate": -10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": -10} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | iab8z6 | from {"rotate": -17, "y": 100} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | vol7n8 | from {"rotate": -20, "y": 200} → {"rotate": 6} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 200} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -20, "y": 200} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1fnx55x | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | ulturp | from {"rotate": 20, "y": 200} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 20, "y": 400} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1m8nf5m | from {"rotate": -10, "y": 400} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 400} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -10, "y": 400} → {"rotate": -7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1j0gw0o | from {"rotate": 12, "y": 300} → {"rotate": -13} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 300} → {"rotate": 17} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 12, "y": 300} → {"rotate": 17} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | u00h2k | from {"rotate": 20, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": 30, "y": 900} → {"rotate": 7} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | dmbw3y | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -18, "y": 400} → {"rotate": -8} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1k53wpg | from {"rotate": -17, "y": 100} → {"rotate": -16} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": -16} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": -16} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1uctxjz | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 10} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 18ttpfx | from {"rotate": -17, "y": 100} → {"rotate": 11} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 21} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 21} spring(duration 5.2s, bounce 0.2, delay 0) |
| Lantern | 1yodwqu | from {"rotate": -17, "y": 100} → {"rotate": 6} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 6} spring(duration 5.2s, bounce 0.2, delay 0) | from {"rotate": -17, "y": 100} → {"rotate": 6} spring(duration 5.2s, bounce 0.2, delay 0) |

### Infinite loop effects (1)

| ref | layer | loop target | repeat | transition | |
|---|---|---|---|---|---|
| ⟲20 | Add your music file | {"scale": 1.1} | mirror | spring(duration 1s, bounce 0.15, delay 0) | delay 0 |

### Scroll-linked transform effects (0)

none found in page modules.

### Appear-on-scroll-into-view effects (3)

| ref | layer | enter (from) | animate (to) | transition | flags |
|---|---|---|---|---|---|
| ⟲12 | Variant 1 | {"opacity": 0} | {} | spring(duration 1s, bounce 0.2, delay 0) | once=False thr=0 exit={"opacity": 0} |
| ⟲15 | Buy button stack | {"opacity": 0} | {} | spring(duration 3s, bounce 0.2, delay 0) | once=False thr=0 exit={"opacity": 0} |
| ⟲17 | framer-1n26yiz | {"opacity": 0} | {} | spring(duration 1s, bounce 0.2, delay 0) | once=False thr=0 exit={"opacity": 0} |

### Parallax (65)

| ref | layer | speed | adjust | offset |
|---|---|---|---|---|
| ⟲14 | Desktop | speed 70 | adjust False | offset 0 |
| ⟲22 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲23 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲24 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲25 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲26 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲27 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲28 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲29 | Lantern | speed 30 | adjust False | offset 0 |
| ⟲30 | Lantern | speed 30 | adjust False | offset 0 |
| ⟲31 | Lantern | speed 30 | adjust False | offset 0 |
| ⟲32 | Lantern | speed 50 | adjust False | offset 0 |
| ⟲33 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲34 | Lantern | speed 60 | adjust False | offset 0 |
| ⟲36 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲37 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲38 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲39 | Lantern | speed 60 | adjust False | offset 0 |
| ⟲40 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲41 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲42 | Lantern | speed 50 | adjust False | offset 0 |
| ⟲43 | Lantern | speed 60 | adjust False | offset 0 |
| ⟲44 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲45 | Lantern | speed 50 | adjust False | offset 0 |
| ⟲46 | Lantern | speed 50 | adjust False | offset 0 |
| ⟲47 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲49 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲51 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲52 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲53 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲54 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲55 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲56 | Lantern | speed 55 | adjust False | offset 0 |
| ⟲57 | Lantern | speed 60 | adjust False | offset 0 |
| ⟲58 | Lantern | speed 47 | adjust False | offset 0 |
| ⟲59 | Lantern | speed 50 | adjust False | offset 0 |
| ⟲61 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲63 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲64 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲66 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲67 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲68 | Lantern | speed 50 | adjust False | offset 0 |
| ⟲69 | Lantern | speed 45 | adjust False | offset 0 |
| ⟲71 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲72 | Lantern | speed 50 | adjust False | offset 0 |
| ⟲74 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲75 | Lantern | speed 55 | adjust False | offset 0 |
| ⟲76 | Lantern | speed 58 | adjust False | offset 0 |
| ⟲78 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲79 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲80 | Lantern | speed 55 | adjust False | offset 0 |
| ⟲81 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲82 | Lantern | speed 65 | adjust False | offset 0 |
| ⟲83 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲85 | Lantern | speed 65 | adjust False | offset 0 |
| ⟲86 | Lantern | speed 50 | adjust False | offset 0 |
| ⟲88 | Lantern | speed 60 | adjust False | offset 0 |
| ⟲90 | Lantern | speed 44 | adjust False | offset 0 |
| ⟲92 | Lantern | speed 48 | adjust False | offset 0 |
| ⟲94 | Lantern | speed 70 | adjust False | offset 0 |
| ⟲95 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲96 | Lantern | speed 57 | adjust False | offset 0 |
| ⟲97 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲99 | Lantern | speed 40 | adjust False | offset 0 |
| ⟲100 | Lantern | speed 65 | adjust False | offset 0 |

### Hover / tap (4)

| ref | layer | kind | value |
|---|---|---|---|
| ⟲1 | ? | whileTap | {"scale": 0.9} |
| ⟲2 | ? | whileTap | {"scale": 0.9} |
| ⟲8 | ? | whileTap | {"scale": 0.9} |
| ⟲9 | ? | whileTap | {"scale": 0.9} |

### Code components (props as compiled)

- ⟲3 (SlideShow.4lMJrd0i.mjs): `{"background": "#EBEBEB", "trackColor": "#FFFFFF", "font": {"fontSize": 12}, "progressColor": "#333333", "srcUrl": "https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3", "srcType": "URL", "pauseOnExit": true, "borderRadius": 8, "padding": 15, "progress": 0, "volume": 25, "loop": false, "playing": true, "autoPlay": true, "showTime": true, "showTrack": true, "showPlayPause": true, "onPlayGlobalPauseOption": "continue", "trackHeight": 4, "gap": 15, "height": 50, "width": 240}`
- ⟲7 (SlideShow.4lMJrd0i.mjs): `{"startFrom": "i", "direction": "c", "effectsOptions": "p", "autoPlayControl": "m", "dragControl": "h", "alignment": "v", "gap": "S", "padding": "w", "paddingPerSide": "te", "paddingTop": "D", "paddingRight": "O", "paddingBottom": "ne", "paddingLeft": "k", "itemAmount": "A", "fadeOptions": "j", "intervalControl": "N", "transitionControl": "re", "arrowOptions": "ie", "borderRadius": "ae", "progressOptions": "oe", "style": "se", "slots": "<0 slides: >"}`
- ⟲18 (JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74.C9szum0o.mjs): `{"height": "100%", "id": "KW5bxnWXV", "intensity": 20, "layoutId": "KW5bxnWXV", "width": "100%"}`
- ⟲21 (JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74.C9szum0o.mjs): `{"background": "rgba(255, 50, 153, 0.9)", "borderRadius": 8, "bottomLeftRadius": 8, "bottomRightRadius": 8, "font": {}, "gap": 15, "height": "100%", "id": "tniTVZ2_j", "isMixedBorderRadius": false, "layoutId": "tniTVZ2_j", "loop": true, "name": "Add your music file", "onPlayGlobalPauseOption": "continue", "padding": 14, "paddingBottom": 14, "paddingLeft": 14, "paddingPerSide": false, "paddingRight": 14, "paddingTop": 14, "pauseOnExit": true, "playing": true, "progress": 0, "progressColor": "rgb(255, 255, 255)", "showPlayPause": true, "showTime": false, "showTrack": false, "srcFile": "https://framerusercontent.com/assets/sKByii4E0DcSBy2zIyyHTxzCEt8.mp3", "srcType": "Upload", "srcUrl": "https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3", "style": {"height": "100%", "width": "100%"}, "topLeftRadius": 8, "topRightRadius": 8, "trackColor": "rgb(255, 255, 255)", "volume": `
- ⟲101 (JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74.C9szum0o.mjs): `{"alignment": "center", "arrowOptions": {"arrowFill": "rgba(0, 0, 0, 0.2)", "arrowGap": 10, "arrowPadding": 20, "arrowPaddingBottom": 0, "arrowPaddingLeft": 0, "arrowPaddingRight": 0, "arrowPaddingTop": 0, "arrowPosition": "auto", "arrowRadius": 40, "arrowShouldFadeIn": false, "arrowShouldSpace": true, "arrowSize": 40, "showMouseControls": true}, "autoPlayControl": true, "borderRadius": 0, "direction": "left", "dragControl": true, "effectsOptions": {"effectsHover": true, "effectsOpacity": 1, "effectsPerspective": 1200, "effectsRotate": 0, "effectsScale": 1, "playOffscreen": false}, "fadeOptions": {"fadeAlpha": 0, "fadeContent": false, "fadeInset": 0, "fadeWidth": 25, "overflow": false}, "gap": 10, "height": "100%", "id": "GNi76LDY5", "intervalControl": 3, "itemAmount": 3, "layoutId": "GNi76LDY5", "padding": 47, "paddingBottom": 47, "paddingLeft": 47, "paddingPerSide": false, "paddingRigh`
- ⟲102 (JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74.C9szum0o.mjs): `{"color": "rgb(255, 255, 255)", "date": "2026-02-04T00:00:00.000Z", "displayProps": {"dayLabel": "D", "digitCount": false, "hourLabel": "H", "labelSpace": true, "labelType": false, "minuteLabel": "M", "numberSpace": false, "secondLabel": "S", "showHours": true, "showMinutes": true, "showSeconds": false, "tabularFont": true}, "font": {"fontFamily": "\"Cormorant Upright\", \"Cormorant Upright Placeholder\", serif", "fontSize": "34px", "fontStyle": "normal", "fontWeight": 500, "letterSpacing": "0em", "lineHeight": "1em"}, "height": "100%", "id": "aFtR48S7_", "labelColor": "rgb(255, 255, 255)", "layoutId": "aFtR48S7_", "pickTime": 0, "width": "100%"}`
- ⟲104 (SmoothScroll_Prod.C52spj5S.mjs): `{"intensity": "{title:`Intensity`,type:d.Number,defaultValue:10,min:0,description:`More components at [Framer University](https://frameruni.link/cc).`}"}`

### Scroll-sampled transform changes (evidence; includes time-based loops)

- mobile: Add your music file; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Desktop; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern
- tablet: Add your music file; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Desktop; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern
- desktop: Add your music file; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Desktop; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern; Lantern

### JS modules (../../framer-source)

| file | KB | role | features | layer names (first) |
|---|---|---|---|---|
| `rolldown-runtime.Bi-D_2cA.mjs` | 0 | runtime/bootstrap |  |  |
| `toplevel-deps.D9ZY1xlT.mjs` | 75 | runtime/bootstrap | hover, tap | Variant 1, Variant 4, Home-Desktop-Scroll, White and black, Home-Phone-Sroll, Phone View |
| `react.BaQrxSvd.mjs` | 141 | runtime library (react) | audio, hover |  |
| `motion.DWIk71gU.mjs` | 151 | runtime library (motion) | hover, tap |  |
| `framer.CkRZfaDr.mjs` | 421 | runtime library (framer) | hover, tap |  |
| `SlideShow.4lMJrd0i.mjs` | 35 | Framer SlideShow code component (carousel: autoplay, interval, drag, arrows, dots) | audio, countdown, slideshow, hover, tap |  |
| `index.es.Dpw95zhL.mjs` | 4 | runtime/bootstrap |  |  |
| `KHQgVYK_f.BtzvXOU1.mjs` | 4 | Framer smart component | appear | Variant 1, Missing Piece Logo |
| `JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74.C9szum0o.mjs` | 276 | page component (route) – contains the page layer tree + motion props | audio, countdown, slideshow, appear, loop, parallax | Event Card - Desktop , Event Card - Phone, Tablet, All elements, Event card, Inside |
| `RIzhuPJFx.mvFxTbHd.mjs` | 1 | page metadata (breakpoints, section anchors, SEO) |  |  |
| `siteMetadata.CQB96fIh.mjs` | 0 | page metadata (breakpoints, section anchors, SEO) |  |  |
| `OIjZRBmWDcIE2B6qgG1j.BbHRswbJ.mjs` | 3 | shared helper/code component | hover |  |
| `SmoothScroll_Prod.C52spj5S.mjs` | 16 | SmoothScroll code component (bundled Lenis; duration = intensity/10) | lenis |  |
| `LpQMHSxlP.BV_TjaQH.mjs` | 6 | Framer smart component |  | Variant 1, Buy button - 1999, ₹ 5999 |
| `script_main.dJOktoGP.mjs` | 16 | runtime/bootstrap |  |  |
