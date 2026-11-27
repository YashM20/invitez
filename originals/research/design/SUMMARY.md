# Design research summary (T1 and T2)

2026-11-27. Details: [teardown](teardown.md) · [trends](trends.md) · [concepts](concepts.md). Market input
from [../market/SUMMARY.md](../market/SUMMARY.md).

## What makes the references feel premium (measured on 7 recreations, 390 and 1440)

- **Slow, overdamped hero:** springs of 5.2–8.5 s with bounce 0–0.2, so the invite "arrives" over 5–8 s.
- **Deep hero parallax:** up to 64 sprites in **7 depth bands** (0.3–0.7× scroll), with size correlated to
  speed. Papercraft variants have no parallax; instead 12–16 planes run out-of-phase idle loops
  (3.5–5.6 s, ≤ 18 px / ≤ 19°).
- **Huge serif names** (70 px phone, 150 px desktop) over textured illustration; sticky overlaps for depth
  below the hero; a steady 0.7–0.9 vh beat per event.
- **Weak spots:**
  - the same skeleton, copy, Cormorant type and even vignettes across all 14;
  - no stagger and no section entrances below the hero;
  - six identical event cards;
  - RSVP is a WhatsApp link, and the countdown is the last section and shows 00:00:00:00 after the date;
  - music has no fade or gesture gate;
  - 20–34 MB asset closures, multi-MB PNGs and 60+ main-thread parallax layers;
  - sticky CTAs collide with event text.

**Quality bar headline:** _arrive slowly, layer deeply, keep breathing, and make every section enter on
purpose, at a third of the weight._ The full checklist (motion, pacing, type, art, audio, performance) is
at the end of teardown.md. Key numbers:

- motion: 4–7 s staggered intro; ≥ 5 depth bands; ≥ 6 idle loops;
- structure: an entrance for every section; a countdown with before, day-of and after states;
  real per-event RSVP;
- type: a Devanagari display face;
- performance: ≤ 2.5 MB before the intro and LCP ≤ 2.0 s on 4G mid-range Android.

## Trends (fresh vs saturated)

- **Saturated:**
  - lanterns, petals, palaces rising, ships, cars;
  - gold-on-maroon royal;
  - caricature couples and cinematic trailer videos;
  - 3D rings;
  - all-Cormorant type.
- **Fresh:**
  - a real Indian _narrative or craft form_ as page structure;
  - one ritual-like gesture;
  - tactile print physics (riso, vellum, stitch);
  - editorial/film-title type with Devanagari as display;
  - generative identity;
  - CSS scroll-driven animation (Chromium + Safari 26) for cheap compositor-thread parallax.

## Six directions

|      | Direction             | One line                                                                                              | Risk    |
| ---- | --------------------- | ----------------------------------------------------------------------------------------------------- | ------- |
| T1-A | **Rann** ★            | A Kutchi wedding stitched in mirror-work on the white salt desert; signature _mirror wave_ glints     | Med     |
| T1-B | **Alpona**            | Bengali: a live-drawn alpona and the _Shubho Drishti_ betel-leaf reveal                               | Low–Med |
| T1-C | **Phad**              | Marwari folk epic: a painted scroll panned by scroll, lit by a following lamp                         | High    |
| T2-A | **Opening Credits** ★ | The wedding as a film's title sequence; photo inside the names, _fly into the letter_; family credits | Low–Med |
| T2-B | **Two Inks**          | A two-ink risograph zine; sections snap from misregistered into register                              | Low–Med |
| T2-C | **One Line**          | A unique generative single-line (kolam-rule) pattern from the couple's names; guests add dots         | Med     |

## Picks

- **T1 → Rann.**
  - One coherent textile art language.
  - The signature effect is code, not megabytes.
  - Garba night and a time-of-day progression across events.
  - A region absent from the references and from the rival catalogues we read.
  - Runner-up: Alpona, as a second regional skin later.
- **T2 → Opening Credits.**
  - The market's top open lane (photo-led editorial night).
  - No illustration budget and the lightest payload.
  - Family-credit personalisation doubles as the market's family-link differentiator.
  - Nothing in it reads as an invite site.

## Assumptions and open questions for the user

- Gujarati audience size is assumed from general knowledge, not sales data.
- T1 art: image-model layers plus human paint-over, or commission one hero plate from a Kutchi artisan
  (recommended), with a cultural review either way.
- T2 depends on the couple's photos; a type-only fallback and a grading pipeline are part of the concept.
- Fonts are all OFL (Eczar, Rasa, Shrikhand, Mukta; Bodoni Moda, Rozha One, Anek). Their Gujarati and
  Devanagari coverage must be verified when the fonts are subset.
