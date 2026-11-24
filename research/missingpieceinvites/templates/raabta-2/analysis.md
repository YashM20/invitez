# Raabta 2 — design / UX teardown

Sources: `screenshots/*-contact-sheet.jpg`, `screenshots/demo-*-intro-t*.png`, `screenshots/demo-mobile-segments/*.png`, `raw/demo.rendered.html`, `raw/layers-*.json`, `rebuild/*` (layer-tree, animations, Part B of rebuild-spec), `../../framer-source/Pqtr4a0vPEu7J67HOEeB4XWzKMPUH-_ga6Kg7PUqN4o.Beb9CTO5.mjs` (page component incl. the petal canvas code), `meta.json`, `content.md`.

## What it is
Second Muslim-wedding variant of Raabta with completely new art: a Mughal-miniature / "royal fort" look — sunset sky, sandstone fort with the couple dancing on its rampart, a painted garden with peacock, ochre-washed paper, gilded rococo frames around sepia event illustrations, silver and bronze textured bands with sailing-ship breakers, and **falling rose petals** rendered on a canvas. Same copy skeleton and component set as `raabta` (product card: "Perfect for Muslim weddings, Easy to edit, share, and make uniquely yours."; title "Raabta 2 – Muslim Wedding Invitation Website Template"). Demo couple Naeem & Yalina; six events (Mehendi, Manjha, Sangeet, Engagement, Nikah, Walima) in Goa / Mussoorie, Feb–Mar 2026. Price **INR 3999** (Buy component layer still `₹ 5999`). Checkout = Razorpay **https://rzp.io/rzp/raabta2**.

