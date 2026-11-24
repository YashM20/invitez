# Meenaya 2 — rebuild spec

Second South-Indian (Tamil/Hindu) skin on the city/meenaya skeleton, with an antique-painting art direction: sunset→day sky with falling rose petals over a stone temple gopuram and a flowering peacock garden, ochre watercolour paper with gilded oval frames around painted ceremony scenes, sailing-ship breakers, grey-marble "meet the couple" band with a silver frame, rust-leather info band, night-temple footer — followed (in the demo) by the shop's own site footer. Demo couple Vignesh & Nithya. Price INR 3999, checkout `https://rzp.io/rzp/meenaya2` (product card; the demo Buy pill wrongly points to `https://rzp.io/rzp/meenaaya`). Source of truth for all numbers below: Part B (generated) + `layer-tree.json` / `animations.json` in this folder; per-breakpoint overrides read from the compiled page module `../../framer-source/DoxxSk_KXwXLIn0smBTp07XIWHaZnJOlSteTAmGMO1c.BOL1CXZ7.mjs` (Phone variant id `FjHTM2Ghv`, Tablet `xTdmaSCPb`, Desktop `vFJPPNUJz`).

## A1. Recommended stack

- **Next.js / React + Motion (framer-motion) + a small canvas particle system.** On-load springs (sky crossfade, names, temple), `useScroll`/`useTransform` for the names parallax, the ship "sail-in" and the CTA drift, mirror loops (ship rocking, CTA ring pulse, music button). The petals are a Framer code component that draws onto a `<canvas>` — re-implement with a ~60-line rAF loop (or tsParticles) using the petal PNG as the sprite.
- **No Lenis**: this demo ships no `SmoothScroll_Prod` module (meenaya has one). Use native scroll; if smooth scroll is wanted for parity with meenaya, Lenis `duration ≈ 1`.
- Breakpoints (Framer, from `vuXA8JY3c.*.mjs`): Phone `≤809.98px`, Tablet `810–1399.98px`, **Desktop `≥1400px`** (different from meenaya's 1200). The embedded site footer has its own set (Desktop `≥1094`, Tablet `810–1093.98`). Page heights: mobile 16,858 / tablet 16,128 / desktop 16,064 (incl. site footer 1,321 / 542).
- Parallax semantics (verified in `scroll_samples`): Framer `speed s` ⇒ `translateY = scrollY × (1 − s/100)`; names speed 50 → 0.5 × scrollY.
- Raster weight: ~43.6 MB of images in `assets/images` (71 files incl. product-card/site-footer assets) and a 7.4 MB MP3. Biggest: `assets/images/20GbrZ6LNaT0KlWFdWrLMFNdQ.png` (desktop leather, 4630×4742, 5.3 MB), `assets/images/CCUriLl6obCoLtFumGECw3RDySo.png` (phone leather, 1443×11760, 4.9 MB), `assets/images/L7MeyqCUAWFYcTe6WSx0Yb7X3o.png` (desktop temple+garden, 2.7 MB). Textures (ochre, marble, leather) should become small repeating tiles / AVIF.

## A2. Page shell & z-order

```
<body bg #fff>
  (native scroll)
  [sticky z10] Buy pill        — DEMO ONLY (mobile sticky top 620 → (72,636) 246×48; desktop sticky top 0 → (1154,35)); links rzp.io/rzp/meenaaya
  [sticky z10] Music toggle    — Framer Audio, bg rgb(255,0,94); mobile 39×39 radius 20 at (322,639); desktop ~28×29 radius 8 at (1340,40)
  [sticky z10] Watermark × 8 (mobile) / × 7 (desktop) — DEMO ONLY (logo assets/images/3vpFOuN5tHb2JuYqzoPGPaRcA.png, opacity .37) + "Trans" overlay assets/images/CrkrJDdeoM65OHFWoOmjt0Jln9Y.png
  Main Container
    Section 1  Sky 1 z0 · Sky 2 z1 · Couple's names z5 · Structure z7 (+ petal canvas z10) · ochre band: Invite z5, Events, CTA - Location (sticky)   (m [0,10] h 8334 / d h 8134)
    Section 2  z3/z2  Ship breaker · Meet the B&G · SlideShow · RSVP CTA     (m 2847 / d 3592)
    Section 3  z3     Ship breaker · Things to know · Instagram CTA         (m 3363 / d 2363)
    Footer     z4/z3  Ship breaker · Countdown · closing · night temple     (m 983 / d 1424)
  Section 7  shop site footer (white)                                        — DEMO/SHOP ONLY (m 1321 / d 542)
```
Same stacking idea as meenaya: later sections have a higher z and an opaque full-bleed background PNG, so they slide over the previous section's sticky CTA; each `Breaker` is a 10–200 px stack at the top of the section holding an absolutely-positioned `Ship` (z2–5, `pointer-events: none`) that overlaps the seam.

## A3. Sections

### Section 1 — Hero, invite, events, map CTA
- **Layers back→front:** `Sky 1` z0 (sunset pink/orange) — phone `assets/images/BGhiW7ukYAmosRooefPOMhxFF8.png` [0,10 390×951], desktop `assets/images/gKsY2P8sUeXBBBzdDqRJVpTculc.png` [0,9 1440×963] → `Sky 2` z1 (teal-blue day sky, gold stars) — phone `assets/images/TnJ60ySg1EuEaU2hwWvaj9Yyg.png`, desktop `assets/images/qUuqco2TPJUjr5uWkN006wLOfI.png` → `Couple's names` z5 (absolute, centred with translateX(−50%)) → `Structure` z7 — phone `assets/images/Cj6tsVizbwmhy1NveNUqz6GP7yg.png` [0,90 390×1508] (stone gopuram + flower garden with peacock, torn-paper bottom edge, `object-fit: contain`, top-aligned), desktop `assets/images/L7MeyqCUAWFYcTe6WSx0Yb7X3o.png` [0,59 1440×3248] → petal canvas z10 inside `Structure` ([0,-100 390×1467] phone / [0,-131 1440×3278] desktop) → ochre band (stack with background phone `assets/images/LljbLnxztfDEk4wvH2TWjuuBovA.png` [0,1598 390×6746], desktop `assets/images/IAX16zUfGQTloBuJOM0fcz3v7k.png` [0,3307 1440×4836]) containing `Invite` z5, `Events` z2, `CTA - Location` z3 sticky.
- **Hero names** (`Couple's names`): "Vignesh" / "weds" / "Nithya" — Cormorant Infant 55 px (desktop 80, one row with 50 px gaps, padding-top 62), colour `#dace9d`; phone lines at y 94 / 160 / 193.
- **Petals** (code component, plugin id `84d4c1`, layer `DO NOT EDIT | CHANGES IRREVERSIBLE`): `petalImage` `assets/images/0TbeToJpZ0axXLhIwO9c4AInc8.png` (925×1005 rose petal), `particleCount 60` (Phone override 30), `particleSize 4`, `speed 0.5`, `rotationSpeed 5`, `density 3`, `fadeDuration 1`, `backgroundColor transparent`; canvas covers the hero + temple area.
- **Invite block** (all black `#000`): `Mantra` component "ॐ श्री गणेशाय नम" Gotu 15 → Ganesha black line-art `assets/images/GMRjVJbfA2L4bvUzZ54Rr8.png` 134×134 (166 desktop) → blessings lines Cormorant Upright 20 (30) → "INVITE" Cormorant Infant 80 (100) → "You to join us in the wedding celebrations of" → "Vignesh" Cormorant Upright 70 (150) / "&" 70 (156) / "Nithiya" Cormorant 70 (150) (component props `TGnFtroN5` / `jKoV97PFE`) → `Family names 2` ("Daughter of" / "Smt. Parvathi & Shri K. Ramaswamy") → "On the following events". Desktop `Invite` padding 110 px top.
- **Event cards** (`Event Card - Phone` / `Event Card - Desktop ` / `Tablet`; props `b0Odmcs_Z` event, `I7wqgbAd_` date, `Oz7wr6hEc` venue, `Ee2cAuq7F` time, `XnbcXXegp` image): `Inside` painting z1 (radius 1000 → oval crop; phone 264×366, desktop 202×278) under the gilded rococo frame `assets/images/0m9uq0TOFWNKGwuXQZCrTAR0rLI.png` z7 (phone 516×529, desktop 398×408). Paintings: Mehendi `assets/images/bfDTgrEng1oPgUgZUx8if4qoLdw.png`, Haldi `assets/images/vWDy2RIYSKwLaEICbDqbDupXM.png`, Sangeet `assets/images/77TAeluOuGDCLUZvNJyhwxSc3xY.png`, Engagement `assets/images/hGN7LyDhVeSe9wXeok6kxfmes.png`, Muhurtham `assets/images/xMfGOUsXU1uUcdS1zAReIN0g1Xw.png`, Reception `assets/images/Iiz70rydKiCzPJ8VuN2aeXffIm0.png` (~1000×1550 each). Below the frame: name Cormorant Infant 55 (45 desktop) black; date/venue/time Cormorant 14 black (gap 4); "See the route" Cormorant 14 bold `#e6d3ff`. Phone: 1 column, card box 577×724 (bottom padding 40), pitch 738; Desktop: flex-wrap 2 columns 480×519, gap 80 px row / 10 px column (x 235 / 725); Tablet card 322×348.
- **Map CTA** (`CTA - Location`, sticky top 10 / inner sticky top 50): "See the route" Aboreto 50 (70) black, "Click to open the map" Yaldevi 20 black; ring black (`Ellipse 2` 115 px 2 px border, `Ellipse 1` 66 px 9 px border); link `https://www.missingpieceinvites.com/` (placeholder). Scroll-transform `onScrollTarget` y 0→770 (Phone 700).
- **On-load:** `Sky 2` `opacity .001→1` spring 8.5 s bounce 0 (sunset → day crossfade); name lines `{y:600, rotate:12 | 15 | −10}` → 0, spring 5.2 s bounce 0; `Structure` from `{scale:1.8, y:600}` (phone) / `{scale:1.5, y:1000}` (tablet+desktop) → identity, spring 5 s bounce 0; petal canvas from `y −710`, spring 6 s.
- **Scroll:** `Couple's names` parallax speed 50.

### Section 2 — Meet the bride & groom + RSVP
- Background `assets/images/cpPypiM3PFYQnzrnBmK66Dq7ro.png` (grey marble, 2403×3931; all breakpoints).
- Breaker ship (white sails, gilded hull) `assets/images/IhUDN6Bwcj491i9A6OaNfTh4hg.png` — phone [427,7510 415×485], desktop [904,7277 511×678].
- Text white: "meet the" Aboreto 21 (30), "bride and groom" Aboreto 45 (70), message Yaldevi 20/26 (column 270 phone / 840 desktop).
- **SlideShow** (id `r1U_z2m_h`): 6 slots → `assets/images/uhEm2iUtc7w7IbrLvzrqpE1oJdw.webp`, `assets/images/ngSCT843FVEhQOyMdlZ2fm6SY.jpg`, `assets/images/6OxLN7CngtG9QS7YCakB7Tou58.jpg`, `assets/images/Vg7QJeO7xgtk669LSMc51lsGw.webp`, then ngSCT…, Vg7Q… again (4 unique, 1080×1385); interval 2 s, left, drag off, 1 item, radius 39, white dots (6 px, gap 7, inactive .5). Slides 264×430 (phone) / 350×530 (desktop) under the silver baroque frame `assets/images/fjBCUxg8Qw1hIeGsRaw4sjwus.png` (phone [-74,9120 539×807], desktop [375,9039 691×1035]).
- RSVP CTA (sticky top 50 / inner 10): "Please / rsvp" Aboreto 70 white, "Click to message on WhatsApp"; ring white (119 px); link `https://wa.me/91XXXXXXXXXX`. Scroll-transform y 0→600 (Phone 850).

### Section 3 — Things to know + Instagram
- Background: phone `assets/images/CCUriLl6obCoLtFumGECw3RDySo.png`, desktop/tablet `assets/images/20GbrZ6LNaT0KlWFdWrLMFNdQ.png` (rust-brown leather).
- Breaker ship (grey pencil-sketch ship) `assets/images/TVSK54fqggGzN89RsJ8aYh1izU.png` — phone [317,10433 636×424], desktop [623,10675 1074×715].
- "Things to know" Aboreto 50 (70) + intro Yaldevi 15 (20), white. Info items (icon 119 phone / 120 desktop; title Aboreto 40 (32); text Yaldevi 15 (12)): Hashtag `assets/images/4t1aa7PACXoKhBZnZQ7i0Sc2aLo.png`, Weather `assets/images/ziIA5B1Flh5GuKzvgM5tqUhZejc.png`, Staff `assets/images/iOVJURPvq6iKJsMidYeq6YUYB8Q.png`, Parking `assets/images/E9bu9f7YkQujVXJLXvbfR8M391c.png` (white line icons on 1024×1536 transparent canvases). Phone list, desktop row of 4.
- Instagram CTA: "Follow / the / action" Aboreto 70 white + "Click to open our Instagram page"; link `https://missingpieceinvites.com/`. Scroll-transform y 0→1320 (Phone 1240).

### Footer
- Background: phone `assets/images/PktSUrRs63EptMM8t7I96Vv76g.png` (892×2109), desktop `assets/images/Ve87wicNctmTzlvO2H70i2LcS2I.png` (starry navy sky, Milky Way, lit stone gopuram).
- Breaker ship `assets/images/sGHqwQkhigAeUfsA2LlVMrxjE48.png` — phone [313,13790 645×430] z5, desktop [656,13106 1008×671].
- Content (padding 149 px top phone; text stack has `mix-blend-mode: multiply` in the layer tree): "The countdown begins" Cormorant Upright 53 (40) white; **Countdown** `2026-03-10T00:00:00.000Z`, D/H/M, seconds off, Cormorant Upright 34 w500 white → `00:00:00:00`; closing line + "© Missing Piece 2026 / Get your wedding invite from / missingpieceinvites.com" Cormorant Upright 14.

### Section 7 — shop site footer (drop)
White Manrope footer: "Website Templates for Wedding Invites", "Need any help ? We've got your back." + hello@missingpieceinvites.com, Instagram/YouTube icons, Pages (About Us, Contact us, Blog, Privacy Policy, Refund Policy, Terms), ad card "Invite Your Guests in 10 Minutes! / Choose. Customise. Share. / Choose a template" with 3-D couple (`assets/images/hQ7kq7nwm4rhjd0QsyrxKmHaUk.png` phone, `assets/images/uvtfU55yBafBFhT3feL3T68KJs.png` desktop), logo `assets/images/QenpdsxekcGblQYXRuoiDLSOABs.png`, "© Missing Piece 2026" / "© Not for Re-Sale".

### Motion summary for the ships
Each `Ship`: transform trigger `onInView` (Framer "layer in view", scroll-driven) from `{scale:.6, x:440, y:−300}` → `{scale:1, x:0, y:0}` (the ship sails in from the upper right and grows; no explicit transition in the module), plus loop `rotate 0→1°` tween 1 s ease `[0.44,0,0.56,1]` mirror, `loopPauseOffscreen: true`.

## A4. Shared components to build once

| Component | Props | Notes |
|---|---|---|
| `SkyCrossfade` | from (sunset), to (day), durationS=8.5 | two stacked images, top one fades in on load |
| `PetalCanvas` | sprite, count (60 / 30 phone), size 4, speed .5, rotationSpeed 5, density 3, fade 1 | canvas overlay; respect `prefers-reduced-motion` |
| `CoupleNames` | first, joiner, second | Cormorant Infant; rise-with-tilt; parallax 50 |
| `InviteBlock` | mantra, deityImage, blessingLines[], names, relationLine, brideParents, eventsIntro | black text on ochre |
| `EventCard` | name, date, venue, time, mapUrl, image | oval-cropped painting under gilt frame PNG |
| `ShipBreaker` | image, rect per breakpoint | sail-in transform + 1° rocking loop |
| `RingCTA` | title, subtitle, href, ringColor (black / white) | sticky + scroll-linked y drift; ring pulse |
| `SlideShow` | slides[], intervalS=2 | radius 39, inside silver frame |
| `InfoItem` | icon, title, text | white |
| `Countdown` | targetISO | as meenaya, white |
| `MusicToggle` | src, loop | Framer Audio `playing: true, loop: true, pauseOnExit: true, volume 100, progress 10.7` (as compiled); pink pulse button |

## A5. Demo-only — drop it
- Buy pill (→ `rzp.io/rzp/meenaaya`, the wrong product) and its appear fade; 8/7 Watermark layers + "Trans" overlay.
- The whole `Section 7` shop site footer.
- Placeholder links: map → `www.missingpieceinvites.com`, WhatsApp `91XXXXXXXXXX`, Instagram → `missingpieceinvites.com`.
- Leftovers: "#abkan", "Bhola Bhawan", layer names `Aaditya`, `Veera`, `#BadriKiDulhania`, `Smt. Sita Devi & Sm. Om Puri`, `Mrs. Lata & Mr. Kishore Kapoor`, "roka" in the story layer name (visible: "Mangni"), "ChatGPT Image Aug 20, 2025…" icon names; name mismatch "Nithya" (hero) vs "Nithiya" (invite); Mehendi date "Monday, 4th Feb 2026" vs others "Friday, March 9th 2026"; "© Missing Piece 2026 / Get your wedding invite from missingpieceinvites.com".


---

# Part B — generated reference data

Everything below is generated from `rebuild/layer-tree.json`, `rebuild/animations.json`, `raw/section-digest.json` and `assets-manifest.json` (Playwright-computed values at 390×844 mobile and 1440×900 desktop). Rects are `[x,y w×h]` in CSS px, page coordinates.

Page heights: mobile 16858px, tablet 16128px, desktop 16064px


## B1. Persistent overlays (sticky / fixed layers)

| Viewport | Layer | rect | style | contains |
|---|---|---|---|---|
| mobile | Music | [195,620 1×1] | position=sticky, top=620px, z=10 | Music, Add your music file |
| mobile | Section 7 | [0,15537 390×1321] |  | Section 7, Main Footer, Footer - left side stack, Get in touch stack, Need Help? WhatsApp Us, hello@missingpiecedesign.c |
| mobile | Watermark | [0,10 390×1] | position=sticky, top=10px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| mobile | Watermark | [0,10 390×1] | position=sticky, top=10px, z=10 | Watermark, Variant 1, Missing Piece Logo, Trans |
| mobile | Watermark | [0,10 390×1] | position=sticky, top=10px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| mobile | Watermark | [0,10 390×1] | position=sticky, top=10px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| mobile | Watermark | [0,10 390×1] | position=sticky, top=10px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| mobile | Watermark | [0,10 390×1] | position=sticky, top=10px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| mobile | Watermark | [0,10 390×1] | position=sticky, top=10px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| mobile | Watermark | [0,10 390×1] | position=sticky, top=10px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| mobile | Buy button stack | [0,620 390×1] | position=sticky, top=620px, z=10 | Buy button stack, Variant 1, ₹ 5999 |
| desktop | Music | [720,10 1×1] | position=sticky, top=10px, z=10 | Music, Add your music file |
| desktop | Section 7 | [0,15522 1440×542] |  | Section 7, Main Footer, Footer - left side stack, Get in touch stack, Need Help? WhatsApp Us, hello@missingpiecedesign.c |
| desktop | Watermark | [0,130 1440×1] | position=sticky, top=130px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| desktop | Watermark | [0,130 1440×1] | position=sticky, top=130px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| desktop | Watermark | [0,130 1440×1] | position=sticky, top=130px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| desktop | Watermark | [0,100 1440×1] | position=sticky, top=100px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| desktop | Watermark | [0,100 1440×1] | position=sticky, top=100px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| desktop | Watermark | [0,100 1440×1] | position=sticky, top=100px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| desktop | Watermark | [0,150 1440×1] | position=sticky, top=150px, z=10 | Watermark, Variant 1, Missing Piece Logo |
| desktop | Buy button stack | [0,8 1440×1] | position=sticky, top=0px, z=10 | Buy button stack, Variant 1, ₹ 5999 |

Scroll-sampled pinned layers (mobile; viewport-top stays constant while scrolling): framer-wmjj7.framer-nkfgwv @ 0px; Music @ 620px

Scroll-sampled pinned layers (tablet; viewport-top stays constant while scrolling): framer-wmjj7.framer-nkfgwv @ 0px; Music @ 10px; Watermark @ 50px;  @ 252px; Variant 1 @ 252px; Missing Piece Logo @ 252px; Watermark @ 200px;  @ 505px; Variant 1 @ 505px; Missing Piece Logo @ 505px; Watermark @ 100px;  @ 191px; Variant 1 @ 191px; Missing Piece Logo @ 191px; Watermark @ 160px;  @ 569px; Variant 1 @ 569px; Missing Piece Logo @ 569px

Scroll-sampled pinned layers (desktop; viewport-top stays constant while scrolling): framer-wmjj7.framer-nkfgwv @ 0px; Music @ 10px; Watermark @ 130px;  @ 334px; Variant 1 @ 334px; Missing Piece Logo @ 334px;  @ 568px; Variant 1 @ 568px; Missing Piece Logo @ 568px;  @ 567px; Variant 1 @ 567px; Missing Piece Logo @ 567px; Watermark @ 100px;  @ 188px; Variant 1 @ 188px; Missing Piece Logo @ 188px;  @ 417px; Variant 1 @ 417px; Missing Piece Logo @ 417px;  @ 299px; Variant 1 @ 299px; Missing Piece Logo @ 299px; Watermark @ 150px;  @ 670px; Variant 1 @ 670px

## B2. Sections (mobile order, with desktop counterpart)


### S0. Section 1

- **Mobile** [0,10 390×8334] · **Desktop** [0,9 1440×8134]
- Child layers: `Sky 1`, `Sky 2`, `Couple's names`, `Structure`
- Assets (mobile):
  - `assets/images/BGhiW7ukYAmosRooefPOMhxFF8.png` — layer `Sky 1` at [0,10 390×951], 2063×4059px, 548 KB
  - `assets/images/TnJ60ySg1EuEaU2hwWvaj9Yyg.png` — layer `Sky 2` at [0,10 390×910], 2063×4059px, 806 KB
  - `assets/images/Cj6tsVizbwmhy1NveNUqz6GP7yg.png` — layer `Structure` at [0,90 390×1508], 656×2537px, 861 KB
  - `assets/images/LljbLnxztfDEk4wvH2TWjuuBovA.png` — layer `Section 1` at [0,1598 390×6746], 494×4462px, 877 KB
  - `assets/images/GMRjVJbfA2L4bvUzZ54Rr8.png` — layer `Ganesha ji` at [128,1691 134×134], 397×420px, 16 KB
  - `assets/images/0m9uq0TOFWNKGwuXQZCrTAR0rLI.png` — layer `Cane border` at [-63,2650 516×529], 696×809px, 135 KB
  - `assets/images/bfDTgrEng1oPgUgZUx8if4qoLdw.png` — layer `Inside` at [59,2756 264×366], 943×1667px, 906 KB
  - `assets/images/vWDy2RIYSKwLaEICbDqbDupXM.png` — layer `Inside` at [59,3494 264×366], 951×1654px, 813 KB
  - `assets/images/77TAeluOuGDCLUZvNJyhwxSc3xY.png` — layer `Inside` at [59,4233 264×366], 1023×1537px, 947 KB
  - `assets/images/hGN7LyDhVeSe9wXeok6kxfmes.png` — layer `Inside` at [59,4971 264×366], 1021×1540px, 877 KB
  - `assets/images/xMfGOUsXU1uUcdS1zAReIN0g1Xw.png` — layer `Inside` at [59,5710 264×366], 1038×1516px, 1.0 MB
  - `assets/images/Iiz70rydKiCzPJ8VuN2aeXffIm0.png` — layer `Inside` at [59,6448 264×366], 1023×1538px, 934 KB
- Desktop-only assets: `assets/images/gKsY2P8sUeXBBBzdDqRJVpTculc.png` (Sky 1), `assets/images/qUuqco2TPJUjr5uWkN006wLOfI.png` (Sky 2), `assets/images/L7MeyqCUAWFYcTe6WSx0Yb7X3o.png` (Structure), `assets/images/IAX16zUfGQTloBuJOM0fcz3v7k.png` (Section 1)
- Text (mobile → font):
  - "Vignesh" — "Cormorant Infant" 55px/66px w400 ls normal rgb(218, 206, 157)
  - "weds" — "Cormorant Infant" 55px/33px w400 ls normal rgb(218, 206, 157)
  - "Nithya" — "Cormorant Infant" 55px/66px w400 ls normal rgb(218, 206, 157)
  - "ॐ श्री गणेशाय नम" — Gotu 15px/22.5px w400 ls normal rgb(0, 0, 0)
  - "With the heavenly blessings of" — "Cormorant Upright" 20px/20px w400 ls -0.6px rgb(0, 0, 0) (layer `With the heavenly blessings of Smt. Sita Devi & Sm. Om Puri`)
  - "Smt. Parvathi Ammal & Shri Krishnan Iyer" — "Cormorant Upright" 20px/20px w400 ls -0.6px rgb(0, 0, 0) (layer `With the heavenly blessings of Smt. Sita Devi & Sm. Om Puri`)
  - "——" — "Cormorant Upright" 20px/30px w400 ls -0.6px rgb(0, 0, 0) (layer `and`)
  - "Smt. Kamakshi Ammal & Shri Srinivasan Iyer" — "Cormorant Upright" 20px/30px w400 ls -0.6px rgb(0, 0, 0) (layer `Mrs. Lata & Mr. Kishore Kapoor`)
  - "INVITE" — "Cormorant Infant" 80px/96px w400 ls normal rgb(0, 0, 0)
  - "You to join us in the wedding celebrations of" — "Cormorant Upright" 20px/20px w400 ls -1px rgb(0, 0, 0) (layer `You to join us...`)
  - "Vignesh" — "Cormorant Upright" 70px/133.07px w400 ls normal rgb(0, 0, 0) (layer `Aaditya`)
  - "&" — "Cormorant Upright" 70px/77px w400 ls normal rgb(0, 0, 0)
  - "Nithiya" — Cormorant 70px/42.07px w400 ls normal rgb(0, 0, 0) (layer `Veera`)
  - "Daughter of" — "Cormorant Upright" 20px/20px w400 ls -1px rgb(0, 0, 0) (layer `Daughter of...`)
  - "Smt. Parvathi & Shri K. Ramaswamy" — "Cormorant Upright" 20px/20px w400 ls -1px rgb(0, 0, 0) (layer `Names`)
  - "On the following events" — "Cormorant Upright" 20px/20px w400 ls -1px rgb(0, 0, 0) (layer `You to join us in the wedding celebrations of`)
  - "Mehendi" — "Cormorant Infant" 55px/82.5px w400 ls normal rgb(0, 0, 0) (layer `Event name`)
  - "Monday, 4th Feb 2026" — Cormorant 14px/14px w400 ls normal rgb(0, 0, 0) (layer `Date and day`)
  - "Kaldan Samudhra Palace" — Cormorant 14px/14px w400 ls normal rgb(0, 0, 0) (layer `Venue`)
  - "9pm Onwards" — Cormorant 14px/14px w400 ls normal rgb(0, 0, 0) (layer `Time`)
  - "See the route" — Cormorant 14px/14px w700 ls normal rgb(230, 211, 255) (layer `Map link`)
  - "Haldi" — "Cormorant Infant" 55px/82.5px w400 ls normal rgb(0, 0, 0) (layer `Event name`)
  - "Friday, March 9th 2026" — Cormorant 14px/14px w400 ls normal rgb(0, 0, 0) (layer `Date and day`)
  - "6pm Onwards" — Cormorant 14px/14px w400 ls normal rgb(0, 0, 0) (layer `Time`)
  - "Sangeet" — "Cormorant Infant" 55px/82.5px w400 ls normal rgb(0, 0, 0) (layer `Event name`)
  - "Engagement" — "Cormorant Infant" 55px/82.5px w400 ls normal rgb(0, 0, 0) (layer `Event name`)
  - "Muhurtham" — "Cormorant Infant" 55px/82.5px w400 ls normal rgb(0, 0, 0) (layer `Event name`)
  - "Reception" — "Cormorant Infant" 55px/82.5px w400 ls normal rgb(0, 0, 0) (layer `Event name`)
  - "See the route" — Aboreto 50px/57.87px w400 ls normal rgb(0, 0, 0) (layer `join our journey`)
  - "Click to open the map" — Yaldevi 20px/24px w400 ls normal rgb(0, 0, 0)
- Desktop type sizes: "Cormorant Infant" 80px ("Vignesh"); Gotu 15px ("ॐ श्री गणेशाय नम"); "Cormorant Upright" 30px ("With the heavenly blessings of"); "Cormorant Infant" 100px ("INVITE"); "Cormorant Upright" 150px ("Vignesh"); "Cormorant Upright" 156px ("&"); Cormorant 150px ("Nithiya"); "Cormorant Infant" 45px ("Mehendi"); Cormorant 14px ("Monday, 4th Feb 2026"); Aboreto 70px ("See the route"); Yaldevi 20px ("Click to open the map")
- Links: Section 1 → https://www.missingpieceinvites.com/
- Motion:
  - ⟲9 `Couple's names`: parallax speed=50 adjustPosition=False offset=0
  - ⟲11 `CTA - Location`: scroll/transform effect trigger=onScrollTarget targets="[{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}},{ref:R,target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:770}}]"
  - ⟲33 `Ellipse 2`: loop {"opacity": 1, "rotate": 360, "rotateX": 0, "rotateY": 0, "scale": 1.1, "skewX": 0, "skewY": 0, "x": 0, "y": 0} repeat=mirror transition={"delay": 0, "duration": 1, "ease": [0, 0, 1, 1], "type": "tween"}
- Sticky inside section: CTA - Location (sticky top 10px), · (sticky top 50px)

### S1. Section 2

- **Mobile** [0,8344 390×2847] · **Desktop** [0,8143 1440×3592]
- Child layers: `Breaker`, `Meet the bride and groom`, `CTA - RSVP`
- Assets (mobile):
  - `assets/images/cpPypiM3PFYQnzrnBmK66Dq7ro.png` — layer `Section 2` at [0,8344 390×2847], 2403×3931px, 2.2 MB
  - `assets/images/IhUDN6Bwcj491i9A6OaNfTh4hg.png` — layer `Ship` at [427,7510 415×485], 2711×3593px, 1.3 MB
  - `assets/images/fjBCUxg8Qw1hIeGsRaw4sjwus.png` — layer `The frame` at [-74,9120 539×807], 2064×3095px, 1.4 MB
  - `assets/images/Vg7QJeO7xgtk669LSMc51lsGw.webp` — layer `Wedding shoot 6` at [-465,9262 264×430], 1080×1385px, 256 KB
  - `assets/images/uhEm2iUtc7w7IbrLvzrqpE1oJdw.webp` — layer `Wedding shoot 1` at [-201,9262 264×430], 1080×1385px, 349 KB
  - `assets/images/ngSCT843FVEhQOyMdlZ2fm6SY.jpg` — layer `Wedding shoot 2` at [63,9262 264×430], 1080×1385px, 429 KB
  - `assets/images/6OxLN7CngtG9QS7YCakB7Tou58.jpg` — layer `Wedding shoot 3` at [327,9262 264×430], 1080×1385px, 296 KB
- Text (mobile → font):
  - "meet the" — Aboreto 21px/25.2px w400 ls normal rgb(255, 255, 255)
  - "bride and groom" — Aboreto 45px/54px w400 ls normal rgb(255, 255, 255)
  - "We are both so delighted that you will be joining us to celebrate what we hope will be one of the ha" — Yaldevi 20px/26px w400 ls normal rgb(255, 255, 255) (layer `We are both so delighted that you are able to join us in celebrating what we hope will be one of the happiest days of our lives. The affection shown to us by so many people since our roka has been incredibly moving, and has touched us both deeply. We would like to take this opportunity to thank everyone most sincerely for their kindness. We are looking forward to see you at the wedding.`)
  - "Please / rsvp" — Aboreto 70px/81.018px w400 ls normal rgb(255, 255, 255) (layer `join our journey`)
  - "Click to message on WhatsApp" — Yaldevi 20px/24px w400 ls normal rgb(255, 255, 255) (layer `Click to open the map`)
- Desktop type sizes: Aboreto 30px ("meet the"); Aboreto 70px ("bride and groom"); Yaldevi 20px ("We are both so delighted that ")
- Links: Section 2 → https://wa.me/91XXXXXXXXXX
- Motion:
  - ⟲12 `Ship`: scroll/transform effect trigger=onInView targets=[{"target": {"opacity": 1, "rotate": 0, "rotateX": 0, "rotateY": 0, "scale": 0.6, "skewX": 0, "skewY": 0, "x": 440, "y": -300}}, {"target": {"opacity": 1, "rotate": 0, "rotateX": 0,
  - ⟲14 `CTA - RSVP`: scroll/transform effect trigger=onScrollTarget targets="[{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}},{ref:z,target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:600}}]"
  - ⟲32 `Ellipse 2`: loop {"opacity": 1, "rotate": 360, "rotateX": 0, "rotateY": 0, "scale": 1.1, "skewX": 0, "skewY": 0, "x": 0, "y": 0} repeat=mirror transition={"delay": 0, "duration": 1, "ease": [0, 0, 1, 1], "type": "tween"}
- Sticky inside section: CTA - RSVP (sticky top 50px), Stack (sticky top 10px), · (sticky top 50px)

### S2. Section 3

- **Mobile** [0,11191 390×3363] · **Desktop** [0,11735 1440×2363]
- Child layers: `Breaker`, `Things to know section`, `CTA - Instagram`
- Assets (mobile):
  - `assets/images/CCUriLl6obCoLtFumGECw3RDySo.png` — layer `Section 3` at [0,11191 390×3363], 1443×11760px, 4.9 MB
  - `assets/images/TVSK54fqggGzN89RsJ8aYh1izU.png` — layer `Ship` at [317,10433 636×424], 1024×1536px, 302 KB
  - `assets/images/4t1aa7PACXoKhBZnZQ7i0Sc2aLo.png` — layer `ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1` at [136,11807 119×119], 1024×1536px, 12 KB
  - `assets/images/ziIA5B1Flh5GuKzvgM5tqUhZejc.png` — layer `ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1` at [136,12152 119×119], 1024×1536px, 10 KB
  - `assets/images/iOVJURPvq6iKJsMidYeq6YUYB8Q.png` — layer `ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1` at [136,12488 119×119], 1024×1536px, 9 KB
  - `assets/images/E9bu9f7YkQujVXJLXvbfR8M391c.png` — layer `ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1` at [136,12875 119×119], 1024×1536px, 22 KB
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
  - ⟲15 `Ship`: scroll/transform effect trigger=onInView targets=[{"target": {"opacity": 1, "rotate": 0, "rotateX": 0, "rotateY": 0, "scale": 0.6, "skewX": 0, "skewY": 0, "x": 440, "y": -300}}, {"target": {"opacity": 1, "rotate": 0, "rotateX": 0,
  - ⟲17 `CTA - Instagram`: scroll/transform effect trigger=onScrollTarget targets="[{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}},{ref:B,target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:1320}}]
  - ⟲34 `Ellipse 2`: loop {"opacity": 1, "rotate": 360, "rotateX": 0, "rotateY": 0, "scale": 1.1, "skewX": 0, "skewY": 0, "x": 0, "y": 0} repeat=mirror transition={"delay": 0, "duration": 1, "ease": [0, 0, 1, 1], "type": "tween"}
- Sticky inside section: CTA - Instagram (sticky top 50px), Stack (sticky top 10px), · (sticky top 10px)

### S3. Footer

- **Mobile** [0,14554 390×983] · **Desktop** [0,14098 1440×1424]
- Child layers: `Content`
- Assets (mobile):
  - `assets/images/PktSUrRs63EptMM8t7I96Vv76g.png` — layer `Footer` at [0,14554 390×983], 892×2109px, 703 KB
  - `assets/images/sGHqwQkhigAeUfsA2LlVMrxjE48.png` — layer `Ship` at [313,13790 645×430], 1024×1536px, 348 KB
- Desktop-only assets: `assets/images/Ve87wicNctmTzlvO2H70i2LcS2I.png` (Footer)
- Text (mobile → font):
  - "The countdown begins" — "Cormorant Upright" 53px/53.053px w400 ls normal rgb(255, 255, 255) (layer `Title`)
  - "00:00:00:00" — "Cormorant Upright" 34px/34px w500 ls normal rgb(255, 255, 255)
  - "Our families are excited that you are able to join us in celebrating what we hope will be one of the" — "Cormorant Upright" 14px/16.8px w400 ls normal rgb(255, 255, 255) (layer `Our families are excited that you are able to join us in celebrating what we hope will be one of the happiest days of our lives.`)
  - "© Missing Piece 2026  /  / Get your wedding invite from /  / missingpieceinvites.com" — "Cormorant Upright" 14px/16.8px w400 ls normal rgb(255, 255, 255) (layer `Copyright`)
- Desktop type sizes: "Cormorant Upright" 40px ("The countdown begins"); "Cormorant Upright" 34px ("00:00:00:00"); "Cormorant Upright" 14px ("Our families are excited that ")
- Motion:
  - ⟲18 `Ship`: scroll/transform effect trigger=onInView targets=[{"target": {"opacity": 1, "rotate": 0, "rotateX": 0, "rotateY": 0, "scale": 0.6, "skewX": 0, "skewY": 0, "x": 440, "y": -300}}, {"target": {"opacity": 1, "rotate": 0, "rotateX": 0,

## B3. Typography tokens (computed)


**mobile** (family · size · weight · line-height · letter-spacing · colour · transform → uses, example)

| family | size | wt | lh | ls | colour | tt | n | example |
|---|---|---|---|---|---|---|---|---|
| Cormorant | 14px | 400 | 14px | normal | rgb(0, 0, 0) |  | 18 | Monday, 4th Feb 2026 |
| Manrope | 15px | 400 | 18px | -0.45px | rgb(28, 28, 28) |  | 7 | hello@missingpieceinvites.com |
| Cormorant Infant | 55px | 400 | 82.5px | normal | rgb(0, 0, 0) |  | 6 | Mehendi |
| Cormorant | 14px | 700 | 14px | normal | rgb(230, 211, 255) |  | 6 | See the route |
| Yaldevi | 15px | 400 | 18px | normal | rgb(255, 255, 255) |  | 5 | To help you feel at ease and enjoy every |
| Cormorant Upright | 20px | 400 | 20px | -1px | rgb(0, 0, 0) |  | 4 | You to join us in the wedding celebratio |
| Aboreto | 40px | 400 | 48px | normal | rgb(255, 255, 255) |  | 4 | Hashtag |
| Cormorant Infant | 55px | 400 | 66px | normal | rgb(218, 206, 157) |  | 2 | Vignesh |
| Cormorant Upright | 20px | 400 | 20px | -0.6px | rgb(0, 0, 0) |  | 2 | With the heavenly blessings of |
| Cormorant Upright | 20px | 400 | 30px | -0.6px | rgb(0, 0, 0) |  | 2 | —— |
| Aboreto | 70px | 400 | 81.018px | normal | rgb(255, 255, 255) |  | 2 | Please rsvp |
| Yaldevi | 20px | 400 | 24px | normal | rgb(255, 255, 255) |  | 2 | Click to message on WhatsApp |
| Cormorant Upright | 14px | 400 | 16.8px | normal | rgb(255, 255, 255) |  | 2 | Our families are excited that you are ab |
| Manrope | 22px | 600 | 26.4px | -0.44px | rgb(0, 0, 0) |  | 1 | Buy Now |
| Manrope | 18px | 600 | 21.6px | -0.36px | rgb(255, 255, 255) |  | 1 | INR 3999 |
| Cormorant Infant | 55px | 400 | 33px | normal | rgb(218, 206, 157) |  | 1 | weds |
| Gotu | 15px | 400 | 22.5px | normal | rgb(0, 0, 0) |  | 1 | ॐ श्री गणेशाय नम |
| Cormorant Infant | 80px | 400 | 96px | normal | rgb(0, 0, 0) |  | 1 | INVITE |
| Cormorant Upright | 70px | 400 | 133.07px | normal | rgb(0, 0, 0) |  | 1 | Vignesh |
| Cormorant Upright | 70px | 400 | 77px | normal | rgb(0, 0, 0) |  | 1 | & |
| Cormorant | 70px | 400 | 42.07px | normal | rgb(0, 0, 0) |  | 1 | Nithiya |
| Aboreto | 50px | 400 | 57.87px | normal | rgb(0, 0, 0) |  | 1 | See the route |
| Yaldevi | 20px | 400 | 24px | normal | rgb(0, 0, 0) |  | 1 | Click to open the map |
| Aboreto | 21px | 400 | 25.2px | normal | rgb(255, 255, 255) |  | 1 | meet the |
| Aboreto | 45px | 400 | 54px | normal | rgb(255, 255, 255) |  | 1 | bride and groom |
| Yaldevi | 20px | 400 | 26px | normal | rgb(255, 255, 255) |  | 1 | We are both so delighted that you will b |
| Aboreto | 50px | 400 | 60px | normal | rgb(255, 255, 255) |  | 1 | Things to know |
| Cormorant Upright | 53px | 400 | 53.053px | normal | rgb(255, 255, 255) |  | 1 | The countdown begins |
| Cormorant Upright | 34px | 500 | 34px | normal | rgb(255, 255, 255) |  | 1 | 00:00:00:00 |
| Manrope | 31px | 700 | 37.2px | -0.93px | rgb(0, 0, 0) |  | 1 | Website Templates for Wedding Invites |

**desktop** (family · size · weight · line-height · letter-spacing · colour · transform → uses, example)

| family | size | wt | lh | ls | colour | tt | n | example |
|---|---|---|---|---|---|---|---|---|
| Cormorant | 14px | 400 | 14px | normal | rgb(0, 0, 0) |  | 18 | Monday, 4th Feb 2026 |
| Manrope | 15px | 400 | 18px | -0.45px | rgb(28, 28, 28) |  | 8 | Need any help ? We've got your back. |
| Cormorant Infant | 45px | 400 | 67.5px | normal | rgb(0, 0, 0) |  | 6 | Mehendi |
| Cormorant | 14px | 700 | 14px | normal | rgb(230, 211, 255) |  | 6 | See the route |
| Cormorant Upright | 30px | 400 | 30px | -1.5px | rgb(0, 0, 0) |  | 4 | You to join us in the wedding celebratio |
| Aboreto | 32px | 400 | 38.4px | normal | rgb(255, 255, 255) |  | 4 | Hashtag |
| Yaldevi | 12px | 400 | 14.4px | normal | rgb(255, 255, 255) |  | 4 | While posting photos on social media ple |
| Yaldevi | 20px | 400 | 24px | normal | rgb(255, 255, 255) |  | 3 | Click to message on WhatsApp |
| Cormorant Infant | 80px | 400 | 96px | normal | rgb(218, 206, 157) |  | 2 | Vignesh |
| Cormorant Upright | 30px | 400 | 30px | -0.9px | rgb(0, 0, 0) |  | 2 | With the heavenly blessings of |
| Cormorant Upright | 30px | 400 | 45px | -0.9px | rgb(0, 0, 0) |  | 2 | —— |
| Aboreto | 70px | 400 | 84px | normal | rgb(255, 255, 255) |  | 2 | bride and groom |
| Aboreto | 70px | 400 | 81.018px | normal | rgb(255, 255, 255) |  | 2 | Please rsvp |
| Cormorant Upright | 14px | 400 | 16.8px | normal | rgb(255, 255, 255) |  | 2 | Our families are excited that you are ab |
| Manrope | 30px | 700 | 36px | -0.9px | rgb(0, 0, 0) |  | 2 | Website Templates for Wedding Invites |
| Manrope | 22px | 600 | 26.4px | -0.44px | rgb(0, 0, 0) |  | 1 | Buy Now |
| Manrope | 18px | 600 | 21.6px | -0.36px | rgb(255, 255, 255) |  | 1 | INR 3999 |
| Cormorant Infant | 80px | 400 | 48px | normal | rgb(218, 206, 157) |  | 1 | weds |
| Gotu | 15px | 400 | 22.5px | normal | rgb(0, 0, 0) |  | 1 | ॐ श्री गणेशाय नम |
| Cormorant Infant | 100px | 400 | 70px | normal | rgb(0, 0, 0) |  | 1 | INVITE |
| Cormorant Upright | 150px | 400 | 285.15px | normal | rgb(0, 0, 0) |  | 1 | Vignesh |
| Cormorant Upright | 156px | 400 | 171.6px | normal | rgb(0, 0, 0) |  | 1 | & |
| Cormorant | 150px | 400 | 90.15px | normal | rgb(0, 0, 0) |  | 1 | Nithiya |
| Aboreto | 70px | 400 | 81.018px | normal | rgb(0, 0, 0) |  | 1 | See the route |
| Yaldevi | 20px | 400 | 24px | normal | rgb(0, 0, 0) |  | 1 | Click to open the map |
| Aboreto | 30px | 400 | 36px | normal | rgb(255, 255, 255) |  | 1 | meet the |
| Yaldevi | 20px | 400 | 26px | normal | rgb(255, 255, 255) |  | 1 | We are both so delighted that you will b |
| Cormorant Upright | 40px | 400 | 40.04px | normal | rgb(255, 255, 255) |  | 1 | The countdown begins |
| Cormorant Upright | 34px | 500 | 34px | normal | rgb(255, 255, 255) |  | 1 | 00:00:00:00 |
| Manrope | 15px | 700 | 18px | -0.45px | rgb(28, 28, 28) |  | 1 | Pages |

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

- Text colours (by chars): `rgb(255, 255, 255)` (1284), `rgb(0, 0, 0)` (770), `rgb(28, 28, 28)` (124), `rgb(230, 211, 255)` (78), `rgb(94, 94, 94)` (25), `rgb(218, 206, 157)` (17)
- Solid backgrounds (by layer count): `rgb(255, 255, 255)` (7), `rgb(0, 0, 0)` (2), `rgb(255, 0, 94)` (1), `rgba(255, 255, 255, 0.73)` (1), `rgba(0, 0, 0, 0.2)` (1)
- Dominant screenshot colours: `#c18a3a` 15%, `#a5712e` 14%, `#624d33` 13%, `#8d5129` 12%, `#9fa199` 11%, `#29201e` 9%, `#908974` 8%, `#fbfbf9` 8%, `#cdc8b8` 6%, `#c6a573` 5%

## B5. Motion spec

### On-load (SSR appear) animations

Framer runs these once on page load (initial → animate). `—` = no animation at that breakpoint.

| layer | appear-id | Phone | Tablet | Desktop/default |
|---|---|---|---|---|
| Sky 2 | vhkrr1 | from {"opacity": 0.001} → {} spring(duration 8.5s, bounce 0, delay 0) | from {"opacity": 0.001} → {} spring(duration 8.5s, bounce 0, delay 0) | from {"opacity": 0.001} → {} spring(duration 8.5s, bounce 0, delay 0) |
| · | 18gievs | from {"rotate": 12, "y": 600} → {} spring(duration 5.2s, bounce 0, delay 0) | from {"rotate": 12, "y": 600} → {} spring(duration 5.2s, bounce 0, delay 0) | from {"rotate": 12, "y": 600} → {} spring(duration 5.2s, bounce 0, delay 0) |
| · | 11zh7yv | from {"rotate": 15, "y": 600} → {} spring(duration 5.2s, bounce 0, delay 0) | from {"rotate": 15, "y": 600} → {} spring(duration 5.2s, bounce 0, delay 0) | from {"rotate": 15, "y": 600} → {} spring(duration 5.2s, bounce 0, delay 0) |
| · | 1peofkq | from {"rotate": -10, "y": 600} → {} spring(duration 5.2s, bounce 0, delay 0) | from {"rotate": -10, "y": 600} → {} spring(duration 5.2s, bounce 0, delay 0) | from {"rotate": -10, "y": 600} → {} spring(duration 5.2s, bounce 0, delay 0) |
| Structure | 3xbr8v | from {"scale": 1.8, "y": 600} → {} spring(duration 5s, bounce 0, delay 0) | from {"scale": 1.5, "y": 1000} → {} spring(duration 5s, bounce 0, delay 0) | from {"scale": 1.5, "y": 1000} → {} spring(duration 5s, bounce 0, delay 0) |
| DO NOT EDIT | CHANGES IRREVERSIBLE | 181inpb | from {"y": -710} → {} spring(duration 6s, bounce 0, delay 0) | from {"y": -710} → {} spring(duration 6s, bounce 0, delay 0) | from {"y": -710} → {} spring(duration 6s, bounce 0, delay 0) |

### Infinite loop effects (7)

| ref | layer | loop target | repeat | transition | |
|---|---|---|---|---|---|
| ⟲4 | Add your music file | {"scale": 1.1} | mirror | spring(duration 1s, bounce 0.15, delay 0) | delay 0 |
| ⟲12 | Ship | {"rotate": 1} | mirror | tween(1s, ease [0.44, 0, 0.56, 1], delay 0) | delay 0 |
| ⟲15 | Ship | {"rotate": 1} | mirror | tween(1s, ease [0.44, 0, 0.56, 1], delay 0) | delay 0 |
| ⟲18 | Ship | {"rotate": 1} | mirror | tween(1s, ease [0.44, 0, 0.56, 1], delay 0) | delay 0 |
| ⟲32 | Ellipse 2 | {"rotate": 360, "scale": 1.1} | mirror | tween(1s, ease [0, 0, 1, 1], delay 0) | delay 0 |
| ⟲33 | Ellipse 2 | {"rotate": 360, "scale": 1.1} | mirror | tween(1s, ease [0, 0, 1, 1], delay 0) | delay 0 |
| ⟲34 | Ellipse 2 | {"rotate": 360, "scale": 1.1} | mirror | tween(1s, ease [0, 0, 1, 1], delay 0) | delay 0 |

### Scroll-linked transform effects (6)

| ref | layer | trigger | targets (start → end) | extra |
|---|---|---|---|---|
| ⟲11 | CTA - Location | onScrollTarget | [{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}},{ref:R,target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:770}}] | {"__framer__transformViewportThreshold": 0} |
| ⟲12 | Ship | onInView | {"scale": 0.6, "x": 440, "y": -300} → {} | {} |
| ⟲14 | CTA - RSVP | onScrollTarget | [{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}},{ref:z,target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:600}}] | {"__framer__transformViewportThreshold": 0} |
| ⟲15 | Ship | onInView | {"scale": 0.6, "x": 440, "y": -300} → {} | {} |
| ⟲17 | CTA - Instagram | onScrollTarget | [{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}},{ref:B,target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:1320}}] | {"__framer__transformViewportThreshold": 0} |
| ⟲18 | Ship | onInView | {"scale": 0.6, "x": 440, "y": -300} → {} | {} |

### Appear-on-scroll-into-view effects (3)

| ref | layer | enter (from) | animate (to) | transition | flags |
|---|---|---|---|---|---|
| ⟲0 | Variant 1 | {"opacity": 0} | {} | spring(duration 1s, bounce 0.2, delay 0) | once=False thr=0 exit={"opacity": 0} |
| ⟲6 | Buy button stack | {"opacity": 0} | {} | spring(duration 3s, bounce 0.2, delay 0) | once=False thr=0 exit={"opacity": 0} |
| ⟲8 | framer-bn2ok7 | {"opacity": 0} | {} | spring(duration 1s, bounce 0.2, delay 0) | once=False thr=0 exit={"opacity": 0} |

### Parallax (1)

| ref | layer | speed | adjust | offset |
|---|---|---|---|---|
| ⟲9 | Couple's names | speed 50 | adjust False | offset 0 |

### Hover / tap (4)

| ref | layer | kind | value |
|---|---|---|---|
| ⟲21 | ? | whileTap | {"scale": 0.9} |
| ⟲22 | ? | whileTap | {"scale": 0.9} |
| ⟲28 | ? | whileTap | {"scale": 0.9} |
| ⟲29 | ? | whileTap | {"scale": 0.9} |

### Code components (props as compiled)

- ⟲1 (DoxxSk_KXwXLIn0smBTp07XIWHaZnJOlSteTAmGMO1c.BOL1CXZ7.mjs): `{"alignment": "center", "arrowOptions": {"arrowFill": "rgba(0, 0, 0, 0.2)", "arrowGap": 10, "arrowPadding": 20, "arrowPaddingBottom": 0, "arrowPaddingLeft": 0, "arrowPaddingRight": 0, "arrowPaddingTop": 0, "arrowPosition": "auto", "arrowRadius": 40, "arrowShouldFadeIn": false, "arrowShouldSpace": true, "arrowSize": 40, "showMouseControls": false}, "autoPlayControl": true, "borderRadius": 39, "direction": "left", "dragControl": false, "effectsOptions": {"effectsHover": true, "effectsOpacity": 1, "effectsPerspective": 1200, "effectsRotate": 0, "effectsScale": 1, "playOffscreen": false}, "fadeOptions": {"fadeAlpha": 0, "fadeContent": false, "fadeInset": 0, "fadeWidth": 25, "overflow": false}, "gap": 0, "height": "100%", "id": "r1U_z2m_h", "intervalControl": 2, "itemAmount": 1, "layoutId": "r1U_z2m_h", "padding": 0, "paddingBottom": 0, "paddingLeft": 0, "paddingPerSide": false, "paddingRight`
- ⟲5 (DoxxSk_KXwXLIn0smBTp07XIWHaZnJOlSteTAmGMO1c.BOL1CXZ7.mjs): `{"background": "rgb(255, 0, 94)", "borderRadius": 8, "bottomLeftRadius": 8, "bottomRightRadius": 8, "font": {}, "gap": 15, "height": "100%", "id": "ZIOwrfFo0", "isMixedBorderRadius": false, "layoutId": "ZIOwrfFo0", "loop": true, "name": "Add your music file", "onPlayGlobalPauseOption": "continue", "padding": 14, "paddingBottom": 14, "paddingLeft": 14, "paddingPerSide": false, "paddingRight": 14, "paddingTop": 14, "pauseOnExit": true, "playing": true, "progress": 10.7, "progressColor": "rgb(255, 255, 255)", "showPlayPause": true, "showTime": false, "showTrack": false, "srcFile": "https://framerusercontent.com/assets/cQeuHATI7xbYrbMiTSB0nablWM.mp3", "srcType": "Upload", "srcUrl": "https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3", "style": {"height": "100%", "width": "100%"}, "topLeftRadius": 8, "topRightRadius": 8, "trackColor": "rgb(255, 255, 255)", "volume": 100, "`
- ⟲19 (DoxxSk_KXwXLIn0smBTp07XIWHaZnJOlSteTAmGMO1c.BOL1CXZ7.mjs): `{"color": "rgb(255, 255, 255)", "date": "2026-03-10T00:00:00.000Z", "displayProps": {"dayLabel": "D", "digitCount": false, "hourLabel": "H", "labelSpace": true, "labelType": false, "minuteLabel": "M", "numberSpace": false, "secondLabel": "S", "showHours": true, "showMinutes": true, "showSeconds": false, "tabularFont": true}, "font": {"fontFamily": "\"Cormorant Upright\", \"Cormorant Upright Placeholder\", serif", "fontSize": "34px", "fontStyle": "normal", "fontWeight": 500, "letterSpacing": "0em", "lineHeight": "1em"}, "height": "100%", "id": "zYmyCWkxn", "labelColor": "rgb(255, 255, 255)", "layoutId": "zYmyCWkxn", "pickTime": 0, "width": "100%"}`
- ⟲23 (SlideShow.4lMJrd0i.mjs): `{"background": "#EBEBEB", "trackColor": "#FFFFFF", "font": {"fontSize": 12}, "progressColor": "#333333", "srcUrl": "https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3", "srcType": "URL", "pauseOnExit": true, "borderRadius": 8, "padding": 15, "progress": 0, "volume": 25, "loop": false, "playing": true, "autoPlay": true, "showTime": true, "showTrack": true, "showPlayPause": true, "onPlayGlobalPauseOption": "continue", "trackHeight": 4, "gap": 15, "height": 50, "width": 240}`
- ⟲27 (SlideShow.4lMJrd0i.mjs): `{"startFrom": "i", "direction": "c", "effectsOptions": "p", "autoPlayControl": "m", "dragControl": "h", "alignment": "v", "gap": "S", "padding": "w", "paddingPerSide": "te", "paddingTop": "D", "paddingRight": "O", "paddingBottom": "ne", "paddingLeft": "k", "itemAmount": "A", "fadeOptions": "j", "intervalControl": "N", "transitionControl": "re", "arrowOptions": "ie", "borderRadius": "ae", "progressOptions": "oe", "style": "se", "slots": "<0 slides: >"}`

### Scroll-sampled transform changes (evidence; includes time-based loops)

- mobile: Add your music file; Couple's names; CTA - Location; Ellipse 2; Ship; CTA - RSVP; Ellipse 2; Ship; CTA - Instagram; Ellipse 2; Ship
- tablet: Add your music file; Couple's names; CTA - Location; Ellipse 2; Ship; CTA - RSVP; Ellipse 2; Ship; CTA - Instagram; Ellipse 2; Ship
- desktop: Add your music file; Couple's names; CTA - Location; Ellipse 2; Ship; CTA - RSVP; Ellipse 2; Ship; CTA - Instagram; Ellipse 2; Ship

### JS modules (../../framer-source)

| file | KB | role | features | layer names (first) |
|---|---|---|---|---|
| `react.BaQrxSvd.mjs` | 141 | runtime library (react) | audio, hover |  |
| `toplevel-deps.D9ZY1xlT.mjs` | 75 | runtime/bootstrap | hover, tap | Variant 1, Variant 4, Home-Desktop-Scroll, White and black, Home-Phone-Sroll, Phone View |
| `rolldown-runtime.Bi-D_2cA.mjs` | 0 | runtime/bootstrap |  |  |
| `KHQgVYK_f.BtzvXOU1.mjs` | 4 | Framer smart component | appear | Variant 1, Missing Piece Logo |
| `motion.DWIk71gU.mjs` | 151 | runtime library (motion) | hover, tap |  |
| `DoxxSk_KXwXLIn0smBTp07XIWHaZnJOlSteTAmGMO1c.BOL1CXZ7.mjs` | 120 | page component (route) – contains the page layer tree + motion props | audio, countdown, slideshow, appear, scroll-transform, loop, parallax | Desktop, Phone, The frame, Wedding shoot 1, Wedding shoot 2, Wedding shoot 3 |
| `SlideShow.4lMJrd0i.mjs` | 35 | Framer SlideShow code component (carousel: autoplay, interval, drag, arrows, dots) | audio, countdown, slideshow, hover, tap |  |
| `index.es.Dpw95zhL.mjs` | 4 | runtime/bootstrap |  |  |
| `Combined.DfG0gInA.mjs` | 0 | shared helper/code component |  |  |
| `OIjZRBmWDcIE2B6qgG1j.BbHRswbJ.mjs` | 3 | shared helper/code component | hover |  |
| `LpQMHSxlP.BV_TjaQH.mjs` | 6 | Framer smart component |  | Variant 1, Buy button - 1999, ₹ 5999 |
| `O_RrSeicO.Cz2LaqKI.mjs` | 0 | shared helper/code component |  |  |
| `rwZOO6yQ4.Do3AXNbj.mjs` | 0 | shared helper/code component |  |  |
| `gqfz2vchd.C0l3PDtZ.mjs` | 79 | page component (route) – contains the page layer tree + motion props | loop | Desktop, Phone, ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1, Hashtag, #BadriKiDulhania, Section 1 |
| `Fx74wAGLE.BWxE_tS7.mjs` | 5 | Framer smart component |  | Desktop, Phone, CTA - 1, join our journey, Click to open the map |
| `vuXA8JY3c.CGuKTy-c.mjs` | 1 | page metadata (breakpoints, section anchors, SEO) |  |  |
| `siteMetadata.CQB96fIh.mjs` | 0 | page metadata (breakpoints, section anchors, SEO) |  |  |
| `script_main.dJOktoGP.mjs` | 16 | runtime/bootstrap |  |  |
| `framer.CkRZfaDr.mjs` | 421 | runtime library (framer) | hover, tap |  |
