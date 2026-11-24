# City 2 — design / UX teardown

Sources: `screenshots/*-contact-sheet.jpg`, hero frames + `demo-*-intro.webm`, `raw/demo.rendered.html`, `raw/_extract.json`, `meta.json`.

## What it is
A re-skin of **City** (same Framer page structure, same layer names, same copy, same MP3) with a different, more photographic hero/footer art direction. Product card: "Perfect for Hindu weddings". **INR 3999** (`₹ 5999` hidden strike-price variant). Checkout **https://rzp.io/rzp/city2**.

## Section-by-section (mobile 12,983px; desktop 11,288px)
1. **Hero** (`Section 1 › Names + Lanterns 2`) — painterly-photoreal sunset scene: Rajasthani palace, the couple driving away in a teal vintage Mercedes with a **"SAVE THE DATE"** number plate; "ABHISHEK / WEDS / KANIKA" in cream caps over the sky. On load the car **drives in** (appear spring from `x:-920, y:340, scale:2` → rest; stiffness 70, damping 53, mass 1.6).
2. **Invite** (teal damask) — mantra (Devanagari) + Ganesha line art, blessings, parents, "INVITE", script names, "Daughter of", "On the following events".
3. **Events** (Mehendi, Haldi, Cocktail, Engagement, Shaadi, Reception; Rambagh, Jaipur, March 2026) — each event inside a **plain cream arch/cartouche panel with frangipani clusters** (City's ceremony paintings removed → text-only cards, cheaper to personalise).
4. **Map CTA** — "SEE THE ROUTE / Click to open the map" + ring button. **Bug:** this link points to `https://missingpiecevites.com/` (typo domain) in the demo.
5. **Breaker** — teal vintage Mercedes front.
6. **Meet the bride and groom** (lilac) — paragraph + `SlideShow` of pre-wedding photos in a cream baroque frame.
7. **RSVP** — "PLEASE RSVP / Click to message on WhatsApp" → `wa.me/91XXXXXXXXXX`.
8. **Breaker** — black vintage car.
9. **Things to know** (olive) — Hashtag, Weather, Staff, Parking with thin line icons.
10. **Instagram CTA** — "FOLLOW THE ACTION".
11. **Footer** — Van-Gogh-style swirling violet night sky, "The countdown begins / 00:00:00:00", lit palace at night with the "SAVE THE DATE" Mercedes parked.

## Visual style
Same colour-band system as City (teal → lilac → olive → night-violet) but the bookends are oil-painting renders (sunset gold/orange hero, impressionist starry-night footer). Fonts identical to City: Cormorant / Cormorant Upright / Cormorant Infant, Aboreto, Yaldevi, Gotu (Devanagari), Manrope (Buy pill).

## Animations / interactions
- 27 appear nodes (5 IDs): car drive-in spring, 5.2s slow rises, 0.4s UI fades.
- 12 sticky frames (cars overlapping band transitions, names pinned over hero).
- SmoothScroll, `SlideShow` gallery, orange music toggle (`<audio loop autoplay>` same track as City), demo watermark + floating "Buy Now | INR 3999" pill.

## Personalization slots
Identical to City minus the 6 per-event illustrations (event cards are text-only frames). Names, families, mantra, 6 events, map URL, message, photos, WhatsApp, hashtag/weather/staff/parking, Instagram, countdown date, music.

## Mobile vs desktop
Desktop: events in a 2-col grid, info tiles in a row; hero is a wide landscape crop. Text identical.

## Product card
Shared product-card template; template-specific: "City 2", description, mockup image, `rzp.io/rzp/city2`.

## Strengths / weaknesses
- + Cinematic hero with a narrative prop (SAVE-THE-DATE car) that recurs in the footer; lighter page (~24MB total assets vs ~41MB for City).
- + Text-only event cards are easier for buyers to edit.
- − Feels like a cheaper derivative of City (same copy/music/structure); event cards look empty without art.
- − Typo'd map link (`missingpiecevites.com`); countdown shows zeros; watermark heavy on mobile.
