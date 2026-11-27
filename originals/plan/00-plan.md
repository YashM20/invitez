# Originals — plan (draft for approval, 2026-11-27)

Inputs: six research reports in [`../research/`](../research/): market, design, tech, content, ux, assets.
Start with each folder's `SUMMARY.md`. Ground rules are in [`../README.md`](../README.md). **Nothing is built
until the user approves this plan.**

## 1. What we're making

Two original, animated, single-page wedding invites for Indian (and NRI) couples. One config file per
couple, personal links per family, done-for-you delivery.

|                  | **T1 · Rann** (recommended)                                                                                  | **T2 · Opening Credits** (recommended)                                                                                |
| ---------------- | ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| One line         | A Kutchi wedding stitched in mirror-work on the white salt desert, from dusk to dawn                         | The wedding as a film's opening titles; the guests are the cast                                                       |
| Genre            | Illustrated, layered, scroll-animated (same class as the reference templates)                                | Photo-led, typographic, cinematic; no illustration, no invite iconography                                             |
| Signature moment | **Mirror wave:** every mirror on the toran catches the moonlight in a ripple; then glints follow your finger | **Into the letter:** the couple's photo lives inside their names; scrolling dives through the "&" into the full photo |
| Personal touch   | Each RSVP stitches a new mirror onto the toran with the guest's name                                         | Each family link credits that family by name ("and introducing the Mehta family")                                     |
| Palette / type   | Night indigo, salt white, madder, marigold, mirror · Eczar, Rasa, Shrikhand, Mukta                           | Projection black, film white, tungsten · Bodoni Moda, Rozha One, Anek                                                 |
| Why it's ours    | Textile not painted sky; horizontal staging; Kutch appears in no reference or rival catalogue                | Borrows cinema's grammar, not an invite site's; nothing to trace back                                                 |
| Price (market)   | ₹3,999 / US$49 flat, edits included                                                                          | ₹4,999 / US$59; optional ₹9,999 Studio tier                                                                           |
| Risk             | Medium (≈23 art assets, cultural accuracy)                                                                   | Low–medium (depends on couple photo quality; type-only fallback)                                                      |

Alternatives that were researched, in [`../research/design/concepts.md`](../research/design/concepts.md):

