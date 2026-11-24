# Meenaya — design / UX teardown

Sources: `screenshots/*-contact-sheet.jpg`, `screenshots/demo-*-intro*.png` + `demo-*-intro.webm`, `raw/demo.rendered.html`, `raw/layers-*.json`, `rebuild/*` (layer-tree, animations, Part B spec), `../../framer-source/*.mjs` (compiled Framer page module), `meta.json`, `content.md`.

## What it is
South-Indian (Tamil/Hindu) wedding invite (product card: "Perfect for South-Indian weddings, Easy to edit, share, and make uniquely yours."; page title "Meenaya – South Indian Wedding Invitation Website Template"). It is a re-skin of the **city** template: same section skeleton, same Framer components (lantern stacks, Ganesha invite block, oval event cards, ring CTAs, vintage-car breakers, things-to-know, countdown) and even the same layer names (`Tomb`, `Aaditya`, `Veera`, `#BadriKiDulhania`). The Rajasthani palace is swapped for a painted, multi-coloured **Dravidian temple gopuram**. Demo couple **Vishu & Kavya**; families with Tamil-Brahmin names (Parvathi Ammal & Krishnan Iyer, Kamakshi Ammal & Srinivasan Iyer); events include **Muhurtham** and the story mentions the **Nichayathartham** (Tamil engagement), but every venue still reads "Rambagh, Jaipur" (city leftover). Price **INR 3999** (Buy pill layer is still named `₹ 5999`; the Buy component module also has a `Buy button - 1999` variant). Checkout = Razorpay **https://rzp.io/rzp/meenaaya** (note the double "a"; used by both the demo pill and the product card).

