# Meenaya 2 — design / UX teardown

Sources: `screenshots/*-contact-sheet.jpg`, `screenshots/demo-*-intro*.png` + `demo-*-intro.webm`, `raw/demo.rendered.html`, `raw/layers-*.json`, `rebuild/*` (layer-tree, animations, Part B spec), `../../framer-source/*.mjs` (compiled Framer page module), `meta.json`, `content.md`.

## What it is
Second South-Indian (Tamil/Hindu) skin built on the same city/meenaya skeleton (same Framer components and leftover layer names: `Aaditya`, `Veera`, `#BadriKiDulhania`, `Mrs. Lata & Mr. Kishore Kapoor`), but with a completely new art direction: an **antique Indian-painting** look — stone temple gopuram in a flowering garden with a peacock under a sunset-to-day sky with **falling rose petals**, ochre/gold watercolour paper, **gilded baroque oval frames holding ceremony paintings**, a silver baroque photo frame on grey marble, rust-brown leather texture, and **sailing ships** instead of vintage cars. Product card: "Perfect for South-Indian weddings, Easy to edit, share, and make uniquely yours." (demo page title is the generic "Wedding Invitation Templates – Missing Piece"). Demo couple **Vignesh & Nithya** (the invite block spells her "Nithiya"); same Tamil-Brahmin family lines as meenaya; venue "Kaldan Samudhra Palace" instead of Jaipur. Price **INR 3999** (Buy layer named `₹ 5999`). Checkout = Razorpay **https://rzp.io/rzp/meenaya2** (product-card buttons) — but the demo page's sticky Buy pill still links to **https://rzp.io/rzp/meenaaya** (meenaya's checkout; copy-paste bug).

