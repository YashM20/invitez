# Raabta 2 — rebuild spec

Muslim-wedding invite in a Mughal-miniature / heritage-fort style: sunset sky cross-fading to starry twilight, a sandstone fort with the couple dancing on the bastion above a painted flower garden with a peacock, canvas-rendered falling rose petals, an ochre watercolour band with gilded rococo event frames around per-event sepia paintings, then silver-stone / bronze / night-courtyard bands whose seams are covered by sailing-ship cut-outs. Same structure and copy as `raabta`. Price INR 3999, checkout `https://rzp.io/rzp/raabta2`. Source of truth: Part B (generated) + `layer-tree.json` / `animations.json`; component props from `../../framer-source/Pqtr4a0vPEu7J67HOEeB4XWzKMPUH-_ga6Kg7PUqN4o.Beb9CTO5.mjs`.

## A1. Recommended stack

- **Next.js / React + Motion (framer-motion)**, plus one small **canvas** component for the petals (port of the inlined Framer code, see Hero). On-load `initial→animate` springs, a `whileInView`-style transform for the ships, `useScroll`+`useTransform` for the sticky-CTA drift and the names parallax, two infinite loops (ring spin, ship rocking).
- **No smooth scroll**: the demo has no `SmoothScroll_Prod`/Lenis module — keep native scrolling (optionally Lenis with `duration ≈ 1.2` if you want parity with raabta).
- Breakpoints (Framer, different from raabta): Phone `≤809.98px`, Tablet `810–1399.98px`, **Desktop `≥1400px`**. Most components only have `Phone` and `Desktop + Tablet` variants. Authored at 390 / 1024 / 1440 (page heights 15,209 / 14,825 / 15,116 px).
- 100 % raster art, 70 images / 41.1 MB; biggest: desktop `Section 3` bg `assets/images/20GbrZ6LNaT0KlWFdWrLMFNdQ.png` (4630×4742, 5.3 MB), mobile `Section 3` bg `CCUriLl6obCoLtFumGECw3RDySo.png` (1443×11760, 5.0 MB). Re-encode/tile them; the textures are repetitive and compress well as WebP/AVIF.

## A2. Page shell & z-order

```
<body bg = rgb(35,113,138)>                            (root stack; only visible if an image is missing)
  native scroll
  [sticky z10] Music toggle        — Framer Audio, hot pink rgb(255,0,94); mobile 39×39 circle (radius 20, padding 10) at (321,639), sticky top 620; desktop container collapses to 1px wide (not visible)
  [sticky z10] Buy pill            — DEMO ONLY (mobile sticky top 620 → (72,636) 246×48; desktop (1094,28))
  [sticky z9/10] 5 × Watermark     — DEMO ONLY (assets/images/3vpFOuN5tHb2JuYqzoPGPaRcA.png, opacity .37)
  [abs  z9] "Trans" veil            — DEMO ONLY (assets/images/CrkrJDdeoM65OHFWoOmjt0Jln9Y.png)
  Section 1  Hero (sky + fort + petals) + Invite + Events + Map CTA   (m 8185 / d 7973)
  Section 2  Meet the bride & groom + SlideShow + RSVP CTA            (m 2847 / d 3592)  z3 (desktop z2)
  Section 3  Things to know + Instagram CTA                           (m 3363 / d 2363)  z3
  Footer     Countdown + closing + credit                             (m 808 / d 1181)   z4 (desktop z3)
```
Bands 2–4: full-bleed background PNG + a `Breaker` row whose absolutely positioned **Ship** PNG overlaps the seam with the previous band (higher z than the previous band). Section 1: absolutely positioned sky/name layers (z0–5), the `Structure` stack (z7, fort+garden image + petal canvas z10), then a flow stack with the ochre background image holding `Invite` (z6), `Events` (z2) and the sticky `CTA - Location` (z3).

## A3. Sections

