# New Wedding Invite Concepts — Perspective B

2026-11-27 · Independent design concepts for Indian and NRI animated web wedding invitations (₹4,000–5,000 tier).

## Shared Design Ground Rules

Every concept below is built for the emotional weight of a marriage — zero gimmicks, zero clichés (no palaces, peacocks, jharokhas, caricatures, or airport/constellation metaphors), and **no heavy custom illustration**. Each relies on typography, the couple's own photography, light, motion, layout, and CSS-native materiality (cotton paper, translucent vellum, woven bookcloth, lime plaster, raw silk, gold foil).

Every concept also inherits the v1 operational spine established in our market, content, and UX research:

- **Personal-link first (`?g=<token>`):** household-addressed welcome, dynamic WhatsApp OG preview, guest-scoped events (Tier 1/2/3 without social friction), pre-filled per-event RSVP with adult/child headcount, Veg/Jain/Halal dietary flags, and a 1-tap WhatsApp/phone RSVP fallback for elders.
- **Universal cultural respect:** opt-in sacred invocations (never hardcoded deities; clean secular mode; visual separation for Sikh _Anand Karaj_ from cocktail cards; symmetric `partnerA`/`partnerB` model).
- **Indic typography hygiene:** zero CSS `letter-spacing` and zero character-splitting `<span>` animations on Devanagari, regional Indic, or RTL Urdu text — animate whole lines or words via clip masks and opacity so OpenType _jodakshare_ (conjuncts), Marathi _ळ_, and the _shirorekha_ never break.
- **Logistics & lifecycle:** per-event Google Maps + `.ics` calendar download + dress code + optional exact _Muhurat_; travel/stay dossier; warm _"no boxed gifts"_ opt-in; timezone-aware livestream card; countdown with before / day-of / after keepsake states; opt-in gesture-gated music with smooth fade and persistent mute toggle; elder mode (larger type, static transitions) and `prefers-reduced-motion`.
- **Budget-Android performance bar:** LCP ≤ 2.5 s on 4G mid-range Android (₹10–12K device in WhatsApp in-app WebView), total above-the-fold payload ≤ 1.2 MB, compositor-only motion (`transform`, `opacity`, `clip-path`).

---

## Concept 1 · Patra _(The Letter)_

### One-line promise

A private letterpress invitation from two families on 600gsm cotton rag, sealed beneath translucent vellum that lifts away to reveal the couple and their signed note.

### The emotional truth

Before wedding invitations became PDFs dropped into 200-person WhatsApp groups, being invited to a wedding meant a family sitting down to write your household's name on heavy paper by hand. That act said: _we thought of you, and there is a seat kept for you._ In an era of mass forwards, an invitation that opens as a real, personal letter addressed to one family — signed in the couple's own ink — restores the quiet dignity of being personally invited.

### Why a couple pays ₹4,000–5,000

- Couples who want bespoke letterpress stationery (_Smythson_ / _Crane_ / Bombay heritage press craft) easily spend ₹1,000–2,000 _per boxed card_ in print. _Patra_ gives them that unmistakable museum-stationery prestige on every guest's phone, plus per-event RSVP, maps, `.ics`, and bilingual Marathi/Hindi typography.
- It solves the #1 couple anxiety surfaced in community discussions: **not every couple has a magazine-grade 20-photo pre-wedding shoot.** _Patra_ looks extraordinary with just 2–4 intimate photographs — and still feels complete with a single portrait.
- The handwritten signatures and optional 20-second voice welcome make the site feel unmistakably _theirs_, impossible to mistake for a ₹299 template.

### Why parents forward it

Parents resist web invites because they ask _"Where is the real card?"_ _Patra_ looks immediately recognizable to every generation as the finest formal _Patrika_ / cotton-rag wedding suite they have ever held — crisp dark walnut ink on warm ivory paper, clear literary Marathi/Hindi blessings at generous readable size, and zero dark-mode squinting or confusing UI tricks. Fathers and mothers forward it with genuine pride because it honors their hospitality and lineage.

### The signature moment

**Lifting the Vellum.** The invite opens full-bleed on a translucent butter-paper vellum sheet resting directly over the couple's portrait (softened gently behind the veil). Pressed into the vellum in debossed walnut ink and matte gold foil are only three things: the optional invocation, the guest household's name (_"For the Deshmukh Family"_), and a crimson-kumkum wax dot labelled _"Unfold the letter"_. Tapping (or gently scrolling) smoothly lifts and peels the vellum sheet upward along a soft perspective fold — a subtle specular light line sweeps across the translucent sheet as it clears, bringing the couple's portrait underneath into crisp focus while the acoustic score (or couple's spoken greeting) fades in over 1.8 s and the letter unfolds directly below.

### Section-by-section scroll narrative (~9.5 vh on phone)

| Section                                  | Length       | What happens                                                                                                                                                                                                                                                                                                                                                                                                             |
| ---------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **1. Vellum Cover & Gate**               | 1.0 vh       | Translucent CSS cotton-vellum veil over soft-focused couple portrait; guest family name set in centered embossed serif + optional Devanagari invocation + kumkum seal tap target (`Unfold the letter` / `Open quietly`). Earns audio gesture cleanly.                                                                                                                                                                    |
| **2. Portrait & Masthead**               | 1.1 vh       | As vellum lifts, full-bleed warm portrait settles with a slow 6 s scale-in (`1.04→1.0`). Below the portrait sits the crisp letterpress masthead: couple names in high-craft Latin & Devanagari, wedding dates, city, and persistent top-right `अ / A`, `Elder view`, and `♪` controls.                                                                                                                                   |
| **3. The Personal Letter**               | 1.3 vh       | On 600gsm cotton rag (`#F6F1E7`), a sincere 90–120 word letter addressed directly to the guest family (_"Dearest Joshi Family,"_), co-voiced with both sets of parents (_"With the blessings of..."_). Ends with the couple's **actual handwritten signatures** (SVG trace or high-contrast multiply scan) + an optional understated **Voice Note bar** (_"Listen to a 20s note from Kavya & Siddharth"_).               |
| **4. The Suite — Event Insert Cards**    | 0.75 vh each | Styled like thick, beveled letterpress insert cards stacked vertically with subtle paper-edge shadows (`1px` warm highlight + `2px` soft drop). Each card carries its own understated top foil hairline color (turmeric, leaf, vermilion, midnight), event name, 1-sentence ritual context, date, time (+ exact _Muhurat_), dress code, 1-tap Google Maps, and `.ics` download. Only the guest's invited inserts appear. |
| **5. Quiet Interlude — Selected Frames** | 1.0 vh       | 3–5 curated photos mounted inside clean recessed letterpress plate marks (no sliders or heavy carousels — asymmetric editorial 1-up / 2-up rhythm with brief handwritten date captions).                                                                                                                                                                                                                                 |
| **6. Travel, Stay & Practical Guide**    | 1.1 vh       | Clean folded-card dossier: Getting There, Hotel Room Block, Shuttles, Weather, Hospitality WhatsApp desk, plus a 6-item scannable FAQ accordion (attire, children, gifting _"no boxed gifts"_ note, optional timezone-aware livestream card).                                                                                                                                                                            |
| **7. Reply Card (Smart RSVP)**           | 1.1 vh       | Styled after a classic engraved RSVP card: guest household pre-filled, per-event checkboxes, adult/child headcount steppers, Veg/Jain/Halal/allergy chips, optional blessing line, plus a prominent _"Prefer to reply on WhatsApp or call?"_ elder link. Submitting stamps a crisp blind-debossed confirmation seal with a 1-tap `Add all my events (.ics)` bundle.                                                      |
| **8. Closing & Keepsake Countdown**      | 0.9 vh       | Compact engraved countdown (automatically flips to _"Today"_ and post-wedding _"Thank you for celebrating with us"_ keepsake note + photo-drop link), parents' warm closing note, and a discreet removable credit.                                                                                                                                                                                                       |

