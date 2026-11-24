# Group B summary — whimsical, raabta, raabta-2, meenaya, meenaya-2, thalassa

Every folder has:
- `raw/`: plain + rendered HTML, `extract-*.json`, `layers-{mobile,tablet,desktop}.json`, `network-log.json`, `section-digest.json`.
- `screenshots/`: mobile 390×844 @2x and desktop 1440×900 viewport segments, stitched `*-full.png`, `*-contact-sheet.jpg`, load frames `demo-*-intro-t*.png`, the cold-load video `demo-*-intro.webm` and its frames `demo-*-intro-nav-t*.png`.
- `assets/{images,audio,fonts}` (Framer JS consolidated in `../framer-source/`).
- `assets-manifest.json`, validated: every entry is on disk with non-zero size, and every image decodes.
- `content.md`, `meta.json`, `analysis.md`.
- `rebuild/{layer-tree.json, layer-tree.md, animations.json, template-data.json, rebuild-spec.md}`.

Every template is **INR 3999**. The Buy component's layer is still named `₹ 5999`, and its module also has a `Buy button - 1999` variant.

## Comparison

| | whimsical | raabta | raabta-2 | meenaya | meenaya-2 | thalassa |
|---|---|---|---|---|---|---|
| Category (product card) | Christian | Muslim | Muslim | South-Indian | South-Indian | Christian |
| Checkout (product card) | rzp.io/rzp/whimsical | rzp.io/rzp/raabta | rzp.io/rzp/raabta2 | rzp.io/rzp/meenaaya | rzp.io/rzp/meenaya2 (demo Buy pill wrongly → meenaaya) | rzp.io/rzp/thalassa (demo Buy pill wrongly → meenaaya) |
| Art direction | paper-cut storybook night sky, balloon, castle, fairies | lantern sky, domed pavilion/courtyard, vintage cars | fort + garden, gilded frames, sailing ships, falling rose petals | lantern sky + temple gopuram, vintage cars (re-skin of **city**) | antique painting: gopuram + peacock garden, gilt frames, ships, rose petals (raabta-2 engine) | sunset beach with lanterns, shadow-box scenes, shell/sun/moon CTAs |
| Framer sections (mobile) | 5 (S1–S4, Footer) | 4 (S1–S3, Footer) | 4 | 4 | 4 (+ shop's own site footer rendered inside the demo) | 4 |
| Events | 5 (illustrated arch portraits) | 6 (one shared cover) | 6 (painting per event) | 6 (plain cream ovals) | 6 (gilt-framed paintings) | 5 (rattan rings) |
| Music (Framer Audio, autoplay + loop) | yes | yes | yes (toggle hidden on desktop) | yes | yes (7 MB mp3) | yes (same mp3 as whimsical) |
| Countdown target | 2026-03-10 | 2026-03-10 | 2026-03-10 | 2026-03-10 | 2026-03-10 | 2026-02-04 |
| RSVP | WhatsApp wa.me | wa.me | wa.me | wa.me | wa.me | wa.me |
| Map CTA URL | placeholder missingpiecedesign.com | typo domain missingpiecevites.com | missingpieceinvites.com | missingpiecevites.com | missingpieceinvites.com | real maps.app.goo.gl link |
| Gallery (SlideShow, 2 s autoplay) | 4 photos, oval | 6 | 6 | 6 | 6, silver frame | 6, 1/2/3 visible by breakpoint |
| Desktop breakpoint | 1200 | 1200 | 1400 | 1200 | 1400 | 1200 |
| Page height mobile / tablet / desktop (px) | 12,152 / 10,947 / 10,755 | 14,003 / 12,969 / 12,929 | 15,209 / 14,825 / 15,116 | 14,216 / 12,498 / 12,923 | 16,858 / 16,128 / 16,064 | 14,448 / 11,642 / 11,429 |
| Assets: manifest entries / MiB | 209 / 54.0 | 180 / 26.1 | 188 / 43.2 | 180 / 30.8 | 191 / 51.3 | 186 / 34.1 |
| …of which images | 92 / 49.3 | 62 / 21.8 | 70 / 39.2 | 61 / 26.7 | 71 / 41.6 | 70 / 29.4 |
| Fonts (rendered) | Cormorant, C. Upright, C. Infant, C. Unicase, Manrope | Yaldevi, Cormorant/Upright/Infant, Aboreto, Gotu, Manrope | same as raabta | same as raabta | same as raabta | Cormorant, C. Upright, C. Infant, Manrope |
| Main text colours | gold #ac9545, cream #f6e1bb, navy #0c4860, violet #44139b | olive #696b36, blush #fbede2, teal #45a086, cream #f3ecba | white, black, pale gold #dace9d | as raabta | white, black, pale gold #dace9d | lavender #e6d3ff, white, plum #4e3474 |
| Dominant screenshot colours | sage #a4b79a, butter #faefb1, navy #002f41 | teal #50967b, olive #bcc16c, lilac #d1adcc | ochre #bf8636, brown #5f492e, silver #b7ac95 | teal #4a9a81, olive #babf6c, navy #1e3c48 | ochre #c18a3a, #a5712e, brown #624d33 | purple #3f2967, teal #54b2b5, terracotta #b26b4a |
| Smooth scroll: Lenis via `SmoothScroll_Prod` (duration = intensity/10) | 30 → 3 s (tablet 1 s) | phone 20 → 2 s, else 1 s | none (native) | phone 20 → 2 s, else 1 s | none (native) | 20 → 2 s |
| SSR on-load appear entries | 9 | 63 (rising lanterns) | 6 | 30 | 6 | 67 (lanterns + names) |
| JS motion effects (loop / scroll / appear / parallax) | 16 / 4 / 3 / 0 | 2 / 4 / 3 / 60 | 7 / 6 / 3 / 1 | 2 / 4 / 3 / 27 | 7 / 6 / 3 / 1 | 1 / 0 / 3 / 65 |
| Native-script text | none | Arabic Bismillah (set in a Devanagari font) | same | Devanagari mantra "ॐ श्री गणेशाय नम" | same | none |

## raabta vs raabta-2

**Shared**
- Same skeleton: 4 sections, the same copy and family names, 6 events, the same 6 gallery photos, the same fonts.

**raabta**
- Art: lantern sky, a domed pavilion and courtyard (`Tomb` layer), arched event cards that share one cover image, vintage-car breakers.
- Motion: 58 lantern layers rise on load, then 60 parallax layers, with Lenis smooth scroll.
- Desktop breakpoint: 1200 px.
- Size: about 22 MiB of images, 14.0k px tall on mobile.

**raabta-2**
- Art: fort and garden, a different painting in a gilt frame for each event (`image` prop), sailing-ship breakers.
- Motion: no smooth-scroll component. On load the sky cross-fades from sunset to twilight and the fort rises. On scroll the ships sail in and rock gently.
- Adds a canvas code component named **"DO NOT EDIT | CHANGES IRREVERSIBLE"** that draws falling rose petals (60 petals, 30 on phones).
- Desktop breakpoint: 1400 px. The music toggle is hidden on desktop.
- Size: about 39 MiB of images, 15.2k px tall on mobile.

**Copy bugs**
- raabta-2 spells "Rahee" in the Bismillah.
- In both, the weekdays don't match the dates, and the FAQ still mentions a Ganesha motif.

## meenaya vs meenaya-2

**meenaya** is a near 1:1 re-skin of Agent A's **city**. It keeps city's layer names (`Tomb`, `Aaditya`, `#BadriKiDulhania`) and its venues still read "Rambagh, Jaipur".
- Art: Tamil temple gopuram with lanterns, Ganesha invite block, plain cream oval event cards, vintage-car breakers, teal → lilac → olive palette.
- Motion: lanterns rise on load, 27 parallax layers, Lenis smooth scroll.

**meenaya-2** is the **raabta-2 engine** with an "antique painting" art direction.
- Art: gopuram and peacock garden, gilt baroque frames holding ceremony paintings, marble and leather textures, ships.
- Motion: the same 8.5 s sunset→day sky fade, falling-petal canvas, structure rise, ship sail-in and sticky scroll-linked CTAs. No Lenis.
- It renders the shop's own marketing footer inside the demo, which makes it the tallest of the six (16.9k px on mobile).
- Its demo Buy pill points to meenaya's checkout.
- Copy bug: the bride is "Nithya" in the hero but "Nithiya" in the invite.

## Shared component inventory
Module hashes are identical across templates.

| Component | Module | Where | Notes |
|---|---|---|---|
| Watermark ("Missing Piece Logo" pill, opacity .37, blend exclusion, 3–5 sticky copies + "Trans" veil) | `KHQgVYK_f` | all 6 | demo-only, drop it |
| Buy pill ("Buy Now · INR 3999", sticky) | `LpQMHSxlP` | all 6 | demo-only, drop it |
| SlideShow (Framer). The same module also bundles the **Countdown** and the **Audio** music player | `SlideShow.4lMJrd0i` | all 6 | 2 s autoplay, spring(stiffness 200, damping 40), dots, tap-scale 0.9 |
| Audio helpers (font/radius/padding utilities for the music player) | `OIjZRBmWDcIE2B6qgG1j` | all 6 | music toggle = Framer Audio with `playing: true, loop: true, pauseOnExit` |
| SmoothScroll (bundled Lenis) | `SmoothScroll_Prod.C52spj5S` | whimsical, raabta, meenaya, thalassa | duration = intensity / 10 |
| Ring CTA ("CTA - 1 / join our journey") | `bMSELzOfJ` (raabta, meenaya), `Fx74wAGLE` (raabta-2, meenaya-2); inline in whimsical and thalassa | all 6 | map / WhatsApp RSVP / Instagram. Sticky + scroll-translate in the raabta/meenaya families; rotating scalloped rings in whimsical |
| Event card (props `event, date, time, venue, location, attire, image/cover`) | inside the page module | all 6 | separate Phone and Desktop variants |
| Petal canvas "DO NOT EDIT \| CHANGES IRREVERSIBLE" | inside the page module | raabta-2, meenaya-2 | particle canvas using a rose-petal PNG |
| Info tiles (Things to know: hashtag / weather / staff / parking …) | page module | all 6 | icon layers named "ChatGPT Image Aug 20, 2025…" (AI-generated) |

**Template families**
- **city → meenaya.** raabta shares the same lantern/sticky-CTA engine.
- **raabta-2 → meenaya-2** (sky fade + petals + ships).
- **whimsical** and **thalassa** are standalone Christian designs. They share the music file and the Cormorant/Manrope type.

## Unassigned slugs
None. The sitemap lists exactly 14 demos and product cards: Agent A's 8 plus these 6. One quirk: the product card is `product-card-save-the-date-city-2`, but the demo slug is `savethedate-city2`.

## Failures / caveats
- **Stitched screenshots:** full-page screenshots are stitched from viewport segments, because Playwright full-page captures crashed on these tall pages. As a result, fixed and sticky overlays repeat in every segment.
- **Extra recordings:** `whimsical` (both viewports) and `raabta` (mobile) also keep the older full-scroll `demo-*-recording.webm` from the first run. raabta's is 35 MB.
- **Desktop cold loads:** the first desktop cold-load recordings for meenaya and thalassa were blank white for 4–8 s. Both were re-recorded at 20 s, with frames out to 16 s.
- **Motion values:** the values in `animations.json` are parsed from minified Framer JS, and identifier values were resolved heuristically. Check anything that looks odd against `../framer-source/*.mjs`.
- **template-data.json:** the groom's-family names in raabta and raabta-2 are inferred from reading order and flagged as inferred in the JSON.
- **Assets:** none are missing after re-validation. The earlier DNS outage left no lasting gaps.
