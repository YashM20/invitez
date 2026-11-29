# Weekend — The Boutique Hospitality & Destination Gathering Guide

Route: `/o/weekend` (`?g=<token>` for family links, `?lang=en|hi`, `?horizon=morning|golden|evening`).
Mounted inside core's `<InviteProvider config={config}>` with `<InviteMeta />`.

---

## Specification _(Expanded from Concept A · Weekend)_

- **One-line promise:** _Your wedding presented with the sunlit calm of an Aman retreat—turning a multi-day celebration into an effortless, warm hospitality experience for every guest._

### The Emotional Truth

In Indian hospitality, _Atithi Devo Bhava_ means removing every ounce of friction so a guest feels genuinely cherished from the moment they land. Yet multi-day and destination weddings are notoriously stressful for guests—especially parents, elders, and overseas relatives—who juggle five separate WhatsApp PDFs to figure out what time the airport shuttle leaves, what colour to wear to the Haldi, which ceremonies they are invited to, and whether February evenings by the lake require a shawl. **Weekend** transforms the wedding invitation into a quiet, sunlit private-estate dossier. Generous negative space, unhurried editorial typography, breathing photography, and a living sky horizon that moves gracefully from morning linen to golden sandstone to evening espresso honour both the grandeur of the celebration and the comfort of every generation reading it.

### Why a Couple Pays ₹4,000–5,000 & Why Parents Forward It

- **Why couples pay ₹4,000–5,000:**
  - **Aman / Riley & Grey luxury without agency fees:** Sunlit architectural calm, warm sandstone-and-linen editorial restraint, and day-to-night light choreography feel like a bespoke ₹75,000 destination wedding microsite rather than a cluttered digital card.
  - **Effortless multi-day clarity for NRI & destination guests:** A single scannable weekend itinerary (day by day, hour by hour), paired with room-block codes, shuttle windows, weather-and-packing guidance, dress-code colour swatches, `.ics` calendars, and Google/Apple Maps pins eliminates hundreds of repetitive WhatsApp questions.
  - **Truly personal per household:** Every `?g=<token>` link greets that family by name, filters the weekend schedule and RSVP strictly to their invited events, and pre-fills their household details.
- **Why parents forward it:**
  - **10/10 elder readability:** Opens directly into crisp sunlit linen (`#F7F3EC`) with deep espresso ink (`#1F1B17`, `≥ 13:1` contrast), generous body size (`16–18 px`), normal vertical scrolling, zero hidden swipe gestures, and zero blocking popups.
  - **Dignified family billing:** Both families and elders' blessings anchor the opening Welcome chapter right beneath the hero—framed with quiet poise in both English and Devanagari (`EN | हि`) so mothers and grandparents forward it with immediate pride.

### The Signature Moment _(What People Screen-Record)_

**The Live Horizon & Day-to-Night Switcher.** The hero opens on a calm, sunlit lakeside estate frame over Morning Linen (`#F7F3EC`), crowned by a quiet live status ribbon (`Udaipur · 24°C · N Days Away`), the couple's monumental serif names, and a tactile **3-day Live Horizon Switcher** (`Day 01 · Arrival` / Morning · `Day 02 · Celebration` / Golden Hour · `Day 03 · Farewell` / Evening — plus direct light-phase controls: **Morning · Golden · Evening**).

Tapping any horizon state—or scrolling naturally past the daytime, sunset, and evening ceremonies when **Follow light** is active—smoothly transforms the entire atmosphere in a single GPU-friendly motion:

- **Morning Linen (`morning`):** `#F7F3EC` sunlit limestone paper, `#1F1B17` warm espresso ink, `#9A6B3F` brushed sandstone-ochre accent, high pale-gold solar arc along the horizon.
- **Golden Hour Sandstone (`golden`):** `#EFE4D4` sun-warmed Udaipur sandstone, `#231B15` deep walnut ink, `#A85432` warm terracotta accent, low amber sun settling over the Aravalli horizon.
- **Evening Espresso (`evening`):** `#1C1917` warm candlelit espresso, `#F5EFE6` soft ivory ink, `#D4AF72` warm tungsten brass accent, twilight-amber lantern glow across the horizon.

Compositor-friendly crossfades (`opacity` on pre-layered atmospheric sky/light bands + CSS custom-property transitions) shift the whole palette, horizon sun arc, and hero atmosphere smoothly at 60 fps without layout thrash.

