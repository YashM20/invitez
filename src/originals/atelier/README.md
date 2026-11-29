# Modern · Atelier (`/o/atelier`)

_The Contemporary Photography Exhibition — sunlit white-cube wedding invitation._

Route: `/o/atelier` (`?g=<token>` for household private-viewing links, `?lang=en|hi`).
Mounted inside core's `<InviteProvider config={config}>` with `<InviteMeta />`.

---

## Specification _(Expanded from Concept C · Atelier)_

- **One-line promise:** _A sunlit modern art gallery dedicated to two lives—where each portrait and ceremony hangs with museum stillness, wall-plaque clarity, and private-viewing personalisation._

### The Emotional Truth

Most digital wedding invitations fight for attention with ornate borders, animated confetti, or noisy gimmicks—distracting from the only two things that truly matter: the people getting married and the families gathering to bless them. A contemporary photography exhibition works in the exact opposite way. Walk into a sunlit gallery by **The Row**, **Gagosian**, or **Fondazione Prada**, and the room goes quiet: soft clerestory daylight falls onto warm alabaster plaster, acid-free cotton mats give each photograph room to breathe, and a small museum plaque beside the frame tells you exactly what you are looking at—nothing more, nothing less. **Atelier** brings that quiet reverence to a modern Indian wedding. By framing the couple's portraits, their parents' blessings, and every ceremony as curated rooms in a three-day exhibition—opening with a personalised **Private Viewing** card addressed to each guest family—it treats marriage as something worth hanging on a gallery wall, timeless twenty years from now.

### Why a Couple Pays ₹4,000–5,000 & Why Parents Forward It

- **Why couples pay ₹4,000–5,000:**
  - **Museum-grade restraint that elevates real photography:** Couples spend ₹2–5 lakh on candid documentary wedding and pre-wedding photography, then bury those images inside cluttered templates. **Atelier** strips away every decorative distraction—generous alabaster walls, cotton-rag matting, architectural track-light gradients, and crisp plaque typography make their photographs look like an Awwwards-winning gallery monograph (_Adovasio_, _Khaite_, _The Row_).
  - **Private Viewing intimacy:** Every `?g=<token>` link mints a personalised museum preview card (_"Private Viewing · For the Sharma Family · 4 Passes · 5 Rooms"_) and scopes the exhibition rooms and Guest Book RSVP strictly to the events that household is invited to.
  - **Zero-friction operations in a gallery wrapper:** Beneath the museum calm sit full `.ics` + Google Calendar exports, Apple/Google Maps pins, 3-swatch dress-code strips, copy-to-clipboard hotel room-block codes, airport shuttle windows, bilingual support, and per-event RSVP with dietary flags.
- **Why parents forward it:**
  - **Unmatched elder legibility:** Pure sunlit alabaster walls (`#F8F7F4`) with deep archival graphite ink (`#161513`, `≥ 15:1` contrast), generous body type (`16–18 px`), normal vertical scrolling, zero hidden swipe mechanics, and zero dark-overlay splash gates blocking the page.
  - **Parents honoured as Patrons of the Exhibition:** Right after the Curatorial Statement, both sets of parents and elders receive a serene, museum-wall **Patrons** tribute—equal billing for both families in crisp English and Devanagari (`EN | हि`) that mothers and grandparents immediately screenshot and forward with pride.

### The Signature Moment _(What People Screen-Record)_

**The Private Viewing Walk.** The page opens onto a sunlit white-cube gallery wall bathed in soft overhead clerestory daylight (`#F8F7F4` plaster, faint picture-rail moulding, subtle directional skylight wash). Resting centred on the wall is a crisp **Private Viewing Invitation Card** printed specifically for the `?g=<token>` family—bearing the exhibition number, couple names in luminous gallery serif, wedding dates, city, and their household's pass allocation (_"Admit: Dear Sharma Family · 4 Passes · 5 Exhibition Rooms"_).

As the guest scrolls forward to "walk into the gallery", the **Private Viewing Walk** unfolds: three flagship photographic plates—led by **Plate I** (`05-old-city-lane`, Kavya and Siddharth walking hand-in-hand down a lantern-lit sandstone lane)—glide smoothly onto the sunlit walls with GPU-composited scroll-driven motion (`transform: translate3d`, `scale`, `opacity`), each framed in generous cotton-rag matting beneath a soft museum track-light cone and accompanied by a typographic **wall plaque** (`PLATE 01 · KAVYA & SIDDHARTH · OLD CITY, DUSK · ARCHIVAL PRINT`). Walking past the entrance plaques draws the viewer straight into the exhibition rooms, letting the couple's actual faces command 100% of the space.

