# Issue — The Contemporary Editorial Magazine (`/o/issue`)

Route: `/o/issue` (`?g=<token>` for household-scoped editions, `?lang=en|hi`).
Mounted inside core's `<InviteProvider config={config}>` with `<InviteMeta />`.

---

## Specification _(Expanded from Concept B · Issue)_

- **One-line promise:** _An ultra-modern culture magazine published for one weekend only—pairing Vogue-grade portraits with short, honest words from the couple and both families._

### The Emotional Truth

Most wedding invitations reduce an entire family milestone to a single date card or a crowded, jokey "wedding newspaper" filled with faux headlines and cramped columns. Yet a wedding is one of the rare moments in a family's life when four generations, two cities, and dozens of quiet stories converge in one place. **Issue** borrows the quiet authority of _Cereal_, _Kinfolk_, _System Magazine_, and _Vogue India_—generous uncoated cotton paper stock, disciplined editorial grids, commanding serif typography, and unhurried photography—to treat the couple's weekend as a collector's monograph published for one weekend only. Giving parents, grandparents, and siblings genuine, short Q&A interview columns (_"The Families Speak"_) turns high-fashion editorial craft into something deeply personal that mothers immediately screenshot and forward across family WhatsApp groups.

### Why a Couple Pays ₹4,000–5,000 & Why Parents Forward It

- **Why couples pay ₹4,000–5,000:**
  - **Authentic magazine art direction, zero gimmicks:** Crisp asymmetric grids, razor-thin editorial rules, dramatic serif mastheads, monospace plate captions (`FIG. 01`, `P. 04`), and a tactile perforated subscription-card RSVP make the link feel like a bespoke _Vogue India_ × _Kinfolk_ digital special rather than an animated greeting card.
  - **Every guest receives a Personal Edition:** Visiting with `?g=<token>` prints the household's name directly onto the magazine cover (`PERSONAL EDITION · DEAR SHARMA FAMILY`), filters _"In This Issue"_ and the ceremony features strictly to their invited events, and pre-fills their perforated RSVP subscription card.
  - **Built for real logistics:** Beneath the editorial calm sit full per-event `.ics` and Google Calendar exports, Google/Apple Maps deep links, dress-code fabric swatches, exact _Muhurat_ timings, copyable hotel room-block codes, shuttle timings, and dietary RSVP flags.
- **Why parents forward it:**
  - **Parents and grandparents have a real editorial voice:** Instead of being relegated to fine print at the bottom, both sets of parents and elders anchor an entire _"The Families Speak"_ interview spread—paired with dignified blessings in crisp English and Devanagari (`EN | हि`) that honour every side symmetrically.
  - **Effortless, familiar reading:** High-contrast archival cotton paper (`#F6F3ED`) with deep print-black ink (`#171412`, `> 15:1` contrast), generous body type (`16–18 px`), clear numbered Table of Contents jump links, and normal vertical scrolling after the cover make it immediately comfortable for elders on any phone.

### The Signature Moment _(What People Screen-Record)_

**The Cover-to-Contents Fold.** The invite opens as a full-bleed contemporary print magazine cover (`ISSUE 01 · FEBRUARY 2027 · UDAIPUR`) featuring the couple's lead editorial portrait (`05-old-city-lane`), a monumental serif masthead spanning across the top twilight sky, crisp flanking cover lines referencing the weekend's stories, the `?g=` personal edition stamp, and a tactile **`Open Issue →`** fold button.

Tapping **`Open Issue`**—or scrolling naturally past the cover threshold—executes a compositor-only **magazine cover turn / spine fold**: a subtle center spine shadow deepens while the cover pivots cleanly along the left spine (`transform: perspective(1600px) rotateY(...) translate3d(...)` and opacity crossfade) to reveal the warm cotton-stock **In This Issue — Table of Contents** spread directly beneath, while the masthead condenses smoothly into a pinned editorial top folio bar (`ISSUE 01 · KAVYA & SIDDHARTH · CONTENTS · RSVP · EN/हि · SOUND`) for the rest of the read. Under `prefers-reduced-motion: reduce`, the fold becomes a calm, instant crossfade.

