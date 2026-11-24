# Save the date (City 2) — design / UX teardown

Sources: `screenshots/*` (demo page is short: full-page PNGs + segments sliced from them + contact sheets), hero frames + `demo-*-intro.webm`, `raw/demo.rendered*.html`, `raw/_extract.json`, `meta.json`, `rebuild/*`.

## What it is
A cheaper **save-the-date** product derived from City 2. Product card title "Save the date", description "Perfect for any wedding, Based on City 2. Easy to edit, share, and make uniquely yours." **INR 1999** (the only Group A product not at 3999; hidden `₹ 5999` strike layer; Buy component variant "Buy button - 1999"). Checkout **https://rzp.io/rzp/savethedatecity2**. Product-card URL slug differs from the demo slug: `/product-cards/product-card-save-the-date-city-2` vs `/demos/savethedate-city2`.

## Section-by-section (mobile 5,438px; desktop 4,389px)
1. **Hero** — City 2's sunset Rajasthani palace painting; the couple in the teal vintage Mercedes with a "SAVE THE DATE" plate; "ABHISHEK / WEDS / KANIKA" in cream caps.
2. **Save the date** (lilac damask) — "SAVE THE DATE / FOR THE FOLLWING EVENTS" (typo) in plum Aboreto caps; six **pale-green oval cartouches**: Mehendi ("Friday, March 9th 2026 / Dinner"), Haldi, Cocktail, Engagement, Wedding, Reception (Rambagh, Jaipur, 6pm Onwards); then "FORMAL INVITE TO FOLLOW".
3. **Footer** — Van-Gogh-style starry night over the lit palace, names repeated, the Mercedes parked with the plate visible.

## Visual style
Lilac `#d5abbf`/`#c69cb3` damask, pistachio-cream cards `#cccf91`/`#e8e5af`, plum text `#820050`, cream hero text `#f3ecba`. Fonts: Cormorant (names), Aboreto (caps headings/cards), Manrope (Buy pill).

## Animations / interactions
- Car **drive-in** on load (`x -920, y 340, scale 2 → rest`; spring stiffness 70, damping 53, mass 1.6) and **drive-away** on scroll (`→ x 911, y -16, scale 0.2`).
- Footer car **arrives** when in view (`scale 0.13, x 560, y -100 → rest`; stiffness 34, damping 103, mass 14.1; replays).
- Watermark/Buy in-view fades. Smooth Scroll (Lenis) is present; no music, no countdown, no gallery, no RSVP/map/Instagram.

## Personalization slots
Couple names (hero + footer), 6 event cards (free-text name/date/venue/time), headings. That is all.

## Strengths / weaknesses
- + Cheap, quick to personalise, reuses City 2's best asset (the car narrative); short page loads fast (~13MB total assets incl. fonts).
- − Very thin content (no family names, no RSVP/map); typo "FOLLWING" in a paid product; Card 1 time field reads "Dinner" with empty venue.
