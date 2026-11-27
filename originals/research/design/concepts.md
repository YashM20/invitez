# Concept directions: T1 and T2

2026-11-27. Inputs: [teardown.md](teardown.md) (quality bar), [trends.md](trends.md), and the market
research in [../market/SUMMARY.md](../market/SUMMARY.md) and
[../market/styles-and-gaps.md](../market/styles-and-gaps.md). From market research we take:

- avoid palace/jharokha/peacock and Ganesh-arch as the _concept_;
- T1 should be one under-served regional world (Gujarati, Bengali, Marwari, Jain and others are thin in
  catalogues);
- T2's best-ranked lane is photo-led editorial night;
- Saath already owns Pichwai, Kohbar, Paithani, Phulkari, Sheesh Mahal and the newspaper/telephone
  concepts, so none of our directions uses those as a frame.

**Every direction includes the market's v1 functions:** multi-event schedule with a map per event,
per-event RSVP with headcount, family-scoped links (`?f=`) with a personalised WhatsApp OG card, a
Hindi/English toggle (plus a regional script where it applies), an elder mode (larger type, motion off), a
`.ics` link per event, dress code per event, a countdown with before, day-of and after states, music behind
a tap-to-open gesture with a fade, a reduced-motion path and a budget-Android performance target (see the
checklist in teardown.md).

**Image-generation briefs:** generate every layer **separately**, as an original composition, with **no
reference images** uploaded and no artist or brand names in the prompt. Ask for a flat `#00FF00` background
when the model cannot output alpha, then key it out. Log each output in `assets/PROVENANCE.md`. A human
paint-over pass unifies line weight and texture across layers.

**Cultural note:** T1 directions borrow living craft traditions. Before build, budget a cultural review by
someone from the community and, ideally, commission one hero plate from a practising artisan (credited).
That is both the ethical route and a selling point.

---

## T1 directions (illustrated, layered, scroll-animated Indian invite)

### T1-A · **Rann**: a wedding stitched in mirrors (Gujarati / Kutchi)

**Story:** a night on the white salt desert of Kutch, told in embroidery: chain-stitch, appliqué and
mirror-work (_abhla_), from dusk Pithi to moonlit Garba to dawn.

**Emotional hook:** it looks _hand-made by family_. Kutchi mothers and grandmothers embroider wedding
textiles. The invite feels like an heirloom you scroll through.

**Scroll narrative (~12 vh on phone):**

| Section              | What happens                                                                                                                                                                                                                                                                                                            |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hero (2 vh)          | Dusk over endless white salt flats, low horizon, distant bhunga huts (round mud huts, conical thatch). An embroidered **dupatta curtain parts sideways** (not upward), the moon rises, a mirror-work **toran** drops across the top. The couple's names are **chain-stitched** in Gujarati/Devanagari with Latin below. |
| Couple               | Two embroidered roundels (portraits in appliqué), parents' names as stitched labels; a running stitch joins the two roundels.                                                                                                                                                                                           |
| Story                | Three appliqué patches ("met", "first trip", "proposal") slide onto a ralli-style quilt; a running stitch draws around each one as it lands.                                                                                                                                                                            |
| Events (0.8 vh each) | Each event is a quilt panel with its own thread colour, while the sky moves through the day: Pithi (turmeric morning) → Mehendi (leaf green) → Garba/Dandiya (deep night with a slowly rotating ring of dancers) → Hast Milap (madder red) → Reception (moon). Chips: date, time, venue, dress code, `.ics`, map, RSVP. |
| Countdown            | Digits embroidered inside a large mirror roundel. Day-of state: "Today". After: "Married N days ago".                                                                                                                                                                                                                   |
| Venue                | A stitched route: a running-stitch line draws from the airport/station to the venue over a quilted map, plus a static map tile and directions.                                                                                                                                                                          |
| Gallery              | The couple's photos inside teardrop/round mirror frames; a sheen sweeps across each frame as it enters. Tap opens a lightbox.                                                                                                                                                                                           |
| RSVP                 | Per-event attendance plus a headcount stepper. On submit, **a new mirror is stitched onto the toran** with the guest's name as a thread label.                                                                                                                                                                          |
| Footer               | Dawn on the salt; the toran sways once; a thank-you note; a discreet credit.                                                                                                                                                                                                                                            |