### Hero (top of Section 1)
- **Layers (back→front, z, mobile):** `Sky 1` (z0, abs, `assets/images/BGhiW7ukYAmosRooefPOMhxFF8.png` 2063×4059 at [0,6 390×951]; desktop `gKsY2P8sUeXBBBzdDqRJVpTculc.png` 2490×1666) → `Sky 2` (z1, abs, `TnJ60ySg1EuEaU2hwWvaj9Yyg.png` at [0,6 390×910]; desktop `qUuqco2TPJUjr5uWkN006wLOfI.png`) → `Couple's names` (z5, abs component, 1200 px wide, centred; mobile text at y 90–255) → `Structure` (z7, `lxBK3jzh6Y5ZMhiwX2Su3x6FOAg.png` 656×2537 at [0,26 390×1508]; desktop `J2r4aVMfKUOZD2KYdUAFMfBRaw.png` 1469×3408 at [0,27 1440×3248]; transparent sky area, fort with the couple, fruit trees, flower garden + peacock) → petal canvas `DO NOT EDIT | CHANGES IRREVERSIBLE` (z10 inside Structure, mobile [0,26 390×1467], desktop [0,27 1440×3088], `overflow:hidden`, transparent background).
- **Text:** "Naeem" / "weds" / "Yalina" — Cormorant Infant 55 px (line-height 66/33/66; desktop 90 px), pale gold `#dace9d`, centred.
- **On-load motion:** `Sky 2` from `opacity 0.001` (spring 8.5 s, bounce 0) → the pink sunset turns into the starry twilight. `Structure` from `y 600, scale 1.8` (Phone) / `y 1000, scale 1.5` (Tablet+Desktop) → rest (spring 5 s, bounce 0). Names: "Naeem" from `rotate 12, y 600`, "weds" from `rotate 15, y 600`, "Yalina" from `rotate −10, y 600` → 0 (spring 5.2 s, bounce 0). Petal container from `y −710` → 0 (spring 6 s, bounce 0).
- **Parallax:** `Couple's names` speed 50 (Framer parallax; ≈ `translateY = scrollY × 0.5`).
- **Falling petals (canvas, port 1:1):** props `particleCount 60` (Phone override **30**), `particleSize 4`, `density 3`, `speed 0.5`, `rotationSpeed 5` (°/s control), `fadeDuration 1`, `petalImage assets/images/0TbeToJpZ0axXLhIwO9c4AInc8.png` (925×1005 rose petal), `backgroundColor rgba(0,0,0,0)`. Algorithm from the module: k = speed×density = 1.5; spawn each petal at a random x/y with `vy = (0.4–1.0)·44.94k`, `vyMax = (0.85–1.2)·44.94k`, `vx = ±0.04·44.94k`, random rotation, `rotSpeed = (0.7–1.3)·rotationSpeed·2.25°` per s, random wind phase (0.02–0.08 rad/s); per fixed step of 1/240 s: gravity `21.6k` px/s² capped at `vyMax`, sinusoidal wind `±3.6k`, `vx *= 0.995`; recycle at the top when `y > h+40` (new random x, `vy` from `42k`), wrap x at ±40 px; draw size `max(2, (size…2·size)·10·s)` px with `s = clamp(width/800, 0.67, 1)` (≈27–54 px on phones, 40–80 px on desktop), alpha = smoothstep(fade / fadeDuration); interpolate between physics steps; DPR capped at 3; ResizeObserver on the parent. Respect `prefers-reduced-motion` (render a static scatter — the component already does this in Framer's canvas/editor mode: up to 20 static `<img>`s).

### Invite + Events (rest of Section 1)
- Background: ochre watercolour band `assets/images/LljbLnxztfDEk4wvH2TWjuuBovA.png` (494×4462) at [0,1534 390×6657]; desktop `IAX16zUfGQTloBuJOM0fcz3v7k.png` (1444×4489) at [0,3275 1440×4705].
- **Invite** (z6, padding-top 70, all black `#000000`, centred): `Mantra` component → `بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْم` + "Bismillahir Rahmanir Rahee" (Gotu 15/22.5) → "With the heavenly blessings of" / "Mrs. Fatima Begum & Mr. Zafar Ahmed" (Cormorant Upright 20, ls −0.6; desktop 30) → "——" → "Mrs. Shabana Khan & Mr. Rehan Malik" → "INVITE" (Cormorant Infant 80; desktop 100) → "You to join us in the wedding celebrations of" (Cormorant Upright 20, ls −1) → "Naeem" (Cormorant Upright 70; desktop 150) / "&" (70; 156) / "Yalina" (Cormorant 70; 150) → `Family names 2` component: "Daughter of" / "Mrs. Nida Khan & Mr. Arshad Hussain" / "On the following events".
- **Event cards** (6 × component; Phone variant 577×724, pitch 738 px: y 2497, 3235, 3974, 4712, 5451, 6189): `Inside` = the component's **`image` prop** (z1, abs, 248×344 at +130/+106 inside the card; per event: Mehendi `assets/images/RQlJb9VoT7LLFzjgUAygHHEPzA.png`, Manjha `hHAEcQU41PiyGFhYJfqPIK9Ta8.png`, Sangeet `oeATf8AQHLmpFH0hOuCWxjsHKSU.png`, Engagement `MNE4c7TJVUnV5BLi9ycfNB6TRU.png`, Nikah `7Q0pK07iaVYyZHlR5D1han8Rs.png`, Walima `XyTTUYvLl3B4sPMSDKH4xpts.png`, ~1023×1537 sepia paintings) under `Cane border` (z7, gilded rococo oval frame `gQNlj5JR5f5BrB8LTJVqQ1qxgk.png` 1284×1491 shown 516×529). Below: `Event name` Cormorant Infant 55/82.5 px (desktop 45) black, date / venue / time Cormorant 14 px black, `Map link` "See the route" Cormorant 14 bold, underlined, black (link preset). Props: `event, date, venue, time, location (link, unset), image` (default image `zUjMeX1Vi81LrP1ei9hBLurabM.png` not used/downloaded).
- Desktop: 2-column grid — frames 398×408 at x 276 / 766, rows y 4759 / 5358 / 5957; inner paintings 202×266.
- **Map CTA**: `CTA - Location` `sticky top 10px`, z3, `padding-bottom 610px` (no separate spacer); scroll transform (`onScrollTarget`) `y 0 → 770`. "See the route" Aboreto 50 (desktop 70) black + "Click to open the map" Yaldevi 20 black + ring link (`<a>` 390×99 → `https://www.missingpieceinvites.com/` placeholder): `Ellipse 2` 134 px (desktop 141) looping `rotate 360, scale 1.1` 1 s linear mirror + `Ellipse 1` 66 px.

### Meet the bride & groom + RSVP (Section 2)
- Background `assets/images/cpPypiM3PFYQnzrnBmK66Dq7ro.png` (grey stone/silver, 2403×3931). `Breaker` (z2) → `Ship` (z2, gold hull + white sails, `assets/images/IhUDN6Bwcj491i9A6OaNfTh4hg.png` 2711×3593).
- **Ship behaviour (all 3 ships):** `onInView` transform between `{scale 0.6, x 440, y −300}` (out of view) and `{scale 1, x 0, y 0}` (in view) → sails in from the upper right; plus loop `rotate 0→1°`, tween 1 s, ease `[0.44,0,0.56,1]`, mirror (rocking). Layer-tree rects were captured in the out-of-view state (e.g. mobile [427,7357 415×485]); un-transformed resting boxes (centre origin) ≈ mobile 692×808 centred on x 195 around y 7495–8303, desktop 852×1130 centred on x 720 around y 7188–8318 — i.e. centred and straddling the seam at y 8191 / 7980.
- Text (white): "meet the" Aboreto 21 (desktop 30), "bride and groom" Aboreto 45 (desktop 70), message Yaldevi 20/26.
- **SlideShow**: same 6 photos as raabta (`assets/images/fKFg2vQEmI70QHKfOSr54pE7KQ4.jpeg`, `vXYo7Ef7EIsZJPtxuKuBSurXF4.jpeg`, `qHgHJGkX2jaNNoyQgK7oKCf8Kw.jpeg`, `tIzCBFSDpiJ9EVtGLkT7djLQPSA.jpeg`, `cY7IQeXj6h7Fgv6BdqdJep0Wog.jpeg`, `xXnKBz7zAAIjiwGmmUlYMqoQkg.jpeg`) behind `The frame` (silver baroque mirror `fjBCUxg8Qw1hIeGsRaw4sjwus.png` 2064×3095; mobile [-74,8967 539×807], desktop 691×1035); slide viewport 264×430 mobile / 350×530 desktop, radius 39, autoplay 2 s left, no drag, spring(200/40/1), 6 px white dots (Phone variant overrides the dot options), 40 px arrows.
- **RSVP CTA**: `CTA - RSVP` sticky top 50 (padding-bottom 55; desktop block 751 tall), inner `Stack` sticky top 10; scroll `y 0 → 600`. "Please / rsvp" Aboreto 70 white + "Click to message on WhatsApp" + ring (133 px) → `https://wa.me/91XXXXXXXXXX`.

### Things to know + Instagram CTA (Section 3)
- Background mobile `assets/images/CCUriLl6obCoLtFumGECw3RDySo.png` (bronze/rust texture), desktop `20GbrZ6LNaT0KlWFdWrLMFNdQ.png`. `Breaker` (z3) → `Ship` (z5, silver/white ship `TVSK54fqggGzN89RsJ8aYh1izU.png`, contain; resting ≈ mobile 1060×707, desktop 1790×1192, centred on the seam).
- "Things to know" Aboreto 50 (desktop 70) white + intro Yaldevi 15 (desktop 20). 4 info components: icon 119 px (desktop 120; white line icons `4t1aa7PACXoKhBZnZQ7i0Sc2aLo.png` Hashtag, `ziIA5B1Flh5GuKzvgM5tqUhZejc.png` Weather, `iOVJURPvq6iKJsMidYeq6YUYB8Q.png` Staff, `E9bu9f7YkQujVXJLXvbfR8M391c.png` Parking), title Aboreto 40 (desktop 32), text Yaldevi 15 (desktop 12); mobile vertical list, desktop 4-up row at y≈12200.
- **Instagram CTA**: sticky top 50 (padding-bottom 50), scroll `y 0 → 700`; "Follow / the / action" Aboreto 70 white + "Click to open our Instagram page" + ring → `https://missingpieceinvites.com/`.

### Footer
- Background mobile `assets/images/7UG4mzP82kFUrdlWFyPbEdIqVy0.png` (starry night over a lamp-lit courtyard with the couple), desktop `z0aDoWhbHrkZy3vlCeavJxqXns.png`. Ship breaker `sGHqwQkhigAeUfsA2LlVMrxjE48.png` (z5, contain).
- "The countdown begins" Cormorant Upright 53 (desktop 40) white → Countdown (target `2026-03-10T00:00:00.000Z`, `pickTime 0`, D/H/M, seconds hidden, labels off, tabular, Cormorant Upright 34 w500, colour + label colour white) → closing line Cormorant Upright 14 → "© Missing Piece 2026" / "Get your wedding invite from" / "missingpieceinvites.com" (link `https://www.missingpieceinvites.com`).

## A4. Shared components to build once

| Component | Props | Notes |
|---|---|---|
| `EventCard` | name, date, venue, time, mapUrl, image | Framer props exactly `event, date, venue, time, location, image`; gilded oval frame fixed, painting per event |
| `FallingPetals` | count, countPhone, size, density, speed, rotationSpeed, fadeIn, petalSrc | canvas 2D, see Hero; covers the fort/garden layer |
| `RingCTA` | title, subtitle, href | sticky + scroll drift (`y 0→770/600/700`), spinning ring |
| `ShipBreaker` | src, restRect per breakpoint | onInView `scale .6, x 440, y −300 → 1,0,0` + 1° rocking loop |
| `CoupleNames` | first, joiner, second | parallax speed 50; rise-in with rotation |
| `MusicToggle` | src, autoplay, loop | Framer Audio `playing true, loop true, volume 100`; pink `rgb(255,0,94)`; pulse `scale 1.1` spring 1 s, bounce .15, mirror; make it visible on desktop (the demo's desktop container collapses) |
| `Countdown` | targetISO | as raabta, white |
| `SlideShow` | slides[], intervalS=2 | silver mirror frame |
| `InfoItem` | icon, title, text | white line icons |
| `BismillahLine` | arabic, transliteration | Framer component `Mantra` |

## A5. Demo-only — drop it
- **Buy pill** (`Buy button stack` → `https://rzp.io/rzp/raabta2`), **5 × Watermark**, the "Trans" veil, Framer editor-bar iframe/badge, analytics.
- Footer credit "Get your wedding invite from missingpieceinvites.com" and "© Missing Piece 2026" (shop branding).
- Placeholder links: map CTA → `https://www.missingpieceinvites.com/`, Instagram CTA → `https://missingpieceinvites.com/`, WhatsApp `91XXXXXXXXXX`; empty per-event `location`.
- Copy errors/leftovers: "Rahmanir Rahee", "JW Mariott", mismatched weekdays, "Bhola Bhawan", "Mangni", "#abkan"; layer names `ॐ श्री गणेशाय नम`, `With the heavenly blessings of Smt. Sita Devi & Sm. Om Puri`, `Mrs. Lata & Mr. Kishore Kapoor`, `Aaditya`, `Veera`, `#BadriKiDulhania`, `join our journey`, `ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1`; the component name `DO NOT EDIT | CHANGES IRREVERSIBLE` (it's just the petal canvas).


---

# Part B — generated reference data

Everything below is generated from `rebuild/layer-tree.json`, `rebuild/animations.json`, `raw/section-digest.json` and `assets-manifest.json` (Playwright-computed values at 390×844 mobile and 1440×900 desktop). Rects are `[x,y w×h]` in CSS px, page coordinates.

Page heights: mobile 15209px, tablet 14825px, desktop 15116px


## B1. Persistent overlays (sticky / fixed layers)

| Viewport | Layer | rect | style | contains |
|---|---|---|---|---|
| mobile | Music | [195,620 1×1] | position=sticky, top=620px, z=10 | Music, Add your music file |
| mobile | Buy button stack | [0,620 390×1] | position=sticky, top=620px, z=10 | Buy button stack, Variant 1, ₹ 5999 |
| mobile | Watermark | [0,10 390×1] | position=sticky, top=10px, z=9 | Watermark, Variant 1, Missing Piece Logo |
| mobile | Watermark | [0,10 390×1] | position=sticky, top=10px, z=9 | Watermark, Variant 1, Missing Piece Logo |
| mobile | Watermark | [0,10 390×1] | position=sticky, top=10px, z=9 | Watermark, Variant 1, Missing Piece Logo, Trans |
| mobile | Watermark | [0,10 390×1] | position=sticky, top=10px, z=9 | Watermark, Variant 1, Missing Piece Logo |
| desktop | Music | [720,10 1×1] | position=sticky, top=10px, z=10 | Music, Add your music file |
| desktop | Buy button stack | [0,1 1440×1] | position=sticky, top=0px, z=10 | Buy button stack, Variant 1, ₹ 5999 |
| desktop | Watermark | [0,130 1440×1] | position=sticky, top=130px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| desktop | Watermark | [0,130 1440×1] | position=sticky, top=130px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| desktop | Watermark | [0,50 1440×1] | position=sticky, top=50px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| desktop | Watermark | [0,50 1440×1] | position=sticky, top=50px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| desktop | Watermark | [0,150 1440×1] | position=sticky, top=150px, z=10 | Watermark, Variant 1, Missing Piece Logo |

Scroll-sampled pinned layers (mobile; viewport-top stays constant while scrolling): Music @ 620px; Buy button stack @ 620px;  @ 636px; Variant 1 @ 636px; framer-1bblg9p @ 647px; ₹ 5999 @ 647px; framer-tabn6s @ 640px; ₹ 5999 @ 649px;  @ 649px; Watermark @ 10px;  @ 492px; Variant 1 @ 492px; Missing Piece Logo @ 492px;  @ 345px; Variant 1 @ 345px; Missing Piece Logo @ 345px;  @ 193px; Variant 1 @ 193px; Missing Piece Logo @ 193px; Trans @ 10px;  @ 59px; Variant 1 @ 59px; Missing Piece Logo @ 59px

Scroll-sampled pinned layers (tablet; viewport-top stays constant while scrolling): Music @ 10px; Buy button stack @ 650px;  @ 679px; Variant 1 @ 679px; framer-1bblg9p @ 690px; ₹ 5999 @ 690px; framer-tabn6s @ 683px; ₹ 5999 @ 692px;  @ 692px; Watermark @ 50px;  @ 252px; Variant 1 @ 252px; Missing Piece Logo @ 252px; Watermark @ 200px;  @ 505px; Variant 1 @ 505px; Missing Piece Logo @ 505px; Watermark @ 100px;  @ 191px; Variant 1 @ 191px; Missing Piece Logo @ 191px; Watermark @ 160px;  @ 569px; Variant 1 @ 569px; Missing Piece Logo @ 569px

Scroll-sampled pinned layers (desktop; viewport-top stays constant while scrolling): Music @ 10px; Watermark @ 130px;  @ 449px; Variant 1 @ 449px; Missing Piece Logo @ 449px;  @ 448px; Variant 1 @ 448px; Missing Piece Logo @ 448px; Watermark @ 50px;  @ 158px; Variant 1 @ 158px; Missing Piece Logo @ 158px;  @ 375px; Variant 1 @ 375px; Missing Piece Logo @ 375px; Watermark @ 150px;  @ 630px; Variant 1 @ 630px; Missing Piece Logo @ 630px

## B2. Sections (mobile order, with desktop counterpart)


### S0. Section 1

- **Mobile** [0,6 390×8185] · **Desktop** [0,7 1440×7973]
- Child layers: `Sky 1`, `Sky 2`, `Couple's names`, `Structure`
- Assets (mobile):
  - `assets/images/BGhiW7ukYAmosRooefPOMhxFF8.png` — layer `Sky 1` at [0,6 390×951], 2063×4059px, 548 KB
  - `assets/images/TnJ60ySg1EuEaU2hwWvaj9Yyg.png` — layer `Sky 2` at [0,6 390×910], 2063×4059px, 806 KB
  - `assets/images/lxBK3jzh6Y5ZMhiwX2Su3x6FOAg.png` — layer `Structure` at [0,26 390×1508], 656×2537px, 801 KB
  - `assets/images/LljbLnxztfDEk4wvH2TWjuuBovA.png` — layer `Section 1` at [0,1534 390×6657], 494×4462px, 877 KB
  - `assets/images/gQNlj5JR5f5BrB8LTJVqQ1qxgk.png` — layer `Cane border` at [-63,2497 516×529], 1284×1491px, 408 KB
  - `assets/images/RQlJb9VoT7LLFzjgUAygHHEPzA.png` — layer `Inside` at [67,2603 248×344], 943×1668px, 919 KB
  - `assets/images/hHAEcQU41PiyGFhYJfqPIK9Ta8.png` — layer `Inside` at [67,3341 248×344], 1023×1537px, 1.0 MB
  - `assets/images/oeATf8AQHLmpFH0hOuCWxjsHKSU.png` — layer `Inside` at [67,4080 248×344], 1023×1537px, 878 KB
  - `assets/images/MNE4c7TJVUnV5BLi9ycfNB6TRU.png` — layer `Inside` at [67,4818 248×344], 1022×1539px, 895 KB
  - `assets/images/7Q0pK07iaVYyZHlR5D1han8Rs.png` — layer `Inside` at [67,5557 248×344], 1023×1537px, 923 KB
  - `assets/images/XyTTUYvLl3B4sPMSDKH4xpts.png` — layer `Inside` at [67,6295 248×344], 1023×1537px, 919 KB
- Desktop-only assets: `assets/images/gKsY2P8sUeXBBBzdDqRJVpTculc.png` (Sky 1), `assets/images/qUuqco2TPJUjr5uWkN006wLOfI.png` (Sky 2), `assets/images/J2r4aVMfKUOZD2KYdUAFMfBRaw.png` (Structure), `assets/images/IAX16zUfGQTloBuJOM0fcz3v7k.png` (Section 1)
- Text (mobile → font):
  - "Naeem" — "Cormorant Infant" 55px/66px w400 ls normal rgb(218, 206, 157)
  - "weds" — "Cormorant Infant" 55px/33px w400 ls normal rgb(218, 206, 157)
  - "Yalina" — "Cormorant Infant" 55px/66px w400 ls normal rgb(218, 206, 157)
  - "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْم / Bismillahir Rahmanir Rahee" — Gotu 15px/22.5px w400 ls normal rgb(0, 0, 0) (layer `ॐ श्री गणेशाय नम`)
  - "With the heavenly blessings of" — "Cormorant Upright" 20px/20px w400 ls -0.6px rgb(0, 0, 0) (layer `With the heavenly blessings of Smt. Sita Devi & Sm. Om Puri`)
  - "Mrs. Fatima Begum & Mr. Zafar Ahmed" — "Cormorant Upright" 20px/20px w400 ls -0.6px rgb(0, 0, 0) (layer `With the heavenly blessings of Smt. Sita Devi & Sm. Om Puri`)
  - "——" — "Cormorant Upright" 20px/30px w400 ls -0.6px rgb(0, 0, 0) (layer `and`)
  - "Mrs. Shabana Khan & Mr. Rehan Malik" — "Cormorant Upright" 20px/30px w400 ls -0.6px rgb(0, 0, 0) (layer `Mrs. Lata & Mr. Kishore Kapoor`)
  - "INVITE" — "Cormorant Infant" 80px/96px w400 ls normal rgb(0, 0, 0)
  - "You to join us in the wedding celebrations of" — "Cormorant Upright" 20px/20px w400 ls -1px rgb(0, 0, 0) (layer `You to join us...`)
  - "Naeem" — "Cormorant Upright" 70px/133.07px w400 ls normal rgb(0, 0, 0) (layer `Aaditya`)
  - "&" — "Cormorant Upright" 70px/77px w400 ls normal rgb(0, 0, 0)
  - "Yalina" — Cormorant 70px/42.07px w400 ls normal rgb(0, 0, 0) (layer `Veera`)
  - "Daughter of" — "Cormorant Upright" 20px/20px w400 ls -1px rgb(0, 0, 0) (layer `Daughter of...`)
  - "Mrs. Nida Khan & Mr. Arshad Hussain" — "Cormorant Upright" 20px/20px w400 ls -1px rgb(0, 0, 0) (layer `Names`)
  - "On the following events" — "Cormorant Upright" 20px/20px w400 ls -1px rgb(0, 0, 0) (layer `You to join us in the wedding celebrations of`)
  - "Mehendi" — "Cormorant Infant" 55px/82.5px w400 ls normal rgb(0, 0, 0) (layer `Event name`)
  - "Monday, 4th Feb 2026" — Cormorant 14px/14px w400 ls normal rgb(0, 0, 0) (layer `Date and day`)
  - "W Resort, Goa" — Cormorant 14px/14px w400 ls normal rgb(0, 0, 0) (layer `Venue`)
  - "9pm Onwards" — Cormorant 14px/14px w400 ls normal rgb(0, 0, 0) (layer `Time`)
  - "See the route" — Cormorant 14px/14px w700 ls normal rgb(230, 211, 255) (layer `Map link`)
  - "Manjha" — "Cormorant Infant" 55px/82.5px w400 ls normal rgb(0, 0, 0) (layer `Event name`)
  - "Friday, March 9th 2026" — Cormorant 14px/14px w400 ls normal rgb(0, 0, 0) (layer `Date and day`)
  - "Taj Exotica Resort, Goa" — Cormorant 14px/14px w400 ls normal rgb(0, 0, 0) (layer `Venue`)
  - "6pm Onwards" — Cormorant 14px/14px w400 ls normal rgb(0, 0, 0) (layer `Time`)
  - "Sangeet" — "Cormorant Infant" 55px/82.5px w400 ls normal rgb(0, 0, 0) (layer `Event name`)
  - "JW Mariott, Mussoorie" — Cormorant 14px/14px w400 ls normal rgb(0, 0, 0) (layer `Venue`)
  - "Engagement" — "Cormorant Infant" 55px/82.5px w400 ls normal rgb(0, 0, 0) (layer `Event name`)
  - "Nikah" — "Cormorant Infant" 55px/82.5px w400 ls normal rgb(0, 0, 0) (layer `Event name`)
  - "Walima" — "Cormorant Infant" 55px/82.5px w400 ls normal rgb(0, 0, 0) (layer `Event name`)
  - "See the route" — Aboreto 50px/57.87px w400 ls normal rgb(0, 0, 0) (layer `join our journey`)
  - "Click to open the map" — Yaldevi 20px/24px w400 ls normal rgb(0, 0, 0)
- Desktop type sizes: "Cormorant Infant" 90px ("Naeem"); Gotu 15px ("بِسْمِ اللّٰهِ الرَّحْمٰنِ الر"); "Cormorant Upright" 30px ("With the heavenly blessings of"); "Cormorant Infant" 100px ("INVITE"); "Cormorant Upright" 150px ("Naeem"); "Cormorant Upright" 156px ("&"); Cormorant 150px ("Yalina"); "Cormorant Infant" 45px ("Mehendi"); Cormorant 14px ("Monday, 4th Feb 2026"); Aboreto 70px ("See the route"); Yaldevi 20px ("Click to open the map")
- Links: Section 1 → https://www.missingpieceinvites.com/
- Motion:
  - ⟲3 `Ellipse 2`: loop {"opacity": 1, "rotate": 360, "rotateX": 0, "rotateY": 0, "scale": 1.1, "skewX": 0, "skewY": 0, "x": 0, "y": 0} repeat=mirror transition={"delay": 0, "duration": 1, "ease": [0, 0, 1, 1], "type": "tween"}
  - ⟲12 `Couple's names`: parallax speed=50 adjustPosition=False offset=0
  - ⟲14 `CTA - Location`: scroll/transform effect trigger=onScrollTarget targets="[{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}},{ref:L,target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:770}}]"
- Sticky inside section: CTA - Location (sticky top 10px), · (sticky top 50px)

### S1. Section 2

- **Mobile** [0,8191 390×2847] · **Desktop** [0,7980 1440×3592]
- Child layers: `Breaker`, `Meet the bride and groom`, `CTA - RSVP`
- Assets (mobile):
  - `assets/images/cpPypiM3PFYQnzrnBmK66Dq7ro.png` — layer `Section 2` at [0,8191 390×2847], 2403×3931px, 2.2 MB
  - `assets/images/IhUDN6Bwcj491i9A6OaNfTh4hg.png` — layer `Ship` at [427,7357 415×485], 2711×3593px, 1.3 MB
  - `assets/images/fjBCUxg8Qw1hIeGsRaw4sjwus.png` — layer `The frame` at [-74,8967 539×807], 2064×3095px, 1.4 MB
  - `assets/images/cY7IQeXj6h7Fgv6BdqdJep0Wog.jpeg` — layer `Wedding shoot 5` at [-465,9109 264×430], 1080×1347px, 169 KB
  - `assets/images/xXnKBz7zAAIjiwGmmUlYMqoQkg.jpeg` — layer `Wedding shoot 6` at [-201,9109 264×430], 1080×1347px, 99 KB
  - `assets/images/fKFg2vQEmI70QHKfOSr54pE7KQ4.jpeg` — layer `Wedding shoot 1` at [63,9109 264×430], 1080×1349px, 220 KB
  - `assets/images/vXYo7Ef7EIsZJPtxuKuBSurXF4.jpeg` — layer `Wedding shoot 2` at [327,9109 264×430], 1080×1349px, 279 KB
  - `assets/images/qHgHJGkX2jaNNoyQgK7oKCf8Kw.jpeg` — layer `Wedding shoot 3` at [591,9109 264×430], 1064×1232px, 139 KB
- Desktop-only assets: `assets/images/tIzCBFSDpiJ9EVtGLkT7djLQPSA.jpeg` (Wedding shoot 4)
- Text (mobile → font):
  - "meet the" — Aboreto 21px/25.2px w400 ls normal rgb(255, 255, 255)
  - "bride and groom" — Aboreto 45px/54px w400 ls normal rgb(255, 255, 255)
  - "We are both so delighted that you will be joining us to celebrate what we hope will be one of the ha" — Yaldevi 20px/26px w400 ls normal rgb(255, 255, 255) (layer `We are both so delighted that you are able to join us in celebrating what we hope will be one of the happiest days of our lives. The affection shown to us by so many people since our roka has been incredibly moving, and has touched us both deeply. We would like to take this opportunity to thank everyone most sincerely for their kindness. We are looking forward to see you at the wedding.`)
  - "Please / rsvp" — Aboreto 70px/81.018px w400 ls normal rgb(255, 255, 255) (layer `join our journey`)
  - "Click to message on WhatsApp" — Yaldevi 20px/24px w400 ls normal rgb(255, 255, 255) (layer `Click to open the map`)
- Desktop type sizes: Aboreto 30px ("meet the"); Aboreto 70px ("bride and groom"); Yaldevi 20px ("We are both so delighted that ")
- Links: Section 2 → https://wa.me/91XXXXXXXXXX
- Motion:
  - ⟲5 `Ellipse 2`: loop {"opacity": 1, "rotate": 360, "rotateX": 0, "rotateY": 0, "scale": 1.1, "skewX": 0, "skewY": 0, "x": 0, "y": 0} repeat=mirror transition={"delay": 0, "duration": 1, "ease": [0, 0, 1, 1], "type": "tween"}
  - ⟲15 `Ship`: scroll/transform effect trigger=onInView targets=[{"target": {"opacity": 1, "rotate": 0, "rotateX": 0, "rotateY": 0, "scale": 0.6, "skewX": 0, "skewY": 0, "x": 440, "y": -300}}, {"target": {"opacity": 1, "rotate": 0, "rotateX": 0,
  - ⟲17 `CTA - RSVP`: scroll/transform effect trigger=onScrollTarget targets="[{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}},{ref:fe,target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:600}}]
- Sticky inside section: CTA - RSVP (sticky top 50px), Stack (sticky top 10px), · (sticky top 50px)

### S2. Section 3

- **Mobile** [0,11038 390×3363] · **Desktop** [0,11572 1440×2363]
- Child layers: `Breaker`, `Things to know section`, `CTA - Instagram`
- Assets (mobile):
  - `assets/images/CCUriLl6obCoLtFumGECw3RDySo.png` — layer `Section 3` at [0,11038 390×3363], 1443×11760px, 4.9 MB
  - `assets/images/TVSK54fqggGzN89RsJ8aYh1izU.png` — layer `Ship` at [317,10280 636×424], 1024×1536px, 302 KB
  - `assets/images/4t1aa7PACXoKhBZnZQ7i0Sc2aLo.png` — layer `ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1` at [136,11654 119×119], 1024×1536px, 12 KB
  - `assets/images/ziIA5B1Flh5GuKzvgM5tqUhZejc.png` — layer `ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1` at [136,11999 119×119], 1024×1536px, 10 KB
  - `assets/images/iOVJURPvq6iKJsMidYeq6YUYB8Q.png` — layer `ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1` at [136,12335 119×119], 1024×1536px, 9 KB
  - `assets/images/E9bu9f7YkQujVXJLXvbfR8M391c.png` — layer `ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1` at [136,12722 119×119], 1024×1536px, 22 KB
- Desktop-only assets: `assets/images/20GbrZ6LNaT0KlWFdWrLMFNdQ.png` (Section 3)
- Text (mobile → font):
  - "Things to know" — Aboreto 50px/60px w400 ls normal rgb(255, 255, 255)
  - "To help you feel at ease and enjoy every moment of the celebrations, we’ve gathered a few thoughtful" — Yaldevi 15px/18px w400 ls normal rgb(255, 255, 255) (layer `We are both so delighted that you are able to join us in celebrating what we hope will be one of the happiest days of our lives. The affection shown to us by so many people since our roka has been incredibly moving, and has touched us both deeply. We would like to take this opportunity to thank everyone most sincerely for their kindness. We are looking forward to see you at the wedding.`)
  - "Hashtag" — Aboreto 40px/48px w400 ls normal rgb(255, 255, 255)
  - "While posting photos on social media please use the hashtag - #abkan" — Yaldevi 15px/18px w400 ls normal rgb(255, 255, 255) (layer `#BadriKiDulhania`)
  - "Weather" — Aboreto 40px/48px w400 ls normal rgb(255, 255, 255) (layer `Hashtag`)
  - "It will be mostly sunny with temperature reaching up to 28 degrees at the venue" — Yaldevi 15px/18px w400 ls normal rgb(255, 255, 255) (layer `#BadriKiDulhania`)
  - "Staff" — Aboreto 40px/48px w400 ls normal rgb(255, 255, 255) (layer `Hashtag`)
  - "We recommend the nearby hotel called Bhola Bhawan near the venue for the staff members" — Yaldevi 15px/18px w400 ls normal rgb(255, 255, 255) (layer `#BadriKiDulhania`)
  - "Parking" — Aboreto 40px/48px w400 ls normal rgb(255, 255, 255) (layer `Hashtag`)
  - "Valet parking for all our guests will be available at the venue" — Yaldevi 15px/18px w400 ls normal rgb(255, 255, 255) (layer `#BadriKiDulhania`)
  - "Follow  /  / the  /  / action" — Aboreto 70px/81.018px w400 ls normal rgb(255, 255, 255) (layer `join our journey`)
  - "Click to open our Instagram page" — Yaldevi 20px/24px w400 ls normal rgb(255, 255, 255) (layer `Click to open the map`)
- Desktop type sizes: Aboreto 70px ("Things to know"); Yaldevi 20px ("To help you feel at ease and e"); Aboreto 32px ("Hashtag"); Yaldevi 12px ("While posting photos on social")
- Links: Section 3 → https://missingpieceinvites.com/
- Motion:
  - ⟲2 `Ellipse 2`: loop {"opacity": 1, "rotate": 360, "rotateX": 0, "rotateY": 0, "scale": 1.1, "skewX": 0, "skewY": 0, "x": 0, "y": 0} repeat=mirror transition={"delay": 0, "duration": 1, "ease": [0, 0, 1, 1], "type": "tween"}
  - ⟲18 `Ship`: scroll/transform effect trigger=onInView targets=[{"target": {"opacity": 1, "rotate": 0, "rotateX": 0, "rotateY": 0, "scale": 0.6, "skewX": 0, "skewY": 0, "x": 440, "y": -300}}, {"target": {"opacity": 1, "rotate": 0, "rotateX": 0,
  - ⟲20 `CTA - Instagram`: scroll/transform effect trigger=onScrollTarget targets="[{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}},{ref:_e,target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:700}}]
- Sticky inside section: CTA - Instagram (sticky top 50px), Stack (sticky top 10px), · (sticky top 10px)

### S3. Footer

- **Mobile** [0,14401 390×808] · **Desktop** [0,13935 1440×1181]
- Child layers: `Content`
- Assets (mobile):
  - `assets/images/7UG4mzP82kFUrdlWFyPbEdIqVy0.png` — layer `Footer` at [0,14401 390×808], 892×1538px, 295 KB
  - `assets/images/sGHqwQkhigAeUfsA2LlVMrxjE48.png` — layer `Ship` at [313,13637 645×430], 1024×1536px, 348 KB
- Desktop-only assets: `assets/images/z0aDoWhbHrkZy3vlCeavJxqXns.png` (Footer)
- Text (mobile → font):
  - "The countdown begins" — "Cormorant Upright" 53px/53.053px w400 ls normal rgb(255, 255, 255) (layer `Title`)
  - "00:00:00:00" — "Cormorant Upright" 34px/34px w500 ls normal rgb(255, 255, 255)
  - "Our families are excited that you are able to join us in celebrating what we hope will be one of the" — "Cormorant Upright" 14px/16.8px w400 ls normal rgb(255, 255, 255) (layer `Our families are excited that you are able to join us in celebrating what we hope will be one of the happiest days of our lives.`)
  - "© Missing Piece 2026  /  / Get your wedding invite from /  / missingpieceinvites.com" — "Cormorant Upright" 14px/16.8px w400 ls normal rgb(255, 255, 255) (layer `Copyright`)
- Desktop type sizes: "Cormorant Upright" 40px ("The countdown begins"); "Cormorant Upright" 34px ("00:00:00:00"); "Cormorant Upright" 14px ("Our families are excited that ")
- Motion:
  - ⟲21 `Ship`: scroll/transform effect trigger=onInView targets=[{"target": {"opacity": 1, "rotate": 0, "rotateX": 0, "rotateY": 0, "scale": 0.6, "skewX": 0, "skewY": 0, "x": 440, "y": -300}}, {"target": {"opacity": 1, "rotate": 0, "rotateX": 0,

## B3. Typography tokens (computed)


**mobile** (family · size · weight · line-height · letter-spacing · colour · transform → uses, example)

| family | size | wt | lh | ls | colour | tt | n | example |
|---|---|---|---|---|---|---|---|---|
| Cormorant | 14px | 400 | 14px | normal | rgb(0, 0, 0) |  | 18 | Monday, 4th Feb 2026 |
| Cormorant Infant | 55px | 400 | 82.5px | normal | rgb(0, 0, 0) |  | 6 | Mehendi |
| Cormorant | 14px | 700 | 14px | normal | rgb(230, 211, 255) |  | 6 | See the route |
| Yaldevi | 15px | 400 | 18px | normal | rgb(255, 255, 255) |  | 5 | To help you feel at ease and enjoy every |
| Cormorant Upright | 20px | 400 | 20px | -1px | rgb(0, 0, 0) |  | 4 | You to join us in the wedding celebratio |
| Aboreto | 40px | 400 | 48px | normal | rgb(255, 255, 255) |  | 4 | Hashtag |
| Cormorant Infant | 55px | 400 | 66px | normal | rgb(218, 206, 157) |  | 2 | Naeem |
| Cormorant Upright | 20px | 400 | 20px | -0.6px | rgb(0, 0, 0) |  | 2 | With the heavenly blessings of |
| Cormorant Upright | 20px | 400 | 30px | -0.6px | rgb(0, 0, 0) |  | 2 | —— |
| Aboreto | 70px | 400 | 81.018px | normal | rgb(255, 255, 255) |  | 2 | Please rsvp |
| Yaldevi | 20px | 400 | 24px | normal | rgb(255, 255, 255) |  | 2 | Click to message on WhatsApp |
| Cormorant Upright | 14px | 400 | 16.8px | normal | rgb(255, 255, 255) |  | 2 | Our families are excited that you are ab |
| Manrope | 22px | 600 | 26.4px | -0.44px | rgb(0, 0, 0) |  | 1 | Buy Now |
| Manrope | 18px | 600 | 21.6px | -0.36px | rgb(255, 255, 255) |  | 1 | INR 3999 |
| Cormorant Infant | 55px | 400 | 33px | normal | rgb(218, 206, 157) |  | 1 | weds |
| Gotu | 15px | 400 | 22.5px | normal | rgb(0, 0, 0) |  | 1 | بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْم Bi |
| Cormorant Infant | 80px | 400 | 96px | normal | rgb(0, 0, 0) |  | 1 | INVITE |
| Cormorant Upright | 70px | 400 | 133.07px | normal | rgb(0, 0, 0) |  | 1 | Naeem |
| Cormorant Upright | 70px | 400 | 77px | normal | rgb(0, 0, 0) |  | 1 | & |
| Cormorant | 70px | 400 | 42.07px | normal | rgb(0, 0, 0) |  | 1 | Yalina |
| Aboreto | 50px | 400 | 57.87px | normal | rgb(0, 0, 0) |  | 1 | See the route |
| Yaldevi | 20px | 400 | 24px | normal | rgb(0, 0, 0) |  | 1 | Click to open the map |
| Aboreto | 21px | 400 | 25.2px | normal | rgb(255, 255, 255) |  | 1 | meet the |
| Aboreto | 45px | 400 | 54px | normal | rgb(255, 255, 255) |  | 1 | bride and groom |
| Yaldevi | 20px | 400 | 26px | normal | rgb(255, 255, 255) |  | 1 | We are both so delighted that you will b |
| Aboreto | 50px | 400 | 60px | normal | rgb(255, 255, 255) |  | 1 | Things to know |
| Cormorant Upright | 53px | 400 | 53.053px | normal | rgb(255, 255, 255) |  | 1 | The countdown begins |
| Cormorant Upright | 34px | 500 | 34px | normal | rgb(255, 255, 255) |  | 1 | 00:00:00:00 |

**desktop** (family · size · weight · line-height · letter-spacing · colour · transform → uses, example)

| family | size | wt | lh | ls | colour | tt | n | example |
|---|---|---|---|---|---|---|---|---|
| Cormorant | 14px | 400 | 14px | normal | rgb(0, 0, 0) |  | 18 | Monday, 4th Feb 2026 |
| Cormorant Infant | 45px | 400 | 67.5px | normal | rgb(0, 0, 0) |  | 6 | Mehendi |
| Cormorant | 14px | 700 | 14px | normal | rgb(230, 211, 255) |  | 6 | See the route |
| Cormorant Upright | 30px | 400 | 30px | -1.5px | rgb(0, 0, 0) |  | 4 | You to join us in the wedding celebratio |
| Aboreto | 32px | 400 | 38.4px | normal | rgb(255, 255, 255) |  | 4 | Hashtag |
| Yaldevi | 12px | 400 | 14.4px | normal | rgb(255, 255, 255) |  | 4 | While posting photos on social media ple |
| Yaldevi | 20px | 400 | 24px | normal | rgb(255, 255, 255) |  | 3 | Click to message on WhatsApp |
| Cormorant Infant | 90px | 400 | 108px | normal | rgb(218, 206, 157) |  | 2 | Naeem |
| Cormorant Upright | 30px | 400 | 30px | -0.9px | rgb(0, 0, 0) |  | 2 | With the heavenly blessings of |
| Cormorant Upright | 30px | 400 | 45px | -0.9px | rgb(0, 0, 0) |  | 2 | —— |
| Aboreto | 70px | 400 | 84px | normal | rgb(255, 255, 255) |  | 2 | bride and groom |
| Aboreto | 70px | 400 | 81.018px | normal | rgb(255, 255, 255) |  | 2 | Please rsvp |
| Cormorant Upright | 14px | 400 | 16.8px | normal | rgb(255, 255, 255) |  | 2 | Our families are excited that you are ab |
| Manrope | 22px | 600 | 26.4px | -0.44px | rgb(0, 0, 0) |  | 1 | Buy Now |
| Manrope | 18px | 600 | 21.6px | -0.36px | rgb(255, 255, 255) |  | 1 | INR 3999 |
| Cormorant Infant | 90px | 400 | 54px | normal | rgb(218, 206, 157) |  | 1 | weds |
| Gotu | 15px | 400 | 22.5px | normal | rgb(0, 0, 0) |  | 1 | بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْم Bi |
| Cormorant Infant | 100px | 400 | 70px | normal | rgb(0, 0, 0) |  | 1 | INVITE |
| Cormorant Upright | 150px | 400 | 285.15px | normal | rgb(0, 0, 0) |  | 1 | Naeem |
| Cormorant Upright | 156px | 400 | 171.6px | normal | rgb(0, 0, 0) |  | 1 | & |
| Cormorant | 150px | 400 | 90.15px | normal | rgb(0, 0, 0) |  | 1 | Yalina |
| Aboreto | 70px | 400 | 81.018px | normal | rgb(0, 0, 0) |  | 1 | See the route |
| Yaldevi | 20px | 400 | 24px | normal | rgb(0, 0, 0) |  | 1 | Click to open the map |
| Aboreto | 30px | 400 | 36px | normal | rgb(255, 255, 255) |  | 1 | meet the |
| Yaldevi | 20px | 400 | 26px | normal | rgb(255, 255, 255) |  | 1 | We are both so delighted that you will b |
| Cormorant Upright | 40px | 400 | 40.04px | normal | rgb(255, 255, 255) |  | 1 | The countdown begins |
| Cormorant Upright | 34px | 500 | 34px | normal | rgb(255, 255, 255) |  | 1 | 00:00:00:00 |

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

- Text colours (by chars): `rgb(255, 255, 255)` (1267), `rgb(0, 0, 0)` (702), `rgb(230, 211, 255)` (78), `rgb(218, 206, 157)` (15)
- Solid backgrounds (by layer count): `rgb(255, 255, 255)` (6), `rgb(35, 113, 138)` (1), `rgb(255, 0, 94)` (1), `rgba(255, 255, 255, 0.73)` (1), `rgb(0, 0, 0)` (1), `rgba(0, 0, 0, 0.2)` (1)
- Dominant screenshot colours: `#bf8636` 15%, `#5f492e` 14%, `#b7ac95` 12%, `#ac7025` 12%, `#885027` 10%, `#20181c` 10%, `#928467` 9%, `#dad5c8` 7%, `#926834` 6%, `#b29b76` 6%

## B5. Motion spec

### On-load (SSR appear) animations

Framer runs these once on page load (initial → animate). `—` = no animation at that breakpoint.

| layer | appear-id | Phone | Tablet | Desktop/default |
|---|---|---|---|---|
| Sky 2 | 1b0kpk6 | from {"opacity": 0.001} → {} spring(duration 8.5s, bounce 0, delay 0) | from {"opacity": 0.001} → {} spring(duration 8.5s, bounce 0, delay 0) | from {"opacity": 0.001} → {} spring(duration 8.5s, bounce 0, delay 0) |
| · | 18gievs | from {"rotate": 12, "y": 600} → {} spring(duration 5.2s, bounce 0, delay 0) | from {"rotate": 12, "y": 600} → {} spring(duration 5.2s, bounce 0, delay 0) | from {"rotate": 12, "y": 600} → {} spring(duration 5.2s, bounce 0, delay 0) |
| · | 11zh7yv | from {"rotate": 15, "y": 600} → {} spring(duration 5.2s, bounce 0, delay 0) | from {"rotate": 15, "y": 600} → {} spring(duration 5.2s, bounce 0, delay 0) | from {"rotate": 15, "y": 600} → {} spring(duration 5.2s, bounce 0, delay 0) |
| · | 1peofkq | from {"rotate": -10, "y": 600} → {} spring(duration 5.2s, bounce 0, delay 0) | from {"rotate": -10, "y": 600} → {} spring(duration 5.2s, bounce 0, delay 0) | from {"rotate": -10, "y": 600} → {} spring(duration 5.2s, bounce 0, delay 0) |
| Structure | ylj85k | from {"scale": 1.8, "y": 600} → {} spring(duration 5s, bounce 0, delay 0) | from {"scale": 1.5, "y": 1000} → {} spring(duration 5s, bounce 0, delay 0) | from {"scale": 1.5, "y": 1000} → {} spring(duration 5s, bounce 0, delay 0) |
| DO NOT EDIT | CHANGES IRREVERSIBLE | 11seggh | from {"y": -710} → {} spring(duration 6s, bounce 0, delay 0) | from {"y": -710} → {} spring(duration 6s, bounce 0, delay 0) | from {"y": -710} → {} spring(duration 6s, bounce 0, delay 0) |

### Infinite loop effects (7)

| ref | layer | loop target | repeat | transition | |
|---|---|---|---|---|---|
| ⟲2 | Ellipse 2 | {"rotate": 360, "scale": 1.1} | mirror | tween(1s, ease [0, 0, 1, 1], delay 0) | delay 0 |
| ⟲3 | Ellipse 2 | {"rotate": 360, "scale": 1.1} | mirror | tween(1s, ease [0, 0, 1, 1], delay 0) | delay 0 |
| ⟲5 | Ellipse 2 | {"rotate": 360, "scale": 1.1} | mirror | tween(1s, ease [0, 0, 1, 1], delay 0) | delay 0 |
| ⟲7 | Add your music file | {"scale": 1.1} | mirror | spring(duration 1s, bounce 0.15, delay 0) | delay 0 |
| ⟲15 | Ship | {"rotate": 1} | mirror | tween(1s, ease [0.44, 0, 0.56, 1], delay 0) | delay 0 |
| ⟲18 | Ship | {"rotate": 1} | mirror | tween(1s, ease [0.44, 0, 0.56, 1], delay 0) | delay 0 |
| ⟲21 | Ship | {"rotate": 1} | mirror | tween(1s, ease [0.44, 0, 0.56, 1], delay 0) | delay 0 |

### Scroll-linked transform effects (6)

| ref | layer | trigger | targets (start → end) | extra |
|---|---|---|---|---|
| ⟲14 | CTA - Location | onScrollTarget | [{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}},{ref:L,target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:770}}] | {"__framer__transformViewportThreshold": 0} |
| ⟲15 | Ship | onInView | {"scale": 0.6, "x": 440, "y": -300} → {} | {} |
| ⟲17 | CTA - RSVP | onScrollTarget | [{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}},{ref:fe,target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:600}}] | {"__framer__transformViewportThreshold": 0} |
| ⟲18 | Ship | onInView | {"scale": 0.6, "x": 440, "y": -300} → {} | {} |
| ⟲20 | CTA - Instagram | onScrollTarget | [{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}},{ref:_e,target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:700}}] | {"__framer__transformViewportThreshold": 0} |
| ⟲21 | Ship | onInView | {"scale": 0.6, "x": 440, "y": -300} → {} | {} |

### Appear-on-scroll-into-view effects (3)

| ref | layer | enter (from) | animate (to) | transition | flags |
|---|---|---|---|---|---|
| ⟲0 | Variant 1 | {"opacity": 0} | {} | spring(duration 1s, bounce 0.2, delay 0) | once=False thr=0 exit={"opacity": 0} |
| ⟲9 | Buy button stack | {"opacity": 0} | {} | spring(duration 3s, bounce 0.2, delay 0) | once=False thr=0 exit={"opacity": 0} |
| ⟲11 | framer-11fp1ma | {"opacity": 0} | {} | spring(duration 1s, bounce 0.2, delay 0) | once=False thr=0 exit={"opacity": 0} |

### Parallax (1)

| ref | layer | speed | adjust | offset |
|---|---|---|---|---|
| ⟲12 | Couple's names | speed 50 | adjust False | offset 0 |

### Hover / tap (4)

| ref | layer | kind | value |
|---|---|---|---|
| ⟲24 | ? | whileTap | {"scale": 0.9} |
| ⟲25 | ? | whileTap | {"scale": 0.9} |
| ⟲31 | ? | whileTap | {"scale": 0.9} |
| ⟲32 | ? | whileTap | {"scale": 0.9} |

### Code components (props as compiled)

- ⟲1 (Pqtr4a0vPEu7J67HOEeB4XWzKMPUH-_ga6Kg7PUqN4o.Beb9CTO5.mjs): `{"alignment": "center", "arrowOptions": {"arrowFill": "rgba(0, 0, 0, 0.2)", "arrowGap": 10, "arrowPadding": 20, "arrowPaddingBottom": 0, "arrowPaddingLeft": 0, "arrowPaddingRight": 0, "arrowPaddingTop": 0, "arrowPosition": "auto", "arrowRadius": 40, "arrowShouldFadeIn": false, "arrowShouldSpace": true, "arrowSize": 40, "showMouseControls": false}, "autoPlayControl": true, "borderRadius": 39, "direction": "left", "dragControl": false, "effectsOptions": {"effectsHover": true, "effectsOpacity": 1, "effectsPerspective": 1200, "effectsRotate": 0, "effectsScale": 1, "playOffscreen": false}, "fadeOptions": {"fadeAlpha": 0, "fadeContent": false, "fadeInset": 0, "fadeWidth": 25, "overflow": false}, "gap": 0, "height": "100%", "id": "r1U_z2m_h", "intervalControl": 2, "itemAmount": 1, "layoutId": "r1U_z2m_h", "padding": 0, "paddingBottom": 0, "paddingLeft": 0, "paddingPerSide": false, "paddingRight`
- ⟲8 (Pqtr4a0vPEu7J67HOEeB4XWzKMPUH-_ga6Kg7PUqN4o.Beb9CTO5.mjs): `{"background": "rgb(255, 0, 94)", "borderRadius": 8, "bottomLeftRadius": 8, "bottomRightRadius": 8, "font": {}, "gap": 15, "height": "100%", "id": "zPsMaZsG2", "isMixedBorderRadius": false, "layoutId": "zPsMaZsG2", "loop": true, "name": "Add your music file", "onPlayGlobalPauseOption": "continue", "padding": 14, "paddingBottom": 14, "paddingLeft": 14, "paddingPerSide": false, "paddingRight": 14, "paddingTop": 14, "pauseOnExit": true, "playing": true, "progress": 11, "progressColor": "rgb(255, 255, 255)", "showPlayPause": true, "showTime": false, "showTrack": false, "srcFile": "https://framerusercontent.com/assets/kY6M0obZkyuh7pFgV0uVgg9FfU.mp3", "srcType": "Upload", "srcUrl": "https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3", "style": {"height": "100%", "width": "100%"}, "topLeftRadius": 8, "topRightRadius": 8, "trackColor": "rgb(255, 255, 255)", "volume": 100, "wi`
- ⟲22 (Pqtr4a0vPEu7J67HOEeB4XWzKMPUH-_ga6Kg7PUqN4o.Beb9CTO5.mjs): `{"color": "rgb(255, 255, 255)", "date": "2026-03-10T00:00:00.000Z", "displayProps": {"dayLabel": "D", "digitCount": false, "hourLabel": "H", "labelSpace": true, "labelType": false, "minuteLabel": "M", "numberSpace": false, "secondLabel": "S", "showHours": true, "showMinutes": true, "showSeconds": false, "tabularFont": true}, "font": {"fontFamily": "\"Cormorant Upright\", \"Cormorant Upright Placeholder\", serif", "fontSize": "34px", "fontStyle": "normal", "fontWeight": 500, "letterSpacing": "0em", "lineHeight": "1em"}, "height": "100%", "id": "s4E7Gftbp", "labelColor": "rgb(255, 255, 255)", "layoutId": "s4E7Gftbp", "pickTime": 0, "width": "100%"}`
- ⟲26 (SlideShow.4lMJrd0i.mjs): `{"background": "#EBEBEB", "trackColor": "#FFFFFF", "font": {"fontSize": 12}, "progressColor": "#333333", "srcUrl": "https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3", "srcType": "URL", "pauseOnExit": true, "borderRadius": 8, "padding": 15, "progress": 0, "volume": 25, "loop": false, "playing": true, "autoPlay": true, "showTime": true, "showTrack": true, "showPlayPause": true, "onPlayGlobalPauseOption": "continue", "trackHeight": 4, "gap": 15, "height": 50, "width": 240}`
- ⟲30 (SlideShow.4lMJrd0i.mjs): `{"startFrom": "i", "direction": "c", "effectsOptions": "p", "autoPlayControl": "m", "dragControl": "h", "alignment": "v", "gap": "S", "padding": "w", "paddingPerSide": "te", "paddingTop": "D", "paddingRight": "O", "paddingBottom": "ne", "paddingLeft": "k", "itemAmount": "A", "fadeOptions": "j", "intervalControl": "N", "transitionControl": "re", "arrowOptions": "ie", "borderRadius": "ae", "progressOptions": "oe", "style": "se", "slots": "<0 slides: >"}`

### Scroll-sampled transform changes (evidence; includes time-based loops)

- mobile: Add your music file; Couple's names; CTA - Location; Ellipse 2; Ship; CTA - RSVP; Ellipse 2; Ship; CTA - Instagram; Ellipse 2; Ship
- tablet: Add your music file; Couple's names; CTA - Location; Ellipse 2; Ship; CTA - RSVP; Ellipse 2; Ship; CTA - Instagram; Ellipse 2; Ship
- desktop: Add your music file; Couple's names; CTA - Location; Ellipse 2; Ship; CTA - RSVP; Ellipse 2; Ship; CTA - Instagram; Ellipse 2; Ship

### JS modules (../../framer-source)

| file | KB | role | features | layer names (first) |
|---|---|---|---|---|
| `rolldown-runtime.Bi-D_2cA.mjs` | 0 | runtime/bootstrap |  |  |
| `toplevel-deps.D9ZY1xlT.mjs` | 75 | runtime/bootstrap | hover, tap | Variant 1, Variant 4, Home-Desktop-Scroll, White and black, Home-Phone-Sroll, Phone View |
| `react.BaQrxSvd.mjs` | 141 | runtime library (react) | audio, hover |  |
| `KHQgVYK_f.BtzvXOU1.mjs` | 4 | Framer smart component | appear | Variant 1, Missing Piece Logo |
| `motion.DWIk71gU.mjs` | 151 | runtime library (motion) | hover, tap |  |
| `Pqtr4a0vPEu7J67HOEeB4XWzKMPUH-_ga6Kg7PUqN4o.Beb9CTO5.mjs` | 195 | page component (route) – contains the page layer tree + motion props | audio, countdown, slideshow, appear, scroll-transform, loop, parallax | Desktop + tablet, Phone, With the heavenly blessings of Smt. Sita Devi & Sm. Om Puri, and, Mrs. Lata & Mr. Kishore Kapoo |
| `framer.CkRZfaDr.mjs` | 421 | runtime library (framer) | hover, tap |  |
| `index.es.Dpw95zhL.mjs` | 4 | runtime/bootstrap |  |  |
| `SlideShow.4lMJrd0i.mjs` | 35 | Framer SlideShow code component (carousel: autoplay, interval, drag, arrows, dots) | audio, countdown, slideshow, hover, tap |  |
| `LpQMHSxlP.BV_TjaQH.mjs` | 6 | Framer smart component |  | Variant 1, Buy button - 1999, ₹ 5999 |
| `OIjZRBmWDcIE2B6qgG1j.BbHRswbJ.mjs` | 3 | shared helper/code component | hover |  |
| `Fx74wAGLE.BWxE_tS7.mjs` | 5 | Framer smart component |  | Desktop, Phone, CTA - 1, join our journey, Click to open the map |
| `O_RrSeicO.Cz2LaqKI.mjs` | 0 | shared helper/code component |  |  |
| `rwZOO6yQ4.Do3AXNbj.mjs` | 0 | shared helper/code component |  |  |
| `siteMetadata.CQB96fIh.mjs` | 0 | page metadata (breakpoints, section anchors, SEO) |  |  |
| `ZQKsydfhZ.BYo7jpNC.mjs` | 1 | page metadata (breakpoints, section anchors, SEO) |  |  |
| `script_main.dJOktoGP.mjs` | 16 | runtime/bootstrap |  |  |