## Section-by-section (mobile 390px: 16,858px tall — tablet 16,128px, desktop 16,064px; includes the shop's own site footer)
1. **Hero + Invite + Events + Map CTA** (`Section 1`, 8,334px mobile / 8,134px desktop) — two stacked sky paintings (`Sky 1` pink/orange sunset, `Sky 2` blue-teal day sky that fades in over it) with "Vignesh / weds / Nithya" in pale-gold Cormorant Infant (stacked on phone, one line on desktop); a canvas particle layer (`DO NOT EDIT | CHANGES IRREVERSIBLE`) drops rose petals over everything; the `Structure` painting (stone gopuram, then a dense flower garden with a peacock, torn-paper edge) rises into place. Then ochre watercolour paper (`Section 1` background) with the invite block in black: Ganesha black line-art → "ॐ श्री गणेशाय नम" (Gotu) → blessings lines → "INVITE" → "You to join us…" → "Vignesh & Nithiya" → "Daughter of / Smt. Parvathi & Shri K. Ramaswamy" → "On the following events" → **6 event cards** (Mehendi, Haldi, Sangeet, Engagement, Muhurtham, Reception): a gilded rococo oval frame ("Cane border") around an oval-cropped **painted ceremony scene** (`Inside`, one per event, antique Indian-painting style), name below in Cormorant Infant 55px, then date / venue / time / "See the route". Then the sticky "SEE THE ROUTE" ring CTA (black ring).
2. **Meet the bride and groom + RSVP** (`Section 2`, grey marble, 2,847 / 3,592px) — a white-sailed ship (`Ship`) sails in across the seam; "MEET THE / BRIDE AND GROOM" + thank-you paragraph (white Yaldevi; mentions the "Mangni"); **SlideShow** of pre-wedding photos (couple in white/cream, rose-petal shower, jasmine garlands) inside an ornate **silver** baroque frame; sticky "PLEASE RSVP / Click to message on WhatsApp" ring CTA (white) → `https://wa.me/91XXXXXXXXXX`.
3. **Things to know + Instagram** (`Section 3`, rust-brown leather texture, 3,363 / 2,363px) — grey/silver sketch ship breaker; "THINGS TO KNOW" + intro + 4 tiles with white line icons: Hashtag (#abkan), Weather, Staff (Bhola Bhawan), Parking; sticky "FOLLOW THE ACTION / Click to open our Instagram page" ring CTA.
4. **Footer** (`Footer`, 983 / 1,424px) — third ship sails into a starry navy night sky; "The countdown begins" + `00:00:00:00` (target 2026-03-10); "Our families are excited…"; "© Missing Piece 2026 / Get your wedding invite from missingpieceinvites.com"; lit stone gopuram at night at the bottom.
5. **Shop site footer** (`Section 7`, white, 1,321px mobile / 542px desktop) — the missingpieceinvites.com marketing footer ("Website Templates for Wedding Invites", help email, Instagram/YouTube, page links, "Invite Your Guests in 10 Minutes! / Choose a template" ad with 3-D couple, "© Not for Re-Sale" on desktop) is rendered **inside the demo**.

No video, no form, no embedded map. No Tamil script — only the Devanagari mantra (rendered "नम", without the visarga of "नमः").

## Visual style
- Antique/heritage look: textured painting rasters (watercolour ochre, marble, leather), gilt and silver rococo frames, painted ceremony miniatures, realistic sailing ships, photographic temple-at-night footer. Screenshot palette: ochre `#c18a3a` 15 %, `#a5712e` 14 %, brown `#624d33` 13 %, `#8d5129` 12 %, grey `#9fa199` 11 %, near-black `#29201e` 9 %.
- Type: same families as meenaya — Cormorant Infant (hero names, "INVITE", event names), Cormorant Upright (invite lines, groom's name, countdown), Cormorant (bride's name, event details), Aboreto (section/CTA titles), Yaldevi (body), Gotu (mantra), Manrope (Buy pill + site footer).
- Colours: hero names pale gold `#dace9d`; everything on ochre is **black** `#000`; text on marble/leather/night is **white**; "See the route" lavender `#e6d3ff` (carried over, very low contrast on ochre); music button hot pink `#ff005e`.

## Motion
- **On load** (SSR appear): `Sky 2` fades `opacity 0→1` over 8.5 s (spring, bounce 0) — the sky shifts from sunset pink to day blue; the three name lines rise from `y 600` with 12°/15°/−10° tilt (spring 5.2 s, bounce 0); `Structure` (temple + garden) rises and shrinks into place from `scale 1.8, y 600` (phone) / `scale 1.5, y 1000` (tablet/desktop), spring 5 s; the petal canvas drops in from `y −710` (6 s).
- **Falling petals**: a canvas code component drawing `assets/images/0TbeToJpZ0axXLhIwO9c4AInc8.png` (rose petal) — `particleCount 60` (30 on phone), `particleSize 4`, `speed .5`, `rotationSpeed 5`, `density 3`, `fadeDuration 1`, transparent background — over the hero/structure (z10 inside `Structure`).
- **Parallax**: only the names (speed 50 → translateY = 0.5 × scrollY).
- **Ships** (3): scroll-linked "layer in view" transform from `scale .6, x +440, y −300` → identity (they sail in from the upper right), plus an endless `rotate 0→1°` rocking loop (1 s, ease `[.44,0,.56,1]`, mirror, paused off-screen).
- **Sticky + scroll-linked CTAs**: map `y 0→770` (phone 700), RSVP `0→600` (phone 850), Instagram `0→1320` (phone 1240); CTA ring pulse `scale 1→1.1` 1 s linear mirror; music button pulse `scale 1.1`.
- **No smooth-scroll component** (no `SmoothScroll_Prod`/Lenis module in this demo) — native scrolling.
- SlideShow: autoplay 2 s, leftward, 1 item, white dots.
- Cold load (`demo-*-intro-nav-*`): white for ~1.5 s, then the names rise in a fallback serif before webfonts arrive; on desktop only the sunset sky had painted by 8 s (temple/garden still missing) — the heavy PNGs (≈43.6 MB of images in the folder) make the first impression slow.

## Personalization slots
Hero names + invite names (two separate components — the demo has them out of sync: "Nithya" vs "Nithiya"), mantra + Ganesha, blessings lines, bride's parents line, 6 event cards **with per-event painting** (`image` prop), map / WhatsApp / Instagram URLs, thank-you paragraph, SlideShow photos (6 slots, 4 unique), 4 info tiles, countdown date, closing + copyright lines, music MP3 (7.4 MB). See `rebuild/template-data.json`.

## Mobile vs desktop
Breakpoints differ from meenaya: Phone `≤809.98`, Tablet `810–1399.98`, **Desktop `≥1400`** (1440 renders desktop; a 1200–1399 laptop gets the tablet layout). Phone and Desktop each have their own sky/structure/section background PNGs (`Sky 1/2`, `Structure`, `Section 1`, `Section 3`, `Footer`). Events: phone 1 column (pitch 738px, card box 577×724), desktop 2 columns of 480×519 with an 80px row gap. Names: three stacked 55px lines on phone, one 80px row on desktop. Things-to-know: phone list, desktop row of 4. Music toggle: 39px pink circle bottom-right on phone; small top-right button on desktop.

## CTAs / commerce
- Sticky **Buy Now · INR 3999** pill → `https://rzp.io/rzp/meenaaya` on the demo (wrong product), product card → `https://rzp.io/rzp/meenaya2`.
- Product card `/product-cards/product-card-meenaya-2`: identical copy/feature list to meenaya (tutorial, family pages, custom pages, pre-wedding highlight, instant edits, links, accessibility, information, animations, God motifs, responsive, music).
- The demo also carries the shop's full site footer (templates link, contact email, social, policy pages).

## Strengths
- Much richer, more "premium heritage" art than meenaya: painted ceremony vignettes restore the per-event imagery, and the gilt/silver frames give each section a distinct material.
- The sunset→day sky crossfade plus falling petals make a memorable, calm opening; ships rocking at the seams add life without clutter.
- Venue and story wording are more South-Indian (Kaldan Samudhra Palace, Muhurtham).

## Weaknesses
- Very heavy: phone `Section 3` leather PNG 1443×11760 / 4.9 MB, desktop `Section 3` 4630×4742 / 5.3 MB, `Structure` 2.7 MB, 7.4 MB MP3; cold load shows white/blank art for several seconds.
- Black 14px event details and 14px lavender "See the route" on mottled ochre are hard to read; white Yaldevi on light-grey marble is also low-contrast.
- Copy inconsistencies: "Nithya" vs "Nithiya", Mehendi "Monday, 4th Feb 2026 · 9pm" while all others are "Friday, March 9th 2026"; leftovers "#abkan", "Bhola Bhawan"; Buy pill links to the other product; generic page title; site marketing footer inside the invite demo; countdown stuck at zero.
- No smooth scroll and no Tamil-script option; mantra without visarga.