**Signature moment:** **the mirror wave.** At the end of the intro, every mirror on the toran and border
catches the moonlight in a ripple outward from the centre (25 ms stagger, 2.2 s wave). Afterwards the
glints follow your finger (and tilt, where permitted). It is all CSS gradients, so it costs no extra image
weight.

**Palette:** night indigo `#1B2140`, salt white `#F2EEE4`, salt shadow `#C9CEDB`, madder red `#B3262E`,
marigold thread `#E3A21A`, leaf thread `#2F7D5B`, lippan mud `#A9785A`, mirror `#D8DDE6` (glint `#FFFFFF`).

**Type (OFL, Google Fonts):** display **Eczar** (Devanagari + Latin, 400–800); Gujarati **Rasa** (body)
with **Shrikhand** for Gujarati/Latin display accents; UI **Mukta** (Devanagari + Latin).

**Motion language:** "thread and cloth".

- Stitches: SVG stroke-draw, 1.2–1.8 s, `cubic-bezier(.22,1,.36,1)`, 50–70 ms per-letter stagger.
- Cloth: springs with visible weight (stiffness 70, damping 14, mass 1.2), with one small settle.
- Intro: 5.5 s in four groups: sky and moon at 0 ms → curtain parts at 300 ms (2.4 s, overdamped) →
  names stitch at 1.4 s → toran drops at 2.2 s, then the mirror wave.
- Idle loops: toran sway ±1.5° over 6 s; a random mirror glint every 3–7 s; moon halo breathing
  0.6↔0.8 opacity over 8 s; salt shimmer (noise drift) over 20 s; garba ring 360° over 24 s.
- Five parallax bands in the hero: sky, moon, far salt + huts, near salt crust, foreground cloth.
- Section reveal grammar: patches slide in 24 px and a running stitch outlines them.

**Assets** (T = needs transparency):

- Sky gradient (CSS).
- Moon (T).
- Far salt horizon strip with bhungas (T).
- Near cracked-salt crust (T, tiling).
- Dupatta curtain halves ×2 (T).
- Toran with 21 mirror sockets (T; mirrors drawn in CSS).
- Embroidered border corners (T).
- Couple appliqué roundels ×2 (T).
- Story patches ×3 (T).
- Event vignettes ×5–6 (T).
- Garba dancer ring (T, 8 figures).
- Quilt map (opaque).
- Mirror photo frames (T, 2 shapes).
- Thread texture tile (opaque, ≤ 40 KB).
- Stitch SVG paths (code).

**Feasibility / perf risk: Medium.** About 14 PNG/AVIF planes, but the costly sparkle is code. Hero budget
≤ 900 KB AVIF on phone. Glint gradients are animated by transform on pseudo-elements, which is
compositor-only.

**Why it is not a copy:** textile, not painted sky. The composition is horizontal: curtain parts sideways,
nothing rises from the bottom. No lanterns, petals, ships, cars, domes or ring CTAs. Eczar/Rasa instead of
Cormorant. Events change colour with time of day. Kutch is a region none of the references or the major
rivals use.

**Image-generation brief:**

- `Hand-embroidered textile illustration of a full moon, cream chain-stitch rays, small round mirror discs, on flat #00FF00 background, isolated, no text, 2048px square`
- `Wide panorama 4:1 of white salt desert at dusk, cracked hexagonal salt crust, very low horizon, three small round mud huts with conical thatched roofs far left, rendered as appliqué fabric and chain-stitch embroidery on indigo cloth, flat, textile texture visible, no people, no text`
- `Embroidered door hanging (toran) of triangular flaps, madder red and marigold thread, 21 empty round mirror sockets, mirror-work style, front view, isolated on #00FF00, 3000px wide`
- `Two-figure appliqué textile portrait of a bride in a red bandhani-dotted chaniya choli, chain-stitch outlines, round frame, flat, isolated on #00FF00` (and the groom variant in kediyu and safa)
- `Ring of eight garba dancers seen from slightly above, holding dandiya sticks, embroidered textile style, madder and indigo threads with mirror accents, isolated on #00FF00`

---

### T1-B · **Alpona**: the first look (Bengali)

**Story:** from the first white alpona drawn at dawn to _Shubho Drishti_, the moment the bride lowers the
betel leaves and the couple see each other.

