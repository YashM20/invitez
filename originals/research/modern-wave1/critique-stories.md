# Critique — Stories

_Judged against `originals/research/new-concepts/modern.md` (Section 1 · Stories), `originals/plan/05-modern-wave1-brief.md` (modern, sincere, premium, zero gimmicks), and our benchmark `src/originals/opening-credits/`._

---

## Round 1 — Cover, Finale RSVP, Bottom Sheet & Elder Page (`2026-11-27`)

**Reviewed shots:** `originals/plan/shots/stories/`: `390-00-cover.jpg`, `1440-00-cover.jpg`, `390-01-finale.jpg`, `1440-01-finale.jpg`, `390-02-rsvp-sheet.jpg`, `1440-02-rsvp-sheet.jpg`, `390-elder-page.jpg`, `1440-elder-page.jpg`.

### What Is Already Working Well

- **Editorial 9:16 aesthetic (`390-00-cover.jpg`, `1440-00-cover.jpg`):** Warm Obsidian (`#0E0D0C`), `Instrument Serif`, champagne `#D6B67A`, and zero social-media noise immediately hit the _Vogue India_ × _House on the Clouds_ register.
- **Desktop theatre stage (`1440-00-cover.jpg`, `1440-01-finale.jpg`):** The centred `9:16` frame over the deep warm ambient backdrop, flanking `<` / `>` chevrons, and calm right-hand Chapter Rail look genuinely polished and native to desktop.
- **Desktop RSVP bottom sheet (`1440-02-rsvp-sheet.jpg`):** Clean handle, pre-filled `Sharma Family`, crisp per-event cards with `Attending` / `Regretfully no` buttons, and high-contrast dark surfaces.
- **Elder One-Page Mode (`390-elder-page.jpg`, `1440-elder-page.jpg`):** Warm `#FAF7F2` linen ground, deep espresso ink, generous photo framing, and clear `< Stories view` toggle feel genuinely welcoming for parents and grandparents.

### Ranked Improvements (Fix Before Round 2)

#### 1. [P0 · CRITICAL BUG] Mobile RSVP bottom sheet (`390-02-rsvp-sheet.jpg`) renders completely blank white

- **Where:** `390-02-rsvp-sheet.jpg` (`8.3 KB`, 100% solid white frame — whereas `1440-02-rsvp-sheet.jpg` renders the dark sheet properly inside the stage).
- **What's wrong:** Opening the RSVP sheet at `390 px` blanks the entire mobile viewport to pure white (likely `<dialog>` UA default white background / full-viewport modal layer outside the dark `.stories` CSS variable scope, or a positioning/transform clipping bug on `< 768 px`). Right now tapping `"Confirm RSVP"` on a phone completely breaks the experience.
- **Fix:** Audit `BottomSheet.tsx` at `390 px`. Ensure the sheet inherits or explicitly sets `background: var(--st-surface); color: var(--st-ink)` (never relying on UA `<dialog>` defaults), anchors cleanly to the bottom of `100dvh` with a dark translucent backdrop (`rgba(0, 0, 0, 0.55)`), and verify `390-02-rsvp-sheet.jpg` renders the full interactive form cleanly.

#### 2. [P0 · Cropped Face on Finale] RSVP card cuts straight across Kavya's eyes and smile

- **Where:** `390-01-finale.jpg`, `1440-01-finale.jpg`.
- **What's wrong:** On the Finale chapter, the dark rounded RSVP card rises too high over the couple portrait—slicing straight through Kavya's nose and mouth on `390 px` and hiding her eyes completely on `1440 px`, leaving only the crown of her head peeking out above the card border.
- **Fix:** Reframe the Finale portrait higher (`object-position: 50% 15%` or pick a vertical framing with breathing room below their chests) and slightly tighten the RSVP card's vertical padding so the card rests cleanly in the lower ~44% of the frame, keeping both faces completely unobstructed and luminous above the card.

