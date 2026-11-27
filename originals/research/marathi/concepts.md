# Three original concept directions for a Marathi template (T3)

2026-11-27. Inputs: [culture-and-ceremonies.md](culture-and-ceremonies.md), [language-and-copy.md](language-and-copy.md),
[market.md](market.md), [visual-inspiration.md](visual-inspiration.md), the quality bar in
[`../../plan/00-plan.md` §2](../../plan/00-plan.md) and the tech budgets in [`../tech/SUMMARY.md`](../tech/SUMMARY.md).

**Must stay distinct from:**

- **Rann (T1):** night, salt desert, embroidery and mirrors, horizontal staging;
- **Opening Credits (T2):** black screen, photos, film-title grammar, families as "cast".

**Shared rules for all three:**

- daytime light;
- Marathi first, with English as the toggle;
- the muhurat printed to the minute;
- religious symbols opt-in (no Ganesha art, no swastik by default);
- no Warli, no lavani dancers, no forts-as-hero, no Paithani as the whole art system;
- whole-word animation for Devanagari.

**Image-prompt conventions (model-agnostic):**

- Put the style lock line first, then the subject line.
- Use `#FF00FF` keying everywhere **except** assets that contain magenta or pink silk (Paithani borders, sarees):
  for those use `#00FFFF` cyan or plain `#FFFFFF` with `rembg`.
- Generate each layer separately. Pass earlier outputs as references for consistency.
- Ask for no text and no watermark.

---

## A. Antarpat (अंतरपाट) ★ recommended

**One line:** A morning mandap in a Pune wada courtyard, seen from behind the silk antarpat. The guest scrolls
through the Mangalashtak, and on the last "सावधान" the cloth drops and the couple appear.

### Scroll narrative

| #   | Section                                         | What happens                                                                                                                                                                                                                                                                               |
| --- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 0   | **Cover / gate**                                | Cream silk with a narali border edge; names in Tiro Devanagari Marathi, the date, "शुभमंगल सावधान". Tap "उघडा" → a short **tutari** call unlocks audio                                                                                                                                       |
| 1   | **Hero: behind the antarpat** (pinned, ~1.6 vh) | The wada chowk at 8 am in 5 depth bands: sky haze and sun shafts · back wall with carved teak columns · mandap and kalash · mango-leaf toran and marigold strings · the **antarpat** filling the lower 70 %, held by two hands. Lines of the Mangalashtak fade up one by one as you scroll |
| 2   | **Signature: the drop**                         | At the end of the pin, "शुभमंगल सावधान": the cloth falls, akshata shower, and the couple stand face to face with garlands (varmala). Names settle large                                                                                                                                      |
| 3   | **Invitation** (stanza 1)                       | Kuldevata line (opt-in), hosts, honorifics, "सहकुटुंब सहपरिवार…"; every section break is a small "सावधान" divider with a light akshata sprinkle (the hall acting together)                                                                                                                    |
| 4   | **Muhurat** (stanza 2)                          | A large muhurat card, `सकाळी ११ वा. ४२ मि.`, with tithi/Shaka, countdown states (before / **live on the day** / after) and `.ics`                                                                                                                                                          |
| 5   | **Events** (stanza 3)                           | Haldi · Seemant pujan · Gauri Har · Lagna · Bhojan · Reception as cards (config), each with a small painted vignette (haldi bowl, tutari, kalash, banana-leaf pangat)                                                                                                                      |
| 6   | **Venue** (stanza 4)                            | Mangal karyalay map pin, parking, lunch time, dress code (Paithani/nauvari, pheta)                                                                                                                                                                                                         |
| 7   | **Story + family Mangalashtak** (stanza 5)      | ≤ 3 beats; the family-written stanza typeset as verse                                                                                                                                                                                                                                      |
| 8   | **Travel, FAQ** (stanza 6–7)                    | "What is akshata? When should I arrive?" for NRI and non-Marathi guests                                                                                                                                                                                                                    |
| 9   | **RSVP + "throw akshata"** (stanza 8)           | Per-event RSVP. Separately, a **throw akshata** button showers rice on the couple and adds to a blessing count ("१२४ जणांनी अक्षता टाकल्या"), stored in the couple's sheet                                                                                                                    |
| 10  | **After the wedding**                           | The page flips to thank-you: grihapravesh kumkum footprints walk in across the footer                                                                                                                                                                                                      |

