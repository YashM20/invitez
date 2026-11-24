# Beach — design / UX teardown

Sources: `screenshots/*-contact-sheet.jpg`, hero frames + `demo-*-intro.webm`, `raw/demo.rendered*.html`, `raw/_extract.json`, `meta.json`, `rebuild/*` (Framer page source from the public sourcemap).

## What it is
A Goa beach / sunset wedding (Taj Exotica Resort, Goa). Product card: "Perfect for beach, Indian-Hindu weddings." **INR 3999** (hidden `₹ 5999` strike variant). Checkout **https://rzp.io/rzp/beach**. Structurally a **hybrid of City (lantern hero) and Ayodhya (window-display / message wall / medallion lower half)**; Laavan is a Sikh re-skin of this exact page.

## Section-by-section (mobile 14,920px; desktop 11,768px)
1. **Hero** (`Section 1 › Structure`) — oil-painted sunset sea, pink-orange sky packed with glowing **sky lanterns**; "ABHISHEK / WEDS / KANIKA" in cream caps; next screen: a lantern-lit aisle with the bride's long pink train walking towards the groom.
2. **Invite** (violet hand-painted wave texture) — "ॐ श्री गणेशाय नम", white Ganesha, blessings, parents, "INVITE", script names, "Daughter of …", "On the following events".
3. **Events** — Mehendi, Haldi, Cocktail, Pre-wedding, Shaadi, Reception (Taj Exotica Goa; one card says JW Mariott Mussoorie — demo inconsistency), each a folk-art couple portrait in a **woven-rattan oval frame with gold palm leaves**; "See the route".
4. **Map CTA** — golden **sunburst** panel "See the route / Click to open the map".
5. **Meet the Bride & Groom** (`Section 2 › Structure` = `Window display`) — teal 3D box/room with clay-sculpture bride & groom on a red cake-stand "mandap", pink/red "Bride & Groom" title.
6. **Message wall** — "A message from the couple" on turquoise waves + **3-up photo Slideshow** (rounded arches, arrows + dots).
7. **RSVP** — a giant teal **seashell** medallion with a pearl WhatsApp button: "Looking forward to see you / Click the link to RSVP".
8. **Things to know** (violet) — Hashtag (#BadriKiDulhania), Weather, Staff (VEGA lodge), Parking with white line icons.
9. **Instagram CTA** (`Moon`) — "Follow the action / Click to open Instagram" on a full-moon disc.
10. **Footer** (`Section 4`) — night sea with a giant diamond ring, then clay figurines of the couple pulling a rope; "Abhishek & Kanika", "The countdown begins / 00:00:00:00", family line, © 2025.

## Visual style
- Sunset/ocean palette: violet `#432b6a`/`#3e2766`, teal `#44a5ad`/`#4fb3b3`, sand/gold `#deba78`, coral `#ae684c`, hot pink accents `#fd3a99`, lavender text `#e6d3ff`.
- Mixed media: oil-paint hero, folk portraits, clay/3D renders (figurines, shell, ring), rattan textures.
- Fonts: Cormorant Upright, Cormorant, Cormorant Infant, Gotu (Devanagari), Manrope (Buy pill).

## Animations / interactions (exact values in `rebuild/animations.json`)
- **64 lanterns**, each with an on-load rise (`y 100–900`, `rotate ±10–30°` → small tilt; spring 5.2s, bounce 0.2) **and** parallax (speed 30–70%) — City's recipe re-coloured.
- `Names` component: parallax 70% + rise (rotate 12–15°, y 400).
- 3-up Slideshow (draggable, autoplay 3s, gap 10, padding 47, arrows + dots, spring 200/40).
- Hot-pink music toggle (`rgba(255,50,153,0.9)`, scale-pulse loop 1→1.1), Smooth Scroll, Countdown, watermark + Buy pill (with the same unused 45-country price-table prop as Mountain).

## Personalization slots
Names ×3 placements (hero caps, invite script, footer), blessings/grandparents/parents/relation, mantra, 6 events (name/date/venue/time/map/portrait), map URL, couple message, 4+ photos, WhatsApp, 4 info tiles, Instagram URL, countdown date, closing line, music.

## Mobile vs desktop
Desktop: 2-column events, info tiles in a row, Slideshow shows 3 slides; window-display rooms scale to the width. Mobile is one item per screen.

## Strengths / weaknesses
- + Strong destination-wedding mood; lantern hero is mesmerising on phones; tactile 3D props.
- − Very busy hero (64 parallax + 64 spring layers); ~26MB images.
- − Demo copy inconsistencies (Mussoorie venue on a Goa template; hashtag from another couple); placeholder map/Instagram links.
