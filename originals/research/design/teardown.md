# Quality teardown: what makes the reference templates feel premium

Scope: craft only (structure, motion, pacing, type, UX), studied on **our recreations** at
`/t/<slug>?chrome=0` (production build, `vite preview`). Content (art, copy, layouts) is off-limits for
reuse; see `originals/README.md`.

**Method (2026-11-27):** headless Chromium (Playwright), 7 templates (`city`, `mountain`, `ayodhya`,
`beach`, `city-3`, `whimsical`, `city-2`) at 390×844 and 1440×900. Per page: DOM transform/rect snapshots
at 0.3–9 s after load (intro), two snapshots 1.2 s apart at rest (idle loops), a 200 px scroll step with
per-element displacement ratios (parallax), heading y-offsets (pacing), computed fonts (type), `<audio>`
state. Numbers are cross-checked against the transition objects in `src/templates/<slug>/Page.js` and the
per-template notes in `docs/plan/templates/`. Screenshots of our recreations: `shots/` (12 JPEGs, teardown
use only).

"Moving" counts below include descendants of a moving layer, so they overstate layers; use them to compare
templates, not as layer counts.

## 1. The common anatomy (all 13 full templates)

The same skeleton under every skin. Offsets measured on `city` at 390 (page 15,233 px = 18.0 viewports):

| Beat                                                   | y (px)      | Length                    | Notes                                                                                                          |
| ------------------------------------------------------ | ----------- | ------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Hero: names over illustrated sky + rising architecture | 0           | ~2.3 vh                   | Names only, no date. Lanterns/petals/aurora live here.                                                         |
| Blessing line + "INVITE" + couple names (again)        | 1,971       | ~1 vh                     | Mantra (Devanagari/Gurmukhi/Arabic) as a small line in Gotu.                                                   |
| Map CTA medallion                                      | 2,796       | ~1.7 vh                   | Sticky ring CTA, scroll-linked.                                                                                |
| Events ×6 (Mehendi → Reception)                        | 4,220–7,630 | **682 px each (0.81 vh)** | Framed illustration + title + 3 detail lines + "See the route". `mountain` 613 px, `ayodhya` 732 px per event. |
| Photo slideshow ("bride and groom")                    | 8,029       | ~1.7 vh                   | Sticky frame, 2–3 s autoplay.                                                                                  |
| RSVP                                                   | 9,486       | ~1.6 vh                   | A WhatsApp link medallion. No form.                                                                            |
| Things to know (hashtag, weather, staff, parking)      | 10,848      | ~2.3 vh                   | Icon + heading + one paragraph each.                                                                           |
| Instagram "follow the action"                          | 12,754      | ~1.6 vh                   | Moon/medallion CTA.                                                                                            |
| Countdown                                              | 14,134      | ~1.3 vh                   | **Last**, as the closing beat.                                                                                 |

Total length: **14–19 viewports on phone** (12.6k–15.8k px), 12–17 on desktop. `savethedate-city2` is the
short form (5.4k px, 6.4 vh, no audio/countdown/RSVP).

## 2. Parallax depth

- **Lantern/sky templates** (`city`, `beach`, `laavan`, `thalassa`, `raabta`, `meenaya`): 43–64 lantern
  sprites, each its own `withFX` parallax layer with `speed` 30–70 (source tally on `city`: 17×70, 17×40,
  14×50, 7×60, plus singles at 44–65). Measured: in a 200 px scroll the sprites travel at **0.3, 0.35, 0.4,
  0.45, 0.5, 0.6, 0.7** of the scroll delta, i.e. **7 distinct depth bands**, with 34/30/25 sprites in the
  three most common bands on phone. Blend: `hard-light` on the sprites, `multiply` on textures.
  The depth reads as "volume" because sprite _size_ also correlates with speed (bigger = nearer = faster).
- **Papercraft templates** (`mountain`, `whimsical`): **0 scroll parallax**. Depth comes from 12–16
  stacked transparent PNG planes (proscenium arch, leaves, hills, trees, balloon, castle-on-cloud) that each
  run their own idle loop, plus `multiply` shadows. A diorama, not a camera move.