**Emotional hook:** shyness and the first look. Every Bengali family knows that moment, and guests get to
"perform" it with their thumb.

**Scroll narrative (~11 vh):**

- **Hero:** a top-down red floor; a hand draws a white alpona live from the centre outward while conch
  shells and brass lamps slide in. The camera lifts (scale 1.35→1) as the pattern completes, and the names
  (Bengali + Latin) sit in the lotus centre.
- **Couple:** **Shubho Drishti.** Two betel leaves cover the bride's face; scrolling parts them. The groom
  wears a shola-pith _topor_, the bride a _mukut_.
- **Story:** three panels in a bold-outline, flat-fill folk style with sweeping brush lines.
- **Events:** Aiburobhat → Gaye Holud (turmeric yellow) → Biye (alta red) → Bou Bhaat (reception). Each
  event draws its own small alpona ring as it enters.
- **Countdown:** inside a conch-shell roundel.
- **Venue:** a hand-drawn neighbourhood map with a river ghat.
- **Gallery:** photos set into terracotta-relief tile frames.
- **RSVP:** form; each submission adds a petal to a shared alpona.
- **Footer:** a river at night with floating lamps.

**Signature moment:** the betel-leaf reveal (scroll-scrubbed, leaves on slightly different curves so they
peel rather than slide).

**Palette:** alta red `#C8102E`, rice-paste white `#FBF6EC`, shola ivory `#EFE6D2`, turmeric `#E8B23A`,
banana leaf `#3E6B2F`, terracotta `#B5562F`, ink `#2A1E1A`.

**Type:** **Tiro Bangla** (Bengali + Latin, display and body) with **Tiro Devanagari Hindi** for Hindi;
**Galada** for Bengali display accents.

**Motion:** "the drawing hand".

- Alpona strokes: a continuous stroke-draw, 3 s for the hero ring at constant speed (linear), then
  ease-out petals.
- Leaves: scroll-scrubbed, with no spring.
- Idle loops: lamp flames scaleY 0.94↔1.06 on random 0.8–1.3 s periods; banana leaves sway ±2° over 5 s;
  river ripples (SVG turbulence frozen per frame, 12 fps).
- Four depth bands in the hero (floor, alpona, props, foreground leaves).

**Assets:**

- Floor texture (opaque).
- Alpona SVG paths (code).
- Conch ×2 (T), lamp ×3 (T) and flame (T).
- Betel leaves ×2 (T, large).
- Bride/groom with shola crowns (T).
- Story panels ×3 (T).
- Event motifs ×4 (SVG).
- Terracotta frames (T).
- River and lamps (T).

**Feasibility / perf risk: Low–Medium.** Mostly SVG line art plus about 10 raster layers. Needs Bengali
subsetting.

**Why not a copy:** top-down floor art instead of a landscape; white line on red; Bengali-first type;
nothing in the reference set or the market scan is Bengali-led.

**Image-generation brief:**

- `Two large heart-shaped betel leaves held vertically side by side, glossy green with visible veins, flat gouache illustration, isolated on #00FF00, 2048px`
- `Bengali bride seen from front, red Banarasi sari, white shola-pith crown, sandalwood dots on forehead, bold sweeping outlines with flat colour fills, folk-painting look, isolated on #00FF00, no text`
- `Top-down view of a polished red cement floor with soft wear and texture, seamless tile, 1024px, no objects`
- `White conch shell with gold-edged band, top-down, gouache, isolated on #00FF00`

---

### T1-C · **Phad**: our story, sung from a painted scroll (Marwari folk)

**Story:** in Rajasthan a _bhopa_ sings an epic at night, lighting one panel of a long painted cloth at a
time with a lamp. Here the epic is the couple's.

**Emotional hook:** being told a story by firelight; the couple as the heroes of a folk epic.

**Scroll narrative (~13 vh):**

- **Hero:** a rolled cloth on a dark ground unrolls (scaleX from a cylinder); the couple stand in the
  central hero position of the composition (largest figures); names in **Yatra One**.
- **Story, events and couple:** one **horizontal panorama** pinned in place, which vertical scroll pans
  across. A lamp travels with the scroll and lights the current episode (radial mask). Each event is an
  episode with a sung caption below.