### Section-by-Section Narrative _(Filtered by `?g=<token>`)_

| #     | Section                                              | Visual Architecture                                                                                                                                                                                           | Content & Interactive Details                                                                                                                                                                                                                                                                                                  |
| ----- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **1** | **Entrance & Private Viewing Walk** (`~2.4 vh`)      | Sunlit white-cube gallery wall with 6 depth bands (alabaster plaster → clerestory skylight wash → architectural picture rail → floating frame shadow + cotton-rag mat → archival plate → museum wall plaque). | Quiet sticky gallery header (`K & S · ATELIER 27`, `EN \| हि`, opt-in `Sound` pill, `Guest Book` jump). Optional sacred invocation above the card (never over photography). Personalised `?g=` **Private Viewing Card** + scroll-driven 3-plate gallery walk (`Plate I`, `Plate II`, `Plate III`) with museum plaques.         |
| **2** | **Exhibition Statement — Our Story** (`~1.0 vh`)     | Gallery wall didactic essay on warm limestone alcove (`#F1EFEA`), paired with 3 numbered archival story beats arranged in an asymmetrical curatorial rhythm.                                                  | Couple's invitation prose (`copy.hostLine`, `copy.requestLine`) plus the 3 dated story chapters from `config.story.beats` (`2022 · Bandra`, `2024 · Pune & Chandigarh`, `2026 · Fateh Sagar`), each paired with a matted archival print and catalogue number.                                                                  |
| **3** | **The Patrons — Families & Elders** (`~0.9 vh`)      | Architectural museum patron-wall layout separated by fine `1 px` rules, paired with symmetric archival portrait studies of `partnerA` and `partnerB`.                                                         | Equal, dignified billing for both families (`Dr. Sunita & Mr. Mahesh Kulkarni`, `Mrs. Harpreet & Mr. Rajeev Bhatia`), elders' blessings (`invocation.eldersBlessing`, honouring late grandparents cleanly), and partner bios/hometowns.                                                                                        |
| **4** | **Exhibition Rooms — Events** (`~2.4 vh`)            | Numbered gallery wings (`ROOM 01`–`ROOM 05`), strictly scoped to `?g=<token>` via core `<EventList>`. Alternating museum-framed event photograph + architectural wall plaque layout.                          | Event title, formatted day & time range (+ optional _Muhurat_), venue name & address, 3-swatch dress-code colour bar with attire guidance, etiquette note, **Add to Calendar** (`.ics` + Google via `<AddToCalendar>`), **Directions / Map** (`<MapLink>`), and **Reserve in Guest Book** jump.                                |
| **5** | **Opening Night — Countdown** (`~0.55 vh`)           | Quiet architectural countdown wall with oversized tabular gallery numerals framed by hairline rules and a slow-sweeping brass exhibition ring.                                                                | Core `<Countdown>` supporting `before` (`DD · HH · MM · SS`), `day-of` (_"Opening Night · Today in Udaipur"_), and `after` (_"In Permanent Collection · Married N Days"_); ticks only while on-screen.                                                                                                                         |
| **6** | **Visitor Information — Venue & Travel** (`~1.1 vh`) | Museum visitor-guide index crowned by a wide matted Udaipur lakeside architecture plate, followed by a 4-panel architectural specification grid + expandable FAQ ledger.                                      | **Getting Here** (UDR airport + shuttle windows), **Recommended Stays** (with 1-tap copy room-block codes `KAVYASID27`, `KSWEDDING`), **Climate & Packing** (`26°C / 12°C`), **Visitor Concierge** (WhatsApp link), optional **Live Broadcast** card for overseas elders, and 8 `<details>` visitor Q&As.                      |
| **7** | **Permanent Collection — Full Gallery** (`~1.1 vh`)  | Asymmetric contemporary salon hang (`8` curated works with catalogue codes `FIG. 01`–`FIG. 08` and small plaques beneath each cotton mat) backed by core `<Gallery>`.                                         | Blends all 6 generated couple plates with sunlit Udaipur venue and ceremony stills. Clicking any framed print opens a serene dark viewing-room `<dialog>` lightbox (`#141311`) with `←` / `→` / `Esc` navigation and full archival caption.                                                                                    |
| **8** | **The Guest Book — Per-Event RSVP** (`~1.0 vh`)      | Tactile archival linen-bound guest book resting on a crisp white gallery plinth, backed by core `<RsvpForm>`.                                                                                                 | Pre-filled with `?g=` family name; per-room Attending / Unable toggles (only invited events shown), seat stepper capped at `guest.seats`, Veg/Jain/Halal dietary selector, guest-book blessing note, 1-tap WhatsApp RSVP fallback, and post-submit **Stamped Private Viewing Confirmation Pass** with bundled `.ics` download. |
| **9** | **Colophon & Footer** (`~0.45 vh`)                   | Quiet gallery colophon band in soft limestone plaster with exhibition seal, family sign-off, warm _"No boxed gifts"_ patron note, and transparent visible credits.                                            | Bilingual switcher, photography & ambient score credits (matching `public/o/atelier/CREDITS.md`), and discreet exhibition footer.                                                                                                                                                                                              |

