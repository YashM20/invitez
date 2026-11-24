# Thalassa — design / UX teardown

Sources: `screenshots/*-contact-sheet.jpg`, `screenshots/demo-mobile-segments/*.png`, `screenshots/demo-*-intro*.png` + `demo-*-intro.webm`, `raw/demo.rendered.html`, `raw/layers-*.json`, `rebuild/*`, `meta.json`, `content.md`, `../../framer-source/JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74.C9szum0o.mjs` (page module).

## What it is
A sunset-beach, **floating sky-lantern** invite for a **Christian / Western wedding** (product card: "Perfect for Christian weddings, Easy to edit, share, and make uniquely yours."). The page title is "Thalassa – Christian Wedding Invitation Website Template". Demo couple Joshua & Vanessa, events at "Villa Bella Rose, Province of Como, Italy". The art is a painterly beach ceremony at sunset with dozens of glowing orange/pink paper lanterns, a deep-purple textured "aisle" that becomes the page background, gold rattan/palm-leaf event frames, a gold sun, a teal sea-shell and a full moon. The look echoes the lantern scene in Disney's *Tangled* (purple, gold sun, floating lanterns). That comparison is ours; the source never says it. Price **INR 3999**. The Buy component's layer is still named `₹ 5999`, and its module `LpQMHSxlP` also has a `Buy button - 1999` variant. The product card checks out through the Razorpay page **https://rzp.io/rzp/thalassa**. The demo page's own sticky "Buy Now" pill links to **https://rzp.io/rzp/meenaaya** instead (see CTAs).

## Section-by-section (mobile 390px: 14,448px tall; tablet 11,642px; desktop 11,429px)
1. **Hero + lantern sky** (part of `Section 1`, mobile y 8 to ~1174; desktop 7 to 1330). One very tall painted background (`Structure`, mobile `QxCj6eoHIK02vQBQC80q9Ed7HsI.png` 693×12592, desktop `025XnvK41fOjF7kG0dgCunVNTcc.png` 1347×4645) shows a pink-orange sunset sky over a blue sea. A groom stands at a flower-pillar altar on the beach, guests sit in rows, and the bride walks down the aisle. Her purple aisle carpet widens into the purple texture behind everything below. On top float **64 lantern PNGs on mobile (57 on desktop)** in rows of `Lanterns` stacks (blend `hard-light`). "JOSHUA / WEDS / VANESSA" is in white Cormorant caps, with letter-spaced "WEDS".
2. **Invite** (`Invite`, mobile 1174 to 2355, desktop 1330 to 2778): on the purple aisle, the groom's parents line "Mr. and Mrs. Thomas and Mary / Request the honor of your presence / At the marriage of their son" leads into a large "Joshua & Vanessa" (Cormorant Upright 70px mobile, 150px desktop). Below are "Daughter of / Mr. and Mrs. Mirko Rastovic" and "On the following events". Lanterns keep drifting down over this block as you scroll (parallax).
3. **Events** (`Events`, mobile 3,890px tall; desktop 1,787px): 5 **Event cards** (Welcome Party, Opera Night, Ceremony, Cocktail, Reception). Each card is an illustrated couple portrait in an arched mask (`Inside`, radius 113.76px). The portrait sits inside an oval gold **rattan/cane ring** (`Cane border`) with two gold palm leaves (`Left/Right gold leaves`) overlapping it. Below come the event name (Cormorant Infant 55px), date, venue, time, attire (Black-Tie) and "See the route". Mobile shows one card per row with a 767px pitch; desktop uses a 2 + 2 + 1 grid of 480×519 cards.
4. **See the route** (`CTA 1 - Location`, 1,067px mobile / 768px desktop): a big gold **sun** PNG carries "See the / route" (Cormorant Upright 120px, purple `#4e3474`), "Click to open the map" and a floral map-pin icon. The pin icon links to a **real Google Maps short link** `https://maps.app.goo.gl/KkbUf2f8FMicTXxDA`.
5. **Meet the Bride & Groom** (`Section 2` → `Window display`, 947px mobile / 1,039px desktop): a 3D teal "shadow-box" window opens onto the sea. Inside is a cake-topper figurine of the couple under a floral arch, standing on a tiered pink/orange cake. Above it sit "MEET THE" (neon yellow `#eeff08`) and a stacked, overlapping "Bride / & / Groom" in pink `#eb3db9`, peach `#ffc581` and red `#ff1100`.
6. **Message + gallery + RSVP** (`The wall`, 1,795px mobile / 1,873px desktop): a teal gradient carries a line-floral pattern at opacity .52. On it are "A message from the couple" plus the couple's paragraph, then a **SlideShow** of 6 pre-wedding photos (slides with an 80px corner radius; 1 visible on phone, 2 on tablet, 3 on desktop; autoplay every 3s). Last comes the **RSVP**: a large teal clam **shell** with "Looking forward to see you / Click the link to RSVP" and a pearl WhatsApp button that links to `wa.me/91XXXXXXXXXX`.
7. **Things to know** (`Section 3`, purple swirl texture; title through tiles = 1,700px mobile / 529px desktop): "Things to know" plus an intro, then 4 tiles with lavender floral line icons: Instagram handles, Weather, Attire (pool-party change of clothes) and Parking (valet). Mobile stacks them vertically with 204px gaps; desktop puts them in a 4-up row.
8. **Follow the action** (`Moon`, 969px mobile / 773px desktop): a full-moon PNG reads "Follow / the action" and "Click to open Instagram". An Instagram icon links to the shop's own Instagram.
9. **Closing names** (`Section 4` → `Window display`, 941px / 1,079px): a second shadow-box window shows a starry night sea. The illustrated couple pulls a giant diamond ring down on a rope. The names "Joshua & Vanessa" in blues/cyan (`#adbaff`, `#00eaff`, `#3fa9ff`) overlap each other on purpose (line-height ≈ 0.3em).
10. **Footer / countdown** (`Footer`, navy line-floral texture, 784px / 603px): "The countdown begins", then the Framer **Countdown** (target `2026-02-04T00:00:00Z`; it now reads `00:00:00:00`). Then the closing line "Our families are excited that you are able to join us…" and "© Missing Piece 2026 / Get your wedding invite from / missingpieceinvites.com" (linked).

