# Mountain — design / UX teardown

Sources: `screenshots/*-contact-sheet.jpg`, hero frames + `demo-*-intro.webm`, `raw/demo.rendered*.html`, `raw/_extract.json`, `meta.json`, `rebuild/*` (Framer page source from the public sourcemap).

## What it is
A hill-station wedding (The Savoy, Mussoorie) in a **layered paper-cut / papercraft** style. Product card: "Perfect for hilly, Indian-Hindu weddings." **INR 3999** (hidden `₹ 5999` strike-price variant on the Buy component). Checkout **https://rzp.io/rzp/mountain** (the same link is wrongly used on the Ayodhya demo's phone Buy pill).

## Section-by-section (mobile 12,648px; desktop 11,185px)
1. **Hero** (`Section 1`) — deep-teal night sky with gold stars and a crescent moon, "Abhishek / weds / Kanika" in gold Cormorant; paper-cut hills, gilded paper borders and filigree, twin Ganesha figures, an Om, Shiva, trees and leaves on separate planes; a diamond-ring / proposal vignette in a paper cave; a cloud-borne palace.
2. **Invite** (`Section 2`, teal damask) — "ॐ श्री गणेशाय नम", Ganesha line art, blessings (grandparents), parents, "INVITE", "You to join us…", script names, "Daughter of …", "On the following events".
3. **Events** — Mehendi, Haldi, Cocktail, Pre-Wedding, Shaadi, Reception (7–11 March 2026, The Savoy, Mussoorie, 6pm), each a folk-style couple portrait inside a tall **gold-rimmed arch**; "See the route" links. Ambient props drift through the band: a **hot-air balloon** and a cloud **hotel**, plus the moon.
4. **Map CTA** (`Section 3` top, mint damask) — "See the route / Click to open the map" on a gold medallion that spins as you scroll.
5. **Meet the Bride & Groom** — "MEET THE / Bride & Groom", couple message, and a **pendant/jewel-shaped photo frame** ("Wedding shoot" / `Pendant` component) with hearts.
6. **RSVP** (`Section 4`, purple floral) — "Looking forward to see you / Click the link to RSVP" medallion → `wa.me/91XXXXXXXXXX`.
7. **Things to know** — Hashtag (#BadriKiDulhania), Weather (cloudy, 22°), Staff (Amba Valley lodge), Parking, with gold line icons.
8. **Footer** (cream/gold) — "Follow the action / Click the link to open Instagram" medallion, "The countdown begins / 00:00:00:00" in violet, "Mittal family is excited…", © Missing Piece 2025.

## Visual style
- Papercraft depth: every hero element is a separate PNG plane with its own idle motion — the most "alive-at-rest" template of the group.
- Palette: night teal `#022938`/`#0c4860`, antique gold `#ac9545`/`#c4a431`, cream `#f6e1bb`/`#fef6d1`, mint `#88b2a0`, violet `#44139b`.
- Fonts: Cormorant / Cormorant Upright / Cormorant Infant / Cormorant Unicase, Gotu (Devanagari), Manrope (Buy pill).

## Animations / interactions (exact values in `rebuild/animations.json`)
- **Idle loops** (mirror, mostly ease [0.44,0,0.56,1]): Shiva & big leaves `y → -10` (4s), leaves `y → 14`, hills `y → 18` (5.6s), trees `x ± 33`, moon `rotate → 10°`, hotel `x → 84` (5s), balloon `x 16, y -24` (3.5s).
- **On-load drops**: Shiva `y -100` (spring 3s), leaves `y -70` (5s), big leaves `y -200` (6s), bounce 0.2.
- **CTA medallions** (map / WhatsApp / Instagram): scroll-linked rotation `1002° → 0` plus a 10s `rotate 365°` idle loop.
- Smooth Scroll intensity **30** (Lenis duration 3s — floatier than City's 10); gold translucent music toggle (`rgba(171,149,70,0.9)`), Slideshow inside the pendant, Countdown, demo watermark + Buy pill.
- No parallax layers (depth comes from loops), no shader/canvas.

## Personalization slots
Names (hero + script), blessings/grandparents, both parents' lines, relation, mantra, 6 events (name/date/venue/time/map link/portrait), map URL, couple message, pendant photos, WhatsApp, 4 info tiles, Instagram URL, countdown date, closing family line, music.

## Mobile vs desktop
Desktop: events 2-column, tiles in a row, paper planes re-positioned (separate "Star base (Phone)" and "Tree (right side) (desktop)" layers). Mobile is one card per screen.

## Strengths / weaknesses
- + Distinctive handcrafted papercut look; gentle continuous motion makes even static screens feel alive; good mountain-wedding fit.
- − ~46MB of images (many full-height PNG planes); a dozen simultaneous loops on low-end phones.
- − Leftover data: the Buy pill receives an unused 45-country currency price table prop; layer names like "Hot air balloon + jotti" / "?" show quick production.
- − Placeholder links (map/Instagram → missingpiecedesign.com); countdown shows zeros (date passed).