#### 3. [P0 · Duplicate Lead Hero Photo] Stories and Monogram currently open on the exact same photograph

- **Where:** `390-00-cover.jpg`, `1440-00-cover.jpg`, `390-elder-page.jpg` (identical `01-rooftop-blue-hour` forehead-to-forehead photo as `monogram/390-hero-start.jpg`).
- **What's wrong:** `05-modern-wave1-brief.md` requires giving each template its own lead image. Opening two Wave-1 templates on the exact same photo blurs their identities side by side.
- **Fix:** Give Stories its own signature cover photo or 9:16 video-loop poster from `originals/research/assets/shootout/agy-work-oc/` (e.g., `04-laughing-closeup` or `06-sangeet-dancing` or a sunlit/candid vertical frame distinct from Monogram's `01-rooftop-blue-hour` and Weekend's lead).

#### 4. [P1 · Missing Marathi (`मर`) & Top Bar Crowding] Add `मर` to the switcher and compact top-bar controls for 390 px

- **Where:** `390-00-cover.jpg`, `390-01-finale.jpg`, `390-elder-page.jpg`.
- **What's wrong:**
  1. The language pill only offers `EN | हि`—missing `मर` (Marathi with verified `MARATHI_FONTS` under `lang="mr"`, required by `modern.md`).
  2. On `390-01-finale.jpg`, `02/02 RSVP` + `Pause` + `Sound` + `EN | हि` + `One page` already nearly fills the entire `390 px` top bar; adding `मर` will cause wrapping or collision unless tightened.
- **Fix:** Add `मर` (`Noto Serif Devanagari` + `Mukta` via `useLangFonts`) and shorten the top-bar elder button from `"One page"` to `"All"` / `"एक पेज"` / `"एका पानावर"` (per `modern.md` line 89, keeping the descriptive `"Prefer a simple page? View all details →"` on the Cover) with compact `36 px` visual pill height inside `44 px` touch hit areas.

#### 5. [P1 · Stationery & Copy Polish] Clean up ASCII pipes, `CREDITS.md` leak, orphaned word, and Elder Mode pill

- **Where:** `390-00-cover.jpg`, `390-01-finale.jpg`, `1440-01-finale.jpg`, `390-elder-page.jpg`.
- **What's wrong:**
  1. `|| Shri Ganeshaya Namah ||` uses ASCII double pipes (`||`) on both Cover and Elder Page. Replace with authentic Devanagari double dandas (`॥`) or quiet flanking hairlines.
  2. `390-01-finale.jpg` and `1440-01-finale.jpg` print `see CREDITS.md` in the guest-facing footer—exposing a repo filename breaks the wedding-invitation spell. Keep the visible credit graceful (`Score: "Heartwarming" · Kevin MacLeod (CC BY 4.0) · Preview photography & video`), keeping the file list inside `public/o/stories/CREDITS.md`.
  3. On `1440-01-finale.jpg`, `5 celebrations reserved for your household · Confirm in 15` / `seconds` leaves `seconds` orphaned alone on line 2. Break cleanly after the middot (or tighten to `5 celebrations reserved · Confirm in 15 s`).
  4. On `390-elder-page.jpg` and `1440-elder-page.jpg`, the beige rounded pill `Simple reading view · All details on one page` reads like a software alert badge. Replace with quiet tracked eyebrow text (no pill fill) or drop it since `< Stories view` already explains the mode.

#### 6. [P2 · Round 2 Coverage Request] Capture all 10–12 chapters, video posters, bottom sheets, and `hi`/`mr` views

- **What to include in Round 2:** Full chapter sequence (**The Couple**, **Families & Elders (Ch 2)**, **Our Story**, **Event chapters** with dress-code dots + 3-pill `Map`/`.ics`/`Details ↑` bar + details sheet, **Countdown**, **Venue/Travel**, **Gallery**), plus `390` captures in `hi` and `mr` to check Devanagari _matra_ clearance and Marathi `locl` forms.