- T1-B **Alpona** (Bengali floor art draws itself; betel-leaf first look);
- T1-C **Phad** (Rajasthani painted scroll pans sideways; high risk);
- T2-B **Two Inks** (two-colour risograph zine);
- T2-C **One Line** (a kolam pattern generated from the couple's names; guests add dots).

## 2. Quality bar (both templates)

From [`../research/design/teardown.md`](../research/design/teardown.md):
_arrive slowly, layer deeply, keep breathing, make every section enter on purpose, at a third of the
weight._

- **Motion:** a 4–7 s staggered intro, at least 5 depth bands in the hero, at least 6 idle loops, and an
  entrance for every section.
- **Structure:**
  - a countdown with before, day-of and after states;
  - per-event RSVP;
  - the elder-friendly type size and contrast;
  - no letter-spacing or per-letter animation on Indic scripts.
- **Performance** (Moto G Power profile, 4× CPU, Slow 4G):
  - LCP ≤ 2.0–2.5 s, INP ≤ 200 ms, CLS ≤ 0.02;
  - initial JS ≤ 80 KB gz;
  - ≤ 2.5 MB before the intro;
  - 60 fps scroll target.
- **Access:** reduced motion respected, pinch-zoom on, 44 px targets, `lang` and `alt` set, no trackers,
  `noindex`.

## 3. Features in v1 (both)

Ranked by what guests and buyers need (content, ux and market research):

1. Cover: names, date, "open the invite" gate (it also unlocks audio).
2. **Multi-event schedule:** time, map link, dress code and add-to-calendar (`.ics`) per event. Event
   times, symbols and colours are config, never North-Indian defaults.
3. **Per-event RSVP** with headcount and meal choice (veg/Jain/halal), into the couple's own Google Sheet,
   plus a WhatsApp confirmation.
4. **Personal family links** (`?g=`): greeting, only that family's events, prefilled RSVP, language.
5. English plus one Indic language toggle (Hindi first; Gujarati for Rann).
6. Travel/stay, family intros, FAQ, gifting note.
7. Countdown, short story (≤ 3 beats), gallery, music with a mute control.
8. A WhatsApp/OG preview per couple (and per family); QR code for print.
9. Religious symbols opt-in only, following the sensitivity checklist.

Deferred to later: live-stream, hashtag, the self-serve editor, the ops tooling (intake form, payments,
the guest-link generator UI). Those come in stage 4, after the templates.

## 4. Architecture (from [`../research/tech/SUMMARY.md`](../research/tech/SUMMARY.md))

- **Separate app** at `originals/app/` (own Vite config). No imports from `src/`, `research/` or
  `public/t/`; extractable later with `git subtree split`.
- **Static-first:** components are authored in React 19, and each couple is **prerendered to static
  HTML**. Phones get a vanilla core of ≤ 8 KB gz plus lazy islands (RSVP, gallery, audio). React alone is
  66 KB gz, so shipping it to phones would blow the budget.
- **Animation:** native CSS scroll-driven animations as the base. One shared scroll/IntersectionObserver
  hub plus `motion/mini` (≈ 7 KB) as the fallback. Compositor-only properties; loops pause off-screen.
- **Content:** a typed config per couple (draft in [`../research/tech/content-schema.ts`](../research/tech/content-schema.ts)).
  The demo couple, Kavya & Siddharth (fictional, Udaipur, 5 events), is in
  [`../research/content/demo-content.json`](../research/content/demo-content.json).
- **RSVP:** Apps Script writing to the couple's Google Sheet. **Hosting:** Cloudflare, with a static
  build per couple.

**Unproven, so phase 1 is a spike:**

- static-first plus CSS timelines reaching reference-level polish;
- the decode cost of AVIF with alpha;
- the savings from Indic font subsetting;
- the Apps Script quotas and CORS behaviour.

## 5. Assets (from [`../research/assets/SUMMARY.md`](../research/assets/SUMMARY.md))

- **Image generation available:**
  - **agy** (Antigravity, Gemini): good style lock with reference images, but only about 11 images per
    5 hours, roughly 1 MP, with no alpha.
  - **Codex CLI:** OpenAI image generation, enabled on this machine.
  - Claude can't generate images, and no local GPU is usable.
- **Proven pipeline:** generate → `rembg` (portraits) or colour key (frames) for alpha →
  Real-ESRGAN 2× (19 s on this iGPU) → `vtracer` + `svgo` for flat motifs → `sharp` AVIF/WebP 1x/2x →
  `PROVENANCE.md` entry per asset.
- **Pilot verdict:**
  - couple consistency across scenes is strong;
  - separately generated parallax layers work;
  - splitting one image into layers does not;
  - multi-frame sprite loops are unreliable, so loops are done in CSS/SVG instead.
- **Effort:** Rann ≈ 23 assets, about 14 h. Opening Credits ≈ 10–12 assets (noise tile, demo photos,
  leader), about 4.5 h.
- **Licensed sources** (OFL fonts, CC0 textures, royalty-free music shortlist with licences) are in
  [`../research/assets/licensed-sources.md`](../research/assets/licensed-sources.md).
- **Cultural accuracy:** Rann's art gets a review by someone who knows Kutchi embroidery before launch.

## 6. Phases and estimates (agent working time)

| #   | phase                                                                                                                                                                     | output                                           | estimate                    |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ | --------------------------- |
| 0   | **User decisions** (section 7)                                                                                                                                            | —                                                | —                           |
| 1   | **Spike:** scaffold `originals/app/`, prerender one page, a Rann hero with placeholder layers, the mirror wave and one scroll-driven section; measure against the budgets | go/no-go on static-first; a measured perf report | 4–6 h                       |
| 2   | **Image model shoot-out:** the same 6 Rann and Opening Credits prompts on agy and on Codex; pick a model per asset type                                                   | a comparison sheet and the chosen model          | 1–2 h                       |
| 3   | **Shared core:** config schema, headless sections, family links, RSVP (Apps Script), `.ics`, OG, i18n, font subsetting, audio gate                                        | the core package with tests                      | 8–12 h                      |
| 4   | **Rann assets plus build**                                                                                                                                                | T1 complete on demo content                      | 14 h assets + 12–18 h build |
| 5   | **Opening Credits assets plus build**                                                                                                                                     | T2 complete on demo content                      | 4–5 h assets + 8–12 h build |
| 6   | **QA:** perf budgets on a throttled phone profile, accessibility, reduced motion, cultural review, 390/768/1440 checks                                                    | a QA report; fixes                               | 4–6 h                       |

Total ≈ 55–75 agent-hours, about 3–5 calendar days with 2–3 agents in parallel (phases 4 and 5 can
overlap after phase 3). Stage 4 (ops: intake form, preview links, payments, the guest-link generator) is
separate and comes after.

## 7. Decisions needed from the user

1. **Directions:** Rann for T1 and Opening Credits for T2, or swap one for an alternative from section 1.
2. **T1 art source:** AI layers plus our own clean-up (fast, cheap), or commission one hero plate from a
   Kutchi artisan with AI for the rest (the design lead's recommendation; slower, costs money, more
   authentic).
3. **Image models:** approve the agy-vs-Codex shoot-out (phase 2). agy's quota of about 11 images per 5 h
   makes it impractical for batches on its own.
4. **Architecture:** approve static-first (no React runtime on guests' phones), subject to the phase 1
   spike.
5. **Scope:** templates plus core features now; ops tooling (payments, intake) later in stage 4.
