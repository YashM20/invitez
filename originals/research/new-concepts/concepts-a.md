# Five New Wedding Invitation Concepts (Post–Opening Credits)

_Creative direction brief · 2026-11-27_

## Creative Guardrails & Strategic Context

**What we learned from our own catalogue and user feedback:**

- **Why _Opening Credits_ won:** It puts the couple's own photographs and their loved ones at the emotional centre. Cinema is a natural, dignified vocabulary for love and family saga in India; guests are honoured by name rather than treated as spectators of a UI trick; and its craft comes from typography, photography, light, and pacing rather than fragile illustration.
- **Why _Departures_ and _Constellation_ were rejected:** Both put a clever visual metaphor ahead of the sacrament of marriage. Airport split-flaps trivialise a life-changing union into a transit timetable; a generative WebGL sky feels abstract and emotionally distant. Neither is something a bride's father forwards to his elder brother with tears of pride.
- **Why _Rann_ resonated less:** Heavy custom illustration competes with the couple rather than framing them, carries heavier production and cultural-accuracy risk, and can feel regionally narrow.

**Non-negotiable bar for all five concepts below:**

1. **Zero gimmicks.** Every frame must feel worthy of a once-in-a-lifetime family milestone—timeless 20 years from now, never "2026 web trend".
2. **Dual-generation approval.** Design-literate 25–35 urban and NRI couples must see _Vogue India_, _Smythson_, _Raw Mango_, or _House on the Clouds_; parents and grandparents must see dignity, warmth, legibility, and family honour.
3. **Code-first craft, zero heavy illustration.** Built from editorial typography, the couple's photographs, CSS material/cloth/paper/glass/light physics, and minimal geometric SVG (monograms, hairlines, wax crests, border rules).
4. **Universal across Indian communities.** Every invocation, colour accent, and family framing is opt-in and symmetric (`partnerA` / `partnerB`), supporting North, South, West, East, Sikh, Muslim, Parsi, Christian, interfaith, and secular celebrations.
5. **Bilingual & Marathi-safe by construction.** All Devanagari stacks lead with fonts verified in `src/originals/core/fonts/langFonts.ts` (`MARATHI_FONTS`: `Tiro Devanagari Marathi`, `Noto Serif Devanagari`, `Noto Sans Devanagari`, `Martel`, `Martel Sans`, `Mukta`). Zero `letter-spacing` or character-splitting animations on Indic text; zero `Bodoni Moda` (owned by _Opening Credits_) or overused `Cormorant`.
6. **Personal-link native & budget-Android fast.** Every concept weaves `?g=<family>` into its core object metaphor, keeps above-the-fold payload ≤ 1.5 MB AVIF, targets LCP ≤ 2.0 s on 4G mid-range Android, gates audio behind a deliberate tap with persistent mute, and provides an explicit `prefers-reduced-motion` + Elder Mode path.

---

## Concept 1 · **Virasat** _(The Generational Monograph)_

- **One-line promise:** _A collector's-edition linen monograph that opens with the love that raised you—and turns the page to your wedding._

### Emotional Truth

Marriage in India never begins with two people in a vacuum; it is the next chapter of a family story begun decades earlier by parents and grandparents. Opening the invitation with _"From their vows to ours"_ turns a wedding link into an heirloom tribute that makes both generations feel seen.

### Why a Couple Would Pay ₹4,000–5,000

Every design-forward urban and NRI couple dreams of their wedding feeling like a _Vogue India_ feature or an _Assouline_ coffee-table book. _Virasat_ gives them that museum-grade editorial authority using their own photographs—plus a numbered bookplate personalised for every guest household and physical-style fabric-swatch dress codes so guests immediately grasp each ceremony's mood.

### Why Parents Would Forward It