## Section-by-section (mobile 390px: 14,216px tall — tablet 12,498px, desktop 12,923px)
1. **Hero + Invite + Events + Map CTA** (`Section 1`, 6,797px mobile / 6,283px desktop) — painted blue→orange sky (`Sky`) full of glowing pink/rainbow sky lanterns (13 `Lantern` layers on mobile, 22 on desktop, all the same PNG) with "VISHU / WEDS / KAVYA" in cream Cormorant caps; one huge PNG (`Tomb`, shown 766×6673 on mobile) carries the gopuram, a pink palace courtyard with a gold fountain and the teal damask band that runs down the rest of the section. Invite block on teal: Ganesha line-art → "ॐ श्री गणेशाय नम" (Gotu, Devanagari) → "With the heavenly blessings of / Smt. Parvathi Ammal & Shri Krishnan Iyer / —— / Smt. Kamakshi Ammal & Shri Srinivasan Iyer" → big "INVITE" → "You to join us in the wedding celebrations of" → "Vishu & Kavya" (70px / 150px desktop) → "Daughter of / Smt. Parvathi & Shri K. Ramaswamy" → "On the following events" → **6 event cards** (Mehendi, Haldi, Sangeet, Engagement, Muhurtham, Reception): plain cream-gold oval ("Cane border" PNG with a dark drop shadow) with two cream flower clusters on the rim; name (Aboreto caps, teal), date, venue, time, "See the route". Unlike city, the ovals hold **no ceremony painting** (the card's `cover` prop is not set). Then the sticky **"SEE THE ROUTE" ring CTA**.
2. **Meet the bride and groom + RSVP** (`Section 2`, lilac damask, 2,781 / 3,252px) — blue Mercedes vintage-car breaker overlapping the band edge; "MEET THE / BRIDE AND GROOM" (Aboreto) + thank-you paragraph (Yaldevi); **SlideShow** of pre-wedding photos (South-Indian couple, groom in white veshti, bride in orange silk) inside a cream baroque frame; sticky "PLEASE RSVP / Click to message on WhatsApp" ring CTA → `https://wa.me/91XXXXXXXXXX`.
3. **Things to know + Instagram** (`Section 3`, olive/chartreuse damask, 3,363 / 2,153px) — black vintage-car breaker; "THINGS TO KNOW" + intro + 4 tiles with thin olive line icons (layer names "ChatGPT Image Aug 20, 2025…"): Hashtag (#abkan), Weather, Staff (Bhola Bhawan hotel), Parking; sticky "FOLLOW THE ACTION / Click to open our Instagram page" ring CTA.
4. **Footer** (navy night, 1,268 / 1,229px) — teal convertible vintage-car breaker; "The countdown begins" + countdown (target 2026-03-10 → shows `00:00:00:00`); "Our families are excited…" + "© Missing Piece 2025"; the lit gopuram again at the bottom on a starry navy sky.

No video, no form, no embedded map, no per-family pages in the demo. No Tamil script anywhere — the only native-script line is the Devanagari mantra (rendered "नम", without the final visarga of "नमः").

## Visual style
- Collage of painted rasters: impasto oil-texture sky, photo-real gopuram with saturated pink/teal/gold sculptures, damask colour bands, cream line-art ornaments, photographic vintage cars. Bands: sky blue → pink courtyard → teal → lilac → olive → navy (screenshot palette `#4a9a81` teal 19 %, `#babf6c` olive 16 %, `#1e3c48` navy 12 %, `#cd9cac` lilac 10 %).
- Type (same set as city): **Cormorant** (hero names caps, event details, bride's name in the invite), **Cormorant Upright** (invite lines, groom's name, countdown), **Cormorant Infant** ("INVITE"), **Aboreto** (event names, section titles, CTA titles), **Yaldevi** (body/CTA subtitles), **Gotu** (Devanagari mantra), **Manrope** (Buy pill only).
- Text colours: cream `#fffdeb` (hero), `#f3ecba` (invite on teal), teal `#45a086` (inside cards), lavender `#e6d3ff` ("See the route"), `#dadca3`/`#dcdda6` (map CTA), `#fbede2` (lilac band), olive `#696b36` (things-to-know/Instagram), orange `#e79300` (footer/countdown). Music button red `#cf2f2a`.

## Motion
- **On load** (SSR appear, all breakpoints): the hero lanterns rise from `y 100–900` with a ±10–30° tilt and settle at a small angle (spring 5.2 s, bounce .2); the three name lines rise from `y 400` with 12°/15°/−10° tilt (5.2 s); the gopuram (`Tomb`, phone layer) rises from `y 400` (spring 5.6 s, bounce 0); event cards fade in (0.4 s).
- **Parallax** (27 layers): lanterns at Framer parallax speeds 30–70 (measured: translateY = scrollY × (1 − speed/100)), sky and names at speed 70 — lanterns hang in the sky at different depths while the temple scrolls past.
- **Sticky + scroll-linked CTAs**: each ring CTA is `position: sticky` and translates down with scroll (`y 0 → 80` desktop / `700` phone for the map CTA; `600`/`850` RSVP; `700`/`1100` Instagram), so it lingers while the next band slides over it.
- **Loops**: CTA outer ring (`Ellipse 2`) pulses `scale 1→1.1` (+ rotate 360°, invisible on a plain circle) 1 s linear mirror; music toggle pulses `scale 1.1` (spring 1 s).
- **Smooth scroll**: `SmoothScroll_Prod` (Lenis) intensity 20 on Phone (→ duration 2 s), 10 on Tablet/Desktop (→ 1 s).
- SlideShow: autoplay every 2 s, leftward, 1 item, white progress dots.
- Cold load (`demo-*-intro-nav-*`): blank white for ~4 s on mobile, then lanterns pop in and rise; desktop shows sky + gopuram + names by 4 s, lanterns by 8 s, Buy pill/watermark by 16 s.

## Personalization slots
Hero names (caps) + invite names, mantra line + Ganesha image, grandparents' blessing lines (2), bride's parents line, 6 event cards (name/date/venue/time; `cover` image + `location` link props exist but are unused in the demo), map / WhatsApp / Instagram URLs, thank-you paragraph, up to 6 SlideShow photos (4 unique in demo), 4 info tiles, countdown date, closing line, music MP3. See `rebuild/template-data.json`.

## Mobile vs desktop
Separate Phone vs Desktop/Tablet layer variants. Phone builds the hero from separate `Sky` + `Tomb` + lantern layers; Desktop/Tablet use one baked background PNG (`Content`, 1386×5741) with lantern stacks (blend `hard-light`) on top and the invite text pushed below the art (1605px top padding). Events: 1 column on phone (card pitch 472px), 2-column grid of 480×400 cards on desktop. Things-to-know: vertical list on phone, 4-up row on desktop. Hero names 51px → 100px. Music toggle: 40px red circle bottom-right on phone; small top-right button on desktop.

## CTAs / commerce
- Sticky **Buy Now · INR 3999** pill → `https://rzp.io/rzp/meenaaya` (demo only).
- Product card `/product-cards/product-card-meenaya`: name, INR 3999, description, Demo button, 12-item "Things included" list (tutorial, private family pages, custom invite pages, pre-wedding highlight, instant edits, links, accessibility, information, animations, **God motifs** "Lord Ganesha motif with space for a sacred mantra", responsive, music), comparison table, testimonials, FAQ, subscribe.

## Strengths
- Strong South-Indian identity from one hero asset (gopuram) with a temple reprise in the footer.
- Lantern parallax gives real depth cheaply; sticky ring CTAs make the three actions hard to miss.
- Large type on phone; practical guest info; one-tap WhatsApp RSVP.

## Weaknesses
- Heavy hero: the phone `Tomb` PNG alone is 6.9 MB (1168×12275), the desktop background 4.5 MB; the template folder holds ~28 MB of images (61 files, incl. product-card assets); mobile cold load is white for ~4 s.
- Event cards are text-only cream ovals — the city template's ceremony paintings were dropped; 17px teal-on-cream detail text and 13px lavender "See the route" on cream are low contrast.
- Copy leftovers: "Rambagh, Jaipur" on every card, "#abkan", "Bhola Bhawan", `Tomb`/`Aaditya`/`Veera` layer names; map CTA links to a typo domain (`missingpiecevites.com`), Instagram CTA to the shop homepage; countdown stuck at zero; "© Missing Piece 2025".
- Mantra rendered without visarga ("नम"); no Tamil-script option.