The demo has no video, embedded map, form or per-family pages.

## Visual style
- **Raster collage again, but a different construction from Whimsical.** Section 1 is one huge painted background (12,592px tall on mobile). Most depth comes from the many small lantern PNGs (two lantern images: `6tUL6N8p40INoMoTwAhxIStFQEM.png` and `ILYwQmiM0BwCQXyWZOmYDs1das.png`), not from layered scenery. Sections 2 and 4 open with "window display" shadow-box illustrations, which give a theatrical diorama feel.
- Colour story: sunset pink/orange → royal purple (`#3f2967` / `#472e6d` texture) → turquoise (`#54b2b5`) → purple → night navy (`#2a2e5c`). Gold (`#daa752`) appears in the rattan rings, palm leaves and sun.
- Type is all Cormorant: **Cormorant Upright** (display: names, invite lines, CTA titles, countdown), **Cormorant Infant** (event names, "Things to know"), **Cormorant** (hero caps names, details). UI chrome (the Buy pill) uses **Manrope**. Most text is lavender `#e6d2ff`/`#e6d3ff` on purple, white on teal and navy, and purple `#4e3474` on the gold sun and the moon.
- The music toggle is hot pink (`rgba(253,58,153,.9)` on phone, `rgba(255,50,153,.9)` on desktop). It does not match the art and reads as brand chrome.

## Motion
- **On load (SSR appear, all breakpoints, 67 elements):** every lantern and the three hero name lines **rise from below** (`y` +100 to +900px) and straighten from a tilt (`rotate` ±10–30° to a resting −16…+21°). All use a `spring(duration 5.2s, bounce 0.2)`. A handful of lanterns settle at different angles per breakpoint (e.g. `1jz15mb` rests at −13° on phone and 17° on tablet/desktop).
- **Scroll parallax (65 effects in the page):** every lantern, plus the hero names component (`Desktop`, speed 70), has Framer parallax (`speed` 30–70, `adjustPosition false`, offset 0). Sampled transforms confirm `translateY = scrollY × (1 − speed/100)`: speed 40 moves +253px per 422px of scroll. The movement is linear and unbounded, so lanterns drift down through the invite and event cards. They disappear only where `Section 1`'s `overflow: clip` ends at the sun CTA.
- **Appear on view:** the Buy pill fades in (spring 3s, re-triggers each time it enters the viewport). The watermark pills fade in (spring 1s).
- **Loop:** the music toggle pulses `scale 1 → 1.1` (spring 1s, bounce .15 on desktop/tablet, .1 on phone, mirror). There are no other ambient loops; Whimsical had 16.
- **Smooth scroll:** Lenis via `SmoothScroll_Prod`, intensity **20** (a single value) → `duration: 2`. Its wrapper override also injects CSS that hides `#__framer-badge-container`.
- **SlideShow:** `spring(stiffness 200, damping 40, mass 1)`, drag enabled, tap-scale 0.9 on arrows.
- **Cold load:** the page is plain white for about 2.5s; only the pink music button shows, with a *play* icon. Lanterns appear next on a still-white page, on desktop from about 4s and on mobile in the about-8s frame. The 4.6MB background and the white hero names only show up later: by the desktop 8s frame, and not yet in the last mobile frame at 8s. Until the background arrives, the white names are invisible on white. See `demo-*-intro-nav-*.png`. Desktop nav frames were re-recorded out to 16s; frames 8–16s show the finished hero. The early `demo-*-intro-t*.png` frames were taken after load and look the same throughout.