### Palette, typography, and photo treatment

- **Palette:**
  - 600gsm cotton rag: `#F6F1E7`
  - Pressed paper recess / card tint: `#EFE7D8`
  - Translucent vellum veil: `rgba(252, 249, 242, 0.86)` (solid `#FAF6EE` reduced-motion fallback)
  - Deep walnut ink: `#241D18`
  - Secondary sepia ink: `#5E5146`
  - Burnished matte gold foil: `#B48B44`
  - Kumkum / wax seal accent: `#9E2A2B`
  - Hairline rules & plate marks: `#DDD4C5`
- **Typography (Google Fonts, Devanagari-capable & Marathi-safe):**
  - Latin Display & Letter Body: **Newsreader** (variable `wght` + `opsz`, Roman & Italic — razor-sharp optical sizing from 68 px names down to 16 px letter prose).
  - Devanagari Display & Formal Letter (Marathi-safe): **Tiro Devanagari Marathi** (rooted in 19th-century Nirnaya Sagar Press metal letterpress; preserves authentic vertical Marathi _jodakshare_ and _ळ_).
  - Handwritten Marginalia / Signature Fallback: **Kalam** (Devanagari + Latin, Marathi-safe — used only for short marginal dates/postscripts or if couple omits scanned signatures).
  - UI, Schedules & RSVP Controls: **Mukta** (Devanagari + Latin, 400/500/600).
- **Photo treatment:** Subtle warm silver-gelatin / cotton-print balance (shadows lifted slightly to `#241D18`, warm highlights `#FAF5EC`, gentle 8% paper-grain overlay pre-composited or single 24 KB tiling PNG) framed inside a crisp `1px` recessed letterpress plate deboss so smartphone portraits and pro editorial shots feel printed on the same stock.

### Motion language

**"Paper, ink, and breath."**

- **Intro & vellum peel:** Overdamped, weighted motion — the vellum lifts via `transform: perspective(1200px) rotateX(18deg) translateY(-108%)` over `1.9 s` (`cubic-bezier(0.22, 1, 0.36, 1)`) while a CSS linear-gradient sheen glides across the fold; the portrait beneath scales gently `1.05→1.0` over `5.5 s`.
- **Section entrances:** Every insert card rises `22 px` and settles (`900 ms`, `cubic-bezier(0.16, 1, 0.3, 1)`), with its `1px` gold hairline drawing outward from center (`scaleX(0→1)`, `700 ms`).
- **Ink reveal:** Handwritten SVG signature traces smoothly (`stroke-dashoffset`, `1.8 s`, ease-out) once scrolled into view. Devanagari text never splits per character; entire lines rise cleanly from an overflow mask.
- **Idle loops (subtle, out-of-phase):** Soft gold-foil sheen shift across the seal (`9 s` loop) and gentle ambient opacity pulse on the optional voice-note play ring (`4.2 s`), paused off-screen.
- **Reduced motion & Elder mode:** Vellum dissolves cleanly (`300 ms` fade) with no 3D fold; all text starts at `18 px` minimum body size with zero parallax.

### What the couple supplies, plus fallback