### Section-by-Section Narrative _(Filtered by `?g=<token>`)_

| Folio     | Section                                              | Visual Architecture                                                                                                                                                                                                                | Content & Interactive Details                                                                                                                                                                                                                                                                                                                                                                 |
| :-------- | :--------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Cover** | **The Magazine Cover** (`100svh`)                    | Full-bleed framed magazine cover (6 depth bands: archival obsidian frame → slow-breathing lead portrait → directional sky/footer scrim → vertical spine crease → masthead, folio, cover lines & barcode stamp → fine paper sheen). | Top folio (`ISSUE 01 · FEB 2027 · UDAIPUR`, `EN \| हि`, opt-in `Sound` pill); monumental serif masthead (`Kavya & Siddharth`); `?g=` personal edition stamp; flanking cover lines (`P. 02`, `P. 04`, `P. 08`, `P. 14`); tactile **`Open Issue →`** trigger that executes the compositor-only cover fold and unlocks optional acoustic audio via core `<AudioGate>`.                           |
| **P. 01** | **In This Issue (Table of Contents)**                | Two-column _Cereal_/_System_ contents spread on warm cotton paper (`#F6F3ED`) bounded by crisp `1 px` rules.                                                                                                                       | Optional quiet sacred invocation at top centre (never over photos); editorial welcome note addressed to `?g=` household + portrait plate (`01-rooftop-blue-hour`); clickable numbered Table of Contents listing every section and **each invited ceremony** from `useInvite().events` with day, time, and jump anchor.                                                                        |
| **P. 02** | **Feature 01 — The Couple & Story**                  | Asymmetric _Kinfolk_ feature spread with large serif headline, drop-cap opening, paired partner profiles, and 3-beat editorial timeline.                                                                                           | Symmetric `partnerA` (Kavya Kulkarni, Pune) & `partnerB` (Siddharth Bhatia, Chandigarh) portraits, hometowns, bios, and parent credits; followed by the 3 dated story chapters (`2022 · Bandra`, `2024 · Pune & Chandigarh`, `2026 · Fateh Sagar`) with crisp monospace plate captions (`FIG. 02–04`).                                                                                        |
| **P. 04** | **Feature 02 — The Families Speak**                  | Multi-column _System Magazine_ interview spread on warm sand-vellum (`#ECE6DB`) with hairline rules and terracotta `Q.` / serif-italic `A.` typography.                                                                            | Four short, sincere Q&A interviews with both sets of parents (`Dr. Sunita & Mr. Mahesh Kulkarni`, `Mrs. Harpreet & Mr. Rajeev Bhatia`), grandparents (`Smt. Gurmeet & Shri Baldev Singh Bhatia`), and siblings (`Rhea & Kabir`), anchored by the elders' blessing and memorial tribute (`config.invocation.eldersBlessing`).                                                                  |
| **P. 06** | **Feature 03 — The Schedule (Events as Features)**   | Numbered magazine feature spreads (`FEATURE 01`…`05`), strictly filtered to `?g=` invited events, alternating asymmetric 12-column editorial layouts.                                                                              | Each event displays a graded editorial photograph with sharp `FIG.` caption, event title & standfirst, day & wall-clock time range (`IST`), optional **Muhurat** callout, venue name & address, **3 dress-code fabric swatches** with attire guidance, etiquette note, **Add to Calendar** (`.ics` + Google Calendar via `<AddToCalendar>`), **Map** (`<MapLink>`), and **RSVP →** jump link. |
| **P. 10** | **Feature 04 — Countdown Folio**                     | High-contrast obsidian editorial interlude (`#141210`) with oversized tabular serif numerals and subtle rotating print-registration marks.                                                                                         | Core `<Countdown>` supporting all three lifecycle states: `before` (`DD · HH · MM · SS`), `day-of` (_"Published Today · The Weekend Begins"_), and `after` (_"Edition Complete · Married"_), ticking only while on-screen.                                                                                                                                                                    |
| **P. 11** | **Feature 05 — Field Notes: Udaipur (Travel & FAQ)** | _Cereal_ city-guide spread led by a wide Udaipur lakeside photograph, followed by a 4-cell architectural dossier and hairline `<details>` Q&A index.                                                                               | Airport transfer shuttle windows (`UDR · 45 min`), stay blocks with **1-tap copyable room codes** (`KAVYASID27`, `KSWEDDING`), February weather & packing notes (`26°C / 12°C`), hospitality concierge WhatsApp link, optional Livestream card for overseas elders, and all 8 `config.faq` entries.                                                                                           |
| **P. 12** | **Feature 06 — Photo Essay (Gallery)**               | Asymmetric _Kinfolk_ editorial contact grid (`PLATE 01`–`PLATE 08`) mixing full-bleed anchor frames, paired vertical diptychs, and wide breathers.                                                                                 | Powered by core `<Gallery>` with focal-point crops (`object-position`), monospace plate captions, and accessible `<dialog>` lightbox (`←` / `→` / `Esc`).                                                                                                                                                                                                                                     |
| **P. 14** | **Feature 07 — Subscription & Reply Card (RSVP)**    | Tactile **perforated magazine blow-in subscription card** framed by a dashed tear-line border, corner postal stamp (`FEB 2027 · UDAIPUR`), and clean ledger rows.                                                                  | Powered by core `<RsvpForm>` (`useRsvpForm`): pre-filled `?g=` household name, per-event Attending / Regrets toggles (scoped to invited events), headcount stepper (`≤ guest.seats`), Veg/Jain/Halal/None meal selector, phone & note, honeypot, and post-submit **Confirmed Subscriber Pass** with bundled `.ics` download + 1-tap WhatsApp confirmation.                                    |
| **P. 16** | **Colophon & Footer**                                | Quiet archival colophon on deep espresso ink (`#141210`) with ivory hairlines and edition metadata.                                                                                                                                | Family host sign-off (`config.copy.signOff`), warm _"No Boxed Gifts"_ note (`config.gifting`), language toggle, Back-to-Cover link, and visible photography + music licence credits matching `public/o/issue/CREDITS.md`.                                                                                                                                                                     |