## Personalization slots
- Couple names in 3 places: hero caps "JOSHUA weds VANESSA", invite "Joshua & Vanessa", closing "Joshua & Vanessa".
- Groom's parents, request line, relation line, bride's parents, events intro.
- 5 events. The Framer Event component exposes `event, date, time, venue, location, attire, image`.
- Map URL.
- Story: "MEET THE / Bride & Groom", "A message from the couple" and the message.
- 6 gallery photos.
- RSVP WhatsApp number.
- 4 things-to-know tiles.
- Instagram URL.
- Countdown date.
- Music file.
- Closing line.

See `rebuild/template-data.json`.

## Mobile vs desktop
- Phone, Tablet and Desktop are separate layer variants (SSR emits `ssr-variant hidden-*` wrappers).
- Desktop uses its own, wider hero background (`025Xnv…`), fewer lanterns (57 vs 64) and bigger names: JOSHUA 100px, Joshua/Vanessa 150px, "&" 156px.
- Events go into a 2 + 2 + 1 grid, things-to-know into a 4-up row with 71px icons, and the SlideShow shows 3 slides with side arrows instead of 1 slide with arrows below.
- The Buy pill moves from bottom-centre (sticky top 620, pill at y≈636) to top-right (1154, 27).
- The music toggle moves from a 40px pink circle at bottom-right (321, 639) to a small pink 8px-radius square near the top (≈979, 39).
- Tablet uses a 2-slide SlideShow and its own watermark offsets.

## CTAs / commerce
- Sticky **Buy Now · INR 3999** pill (demo only). It links to **`https://rzp.io/rzp/meenaaya`**, which looks like a copy-paste leftover from the Meenaaya template. The product card's buttons correctly point to `https://rzp.io/rzp/thalassa`.
- The product card `/product-cards/product-card-thalassa` has the name, INR 3999, the description, a Demo button and the same feature list as the other templates. The features are:
  - step-by-step tutorial
  - custom invite pages per family/event subset
  - pre-wedding highlight
  - instant edits
  - RSVP via WhatsApp/Google Forms, Google Maps, Instagram
  - elder-friendly design
  - info section, animations, responsive layout
  - music upload

  Its FAQ answer "What's included" still lists "God Motif: Lord Ganesha motif with an editable mantra option", which does not apply to this Christian template.

## Strengths
- A memorable single idea: dozens of glowing lanterns rise on load, then drift with the scroll over a purple aisle that literally leads from the altar into the invite.
- Fairly cheap motion: on-load springs plus native parallax, with no continuous loops except the music pulse.
- The map CTA uses a real Google Maps link (unlike Whimsical's placeholder).
- Sea motifs are carried through consistently: shell RSVP with a pearl button, moon CTA, ocean shadow boxes.
- The 3-up desktop SlideShow uses the wide screen better than a single framed photo.

## Weaknesses
- **Wrong checkout link on the demo** (`rzp.io/rzp/meenaaya`).
- **Heavy and slow first paint:** 70 images totalling 30.8MB. The Section 1 background alone is 4.6MB, and five event portraits are 1.9–2.5MB each. Guests see a blank white page for 2.5s or more. Names are white on white until the background loads.
- **Text over busy art:** lanterns parallax right over the invite lines and event details (14px Cormorant on texture). The overlapping "Bride & Groom" and closing names, at line-height ~0.3em, are hard to read. The neon yellow/pink/red "MEET THE Bride & Groom" clashes with the palette.
- **Copy and data slips:**
  - "Monday, 4th Feb 2026": 4 Feb 2026 is a Wednesday.
  - "Friday, March 9th 2026": 9 Mar 2026 is a Monday.
  - Four of five events share the same date and time.
  - The countdown is stuck at `00:00:00:00` after the date.
  - "Looking forward to see you" is ungrammatical.
  - Layer names leak copy from a Hindu template (`Aaditya`, `Veera`, `#BadriKiDulhania`, `With the heavenly blessings of Smt. Sita Devi…`, `ChatGPT Image Aug 20, 2025…`). The closing-names layers `Bride` and `Groom` hold Joshua and Vanessa respectively.
- The mobile footer `Content` stack (922px) is taller than the clipped `Footer` (784px).
- Only small icons are links (map pin, WhatsApp pearl, Instagram glyph). The big sun, shell and moon look tappable but are not.
- The music track `sKByii4E0DcSBy2zIyyHTxzCEt8.mp3` is the same file Whimsical uses. Autoplay with sound is blocked until a tap.
- The demo-only DOM is cluttered: six stacked watermark layers, plus a fully transparent 393×852 "Trans" PNG overlay.