## Section-by-section (mobile 390px: 15,209px tall — tablet 14,825px, desktop 15,116px)
1. **Hero + Invite + Events + Map CTA** (`Section 1`, 8,185px mobile / 7,973px desktop) — a pink-orange sunset sky (`Sky 1`) cross-fades over 8.5 s into a blue twilight sky with gold stars (`Sky 2`); "Naeem / weds / Yalina" (Cormorant Infant, pale gold) in the sky; a sandstone fort (`Structure`) rises into place with the couple dancing on the round bastion, framed by fruit trees, and continues down into a dense painted flower garden with a peacock (desktop: ~3,250 px of garden). Rose petals drift down over the whole `Structure` (canvas component `DO NOT EDIT | CHANGES IRREVERSIBLE`). Then an ochre watercolour-paper band: Bismillah (`بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْم` / "Bismillahir Rahmanir Rahee" — final "m" missing in the demo copy), "With the heavenly blessings of / Mrs. Fatima Begum & Mr. Zafar Ahmed / —— / Mrs. Shabana Khan & Mr. Rehan Malik", "INVITE", "You to join us in the wedding celebrations of", "Naeem & Yalina", "Daughter of / Mrs. Nida Khan & Mr. Arshad Hussain", "On the following events" (all black). 6 **Event cards**: a gilded rococo oval frame around a per-event sepia miniature painting (e.g. Manjha = women tying threads around the groom), then event name (Cormorant Infant 55px), date / venue / time and underlined "See the route". Then the sticky **map CTA** ("SEE THE ROUTE" + ring).
2. **Meet the bride and groom + RSVP** (`Section 2`, 2,847 / 3,592px, grey stone/silver texture) — a white-sailed, gold-hulled ship sails in across the seam; "MEET THE / BRIDE AND GROOM", couple message (white); **SlideShow** of 6 pre-wedding photos inside an ornate silver mirror frame; "PLEASE / RSVP" + "Click to message on WhatsApp" + ring → `wa.me/91XXXXXXXXXX`.
3. **Things to know + Instagram CTA** (`Section 3`, 3,363 / 2,363px, bronze/rust texture) — silver ship breaker; "THINGS TO KNOW" + intro; 4 tiles with white line icons (Hashtag #abkan, Weather, Staff "Bhola Bhawan", Parking); "FOLLOW / THE / ACTION" + ring → `https://missingpieceinvites.com/`.
4. **Footer** (808 / 1,181px) — gold-hulled ship breaker; night sky over a lamp-lit courtyard with the couple at the centre; "The countdown begins" + countdown (target 10 Mar 2026 → `00:00:00:00`), closing line, "© Missing Piece 2026", "Get your wedding invite from **missingpieceinvites.com**" (link to `https://www.missingpieceinvites.com`).

No video, no embedded map (only `<iframe>` is Framer's hidden editor bar), no form.

## Visual style
- Indian miniature-painting / heritage-palace collage: warm ochre (`#bf8636`, `#ac7025`), umber (`#5f492e`, `#885027`), parchment greys (`#b7ac95`, `#dad5c8`), night `#20181c` (screenshot-dominant). Gilded and silvered photoreal ornaments (rococo ovals, mirror frame) over painted textures.
- Type: same families as raabta — **Cormorant Infant** (hero names, "INVITE", event names), **Cormorant Upright** (invite lines, names, countdown), **Cormorant** ("Yalina", event details), **Aboreto** (section + CTA titles), **Yaldevi** (paragraphs/subtitles), **Gotu** (Bismillah; Devanagari/Latin family, Arabic likely falls back), **Manrope** (Buy pill).
- Text colours (computed): pale gold `#dace9d` (hero names), black `#000000` (invite, events, map CTA on ochre), white `#ffffff` (everything from Section 2 down, incl. countdown); link container `#e6d3ff` computed but "See the route" renders black + underlined (link preset `--framer-link-text-color: #000000`). Music toggle hot pink `rgb(255,0,94)`. Page root background `rgb(35,113,138)` (teal; only visible if an image fails).

## Motion
- **On load** (SSR appear, all breakpoints): `Sky 2` opacity 0.001→1 (spring 8.5 s, bounce 0) = sunset-to-twilight; `Structure` (fort + garden) rises from `y 600, scale 1.8` on Phone / `y 1000, scale 1.5` on Tablet & Desktop (spring 5 s, bounce 0); the three name lines rise from `y 600` with `rotate 12° / 15° / −10°` (spring 5.2 s, bounce 0); the petal canvas container drops from `y −710` (spring 6 s).
- **Falling petals** (custom Framer code component, canvas 2D): 60 particles (Phone override 30), petal PNG `assets/images/0TbeToJpZ0axXLhIwO9c4AInc8.png`, size 4 (drawn 40–80 px, scaled ×0.67 on narrow screens), speed 0.5, density 3, rotation 5 °/s, 1 s fade-in, wind sway, fixed-step physics at 240 Hz, petals recycle to the top. Covers the `Structure` area only (mobile 390×1467, desktop 1440×3088).
- **Parallax**: only the `Couple's names` component (speed 50).
- **Ship breakers** (3): `onInView` transform from `scale 0.6, x +440, y −300` → `scale 1, x 0, y 0` (sail in from the upper right when scrolled into view) + loop `rotate 0→1°` 1 s ease `[0.44,0,0.56,1]` mirror (gentle rocking).
- **Loops**: CTA rings `rotate 360, scale 1.1` 1 s linear mirror; music pulse `scale 1.1` spring 1 s.
- **Scroll-linked** sticky CTAs: map `y 0→770`, RSVP `y 0→600`, Instagram `y 0→700`.
- **Appear on view**: Buy pill (spring 3 s), watermark pills (1 s).
- **No smooth-scroll component** (no `SmoothScroll_Prod`/Lenis module) → native scrolling.
- The captured intro frames (t0–7 s) already show the settled hero with petals drifting; entrance timing comes from the SSR appear table, not from video.

## Personalization slots
Same as raabta: names (hero component `Couple's names` + invite), blessings/host pairs, bride's parents (`Family names 2` component), Bismillah text (`Mantra` component), 6 events — Framer Event Card props `event, date, venue, time, location, image` (here `image` = the per-event painting inside the frame, all 6 different) — map URL, story, 6 gallery photos, WhatsApp, 4 info tiles, Instagram URL, countdown, music, closing line; plus the petal image/count (in the locked component). See `rebuild/template-data.json`.

## Mobile vs desktop
Phone vs "Desktop + Tablet" variants. Breakpoints differ from raabta: **Phone ≤809.98, Tablet 810–1399.98, Desktop ≥1400**. Desktop swaps in wide versions of both skies, the fort/garden (`J2r4aVMfKUOZD2KYdUAFMfBRaw.png` 1440×3248) and the ochre band (`IAX16zUfGQTloBuJOM0fcz3v7k.png`); names 90 px; events in a 2-column grid (frames 398×408); 4-up info row; SlideShow frame 691×1035. The music toggle collapses to a 1px-wide container on desktop and is not visible in the desktop screenshots (it is visible bottom-right on mobile).

## CTAs / commerce
- Sticky **Buy Now · INR 3999** pill → `https://rzp.io/rzp/raabta2` (demo only).
- Footer credit "Get your wedding invite from missingpieceinvites.com" (live link) and "© Missing Piece 2026".
- Product card `/product-cards/product-card-raabta-2`: same feature list and FAQ as raabta (incl. the leftover "Lord Ganesha motif" line).

## Strengths
- Richest art of the pair: the fort hero, gilded event frames with distinct per-event paintings and the silver mirror frame feel premium and specific to a Mughal/Rajput wedding.
- Falling petals add constant, lightweight life to the hero (one canvas instead of dozens of DOM nodes), with a lower count on phones.
- Sunset→twilight cross-fade + fort rise make a cinematic opening; native scroll avoids Lenis lag.
- Fewer DOM images (58 vs 106 in raabta).

## Weaknesses
- Heaviest payload of the pair: 70 images / 41 MB (e.g. desktop `Section 3` PNG 4630×4742, 5.3 MB; mobile `Section 3` 1443×11760, 5.0 MB).
- Very long hero on desktop (fort + ~3k px garden before any text); the invite starts at y≈3,275.
- Copy errors: "Rahmanir Rahee", "JW Mariott", weekday labels that don't match the dates (e.g. "Friday, March 9th 2026" is a Monday), Hindu leftovers ("Bhola Bhawan", "Mangni", layer names `ॐ श्री गणेशाय नम`, `Aaditya`, `Veera`, `#BadriKiDulhania`).
- Placeholder links (map → shop homepage, Instagram → shop homepage, WhatsApp `91XXXXXXXXXX`), event map links empty, countdown stuck at zero; desktop music toggle effectively hidden.
- Petal component is deliberately locked ("DO NOT EDIT | CHANGES IRREVERSIBLE") — customers can't tune it in Framer without risk.
- Black text on mid-ochre and white text on mid-grey stone have only moderate contrast.