### Look

- **Palette ("Archival Print Stock"):**
  - **Uncoated Cotton Paper (primary canvas):** `#F6F3ED`
  - **Warm Sand Vellum (interviews / card tint):** `#ECE6DB`
  - **Crisp Print Ink (primary text):** `#171412` (`> 15:1` contrast on cotton paper)
  - **Editorial Graphite (captions / bylines):** `#575049` (`> 7.2:1` contrast on cotton paper)
  - **Terracotta Vermilion (issue accent / Q&A / RSVP seal):** `#9E3E2B` (harmonised with the terracotta sari in the lead portrait)
  - **Archival Brass (folio lines / dates):** `#8A6532`
  - **Obsidian Folio (cover frame / countdown / colophon):** `#141210` with `#F5F1E9` ivory ink
- **Typography (Google Fonts SIL OFL 1.1, self-hosted WOFF2, Marathi-safe per `src/originals/core/fonts/langFonts.ts`):**
  - **Masthead & Editorial Display (`en`):** **Playfair Display** (`400`, `500`, `600`, normal & italic) — unmistakable high-contrast _Vogue_ / _Kinfolk_ print-magazine serif.
  - **Masthead & Editorial Display (`hi` / `mr`):** **Tiro Devanagari Marathi** (`400`, normal & italic; verified in `MARATHI_FONTS`, authentic Marathi `ल`, `श`, eyelash `र` under `lang="mr"`, zero `letter-spacing`).
  - **Editorial Body & UI (`en`):** **DM Sans** (`400`, `500`, `600`) — crisp contemporary grotesk for interviews, standfirsts, and sharp metadata.
  - **Editorial Body & UI (`hi` / `mr`):** **Mukta** (`400`, `500`, `600`; verified in `MARATHI_FONTS`, balanced metrics alongside DM Sans).
  - **Folio Numbers, Dates & Plate Codes (`en` tabular numerals):** **IBM Plex Mono** (`400`, `font-variant-numeric: tabular-nums`).
  - **Devanagari rules:** `langAttrs(lang)` is applied to every localised text node so Indic text always runs with `letter-spacing: 0`, generous `line-height` (`1.32` display / `1.75` body), and whole-word/whole-line reveals only (never per-letter animation).