### Look

- **Palette — Sunlit White-Cube Gallery (all body text `≥ 7:1` contrast, headings `≥ 15:1`):**
  - **Gallery Wall (Primary Ground):** `#F8F7F4` (warm museum alabaster)
  - **Alcove Wall (Secondary Band):** `#F1EFEA` (soft limestone plaster)
  - **Cotton-Rag Mat / Plinth Surface:** `#FFFFFF` (pure archival mat board)
  - **Primary Wall Ink:** `#161513` (deep archival graphite)
  - **Plaque Secondary Ink:** `#59554E` (museum stone)
  - **Hairline / Picture Rail:** `rgba(22, 21, 19, 0.12)`
  - **Burnished Plaque Brass (Accent):** `#8C6B43` (warm gallery bronze-ochre)
  - **Deep Viewing Room (Lightbox):** `#141311` ground, `#F5F3EE` ink
- **Gallery Lighting (Pure CSS — zero 3D libraries):**
  - Clerestory daylight wash via layered `radial-gradient` light cones cast softly from the top of each gallery wall onto the framed plates.
  - Physical gallery depth rendered with multi-layered soft museum drop shadows (`0 24px 48px -18px rgba(22, 21, 19, 0.16), 0 4px 12px rgba(22, 21, 19, 0.06)`) and crisp `1 px` inner mat bevels (`inset 0 0 0 1px rgba(22, 21, 19, 0.07)`).
- **Typography (Google Fonts SIL OFL 1.1, self-hosted WOFF2, Marathi-safe per `src/originals/core/fonts/langFonts.ts`):**
  - **Display (`en`):** **Cormorant Garamond** (`300`, `400`, `500` normal & italic) — luminous gallery-wall serif with architectural delicacy.
  - **Display (`hi` / `mr`):** **Tiro Devanagari Marathi** (`400` normal & italic; verified in `MARATHI_FONTS`, authentic Marathi `ल`, `श`, eyelash `र` under `lang="mr"`, zero `letter-spacing`).
  - **Architectural Grotesk / Plaques & Body (`en`):** **Work Sans** (`400`, `500`, `600`) — crisp Swiss museum-plaque legibility across mobile and desktop.
  - **Body & Plaques (`hi` / `mr`):** **Noto Sans Devanagari** (`400`, `500`, `600`; verified in `MARATHI_FONTS`, clean high-contrast Indic clarity).
  - **Catalogue Plates / Room Codes / Timestamps (`en` tabular numerals only):** **IBM Plex Mono** (`400`, `font-variant-numeric: tabular-nums`).

### Motion Language

**"Museum stillness, gentle arrival."** Unhurried, weighted, strictly compositor-only motion (`transform`, `opacity`, `clip-path`). No bounce, no gimmicks, zero scroll-jacking.

- **Staggered Entrance (`~4.6 s` total, zero LCP blocking):**
  1. `0.0 s`: Gallery alabaster wall, Private Viewing card headline, and Plate I render immediately at full contrast (zero splash delay on LCP).
  2. `0.2 s – 1.2 s`: Clerestory skylight wash breathes softly in (`opacity`) while the top gallery picture-rail hairline draws smoothly across (`transform: scaleX`).
  3. `0.5 s – 1.7 s`: Private Viewing invitation badge, `?g=` household pass line, and exhibition dates rise gently (`12 px`, `cubic-bezier(0.22, 1, 0.36, 1)`).
  4. `1.1 s – 2.5 s`: Monumental couple wall lettering settles (whole-line reveal only for Devanagari; zero per-letter splitting).
  5. `1.8 s – 3.4 s`: Plate I's cotton mat and museum wall plaque glide into exhibition stillness.
  6. `2.8 s – 4.6 s`: Scroll-walk cue and gallery ambient light loops settle into quiet rhythm.