### Signature moment

**The antarpat drop.** One silk layer, scroll-scrubbed: `translateY` on the cloth and the hands, a CSS/SVG
hem wave (a cheap `feTurbulence` displacement on the bottom edge only), and the **Paithani shot-silk sheen** as a
moving gradient mask that flips green ↔ magenta as it falls. At full drop, 60–120 akshata grains (Canvas2D, lazy,
tier-gated) fall with gravity and slight drift.

**On the wedding day,** if the page is open at the exact muhurat, the drop replays live with the shower: remote
and NRI relatives "attend" the minute. Reduced motion: the cloth is already lowered and fades out; no particles.

### Palette

| Role                  | Hex       |
| --------------------- | --------- |
| Morning cream (bg)    | `#F7EEDC` |
| Lime-wash white       | `#FBF7EF` |
| Marigold              | `#F2A007` |
| Haldi yellow          | `#E9B824` |
| Kumkum red            | `#B3122E` |
| Paithani parrot green | `#1F8A4C` |
| Paithani magenta      | `#B0246A` |
| Zari gold             | `#C9A24A` |
| Teak brown            | `#6B4226` |
| Basalt ink (text)     | `#2B2A2E` |

### Type (verified, see language-and-copy.md §5)

**Tiro Devanagari Marathi** for names, headings and Marathi text: Marathi ल/श by default, Latin included, a
literary feel. **Mukta** for UI and body in Marathi and Latin, with `MAR` `locl`. Neither is used by Rann or
Opening Credits.

### Motion language

"Held breath, then release."

- **Vertical and weighted:** cloth drops, garlands swing, rice falls. No horizontal pans; those are Rann's.
- **Overdamped springs:** 5–7 s for the hero arrival.
- **Idle loops (≥ 6):** toran sway (5 s), marigold strings (4.2 s, out of phase), sun-shaft drift (9 s), dust
  motes, diya flame flicker, and a pigeon shifting on the cornice.
- **Section entrances:** whole-line rise of 8 px with a fade.

### Assets (~18)

| #     | Asset                                                                                   | Alpha | Method                                                |
| ----- | --------------------------------------------------------------------------------------- | ----- | ----------------------------------------------------- |
| 1     | Sky haze + sun shafts (9:16 and 16:9)                                                   | no    | AI                                                    |
| 2     | Wada back wall, 2 storeys of teak columns                                               | yes   | AI, `#FF00FF` key                                     |
| 3–4   | Foreground teak columns L/R                                                             | yes   | AI, `#FF00FF` key                                     |
| 5     | Mandap + kalash platform                                                                | yes   | AI, `#FF00FF` key                                     |
| 6     | Mango-leaf + marigold toran (tileable strip)                                            | yes   | AI, `#FF00FF` key                                     |
| 7     | Marigold string (vertical, reused)                                                      | yes   | AI, `#FF00FF` key                                     |
| 8     | **Antarpat** cloth (centre motif swappable: kalash / lotus / initials / swastik opt-in) | yes   | AI, **`#00FFFF` key**; centre motif as a separate SVG |
| 9     | Hands holding the cloth corners ×2                                                      | yes   | AI, `#FF00FF` key                                     |
| 10    | **Couple, varmala pose** (hero)                                                         | yes   | AI on white + `rembg`; best of 3                      |
| 11    | Couple seated (story)                                                                   | yes   | AI, reference = #10                                   |
| 12    | Kalash with mango leaves and coconut                                                    | yes   | AI or vector                                          |
| 13–16 | Event vignettes: haldi bowl, tutari player, banana-leaf pangat, Gauri Har rice mound    | yes   | AI, `#FF00FF`                                         |
| 17    | Kumkum footprints                                                                       | yes   | vector (hand-made SVG)                                |
| 18    | OG card 1200×630                                                                        | no    | composite                                             |

Plus: silk/paper texture (CC0, ambientCG), 2 OFL fonts, audio (music.md). Akshata grains, the sheen, dust and
light shafts are code.

### Prompt lines

