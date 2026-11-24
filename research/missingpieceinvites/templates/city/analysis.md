# City — design / UX teardown

Sources: `screenshots/*-contact-sheet.jpg`, hero frames + `demo-*-intro.webm`, `raw/demo.rendered.html`, `raw/_extract.json`, `meta.json`.

## What it is
Rajasthani palace-wedding invite (set at Rambagh, Jaipur) in a painterly, storybook illustration style. Product card: "Perfect for city, Indian-Hindu weddings." Price **INR 3999** (a hidden Framer layer on the Buy-button component is named `₹ 5999`, i.e. a strike-through "was" price variant exists but isn't shown). Checkout = Razorpay payment page **https://rzp.io/rzp/city**.

## Section-by-section (mobile 390px; 15,233px tall — desktop 13,266px)
1. **Hero** (`Section 1 › Content`: Sky, Tomb, Lanterns 1–6) — oil-paint-textured blue sky full of glowing sky lanterns; "ABHISHEK / WEDS / KANIKA" in Cormorant caps; a painted palace *chhatri* with the couple under the arch, then a palace courtyard with fountain. Lantern stacks keep drifting upward as you scroll.
2. **Invite block** (`Invite`) — Ganesha line-art + "ॐ श्री गणेशाय नम" (Gotu, Devanagari) → "With the heavenly blessings of" (grandparents) → parents → big "INVITE" → "You to join us in the wedding celebrations of" → script names "Abhishek & Kanika" → "Daughter of …" → "On the following events". Teal damask background.
3. **Events** (`Events`, 6 × `Event card`) — Mehendi, Haldi, Cocktail, Engagement, Shaadi, Reception. Each card = oval arch-shaped miniature painting of that ceremony inside a cane border with flower clusters; date / venue / time / "See the route" link. Mobile: one card per screen; desktop: 2-column grid (separate `Event Card - Desktop` / `Event Card - Phone` components).
4. **Map CTA** (`CTA - Location`) — "SEE THE ROUTE" / "Click to open the map" + pulsing double-ring button.
5. **Breaker** — vintage-car illustration (blue Mercedes) as transition into the next colour band.
6. **Meet the bride and groom** (`Section 2`, lilac damask) — thank-you paragraph, then a pre-wedding photo **SlideShow** (6 `Wedding shoot` images) inside an ornate cream baroque frame with back/next arrows.
7. **RSVP** (`CTA - RSVP`) — "PLEASE RSVP / Click to message on WhatsApp" + ring button → `https://wa.me/91XXXXXXXXXX` (no form; RSVP is a WhatsApp deep link).
8. **Breaker** — black vintage car.
9. **Things to know** (`Section 3`, olive/chartreuse damask) — 4 info tiles with line icons: Hashtag (#abkan), Weather, Staff (driver/staff stay), Parking. Icon layers are still named "ChatGPT Image Aug 20, 2025…" (AI-generated icons).
10. **Instagram CTA** — "FOLLOW THE ACTION / Click to open our Instagram page" + ring button.
11. **Footer** — teal vintage car drives into a navy night sky; "The countdown begins" + `00:00:00:00` countdown (demo dates are March 2026, now past, so it reads zero); closing line; "© Missing Piece 2025"; night illustration of the lit palace.

No gallery grid, no video, no form, no embedded map iframe.

## Visual style
- Hand-painted Indian-miniature / oil-texture illustration; recurring motifs: lanterns, palace architecture, vintage cars. Each section is a flat colour band with damask texture (sky blue → teal → lilac → olive → navy).
- **Palette** (CSS + screenshot sampling): sky blue `#29639e`, teal `#48a286`, ochre/gold `#9f8540`, brown `#71572e`, lantern yellow `#fecf15`, olive text `#696b36`, cream text `#f3ecba`/`#fbede2`, orange accent `#e79300`.
- **Typography**: Cormorant family (Cormorant / Upright / Infant) for names & headings, Aboreto (caps display) for section titles & event names, Yaldevi for body, Gotu for Devanagari, Manrope only in the Buy pill. Raw HTML declares ~100 woff2 subsets (Framer emits every unicode-range subset).

## Animations / interactions
- **Appear animations**: 63 `data-framer-appear-id` elements; dominant pattern = spring `y: 400 → 0`, bounce 0, duration 5.2–5.6s — lanterns and illustration layers slowly rise into place. A few 0.4s UI ones.
- **Sticky layering / parallax**: 12 `position:sticky` frames — backgrounds and illustrations pin while text scrolls over them (vintage cars overlap colour bands, palace slides up behind the names).
- **Smooth scroll**: `SmoothScroll_Prod` module (Lenis-style).
- **Music**: floating orange round play/pause toggle bottom-right controlling `<audio loop autoplay preload=metadata>` (1.4MB MP3; the layer is literally named "Add your music file").
- **Ring buttons**: concentric `Ellipse 1/2` circles on every CTA (map, RSVP, Instagram).
- **Demo-only overlays**: full-page repeating **"Missingpiece®" watermark** (`Watermark`, `opacity:0` at SSR, fades in ~1.5s after load — compare hero t0 vs t4) and a fixed **"Buy Now | INR 3999"** pill → Razorpay. Neither would be in a purchased copy.

## Personalization slots
Couple names (caps + script versions), grandparents / parents names, "Daughter of" line, mantra line, 6 event cards (name, date, venue, time, map URL, ceremony image), map CTA URL, thank-you paragraph, 6 pre-wedding photos, WhatsApp number, hashtag / weather / staff / parking notes, Instagram URL, countdown target date, closing line, music MP3. The product card adds "custom invite pages" (separate pages per family / per event combination), implying duplicated pages inside the purchased Framer project. Leftover layer names reveal earlier content (`Aaditya`, `Veera`, `#BadriKiDulhania`, "Smt. Sita Devi & Sm. Om Puri", "Mrs. Lata & Mr. Kishore Kapoor") — cloned from a prior design/client invite.

## Mobile vs desktop
Framer breakpoints `max-width:809.98px` / `min-width:810px` (Phone / Tablet / Desktop variants). Desktop: events in a 2×3 grid, things-to-know tiles in a row of 4, shorter page. Mobile is the primary experience (one card per screen, large type). Text content identical.

## Product card page (shared template)
Nav → hero mockup (hand holding a phone showing the hero) with "City | INR 3999 | Perfect for city, Indian-Hindu weddings… | Demo" and "Powered by Framer" → sticky "Things included" list (12 features: tutorial, private per-family pages, custom invite pages, pre-wedding highlight, instant edits, links, accessibility, information, animations, god motifs, responsive, music) → comparison table (Printed vs WhatsApp video vs Missingpiece on cost / editing / touch / updating) → testimonial carousel of real couples → 20+ question FAQ → newsletter subscribe → footer with "Choose a template" promo. JSON-LD `Product` with `Offer` INR 3999 and a promo MP4 (`RTOukjLlTopbH9xChOZ4MMbcOI.mp4`, 8.4MB, downloaded) not visible on the page. Subscribe form carries hidden honeypot inputs (`website`, `company`, `message`…).

## Strengths
- Distinctive commissioned illustration set — far more premium-feeling than stock templates; colour-banded storytelling + sticky parallax works well on phones.
- Practical Indian-wedding guest info (parking, staff stay, weather, hashtag) and one-tap WhatsApp RSVP.
- Elder-friendly large type on mobile.

## Weaknesses
- Heavy: ~29MB of PNG illustrations (single 5.4MB "Tomb" PNG, 4.8MB hero) — Framer CDN resizes, but sources are huge PNGs.
- RSVP is only a WhatsApp link (no headcount capture); map links are placeholders in the demo.
- Countdown shows zeros once the date passes (demo never updated).
- Watermark makes the demo hard to read; leftover layer names show copy-paste production.