Parents rarely see themselves genuinely honoured on modern digital invites—usually they are compressed into a tiny line of fine print. Opening _Virasat_ to a respectful, museum-lit archival tribute to both families (and their wedding years, with graceful fallbacks when archival photos aren't used) triggers immediate pride and emotion. Crisp alabaster pages, high-contrast ink, and serene pacing make it effortless for grandparents to read in WhatsApp's browser.

### The Signature Moment _(What People Screen-Record)_

**The Linen Cover & Generational Bloom.** The invite opens as a tactile raw-linen hardcover book debossed with the couple's monogram and a tipped-in family bookplate (_"Edition reserved for the Sharma Family · Copy No. 042"_). Tapping **"Open the Edition"** sweeps the linen cover aside with book-board weight to reveal a quiet archival plate—muted silver-gelatin portraits of both sets of parents (or childhood frames) captioned with their wedding years (_1994 · Pune_ and _1996 · Chandigarh_). As the guest scrolls gently, an editorial curtain-wipe (`clip-path: inset()`) blooms across the spread into the couple's radiant, full-colour _Vogue_-scale portrait for _2027 · Udaipur_.

### Section-by-Section Scroll Narrative _(~10 vh on mobile)_

| Section                                                 | Experience & Details                                                                                                                                                                                                                                                                                                                         |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Cover Gate (1 vh)**                                   | Tactile woven-linen book cover (`#EAE4DA`), subtle CSS spine crease on the left edge, blind-debossed monogram, `EN \| हि \| मर` switcher, and a personalised ex-libris bookplate (`For the Sharma Family`). Tapping **"Open Edition"** unlocks optional soft instrumental music (muted toggle always pinned).                                |
| **Opening Spread / Hero (1.8 vh)**                      | **The Generational Bloom:** Optional sacred invocation at the folio header, followed by the silver-gelatin-to-colour editorial transition from family heritage to the couple's full-bleed portrait, monumental couple names, dates, and city.                                                                                                |
| **Dedication & Blessings (0.9 vh)**                     | Styled like a monograph's dedication page: _"With the blessings of our parents & elders"_—honouring mothers, fathers, and late grandparents with generous alabaster breathing room and asymmetric pull-quotes.                                                                                                                               |
| **Prologue / Our Story (1.2 vh)**                       | Strictly 3 crisp editorial plates (≤ 100 words total, toggleable off) arranged like asymmetric _Kinfolk_ spreads—small archival detail photo paired against a bold date folio (`2022`, `2024`, `2026`).                                                                                                                                      |
| **Chapters / Multi-Event Itinerary (0.8 vh per event)** | Filtered to the guest household's invited tier. Each event is a numbered chapter (`Chapter I · Mehendi`, `Chapter IV · Baraat & Pheras`) with exact optional _Muhurat_, 1-sentence friendly ceremony note for fusion/NRI guests, **3 tactile colour-swatch circles** for dress code, 1-tap Google Maps, and `.ics` / Google Calendar button. |
| **Countdown Folio (0.6 vh)**                            | Quiet monumental tabular numerals set inside fine editorial hairline rules; automatically flips to _"Today, we begin"_ on wedding day and _"Married N days · Thank you for celebrating with us"_ afterward.                                                                                                                                  |
| **Travel, Stay & Cultural Guide (0.9 vh)**              | Tabbed monograph index: Getting There, Hotel Room Blocks, Shuttle Windows, Weather, Hospitality Desk WhatsApp link, plus a concise 6-question accordion FAQ.                                                                                                                                                                                 |
| **Selected Plates / Gallery (1 vh)**                    | Curated 6–8 portraits in a museum-paced asymmetric 2-column rhythm (alternating full-bleed anchor plate and paired detail frames); tap opens a distraction-free lightbox.                                                                                                                                                                    |
| **Gifting & Livestream _(optional)_ (0.6 vh)**          | Understated _"Your presence is our greatest blessing; we kindly request no boxed gifts"_ note and a timezone-aware livestream card for overseas/elderly relatives.                                                                                                                                                                           |
| **Guestbook & Per-Event RSVP (1.1 vh)**                 | Per-event attendance checkboxes (scoped to invited tier), adult/child counters, Veg/Jain/Halal/allergy flags, a short blessing note box, and an elder-friendly 1-tap WhatsApp RSVP fallback. Submitting stamps a clean **personal itinerary & confirmation plate** downloadable as PNG.                                                      |
| **Colophon / Footer (0.5 vh)**                          | Book colophon naming both families, music credits, discreet removable studio credit, and _"Published with love, 2027."_                                                                                                                                                                                                                      |

### Look

- **Palette:** Gallery alabaster `#FAF9F6`, raw book-linen `#EAE4DA`, archival parchment `#F2ECE1`, carbon ink `#161514`, warm graphite `#5C564F`, brushed antique gold `#A88952`, heritage oxblood accent `#6D222C`.
- **Typography (OFL Google Fonts, Marathi-safe):**
  - Display (`en`): **Newsreader** (variable optical size, 300–500, normal + italic)
  - Display (`hi` / `mr`): **Noto Serif Devanagari** (verified `MARATHI_FONTS`, 400–600; zero `letter-spacing`)
  - Body / UI (`en`): **Work Sans** (400–500) · Metadata/edition numerals (Latin only): **IBM Plex Mono** (`tabular-nums`)
  - Body / UI (`hi` / `mr`): **Mukta** (verified `MARATHI_FONTS`, 400–600)
- **Photo Treatment:** Warm editorial film grade (lifted matte blacks `#1C1A18`, clean natural skin tones, gentle 4% micro-grain). Archival opener frames receive a subtle silver-gelatin duotone (`grayscale(100%) sepia(14%) contrast(1.04)`) that dissolves into rich natural colour.

### Motion Language

**"Heavy art-book paper."** Unhurried, friction-damped page physics—never bouncy.

- Cover open: `950 ms` `cubic-bezier(0.22, 1, 0.36, 1)` horizontal sweep (`transform: translateX()` + subtle shadow veil opacity).
- Generational cross-dissolve & plate reveals: scroll-linked `clip-path: inset()` with compositor-promoted layers; body lines rise `16 px` over `700 ms` with `90 ms` stagger (whole lines only for Devanagari).
- Idle motion: subtle 18 s Ken Burns drift (`scale 1 → 1.035`) on the anchor portrait only.
- `prefers-reduced-motion` / Elder Mode: cover opens via instant crossfade, plates render static at full legibility, base body bumps to `18 px`.

### What the Couple Must Supply & Weak-Photo Fallback

- **Ideal supply:** 4–8 editorial couple portraits (2 vertical hero-ready, 4–6 candid/detail shots) + 2 optional archival photos of parents' weddings (smartphone scans of physical album prints work wonderfully—imperfection adds authenticity!).
- **Fallback if archival or couple photos are weak:**
  - _No parents' wedding photos (or sensitive/divorced family dynamics):_ The opening archival plate automatically switches to a graceful typographic lineage spread (_"Two families · One new chapter"_) or the couple's childhood snapshots.
  - _Weak smartphone couple photos:_ Automatic subtle silver-gelatin / warm editorial monochrome pass + tighter museum-mat white borders (`padding: 24px`) transform casual phone snapshots into intentional fine-art plates.

### Mood References _(Links Only)_

- Assouline (linen monographs & heirloom book craft): <https://www.assouline.com/>
- Phaidon (museum photography pacing & margins): <https://www.phaidon.com/>
- Kinfolk (alabaster whitespace & humane editorial portraits): <https://www.kinfolk.com/>
- Vogue Weddings (archival-to-modern wedding editorial spreads): <https://www.vogue.com/tag/misc/weddings>
- Brides (editorial storytelling & timeless print composition): <https://www.brides.com/>

### Build Risk & Performance Risk

- **Build risk: Low.** Pure CSS typography, asymmetric CSS Grid spreads, CSS linen micro-pattern (tiny seamless 128 px noise/weave tile), and `clip-path` wipes play directly to a code model's strengths.
- **Performance risk: Low.** Photos are the primary weight; AVIF encoding + `srcset` keeps initial fold ≤ 950 KB. Avoid animating `filter: grayscale()` live on large bitmaps on budget Android—instead crossfade opacity between a pre-toned archival plate and the colour hero plate (100% compositor-only).

### Honest Self-Score _(1–10)_

- **Emotional resonance:** **10** — _"From their vows to ours"_ is the deepest, most genuinely tear-inducing hook in the lineup.
- **Sellability:** **9** — Marries _Vogue_ status for the couple with family pride for parents.
- **Elder appeal:** **9** — Warm, legible, deeply respectful of elders; slightly quieter than jewel-toned silk.
- **Uniqueness:** **9** — Collector's bookplate + generational metamorphosis + fabric-swatch dress codes have no Indian rival.
- **Buildability:** **9** — Clean CSS/HTML editorial craft with zero fragile WebGL or illustration risk.

---

## Concept 2 · **Tana Bana** _(Silk & Zari — Two Threads, One Weave)_

- **One-line promise:** _The quiet grandeur of Raw Mango silk and antique spun zari—woven from two family threads into one living heirloom._

### Emotional Truth

In Indian weddings, the _gathbandhan_ knots two garments—and two households—together. _Tana_ (warp) and _bana_ (weft) remain distinct yet form a cloth far stronger and more luminous than either thread alone. This concept honours both families equally without resorting to palace clichés.

### Why a Couple Would Pay ₹4,000–5,000

It solves the #1 creative tug-of-war in Indian wedding planning: _"My parents want something unmistakably Indian, auspicious, and rich; we want something modern, couture, and free of tacky clipart."_ Inspired by Raw Mango and Sabyasachi's gallery campaigns rather than ₹299 royal-palace templates, _Tana Bana_ feels like receiving a handwoven bridal silk box—and ships with **four heritage colourways** (_Banarasi Garnet_, _Kanjivaram Emerald_, _Kasavu Ivory & Gold_, _Paithani Plum_) so any regional community feels at home.

### Why Parents Would Forward It

Instant, zero-hesitation elder approval. Silk, antique gold zari, and raw tussar ivory carry centuries of auspicious Indian cultural memory. Both families' names sit symmetrically woven into the opening reveal, sacred invocations feel completely native, and the contrast of warm tussar ivory against deep heritage silk reads effortlessly on any phone.

### The Signature Moment _(What People Screen-Record)_

**The Zari Seam Unfurl.** On the opening fold, two rich silk panels—rendered with fine CSS diagonal twill grain and warm directional sheen—meet at a delicate vertical seam, bearing each family's surname and city on either side plus a woven brocade welcome ribbon addressed to the guest (_"Saparivar invitation for the Sharma Family"_). Tapping **"Unfold the Invitation"** sends a gleaming **antique-gold zari thread** stitching smoothly down the centre seam (`stroke-dashoffset`), knotting into the couple's geometric crest as the two silk drapes part laterally like a handloom saree being unfolded across a velvet table—revealing the couple's portrait framed by razor-crisp geometric SVG zari borders that catch a soft metallic light-sweep on scroll.

### Section-by-Section Scroll Narrative _(~10.5 vh on mobile)_

| Section                                               | Experience & Details                                                                                                                                                                                                                                                                                                                                                           |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Silk Fold Gate (1 vh)**                             | Two opposing heritage-silk folds (`#5A1721` Garnet by default, or Emerald/Kasavu/Plum skin) meeting at a hairline antique-gold zari seam. Family names on left/right panels, personalised brocade tag for the guest household, `EN \| हि \| मर` toggle, and **"Unfold"** tap trigger (starts optional gentle sitar/santoor ambient track).                                     |
| **Hero Portrait & Invocation (1.6 vh)**               | As silk panels glide apart, the couple's full-bleed warm portrait emerges framed by an understated geometric SVG zari border (pure linework, zero cartoon motifs). Optional invocation sits cleanly in gold at the crown; couple's names in high-contrast serif + Devanagari anchor the lower third over a dark velvet scrim.                                                  |
| **Two Threads / Family Blessings (1 vh)**             | Switches cleanly onto a **raw tussar ivory (`#F4EDE0`)** silk ground for effortless reading. Two balanced columns—Partner A's household and Partner B's household—linked by a subtle gold-thread SVG knot (`gathbandhan`) that draws on scroll.                                                                                                                                |
| **Our Weave / Crisp Story (0.9 vh)**                  | Three concise stitched-margin milestones (optional/toggleable) alternating tussar cards and inset candid portraits with hair-thin antique-gold corner rules.                                                                                                                                                                                                                   |
| **The Celebrations / Itinerary (0.85 vh per event)**  | Scoped to the guest's invited tier. Each ceremony rests on a rich silk-trimmed tussar card whose **top zari accent strip** shifts subtly by ritual mood (turmeric gold for Haldi, leaf-zari for Mehendi, garnet/emerald silk panel for Wedding & Reception). Includes exact optional _Muhurat_, dress code swatch, friendly ritual note, Google Maps pin, and `.ics` download. |
| **Countdown Medallion (0.6 vh)**                      | A deep silk band with a fine geometric SVG zari border housing large tabular countdown numerals (before / _"Today"_ / _"Married N days"_ states).                                                                                                                                                                                                                              |
| **Venue, Travel & Hospitality (0.9 vh)**              | Clean tussar-ivory travel dossier: airport transfers, hotel room blocks, shuttle timings, weather, hospitality WhatsApp desk, and 6-item cultural FAQ accordion.                                                                                                                                                                                                               |
| **Portrait Gallery (1 vh)**                           | 6–8 curated photos mounted on deep silk backing with hairline zari margins; subtle directional gold specular sweep on enter; full-screen lightbox on tap.                                                                                                                                                                                                                      |
| **Gifting & Virtual Blessings _(optional)_ (0.5 vh)** | Warm _"No boxed gifts"_ etiquette card and timezone-aware livestream broadcast panel.                                                                                                                                                                                                                                                                                          |
| **Per-Event RSVP & Family Confirmation (1.1 vh)**     | High-contrast tussar form with silk-pill toggles per invited event, adult/child stepper, dietary flags, and 1-tap WhatsApp elder fallback. Confirmation generates a woven-border **keepsake confirmation card** bearing the guest family's name and confirmed events.                                                                                                          |
| **Closing Fold / Footer (0.5 vh)**                    | Returns to deep heritage silk; a final zari hairline ties off beneath _"With gratitude & warmth"_ and both families' sign-off.                                                                                                                                                                                                                                                 |

### Look

- **Palette (Default: Banarasi Garnet; swappable to Kanjivaram Emerald `#122823`, Kasavu Ivory `#F7F1E4`, or Paithani Plum `#32162B`):** Heritage garnet silk `#5A1721`, deep clove shadow `#26090F`, raw tussar ivory `#F4EDE0`, antique spun zari `#CFA55B`, highlight champagne zari `#EDD6A3`, espresso-clove ink `#1E1315`, muted rosewood `#7D5659`.
- **Typography (OFL Google Fonts, Marathi-safe):**
  - Display (`en`): **Prata** (400; crisp high-contrast editorial serif with refined teardrop terminals)
  - Display (`hi` / `mr`): **Noto Serif Devanagari** (verified `MARATHI_FONTS`, 500–600; regal stroke balance on both dark silk and tussar; zero `letter-spacing`)
  - Body / UI (`en`): **Plus Jakarta Sans** (400–500)
  - Body / UI (`hi` / `mr`): **Noto Sans Devanagari** (verified `MARATHI_FONTS`, 400–500)
- **Photo Treatment:** Rich, jewel-friendly cinematic colour grade inspired by Joseph Radhik and Sabyasachi—preserving natural crimsons, golds, and warm skin tones with deep velvety shadows (`#1A0E10`) and soft warm highlights (`#F8EFE0`) so photos harmonise effortlessly with silk surfaces.

### Motion Language

**"Weighted handloom silk & metallic glint."**

- Zari seam draw: `1.1 s` linear-to-ease-out (`cubic-bezier(0.33, 1, 0.68, 1)`) SVG `stroke-dashoffset`.
- Silk drape parting: `1.4 s` overdamped cloth curve (`cubic-bezier(0.19, 1, 0.22, 1)`) via `translateX(±100%)` on compositor layers.
- Metallic zari sheen: subtle translucent linear-gradient highlight sweeping once across border rules on section entry (`transform: translateX()`, 1.8 s, compositor-only—never animated `background-position` on huge layers).
- Idle motion: gentle breathing shimmer (opacity `0.75 ↔ 1.0`, 6 s) on the monogram crest only.
- `prefers-reduced-motion` / Elder Mode: silk folds fade cleanly open, sheen disabled, tussar reading contrast boosted to `>15:1`.

### What the Couple Must Supply & Weak-Photo Fallback

- **Ideal supply:** 4–8 richly lit couple portraits (traditional attire or warm evening/outdoor shots shine here, though modern neutral outfits also pop dramatically against garnet/emerald silk).
- **Fallback if photos are weak:**
  - Because the silk-and-zari material framing carries substantial visual authority on its own, weak/bright phone photos are gently unified through a warm editorial matte overlay + framed inside a generous tussar-ivory mat with a fine gold hairline (preventing low-resolution full-bleed stretching).
  - A **Monogram & Silk Typographic Hero** mode lets photo-shy couples lead with their bespoke geometric crest + bilingual calligraphy on rich silk, keeping couple photos solely in an optional gallery below.

### Mood References _(Links Only)_

- Raw Mango (modern Indian handloom silk, jewel-tone restraint & editorial portraiture): <https://rawmango.com/>
- Sabyasachi (heritage Indian couture gravitas, crimson/emerald/gold warmth): <https://sabyasachi.com/>
- Good Earth (refined Indian craft luxury, tussar & antique brass): <https://www.goodearth.in/>
- Vogue India Weddings (contemporary bridal couture & regional heritage): <https://www.vogue.in/weddings>

### Build Risk & Performance Risk

- **Build risk: Medium-Low.** Geometric SVG zari borders (minimal repeating diamond/temple hairlines in code) and CSS twill micro-textures are clean to implement, **provided** gold gradients stay matte and antique (`#B88D44 → #E6CC93 → #9E7432`) rather than garish yellow-chrome.
- **Performance risk: Low.** Zero `backdrop-filter`, zero heavy PNG overlays; a 64 px seamless CSS silk-weave SVG/PNG tile (< 8 KB) + AVIF portraits keep initial payload ≤ 1.0 MB.

### Honest Self-Score _(1–10)_

- **Emotional resonance:** **9** — _Gathbandhan_ / two family threads woven together feels deeply, authentically Indian.
- **Sellability:** **9** — Bridges the parent-vs-couple divide better than anything on the market; 4 regional silk palettes expand reach enormously.
- **Elder appeal:** **10** — Auspicious, regal, warm, effortless to read, and dignified for every Indian community.
- **Uniqueness:** **9** — Pure silk-and-zari textile luxury with zero palace/peacock clipart is remarkably rare online.
- **Buildability:** **8** — Very buildable in CSS/SVG, though metallic zari sheen and silk texture require disciplined visual QA to look couture rather than dated.

---

## Concept 3 · **Vellum & Press** _(The Heirloom Stationery Suite)_

- **One-line promise:** _A Smythson-grade cotton letterpress & frosted-vellum wedding suite—with a personalised wax-sealed belly band you unfold with your thumb._

### Emotional Truth

A physical wedding invitation carries ceremony in its weight: heavy cotton paper, the quiet resistance of a wax seal, the anticipation of lifting translucent vellum to see what lies beneath. _Vellum & Press_ restores that tactile ritual of receiving a treasured formal card in the age of WhatsApp.

### Why a Couple Would Pay ₹4,000–5,000

Luxury physical suites from studios like Bell'Invito, Shubhlekh, or Art Creation cost ₹800–₹2,500 _per box_ (₹1.5–4 lakh for 200 families). _Vellum & Press_ delivers the exact visual prestige of 600 GSM Italian cotton rag, blind-debossed letterpress, frosted vellum layering, and custom wax seals—for every guest on the list, with per-family enclosure cards, instant Maps, and live RSVP.

### Why Parents Would Forward It

To Indian parents and grandparents, _this_ is what a real wedding card looks like. It carries unmistakable old-money formality, crisp dark espresso ink on warm ivory cotton, clear typographic hierarchy, and zero confusing tech UI. Sending it feels just as respectful as handing over a boxed invitation with mithai.

### The Signature Moment _(What People Screen-Record)_

**The Vellum Lift.** Rather than a clichéd animated envelope flap, the invite opens directly onto a tactile cotton-paper suite wrapped in a translucent **frosted-vellum overlay sheet**. Through the soft milkiness of the vellum, the couple's sunlit portrait glows gently underneath; across the vellum sits a raised kumkum-crimson CSS/SVG wax seal bearing their monogram and a thin paper belly-band printed with _"For the Sharma Family"_. Tapping the wax seal (or scrolling) gently parts the wax emblem and **lifts the frosted vellum sheet smoothly upward off the page**, snapping the diffused silhouette beneath into a razor-sharp portrait while deep letterpress-debossed couple names (`text-shadow` micro-bevel carved into cotton fibre) settle into view.

### Section-by-Section Scroll Narrative _(~10 vh on mobile)_

| Section                                                         | Experience & Details                                                                                                                                                                                                                                                                                                                                                                            |
| --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Vellum Overlay Gate (1 vh)**                                  | Heavy cotton-rag card (`#F7F3EC`) veiled by a translucent vellum sheet softening the couple's hero photo underneath. Monogrammed wax seal (`#8E2424`) + personalised family belly-band (`For the Sharma Family`) + `EN \| हि \| मर` toggle. Tapping the seal breaks/parts it and unlocks optional gentle acoustic audio.                                                                        |
| **Main Invitation Card / Hero (1.5 vh)**                        | Vellum lifts away cleanly; sharp editorial couple portrait framed inside a **blind-debossed hairline border** on cotton rag, optional sacred invocation at top, formal host line, deep letterpress couple names, wedding dates, and city.                                                                                                                                                       |
| **Family Blessings Insert (0.9 vh)**                            | Styled as an authentic tipped-in cotton enclosure card with subtle deckled CSS top/bottom edge shadow: honours both sets of parents and elders with serene symmetry.                                                                                                                                                                                                                            |
| **Notes From Us / Story (0.8 vh)**                              | Optional 3-card stack of miniature cotton note-cards (≤ 100 words) with delicate brass corner ticks and small candid photos.                                                                                                                                                                                                                                                                    |
| **Enclosure Cards / Multi-Event Itinerary (0.85 vh per event)** | Just like a real multi-card luxury suite, each invited event is a distinct **layered stationery insert** (staggered slightly in tone: soft ivory cotton for Morning Rituals, pale sage-tinted rag for Mehendi, deep charcoal-cotton with antique brass foil for Evening Sangeet/Reception). Each card holds timing, optional _Muhurat_, dress code, ceremony subtitle, Google Maps, and `.ics`. |
| **Save-the-Date Calendar Plate (0.6 vh)**                       | Letterpress month calendar plate highlighting the wedding dates in antique brass foil alongside a crisp tabular countdown (before / day-of / after states).                                                                                                                                                                                                                                     |
| **Accommodations & Travel Card (0.9 vh)**                       | Classic hotel-concierge insert card: Getting There, Room Blocks, Shuttles, Weather, Hospitality Desk WhatsApp, and concise 6-Q&A etiquette FAQ.                                                                                                                                                                                                                                                 |
| **Tipped-In Portrait Plates / Gallery (1 vh)**                  | 6–8 curated portraits mounted as glossy photographic plates tipped onto textured cotton backing with fine embossed captions; tap opens lightbox.                                                                                                                                                                                                                                                |
| **Wishes & Broadcast _(optional)_ (0.5 vh)**                    | Tasteful _"No boxed gifts"_ enclosure note + timezone-aware livestream card.                                                                                                                                                                                                                                                                                                                    |
| **Response Card / Smart RSVP (1.1 vh)**                         | Designed as a classic luxury RSVP response card (_"Kindly reply by…"_) upgraded with per-event checkboxes (scoped to invited events), adult/child counters, dietary tags, and a 1-tap WhatsApp elder fallback. Submission seals a downloadable **stamped confirmation card** in antique brass & ink.                                                                                            |
| **Back Stamp / Footer (0.45 vh)**                               | Subtle blind-debossed couple monogram, family sign-off, audio credits, and discreet studio colophon.                                                                                                                                                                                                                                                                                            |

### Look

- **Palette:** Handmade cotton rag `#F7F3EC`, warm deckled parchment `#ECE4D5`, vellum frost `rgba(250, 247, 241, 0.72)`, deep espresso letterpress ink `#1F1916`, muted sepia-stone `#665E57`, antique brass foil `#A88246`, kumkum wax crimson `#8E2424`, sage cotton insert `#E8EBE4`, evening slate-cotton insert `#22201E`.
- **Typography (OFL Google Fonts, Marathi-safe):**
  - Display (`en`): **Fraunces** (variable optical size + `SOFT` axis, 300–500, italic—carved ink-traps evoke genuine metal letterpress)
  - Display (`hi` / `mr`): **Tiro Devanagari Marathi** (verified `MARATHI_FONTS`; literally modelled on 19th-century Nirnaya Sagar metal letterpress types; zero `letter-spacing`)
  - Body / UI (`en`): **DM Sans** (400–500)
  - Body / UI (`hi` / `mr`): **Mukta** (verified `MARATHI_FONTS`, 400–500)
- **Photo Treatment:** Bright, airy fine-art film look (clean ivory highlights, warm natural skin tones, soft shadow roll-off—reminiscent of Contax 645 / Portra 400 wedding photography).

### Motion Language

**"Crisp paper sheets & tactile stillness."**

- Wax seal press & lift: gentle `180 ms` press scale (`1 → 0.96`), then `1.15 s` vellum sheet glide (`translateY(-105%)` + opacity fade, `cubic-bezier(0.22, 1, 0.36, 1)`).
- Enclosure cards: calm vertical slide (`22 px → 0`, `650 ms`, ease-out) as if drawn cleanly from a folio pocket.
- Brass foil shimmer: restrained scroll-linked diagonal light sweep across thin monogram lines (compositor `transform` only).
- Idle motion: near-stillness (a real stationery suite should feel calm and weighty, with only a subtle 8 s breathing glow on the wax seal prompt before tap).
- `prefers-reduced-motion` / Elder Mode: vellum crossfades instantly; crisp 18 px body; zero motion distractions.

### What the Couple Must Supply & Weak-Photo Fallback

- **Ideal supply:** 3–8 sunlit or clean editorial portraits (vertical framing works best behind the vellum overlay).
- **Fallback if photos are weak:**
  - _Best photo-optional fallback in the entire lineup:_ If the couple has weak photos—or prefers a **traditional photo-free invitation** (very common for conservative families and formal parent-hosted weddings)—the vellum simply lifts to reveal a **museum-grade blind-debossed monogram crest and letterpress calligraphy** on pure cotton rag. The concept looks 100% intentional with zero photos.

### Mood References _(Links Only)_

- Smythson of Bond Street (engraved & gilt-edge luxury wedding stationery): <https://www.smythson.com/>
- Crane & Co. (100% cotton rag letterpress & fine social stationery): <https://www.crane.com/>
- Bell'Invito (luxury vellum wraps, blind debossing & wax seals): <https://www.bellinvito.com/>
- Shubhlekh (contemporary South Asian fine-art cotton & vellum suites): <https://www.shubhlekh.com/>
- Famous Letterpress (deep tactile letterpress impression craft): <https://www.famousletterpress.com/>

### Build Risk & Performance Risk

- **Build risk: Low.** Paper grain tiles, inner-shadow letterpress debossing, stacked enclosure cards, and an SVG wax seal are straightforward, ultra-reliable CSS/SVG craft.
- **Performance risk: Low (with one key rule).** Do **not** render the vellum lift using live `backdrop-filter: blur(18px)` over a full-screen hero photo on mobile—it drops frames on budget Android. Instead, pre-blur a tiny 320 px twin of the hero portrait (or apply static CSS blur to a hidden layer once) inside the vellum container and translate it smoothly on the GPU compositor. Total initial payload ≤ 850 KB.

### Honest Self-Score _(1–10)_

- **Emotional resonance:** **9** — Reverent, grounded, unmistakably ceremonial.
- **Sellability:** **9** — Widest universal appeal across every community and wedding budget; works even with zero couple photos.
- **Elder appeal:** **10** — The gold standard of parental & grandparental approval.
- **Uniqueness:** **8** — Luxury digital stationery is a recognised category, though lifting frosted vellum + Nirnaya Sagar Marathi letterpress elevates it far above ₹299 envelope clichés.
- **Buildability:** **9** — Clean, predictable, fast, and forgiving of any photo set.

---

## Concept 4 · **Golden Hour** _(Courtyard Sunlight to Candlelight)_

- **One-line promise:** _The warmth of a three-day Indian wedding told through living light—from morning courtyard sun to evening diya glow._

### Emotional Truth

Think of the emotional peak of every great Indian wedding film (_House on the Clouds_, _Stories by Joseph Radhik_): it isn't the palace architecture—it's the **light**. Morning sun slanting through neem leaves onto turmeric hands, late-afternoon terracotta warmth during the _pheras_, and the hush of brass candlelight at night. _Golden Hour_ wraps guests in the physical warmth of a welcoming Indian home.

### Why a Couple Would Pay ₹4,000–5,000

Destination, garden, palace-courtyard, and daytime couples spend lakhs hiring light-led documentary photographers—and then send a stark black or flat clipart invite that clashes with their entire wedding aesthetic. _Golden Hour_ matches the exact sunlit, filmic warmth of their photography and turns their multi-day schedule into a seamless emotional journey from dawn to dusk.

### Why Parents Would Forward It

Warmth is universally auspicious across Indian cultures. Sandstone ivory, marigold sun, soft terracotta, and evening diya brass feel deeply joyful, inviting, and alive—avoiding both the austerity of pure white and the gloom elders sometimes feel on stark black websites.

### The Signature Moment _(What People Screen-Record)_

**The Sunlit Courtyard Parting.** The invite opens onto a sunlit lime-plaster courtyard wall (`#FBF4E9`) washed by **slowly drifting dappled leaf shadows** (a whisper-light CSS/SVG gobo layer swaying softly as if breeze moves through courtyard foliage), with a warm welcome addressed to the guest family (_"Our courtyard is open to the Sharma Family"_). Tapping **"Step Into the Light"** (or scrolling) sweeps a **golden-hour sunbeam bloom** across the frame, parting the soft shadow veil to reveal the couple's radiant portrait bathed in amber light—and as the guest continues scrolling down through the multi-day events, the entire page's ambient light shifts organically along a real **solar arc**: Morning Pearl (_Haldi_) → Sunlit Travertine (_Mehendi_) → Sunset Terracotta (_Pheras_) → Candlelit Umber (_Sangeet / Reception_).

### Section-by-Section Scroll Narrative _(~10.5 vh on mobile)_

| Section                                                           | Experience & Details                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Sunlit Threshold Gate (1 vh)**                                  | Warm lime-plaster canvas (`#FBF4E9`) with gently swaying dappled leaf-shadow light, optional sacred invocation, personalised household welcome (`For the Sharma Family`), `EN \| हि \| मर` toggle, and **"Enter"** tap trigger (starts optional gentle flute/acoustic ambient score).                                                                                                                                                                            |
| **Hero / Morning Light (1.6 vh)**                                 | Shadow veil parts into a sun-warmed full-bleed editorial portrait of the couple; poetic serif names + Devanagari lockup set in deep walnut ink (or warm cream over portrait scrim), dates, and destination.                                                                                                                                                                                                                                                      |
| **Blessings in the Courtyard (0.9 vh)**                           | Sunlit sandstone spread honouring both sets of parents and elders, framed by subtle sun-arc hairline geometry (`<svg>` compass-hour arc marking the wedding date).                                                                                                                                                                                                                                                                                               |
| **Our Days / Crisp Story (0.9 vh)**                               | Optional 3 sunlit polaroid/archival-proportioned portrait beats (≤ 100 words) drifting with gentle 2-band parallax.                                                                                                                                                                                                                                                                                                                                              |
| **From Dawn to Dusk / Multi-Event Itinerary (0.85 vh per event)** | Filtered to invited events. Each event card carries its **actual time-of-day light temperature** via smooth CSS section tokens: crisp morning ivory-saffron for _Haldi/Anand Karaj_, warm afternoon travertine for _Mehendi_, golden terracotta for _Sunset Pheras / Lagan_, and deep candlelit umber (`#211712`) with soft brass diya halo for _Sangeet / Reception_. Every card includes exact _Muhurat_, dress code, friendly subtitle, Maps pin, and `.ics`. |
| **Solar Arc Countdown (0.6 vh)**                                  | Clean semicircular sun-path SVG dial with large tabular numerals showing days/hours remaining (flips cleanly to _"Today under this sun"_ and _"Married N days"_ post-wedding).                                                                                                                                                                                                                                                                                   |
| **Journey, Stay & Weather Guide (0.9 vh)**                        | Particularly strong for destination weddings: seasonal local weather & sunrise/sunset packing notes, airport transfers, hotel room blocks, shuttle timings, hospitality WhatsApp desk, and 6-Q&A cultural FAQ.                                                                                                                                                                                                                                                   |
| **Light Studies / Gallery (1 vh)**                                | 6–8 curated portraits graded in cohesive warm golden-hour tones; gentle warm vignette lift on viewport enter; tap opens full-bleed lightbox.                                                                                                                                                                                                                                                                                                                     |
| **Gifting & Livestream _(optional)_ (0.5 vh)**                    | Warm _"No boxed gifts"_ note + timezone-aware livestream card.                                                                                                                                                                                                                                                                                                                                                                                                   |
| **Candlelit Evening RSVP (1.1 vh)**                               | Set in the warm, intimate dusk palette with high-contrast ivory-on-umber fields (`>13:1` contrast): per-event toggles, adult/child count, dietary flags, and 1-tap WhatsApp fallback. Submission lights a warm **brass-gold confirmation lantern card** with the guest family's schedule.                                                                                                                                                                        |
| **Dusk Blessing / Footer (0.5 vh)**                               | Soft candlelit umber (`#1F1612`), quiet brass-gold family sign-off, music credits, and discreet studio credit.                                                                                                                                                                                                                                                                                                                                                   |

### Look

- **Palette (Solar Arc Progression):** Morning sandstone `#FBF4E9`, sunlit travertine `#EFE0C9`, golden-hour amber `#C9863B`, warm sunset terracotta `#A84E34`, candlelit umber `#1F1612`, evening diya brass `#E2B46A`, deep walnut ink `#2B1F19` (day sections), warm candlelight ivory `#F6EDE0` (dusk/night sections).
- **Typography (OFL Google Fonts, Marathi-safe):**
  - Display (`en`): **EB Garamond** (400–500, normal + luminous italic)
  - Display (`hi` / `mr`): **Martel** (verified `MARATHI_FONTS`, 400–700; warm calligraphic diagonal axis harmonises with EB Garamond; zero `letter-spacing`)
  - Body / UI (`en`): **Source Sans 3** (400–500)
  - Body / UI (`hi` / `mr`): **Martel Sans** (verified `MARATHI_FONTS`, 400–600)
- **Photo Treatment:** Natural golden-hour editorial colour grade (warm amber midtones, creamy highlights `#FAF1E2`, gentle shadow warmth `#2A1E17`, subtle organic film grain—inspired by _House on the Clouds_).

### Motion Language

**"Breeze, sunlight & unhurried warmth."**

- Dappled leaf-shadow gobo: a single pre-rendered soft-blurred SVG/PNG shadow mask drifting lazily (`translate3d` + `±1.5°` rotate, `14 s` ease-in-out infinite loop, compositor-only, `opacity: 0.14`).
- Sunbeam hero reveal: `1.3 s` `cubic-bezier(0.25, 0.9, 0.3, 1)` golden radial glow sweep + portrait clarity lift.
- Section transitions: gentle vertical float (`20 px → 0`, `750 ms`, `cubic-bezier(0.22, 1, 0.36, 1)`) paired with smooth discrete per-section background colour shifts (never jarring mid-text colour morphs).
- `prefers-reduced-motion` / Elder Mode: gobo shadow freezes into a calm static sunlit frame, all sections lock to high-contrast sunlit sandstone or crisp dusk cards.

### What the Couple Must Supply & Weak-Photo Fallback

- **Ideal supply:** 4–8 outdoor, golden-hour, candid, or softly lit indoor portraits.
- **Fallback if photos are weak:**
  - Harsh noon flash or cool fluorescent phone photos are automatically harmonised via a warm CSS amber-veil grading layer (`mix-blend-mode: soft-light` baked or subtle warm radial tint overlay + soft matte framing) so mismatched phone lighting blends seamlessly into the courtyard palette.
  - If the couple has only 1–2 decent photos, the sunlit plaster surface, dappled leaf-light, and architectural sun-arc typography carry the hero cleanly without feeling empty.

### Mood References _(Links Only)_

- House on the Clouds (poetic golden-hour Indian wedding photography & light): <https://www.houseontheclouds.com/>
- Stories by Joseph Radhik (rich Indian wedding colour & natural light): <https://www.storiesbyjosephradhik.com/>
- Aman Resorts (sandstone courtyards, dappled light & calm luxury pacing): <https://www.aman.com/>
- The Wedding Filmer (warmth, ritual emotion & Indian celebration arc): <https://www.theweddingfilmer.co.in/>

### Build Risk & Performance Risk

- **Build risk: Medium.** Achieving genuinely organic dappled sunlight (and not a blurry grey blob) requires a carefully tuned soft-edged foliage shadow mask + subtle warm plaster grain. Contrast must be audited at every palette band from morning ivory through sunset terracotta to evening umber so WCAG AA (`≥ 4.5:1`, `≥ 7:1` in Elder Mode) never slips.
- **Performance risk: Low–Medium.** Keep the dappled shadow gobo to a single small pre-blurred alpha texture scaled gently on the GPU (`will-change: transform` only while hero is in viewport, paused off-screen). Avoid animating CSS `filter: blur()` or heavy `<feTurbulence>`. Initial fold ≤ 1.0 MB AVIF.

### Honest Self-Score _(1–10)_

- **Emotional resonance:** **9** — Radiates genuine warmth, hospitality, and joy.
- **Sellability:** **8** — Dream fit for destination, outdoor, Goa/Udaipur/Jaipur, and daytime weddings; slightly narrower for strictly indoor night-only ballroom weddings.
- **Elder appeal:** **9** — Auspicious warm tones, clear day-to-night rhythm, welcoming feel.
- **Uniqueness:** **9** — Living dappled courtyard sunlight + solar-arc itinerary feels poetic and completely fresh.
- **Buildability:** **8** — Solid CSS/SVG engineering, with modest craft risk in tuning natural shadow gobos and multi-band text contrast.

---

## Concept 5 · **Noor** _(Fluted Glass & Candlelit Evening Salon)_

- **One-line promise:** _Step through fluted architectural glass into a candlelit midnight-sapphire gathering—built for luminous evening celebrations._

### Emotional Truth

There is a sacred, breath-held stillness to an Indian evening celebration: the hush before the _pheras_ under warm lights, the shimmer of an evening _Nikah_ or _Walima_, the glow of a candlelit _Sangeet_ courtyard where loved ones gather close. _Noor_ (light/radiance) honours that intimate evening hospitality—_"Step inside; a place is waiting for you."_

### Why a Couple Would Pay ₹4,000–5,000

Directly captures one of the highest-demand, lowest-supply luxury aesthetics reported by South Delhi, Mumbai, Gurgaon, and NRI wedding studios: **dark moody luxury + architectural glass/frosted depth**. Unlike _Opening Credits_ (which uses cinema tropes and stark black), _Noor_ feels like stepping into a private candlelit veranda at a luxury palace hotel—and looks jaw-dropping on OLED/AMOLED smartphones inside WhatsApp.

### Why Parents Would Forward It

By anchoring the dark palette in **deep midnight sapphire-slate (`#0D131F`)** bathed in **warm brass diya-light (`#E8C589`)** rather than stark pure black, _Noor_ sidesteps elder taboos around mourning colours and immediately reads as an opulent evening gala or _mehfil_. High-contrast warm champagne typography (`#F6EFE4`, >14:1 contrast) and clean frosted-glass cards keep every time, dress code, and address effortless to scan.

### The Signature Moment _(What People Screen-Record)_

**Through the Reeded Glass.** The hero opens with the couple's warmly lit evening portrait viewed **through vertical fluted (reeded) architectural glass doors**—vertical crystalline refraction bands catching soft gold edge-light—while a frosted crystal welcome plaque in front glows with the couple's names and _"An evening reserved for the Sharma Family"_. Tapping **"Step Inside"** (or scrolling) glides the tall fluted glass veranda doors smoothly apart to left and right, snapping the softly refracted portrait into breathtaking, jewel-sharp chiaroscuro focus as a gentle candle-gold radial glow warms the edges of the frame.

### Section-by-Section Scroll Narrative _(~10 vh on mobile)_

| Section                                                       | Experience & Details                                                                                                                                                                                                                                                                                                                                                                     |
| ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Fluted Glass Threshold Gate (1 vh)**                        | Couple's evening portrait softly visible behind vertical fluted glass bands (`#0D131F` midnight sapphire tint + hairline champagne refraction ribs). Frosted crystal plaque bears optional invocation, couple names, personalised greeting (`For the Sharma Family`), `EN \| हि \| मर` switcher, and **"Step Inside"** trigger (unlocks optional warm ambient harp/piano/shehnai score). |
| **Hero Reveal / The Salon (1.6 vh)**                          | Tall reeded-glass doors glide smoothly apart, unveiling the full-bleed portrait in crisp focus with sculpted **Instrument Serif** + Devanagari names, wedding dates, and city.                                                                                                                                                                                                           |
| **With the Blessings of Our Families (0.9 vh)**               | Translucent faux-glass slate panel with a crisp `1px` specular champagne top border honouring both sets of parents and grandparents cleanly.                                                                                                                                                                                                                                             |
| **Quiet Moments / Story (0.9 vh)**                            | Optional 3 portrait-and-caption vignettes separated by vertical hairline crystal dividers (`rgba(232, 197, 137, 0.2)`), capped under 100 words.                                                                                                                                                                                                                                          |
| **The Evenings & Ceremonies / Itinerary (0.85 vh per event)** | Scoped to guest's invited tier. Each event sits inside a sculpted dark-sapphire glass card with subtle top-edge light catch, warm gold time/optional _Muhurat_ header, ceremony subtitle, dress-code chip, 1-tap Google Maps, and `.ics` download. Daytime rituals (e.g., morning _Haldi_) glow with a gentle warm-amber accent line so they feel luminous rather than gloomy.           |
| **Candlelight Countdown (0.6 vh)**                            | Tall refined tabular numerals framed by a thin luminous hairline frame; transitions automatically to _"Tonight, we celebrate"_ and _"Married N days"_ post-wedding.                                                                                                                                                                                                                      |
| **Travel, Stay & Concierge (0.9 vh)**                         | Concierge-style logistics drawer: airport transfers, hotel room blocks, shuttle schedules, evening weather/shawl tips, hospitality WhatsApp desk, and 6-item FAQ accordion.                                                                                                                                                                                                              |
| **Chiaroscuro Gallery (1 vh)**                                | 6–8 curated portraits framed like illuminated vitrine plates with ultra-subtle fluted-glass side margins that clear as each portrait enters centre viewport; lightbox on tap.                                                                                                                                                                                                            |
| **Gifting & Livestream _(optional)_ (0.5 vh)**                | Understated _"No boxed gifts"_ note + timezone-aware livestream card.                                                                                                                                                                                                                                                                                                                    |
| **Guest List / Per-Event RSVP (1.1 vh)**                      | High-contrast champagne-and-sapphire RSVP salon with luminous gold active states, per-event attendance, adult/child count, Veg/Jain/Halal/allergy selectors, and 1-tap WhatsApp elder fallback. Submission renders a crisp **crystal-bordered evening invitation pass** downloadable as PNG.                                                                                             |
| **Closing Glow / Footer (0.5 vh)**                            | Deep midnight sapphire fading toward warm diya-gold horizon glow, family sign-off, audio credits, and discreet studio mark.                                                                                                                                                                                                                                                              |

### Look

- **Palette:** Midnight sapphire-slate `#0D131F`, deep salon navy `#141C2E`, faux-glass surface `rgba(20, 28, 46, 0.90)`, liquid diya-brass `#E8C589`, soft champagne highlight `#F3DFB6`, warm ivory text `#F6EFE4`, muted silver-sand `#A9B0BE`, glass specular edge `rgba(243, 223, 182, 0.24)`.
- **Typography (OFL Google Fonts, Marathi-safe):**
  - Display (`en`): **Instrument Serif** (400, normal + sculpted italic—architectural poise that feels etched on glass)
  - Display (`hi` / `mr`): **Tiro Devanagari Marathi** (verified `MARATHI_FONTS`, 400; crisp high-dignity letterforms that stay razor-sharp in ivory on midnight sapphire; zero `letter-spacing`)
  - Body / UI (`en`): **Manrope** (400–500)
  - Body / UI (`hi` / `mr`): **Mukta** (verified `MARATHI_FONTS`, 400–500)
- **Photo Treatment:** Moody chiaroscuro fine-art grading—rich deep blues/blacks in shadows, glowing warm skin highlights, directional tungsten warmth (reminiscent of _Epic Stories_ and _Harper's Bazaar Bride_ evening editorials).

### Motion Language

**"Gliding crystal doors & calm candlelight."**

- Reeded-glass doors parting: `1.35 s` damped architectural slide (`translateX(±102%)`, `cubic-bezier(0.2, 1, 0.25, 1)`) with zero bounce.
- Specular edge catch: subtle `1 px` top-border highlight glide (`opacity` / `transform`) as each glass card enters viewport (`650 ms`).
- Idle motion: gentle breathing warm-amber candle vignette (`opacity 0.28 ↔ 0.42`, `7 s`) behind the hero edges.
- `prefers-reduced-motion` / Elder Mode: glass doors open via instant fade, cards switch to solid opaque deep sapphire (`#141C2E`) with `18 px` ivory text (`>15:1` contrast).

### What the Couple Must Supply & Weak-Photo Fallback

- **Ideal supply:** 4–8 evening, blue-hour, indoor-lit, or dramatic editorial portraits (candlelight, sangeet, cocktail, or rich jewel-toned attire shine effortlessly).
- **Fallback if photos are weak:**
  - Bright, casual daytime phone photos are grounded into the evening mood via a subtle dark-sapphire vignette frame and a delicate **partial fluted-glass edge mask**—giving even imperfect phone shots a deliberate, magazine-lit architectural frame.
  - Photo-minimal fallback: the fluted glass doors open onto a luminous typographic candle-halo emblem and monogram crest on midnight sapphire.

### Mood References _(Links Only)_

- Epic Stories (moody evening Indian wedding portraiture & chiaroscuro light): <https://www.epicstories.in/>
- Reels and Frames (luminous tungsten & jewel-toned evening Indian celebrations): <https://www.reelsandframes.in/>
- Harper's Bazaar Bride (high-fashion evening bridal lighting & architectural drama): <https://www.harpersbazaararabia.com/bride>
- Awwwards Luxury Showcase (restrained dark-surface choreography & glass craft): <https://www.awwwards.com/websites/luxury/>

### Build Risk & Performance Risk

- **Build risk: Medium.** Creating convincing vertical fluted-glass refraction _without_ heavy WebGL shaders requires smart CSS craft: repeating vertical translucent refraction gradients (`repeating-linear-gradient(90deg, ...)`) layered over a pre-blurred copy of the hero portrait inside two clipped sliding door panels.
- **Performance risk: Medium (must follow strict GPU discipline).** Never apply live `backdrop-filter: blur()` to full-screen sections or scrolling cards—on ₹10–12K Android phones it causes severe jank. Use the pre-blurred portrait twin inside the sliding glass doors (pure `transform: translateX()` on compositor) and use high-opacity **faux-glass** (`rgba(20, 28, 46, 0.90)` + `1px` specular top gradient border) for scrolling event cards, reserving real `backdrop-filter: blur(8px)` strictly for the small static gate plaque (or omitting it under low-tier heuristics). Initial payload ≤ 1.1 MB AVIF.

### Honest Self-Score _(1–10)_

- **Emotional resonance:** **8** — Deeply atmospheric, sacred, and glamorous; slightly more evening-mood than tear-jerking family warmth.
- **Sellability:** **9** — Hits a vocal, underserved metro & NRI market request (dark luxury + architectural glass) and looks astonishing on AMOLED phones.
- **Elder appeal:** **7** — Midnight sapphire + warm diya gold avoids black-mourning taboos and keeps high text contrast, yet traditional elders still lean warmer toward ivory/silk than dark surfaces.
- **Uniqueness:** **9** — Sliding reeded-glass doors revealing chiaroscuro portraits is visually unforgettable and unseen in Indian wedding invites.
- **Buildability:** **7** — Requires disciplined CSS engineering to fake convincing glass refraction at 60 fps on budget Android without GPU blur stalls.

---

## Comparison Matrix

| Concept               | Material World                     | Dominant Mood                            | Emotional Resonance | Sellability | Elder Appeal | Uniqueness | Buildability | Total (/50) |
| --------------------- | ---------------------------------- | ---------------------------------------- | :-----------------: | :---------: | :----------: | :--------: | :----------: | :---------: |
| **1. Virasat**        | Linen Monograph & Archival Album   | Gallery Alabaster · Generational Legacy  |       **10**        |    **9**    |    **9**     |   **9**    |    **9**     |   **46**    |
| **2. Tana Bana**      | Handloom Silk & Spun Zari          | Heritage Jewel Silk · Two Families Woven |        **9**        |    **9**    |    **10**    |   **9**    |    **8**     |   **45**    |
| **3. Vellum & Press** | Cotton Rag, Frosted Vellum & Wax   | Daylight Ivory · Couture Stationery      |        **9**        |    **9**    |    **10**    |   **8**    |    **9**     |   **45**    |
| **4. Golden Hour**    | Courtyard Sunlight & Lime Plaster  | Warm Sandstone → Dusk Diya Light         |        **9**        |    **8**    |    **9**     |   **9**    |    **8**     |   **43**    |
| **5. Noor**           | Fluted Architectural Glass & Brass | Midnight Sapphire · Evening Salon        |        **8**        |    **9**    |    **7**     |   **9**    |    **7**     |   **40**    |

---

## Top 2 Recommendations _(to Pair with Opening Credits)_

_Opening Credits_ already owns the **dark, dramatic, cinematic** lane—and the user loved it. Choosing our next two templates is not about picking two variations of dark drama; it is about completing an **irresistible three-pillar flagship catalogue** that covers virtually every ₹4,000–5,000 Indian and NRI buyer without overlap.

### Pick #1 · **Virasat** _(The Generational Monograph)_ — _46/50_

- **Why it wins:** It hits the **single deepest emotional nerve in Indian weddings**—_"From their vows to ours."_ When parents open a web invite and see their own marriage honoured with _Assouline_ / _Vogue_-grade restraint before the spread blooms into their child's full-colour portrait, the invite stops being a vendor purchase and becomes a family keepsake they forward with genuine tears.
- **Portfolio fit:** Complete visual polar opposite of _Opening Credits_ (bright museum alabaster & raw book-linen vs projection black), equally strong photography-first craft, highest buildability (9/10), and a numbered per-family bookplate that turns personal links into an emotional keepsake.

### Pick #2 · **Tana Bana** _(Silk & Zari Edition)_ — _45/50_

- **Why it wins (narrowly edging out _Vellum & Press_ at 45/50):** _Tana Bana_ captures the massive Indian heartland & NRI market that **wants unmistakable Indian richness, silk, and auspiciousness**—without touching the commoditised ₹299 palace/peacock clipart or carrying _Rann_'s heavy custom illustration burden. Its _gathbandhan_ ("two threads, one weave") zari-seam reveal is screen-recordable, elders give it an immediate 10/10, and its four built-in heritage silk skins (_Banarasi Garnet_, _Kanjivaram Emerald_, _Kasavu Ivory_, _Paithani Plum_) let one clean codebase authentically serve North, South, West, and East Indian families.
- **Why not _Vellum & Press_ ahead of it?** _Vellum & Press_ is a razor-close #3 (and an ideal **Template #4** later as a universal photo-optional luxury stationery classic). However, pairing _Virasat_ (light paper/linen editorial) with _Vellum & Press_ (light cotton paper) would give two paper-and-ivory templates back-to-back, whereas **Opening Credits (Dark Cinema) + Virasat (Alabaster Editorial Legacy) + Tana Bana (Jewel-Toned Indian Silk Couture)** gives three unmistakably distinct worlds—and leaves zero gap in the market.