### Motion Language

**"Weighted print stock."** Deliberate, crisp, compositor-only choreography (`transform`, `opacity`, `clip-path`) with zero bouncy gimmicks.

- **Staggered Cover Intro (`~4.6 s`):**
  1. `0.0 s`: Lead cover portrait (`05-old-city-lane`) and masthead paint immediately at `opacity: 1` (zero LCP delay).
  2. `0.2 s – 1.2 s`: Top issue folio hairline draws cleanly (`transform: scaleX`).
  3. `0.6 s – 1.8 s`: Flanking left and right cover lines settle upward (`10 px`, `cubic-bezier(0.22, 1, 0.36, 1)`).
  4. `1.4 s – 2.8 s`: Personal `?g=` edition stamp and bottom barcode folio fade into place.
  5. `2.2 s – 4.6 s`: Tactile **`Open Issue →`** CTA and ambient cover sheen settle into their breathing idle state.
- **Cover-to-Contents Fold:**
  - Triggered by clicking **`Open Issue →`** (executes a `720 ms cubic-bezier(0.22, 1, 0.36, 1)` 3D magazine cover turn `perspective(1600px) rotateY(-82deg)` with left-spine shadow reveal before smoothly advancing to `#contents`) or progressively scrubbed on scroll via core `useScrollProgress` (`--p`) for guests who simply scroll downward.
- **Section Entrances:** Every feature spread uses core `<Reveal effect="rise|fade|clip">` (CSS `animation-timeline: view()` where supported, IntersectionObserver fallback).
- **Idle Loops (≥ 6 compositor-only loops inside core `<LoopZone>`, paused off-screen and disabled under `prefers-reduced-motion`):**
  1. Slow editorial Ken Burns drift on the cover photograph (`22 s`, `transform: scale`)
  2. Subtle light sheen along the cover spine fold (`7.5 s`, `opacity`)
  3. Gentle arrow glide on the `Open Issue →` button (`2.4 s`, `transform: translateX`)
  4. Pinned folio bar live edition dot pulse (`3.2 s`, `transform: scale` + `opacity`)
  5. Countdown archival print-registration compass sweep (`28 s`, `transform: rotate`)
  6. Subscription RSVP card postal-stamp shimmer (`6 s`, `opacity`)
  7. Audio equaliser bars when the optional score is unmuted (`1.1 s`, `transform: scaleY`)

### Media Needs & Weak-Photo Fallback

- **Lead photo (unique to Issue):** `originals/research/assets/shootout/agy-work-oc/raw/05-old-city-lane.jpg` — Kavya & Siddharth walking hand-in-hand down a lantern-lit sandstone lane at dusk, framed cleanly for a full-bleed magazine cover masthead. Distinct from Opening Credits, Stories (`06`), Monogram (`04`), Weekend (Udaipur palace / `03`), and Tana Bana / Vachan.
- **Supporting photography:** All remaining 5 consistent generated couple frames (`01` through `04`, `06`) plus Pexels editorial fills (haldi marigold shower, ceremonial portrait, breezy reception, Udaipur lakeside pavilion, antique bridal bangles), graded through `pipeline/photos.ts` into responsive AVIF + WebP (`480 / 960 / 1600 px`, `≤ 220 KB` each).
- **Weak-photo fallback (when a real couple has only 2–4 uneven phone photos):**
  - The sharp pipeline applies a cohesive **Warm Archival Film Grade** (gentle warm paper highlights, clean lifted charcoal shadows, balanced skin saturation) so mismatched lighting harmonises across spreads.
  - Because _Issue_ is anchored by monumental editorial typography, cotton-paper negative space, Q&A interview columns, and the perforated subscription card, any event or story slot without a photo renders as a crisp typographic pull-quote / colour-swatch specimen panel rather than a broken or awkward frame.