- **Ideal:** 2–6 portraits (1 strong hero portrait + 1–5 candid frames), 90–120 word personal letter (guided by 3 warm templates in intake), 2 signatures written in black pen on white paper (photographed on phone), optional 15–25 s voice greeting (MP3/M4A recorded via WhatsApp voice note).
- **Fallbacks:**
  - _Weak or zero photos:_ The vellum lifts to reveal a monumental blind-debossed **Typographic Monogram Plate** (couple's initials + Devanagari ligature + wedding date inside an engraved hairline frame) — zero empty image holes, looks like pure _Mrs. John L. Strong_ luxury stationery.
  - _No handwritten signatures:_ Automatically typeset in `Kalam` italic with a warm ink tone.
  - _No voice note:_ Voice bar omits cleanly; opt-in gentle instrumental flute/acoustic track plays instead.

### Public reference links

- https://www.smythson.com/
- https://www.crane.com/
- https://www.mrsstrong.com/
- https://www.awwwards.com/sites/dior-mothers-day-2023
- https://www.awwwards.com/sites/aesop-aromatique-candles

### Build and performance risk

**Low.** Pure CSS materiality (one ≤ 25 KB seamless cotton-fiber tile, subtle `text-shadow` letterpress deboss, CSS gradient foil sheen) plus 3–6 responsive AVIF photos (≤ 850 KB above the fold). **Watch-out:** avoid live `backdrop-filter: blur()` on the full-screen vellum layer on budget Android (causes frame drops during the peel animation); instead, render a pre-blurred tiny (≤ 18 KB) placeholder copy of the hero image directly beneath the translucent vellum layer and crossfade it out as the vellum lifts — identical frosted-vellum optical physics at rock-solid 60 fps on ₹10K devices.

### Honest scores (1–10)

| Emotional resonance | Sellability | Elder appeal | Uniqueness | Buildability |
| :-----------------: | :---------: | :----------: | :--------: | :----------: |
|        **9**        |    **9**    |    **10**    |   **8**    |    **9**     |

---

## Concept 2 · Virasat _(The Family Album)_

### One-line promise

A linen-bound heirloom family monograph that opens from both parents' wedding portraits into the couple's own celebration — inscribed by name to each guest household.

### The emotional truth

An Indian wedding is never just two individuals deciding to marry; it is **two generations of family history, sacrifice, and love converging into a new chapter**. What brings parents and grandparents to tears isn't floral decor or countdown clocks — it is seeing their own wedding portrait honored beside their child's, seeing _Aaji–Aajoba_ or _Dada–Dadi_ remembered with reverence, and realizing their family's story is being carried forward.

### Why a couple pays ₹4,000–5,000

- It turns a disposable wedding link into a **keepsake art monograph** (inspired by _MACK_ photography books and the _Indian Memory Project_) that guests actually bookmark, screen-record, and revisit months later.
- For urban and NRI couples trying to bridge modern minimalist taste with deep gratitude for their parents, _Virasat_ achieves both effortlessly: museum-grade editorial restraint with devastating emotional warmth.
- Zero competitor in the ₹299–₹10,000 Indian invite space tells a multi-generational family story; couples buying it know nobody in their circle has ever sent anything like it.

### Why parents forward it

When a mother opens her child's wedding link and sees her own 1991 wedding photograph gently preserved in archival sepia under _"Plate I · Where We Begin"_ — paired beside the groom's parents from 1994, leading directly into her child's 2026 portrait — she will not merely approve of the digital invite. **She will cry, call her siblings, and forward it to every family group on WhatsApp within five minutes.**

### The signature moment

**The Bookcloth Cover Turn & Generations Spread.** The invite opens as a tactile, deep heirloom-garnet raw-silk hardcover volume (`#2A181B`, CSS woven-linen crosshatch texture, blind-debossed cover inset, gold-foil stamped couple names, year, and a small tipped-in portrait). Tapping **"Open the Volume"** smoothly turns the heavy weighted hardcover board open to the left (CSS 3D `rotateY` with a soft moving spine crease shadow — damped, zero scroll-jacking) onto creamy archival book paper. Immediately inside sits the **Ex Libris Bookplate** inscribed specifically to the visiting household (_"This volume is inscribed for The Mehta Family · Copy No. 042"_). Scrolling down reaches **The Generations Spread**: quiet sepia archival portraits of both sets of parents on _their_ wedding days (`1991 · Pune` / `1994 · Chandigarh`) connected by a single drawn gold hairline into the couple's full-color editorial portrait (`2026 · Udaipur`).

### Section-by-section scroll narrative (~10.5 vh on phone)

| Section                                    | Length      | What happens                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------------------------------------------ | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. The Bookcloth Cover (Gate)**          | 1.0 vh      | Deep raw-silk hardcover (`#2A181B`) with CSS linen weave, subtle spine bevel on the left edge, recessed blind-debossed frame holding a small tipped-in portrait, gold-stamped names + year, and `"Open the Volume"` button (earns audio gesture; quiet classical tanpura/strings fade in).                                                                                                                                 |
| **2. Flyleaf & Ex Libris Bookplate**       | 1.0 vh      | Cover opens onto warm archival rag (`#F4EEE3`). Centered framed collector's bookplate: optional invocation, _"Inscribed for The Mehta Family · Copy No. 042"_, wedding dates, city, and a clean **Table of Contents** listing _only_ this family's invited ceremonies with anchor jumps.                                                                                                                                   |
| **3. Plate I — The Families Before Us**    | 1.4 vh      | **The emotional core.** Two archival sepia-toned plates of both sets of parents' wedding photos (with marriage year & city) + respectful honor line for grandparents (including _"In loving memory of..."_ where applicable). A delicate vertical gold rule connects down to...                                                                                                                                            |
| **4. Plate II — The Next Chapter**         | 1.2 vh      | Full-bleed color editorial portrait of the couple rising smoothly out of archival mat framing, with a crisp 2–3 beat story caption (capped at 100 words, toggleable off).                                                                                                                                                                                                                                                  |
| **5. Plates III–VII — The Gatherings**     | 0.8 vh each | Each ceremony is laid out like an exhibition catalogue entry (`PLATE 03 · FRIDAY, 14 NOVEMBER · 11:00 AM`). Features a tipped-in photograph (with CSS archival paper photo-corners), ceremony title in Devanagari + Latin, 1-line cultural note, exact _Muhurat_, dress code, 1-tap Google Maps, and `.ics` add-to-calendar. Subtle alternating linen-mat (`#E8DFD0`) and rag (`#F4EEE3`) page tones give rhythmic pacing. |
| **6. Appendix — Travel, Stay & Etiquette** | 1.1 vh      | Clean index-style concierge guide: airport transfers, hotel room block, weather, hospitality WhatsApp desk, scannable FAQ accordion, warm _"no boxed gifts"_ note, and timezone-aware livestream plate for elders abroad.                                                                                                                                                                                                  |
| **7. The Guest Ledger (Smart RSVP)**       | 1.1 vh      | Styled like an archival guestbook sign-in: pre-filled household name, per-event attendance, adult/child count, dietary flags (Veg/Jain/Halal/allergies), optional 1-line blessing for the album, plus a clear WhatsApp/phone RSVP option for elders.                                                                                                                                                                       |
| **8. Colophon & Keepsake**                 | 0.9 vh      | Archival countdown (transitions post-wedding into _"Vol. I Completed · View Wedding Photographs"_ link), family thank-you colophon, and discreet studio mark.                                                                                                                                                                                                                                                              |

### Palette, typography, and photo treatment

- **Palette:**
  - Raw-silk bookcloth cover: `#2A181B` (deep heirloom garnet-umber; alternate forest-slate `#1B2622` skin for communities preferring non-red covers)
  - Spine shadow: `#140B0C`
  - Antique gold foil stamping: `#C9A45C`
  - Archival rag paper: `#F4EEE3`
  - Warm linen mat band: `#E8DFD0`
  - Carbon ink: `#1F1B18`
  - Archival sepia caption ink: `#6E6155`
  - Hairline rules & corner mounts: `#D4C8B4`
- **Typography (Google Fonts, Devanagari-capable & Marathi-safe):**
  - Latin Display & Book Prose: **EB Garamond** (variable `wght` 400–800 + classic italics — authentic bookplate and monograph gravitas).
  - Devanagari Display: **Eczar** (expressive sculptural contrast for couple names and chapter titles; Marathi-safe).
  - Devanagari Body & Blessings: **Martel** (authoritative editorial print serif with full Marathi _ळ_ and conjunct clarity).
  - Plate Numbers, Timestamps & UI: **IBM Plex Sans Devanagari** + **IBM Plex Mono** (crisp `PLATE 04 · 14 NOV 2026` metadata and accessible RSVP controls).
- **Photo treatment:** Intentional archival contrast — parents' vintage photos are graded in our build pipeline to a unified warm silver-sepia (`shadows #2B211A`, `highlights #F2E7D5`, gentle film grain) so faded 1980s Kodak prints and sharp phone scans look equally museum-curated; the couple's modern photos bloom in rich, warm editorial color inside crisp paper mats and CSS-drawn corner mounts.

### Motion language

**"Heavy rag paper and turned boards."**

- **Cover turn:** `1.6 s` overdamped rotation (`cubic-bezier(0.25, 1, 0.35, 1)`) on the cover board (`transform-origin: left center`), paired with a shifting linear-gradient spine shadow that deepens and clears cleanly.
- **Lineage thread:** The vertical hairline connecting Parents (`Plate I`) to Couple (`Plate II`) draws smoothly on scroll (`scaleY(0→1)`, GPU transform).
- **Plate reveals:** Photos settle gently into their archival mats (`translateY(18px)→0`, `opacity 0→1`, `850 ms`), while tipped-in photo corners softly snap into register `120 ms` later.
- **Idle loops:** Barely perceptible matte-gold shimmer across the cover foil (`11 s` loop) and soft `1.0→1.03` breathing drift on the hero plate (`9 s`).
- **Reduced motion & Elder mode:** Cover opens via a clean `350 ms` cross-dissolve instead of 3D rotation; generous reading contrast (`> 11:1` carbon on rag) throughout.

### What the couple supplies, plus fallback

- **Ideal:** 2 archival wedding photos of both sets of parents (even smartphone photos taken of framed living-room prints work after our sepia grading pipeline!), 4–8 couple portraits, brief parent/grandparent lineage lines, optional 1-paragraph note.
- **Fallbacks:**
  - _No parent wedding photos (or sensitive/complex family histories, single/divorced parents, second marriage):_ `Plate I` gracefully switches to a **Typographic Family Lineage & Blessings Plate** — honoring parents, grandparents, chosen family, or children co-hosting in monumental centered bookplate typography, with zero missing-photo awkwardness.
  - _Minimal couple photos:_ The monograph runs as a pure typographic & single-portrait collector's edition.

### Public reference links

- https://indianmemoryproject.com/
- https://mackbooks.co.uk/
- https://www.rawmango.com/
- https://aperture.org/
- https://www.map-india.org/

### Build and performance risk

**Low–Medium.** Payload stays lean (~1.0–1.3 MB above the fold; archival sepia parent scans compress aggressively into ≤ 45 KB AVIFs). **Watch-outs:** (1) CSS 3D `rotateY` cover turns can clip or jitter inside older Android WhatsApp WebViews if `backface-visibility` and `overflow: clip` aren't tightly bounded — use a clean feature-tested 2D weighted slide+shadow fallback on low-RAM devices; (2) studio QA must run a 3-minute crop & sepia-normalisation pass on couple-supplied parent photos so flash glare from glass frames never ships raw.

### Honest scores (1–10)

| Emotional resonance | Sellability | Elder appeal | Uniqueness | Buildability |
| :-----------------: | :---------: | :----------: | :--------: | :----------: |
|       **10**        |    **9**    |    **10**    |   **9**    |    **8**     |

---

## Concept 3 · Dhoop _(Morning to Midnight)_

### One-line promise

An editorial journey through the living sunlight of the wedding — shifting smoothly from courtyard morning gold to _Godhuli_ amber to diya-lit midnight as you scroll through each celebration.

### The emotional truth

Years after a wedding, nobody remembers the font on the welcome board — they remember **the quality of light across those days**: the crisp morning _dhoop_ across a turmeric-yellow Haldi courtyard, the shaded afternoon laughter of Mehendi, the molten honey-gold hour of the ceremony, and the warm flicker of brass lamps against an indigo evening sky. Every Indian wedding is a choreography of hours, and honoring that passage of light turns a schedule into a sensory memory before it even happens.

### Why a couple pays ₹4,000–5,000

- Directly captures the _Vogue India_ / _House on the Clouds_ / _Stories by Joseph Radhik_ editorial standard that modern destination and NRI couples spend lakhs trying to capture in their photography — now echoed from the very first WhatsApp link.
- Turns the most utilitarian part of any invite (**the multi-day itinerary**) into the visual centerpiece: instead of six identical boxes, each event genuinely _feels_ like its hour of the day.
- Adapts intelligently to every Indian community's real ritual clock (morning-first Maharashtrian, Tamil, Kannada, Malayali, and Sikh _Anand Karaj_ weddings glow at radiant sunrise; North Indian / Bengali / Muslim evening ceremonies crest in amber twilight and lamp-lit night).

### Why parents forward it

Light, dawn (_Prabhat_), _Godhuli Bela_ (golden twilight), and _Diya_ glow are deeply auspicious Indian imagery that require zero explanation to elders — yet carry none of the gaudy gold-on-maroon palace fatigue. The sunlit lime-plaster opening feels clean, dignified, and joyous; the schedule is unmistakably chronological and crystal clear to navigate.

### The signature moment

**The Passing Sun (_Chhaya & Dhoop_).** The hero opens on an editorial full-bleed portrait framed by an architectural diagonal shaft of warm morning sunlight (pure CSS soft-edged `linear-gradient` / `conic-gradient` verandah light beams drifting subtly as if tree leaves sway outside). As the guest scrolls through the wedding's hours, **the ambient sun crosses the entire page**: a slender solar-arc timeline glides quietly along the edge, soft architectural shadows lengthen and pivot beneath photo plates, and the page's CSS custom properties (`--ground`, `--surface`, `--ink`, `--sun-glow`) crossfade across four curated lighting chapters — culminating in the evening Reception blooming gently into warm brass lamp-light over deep twilight indigo.

### Section-by-section scroll narrative (~10.5 vh on phone)

| Section                                         | Length       | What happens                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ----------------------------------------------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. First Light — Hero & Personal Welcome**    | 1.3 vh       | Sunlit lime-washed _chuna_ stone (`#F7F2E8`) washed with drifting diagonal verandah light shafts. Guest family is welcomed into _their_ span of hours (_"The Kulkarni Family · Join us from morning light to midnight"_ — or, for Reception-only Tier-3 guests, opens directly in golden twilight: _"Join us for an evening of celebration"_). Monumental tall serif couple names + Devanagari + dates + subtle `"Begin the Day"` audio/scroll prompt.                                                                                                      |
| **2. Morning Courtyard — Blessings & Families** | 1.1 vh       | Crisp dawn palette. Parents' and grandparents' blessings set with generous architectural whitespace, accompanied by a candid sunlit portrait framed with soft moving verandah shadow.                                                                                                                                                                                                                                                                                                                                                                       |
| **3. The Hours — Time-Synced Event Chapters**   | 0.85 vh each | Each event inhabits its authentic light band: **Morning** (Haldi / _Anand Karaj_ / _Muhurtham_: luminous lime-stone + morning gold `#C8943E`), **Afternoon** (Mehendi / Lunch: warm linen `#F2E7D5` + terracotta & leaf shadows), **Golden Hour** (_Godhuli_ Pheras / Sunset _Lagan_: honeyed ochre `#EBD2AE` + vermilion sun `#B84A27`), **Evening** (Sangeet / Nikah / Reception: velvet slate-indigo `#171620` + glowing brass `#E0B45A`). Every chapter shows exact time + _Muhurat_, venue, 1-tap Google Maps, dress code, ritual context, and `.ics`. |
| **4. Golden Hour — Curated Gallery**            | 1.1 vh       | 4–6 editorial frames arranged in an asymmetric _Cereal_-inspired magazine spread; a soft radial golden-hour glow settles across each frame on enter.                                                                                                                                                                                                                                                                                                                                                                                                        |
| **5. Twilight — Travel, Stay & Cultural Guide** | 1.1 vh       | Clean dusk-toned concierge cards (airport shuttles, room block, weather by morning/evening temperature, hospitality WhatsApp desk, scannable FAQ accordion, opt-in livestream & _"no boxed gifts"_ note).                                                                                                                                                                                                                                                                                                                                                   |
| **6. Candlelight — Smart RSVP**                 | 1.1 vh       | Deep indigo night (`#171620`) lit by a warm brass glow around the RSVP folio. Per-event checkboxes (each marked with its small sun/dusk/moon icon), adult/child counts, dietary flags, and 1-tap WhatsApp fallback. Confirming lights a small warm brass diya gleam beside the guest family's name.                                                                                                                                                                                                                                                         |
| **7. Midnight & Keepsake**                      | 0.9 vh       | Minimalist brass-on-indigo countdown (auto-flips on wedding day and after-state), closing gratitude from both families, and discreet studio mark.                                                                                                                                                                                                                                                                                                                                                                                                           |

### Palette, typography, and photo treatment

- **Palette (4 continuous light states via CSS variables):**
  - _Prabhat_ (Dawn / Morning): lime-plaster `#F7F2E8`, sandstone ink `#2B231D`, morning gold `#C8943E`, warm stone `#EAE1D0`
  - _Dophar_ (Courtyard Afternoon): warm linen `#F2E7D5`, terracotta `#8C4B32`, courtyard olive `#465B43`, umber ink `#2E241E`
  - _Godhuli_ (Golden Hour): honeyed ochre `#EBD2AE`, warm amber `#C77A2E`, vermilion accent `#B84A27`, deep bronze ink `#2B1C14`
  - _Raat_ (Diya Night): velvet slate-indigo `#171620`, dark slate card `#201F2D`, warm brass `#E0B45A`, candlelit parchment `#F3ECE0`, diya ember `#D97A38`
- **Typography (Google Fonts, Devanagari-capable & Marathi-safe):**
  - Latin Display: **Instrument Serif** (tall, sculpted architectural proportions evoking stone pillars and long shadows; Roman & Italic).
  - Devanagari Display & Editorial Body: **Noto Serif Devanagari** (multi-weight variable clarity, full Marathi _ळ_ and conjunct accuracy across both sunlit light and deep indigo bands).
  - Schedule, Timestamps & UI: **Hind** (Devanagari + Latin humanist sans, crystal-clear legibility for hours, maps, and RSVP forms).
- **Photo treatment:** Subtle per-chapter CSS ambient tint overlays (soft morning warmth, honeyed golden-hour rim vignette, low-key evening warmth) so mismatched pre-wedding photos harmonize with the lighting chapter they sit in without heavy client-side filters.

### Motion language

**"Sunlight shifting across a wall."**

- **Intro:** Slow `5.2 s` arrival — warm diagonal light shafts sweep gently across the lime-plaster hero (`transform: translateX` + opacity), couple names emerge cleanly from baseline masks (`1.4 s`, `cubic-bezier(0.16, 1, 0.3, 1)`), and the hero portrait blooms gently (`scale 1.06→1.0`).
- **Time-of-day transitions:** Anchored to section boundaries via `IntersectionObserver` driving smooth `900 ms` CSS color/background transitions (never per-pixel JS scroll repaint loops!) so contrast ratios stay strictly WCAG-safe (`≥ 7:1` in every chapter) and frame rates stay locked on Android.
- **Shadow drift:** Subtle CSS scroll-driven `translateX` on lightweight pre-blurred SVG/gradient verandah shadow overlays (`prefers-reduced-motion` locks them still).
- **Idle loops:** Gentle tree-canopy light dapple swaying over `14 s` (low-amplitude opacity/transform drift) and warm evening brass glow breathing over `7 s`.

### What the couple supplies, plus fallback

- **Ideal:** 4–8 photos spanning bright daytime candids and moody evening portraits, ceremony timings (used directly to sequence the light chapters!), venue details, optional ambient instrumental score.
- **Fallbacks:**
  - _Single-event or evening-only wedding:_ Automatically compresses into a two-chapter **Golden Hour → Diya Night** arc so the lighting feels intentional, never forced.
  - _Few or uneven photos:_ Daylight/evening architectural light-and-shadow CSS compositions frame giant `Instrument Serif` + `Noto Serif Devanagari` typography between the 1–2 supplied portraits.

### Public reference links

- https://www.houseontheclouds.com/
- https://www.storiesbyjosephradhik.com/
- https://www.aman.com/
- https://www.suryagarh.com/
- https://readcereal.com/

### Build and performance risk

**Medium.** Light shafts and time-of-day palettes are pure CSS gradients and custom properties (tiny asset footprint, ~950 KB–1.2 MB initial load). **Watch-outs:** (1) Continuous scroll-interpolated background colors can cause brief unreadable mid-gray contrast states or paint thrashing on budget Android — solve by using discrete section-anchored palette transitions with locked high-contrast text pairs; (2) bright daytime photos sitting inside the indigo night section can look pasted-on unless framed with a dark warm vignette mat during studio prep.

### Honest scores (1–10)

| Emotional resonance | Sellability | Elder appeal | Uniqueness | Buildability |
| :-----------------: | :---------: | :----------: | :--------: | :----------: |
|        **8**        |    **8**    |    **8**     |   **9**    |    **7**     |

---

## Concept 4 · Dehleez _(The Threshold)_

### One-line promise

Crossing a quiet teak-and-brass threshold engraved with your family's name into a sunlit family home where every celebration unfolds like a room prepared for your arrival.

### The emotional truth

In Indian culture, inviting someone to a wedding is welcoming them across the **dehleez** — the threshold of your home. Long before destination hotels and event planners, families swept the courtyard, hung fresh greenery at the door, and stood at the entrance waiting to greet every relative by name. Most digital invites feel like event flyers or apps; _Dehleez_ restores the intimate emotional grace of **being welcomed into a family's home**.

### Why a couple pays ₹4,000–5,000

- Couples hosting heritage-home, courtyard, boutique-resort, or destination weddings want their invite to radiate **warm Indian luxury hospitality** (the quiet world of _Studio Mumbai_, _Good Earth_, and _Sabyasachi's_ Calcutta flagship) rather than loud banquet glitz.
- Includes two genuinely helpful luxury details no rival has: **tactile CSS raw-silk dress-code swatches** on every event room (so guests — especially NRI and non-Indian friends — immediately _see_ the palette rather than guessing what _"Festive Indian Pastels"_ means) and an **Aman-grade Guest Concierge dossier** for travel, airport pickups, and room blocks.

### Why parents forward it

Every Indian parent understands hospitality as their highest point of pride. Seeing their guest's family name engraved respectfully on a brass nameplate at the threshold, reading warm host wording (_"Our doors are open for you"_), and having crystal-clear directions, timings, and a polite _"Save your seat at our table"_ RSVP makes parents feel like gracious hosts from the very first tap.

### The signature moment

**Crossing the Threshold.** The viewport opens on two tall, minimalist **teakwood-and-brass architectural doors** rendered entirely in refined CSS (subtle dark-teak grain micro-texture, recessed architectural moulding bevels, and a slender brushed-brass vertical seam down the center). Mounted across the brass seam is a sculpted nameplate engraved specifically for the visiting household: _"Welcoming The Nair Family"_. Tapping **"Step Inside"** parts the two weighted wooden panels outward with realistic architectural heft — revealing the couple's luminous full-bleed portrait framed inside the sunlit doorway as soft ambient sound (warm acoustic strings or tanpura, opt-in) welcomes them across the threshold.

### Section-by-section scroll narrative (~10 vh on phone)

| Section                                     | Length       | What happens                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. The Threshold Doors (Gate)**           | 1.0 vh       | Minimalist double teak panels (`#2C211B`) with recessed architectural shadow grooves, vertical brushed-brass seam (`#C59E57`), engraved guest nameplate (_"Welcoming The Nair Family"_), optional invocation above, and `"Step Inside"` gesture button (unlocks opt-in audio).                                                                                                                                |
| **2. The Doorway — Couple & Date**          | 1.1 vh       | Doors part onto warm lime-washed courtyard plaster (`#F5EFE6`). The couple's tall 3:4 portrait stands centered inside a subtle recessed wall-alcove frame, paired with sculptural Latin & Devanagari names, dates, and city.                                                                                                                                                                                  |
| **3. The Verandah — Hosts & Blessings**     | 1.0 vh       | Warm, hospitality-led welcome from both families (_"Two homes opening their doors as one"_), parents' and grandparents' blessings, and an optional short 3-beat story tucked neatly like framed verandah prints.                                                                                                                                                                                              |
| **4. The Rooms — Multi-Event Celebrations** | 0.85 vh each | Each event opens as a calm spatial card framed by hairline architectural proportions and a **woven CSS raw-silk dress-code ribbon** (e.g., turmeric chanderi, courtyard emerald silk, ivory tussar, midnight velvet — pure CSS woven crosshatch sheen + textile label). Includes exact time & _Muhurat_, 1-sentence ritual guide, venue + Google Maps, and `.ics`. Only the household's invited rooms appear. |
| **5. The Courtyard — Curated Portraits**    | 1.0 vh       | 4–6 couple photos hung with subtle architectural wall-mat shadows (tall doorway crops alternating with wide courtyard stills), tap-to-enlarge lightbox.                                                                                                                                                                                                                                                       |
| **6. The Guest Room — Travel & Concierge**  | 1.2 vh       | Luxury hotel-style welcome dossier: Getting There (airport/rail transfer windows), Stay & Room Block codes, Weather & Footwear notes, Hospitality WhatsApp desk, scannable FAQ accordion, plus opt-in _"no boxed gifts"_ & livestream card.                                                                                                                                                                   |
| **7. The Courtyard Table — Smart RSVP**     | 1.1 vh       | Framed warmly as _"Save your seats at our table"_: pre-filled household, per-event attendance, adult/child headcounts, Veg/Jain/Halal/allergy care, and a prominent elder-friendly call/WhatsApp RSVP bar.                                                                                                                                                                                                    |
| **8. Warm Farewell & Countdown**            | 0.9 vh       | Clean brass-ruled countdown (before / today / after thank-you keepsake state) and a warm farewell line from both families.                                                                                                                                                                                                                                                                                    |

### Palette, typography, and photo treatment

- **Palette:**
  - Warm Burma teakwood (doors): `#2C211B`
  - Teak shadow recess: `#1C1410`
  - Brushed antique brass: `#C59E57`
  - Lime-washed courtyard (_chuna_): `#F5EFE6`
  - Raw tussar silk surface: `#E9DEC9`
  - Deep alta / vermilion micro-accent: `#8E2924`
  - Courtyard moss-sage: `#3E5242`
  - Charcoal ink: `#1F1B18`
- **Typography (Google Fonts, Devanagari-capable & Marathi-safe):**
  - Latin Display & Prose: **Spectral** (Production Type's sculpted architectural serif, 300–600 + crisp italics).
  - Devanagari Display: **Gotu** (Ek Type's refined, contemporary calligraphic Devanagari — architectural warmth, Marathi-safe).
  - Devanagari Formal Blessings & Concierge UI: **Tiro Devanagari Marathi** (blessings) + **Noto Sans Devanagari** (crisp multilingual schedules, maps, and RSVP).
- **Photo treatment:** Framed strictly in architectural aspect ratios (`3:4` doorway portraits and `16:10` horizontal stills) inside recessed plaster wall mats (`inset` hairline shadow + warm neutral color balance `#F5EFE6` highlights / `#241B16` shadows) so every photograph feels hung inside a serene heritage home.

### Motion language

**"Heavy timber, brushed brass, quiet breath."**

- **Door parting:** Weighted, overdamped horizontal slide (`translateX(±100%)` with subtle `2deg` perspective hinge shadow, `1.7 s`, `cubic-bezier(0.22, 1, 0.36, 1)`) — no bouncy spring, conveying solid teak weight; the doorway portrait scales gently `1.04→1.0` over `5.0 s`.
- **Room entrances:** Soft vertical rise (`20 px`, `800 ms`) paired with the woven silk dress-code ribbon unfurling smoothly (`scaleX(0→1)`, `650 ms`).
- **Idle loops:** Subtle brushed-brass glint passing across the vertical threshold seam before opening (`7 s` loop) and barely perceptible fabric sheen shift on active silk swatches (`10 s`).
- **Reduced motion & Elder mode:** Doors fade cleanly out (`300 ms`) directly into the courtyard welcome; zero 3D transforms; clear `48 px` tap targets throughout.

### What the couple supplies, plus fallback

- **Ideal:** 4–8 couple portraits (at least 1 vertical 3:4 portrait for the doorway reveal), event schedule with desired dress-code colors (mapped to curated raw-silk CSS swatches), travel/stay logistics.
- **Fallbacks:**
  - _No vertical doorway photo:_ Automatically swaps the doorway frame to a wide horizontal portrait over a tussar-silk panel — or, with zero photos, an engraved brass architectural medallion with couple initials and wedding date.
  - _Single-city local wedding (no hotel/travel block):_ The _"Guest Room"_ dossier automatically collapses into a compact **Arrival, Parking & Etiquette** card so no empty logistics stubs ever appear.

### Public reference links

- https://www.studiomumbai.com/
- https://www.goodearth.in/
- https://www.sabyasachi.com/
- https://www.devikanarainandcompany.com/
- https://www.awwwards.com/sites/the-maison-dior

### Build and performance risk

**Low–Medium.** All teak panels, brass inlays, and woven silk swatches are lightweight CSS gradients plus one ≤ 25 KB seamless micro-grain tile (payload ≤ 1.0 MB above the fold). **Watch-outs:** (1) Cheap "tap to open palace doors" templates exist at ₹299, so execution restraint is critical — keep the doors razor-clean, architectural, and unornamented (zero clip-art arches or brass knockers) so it unmistakably reads as _Studio Mumbai_ rather than a temple gate; (2) verify safe-area viewport height (`100dvh`) inside iOS/Android WhatsApp WebViews so the brass nameplate never sits behind bottom toolbars.

### Honest scores (1–10)

| Emotional resonance | Sellability | Elder appeal | Uniqueness | Buildability |
| :-----------------: | :---------: | :----------: | :--------: | :----------: |
|        **8**        |    **8**    |    **9**     |   **7**    |    **8**     |

---

## Concept 5 · Vachan _(The Spoken Promise)_

### One-line promise

A nocturnal Banarasi-emerald silk sanctuary woven around a single thread of spun gold — carrying the couple's spoken promise, their elders' blessings, and each guest family's witness.

### The emotional truth

Beneath the four-day celebration, outfits, and guest lists, marriage rests on one sacred moment: **words of promise spoken aloud before the people who love you**. Whether it is the Marathi _Mangalashtak_, _Saptapadi_ (_Saat Phere_), Sikh _Laavan_, _Nikah_ consent, or personal vows — every Indian tradition places the spoken promise and the witness of elders at the very heart of the union. That quiet intimacy is why _The Wedding Filmer_'s voice-led films move entire rooms to tears.

### Why a couple pays ₹4,000–5,000

- Owns the #1 underserved high-spend visual gap identified in market research: **deep jewel-tone nocturnal luxury with luminous gold and subtle frosted-silk depth** — glowing like couture on the AMOLED phones 94% of Indian guests hold, while feeling completely distinct from _Opening Credits_' black-and-white cinema grammar.
- Hearing the couple's real 20-second voice note (or an elder's spoken blessing) paired with gold-foil vow typography creates genuine goosebumps — guests screen-record it, replay it, and immediately ask _"Who designed this?"_
- Turns the RSVP into an emotional keepsake: guests leave a one-line _Ashirwad / Dua / Wish_ and receive a bespoke gold-on-emerald **Witness Keepsake Card** they can save to their phone.

### Why parents forward it

Unlike stark black-and-white minimalism (which some elders find austere or inauspicious), deep **Banarasi emerald-obsidian (`#0C1816`) and liquid gold (`#D9B262`)** reads instantaneously as auspicious ceremonial silk brocade and warm candlelit grandeur. Better still, _Vachan_ gives elders a starring emotional role: a dedicated **Elders' Witness & Blessings** chapter where parents' and grandparents' names — and even a 1-line written or spoken blessing from _Aaji_, _Dadi_, or parents — glow in gold foil.

### The signature moment

**The Spoken Thread (_Gathbandhan_).** The invite opens onto deep nocturnal emerald silk where the couple's softly lit portrait emerges from shadow beneath a single `1px` vertical thread of spun gold. At the center rests the household welcome (_"Witnesses to our promise — The Sharma Family"_) and two calm invitations: **"Hear Their Promise"** (with a delicate gold play-ring that cleanly earns the audio gesture) and **"Enter Quietly"**. Tapping sends a luminous pulse of liquid gold travelling down the vertical thread: the couple's names illuminate in shimmering gold-foil Devanagari and Latin as their 15–30 second voice promise (or gentle cello/shehnai score) begins and the golden thread softly ripples as a whisper-thin SVG acoustic filament guiding the guest down the page. Whenever a vow line, elder's blessing, or ceremony enters the viewport, the thread pauses at a tiny glowing knot and sweeps a warm gold-foil highlight across the headline.

### Section-by-section scroll narrative (~10 vh on phone)

| Section                                             | Length       | What happens                                                                                                                                                                                                                                                                                                                                                                         |
| --------------------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **1. The Thread & Gate**                            | 1.0 vh       | Deep emerald-obsidian silk (`#0C1816`) with subtle woven-silk sheen, low-key couple portrait veiled in shadow, single vertical spun-gold thread, guest household credit (_"Witnesses to our promise — The Sharma Family"_), optional invocation, and `"Hear Their Promise"` / `"Enter Quietly"` gate.                                                                                |
| **2. The Illumination (Hero)**                      | 1.1 vh       | Liquid-gold pulse descends the thread; shadow veil softens to reveal the couple's portrait with candlelit warmth; monumental couple names glow in champagne-gold foil (`Playfair` + `Laila`), dates, city, and a delicate live gold acoustic wave indicator (mutable anytime).                                                                                                       |
| **3. The Promise (Vows)**                           | 1.3 vh       | 2–3 short lines of the couple's vows — or a chosen traditional couplet (_Mangalashtak_, _Saptapadi_, _Laavan_, Urdu verse, or secular promise) in bilingual Devanagari/regional + English. Each line illuminates sequentially with a slow specular gold-foil sweep as the vertical thread knots beside it.                                                                           |
| **4. The Elders' Witness**                          | 1.1 vh       | A serene frosted-silk folio (`rgba(22, 41, 37, 0.72)` with solid `#152825` budget-Android fallback) honoring both sets of parents and grandparents, featuring an optional short quote or 10-second spoken blessing from an elder (_"May your home always hold warmth and laughter — Aaji & Baba"_).                                                                                  |
| **5. The Celebrations**                             | 0.85 vh each | Luminous gold-hairline silk cards pinned gently along the vertical thread. Each ceremony opens with a candlelit portrait crop, event name, 1-line cultural context, date, exact _Muhurat_, dress code, 1-tap Google Maps, and `.ics`. Guest-scoped to show only their invited events (Sikh _Anand Karaj_ cleanly separated from evening cocktails).                                  |
| **6. Portraits in Quiet Light**                     | 1.0 vh       | 4–6 curated couple frames in a calm dark-gallery rhythm; soft gold rim-glow traces each active frame as it centers.                                                                                                                                                                                                                                                                  |
| **7. Hospitality, Stay & Guide**                    | 1.1 vh       | Crisp dark-silk concierge panel: airport transfers, hotel room block, weather, hospitality WhatsApp desk, scannable FAQ accordion, subtle _"no boxed gifts"_ note, and timezone-aware livestream card for relatives abroad.                                                                                                                                                          |
| **8. Stand as Our Witness (Smart RSVP & Blessing)** | 1.2 vh       | Pre-filled household name, per-event attendance, adult/child counts, Veg/Jain/Halal/allergy chips, an optional **1-line Written Blessing (_Ashirwad / Wish_)** field, and an elder-friendly WhatsApp/phone RSVP button. Submitting unveils a personalized gold-on-emerald **Keepsake Witness Card** (with the guest family's name, their confirmed events, and 1-tap `.ics` bundle). |
| **9. Closing & Keepsake Countdown**                 | 0.9 vh       | Quiet spun-gold countdown (auto-flips to _"Today"_ and post-wedding _"Thank you for witnessing our beginning"_), both families' closing sign-off, and discreet credit.                                                                                                                                                                                                               |

### Palette, typography, and photo treatment

- **Palette:**
  - Deep Banarasi emerald-obsidian silk: `#0C1816` (alternate deep midnight-sapphire `#0E1320` skin option)
  - Velvet pine depth: `#132623`
  - Frosted silk card: `rgba(22, 41, 37, 0.72)` with solid `#152825` no-blur fallback
  - Spun gold foil: `#D9B262`
  - Champagne highlight gold: `#F0D9A3`
  - Candlelit ivory text: `#F4EDE1`
  - Muted sage-silver metadata: `#A3B2AB`
  - Sindoor-ruby micro-accent: `#A63437`
- **Typography (Google Fonts, Devanagari-capable & Marathi-safe):**
  - Latin Display: **Playfair** (variable `opsz` + `wght`, Roman & Italic — incandescent in gold foil on deep velvet silk).
  - Devanagari Display & Vows (Marathi-safe): **Laila** (warm, poetic calligraphic Devanagari serif that holds grace at large sizes and renders Marathi _ळ_ and conjuncts cleanly).
  - Calligraphic Single-Line Accent: **Amita** (used sparingly for one ceremonial invocation or signature vow line; Marathi-safe).
  - Schedules, Logistics & RSVP UI: **Plus Jakarta Sans** + **Noto Sans Devanagari** (razor-clear legibility on dark surfaces).
- **Photo treatment:** Low-key editorial candlelit grading (deepened emerald-charcoal shadows `#0E1A18`, warm skin-preserving golden highlights `#F2E4CC`, soft edge vignette blending seamlessly into `#0C1816`) so bright daytime photos don't create harsh white rectangles against the nocturnal silk.

### Motion language

**"Spun gold, resonance, and stillness."**

- **Intro & pulse:** Tap sends a crisp gold light pulse down the `1px` center thread (`1.2 s`, `cubic-bezier(0.22, 1, 0.36, 1)`), expanding softly into a `5.0 s` overdamped portrait reveal while gold-foil display text unveils through a clean line mask (zero per-character Indic splits).
- **Gold-foil sweep:** Specular highlight runs across display headings via a lightweight CSS `background-position` sheen on entry (`1.6 s`, once per reveal — never flashing continuously).
- **Acoustic filament:** Driven by a lightweight 5-point SVG path smoothed with CSS/RAF capped at 24 fps while audio plays (zero heavy WebAudio FFT canvas overhead), freezing into a serene straight gold thread when muted or under `prefers-reduced-motion`.
- **Idle loops:** Gentle golden knot glow breathing (`6.5 s`, opacity `0.55↔0.9`) and barely perceptible woven-silk ambient light drift (`16 s`).
- **Elder mode:** Switches cards to solid `#152825`, bumps body text to `18 px` high-contrast `#F7F2E8`, and pauses all foil sweeps and filament motion.

### What the couple supplies, plus fallback

- **Ideal:** 4–8 couple portraits (evening/indoor/golden-hour portraits shine brightest), 2–3 lines of personal vows or chosen traditional couplet, optional 15–30 s voice recording (recorded on phone via WhatsApp voice note and lightly cleaned in studio QA), optional 1-line written or spoken blessing from parents/grandparents.
- **Fallbacks:**
  - _No voice recording:_ Opens seamlessly into a curated 90-second instrumental score (cello + gentle shehnai/flute), with the gate labelled _"Begin With Music"_ / _"Enter Quietly"_; the golden thread still guides the scroll with quiet elegance.
  - _Couple uncomfortable writing personal vows:_ Intake offers 8 dignified, culturally authentic options (Marathi _Mangalashtak_ couplet, Hindi _Saptapadi_ verse, Punjabi _Laavan_ line, Urdu couplet, poetic English/secular vows) — or the section toggles cleanly into a compact _"Our Families"_ opening.
  - _Weak photos:_ Low-key dark silk + gold typography holds full museum gravitas with just 1 strong hero portrait or a pure gold-foil typographic cover.

### Public reference links

- https://www.theweddingfilmer.co.in/
- https://www.theweddingstory.in/
- https://www.awwwards.com/sites/cartier-watches-wonders-2026
- https://www.awwwards.com/sites/365-a-year-of-cartier
- https://ektype.in/

### Build and performance risk

**Low–Medium.** Pure CSS silk sheen, gold gradients, and SVG thread keep initial payloads small (~900 KB–1.2 MB). **Watch-outs:** (1) `backdrop-filter: blur()` on frosted-silk cards must be performance-gated (disabled automatically on low-core Android or replaced with translucent tinted solid `#152825` so scroll stays 60 fps); (2) couple-recorded phone voice notes can arrive clipped or noisy — solve with a 1-minute intake recording tip (_"quiet room, hold phone 6 inches away"_) and a quick loudness/denoise pass during the 20-minute studio QA step.

### Honest scores (1–10)

| Emotional resonance | Sellability | Elder appeal | Uniqueness | Buildability |
| :-----------------: | :---------: | :----------: | :--------: | :----------: |
|        **9**        |    **9**    |    **8**     |   **9**    |    **8**     |

---

## Summary Comparison & Top 2 Recommendation

|  #  | Concept                           | Emotional | Sellability | Elder appeal | Uniqueness | Buildability | Average |
| :-: | --------------------------------- | :-------: | :---------: | :----------: | :--------: | :----------: | :-----: |
|  1  | **Patra** _(The Letter)_          |     9     |      9      |      10      |     8      |      9       | **9.0** |
|  2  | **Virasat** _(The Family Album)_  |    10     |      9      |      10      |     9      |      8       | **9.2** |
|  3  | **Dhoop** _(Morning to Midnight)_ |     8     |      8      |      8       |     9      |      7       | **8.0** |
|  4  | **Dehleez** _(The Threshold)_     |     8     |      8      |      9       |     7      |      8       | **8.0** |
|  5  | **Vachan** _(The Spoken Promise)_ |     9     |      9      |      8       |     9      |      8       | **8.6** |

### My Top 2 Picks — and Why

1. **Virasat _(The Family Album)_ — The Category-Defining Showstopper**
   - **Why it wins:** Every rival in India sells graphics, palaces, or trendy layouts; **nobody sells generational emotion**. Turning the invitation into a linen-bound heirloom monograph that honors both sets of parents' wedding photos before opening into the couple's celebration creates an emotional reaction no rival template can match. It solves the single hardest commercial problem in Indian wedding invites — getting **both** design-conscious 28-year-olds _and_ traditional parents to fall in love with the exact same link — and creates organic WhatsApp word-of-mouth every time a teary-eyed parent forwards it. Visually, its warm bookcloth-and-archival-rag monograph craft sits in a completely different universe from _Opening Credits_, widening the catalog without cannibalizing it.

2. **Patra _(The Letter)_ — The Timeless Commercial Workhorse**
   - **Why it wins:** Where _Opening Credits_ owns bold dark cinema and _Virasat_ owns multi-generational storytelling, _Patra_ captures the largest, highest-converting segment of ₹4,000–5,000 buyers: couples and families who simply want **the most refined, sincere, tactile luxury stationery possible on a phone**. Its _Lifting the Vellum_ signature moment feels physically real at 60 fps on budget Android, its Nirnaya Sagar–rooted Marathi/Devanagari letterpress (`Tiro Devanagari Marathi` + `Newsreader`) earns immediate 10/10 elder trust, and crucially it **never breaks when a couple has only 1–3 photos** (unlike photo-heavy cinematic or album templates). Paired with _Opening Credits_ and _Virasat_, it completes an unbeatable three-pillar studio catalog — with **Vachan** waiting as an extraordinary fourth addition whenever you want a second nocturnal AMOLED luxury showcase built around spoken vows.
