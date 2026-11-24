# Laavan — design / UX teardown

Sources: `screenshots/*-contact-sheet.jpg`, hero frames + `demo-*-intro.webm`, `raw/demo.rendered*.html`, `raw/_extract.json`, `meta.json`, `rebuild/*` (Framer page source from the public sourcemap).

## What it is
A **Sikh / Anand Karaj** invite ("Laavan" = the four marriage rounds). Product card: "Perfect for Anand Karaj-Sikh weddings." **INR 3999** (hidden `₹ 5999` strike variant). Checkout **https://rzp.io/rzp/laavan**. It is a content/art re-skin of **Beach**: identical Framer page structure, component set, lantern system and lower-page props (see `../beach/analysis.md`).

## Section-by-section (mobile 14,729px; desktop 11,816px)
1. **Hero** — sunset sea sky full of sky lanterns over a golden domed pavilion with seated guests; "GURJOT / WEDS / HINEET"; then a lantern-lit aisle.
2. **Invite** (violet wave texture) — Mool Mantar in Gurmukhi "ੴ ਸਤਿ ਨਾਮੁ ਕਰਤਾ ਪੁਰਖੁ ਨਿਰਭਉ ਨਿਰਵੈਰੁ…" with a white **Khanda**; "With the heavenly blessings of Smt. Seema Bajaj W/o Late Sh. Rajesh Singh", "Mrs. Vandana & Kishore Singh", "INVITE", "Gurjot & Hineet", "Daughter of Mrs. Manisha & Ajay Arora", "On the following events".
3. **Events** — Mehendi (Mon 4 Feb 2026, W Resort Goa, 9pm), Haldi, Cocktail, Pre-wedding, **Anand Karaj**, Reception — turbaned-groom folk portraits in rattan oval frames with gold palms.
4. **Map CTA** — sunburst "See the route / Click to open the map" → **real Google Maps link** `maps.app.goo.gl/KkbUf2f8FMicTXxDA`.
5. **Meet the Bride & Groom** — teal window-display with clay figurines (Sikh groom in turban).
6. **Message wall + Slideshow** — "A message from the couple" + 3-up photo carousel (bride in veil, etc.).
7. **RSVP** — seashell medallion "Looking forward to see you / Click the link to RSVP" → `wa.me/91XXXXXXXXXX`.
8. **Things to know** — Hashtag (#BadriKiDulhania — copied), Weather, Staff (VEGA), Parking.
9. **Instagram CTA** — moon disc → **real** `instagram.com/missingpieceinvites/`.
10. **Footer** — night sea + diamond ring, clay couple pulling a rope (Sikh attire), "Gurjot & Hineet", countdown, family line.

## Visual style
Same violet/teal/gold/hot-pink palette and mixed-media (oil paint + folk portraits + clay renders) as Beach; art swapped for Sikh attire and iconography. Fonts: Cormorant family, Gotu, Manrope.

## Animations / interactions
Identical to Beach (64 lanterns with spring rise + parallax 30–70%, Names parallax, Slideshow 3-up, music pulse, Smooth Scroll, Countdown); 25 layers carry phone-specific FX overrides. Own music track (`IqXTXCM6kJAiPMm70RAYfMDDgo.mp3`, 7.7MB) with Audio `playing: true`.

## Personalization slots
As Beach; invocation = Gurmukhi Mool Mantar + Khanda image.

## Strengths / weaknesses
- + One of very few Sikh-specific wedding-site templates; real map/Instagram links in the demo make it feel finished.
- − Leftovers from Beach: Khanda layer still named "Ganesha ji", hashtag/staff copy from other couples, mixed venues (Goa/Mussoorie).
- − The mantra is set in Gotu (Devanagari-only font) → Gurmukhi renders in a fallback system font.
