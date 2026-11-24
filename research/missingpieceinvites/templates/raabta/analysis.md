# Raabta — design / UX teardown

Sources: `screenshots/*-contact-sheet.jpg`, `screenshots/demo-mobile-intro*.png` + `demo-mobile-recording.webm`, `screenshots/demo-mobile-segments/*.png`, `raw/demo.rendered.html`, `raw/layers-*.json`, `rebuild/*` (layer-tree, animations, Part B of rebuild-spec), `../../framer-source/bKXkkad3R11VPbbI_CQgPGqCpAB9TMZPsedP0zkIb_Q.CJ6koNBh.mjs` (page component), `meta.json`, `content.md`.

## What it is
Painterly "Rajasthani night of sky lanterns" invite for a **Muslim wedding** (product card: "Perfect for Muslim weddings, Easy to edit, share, and make uniquely yours."; page title "Raabta – Muslim Wedding Invitation Website Template"). Demo couple Imran & Zoya, six events (Mehendi, Manjha, Sangeet, Engagement, Nikah, Walima) at Atlantis The Royal / Jumeirah Burj Al Arab, Dubai, 9–17 March 2026. Opens with a Bismillah line (Arabic + transliteration). Price **INR 3999** (the Buy component's layer is still named `₹ 5999`, and a `Buy button - 1999` variant exists in its module). Checkout = Razorpay payment page **https://rzp.io/rzp/raabta**.

## Section-by-section (mobile 390px: 14,003px tall — tablet 12,969px, desktop 12,929px)
1. **Hero + Invite + Events + Map CTA** (`Section 1`, 6,583px mobile / 6,288px desktop) — a brush-stroke blue night sky (`Sky`) filled with ~43 glowing orange sky-lantern PNGs (one lantern image reused, in 6 rows of `Lantern stack`s with `hard-light` blend) around "IMRAN / WEDS / ZOYA" (cream Cormorant caps). Below: a sandstone *chhatri* (domed pavilion) whose wooden balcony frames the couple, then a Rajput courtyard (scalloped arches, potted flowers, stone fountain) that turns into a long teal runner — all one tall strip PNG (layer `Tomb`). On the runner: Bismillah (`بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْم` / "Bismillahir Rahmanir Raheem"), "With the heavenly blessings of / Mrs. Fatima Begum & Mr. Zafar Ahmed / —— / Mrs. Shabana Khan & Mr. Rehan Malik", big "INVITE", "You to join us in the wedding celebrations of", "Imran & Zoya", "Daughter of / Mrs. Nida Khan & Mr. Arshad Hussain", "On the following events". Then 6 **Event cards** on the teal damask: a pale-green arched panel (component prop `cover`, the same image on every card) with magnolia sprigs top-right and bottom-left; event name (Aboreto caps, teal), date / venue / time and an underlined "See the route". Finally the **map CTA** ("SEE THE ROUTE" + "Click to open the map" + a spinning ring), sticky while a 300px spacer scrolls under it.
2. **Meet the bride and groom + RSVP** (`Section 2`, 2,781 / 3,252px, lilac textured paper) — a teal vintage Mercedes (`Vintage car`) straddles the seam into this band; "MEET THE / BRIDE AND GROOM" (Aboreto), couple message (Yaldevi); a **SlideShow** of 6 pre-wedding photos inside a cream carved-plaster frame (autoplay 2 s, dots + arrows); then "PLEASE / RSVP" + "Click to message on WhatsApp" + ring → `wa.me/91XXXXXXXXXX` (no form).
3. **Things to know + Instagram CTA** (`Section 3`, 3,363 / 2,153px, olive-green damask) — a black 1930s car breaker on the seam; "THINGS TO KNOW" + intro; 4 tiles with thin line icons: Hashtag (#abkan), Weather (sunny, 28°), Staff (hotel "Bhola Bhawan"), Parking (valet); then "FOLLOW / THE / ACTION" + "Click to open our Instagram page" + ring (links to `https://missingpieceinvites.com/`, not Instagram).
4. **Footer** (1,268 / 1,229px) — a teal convertible breaker; dark starry night sky with an illuminated palace along the bottom; "The countdown begins" + countdown (target 10 Mar 2026, so it now reads `00:00:00:00`) in amber; closing line ("Our families are excited…") and "© Missing Piece 2025".

No video, no embedded map (the page's only `<iframe>` is Framer's hidden `__framer-editorbar`), no form, no per-family pages visible in the demo.

## Visual style
- Painted-illustration collage on textured paper: brush-stroke sky, glowing lanterns, sandstone architecture, then flat textured colour bands (teal damask → lilac → olive damask → night sky). Section bands are full-bleed background PNGs; each seam is covered by a photoreal **vintage car** cut-out (3 different cars) — memorable, but unrelated to the rest of the art.
- Type: **Cormorant** (hero names caps, "Zoya", event details), **Cormorant Upright** (invite lines, "Imran &", countdown, footer), **Cormorant Infant** ("INVITE"), **Aboreto** (caps display: event names, section titles, CTA titles), **Yaldevi** (paragraphs, CTA subtitles, things-to-know text), **Gotu** (the Bismillah line — Gotu is a Devanagari/Latin family, so the Arabic glyphs most likely render in a fallback font), **Manrope** (Buy pill).
- Palette (computed): cream `#f3ecba` (hero + invite on blue/teal), teal `#45a086` (event-card text), lavender `#e6d3ff` computed on the "See the route" link container (renders teal + underlined in screenshots), pale olive `#dcdda6` / `#dadca3` (map CTA), blush white `#fbede2` (lilac band), olive `#696b36` (things to know + Instagram CTA), amber `#e79300` (footer/countdown); music button orange `rgb(248,104,0)`. Screenshot-dominant: `#50967b` teal, `#bcc16c` olive, `#d1adcc` lilac, `#1e3442` night blue.

## Motion
- **On load** (SSR appear, all breakpoints): all lantern layers (58 appear entries: the ~43 visible lantern PNGs plus 13–14 empty `Lantern` shapes) rise and swing into place — each from `y +100…+900, rotate −20…+30°` to its resting tilt (`rotate −16…+21°`), spring 5.2 s, bounce 0.2; the three hero name lines rise from `y 400` with `rotate 12° / 15° / −10°` (5.2 s); the `Tomb` strip slides up from `y 400` (spring 5.6 s, bounce 0; the layer only exists in the Phone variant); event cards fade in from opacity 0.001 (spring 0.4 s).
- **Parallax** (60 effects): every lantern has its own Framer parallax `speed` 30–70; the sky and the names block use 70 → lanterns drift at different rates while scrolling (the main depth effect).
- **Ambient loops**: the CTA rings (`Ellipse 2`) loop `rotate 0→360, scale 1→1.1` 1 s linear mirror; music toggle pulses `scale 1.1` (spring 1 s, bounce .15, mirror). Nothing else loops (lanterns do not bob).
- **Scroll-linked**: CTA blocks are `position: sticky` and translate down while their target scrolls: map CTA `y 0→80`, RSVP `y 0→600`, Instagram `y 0→700` (`onScrollTarget`).
- **Appear on view**: Buy pill fades in (spring 3 s); watermark pills fade (1 s).
- **Smooth scroll**: Lenis via `SmoothScroll_Prod` — intensity **20 on Phone (→ duration 2 s)**, 10 on Tablet/Desktop (→ 1 s).
- Music: Framer Audio, autoplay + loop, volume 100.
- SlideShow: spring(stiffness 200, damping 40), arrows tap-scale 0.9.
- Cold load (`demo-mobile-intro-nav-*`): white page with only the orange music toggle for ~4 s (≈23 MB of images), at ~6 s sky + lanterns are in and the names are still swinging up; settled by ~8 s. No designed curtain/envelope opening.

## Personalization slots
Couple names (hero + invite), two "blessings/host" name pairs, bride's parents, 6 events (Framer Event Card props exactly: `event, date, venue, time, location, cover`), map URL, story message, 6 gallery photos, RSVP WhatsApp number, 4 things-to-know tiles, Instagram URL, countdown date, music file, closing line; the Bismillah line is an editable text inside a `Blessing of` component. See `rebuild/template-data.json`.

## Mobile vs desktop
Separate Phone and Desktop/Tablet layer variants. Desktop replaces the separate `Sky` + `Tomb` layers with one composite background (`uBiouh876wupNLU2FX6v6If8tHQ.png`, 1440×6288) but keeps all lanterns as live layers; names grow to 100 px (hero) / 150 px (invite); events become a 2-column grid (3 rows, cards 295×377); things-to-know becomes a 4-up row; the SlideShow frame grows to 691×1035; Buy pill + music toggle move to the top-right (pill at 1094,27; toggle under it) instead of bottom-centre / bottom-right. Breakpoints: Phone ≤809.98, Tablet 810–1199.98, Desktop ≥1200.

## CTAs / commerce
- Sticky **Buy Now · INR 3999** pill → `https://rzp.io/rzp/raabta` (demo only).
- Product card `/product-cards/product-card-raabta`: name, INR 3999, description, Demo button, the shared feature list (step-by-step tutorial, custom invite pages per family/event subset, pre-wedding highlight, instant edits, RSVP via WhatsApp/Google Forms, Google Maps, Instagram, elder-friendly, information section, animations, responsive, music upload) and FAQ — whose "What's included" answer still lists "God Motif: Lord Ganesha motif with an editable mantra option" (copy from the Hindu templates).

## Strengths
- Strong, warm opening image (lantern-filled sky + couple in a chhatri); the lantern rise-in + per-lantern parallax give real depth with plain 2D layers.
- Culturally appropriate Muslim framing (Bismillah, Nikah/Walima events) and a clear linear story (blessings → invite → events → route → us → RSVP → info → countdown).
- Big centred CTAs; event cards are readable single-column on phones.

## Weaknesses
- Slow first paint: ~4 s of blank white on a cold mobile load; one 5.2 MB strip (`Tomb`, 1151×10259) plus a 2.3 MB section PNG.
- Low contrast: teal 17 px text on pale-green cards, olive on olive damask, small Yaldevi 12–15 px body.
- Placeholder/broken links: map CTA → `https://missingpiecevites.com/` (misspelt domain), "Instagram" CTA → the shop's homepage, WhatsApp `91XXXXXXXXXX`; per-event "See the route" has no URL (`location` prop unset); countdown stuck at zero after the date.
- Copy leftovers: "Bhola Bhawan", "Mangni", "Manjha"; layer names `ॐ श्री गणेशाय नम`, `Smt. Sita Devi & Sm. Om Puri`, `Aaditya`, `Veera`, `#BadriKiDulhania`, `roka` (cloned from a Hindu template).
- Vintage cars as section breakers have no narrative link to the theme; the Arabic Bismillah is set in a Devanagari font.
- Five stacked watermark layers + the "Trans" veil (demo-only) complicate the DOM; 106 `<img>` elements.