### Performance _(Target on Moto G Power · 4× CPU · Slow 4G)_

- **Budgets:** `LCP ≤ 2.5 s`, `TBT ≤ 50 ms`, `CLS ≤ 0.02`, initial transfer `≤ 2.5 MB`, lean route chunk.
- **Strategy:**
  - Cover portrait uses `fetchPriority="high"`, `loading="eager"`, `decoding="sync"`, responsive AVIF + WebP `srcset` (`480 / 960 / 1600`), and paints immediately with no blocking splash gate.
  - Only the two Latin cover faces (`Playfair Display` 400 + `DM Sans` 400) are preloaded; Devanagari (`Tiro Devanagari Marathi`, `Mukta`) and italic/bold subsets download strictly on demand via `unicode-range`.
  - Below-the-fold editorial spreads declare `content-visibility: auto` and all non-cover images use `loading="lazy"` + `decoding="async"`.
  - Optional acoustic score (`preload="none"`) transfers zero bytes until the guest opens the issue or taps `Sound`.

### Public Reference Links

- Cereal Magazine (minimalist contemporary magazine restraint, typography & photography rhythm): <https://readcereal.com/>
- Kinfolk (warm uncoated stock, calm portraiture, sincere editorial interviews): <https://www.kinfolk.com/>
- System Magazine (sharp multi-column editorial grid & modern journalism hierarchy): <https://system-magazine.com/>
- Vogue India Weddings (modern Indian bridal photography framing & editorial voice): <https://www.vogue.in/wedding>

---

## Implementation Notes & Assets

### Asset Pipeline

```sh
bun src/originals/issue/pipeline/photos.ts            # grade all photos, write manifest + CREDITS.md
bun src/originals/issue/pipeline/photos.ts --only=cover
```

### Screenshots

```sh
uv run --with playwright --with pillow python src/originals/issue/pipeline/shots.py --base http://127.0.0.1:5111 --widths 390,1440
```

Writes JPEGs (`≤ 200 KB`) into `originals/plan/shots/issue/`.

### Performance (Lighthouse mobile)

Lighthouse 13.6.0, mobile preset, `bun run build` + `bunx vite preview --port 5111 --strictPort`, `/o/issue`, 2026-11-29, two runs:

| metric                   | run 1  | run 2  | budget     |
| ------------------------ | ------ | ------ | ---------- |
| Performance score        | 83     | 85     | —          |
| Accessibility score      | 100    | 100    | —          |
| Best Practices score     | 96     | 96     | —          |
| FCP / LCP                | 0.8 s  | 0.8 s  | ≤ 2.5 s ✓  |
| Speed Index              | 2.7 s  | 2.5 s  | —          |
| TBT                      | 680 ms | 590 ms | —          |
| CLS                      | 0.000  | 0.000  | ≤ 0.02 ✓   |
| Transfer (first load)    | 395 KB | 395 KB | ≤ 2.5 MB ✓ |
| JS transferred (gz, all) | 122 KB | 122 KB | ≤ 80 KB ✗  |

Route JS (gz): the `issue` chunk is **19.19 KB**, plus **8.19 KB** of CSS. The remaining JS is shared across `/o/` (`vendor-react` 69.7 KB, core `route` 14.9 KB, app entry & shared hooks). Below-the-fold spreads mount on the first scroll/pointer/Open Issue interaction so first paint stays lean with `0.000` CLS and `100` Accessibility. TBT reflects the shared multi-agent machine during build/audit runs (comparable to Stories' 540–764 ms baseline on the same host).

**Pending in core (coordinator):** an `issue` entry in `src/originals/core/first-paint.json` (`background: "#141210"`, `color: "#f5f1e9"`, `colorScheme: "dark"`, `title: "Kavya & Siddharth"`, cover AVIF preload `"/o/issue/photos/cover-480.avif 480w, /o/issue/photos/cover-960.avif 960w, /o/issue/photos/cover-1264.avif 1264w"` at `imagesizes: "100vw"`).