- **Single-hero templates** (`ayodhya`, `city-2`, `city-3`, `meenaya-2`, `raabta-2`): 1–3 layers (names at
  speed 50, sky crossfade, structure rise). Measured bands: 0.3 and 0.5 only. Depth is carried by the
  intro, not the scroll.
- Everywhere: **sticky layering** does the mid-page depth work (7–21 sticky elements per page at 390): ring
  CTAs, framed photos and cars pin while text scrolls past them.

## 3. Entrance choreography (intro timeline)

Source values (`Page.js`):

| Layer                                      | From                                      | Transition                                                  | Notes                                                                           |
| ------------------------------------------ | ----------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Lanterns (each)                            | `y` +300…+900, `rotate` ±7…±30°           | spring **5.2 s, bounce 0.2**                                | All start together; variety comes from start offsets and rotations, not delays. |
| Architecture strip ("Tomb", gopuram, fort) | `y` +400 (phone) / +1000, `scale` 1.5–1.8 | spring **5.6 s, bounce 0** or 5 s                           | Overdamped, monumental.                                                         |
| Couple names                               | `y` +400…+600                             | spring 5.2 s                                                | Rises with the sky.                                                             |
| Sky crossfade (sunset → night/day)         | opacity 0→1                               | spring **8.5 s**                                            | Lighting change as time-of-day story.                                           |
| `ayodhya` hero                             | `y` 520→0, `scale` 2→1                    | **3.6 s**; second group 5.2 s; third 3 s at **1.4 s delay** | Only explicit stagger in the set.                                               |
| `mountain` planes                          | `y` −70…−200 (drop in)                    | springs 3/5/6 s, bounce 0.2; one group 2 s at **2 s delay** | Names split per letter.                                                         |
| `city-2` car                               | `x` −920, `y` +340, `scale` 2             | spring stiffness 70, damping 53, mass 1.6                   | Drives in, drives off on scroll.                                                |
| Micro UI (music toggle, buttons)           | opacity/scale                             | springs **1 s, bounce 0.1–0.2**                             |                                                                                 |

Measured on phone: nothing moves for the first ~0.8 s (asset load + hydration), the bulk of motion lands
between **1.0 and 2.5 s**, and the lantern skies keep settling until **~7–9 s**. So the hero "breathes in"
over 5–8 s; that slowness is the single biggest reason they feel expensive rather than webby.

Weak spot: there is almost no stagger. Everything fires at t≈0 and differentiation comes only from spring
length. Below the hero, sections have **no entrance choreography at all**; content is static and relies
on sticky overlap and scroll.

## 4. Easing and spring feel

- Signature: Framer duration-based springs with **bounce 0–0.2** and **long durations (3–8.5 s)**. The
  feel is weightless and floaty; there is no overshoot you can see except a slight settle on lantern tilt.
- Loops use a symmetric sine-like tween `cubic-bezier(.44, 0, .56, 1)` with `repeatType: mirror`.
- Smooth scroll: Lenis "intensity" 20 (≈2.0 s catch-up) on phone; 10 (1.0 s) on desktop for some;
  `mountain`/`whimsical` use 30 (**3.0 s**, very floaty). `city-3`, `meenaya-2`, `raabta-2` use native scroll.
  The 2–3 s lag is part of the dreamy feel but makes the page feel unresponsive on fast flicks.
- Scroll-linked CTA rotation: medallions rotate **1002° → 0** across their scroll range, plus a 10 s
  360° idle spin.

## 5. Idle loops

Measured "still moving at rest" (elements changing over 1.2 s with no input): `mountain` 30, `whimsical`
29–33, `city` 6, `city-3` 4–5, `city-2` 4, `ayodhya` 2–3, `beach` 0–1.

| Loop                          | Period (one way, mirrored) | Amplitude                  |
| ----------------------------- | -------------------------- | -------------------------- |
| Papercraft hills / leaves bob | 4–5.6 s                    | `y` 10–18 px               |
| Trees sway                    | ~5 s                       | `x` ±33 px                 |
| Moon rock                     | ~5 s                       | rotate 10–19°              |
| Cloud castle drift            | 5 s                        | `x` 84–102 px              |
| Hot-air balloon               | 3.5 s                      | `x` 16, `y` −24 px         |
| Ships rocking                 | 1 s                        | rotate 0→1°                |
| CTA medallion spin            | 10 s linear                | 360°                       |
| Music toggle pulse            | ~1–2 s                     | `scale` 1→1.1              |
| Petals canvas                 | continuous                 | 60 particles (30 on phone) |