- **Scroll-Driven Private Viewing Walk:**
  - Each exhibition plate in the opening corridor uses core's `useScrollProgress(ref, { cssVar: "--walk" })` (paired with native CSS `animation-timeline: view()` where supported) to glide onto the wall (`translate3d` + subtle `scale(0.955 → 1)` + `opacity`) and illuminate its brass plaque hairline as the visitor walks past.
- **Hero & Wall Depth Bands (6 layers, back to front):**
  1. Alabaster plaster gallery wall base
  2. Soft overhead clerestory daylight gradient & spotlight cones
  3. Architectural picture-rail & dado hairlines
  4. Multi-stop floating museum frame shadow
  5. Crisp cotton-rag mat board & inner bevel
  6. Graded archival photograph + museum wall plaque typography
- **Idle Loops (7 compositor-only loops inside core `<LoopZone>`s, paused off-screen and under `prefers-reduced-motion`):**
  1. Overhead clerestory daylight breath across the entrance wall (`18 s`, `opacity` + `transform`)
  2. Museum track-spotlight gentle warmth pulse above Plate I (`11 s`, `opacity`)
  3. Micro Ken Burns archival print breath inside Plate I's fixed mat (`22 s`, `transform: scale`)
  4. Private Viewing pass brass hairline sheen (`8 s`, `transform: translateX`)
  5. Gallery walk-cue vertical hairline glide (`2.6 s`, `transform: scaleY`)
  6. Opening Night countdown orbital exhibition ring sweep (`24 s`, `transform: rotate`)
  7. Ambient score sound equaliser bar oscillation when audio is unmuted (`1.1 s`, `transform: scaleY`)
- **Section Entrances:** Every section uses core `<Reveal effect="rise|fade|clip">`.
- **`prefers-reduced-motion: reduce`:** All idle loops halt, scroll-driven gallery glides settle immediately in their final hung position, and entrances resolve cleanly without movement.

### Media Needs & Weak-Photo Fallback

- **Primary couple photography (our own generated demo couple):** All 6 consistent film-look photographs from `originals/research/assets/shootout/agy-work-oc/raw/` processed through `pipeline/photos.ts` into museum-graded AVIF + WebP (`480 / 960 / 1440 px`, `≤ 220 KB` each).
  - **Distinct Lead Photograph:** `05-old-city-lane` (_Plate I · "Old City, Dusk"_) — architectural sandstone corridor framing Kavya & Siddharth hand-in-hand, unused as a lead photo by any other template.
- **Curated exhibition & venue fills:** Free stock (Pexels) sunlit Haldi petals, ceremonial wedding portrait, reception embrace, Lake Pichola sandstone architecture, and bridal detail study—all credited in `public/o/atelier/CREDITS.md` and visibly in the Colophon.
- **Ambient score:** Opt-in quiet acoustic score (`public/o/atelier/audio/score.m4a`, CC BY 4.0, `preload="none"`), triggered strictly on tap via core `<AudioGate>`.
- **Weak-photo fallback (if a real couple has only 2–4 uneven smartphone photos):**
  - The sharp pipeline applies a **Museum Archival Grade** (gentle shadow lift to `#171614`, neutral-warm paper white point `#FAF7F2`, disciplined saturation `0.94–1.02`, subtle tone cohesion) so mismatched phone lighting hangs together like a single photographer's monograph.
  - Because every photograph sits inside a generous `#FFFFFF` cotton-rag mat on a sunlit alabaster wall, even lower-resolution or imperfect smartphone frames gain immediate museum authority. Rooms without a dedicated photo render a pure typographic gallery plaque plinth—never an empty box or generic clipart.

### Performance _(Target on Moto G Power · 4× CPU · Slow 4G)_

- **Budgets:** `LCP ≤ 2.5 s`, `CLS ≤ 0.02`, initial transfer `≤ 2.5 MB`, lean route chunk.
- **Strategy:**
  - No blocking splash gate: the sunlit alabaster wall, Private Viewing card, and Plate I (`loading="eager"`, `fetchPriority="high"`, AVIF `480/960/1440`) paint immediately.
  - Only the 2 above-the-fold Latin font faces (`Cormorant Garamond` 400 + `Work Sans` 400) are preloaded; Devanagari (`Tiro Devanagari Marathi`, `Noto Sans Devanagari`) and italic/semibold faces load strictly on demand via `unicode-range`.
  - Below-the-fold exhibition rooms use `content-visibility: auto` and `loading="lazy"` on every non-lead photograph.
  - Audio uses `preload="none"` and transfers `0 B` unless tapped.