- **Countdown:** a dhol-shaped dial.
- **Venue:** a painted landscape map.
- **Gallery:** photos toned to the palette, set into panel windows.
- **RSVP.**
- **Footer:** the cloth rolls up and the lamp goes out.

**Signature moment:** the lamplight reveal. The cloth is dim except for a warm pool that follows your
thumb, and colours bloom where the light falls.

**Palette:** chrome yellow `#F2B705`, vermilion `#D9381E`, leaf green `#3A7D44`, outline ink `#1E1A2E`,
sky blue `#4E8FC7`, unbleached cloth `#F3E3C3`, lamp glow `#FFB347`.

**Type:** **Yatra One** (Devanagari + Latin display), **Martel** (Devanagari + Latin body).

**Motion:**

- The pan is scroll-scrubbed and linear.
- Lamp: a spring (stiffness 120, damping 20) lagging the scroll; flame flicker 0.9–1.4 s.
- Panels "wake" (desaturated → full colour over 600 ms).
- Two depth bands only (cloth and lamp), because the form is flat.

**Assets:**

- One panorama (≈ 9000 × 1600, tiled into 6 AVIF tiles).
- Lamp and flame (T).
- Rolled-cloth ends (T).
- Desaturated variant generated in code (CSS filter on a duplicate is too costly, so use a pre-baked
  grayscale tile set).

**Feasibility / perf risk: High.**

- The pinned horizontal pan is scroll-jacking that elders find confusing.
- The panorama is large, and the radial mask over large tiles is costly on budget Android.
- Phad is a hereditary craft of specific painter families, so it needs a commissioned artist, which gives
  the highest appropriation risk.

**Why not a copy:** the flat folk-narrative cloth and the horizontal reading are unlike anything in the
references. But Rajasthan sits next to the saturated "royal" lane in buyers' minds.

**Image-generation brief:**

- `Long horizontal folk narrative painting on unbleached cloth, flat colours chrome yellow vermilion leaf green, bold dark outlines, episodes separated by architecture and trees, a modern couple as the largest central figures, no deities, no text, 6:1`
- `Brass oil lamp with single flame, side view, gouache, isolated on #00FF00`

---

## T2 directions (completely different; must not read as "an invite site")

### T2-A · **Opening Credits**: their wedding as the title sequence of a film you're in

**Story:** the invite plays like a film's opening titles and the guests are the cast. Dark, photo-led,
typographic, bilingual.