Loops pause off-screen (`loopPauseOffscreen`) in most layers. Periods are long and amplitudes small; the
papercraft loops are slightly out of phase (3.5/3.8/4/5/5.6 s), which avoids a visible "beat".

## 6. Typography hierarchy

- Families: Cormorant (Upright / Infant / Unicase / Garamond-like regular) for nearly everything, Aboreto
  (all-caps display) for labels and CTAs, Yaldevi for small text, Gotu for the mantra. **13 of 14 use the
  same Cormorant stack.** Weight is always 400 (500 for countdown digits).
- Phone scale (measured, 390): display names **70 px**, "INVITE" 80, section titles 45–60, event names 30–45,
  CTA labels 30–50 (Aboreto), countdown digits 34–54, details ~15–20, smallest 20–21 for kickers.
  Display:body ≈ **4:1**; the giant serif over illustration is the look.
- Desktop (1440): names **150 px**, "&" 156, uppercase variant 100 with −1 px tracking, "WEDS" 42 px with
  0.42 em tracking (≈17.6 px), body ~30.
- Tricks: deliberately overlapping names with ~0.3 em line-height (`thalassa`), uppercase/lowercase name
  pairs, wide-tracked "WEDS" spacer.
- Weak: no Devanagari display type; scripts other than Latin are set in a fallback font (Gurmukhi and
  Arabic fall back to the OS, visibly mismatched). Single-weight Cormorant makes detail lines faint over
  textured backgrounds.

## 7. How the functional blocks are framed

- **Events:** one repeated card: illustrated vignette in an arch, oval, scalloped or gilded rococo frame →
  event name → date, venue, time → "See the route" link. Rhythm is good (0.7–0.9 vh each) but the 6 cards
  are visually identical apart from the vignette; no per-event colour or motion change.
- **Photos:** single slideshow in a sticky ornamental frame (pendant, oval). 2–3 s autoplay, spring
  200/40, draggable, 1/2/3-up by breakpoint (`beach`, `thalassa`). Photos are not part of the story.
- **Countdown:** last section, plain "D H M" digits in Cormorant. After the date it shows **00:00:00:00**
  (every demo shows this today), so there is no post-event state.
- **RSVP:** a WhatsApp/`wa.me` link in a medallion (seashell, clam, ring). No form, no headcount, no
  per-event RSVP.
- **Map:** sticky medallion + per-event "See the route" text link.
- **Things to know:** icon + heading + one paragraph each (hashtag, weather, staff, parking).

## 8. Audio UX

Single looping MP3 per template (several share one track). A floating pill toggle (brand-coloured,
bottom-right) with a 1→1.1 pulse. Phone variant requests autoplay; desktop starts paused; real browsers
block autoplay without a gesture, so in practice music starts on the first toggle tap. Volume 100%, **no
fade-in or out**, `pauseOnExit` pauses with the tab. No "tap to open" gate that would earn the gesture.
On `raabta-2` desktop the toggle collapses to 1 px (bug).

## 9. Performance profile (measured)

- 55–120 `<img>` per page; 64 lantern PNGs each composited with `hard-light`; architecture PNGs of
  5–7 MB (`meenaya` "Tomb" 6.9 MB). Template asset closures are 20–34 MB.
- 1–2 canvases where used (petals; WebGL aurora mounted **twice** in `ayodhya`).
- All parallax and loops run on the main thread (JS `withFX`), so the 2–3 s Lenis lag hides jank on
  mid-range phones.

## 10. What feels premium (keep the principle, not the look)

1. **Slow, overdamped hero** (5–8 s), so the invite "arrives" rather than loads.
2. **Many depth bands** (7) with size-correlated speed in the hero; volume from parallax, not 3D.
3. **One huge serif name** at ~18% of viewport width over a rich, textured illustration.
4. **Painterly texture everywhere** (canvas/paper grain) with `multiply`; nothing is a flat fill.
5. **Out-of-phase idle loops** with small amplitude and long periods, so it stays alive at rest.
6. **Sticky overlaps** so objects linger while text moves: cheap depth below the hero.
7. **Steady beat**: each event ≈0.8 vh, so scrolling has a rhythm.
8. **Music** as part of the identity.

