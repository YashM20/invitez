# Whimsical — design / UX teardown

Sources: `screenshots/*-contact-sheet.jpg`, `screenshots/demo-*-intro*.png` + `demo-*-recording.webm`, `raw/demo.rendered.html`, `raw/layers-*.json`, `rebuild/*`, `meta.json`, `content.md`.

## What it is
Fairytale "paper-cut storybook" invite for a **Christian / Western wedding** (product card: "Perfect for Christian weddings, Easy to edit, share, and make uniquely yours."). Demo couple Joshua & Vanessa, events at Villa Bella Rose, Lake Como, Italy (March 2026). Price **INR 3999** (the Buy component's layer is still named `₹ 5999` and a `Buy button - 1999` variant exists in its module). Checkout = Razorpay payment page **https://rzp.io/rzp/whimsical**.

## Section-by-section (mobile 390px: 12,152px tall — tablet 10,947px, desktop 10,755px)
1. **Hero** (`Section 1`, 1408px mobile / 2785px desktop) — deep-blue textured night sky with gold eight-point stars; "Joshua / weds / Vanessa" in gold Cormorant; a gilded paper leaf arch frames a hot-air balloon carrying a shoe and a castle on clouds; gold paper strips run down both edges; below, a diamond-ring waterfall + kneeling proposal vignette, two fairies (Angels) and flower borders. ~21 separate PNG layers, nearly all with ambient loops.
2. **Invite + Events** (`Section 2`, teal damask) — groom's parents "Mr. and Mrs. Thomas and Mary / Request the honor of your presence / At the marriage of their son" → large script "Joshua & Vanessa" → "Daughter of Mr. and Mrs. Mirko Rastovic" → "On the following events" → 5 **Event cards** (Welcome Party, Opera Night, Ceremony, Cocktail, Reception): arched illustrated couple portrait per event, name, date, venue, time, dress code (Black-Tie), "See the route". Mobile: 1 column; desktop: 3 + 2 grid.
3. **See the route** (`Section 3`, mint damask) — big circular **Ring CTA** (scalloped rings that spin) with a diamond-ring icon → map link.
4. **Meet the Bride & Groom** — hearts icon, "MEET THE / Bride & Groom", couple message, then a **SlideShow** of 4 pre-wedding photos in an oval inside a cobalt baroque frame (autoplay 2 s, dots + arrows).
5. **RSVP** (`Section 4`, purple rose damask) — Ring CTA "Looking forward to see you / Click the link to RSVP" → `wa.me/91XXXXXXXXXX` (no form).
6. **Things to know** — title + intro + 4 tiles with line icons: Instagram handles, Weather, Attire (pool-party change of clothes), Parking (valet).
7. **Footer** (pale-yellow damask) — Ring CTA "Follow the action" → Instagram; "The countdown begins" + countdown (target 10 Mar 2026, so it now reads `00:00:00:00`); closing line ("Mittal family is excited…" — leftover copy from another template) and "© Missing Piece 2025".

No video, no embedded map, no form, no per-family pages visible in the demo.

## Visual style
- Painterly paper-cut collage: everything is layered transparent PNG illustration (textured paper, gold-foil look, soft drop shadows) — 2.5D depth without WebGL.
- Each section is a different colour band with a scalloped/arched top edge baked into its background PNG: night blue → teal → mint → purple → pale yellow. The page body has a `#022938 → #88b2a0` gradient that only shows between bands.
- Type: all Cormorant family — **Cormorant Upright** (display: names, CTA titles, countdown), **Cormorant Infant** (event names, section titles), **Cormorant** (details/body), **Cormorant Unicase** ("weds"). UI chrome (Buy pill) in **Manrope**.
- Palette: gold `#ac9545` (primary text on dark), navy `#0c4860` (text on mint), cream `#f6e1bb` (text on purple), violet `#44139b` (footer), lavender link `#e6d3ff`; music button gold `rgba(171,149,70,.9)`.

## Motion
- **On load** (SSR appear, mostly Phone-only): castle, balloon, trees and leaves fly/drop into place with Framer springs (`bounce .2`, 2.5–6 s).
- **Ambient loops** everywhere (mirror): castle drifts sideways 84 px / 5 s, balloon floats, moon rocks 10°, hills bob, trees sway, leaves breathe.
- **Scroll-linked**: the three Ring CTAs' outer rings rotate (scroll transform `rotate 1002°→0`) on top of a 10 s spin loop.
- **Appear on view**: Buy pill fades in (spring 3 s); watermark pill fades (1 s).
- **Smooth scroll**: Lenis via `SmoothScroll_Prod` (intensity 30 → 3 s duration; 10 on tablet).
- Music: Framer Audio component, autoplay + loop, 40 px gold round toggle that pulses (scale 1.1 loop).
- SlideShow: spring(stiffness 200, damping 40) slide transitions, tap-scale 0.9 on arrows.
- Cold load: navy screen → star texture → layers pop in over ~2–3 s (see `demo-mobile-intro-nav-*` frames); no designed "envelope/curtain" opening.

## Personalization slots
Couple names (×2 places), both families' lines, events (name/date/venue/time/attire/map link/image — the Framer Event component exposes exactly `event, date, location, venue, attire, image`), map URL, story message, 4 gallery photos, RSVP WhatsApp number, 4 things-to-know tiles, Instagram URL, countdown date, music file, closing line. See `rebuild/template-data.json`.

## Mobile vs desktop
Separate Phone and Desktop/Tablet layer variants (SSR emits both inside `ssr-variant hidden-*` wrappers). Desktop reflows events into a 3+2 grid, things-to-know into a 4-up row, enlarges names to 150 px, and moves the Buy pill + music toggle to the top-right instead of bottom-centre / bottom-right. Hero art is the same layer set re-positioned (desktop hero ~2× taller).

## CTAs / commerce
- Sticky **Buy Now · INR 3999** pill → `https://rzp.io/rzp/whimsical` (demo only).
- Product card `/product-cards/product-card-whimsical`: name, INR 3999, description, Demo button, feature list (step-by-step tutorial, custom invite pages per family/event subset, pre-wedding highlight, instant edits, RSVP via WhatsApp/Google Forms, Google Maps, Instagram, elder-friendly, info section, animations, responsive, music upload).

## Strengths
- Distinctive, cohesive illustrated world; lots of depth from cheap 2D layering + gentle loops.
- Clear linear story (who → when/where → route → us → RSVP → info → countdown).
- Big tap targets (ring CTAs are ~300 px circles on mobile).

## Weaknesses
- Heavy: ~92 images / ~50 MB of PNGs; hero needs ~20 large PNGs before it looks right (cold load shows empty navy for ~2 s).
- Low contrast in places (gold 14 px event details on teal).
- Copy leftovers (Mittal family, "Italye", layer names from a Hindu template), placeholder links, countdown stuck at zero after the date.
- 3-second Lenis smoothing feels laggy; autoplay audio is blocked by most mobile browsers until a tap.
- Five stacked watermark layers + "Trans" veil complicate the DOM (demo-only).