**Emotional hook:** being _cast_. With a family link, that family is credited by name ("and introducing
the Mehta family"), and the WhatsApp preview reads like a billing block.

**Scroll narrative (~10 vh):**

| Section   | What happens                                                                                                                                                                                                                                      |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Gate      | Black frame, one line: "A Kapoor × Iyer production", and a **Begin** button. The button earns the audio gesture; the score fades in over 2 s.                                                                                                     |
| Hero      | Names in huge **Bodoni Moda** over black, Devanagari in **Rozha One** beneath. The couple's photo is revealed _through the letterforms_. Scrolling **flies the camera into one letter** until the photo is full-bleed.                            |
| Couple    | "Starring": two portrait cards with roles ("as the bride / as the groom") and parents' names as "with".                                                                                                                                           |
| Story     | A scroll-scrubbed photo sequence (6–12 frames) with timecode, film grain and letterbox bars that open at the start and close at the end.                                                                                                          |
| Events    | **Scenes** written as screenplay slug lines: `SCENE 2 · EXT. FARMHOUSE LAWN · NIGHT. Sangeet.` Each scene has date/time/venue, dress code ("wardrobe"), `.ics`, map and RSVP. A hard cut between scenes (a 120 ms dip to black) gives the rhythm. |
| Countdown | "Premieres in": large tabular figures with a slow ticking sweep ring. Day-of: "Tonight". After: "Now showing: married N days".                                                                                                                    |
| Venue     | "Locations": a dark-styled static map and a "getting there" call-sheet list.                                                                                                                                                                      |
| Gallery   | A **contact sheet** grid with grease-pencil circles on the picks; tap to open a full frame.                                                                                                                                                       |
| RSVP      | A **call sheet**: per-event "in/out" plus headcount. The confirmation shows the guest's personal call times, with a `.ics` bundle.                                                                                                                |
| Footer    | **End credits roll** with family credits, "special thanks", the music licence credit and a discreet studio credit. It ends on "The beginning."                                                                                                    |

**Signature moment:** **into the letter.** The couple's photo lives inside their names, and scrolling dives
through the "&" (or the first letter) into the full photo. One gesture that people screen-record.

**Palette:** projection black `#0E0D0C`, film white `#EDE8DF`, tungsten `#D9A441`, safelight red `#B8402A`,
silver `#8C8A86`. Photos are graded to a shared duotone-leaning look (shadows `#14110F`, highlights
`#F1E7D6`) so phone photos match.

**Type:** **Bodoni Moda** (variable, optical size, Latin display), **Rozha One** (Devanagari display, high
contrast to match Bodoni), **Anek Latin / Anek Devanagari** (width axis, used condensed for credits and
slug lines, normal width for body).

**Motion language:** "edit, don't animate".

- Hard cuts and 600–900 ms dissolves; slow push-ins (scale 1→1.06 over 8 s, the only idle loop on
  photos).
- Title tracking reveals (letter-spacing 0.5em→0.12em, 1.6 s, `cubic-bezier(.16,1,.3,1)`).
- Grain stepped at 24 fps (`steps()`), letterbox bars as scroll-linked `scaleY`.
- Credits roll at a constant speed (linear).
- Very few springs, and those only on UI (stiffness 300, damping 30).
- Five depth bands appear in the "into the letter" shot (black field, type, photo, grain, bars).

**Assets:**

- The couple's photos (6–20, AVIF, graded by our pipeline).
- A 256 px noise tile (≤ 30 KB).
- Optional 3-second film-leader SVG.
- No illustration.
- A type-only fallback when photos are weak: title cards with no images.

**Feasibility / perf risk: Low–Medium.**

- The text mask zoom uses SVG `<clipPath>` or `background-clip:text` with transform scale; compositor-only
  if the photo layer is promoted.
- Payload is photos only (≈ 1.2 MB above the fold budget).
- Risk: depends on photo quality. Mitigated by grading and the type-only fallback.

**Why it is not recognisable:** no illustration, no ornament, no Indian-invite iconography, no
invite-site layout (cards, medallions, frames). The grammar is borrowed from cinema. Copy avoids
"trailer" and "coming soon" clichés to stay clear of the video-invite market.

**Image-generation brief** (only for demo photos, never shipped as a couple):

- `Candid editorial photo of a South Asian couple laughing on a rooftop at blue hour, 35mm film look, soft grain, shallow depth of field, muted warm tones, no text`
- `Close-up of hands with fresh mehendi holding a cup of chai, tungsten light, film grain, dark background`
- `Wide shot of a farmhouse lawn at night with string lights and empty chairs, cinematic 2.39:1, moody`

---

### T2-B · **Two Inks**: a wedding printed in fluoro pink and blue

**Story:** a risograph-printed zine for the wedding, in two inks that only come together when you arrive.

**Emotional hook:** joy and play. It feels like a friend made it at a print studio.

**Scroll narrative (~10 vh):**

- **Hero:** a cover poster with giant overprinted names; pink and blue plates **misregistered**, then
  snapping into register.
- **Couple:** two-ink halftone portraits.
- **Story:** zine spreads with stickers, stamps and hand-numbered pages.
- **Events:** tear-off stubs with perforations, each a different ink split.
- **Countdown:** huge overprinted numerals.
- **Venue:** a riso-drawn map with a fluoro route.
- **Gallery:** photos as two-ink halftones; **tap to reveal true colour**.
- **RSVP:** a rubber-stamp "WE'LL BE THERE" press with an ink splat and a count.
- **Footer:** a colophon ("Printed in Fluorescent Pink & Blue…").

**Signature moment:** **registration.** Each section arrives misregistered (6–14 px offsets, slight
rotation) and snaps into register as it reaches the centre: "it all comes together".

**Palette:** fluoro pink `#FF48B0`, riso blue `#0078BF`, yellow `#FFE800` (rare third ink), paper `#F5F0E6`,
with overprint purple arising from `multiply`.

**Type:** **Bricolage Grotesque** (Latin display, variable), **Baloo 2** (Devanagari display),
**IBM Plex Mono** + **IBM Plex Sans Devanagari** (details).

**Motion:**

- Snappy (springs stiffness 400, damping 28), stamp presses (scale 1.25→1 in 180 ms, with a 2 px shake).
- Idle: misregistration jitter ±1 px stepped at 8 fps, and paper grain.
- Three bands: paper, ink plates, stickers.

**Assets:**

- Paper grain tile.
- Halftone pipeline (pre-rendered two-plate PNGs per photo, or a small shader).
- Stickers and stamps (SVG).
- Hand-drawn map (SVG).

**Feasibility / perf risk: Low–Medium.** Large `multiply` layers are costly on budget Android, so
pre-composite where possible and limit live blending to small elements.

**Why not a copy:** a print-culture zine look with no invite tropes. Steer clear of newspaper mastheads
and columns (Saath's "Akhbaar").

**Image-generation brief:** mostly code and SVG. For stickers:
`Flat two-colour risograph sticker of a pair of mithai boxes, fluorescent pink and blue only, halftone texture, slight misregistration, isolated on white`.

---

### T2-C · **One Line**: a pattern drawn from your two names

**Story:** a single unbroken line, generated from the couple's names and date, drawn as you scroll. It
borrows the rule of the threshold kolam (never lift the hand) as a metaphor for a life together.

**Emotional hook:** uniqueness. No other couple has this invite, and guests help finish the pattern.

**Scroll narrative (~9 vh):**

- **Hero:** a dot lattice appears from the centre (8 ms stagger per dot) and the line draws through it
  over 4 s; names in light Mukta.
- **Couple:** two sub-patterns interlock.
- **Story:** the line traces three milestones as glyph-like loops.
- **Events:** each event adds a loop around the lattice, labelled.
- **Countdown:** one dot dims per day remaining.
- **Venue:** the line leaves the pattern and becomes the route on a minimal map.
- **Gallery:** photos inside lattice cells.
- **RSVP:** tap to place your dot; the pattern updates live.
- **Footer:** the completed pattern, downloadable as a print-ready monogram.

**Signature moment:** the couple's own generated pattern, plus the moment your RSVP dot joins it.

**Palette:** paper `#F7F4EE`, ink `#141414`, sindoor accent `#E8452C`, graphite `#6B6B6B`. Dark variant:
`#0F1115` / `#EDEAE3`.

**Type:** **Mukta** (Devanagari + Latin, light to bold) with **Schibsted Grotesk** for Latin display.

**Motion:**

- Line drawing at constant speed (linear) on the line, with ease-out on dots
  (`cubic-bezier(.33,1,.68,1)`, 400 ms).
- Idle: the line's dash offset drifts slowly (a 30 s loop), so the pattern "shimmers".
- No parallax: flat by design. It meets the depth bar through the lattice/line/label layering instead.

**Assets:** none raster except photos. The generator is code (lattice-angle and modular kolam algorithms
in trends.md).

**Feasibility / perf risk: Medium.** The generator must always produce closed, aesthetically balanced
loops from arbitrary inputs; the payload is tiny.

**Why not a copy:** abstract and generative, with nothing pictorial. Risk: elders may find it too
austere (market note).

**Image-generation brief:** not applicable (code-generated). Optional demo photo prompts as in T2-A.

---

## Recommendation

**T1 → Rann (T1-A).**

- It is a coherent single art language (textile), which fixes the references' style-mixing weakness.
- Its signature (the mirror wave) is code, not megabytes, which helps the "fast on budget phones"
  differentiator.
- Garba night gives a built-in showpiece event, and the time-of-day progression fixes the
  "six identical cards" weakness.
- Kutch/Gujarati is absent from the reference set and from the rival catalogues we read, and Gujarati
  families are a large domestic and NRI audience (assumption: no sales data, see market caveats).
- The runner-up is **Alpona (T1-B)**: the lowest-risk build and a good second regional skin on the same
  engine later.
- Phad is the most original but the riskiest (scroll-jacking, payload, appropriation).

**T2 → Opening Credits (T2-A).**

- It is the market's #1-ranked open lane (photo-led editorial night) and needs no illustration budget.
- It has the lightest payload, and its personalisation (family credits, billing-block OG card) _is_ market
  differentiator #2.
- Nothing in it reads as an invite site.
- **Two Inks** is the fun alternative for a younger segment.
- **One Line**'s generator could later ship as a "Studio" monogram add-on for either template.