## 11. What feels dated or weak

1. Same skeleton and copy in all 14; the skins are interchangeable (the same event vignettes appear in
   `mountain` and `ayodhya`).
2. Below the hero, nothing enters; sections just scroll by. No reveal grammar, no per-section motion idea.
3. Events are 6 identical cards; no sense of the wedding _days_ progressing (morning→night, colour shift).
4. Typography monoculture (Cormorant 400); weak contrast on detail lines; non-Latin scripts in fallback
   fonts.
5. RSVP is a WhatsApp link; countdown is last and dead after the date; map is a link per card.
6. Sticky CTAs collide with event text mid-scroll ("SEE THE ROUTE" over "COCKTAIL" on `city` at 390, see
   `shots/city-390-scroll-35.jpg`).
7. Music has no fade, no consent gate, often the same stock track.
8. Heavy: 20–34 MB closures, multi-MB PNGs, 60+ main-thread parallax layers, Lenis lag up to 3 s.
9. Mixed illustration sources (painterly sky + glossy 3D gilt frame + flat folk vignette) in one page.
10. No personalisation beyond names/dates; guests can't find "my" events.

## Quality bar checklist (our templates must meet or beat)

**Headline: arrive slowly, layer deeply, keep breathing, and make every section enter on purpose, at a
third of the weight.**

Motion

- [ ] Hero intro lasts 4–7 s, overdamped (bounce ≤ 0.2), first motion within 300 ms of first paint, with a
      real stagger (≥ 3 groups, 150–600 ms apart), not everything at t=0.
- [ ] Hero has **≥ 5 parallax depth bands** (phone and desktop), speed correlated with scale/blur.
- [ ] **≥ 6 out-of-phase idle loops** in the hero (periods 3–8 s, amplitudes ≤ 20 px / ≤ 10°), paused
      off-screen and on hidden tabs.
- [ ] **Every section below the hero has its own entrance** (reveal grammar shared across the page) and
      at least 3 sections have a scroll-linked moment.
- [ ] Scroll stays responsive: smoothing ≤ 1.2 s or native; compositor-only properties (transform,
      opacity, clip-path); CSS scroll-driven animations where supported.
- [ ] `prefers-reduced-motion`: loops off, intros become fades ≤ 400 ms, no parallax.

Structure and pacing

- [ ] Total length 10–16 viewports on phone; each event 0.7–1.0 vh; no section longer than 2.5 vh
      without a new visual event.
- [ ] Events show progression (time-of-day/colour/motif change per event), not one repeated card.
- [ ] Countdown has a pre-event, day-of and after-event state (never 00:00:00:00).
- [ ] RSVP is a real flow (per-event attendance + headcount) with a WhatsApp fallback.
- [ ] Map: one venue block with an embedded/static map and per-event deep links.
- [ ] Guest-specific view possible (`?g=` shows only that guest's events).

Type

- [ ] A distinctive display face (not Cormorant) with **Devanagari display support** (OFL), weights ≥ 2,
      and the mantra/names in Devanagari set as display type, not a fallback.
- [ ] Display name ≥ 17% of viewport width on phone; detail text ≥ 16 px with WCAG AA contrast on texture.

Art

- [ ] One coherent illustration language across the page (no style mixing).
- [ ] Texture (grain/paper) on every surface, but under 60 KB per tile.
- [ ] No reference signatures: no sky lanterns, rose-petal canvas, sailing ships, vintage cars, dome/gopuram
      rising from the bottom, sticky ring medallions.

Audio

- [ ] Tap-to-open gate that earns the gesture; music fades in over 1.5–2 s and out on hide; visible, labelled
      toggle; licensed track logged in PROVENANCE.

Performance

- [ ] Phone first-load transfer ≤ 2.5 MB before the intro starts, total ≤ 8 MB; LCP ≤ 2.0 s on 4G mid
      phone; CLS 0; 60 fps during the intro on a mid-range Android; AVIF/WebP with sized `<img>`.
- [ ] No sticky element ever overlaps readable text.