- **Style lock:** `Soft gouache-and-ink illustration with visible paper grain, warm early-morning light from the upper left, Maharashtrian (Pune) setting, palette of cream, marigold, parrot green, kumkum red, teak brown; no text, no watermark, no deity, no swastika.`
- **A1 bg:** `Wide view into the open courtyard (chowk) of an old Pune wada at 8 am: two storeys of carved teak columns with cusped wooden brackets, lime-washed walls, sloping clay-tile roof edge, soft mist and diagonal sun shafts, empty centre, portrait 9:16.`
- **A2 column:** `One carved teak column with cusped bracket and brass base ring, straight front view, isolated on flat pure #FF00FF background, no shadow.`
- **A6 toran:** `Straight horizontal toran of nine fresh mango leaves and orange marigolds on cotton thread, front view, isolated on flat pure #FF00FF background, no shadow, 3:1.`
- **A8 antarpat:** `A rectangular silk shawl held flat and straight by its top edge, filling the frame: deep parrot-green Paithani silk, wide magenta-and-gold narali (coconut) border, plain centre field, soft vertical folds, isolated on flat pure #00FFFF background, no shadow, 4:3.`
- **A10 couple:** `Maharashtrian bride and groom standing face to face, each holding a marigold-and-jasmine garland, both with pearl mundavalya strings across the forehead; she wears a green nine-yard nauvari Paithani with magenta-and-gold border, a pearl nath and green glass bangles; he wears a cream silk kurta, dhoti, a silk shela and a saffron Puneri pheta with gold border; gentle smiles, full figure, isolated on plain #FFFFFF background, no shadow.`
- **A15 pangat:** `Top view of a banana leaf laid for a Maharashtrian wedding lunch: varan-bhaat with ghee, masale bhaat, puri, a bowl of shrikhand, koshimbir, a lemon wedge, salt at the top left; isolated on flat pure #FF00FF background.`

### Risk: medium

- The whole concept rests on the cloth feeling like silk. Spike the drop first with a placeholder cloth and judge
  it on a mid-range Android.
- Real antarpats often carry a swastik. Our default is a kalash or the couple's initials, with the swastik opt-in
  and an NRI warning.
- About 18 assets (≈ 11 h on the existing pipeline).
- Safari `locl` is unverified. Tiro Devanagari Marathi avoids depending on it.
- Each family links its own kuldevata line, so free text needs a proofreading step.

### Why it's not a copy

The references and rivals open on palaces, skies and lanterns at dusk, or on caricatures. Antarpat is a daylight,
vertical, single-object reveal built on a ritual every Marathi guest knows. No Marathi seller found offers a web
invite at all (market.md). It shares nothing visible with Rann (night, horizontal, mirrors) or Opening Credits
(photos, black, film).

---

## B. Umbartha (उंबरठा): "Thresholds"

**One line:** The invite is a walk across thresholds, from the bride's Konkan home through the mandap to the new
home. It ends when the guest tips the rice kalash over the last threshold.

### Scroll narrative

0. **Cover:** the laterite house front at dawn, coconut palms, a red-oxide threshold step with a brass kalash
   full of rice; names on a painted wooden name-board. Tap: tutari, and the camera steps forward.
