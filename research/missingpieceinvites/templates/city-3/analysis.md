# City 3 — design / UX teardown

Sources: `screenshots/*-contact-sheet.jpg`, hero frames + `demo-*-intro.webm`, `raw/demo.rendered.html`, `raw/_extract.json`, `meta.json`.

## What it is
A Mughal-miniature / heritage-fort invite: fort on a hill with the couple dancing on the ramparts, falling rose petals, a botanical garden with a peacock, saffron-parchment event section in gilded rococo frames, a **sailing galleon** that travels down the page, a grey-marble "meet the couple" section with a silver baroque mirror frame, a copper "things to know", and a navy starry footer with a palace courtyard. Product card: "Perfect for city, Indian-Hindu weddings." **INR 3999** (`₹ 5999` hidden strike variant). Checkout **https://rzp.io/rzp/city3**.

This is the **original source** of the City family: its layer names are the real-text names (`Aaditya`, `Veera`, "With the heavenly blessings of Smt. Sita Devi & Sm. Om Puri", "Mrs. Lata & Mr. Kishore Kapoor") that appear as orphan layer names inside City / City 2. Demo data is the most "real-client-like": "Smt. Seema Bajaj W/o Late Sh. Rajesh Bajaj", "Mrs. Vandana & Kishore Bajaj", "Daughter of Mrs. Manisha & Ajay Gupta", and the couple message mentions "since our **Mangni**" (North-Indian engagement term).

## Section-by-section (mobile 15,300px; desktop 15,247px — desktop is nearly as tall)
1. **Hero** (`Couple's names`) — "Abhishek / weds / Kanika" in Cormorant Upright over a sky-blue Mughal-miniature painting of a sandstone fort with the couple; rose petals drift down across the screen.
2. **Garden breaker** — dense botanical miniature (roses, poppies, peacock) fading into parchment.
3. **Invite** (`Invite`: Mantra, blessings, "and", parents, "Middle text" INVITE, "You to join us…", names, "Family names 2") — on ochre watercolour parchment with a Ganesha emblem.
4. **Events** (`Card 1`–`Card 6`: Mehendi, Haldi, Cocktail, Pre-wedding, Wedding, Reception) — each a sepia ceremony sketch inside a heavy **gilded rococo oval frame**; date / venue / time / "See the route". Demo venues inconsistent (W Resort Goa, Taj Exotica Goa, JW Marriott Mussoorie).
5. **Map CTA** (`CTA - Maps`) — "SEE THE ROUTE / Click to open the map" + ring button; a white-sailed **galleon** enters and sails across the band transition (sticky).
6. **Meet the bride and groom** (grey marble) — couple message; photo `SlideShow` inside an ornate **silver baroque mirror frame** (hands-with-mehendi photo shown).
7. **RSVP** — "PLEASE RSVP / Click to message on WhatsApp" → `wa.me/91XXXXXXXXXX`; ship continues behind.
8. **Things to know** (copper/rust texture) — Hashtag (Instagram glyph), Weather ("C°" glyph), Parking (car), Staff — thin white line icons.
9. **Instagram CTA** — "FOLLOW THE ACTION".
10. **Footer** — navy starfield, "The countdown begins / 00:00:00:00", family closing line, "© Missing Piece 2026 / Get your wedding invite from missingpieceinvites.com" (self-promo link), lit palace courtyard with couple.

## Visual style
- Most "heritage" of Group A: Mughal/Rajput miniature painting, gilded frames, parchment, marble, copper textures; the galleon is a whimsical recurring prop (like City's vintage cars).
- Bands: sky blue → floral green → saffron/ochre → grey marble → copper → navy night.
- Fonts: Cormorant Upright, Cormorant, Cormorant Infant, Aboreto (caps), Yaldevi (body), Gotu (Devanagari), Manrope (Buy pill).

## Animations / interactions
- 13 appear nodes (6 IDs): pure **opacity fades** (0.001 → 1) with very long springs 5–8.5s (petals / garden layers fading in), plus 5.2s rises.
- 13 sticky frames — the galleon and frames pin across section boundaries (parallax storytelling).
- Magenta/pink round music toggle (`<audio loop autoplay>`, own MP3 `kY6M0obZkyuh7pFgV0uVgg9FfU.mp3`); SlideShow; SmoothScroll; watermark + Buy pill.

## Personalization slots
Same schema as City (names ×2, grandparents/blessings line, parents ×2 sides, mantra, 6 event cards incl. images, map URL, message, photos, WhatsApp, 4 info tiles, Instagram, countdown, closing line, music) — layer names act as field labels (e.g. `Couple's names`, `Family names 2`, `Middle text`, `CTA - Maps`).

## Mobile vs desktop
Desktop keeps a tall single-column flow (15,247px) — fewer grid adaptations than City; events become 2-up. Text identical.

## Product card
Shared template; "City 3", `rzp.io/rzp/city3`.

## Strengths / weaknesses
- + Richest, most culturally-specific art (miniature painting, gilded frames); visually the most premium of the City family.
- + Footer self-promotion link ("Get your wedding invite from missingpieceinvites.com") — viral loop on every shared invite.
- − Heaviest of the City family (~47MB assets total); lots of texture PNGs.
- − Inconsistent demo data (three different venues, Feb vs Mar dates); text on saffron parchment has weak contrast; watermark very intrusive on mobile.
