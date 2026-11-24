# Ayodhya — design / UX teardown

Sources: `screenshots/*-contact-sheet.jpg`, hero frames + `demo-*-intro.webm`, `raw/demo.rendered.html`, `raw/_extract.json`, `meta.json`.

## What it is
A dreamy, fantasy "temple-in-the-Himalayas" invite: violet starry sky with green aurora over a glowing temple, folk-art couple portraits, and a pink "jewellery-box" middle act. Product card: "Perfect for Hindu weddings". **INR 3999** (hidden `₹ 5999` strike-price variant on the Buy component). Product-card checkout: **https://rzp.io/rzp/ayodhyaa** (note double "a").
**Bug found:** the demo page's floating Buy pill links to **https://rzp.io/rzp/mountain** — the Mountain template's payment link — so buyers clicking "Buy Now" inside the Ayodhya demo land on the wrong product.

## Section-by-section (mobile 15,822px; desktop 11,676px)
1. **Hero** (`Section 1 › Names`) — "ABHISHEK / WEDS / KANIKA" in cream Cormorant caps over an AI-illustrated scene: lilac galaxy sky, aurora, snow peaks, a lit temple, a flower-lined aisle with guests; next screen zooms to the couple walking away hand in hand (lehenga/sherwani in lavender).
2. **Invite** (`Section 2 › Invite`, deep-purple floral damask) — "ॐ श्री गणेशाय नम" + Ganesha line art, blessings line, parents, "INVITE", script names, "Daughter of …", "On the following events".
3. **Events** (6 cards: Mehendi, Haldi, Cocktail, Pre-Wedding, Shaadi, Reception) — each a vivid Indian-folk/Kalighat-style couple painting in a **gold rococo oval frame with a ribbon bow**; date / venue (JW Marriott, Mussoorie) / time / "See the route". 1-column on mobile, 2-column on desktop.
4. **Map CTA** (`Paper and envelope › Paper CTA`) — a handmade-paper card "CLICK BELOW TO OPEN THE MAP" with a purple location-pin emblem that **slides out of a pink brocade envelope** as you scroll (sticky + transform).
5. **Meet the Bride & Groom** (`Section 3 › Structure › Window display`) — pink 3D "room" with perspective walls; a porcelain **music-box/perfume-bottle** figurine containing the couple, opens/reveals on scroll.
6. **Message + gallery** (`The wall › Message`) — "A message from the couple" paragraph over pink line-art petals, then a pre-wedding photo **SlideShow** (rounded cards, prev/next arrows + dots; desktop shows 4-up strip).
7. **RSVP** (`CTA 2 - WhatsApp`) — scalloped magenta medallion "Looking forward to see you / Click the link to RSVP" with a WhatsApp glyph → `wa.me/91XXXXXXXXXX`.
8. **Things to know** (raspberry texture) — Hashtag (glossy Instagram icon), Weather (sun/cloud), Staff (butler + maid figurines), Parking (vintage car) — 3D/AI-rendered icons.
9. **Instagram CTA** — "FOLLOW THE ACTION" with an ornate turquoise cabinet full of cameras.
10. **Footer** — galaxy/aurora sky, "The countdown begins / 00:00:00:00", then a Pichwai/Gond-style night forest with the couple on a white horse and the temple; small "Get your wedding invite — missingpieceinvites.com" credit link (`Arroww` layer → missingpieceinvites.com).

## Visual style
- AI-generated illustration aesthetic (fantasy temple, porcelain figurines, folk portraits) mixed with textured paper/damask backgrounds. Two acts: **deep purple** (invite/events) → **bubblegum/raspberry pink** (couple, RSVP, info) → galaxy footer.
- Palette: deep violet `#4a2160`-ish damask (CSS bg sample `#9576a5`), cream text `#f3ecba`, plum `#754875`, magenta `#c7508b`/`#e067a3`, raspberry `#8a0045`, gold frames, aurora green; music button neon green `#00ff3c`.
- Fonts: Cormorant Upright (names, headings), Cormorant, Cormorant Infant, Aboreto (caps), Yaldevi (body), Gotu (Devanagari), Manrope (Buy pill).

## Animations / interactions
- 30 appear-animation nodes (7 IDs): springs with `y: 520 → 0, scale 2 → 1` over 3.6s (hero zoom-out reveal), 5.2s slow rises, and a 1.4s-delayed 3s group (names/hero copy).
- 10 sticky frames: envelope/paper slide-out, 3D "window display" box, and section pinning. `perspective` used (3D room walls).
- `AnimatedLiquidBackground` module present; `SlideShow` for photos; `SmoothScroll_Prod`.
- Music: green circular play/pause button (`<audio loop autoplay>`, 5.3MB MP3).
- Demo overlays: watermark layer + Buy pill (on mobile the Buy pill rendered at opacity 0 in our capture; on desktop both the pill and the "Missingpiece®" watermark grid are visible).

## Personalization slots
Same content model as City (names ×2, blessings, parents, "Daughter of", mantra, 6 events with date/venue/time/map link + per-event illustration, map URL, couple message, ~6 photos, WhatsApp number, hashtag/weather/staff/parking, Instagram URL, countdown date, music). Demo copy is literally identical to City's (Abhishek & Kanika, #abkan, Bhola Bhawan) — only venue/dates differ — showing one shared CMS-like content schema copied across templates.

## Mobile vs desktop
Desktop: 2-column events, 4-up photo strip, 4-column info tiles, envelope centered; mobile is one element per screen. Same breakpoints (≤809.98px / ≥810px).

## Product card
Identical shared product-card template as all others (hero phone mockup, "Things included" ×12, comparison table, testimonials, FAQ, subscribe, footer). Template-specific: name, description, mockup image, Razorpay link.

## Strengths
- Most "wow" of the set: envelope reveal and 3D music-box section feel like an interactive keepsake; strong colour storytelling.
- Folk-art event portraits differentiate each ceremony.

## Weaknesses
- Wrong Razorpay link on the demo Buy button (→ mountain).
- ~35MB of images + 5.3MB audio; AI-image artefacts in places; text over busy damask is low-contrast in parts.
- Same generic copy as other templates; RSVP only via WhatsApp; countdown shows zeros (demo date past).