### Public Reference Links

- Adovasio — contemporary wedding photography gallery pacing & minimalist framing: <https://www.awwwards.com/sites/adovasio>
- The Row — ultra-minimalist gallery whitespace, serene scale, and photographic authority: <https://www.therow.com/>
- Khaite — sculptural contemporary lookbook composition & quiet emotional gravity: <https://khaite.com/>
- David Zwirner / Gagosian — museum exhibition room architecture, wall plaques, and viewing-room discipline: <https://www.davidzwirner.com/>

### Build Risk

- **Build risk: Low–Medium.** Standard vertical scrolling, crisp semantic plaques, and normal typography make Atelier inherently rock-solid across mobile WebViews and elders' phones. The primary craft bar is making a **minimalist white-cube aesthetic feel warm, celebratory, and unmistakably gallery-lit** rather than sterile or plain—achieved through calibrated daylight gradients, museum cotton-mat framing, hairline architectural mouldings, refined serif + grotesk hierarchy, and fluid scroll-driven plate arrivals.

---

## Implementation Notes & Assets

### Pipeline

```sh
bun src/originals/atelier/pipeline/photos.ts            # build all photos + manifest + CREDITS.md
bun src/originals/atelier/pipeline/photos.ts --only=plate-1
```

### Screenshots

```sh
uv run --with playwright --with pillow python src/originals/atelier/pipeline/shots.py \
  --base http://127.0.0.1:5112 --widths 390,768,1440 --lightbox
uv run --with playwright --with pillow python src/originals/atelier/pipeline/shots.py \
  --base http://127.0.0.1:5112 --widths 390 --query "g=sharma-family&lang=hi" --prefix "hi-"
```

Captures 51 JPEGs (`≤ 200 KB`) across 390, 768, 1440, dark viewing-room lightbox, and Hindi (`hi-390-*`) in `originals/plan/shots/atelier/`.

### Performance (Lighthouse mobile)

Lighthouse 13.6.0, mobile preset (Moto G Power, 4× CPU, Slow 4G), `bun run build` + `bunx vite preview --port 5112 --strictPort`, `/o/atelier`, 2026-11-29, two runs:

| metric                   | run 1    | run 2    | budget     |
| ------------------------ | -------- | -------- | ---------- |
| Performance score        | 59       | 66       | —          |
| Accessibility            | 100      | 100      | —          |
| Best Practices           | 96       | 96       | —          |
| FCP                      | 0.8 s    | 0.8 s    | —          |
| LCP                      | 3.8 s    | 3.7 s    | ≤ 2.5 s ✗  |
| TBT                      | 2,450 ms | 1,050 ms | —          |
| CLS                      | 0.020    | 0.020    | ≤ 0.02 ✓   |
| Speed Index              | 3.4 s    | 3.0 s    | —          |
| Transfer (first load)    | 501 KB   | 501 KB   | ≤ 2.5 MB ✓ |
| JS transferred (gz, all) | 117 KB   | 117 KB   | ≤ 80 KB ✗  |

- **Route chunk (gz):** `atelier` JS is **14.01 KB** and its CSS is **8.01 KB**. The rest is shared across `/o/`: `vendor-react` 69.7 KB, core `route` 14.9 KB, and app entry.
- **What Atelier does:** deduplicated variable fonts (`Work Sans` and `Noto Sans Devanagari` served as single `400 600` WOFF2 files), metric-matched `Cormorant Fallback`, below-the-fold rooms deferred until first scroll/interaction or 1.8 s idle, `content-visibility: auto`, lazy below-fold images, and `preload="none"` audio.
- **About TBT & LCP:** runs were measured on a shared machine alongside sibling Wave 2 builds; re-measure TBT on an idle machine. LCP waits for the route JS chain before discovering `plate-1`.
- **Pending in core (coordinator):** an `atelier` entry in `src/originals/core/first-paint.json` (`background: "#f8f7f4"`, `color: "#161513"`, `colorScheme: "light"`, preloading `/o/atelier/photos/plate-1-{480,960,1264}.avif` and `cormorant-garamond-normal-latin-400.woff2`) to eliminate first-paint LCP delay and the dark fallback ground.