1. **Threshold 1: the angan** (bride's home). Tulsi vrindavan, a freehand white rangoli growing on the red-oxide
   floor as you scroll; the invitation and the couple.
2. **Threshold 2: haldi.** A yellow wash and mango leaves; the haldi event card.
3. **Threshold 3: the mandap.** The muhurat card with countdown; Lagna, Seemant pujan, Gauri Har.
4. **Threshold 4: the pangat.** A banana leaf fills with dishes item by item (one per event detail: venue,
   parking, dress code, lunch time).
5. **Threshold 5: the new home = RSVP.** **Signature:** the guest taps or flicks the kalash; rice spills across the
   step and kumkum footprints walk in to the RSVP form. After sending, the guest's name appears in rangoli strokes
   on the floor.
6. **After the wedding:** the footprints lead inside; thank-you and gallery.

**Signature moment: the kalash tip.** Canvas2D spill of about 200 grains (lazy, tier-gated), then SVG footprints
stepping in at a walking rhythm. It is a ritual gesture performed by the guest.

### Palette

| Role              | Hex       |
| ----------------- | --------- |
| Laterite          | `#9A3B22` |
| Red-oxide floor   | `#8E1F14` |
| Lime-wash         | `#F4EFE6` |
| Rice white        | `#FFFDF6` |
| Haldi             | `#E2A90F` |
| Banana-leaf green | `#3E7A2E` |
| Tulsi green       | `#5C7F3A` |
| Terracotta tile   | `#B4532A` |
| Ink               | `#2A1E1A` |

**Type:** **Martel** 800/900 (display) + **Martel Sans** (body), a verified Marathi `locl` superfamily with Latin
included.

**Motion language:** "Stepping in."

- Forward camera moves through each doorway (`scale` + fade, compositor-only).
- Rangoli strokes drawn with `stroke-dashoffset`.
- Idle loops: palms, tulsi leaves, diya, wind chime, crows on the tiles, a moving patch of sunlight.

### Assets (~20)

- laterite house front with doorway cut out (alpha);
- angan background;
- tulsi vrindavan (alpha);
- coconut palms ×2 (alpha);
- Mangalore-tile eave strip (alpha);
- haldi vignette;
- mandap;
- couple ×2 (alpha);
- banana leaf (alpha) + 6 dishes (alpha);
- kalash (alpha);
- threshold step (alpha);
- kumkum footprints (SVG);
- rangoli strokes (SVG, built from traced brush samples);
- laterite texture (CC0);
- OG card.

### Prompt lines

- **Style lock:** `Painterly gouache illustration, humid Konkan morning light, red laterite and lime-wash, palette of laterite red, red-oxide, rice white, banana-leaf green; no text, no watermark, no deity, no swastika.`
- **B0 house:** `Front of a single-storey Konkan house: pitted red laterite walls, lime-washed doorway frame, steep Mangalore clay-tile roof with deep eaves, two coconut palms, a red-oxide threshold step; doorway area filled with flat pure #FF00FF; portrait 9:16.`
- **B5 kalash:** `A brass kalash filled to the brim with raw rice, five mango leaves at the mouth, standing on a red-oxide threshold step, three-quarter view, isolated on flat pure #FF00FF background, no shadow.`
- **B4 leaf:** `Top view of an empty banana leaf, tip pointing left, isolated on flat pure #FF00FF background.`

### Risk: medium–high

- More scenes and assets (~20).
- A Konkan setting can feel too local to Desh or Vidarbha families. It is skinnable to a wada later.
- "Doors opening" is a common invite trope, so the cover avoids doors: the threshold step is the gate.
- Rangoli self-drawing overlaps with the rejected Alpona idea, so rangoli stays supporting, never the signature.

**Why it's not a copy:** domestic Konkan architecture and the grihapravesh gesture, which no reference or rival
uses. Its daylight earth palette is far from both T1 and T2.

---

## C. Lagna-ank (लग्न-अंक): "The wedding special issue"

**One line:** The invite is a one-off Marathi _Diwali-ank_-style magazine issue about the couple: a painted cover,
masthead, contents and features, an ukhane corner, and the RSVP as a reader's letter.

### Scroll narrative

0. **Cover:** a painted gouache cover (couple in a morning courtyard) with the masthead "लग्न-अंक २०२७", issue
   line "रेवा ❦ आदित्य", and the price tag "किंमत: आपली उपस्थिती" (price: your presence). Tap: page rustle and
   tutari.
1. **अनुक्रमणिका (contents):** events listed like articles, with **times as page numbers** ("पृ. ११:४२ … शुभविवाह").
2. **संपादकीय (editorial):** the hosts' formal invitation, typeset like an editor's note, with honorifics.
3. **Feature:** "how they met" as a 3-panel illustrated strip.
4. **कविता (poem page):** the family Mangalashtak typeset as verse.
5. **Ukhane corner (signature):** the couplet sits with a blank, and on scroll the partner's name **stamps** into
   it, as whole words with ink spread. Family-submitted ukhane rotate. Guests can add one with their RSVP.
6. **Classifieds:** event cards as boxed ads (time, place, dress code, `.ics`).
7. **Map page:** an illustrated Pune map with a pin.
8. **वाचकांची पत्रे (readers' letters):** the RSVP form.
9. **Back cover:** "सौजन्य: काळे व पाटील परिवार", the स्वागतोत्सुक list as an ad.

**Signature moment: the ukhana stamp.** A word-level drop with a slight overshoot and an SVG ink-spread filter, then
the rhyme completes. It is cheap, typographic and very Marathi; it also gives guests a playful contribution.

### Palette

| Role            | Hex       |
| --------------- | --------- |
| Newsprint cream | `#F3E9D2` |
| Vermilion       | `#D2381F` |
| Peacock blue    | `#0F5C78` |
| Marigold        | `#F0A91B` |
| Leaf green      | `#3C7D3B` |
| Ink             | `#1D1B19` |

### Type

- **Yatra One** for the masthead only. Its strings are fixed, with no ऱ; lint for it.
- **Noto Serif Devanagari** for magazine body text.
- **Baloo 2** for captions and UI.

All three are verified with `MAR` `locl`.

**Motion language:** "Print physics." Halftone dot-gain on section entrance, stacked pages sliding off, stamps and
reflowing columns, light paper-curl parallax. Idle loops: cartoon spot illustrations (CSS), a fluttering bookmark
ribbon, a pen nib wobble. Avoid the misregistration gimmick of the rejected Two Inks idea.

### Assets (~13)

- painted cover (9:16 + 16:9);
- 4 spot illustrations (alpha);
- 3 comic panels;
- illustrated map;
- paper texture (CC0);
- ad-box ornaments (SVG);
- OG card.

Halftone and ink effects are code.

### Prompt lines

- **Style lock:** `Mid-century Marathi magazine-cover gouache painting, flat confident shapes, visible brush texture, palette of vermilion, peacock blue, marigold, leaf green on cream; no text, no watermark, no deity.`
- **C0 cover:** `A young Maharashtrian couple in a sunlit wada courtyard, she in a green nauvari with pearl nath, he in a saffron pheta, sharing a laugh, painted as a magazine cover with empty space at the top third for a masthead, portrait 3:4.`
- **C spot:** `Small spot illustration of a brass tutari horn with a marigold garland, isolated on flat pure #FF00FF background.`

### Risk: low–medium

- Fewer assets; mostly type.
- A magazine is less emotionally "wedding" for elders, and the humour can misfire.
- The Diwali association may confuse some guests.
- It sits close to T2's editorial class, though it is visually unrelated to Opening Credits.

**Why it's not a copy:** it is built on a Marathi publishing tradition (1909–today) that no invite product uses,
with no film grammar and no textile.

---

## Recommendation: **A · Antarpat**

1. **It is the Marathi wedding.** The antarpat drop at "शुभमंगल सावधान" is the one moment every Marathi guest
   recognises instantly. It is a ritual-as-structure, the open lane in the design research.
2. **It serves what families value most:** the muhurat to the minute becomes the climax, and a live replay on the
   day serves NRI and remote relatives.
3. **It is clearly distinct.** Its morning light, vertical motion and single-object reveal are the opposite of
   Rann's horizontal night textile and Opening Credits' black cinema.
4. **It is cheap where it matters.** The signature is one image layer plus code (sheen, hem wave, akshata), with
   about 18 assets on the proven agy pipeline.
5. **It is extensible:** Umbartha (B) can later become a Konkan skin of the same core, and Lagna-ank (C) a low-cost
   typographic option.

**First step if approved:** a 2–3 h spike of the drop (placeholder cloth, sheen, hem wave, 100 grains) measured on
the Moto G Power profile, plus a Safari check of `lang="mr"` with Mukta.

## Ideas considered and rejected

| Idea                                         | Why rejected                                                            |
| -------------------------------------------- | ----------------------------------------------------------------------- |
| Warli-figure invite                          | Adivasi art, GI-tagged; AI pastiche is appropriation                    |
| Sahyadri monsoon / forts                     | Monsoon is Chaturmas (no weddings); fort imagery is politically charged |
| Sangeet-natak playbill (नांदी, curtain, cast) | Too close to Opening Credits (performance grammar, families as cast)    |
| Paithani loom as the whole art language      | Too close to Rann's textile language                                    |
| Ganpati pandal                               | Festival worship and political public space                             |
| Lavani / tamasha poster                      | Caste and gender stigma attached to performers                          |