### Section-by-Section Narrative _(Filtered by `?g=<token>`)_

| #      | Section                                 | Visual Architecture                                                                                                                                                                                                                                            | Content & Interactive Details                                                                                                                                                                                                                                                                                       |
| ------ | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1**  | **Hero & Live Horizon** (`~1 vh`)       | Sunlit Aman-style architectural header + generous framed editorial photography (6 depth bands: ambient paper/sky wash → sun/horizon arc → breathing resort/couple photography → soft horizon scrim → editorial title & guest greeting → subtle linen texture). | Quiet top **Live Status Ribbon** (`Udaipur · 24°C · N Days Away`, `EN \| हि` toggle, opt-in `Sound` pill backed by core `<AudioGate>`); couple names; `?g=` family greeting; dates & venue city; interactive **Live Horizon Switcher** (Day / Time-of-day selector + scroll-follow toggle).                         |
| **2**  | **Welcome & Families** (`0.8 vh`)       | Asymmetric 2-column hospitality welcome letter paired with candid couple portraiture (`04-laughing-closeup`) framed with generous cream matting.                                                                                                               | Optional quiet sacred invocation above the fold rule (`none` supported; never overlaid on photography); warm host & request letter; dedicated elders' blessings & equal billing for both families (`partnerA` & `partnerB` bios/parents).                                                                           |
| **3**  | **Weekend at a Glance** (`0.9 vh`)      | Clean Aman-style hospitality schedule ledger grouped **day by day, hour by hour** (`Day 01 · Fri 19 Feb`, `Day 02 · Sat 20 Feb`, `Day 03 · Sun 21 Feb`), showing **only events visible to the `?g=` guest**.                                                   | Tabular mono timestamps (`13:00`, `19:30`), light-phase indicator dot (Morning / Golden / Evening), venue sub-location, dress-code colour dots, and one-tap jump to each full Event card (which also previews that event's horizon light).                                                                          |
| **4**  | **The Gatherings** (`~2.2 vh`)          | Editorial alternating diptych cards—one unhurried card per invited event—each carrying its own `horizon` mood (`morning` / `golden` / `evening`) that gently guides the page's ambient horizon on scroll.                                                      | Event title, formatted day & time range (+ optional exact _Muhurat_ line), venue name & address, 3 tactile dress-code colour swatches with attire guidance, etiquette/shuttle note, **Add to Calendar** (`.ics` + Google Calendar), **Map** (Google/Apple Maps deep link), and direct **RSVP for this event** jump. |
| **5**  | **Countdown** (`0.55 vh`)               | Serene full-width architectural band framed by hairline rules with a slow-breathing radial solar-arc ring and crisp tabular numerals.                                                                                                                          | Core `<Countdown>` supporting `before` (`DD · HH · MM · SS`), `day-of` (_"Today, we gather in Udaipur"_), and `after` (_"Married · Thank you for celebrating with us"_), ticking only while on-screen.                                                                                                              |
| **6**  | **Stay & Travel Concierge** (`1.1 vh`)  | Structured boutique hospitality dossier with a sunlit Udaipur lakeside banner and 4 crisp concierge panels: **Stays & Room Blocks**, **Airport Transfers**, **Weather & Packing**, and **Hospitality Desk**.                                                   | Copy-to-clipboard hotel room-block codes (`KAVYASID27`, `KSWEDDING`), airport shuttle departure windows (`UDR · 45 min`), day/night temperatures (`26°C / 12°C`) with a curated packing checklist, 1-tap WhatsApp concierge link, and optional **Livestream** card for overseas elders.                             |
| **7**  | **Our Story** (`0.9 vh`)                | Calm 3-column / staggered editorial chapter (`2022 · Bandra`, `2024 · Pune & Chandigarh`, `2026 · Fateh Sagar`) anchored by our consistent generated couple photography.                                                                                       | Strictly ≤ 3 crisp, sincere dated beats from `config.story.beats`, each paired with a warm candid still.                                                                                                                                                                                                            |
| **8**  | **The Gallery** (`1.0 vh`)              | Editorial magazine contact-mosaic (asymmetric 2:3 and 3:2 frames with generous gutters and subtle captions) backed by core `<Gallery>`.                                                                                                                        | Blends all 6 generated couple portraits with sunlit Udaipur resort & detail photography; tapping any image opens the accessible `<dialog>` lightbox with keyboard (`←` / `→` / `Esc`) navigation.                                                                                                                   |
| **9**  | **Questions & Notes / FAQ** (`0.75 vh`) | Clean, high-legibility `<details>` accordion on hairline rules—zero JS layout thrash, full keyboard & screen-reader support.                                                                                                                                   | All 8 hospitality Q&As from `config.faq` (first-time attire, children, Jain/vegan/halal dining, weather, gifting, airport transfers, livestream, RSVP updates).                                                                                                                                                     |
| **10** | **Per-Event RSVP** (`1.0 vh`)           | Tactile hospitality reservation folio powered by core `<RsvpForm>`, pre-filled for `?g=` households.                                                                                                                                                           | Per-event Attending / Unable toggles (filtered to invited events), headcount selector capped at `guest.seats`, Veg/Jain/Halal dietary choices, arrival/blessing note, WhatsApp confirmation link, and a post-submit **Personal Weekend Itinerary Card** with bundled `.ics` download.                               |
| **11** | **Footer & Colophon** (`0.5 vh`)        | Quiet closing band mirroring the current horizon surface with couple monogram, family sign-off, warm "No boxed gifts" note, and transparent asset credits.                                                                                                     | Visible photography & music attribution (matching `public/o/weekend/CREDITS.md`), language & horizon quick-links, and discreet removable studio note.                                                                                                                                                               |

### Interaction Details

- **Live Horizon & Day-to-Night Switcher:**
  - Exposes three atmospheric states (`morning`, `golden`, `evening`) mapped cleanly to both the **3-day weekend arc** (`Day 01 · Morning`, `Day 02 · Golden`, `Day 03 · Evening`) and each ceremony's actual wall-clock hour (`< 15:00` → `morning`, `15:00–18:30` → `golden`, `≥ 18:30` → `evening`).
  - **Auto-follow with respectful manual override:** As the guest scrolls through the Events section, an IntersectionObserver (using core's `observeInView`) gently nudges the horizon light to match the event in view. The moment the guest manually taps `Morning`, `Golden`, or `Evening` in the switcher (or floating Horizon dock), manual lock engages so the page never fights the user's choice; an explicit `Auto` pill re-enables scroll-follow.
  - **Compositor-friendly transition:** All atmospheric light layers (morning sunlit gradient, golden amber wash, evening lantern glow, and hero mood crossfades) are stacked elements transitioning `opacity` and `transform` only. Surface colour tokens transition smoothly over `700 ms cubic-bezier(0.22, 1, 0.36, 1)` (instant under `prefers-reduced-motion: reduce`).
- **Guest Scoping (`?g=<token>`):**
  - `Weekend at a Glance`, `The Gatherings`, and `Per-Event RSVP` all render strictly from core's `useInvite().events`—so `?g=rohan-mumbai` sees only Day 03's Reception & Farewell Brunch, while `?g=sharma-family` sees all 5 ceremonies across 3 days in Hindi by default.
- **Audio & Elder Accessibility:**
  - No blocking full-screen splash gate: guests see the sunlit hero, names, and status ribbon immediately.
  - Optional acoustic harp ambient score (`Evening Fall (Harp)`, CC BY 4.0) sits strictly behind a single tap on the `Sound` pill in the top bar (powered by core `<AudioGate>`).
  - Minimum `44×44 px` touch targets across all pills, day tabs, accordions, and RSVP controls; pinch-zoom unrestricted; `langAttrs(lang)` on all localised text so Devanagari never receives `letter-spacing`.

### Look

- **Three Live Horizon Palettes (all verified `≥ 7:1` body contrast):**
  1. **Morning Linen _(default — sunlit arrival)_:**
     - Ground `#F7F3EC`, elevated card `#FDFBF7`, hairline `rgba(31, 27, 23, 0.12)`
     - Primary ink `#1F1B17`, secondary ink `#5C5349`, accent `#9A6338` (warm sandstone ochre), botanical accent `#5A6B58` (olive sage)
  2. **Golden Hour Sandstone _(afternoon / sunset pheras)_:**
     - Ground `#EFE4D4`, elevated card `#F7EFE3`, hairline `rgba(35, 27, 21, 0.14)`
     - Primary ink `#231B15`, secondary ink `#615043`, accent `#A44E2D` (sun-baked terracotta), warm brass `#9C7537`
  3. **Evening Espresso _(sangeet & candlelit lawn)_:**
     - Ground `#1C1917`, elevated card `#26221F`, hairline `rgba(245, 239, 230, 0.14)`
     - Primary ink `#F5EFE6`, secondary ink `#BFB5A8`, accent `#D6B072` (warm lantern brass), soft rose-terracotta `#D0876A`
- **Typography (Google Fonts SIL OFL 1.1, self-hosted WOFF2, Marathi-safe per `core/fonts/langFonts.ts`):**
  - **Display (`en`):** **Newsreader** (`300`, `400`, `500` normal & italic) — quiet architectural luxury reminiscent of _Aman_ and _Cereal_; generous open counters for elder legibility.
  - **Display (`hi` / `mr`):** **Tiro Devanagari Marathi** (`400` normal & italic; verified in `MARATHI_FONTS`, crisp Marathi `ल`, `श`, eyelash `र` under `lang="mr"`, zero `letter-spacing`).
  - **Body & UI (`en`):** **Plus Jakarta Sans** (`400`, `500`, `600`) — clean modern warmth at both metadata and long-form hospitality copy sizes.
  - **Body & UI (`hi` / `mr`):** **Mukta** (`400`, `500`, `600`; verified in `MARATHI_FONTS`, balanced metrics alongside Plus Jakarta Sans).
  - **Schedule Hours & Telemetry (`en` tabular numerals only):** **IBM Plex Mono** (`400`, `font-variant-numeric: tabular-nums`).

### Motion Language

**"Sunlit stillness in slow breath."** Unhurried, weightless, compositor-only motion inspired by morning light moving across limestone walls.

- **Staggered Hero Intro (`~4.8 s` total):**
  1. `0.0 s`: Sunlit horizon paper + hero photograph already painted at `opacity: 1` (zero LCP delay).
  2. `0.2 s – 1.2 s`: Horizon solar arc draws smoothly across the upper canvas (`transform: scaleX` + gentle sun orb glide).
  3. `0.6 s – 1.8 s`: Live status ribbon and `?g=` family welcome line rise calmly (`12 px`, `cubic-bezier(0.22, 1, 0.36, 1)`).
  4. `1.0 s – 2.4 s`: Monumental couple names and Devanagari sub-mark settle into place (whole-line reveal only for Devanagari).
  5. `1.8 s – 3.4 s`: Editorial dates, venue city, and the 3-day Live Horizon Switcher dock reveal with calm cadence.
  6. `3.0 s – 4.8 s`: Subtle ambient sun-drift and architectural scroll cue begin breathing.
- **Hero Depth Bands (6 layers, back to front):**
  1. Horizon atmospheric wash (morning / golden / evening crossfade stack)
  2. Architectural horizon hairline & solar arc
  3. Sunlit resort / evening lawn hero panorama (gentle Ken Burns drift)
  4. Warm directional vignette scrim (adapts per horizon mode)
  5. Editorial title frame, couple inset portrait & live status ribbon
  6. Fine tactile mineral-linen grain overlay (static/subtle opacity)
- **Idle Loops (≥ 6 compositor-only loops, all inside core `<LoopZone>` so they pause off-screen and under `prefers-reduced-motion`):**
  1. Slow Ken Burns drift on Hero panorama (`22 s`, `transform: scale`)
  2. Gentle solar orb shimmer along the Live Horizon arc (`8 s`, `opacity` + `transform`)
  3. Subtle sunlit dust/light-wash breathe across the hero sky (`14 s`, `opacity`)
  4. Scroll-cue vertical hairline pulse (`2.8 s`, `transform: scaleY`)
  5. Countdown orbital horizon ring sweep (`24 s`, `transform: rotate`)
  6. Ambient live-status beacon dot pulse (`3.2 s`, `transform: scale` + `opacity`)
  7. Sound equaliser bar oscillation when audio is active (`1.1 s`, `transform: scaleY`)
- **Section Entrances:** Every section uses core `<Reveal effect="rise|fade|clip">` (native CSS `animation-timeline: view()` with IntersectionObserver fallback).
- **`prefers-reduced-motion: reduce`:** All idle loops stop, intro elements render immediately settled, horizon transitions become instant, and reveals fade without translation.

### Media Needs & Weak-Photo Fallback

- **Primary couple photography (our own generated demo couple):** All 6 consistent 35mm-look photos from `originals/research/assets/shootout/agy-work-oc/raw/` (`01-rooftop-blue-hour`, `02-mehendi-chai`, `03-farmhouse-lawn-night`, `04-laughing-closeup`, `05-old-city-lane`, `06-sangeet-dancing`) processed through `pipeline/photos.ts` into graded AVIF + WebP (`480 / 960 / 1600 px`, `≤ 250 KB` each).
- **Destination hospitality photography:** Free stock (Pexels) sunlit Udaipur lakeside architecture, sunlit sandstone courtyard, tropical resort pool/marigold details, and sunlit verandah brunch table—strictly distinct from the shared hero photos used by Tana Bana and Vachan.
- **Weak-photo fallback (if a real couple has only 2–4 casual smartphone photos):**
  - The sharp pipeline applies a cohesive **Warm Sandstone Film Grade** (lifted shadows, balanced warm skin tones, gentle highlight roll-off) so mismatched phone lighting unifies into an editorial palette.
  - Event cards and concierge panels are architected as clean typographic hospitality sheets first—any event without a photo renders a refined linen colour-field card with its 3 dress-code swatches and architectural venue stamp, never looking empty or broken.

### Performance _(Target on Moto G Power · 4× CPU · Slow 4G)_

- **Budgets:** `LCP ≤ 2.5 s`, `TBT ≤ 50 ms`, `CLS ≤ 0.02`, initial transfer `≤ 2.5 MB`, route chunk lean.
- **Strategy:**
  - No blocking gate overlay: the hero lead photograph (`fetchpriority="high"`, `loading="eager"`, AVIF `480/960/1600`) paints immediately.
  - Only the 2 Latin hero font faces (`Newsreader` 400 + `Plus Jakarta Sans` 400) are preloaded; Devanagari (`Tiro Devanagari Marathi`, `Mukta`) and italic/bold subsets load strictly on demand via `unicode-range`.
  - Below-the-fold sections mount progressively via `requestIdleCallback` slices and declare `content-visibility: auto` to keep Total Blocking Time near `0 ms`.
  - All non-hero images use `loading="lazy"` and `decoding="async"`.
  - Audio uses `preload="none"` and never downloads a byte unless the guest taps `Sound`.

### Public Reference Links

- Aman Resorts (warm cream editorial grid, architectural calm, sunlit destination photography): <https://www.aman.com/>
- Riley & Grey (luxury minimalist wedding hospitality UX & effortless multi-day itinerary clarity): <https://www.rileygrey.com/>
- Weekend Max Mara Holiday Edit (sunlit destination lookbook pacing & colour transitions): <https://www.awwwards.com/sites/weekend-max-mara-holiday-edit>
- Cereal Magazine (whitespace restraint, editorial serif + sans calm): <https://readcereal.com/>

### Build Risk

- **Build risk: Low–Medium.** Normal vertical scrolling and standard semantic controls guarantee elder accessibility and zero WebView scroll-jacking bugs. The primary craft challenge is ensuring **all three horizon states** (Morning Linen, Golden Sandstone, Evening Espresso) maintain crisp `≥ 7:1` text contrast across every section, badge, form input, and photo scrim—and keeping the day-to-night switch smooth on mobile without repainting heavy box-shadows or filters.

---

## Build notes (as built)

**Status (2026-11-29):** every section in the spec is built, with an entrance on each. It is bilingual (en/hi), scoped per guest by `?g=`, and responsive at 390, 768 and 1440. A Weekend entry in core's `first-paint.json` has been requested and is not yet added.

### Files

| file                                                                                                                                             | what                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| `index.tsx`                                                                                                                                      | shell: wash layers, grain, ribbon, hero first, then the other sections mounted in a transition |
| `HorizonContext.tsx`, `horizon.ts`                                                                                                               | light state (`?horizon=` locks it), hour→light rule, day grouping                              |
| `Ribbon.tsx`                                                                                                                                     | sticky status ribbon, EN/हि, sound, horizon dock (a floating pill on phones)                   |
| `Hero.tsx`                                                                                                                                       | names, solar arc, three crossfading panoramas, inset portrait, light switcher                  |
| `Welcome.tsx`, `Glance.tsx`, `Gatherings.tsx`, `CountdownBand.tsx`, `Concierge.tsx`, `Story.tsx` (story, gallery, FAQ), `Rsvp.tsx`, `Footer.tsx` | the sections                                                                                   |
| `wk.css` / `sections.css`                                                                                                                        | tokens, the three lights, hero and motion / sections                                           |
| `config.ts`, `copy.ts`, `assets.tsx`, `assets.manifest.json`                                                                                     | couple data, en/hi UI copy, photo manifest                                                     |

### How the light works

- **Choosing the light:** each gathering's light comes from its start hour: before 15:00 is morning, 15:00–18:29 is golden, from 18:30 is evening. `eventsMeta[id].horizon` overrides it.
- **Following the schedule:** while "Follow the schedule" is on, the event card crossing the middle of the screen sets the light (`observeInView`, -48% margins). A tap on any light control locks it, and the toggle or "Auto" unlocks it.
- **The transition:** colour tokens are registered `@property <color>` values, so one transition on `.wk` interpolates every user (900 ms). The page background is three fixed wash layers that crossfade by opacity.
- **The sun:** it rides a true circle (r = 0.784w, centre 0.594w below the horizon, in `cqw`) by `rotate()` alone, and at evening it sinks behind the panorama.
- **Reduced motion:** with `prefers-reduced-motion`, every change is instant.

### Motion

- **Intro:** about 4.8 s (arc → greeting → names → portrait → switcher).
- **Seven idle loops:** panorama Ken Burns, orb shimmer, sky breathe, scroll cue, countdown ring (CSS), status beacon, and the sound bars while music plays. All run inside `LoopZone`s, gated by `no-preference`.
- **Entrances:** each section uses core `Reveal`.

### Media and credits

- Our six generated couple photos (`agy-work-oc/raw`, including the `06` variant v1) plus Unsplash, Pexels and Wikimedia stock. The lead image is the sunlit City Palace (Unsplash), not the Tana Bana / Vachan hero.
- `public/o/weekend/CREDITS.md` marks every stock row `COPYRIGHTED — replace before selling`. The footer carries the visible credit.
- The two Unsplash authors were not recorded by the earlier agent; verify them on Unsplash.

### Pipeline

```sh
bun src/originals/weekend/pipeline/photos.ts            # photos + manifest + CREDITS.md
bun src/originals/weekend/pipeline/sheet.ts out.jpg a.webp b.webp   # contact sheet (W/H/COLS env)
uv run --with playwright --with pillow python src/originals/weekend/pipeline/shots.py   --base http://127.0.0.1:5110 --widths 390,768,1440 [--query "lang=hi&g=sharma-family" --tag hi]
```

Shots: `originals/plan/shots/weekend/` (390, 768 and 1440; `-hi` and `-rohan` variants). Take them from `vite preview`: other agents' edits make the dev server reload mid-shot.

### Performance (Lighthouse mobile)

Lighthouse 12, mobile preset (Moto G Power, 4× CPU, Slow 4G), on `vite build` + `bunx vite preview --port 5110`, route `/o/weekend`, 2026-11-29. The first-paint entry was not yet in place.

| metric               | run 1  | run 2  | budget     |
| -------------------- | ------ | ------ | ---------- |
| Performance score    | 73     | 74     | —          |
| FCP                  | 4.0 s  | 4.0 s  | —          |
| LCP (hero panorama)  | 4.8 s  | 4.6 s  | ≤ 2.5 s ✗  |
| TBT                  | 40 ms  | 10 ms  | ≤ 50 ms ✓  |
| CLS                  | 0      | 0      | ≤ 0.02 ✓   |
| Total transfer       | 787 KB | 787 KB | ≤ 2.5 MB ✓ |
| JS transferred (all) | 118 KB | 118 KB | —          |

Before the fixes, the score was 64, with LCP 5.5 s and TBT 220 ms. Three changes brought it here:

- The sections below the fold now mount in a time-sliced `startTransition` after the first paint.
- The hero image decodes asynchronously.
- The 144 KB italic face and Tiro's Latin file were taken out of the first view.

The rest of the LCP is load delay: the hero image is found only after JS runs. A `preload` in core's first-paint entry would remove most of it (requested).
