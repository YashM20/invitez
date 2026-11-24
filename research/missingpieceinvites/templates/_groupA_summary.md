# Group A templates — summary (Agent A)

Templates: ayodhya, city, city-2, city-3, mountain, beach, laavan, savethedate-city2. Each folder has `analysis.md`, `content.md`, `meta.json`, `assets-manifest.json`, `raw/`, `screenshots/`, `assets/{images,video,audio,fonts,other}` and **`rebuild/`** (`layer-tree.md/json`, `animations.json`, `template-data.json`, `rebuild-spec.md`). Original Framer sources (from the site's public sourcemaps) are in `../framer-source/src/`.

## Comparison

| template | category (product card) | price | events | music | countdown | RSVP | map link | gallery imgs | page h mobile / desktop | assets (files / MB) | fonts | palette (screenshot) | checkout |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Ayodhya** (`ayodhya`) | Perfect for Hindu weddings, Easy to edit, share, and make uniquely yours | INR 3999 (strike ₹ 5999) | 6 | ✓ | ✓ | whatsapp | ✓ | 5 | 15822 / 11676 | 179 / 42.1 | Cormorant Upright, Yaldevi, Cormorant, Aboreto, Cormorant Infant, Gotu, Manrope | `#bb4566` `#70335d` `#4b3154` `#eec1b6` `#9e9b8a` `#7b6764` | https://rzp.io/rzp/ayodhyaa, https://rzp.io/rzp/mountain |
| **City** (`city`) | Perfect for city, Indian-Hindu weddings | INR 3999 (strike ₹ 5999) | 6 | ✓ | ✓ | whatsapp | ✓ | 6 | 15233 / 13266 | 171 / 41.0 | Yaldevi, Cormorant, Cormorant Upright, Aboreto, Gotu, Manrope, Cormorant Infant | `#ffffff` `#48a286` `#4fa688` `#9f8540` `#71572e` `#bdbd80` | https://rzp.io/rzp/city |
| **City 2** (`city-2`) | Perfect for Hindu weddings, Easy to edit, share, and make uniquely yours | INR 3999 (strike ₹ 5999) | 6 | ✓ | ✓ | whatsapp | ✓ | 6 | 12983 / 11288 | 165 / 24.1 | Yaldevi, Cormorant, Cormorant Upright, Aboreto, Gotu, Manrope, Cormorant Infant | `#47a186` `#bcc26b` `#cfb8a8` `#dfdea7` `#3a363a` `#80867d` | https://rzp.io/rzp/city2 |
| **City 3** (`city-3`) | Perfect for city, Indian-Hindu weddings | INR 3999 (strike ₹ 5999) | 6 | ✓ | ✓ | whatsapp | ✓ | 6 | 15300 / 15247 | 174 / 46.8 | Yaldevi, Cormorant Upright, Cormorant, Aboreto, Cormorant Infant, Gotu, Manrope | `#c28938` `#b07729` `#bdb299` `#6f5332` `#96886b` `#9a6228` | https://rzp.io/rzp/city3 |
| **Mountain** (`mountain`) | Perfect for hilly, Indian-Hindu weddings | INR 3999 (strike ₹ 5999) | 6 | ✓ | ✓ | whatsapp | ✓ | 4 | 12648 / 11185 | 198 / 60.1 | Cormorant, Cormorant Upright, Cormorant Infant, Gotu, Manrope, Cormorant Unicase | `#282828` `#8d9f85` `#092b38` `#2f434d` `#392c3a` `#282e2f` | https://rzp.io/rzp/mountain |
| **Beach** (`beach`) | Perfect for beach, Indian-Hindu  weddings | INR 3999 (strike ₹ 5999) | 6 | ✓ | ✓ | whatsapp | ✓ | 4 | 14920 / 11768 | 173 / 38.8 | Cormorant Upright, Cormorant, Cormorant Infant, Gotu, Manrope | `#432b6a` `#3e2766` `#ae684c` `#deba78` `#4fb3b3` `#2d285c` | https://rzp.io/rzp/beach |
| **Laavan** (`laavan`) | Perfect for Anand Karaj-Sikh weddings, Easy to edit, share, and make uniquely yours | INR 3999 (strike ₹ 5999) | 6 | ✓ | ✓ | whatsapp | ✓ | 6 | 14729 / 11816 | 174 / 41.3 | Cormorant Upright, Cormorant, Cormorant Infant, Gotu, Manrope | `#3d2864` `#272a32` `#a1633f` `#d3ad75` `#5ca4a5` `#394d68` | https://rzp.io/rzp/laavan |
| **Save the date** (`savethedate-city2`) | Perfect for any wedding, Based on City 2 | INR 1999 (strike ₹ 5999) | 6 | – | – | – | – | 0 | 5438 / 4389 | 139 / 13.2 | Cormorant, Aboreto, Manrope | `#d5abbf` `#cccf91` `#c69cb3` `#e8e5af` `#2c262d` `#675861` | https://rzp.io/rzp/savethedatecity2 |

Map link = a real URL in the location CTA or any event card (demo placeholders like `missingpiecedesign.com` count as present).

## Sections (top-level Framer frames inside `Main Container`, demo-only overlays removed)

- **Ayodhya**: Section 1 → Section 2 → Section 3 → Section 4 → Footer
- **City**: Section 1 → Section 2 → Section 3 → Footer
- **City 2**: Section 1 → Section 2 → Section 3 → Footer
- **City 3**: Section 1 → Section 2 → Section 3 → Footer
- **Mountain**: Section 1 → Section 2 → Section 3 → Section 4 → Footer
- **Beach**: Section 1  → Section 2 → Section 3 → Section 4
- **Laavan**: Section 1  → Section 2 → Section 3 → Section 4
- **Save the date**: Section 1 → Section 2 → Footer

## Motion inventory (counts of layers)

| template | on-load appear | in-view | parallax | scroll transforms | sticky rules | loops | JS modules saved |
|---|---|---|---|---|---|---|---|
| Ayodhya | 3 | 2 | 2 | 1 | 16 | 1 | 18 (1.11 MB) |
| City | 59 | 13 | 59 | 3 | 20 | 1 | 17 (1.16 MB) |
| City 2 | 1 | 8 | 0 | 4 | 14 | 1 | 18 (1.09 MB) |
| City 3 | 3 | 8 | 1 | 6 | 15 | 4 | 17 (1.09 MB) |
| Mountain | 5 | 2 | 0 | 0 | 11 | 12 | 15 (1.14 MB) |
| Beach | 64 | 2 | 64 | 0 | 8 | 1 | 16 (1.18 MB) |
| Laavan | 64 | 2 | 64 | 0 | 8 | 1 | 14 (1.19 MB) |
| Save the date | 1 | 3 | 0 | 1 | 6 | 0 | 14 (0.92 MB) |

## Shared component inventory

Grouped by **Framer component id** (the `<id>.js` file name). Same id ⇒ the same component copied between template pages (module/version path segments differ per copy, so internals may have drifted). Different ids with similar names (`Button 2`, `Event Card 4`, `CTA - 5` …) are forks. Exact module URLs per template: each `rebuild/layer-tree.json → components`.

| component | kind | module | ayodhya | city | city-2 | city-3 | mountain | beach | laavan | savethedate-city2 |
|---|---|---|---|---|---|---|---|---|---|---|
| Floating button | generated | `id:LpQMHSxlP.js` | ● | ● | ● | ● | ● | ● | ● | ● |
| Watermark | generated | `id:KHQgVYK_f.js` | ● | ● | ● | ● | ● | ● | ● | ● |
| Audio | code | `id:Audio.js` | ● | ● | ● | ● | ● | ● | ● |  |
| Countdown | code | `id:Countdown.js` | ● | ● | ● | ● | ● | ● | ● |  |
| Slideshow | code | `id:SlideShow.js` | ● | ● | ● | ● | ● | ● | ● |  |
| Smooth Scroll | code | `id:SmoothScroll_Prod.js` | ● | ● | ● |  | ● | ● | ● | ● |
| withoutFramerUI / withoutFramerUI1 | code | `id:Combined.js` | ● | ● | ● | ● |  | ● | ● | ● |
| withoutFramerBadge | code | `id:Badge.js` |  | ● | ● |  | ● | ● | ● | ● |
| Bride & Groom | generated | `id:zy6YBh8Kk.js` | ● | ● | ● |  |  |  |  |  |
| Bride's family names | generated | `id:ATw0jP31y.js` | ● | ● | ● |  |  |  |  |  |
| Button | generated | `id:EZuXxhgL1.js` | ● | ● | ● |  |  |  |  |  |
| CTA - 1 | generated | `id:LaZ7mwlwJ.js` | ● | ● | ● |  |  |  |  |  |
| CTA - 3 | generated | `id:uLaYJJx25.js` | ● | ● | ● |  |  |  |  |  |
| Event Card | generated | `id:WI5oxQl6s.js` | ● | ● | ● |  |  |  |  |  |
| Mantra 2 | generated | `id:YR50a2vE3.js` | ● | ● | ● |  |  |  |  |  |
| Message | generated | `id:TfVJaka8I.js` | ● |  |  |  |  | ● | ● |  |
| Thing to know - Info | generated | `id:OsVK1nfP_.js` | ● | ● | ● |  |  |  |  |  |
| sharedStyle | generated | `id:O_RrSeicO.js` | ● |  |  |  |  | ● | ● |  |
| CTA - 2 | generated | `id:bMSELzOfJ.js` |  | ● | ● |  |  |  |  |  |
| CTA - Instagram | generated | `id:zqB219G43.js` |  | ● | ● |  |  |  |  |  |
| Couple's message | generated | `id:EwMieS7LX.js` |  | ● | ● |  |  |  |  |  |
| Couple's name | generated | `id:fTpkHQ_TJ.js` |  |  |  |  |  | ● | ● |  |
| Couple's names 2 | generated | `id:TY5o_js_2.js` |  |  |  |  |  | ● | ● |  |
| Family message | generated | `id:DvdUC6gqM.js` |  |  |  |  |  | ● | ● |  |
| Groom's family names | generated | `id:Xr_Hx494q.js` | ● |  | ● |  |  |  |  |  |
| Join us | generated | `id:QgMbyvyd3.js` | ● |  | ● |  |  |  |  |  |
| Mantra 2 | generated | `id:qW0bAXyVu.js` |  |  |  |  |  | ● | ● |  |
| Mirror | generated | `id:a_Q6oz22n.js` |  | ● | ● |  |  |  |  |  |
| Moon | generated | `id:r2lOaxLNK.js` |  |  |  |  |  | ● | ● |  |
| Parent's names | generated | `id:JP1lk4ZGx.js` |  |  |  |  |  | ● | ● |  |
| See the route | generated | `id:jQWVylDLi.js` |  |  |  |  |  | ● | ● |  |
| Thing to know - Info | generated | `id:ZRbsVaPgC.js` |  |  |  |  |  | ● | ● |  |
| WhatsApp link | generated | `id:dnS84hjFr.js` |  |  |  |  |  | ● | ● |  |
| sharedStyle | generated | `id:LLOdYO6e3.js` |  | ● | ● |  |  |  |  |  |
| Animated Gradient Background | code | `id:AnimatedLiquidBackground_Prod.js` | ● |  |  |  |  |  |  |  |
| Bride and Groom's Names | generated | `id:lc2fnjqyN.js` |  |  |  |  | ● |  |  |  |
| Button 2 | generated | `id:LalpB96kJ.js` |  |  |  | ● |  |  |  |  |
| Button 3 | generated | `id:ftiPQbUw_.js` |  |  |  | ● |  |  |  |  |
| Button 4 | generated | `id:gqfz2vchd.js` |  |  |  | ● |  |  |  |  |
| CTA | generated | `id:GIpJshyu2.js` |  |  |  |  | ● |  |  |  |
| CTA - 4 | generated | `id:DoVf9TWIP.js` |  |  |  | ● |  |  |  |  |
| CTA - 5 | generated | `id:Fx74wAGLE.js` |  |  |  | ● |  |  |  |  |
| CTA - 6 | generated | `id:j34G6PvoD.js` |  |  |  | ● |  |  |  |  |
| CTA - Instagram 2 | generated | `id:br2HAvaT7.js` |  |  |  | ● |  |  |  |  |
| CTA 2 | generated | `id:zGcOoJ4TF.js` |  |  |  |  | ● |  |  |  |
| CTA 3 | generated | `id:XR3AGVIPl.js` |  |  |  |  | ● |  |  |  |
| Couple names | generated | `id:Y5Bz9B2FY.js` |  |  |  | ● |  |  |  |  |
| Couple's message | generated | `id:CWUYi2ik8.js` |  |  |  |  | ● |  |  |  |
| Couple's message 2 | generated | `id:kAiZHRdIn.js` |  |  |  | ● |  |  |  |  |
| Couple's names | generated | `id:zvIaNCbKi.js` |  | ● |  |  |  |  |  |  |
| Couple's names 2 | generated | `id:kDFG8xPG9.js` |  |  |  | ● |  |  |  |  |
| Couple's names 2 | generated | `id:A0vD4GNIg.js` |  |  |  |  | ● |  |  |  |
| Couple's names 3 | generated | `id:I34x2gSub.js` | ● |  |  |  |  |  |  |  |
| Couple's names 3 | generated | `id:k93GxDdn1.js` |  |  | ● |  |  |  |  |  |
| Couple's names 4 | generated | `id:waLOL4EMC.js` |  |  |  |  |  |  |  | ● |
| Event Card | generated | `id:vdZO2iG_9.js` |  |  |  |  |  | ● |  |  |
| Event Card | generated | `id:aK3fHxEtT.js` |  |  |  |  |  |  | ● |  |
| Event Card 2 | generated | `id:qwfLMyoac.js` |  |  |  |  | ● |  |  |  |
| Event Card 2 | generated | `id:jd8hscT2D.js` |  |  |  |  |  |  |  | ● |
| Event Card 4 | generated | `id:bhMr0UrCJ.js` |  |  |  | ● |  |  |  |  |
| Family message | generated | `id:XAS76Wlzw.js` |  | ● |  |  |  |  |  |  |
| Family message | generated | `id:ewDP9LSUQ.js` |  |  |  |  | ● |  |  |  |
| Family message 2 | generated | `id:twZVr7RBe.js` |  |  |  | ● |  |  |  |  |
| Family names | generated | `id:UdyaGDSE3.js` |  |  |  | ● |  |  |  |  |
| Family names | generated | `id:g8IzCUhnO.js` |  |  |  |  | ● |  |  |  |
| Family names | generated | `id:DtOkRSoak.js` |  |  |  |  |  |  | ● |  |
| Family names 2 | generated | `id:ZtWvFM0rV.js` |  |  |  |  | ● |  |  |  |
| Family names 2 | generated | `id:sFD5X5Hsy.js` |  |  |  |  |  | ● |  |  |
| Groom's family names | generated | `id:BclWdeL5p.js` |  | ● |  |  |  |  |  |  |
| Join us | generated | `id:H6x490qUt.js` |  |  |  |  |  |  | ● |  |
| Join us 2 | generated | `id:e3redO9RH.js` |  |  |  | ● |  |  |  |  |
| Mantra | generated | `id:fJW8kJ0eZ.js` |  |  |  |  | ● |  |  |  |
| Mantra 3 | generated | `id:J_V2gm_ky.js` |  |  |  | ● |  |  |  |  |
| Mirror 2 | generated | `id:xzrcXWIRo.js` |  |  |  | ● |  |  |  |  |
| Names | generated | `id:WWcA4xoYs.js` |  |  |  |  |  | ● |  |  |
| Names | generated | `id:RRPdHuubF.js` |  |  |  |  |  |  | ● |  |
| Parent's names | generated | `id:ne2YdLMMv.js` |  |  |  | ● |  |  |  |  |
| ParticlesBackground | code | `id:ParticlesBackground_1.js` |  |  |  | ● |  |  |  |  |
| Pendant | generated | `id:EbleDXkVB.js` |  |  |  |  | ● |  |  |  |
| Thing to know - Info | generated | `id:JzSnxiEfg.js` |  |  |  |  | ● |  |  |  |
| Thing to know - Info 2 | generated | `id:ClhOBRucY.js` |  |  |  | ● |  |  |  |  |
| WhatsApp link | generated | `id:lvb3P08z7.js` | ● |  |  |  |  |  |  |  |
| sharedStyle | generated | `id:rwZOO6yQ4.js` |  |  |  | ● |  |  |  |  |
| sharedStyle | generated | `id:Yt_9XCLfK.js` |  |  |  |  | ● |  |  |  |
| sharedStyle | generated | `id:IV16t0P77.js` |  |  |  |  |  |  |  | ● |
| sharedStyle1 | generated | `id:rq8ScqC49.js` |  |  |  |  |  |  | ● |  |
| withoutFramerUI | code | `id:Combines.js` |  |  |  |  | ● |  |  |  |

### Code components (sources saved)

- `AnimatedLiquidBackground_Prod.js` — used by ayodhya
- `Audio.js` — used by ayodhya, beach, city, city-2, city-3, laavan, mountain
- `Badge.js` — used by beach, city, city-2, laavan, mountain, savethedate-city2
- `Combined.js` — used by ayodhya, beach, city, city-2, city-3, laavan, savethedate-city2
- `Combines.js` — used by mountain
- `Countdown.js` — used by ayodhya, beach, city, city-2, city-3, laavan, mountain
- `ParticlesBackground_1.js` — used by city-3
- `SlideShow.js` — used by ayodhya, beach, city, city-2, city-3, laavan, mountain
- `SmoothScroll_Prod.js` — used by ayodhya, beach, city, city-2, laavan, mountain, savethedate-city2

## Site route map (from `script_main.mjs`)

- 14 demo routes: `/demos/ayodhya`, `/demos/beach`, `/demos/city`, `/demos/city-2`, `/demos/city-3`, `/demos/laavan`, `/demos/meenaya`, `/demos/meenaya-2`, `/demos/mountain`, `/demos/raabta`, `/demos/raabta-2`, `/demos/savethedate-city2`, `/demos/thalassa`, `/demos/whimsical`
- 14 product-card routes: `/product-cards/product-card-ayodhya`, `/product-cards/product-card-beach`, `/product-cards/product-card-city`, `/product-cards/product-card-city-2`, `/product-cards/product-card-city-3`, `/product-cards/product-card-laavan`, `/product-cards/product-card-meenaya`, `/product-cards/product-card-meenaya-2`, `/product-cards/product-card-mountain`, `/product-cards/product-card-raabta`, `/product-cards/product-card-raabta-2`, `/product-cards/product-card-save-the-date-city-2`, `/product-cards/product-card-thalassa`, `/product-cards/product-card-whimsical`
- Other routes: `/`, `/about-page`, `/blogs/10-reasons-to-choose-missing-piece-over-whatsapp-invites-and-printed-wedding-cards`, `/blogs/blog`, `/blogs/why-modern-couples-are-choosing-missing-piece-instead-of-traditional-invitations`, `/contact-us`, `/privacy-policy`, `/refund-policy`, `/templates`, `/terms`
- **Unassigned template slugs**: none — all 14 demos are covered by Agent A (8) + Agent B (6).

## Template families (from shared Framer modules + identical layer structures)

| family | templates | what is shared |
|---|---|---|
| **City family** | city-3 (origin) → city → city-2 → savethedate-city2 | Mughal/Rajasthani palace art direction, colour-band sections joined by "breaker" props (vintage cars in City/City 2, galleon in City 3), CTA ring buttons, Mirror + Slideshow, Event Card `WI5oxQl6s` (also used by Ayodhya; City 3 and Save-the-date use forks), same demo copy (Abhishek & Kanika, #abkan). City 2's car drive-in/drive-away is reused verbatim by Save the date. |
| **Lantern / window-display family** | beach → laavan (Sikh re-skin); lantern system also in city | 50–64 `Lantern` layers each with on-load spring rise + parallax 30–70%; lower page = Ayodhya-style `Window display` room → `The wall` message + 3-up Slideshow → shell `WhatsApp link` medallion → `Moon` Instagram CTA. |
| **Ayodhya** | ayodhya | shares the window-display/wall/WhatsApp-medallion structure with Beach, plus a WebGL warp-shader aurora (Animated Gradient Background) and the paper-in-envelope sticky map card. |
| **Mountain** | mountain | papercraft planes with idle loops (no parallax), rotating gold CTA medallions (`CTA`, `CTA 2`, `CTA 3` with scroll rotation 1002° → 0), `Pendant` photo frame with Slideshow. |

## Reusable component kit for a rebuild (build once, theme per template)

1. **Page shell**: Lenis smooth scroll (duration = Framer intensity/10: 1.0 for most, **3.0 for Mountain**), section bands with full-bleed image fills, Phone/Tablet/Desktop breakpoints (809.98 / 1199.98).
2. **Sticky overlay anchors** (1px-tall sticky frames): MusicToggle, BuyPill (demo), Watermark (demo).
3. **MusicToggle** — Framer Audio: round coloured button, play/pause SVG, `<audio loop preload=metadata>`, scale-pulse loop 1→1.1 (spring 1s, bounce .15, mirror).
4. **Hero kit** — CoupleNames (caps, “weds”), on-load spring appear, parallax layers, optional particle canvas (City 3 petals) / shader (Ayodhya) / car drive-in (City 2, Save the date) / lanterns (City, Beach, Laavan) / papercraft loops (Mountain).
5. **Invite block** — Mantra (Gotu; Gurmukhi needs a proper font), deity image, FamilyNames (blessing + grandparents + parents), "INVITE", JoinUs line, BrideGroom script names, FamilyNames 2 (relation + parents), "On the following events".
6. **EventCard** — variants Desktop/Phone/Tablet; props Event, Date, Time, Venue, Location (map link), Cover/Image; arched or oval image frame.
7. **CTA block** — title + "Click …" subtitle + link; three looks: concentric **RingButton** (rotate 360/scale 1.1 tween loop — City family), **rotating medallion** (scroll-linked rotation — Ayodhya WhatsApp link 580°, Mountain 1002°), **sunburst / shell / moon** illustrations (Beach/Laavan).
8. **Gallery** — Framer Slideshow inside a frame component (Mirror, Pendant) or 3-up strip (Ayodhya/Beach/Laavan): autoplay 2–3s, spring stiffness 200 / damping 40, dots, optional arrows/drag.
9. **ThingToKnow** tile — icon/title/info (Hashtag, Weather, Staff, Parking).
10. **MessageBlock** (couple's message / family message), **Countdown** (Benjamin den Boer component; D/H/M labels; shows `00:00:00:00` after the date).

## Notable findings

- **Framer publishes sourcemaps**: every page/component's generated source (readable JSX with exact animation constants, property-control titles and the demo values) was recoverable from `*.mjs.map` → saved under each template's `../framer-source/src/`. All `rebuild/*` data is derived from these sources, then cross-checked against the live DOM (geometry, computed styles, scroll sampling).
- **Ayodhya's phone Buy button sells Mountain**: a Phone-breakpoint override sets its link to `rzp.io/rzp/mountain` (desktop uses `rzp.io/rzp/ayodhyaa`).
- **Dormant geo-pricing**: Mountain, Beach and Save-the-date pass a 45-country local-currency price table (e.g. "US, 44, USD", "GB, 31, GBP"; 1999-based for Save the date) to the Buy button, but the current Floating-button component no longer consumes it.
- **Save the date costs INR 1999** (all others INR 3999); its product-card slug differs from its demo slug.
- City 2's map CTA links to a typo domain (`missingpiecevites.com`); Save the date ships the typo "FOLLWING"; Laavan's Khanda image layer is still named "Ganesha ji" and its Gurmukhi mantra renders in a Devanagari-only font (Gotu).
