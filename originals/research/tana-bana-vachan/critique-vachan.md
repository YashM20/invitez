# Critique — Vachan

_Judged against `originals/research/new-concepts/concepts-b.md` (Concept 5 · Vachan), `originals/plan/04-tana-bana-vachan-brief.md` (sincere, dignified, premium, zero gimmicks), and our benchmark `src/originals/opening-credits/`._

---

## Round 1 — Gate & Hero (`2026-11-27`)

**Reviewed shots:** `originals/plan/shots/vachan/`: `390-gate.jpg`, `1440-gate.jpg`, `390-hero.jpg`, `1440-hero.jpg`, `390-hi-hero.jpg`.

### What Is Already Working Well

- **Material colour & tone:** The deep Banarasi emerald-obsidian (`#0C1816`) and diagonal satin silk sheen on the Gate look genuinely luxurious and auspicious—zero generic dark-mode feel.
- **Typography & Marathi fix:** Swapping out `Laila`/`Amita` for `Playfair Display` + `Noto Serif Devanagari` paid off immediately. `Kavya & Siddharth` (especially the italic `&`) and the Hindi vow (`“मैं वचन देती हूँ कि हमारा घर सदैव स्नेह, धैर्य और विश्वास से भरा रहे।”`) render razor-sharp with zero Devanagari _matra_ clipping.
- **Acoustic filament restraint:** The horizontal gold wave inside the Hero vow card looks like a resonant spun-gold thread rather than a loud equaliser gimmick.
- **Equal-dignity audio gate:** `"Hear Their Promise"` and `"Enter Quietly"` immediately communicate respect for muted elders.

### Ranked Improvements (Fix Before Round 2)

#### 1. [P0 · Layout Bug] Horizontal gold filament overflows the right border of the vow card on 390 px

- **Where:** `390-hero.jpg`, `390-hi-hero.jpg` (fine on `1440-hero.jpg`).
- **What's wrong:** The left glowing knot sits inset inside the card, but the right glowing knot sits directly _on top of_ the card's right hairline border (`SVG` min-width/width exceeds the inner card width on mobile).
- **Fix:** Give the filament `<svg>` `width: 100%; max-width: 100%; height: auto; display: block;` and keep the left/right endpoint knots symmetric inside the `viewBox` (e.g., `x = 12` to `viewBoxWidth - 12`).

#### 2. [P0 · Emotional Core] Couple portrait is too veiled and names sit across the bride's face

- **Where:** `1440-hero.jpg`, `390-hero.jpg`, `390-hi-hero.jpg`.
- **What's wrong:** You chose a genuinely warm, intimate Indian couple portrait—which is why _Opening Credits_ won the user's heart—but right now it is buried under a heavy murky-green veil (~20–25% visibility), and `Kavya & Siddharth` sits directly over Kavya's eyes and smile.
- **Fix:**
  - Lift the portrait's visibility in the upper/mid viewport (~0.50–0.62 effective brightness with warm golden skin tones preserved, vignette dark around the edges into `#0C1816`).
  - Use a bottom-weighted velvet scrim behind the lower text + vow card, and shift the names/vow stack slightly downward (or frame the portrait higher via `object-position: 50% 20%`) so the couple's eyes and expressions shine clearly above the gold title.
  - On the **Gate** (`390-gate.jpg`, `1440-gate.jpg`), let a whisper-soft (10–14%) veiled hint of the portrait breathe behind the silk so the Gate feels like a sanctuary opening onto two people, not a blank modal.

#### 3. [P0 · Line Collision] Vertical gold spine thread slices through header controls, titles, and bottom scroll text

- **Where:** `390-hero.jpg`, `1440-hero.jpg`, `390-hi-hero.jpg`.
- **What's wrong:** The `1px` centre vertical gold line runs straight behind `EN`/`हि` at the top, straight behind `Kavya & Siddharth`, and directly through the middle of `FOLLOW THE GOLDEN THREAD` / `स्वर्ण सूत्र के साथ नीचे चलें` at the bottom (piercing the letter `D` in `GOLDEN` on `1440-hero.jpg`). Compare with `opening-credits/390-hero.jpg`, where the hairline scroll cue starts cleanly _below_ `SCROLL`.
- **Fix:** Mask or segment the vertical thread cleanly around typography and header chrome—e.g. a short top thread stopping _above_ the invocation, resuming _below_ the vow card and _below_ `FOLLOW THE GOLDEN THREAD` (never passing through readable text).

#### 4. [P1 · Header Chrome] Top control pills crowd the 390 px Hero

- **Where:** `390-hero.jpg`, `390-hi-hero.jpg`.
- **What's wrong:** Four thick circular/pill buttons (`EN`, `हि`, `Elder view` / `सुगम पठन`, audio icon) span almost the entire top width on 390 px, colliding visually with the vertical thread and squeezing `॥ श्री गणेशाय नमः ॥` right beneath them.
- **Fix:** Trim pill height/padding (~36–40 px visual height with 44 px hit area), soften border opacity (`rgba(217, 178, 98, 0.22)`), compact `Elder view` to `Aa` (with full `aria-label="Elder view"`) or keep only `EN | हि` + compact audio toggle at top-right and move `Elder view` to a calm bar/corner—matching _Opening Credits_' whisper-quiet top-right controls (`opening-credits/390-hero.jpg`).

#### 5. [P1 · Couture Restraint] Replace SaaS-style status pill and wordy Gate disclaimer with quiet stationery typography

- **Where:** `390-hero.jpg`, `1440-hero.jpg`, `390-hi-hero.jpg`, `390-gate.jpg`.
- **What's wrong:**
  - Inside the vow card, the bordered pill `Demo voice · AI preview · captions always on` looks like a software badge rather than an heirloom invitation.
  - On the Gate, `Includes a 19-second spoken vow (demo voice) with live gold captions — works with sound off too.` reads like onboarding UI copy; the parenthetical `(demo voice)` breaks the ceremonial spell right on the cover.
- **Fix:**
  - Inside the vow card: remove the pill border; set `Demo voice · Captions` (or `डेमो स्वर · शब्द साथ में`) in quiet `11px` muted sage `#A3B2AB` beside the speaker name.
  - On the Gate: tighten to one poised, understated line: `19 s spoken vow · captions included · works quietly` (keep full synthetic/demo voice attribution transparently in the vow player caption and footer `CREDITS.md`).
  - Also clean up the faint stray partial horizontal bar floating under the left side of the filament inside the vow card—if it's a progress track, align it full-width cleanly across the filament span, or remove it and let the 4 cue dots carry progress.

#### 6. [P1 · Bilingual & Line-Wrap Polish] Fix Hindi Hero hierarchy, dangling em-dash, ASCII pipes, and orphaned city

- **Where:** `390-hi-hero.jpg`, `390-gate.jpg`, `390-hero.jpg`.
- **What's wrong:**
  1. In `390-hi-hero.jpg`, English `Kavya & Siddharth` still dominates at display scale while `काव्या और सिद्धार्थ` stays small underneath. When `lang === "hi"`, promote `काव्या और सिद्धार्थ` to the primary monumental display size (with Latin smaller underneath or secondary) so Hindi elders get a first-class Hindi invitation.
  2. On `390-gate.jpg`, `WITNESSES TO OUR PROMISE —` leaves a dangling em-dash at the end of line 1 before wrapping `Dear Sharma Family` to line 2. Drop the dash when stacked (or stack as two centered lines without `—`).
  3. Replace ASCII `|| SHRI GANESHAYA NAMAH ||` with authentic double danda `॥` (as `390-hi-hero.jpg` already does cleanly with `॥ श्री गणेशाय नमः ॥`) or flanking hairline rules.
  4. `19 – 21 FEBRUARY 2027 · UDAIPUR, RAJASTHAN` orphans `RAJASTHAN` alone on line 2 at 390 px. Wrap the city as `<span style="white-space: nowrap">UDAIPUR, RAJASTHAN</span>` (or break cleanly between date and city on mobile).

#### 7. [P2 · Materiality] Add subtle Banarasi jacquard micro-texture

- **Where:** Gate & Hero silk ground.
- **What's wrong:** The diagonal satin sheen is lovely, but adding a whisper-quiet (6–8% opacity) monochrome jacquard/brocade tile (`floral_jacquard` from Poly Haven, CC0, ≤ 12 KB AVIF) will turn smooth dark satin into unmistakable tactile Banarasi silk—matching the tactile materiality _Opening Credits_ gets from its 256 px film grain.

---

## Round 1b — Urgent Regression Catch (`2026-11-27`, `14:27` re-shot)

**Reviewed updated shot:** `originals/plan/shots/vachan/390-hero.jpg` (re-captured at `14:27`).

### [P0 · SEVERE REGRESSION] Horizontal overflow clips the entire 390 px Hero off the right edge

- **What happened:** In the `14:27` capture of `390-hero.jpg`, the entire Hero (`|| SHRI GANESHAYA...`, `Kavya & Sid...`, the vow card, and `FOLLOW THE GOLDE...`) is pushed/clipped past the right edge of the 390 px viewport (an element—either the wide vow filament SVG or a newly added below-the-fold section—is wider than `390px` and expanding document width).
- **Fix immediately:**
  1. Audit every section and inline `<svg>` for fixed pixel widths (`min-width` / `width` > `100%`) and add `overflow-x: clip;` on the template root `.vc` wrapper (never `overflow-x: hidden` if using `position: sticky`).
  2. Confirm `document.documentElement.scrollWidth <= window.innerWidth` at `390px` in `shots.py` before capturing Round 2.

---

## Round 2 — Gate & Hero Polish Check (`2026-11-27`, `14:32–14:33`)

**Reviewed shots:** `originals/plan/shots/vachan/`: `390-gate.jpg`, `1440-gate.jpg`, `390-hero.jpg`, `1440-hero.jpg`, `390-hi-hero.jpg`, `1440-hi-hero.jpg`.

### Every Single Round 1 & 1b P0/P1 Issue Resolved

- **390 px overflow & filament alignment fixed:** Both `390-hero.jpg` and `390-hi-hero.jpg` fit cleanly inside 390 px with dead-centre symmetric `•────────────•` filament endpoints and zero stray progress bar.
- **Hindi Hero (`390-hi-hero.jpg`, `1440-hi-hero.jpg`) is a showstopper:** Promoting `काव्या और सिद्धार्थ` to monumental spun-gold foil with italic `Kavya & Siddharth` gracefully underneath feels sincerely bilingual, regal, and deeply parent-forwardable.
- **Couture restraint restored:** The SaaS pill badge is gone (now whisper-quiet `KAVYA · Demo voice · Captions`), the Gate note tightened cleanly (`21 s spoken vow · captions included · works quietly`), top controls compacted neatly (`EN | हि | Aa | ⦀`), vertical thread cleanly segmented above/below typography, and subtle Banarasi diamond _jaal_ + veiled portrait on the Gate elevate the sanctuary atmosphere dramatically.

### Minor Remaining Polish (For Round 3)

#### 1. [P1 · Desktop Face Clearance] Gold names still cross Kavya's chin/mouth on 1440 px Hero

- **Where:** `1440-hero.jpg`, `1440-hi-hero.jpg`.
- **What's wrong:** Portrait luminosity is much warmer and clearer now, but `Kavya & Siddharth` / `काव्या और सिद्धार्थ` still sits slightly over the lower edge of Kavya's face/smile.
- **Fix:** Nudge the portrait crop upward slightly (`object-position: 50% 14%`) and/or trim ~8–10 px of vertical padding inside the vow card so the names settle ~24–32 px lower over the couple's shoulders, leaving both faces 100% clear.

#### 2. [P2 · Tiny Dangling Middot] Trailing `·` on 390 px Gate date line

- **Where:** `390-gate.jpg` (`19 – 21 FEBRUARY 2027 ·` wrapping above `UDAIPUR, RAJASTHAN`).
- **Fix:** Hide the middot separator when date and city stack onto two lines on mobile (note `390-hero.jpg` already sits cleanly on a single line).

#### 3. [P2 · Portfolio Distinctiveness] Shared hero photo with _Tana Bana_

- **Note:** Both templates currently share the same placeholder hero portrait. Swap one hero source before final showcase so _Vachan_ and _Tana Bana_ read as completely separate editorial worlds in the gallery.

---

## Round 3 — Full-Page & Below-the-Fold Review (`2026-11-27`, `14:39–14:45`)

**Reviewed shots:** `390` + `1440` + `hi` across `vows`, `elders`, `events`, `gallery`, `rsvp`, `keepsake`, `countdown`, `footer` (`originals/plan/shots/vachan/`).

### What Shines Across the Full Experience

- **The Spoken Promise (`390-vows`, `1440-vows`, `390-hi-vows`):** The vertical golden spine with glowing active-line knots beside each vow card feels deeply sincere, serene, and completely free of gimmicks in both English and Hindi.
- **The Elders' Witness (`390-elders`, `1440-elders`):** Honoring both living elders and `"IN ETERNAL MEMORY"` alongside `"Hear Elders' Blessing"`, the gold filament, and the native `"Read full elders' blessing transcript +"` toggle is a genuine 10/10 for parent-forwarding emotion and muted-elder accessibility.
- **The Celebrations, Countdown & Keepsake Card (`1440-events`, `390-countdown`, `1440-keepsake`):** Crisp candlelit photography, dignified mandala hairline behind tabular countdown numerals, and a bespoke double-ruled emerald-and-gold Witness Keepsake Card.

### Ranked Improvements (Final Polish Pass)

#### 1. [P0 · Broken Mobile Gallery] All 6 tiles render as empty black boxes in `390-gallery.jpg`

- **Where:** `390-gallery.jpg` (whereas `1440-gallery.jpg` renders all photos).
- **What's wrong:** Every gallery frame on 390 px shows only a dark black box with caption text and zero visible photo.
- **Fix:** Check both CSS (`aspect-ratio` / `img { width: 100%; height: 100%; object-fit: cover; }` inside mobile 2-column grid cells) and `loading="lazy"` + `content-visibility: auto` decode timing so mobile guests (and `390-gallery.jpg`) always see crisp portraits immediately upon scrolling into view.

#### 2. [P0 · Stale Licence Credits] Footer still credits `Laila` and `Amita` instead of `Noto Serif Devanagari`

- **Where:** `390-footer.jpg` (`CREDITS & LICENCES`).
- **What's wrong:** Footer reads `Fonts: Playfair Display, Laila, Amita, Plus Jakarta Sans, Noto Sans Devanagari`, even though `fonts.css` correctly replaced `Laila` and `Amita` with **`Noto Serif Devanagari`**.
- **Fix:** Update footer credits copy (and `public/o/vachan/CREDITS.md` if needed) to **`Playfair Display, Noto Serif Devanagari, Plus Jakarta Sans, Noto Sans Devanagari (SIL OFL 1.1)`**.

#### 3. [P1 · WCAG Contrast Fail] Bottom `Pause` / `रोकें` button in Vows Chapter is near-invisible

- **Where:** `390-vows.jpg`, `1440-vows.jpg`, `390-hi-vows.jpg` (centred pill beneath the 4 vow cards).
- **What's wrong:** Dark muted text on dark emerald (~2.2:1 contrast) looks disabled/broken compared to the crisp `Pause` button inside the Hero card.
- **Fix:** Match the Hero `Pause` pill contrast (`#F4EDE1` text, `rgba(217, 178, 98, 0.35)` border, `min-height: 44px`).

#### 4. [P1 · Photo Grading & Crop Consistency] Bright flash/magenta gallery shot clashes with nocturnal silk

- **Where:** `1440-gallery.jpg` (top-right tile `Hands joined in promise` has harsh pink/magenta stage lighting; bottom-right tile crops across faces/glasses).
- **Fix:** Apply Vachan's shared warm candlelit shadow grade (`#0E1A18` shadows, gently tamed neon magentas/cyans, soft edge vignette) across all gallery plates in `pipeline/photos.ts`, and tune `focus` coordinates in `sources.json` so every portrait crop frames faces cleanly.

#### 5. [P1 · Duplicate Elder Card & Keepsake Microcopy]

- **Where:** `1440-elders.jpg`, `390-keepsake.jpg`, `1440-keepsake.jpg`, `1440-events.jpg`.
- **What's wrong:**
  1. On `1440-elders.jpg`, **`Smt. Gurmeet & Shri Baldev Singh Bhatia`** appears in the top featured audio card _and_ repeats immediately underneath as the bottom-right card.
  2. On `390-keepsake.jpg` (earlier capture), pre-RSVP copy read `"at the union of / Sharma Family"` + `"Sending blessings from afar"` (`1440-keepsake.jpg` already improved this to `"Inscribed in witness for / Sharma Family"` + `"Select your celebrations above..."`—confirm 390 px matches the updated component).
  3. Technical file extensions in luxury buttons: `"Save Keepsake Card (.png)"` and `"Download .ics"` feel slightly utilitarian; soften to `"Save Keepsake Card"` and `"Add to Calendar (.ics)"` (or `"Apple / Outlook"`). Similarly tighten `"Demo voice · AI preview · full transcript below"` in Elders' Witness to `"Demo voice · Transcript below"`.

#### 6. [P2 · Typographic Polish (`text-wrap: balance` & Non-Breaking Times)]

- **Where:** `390-events.jpg`, `390-rsvp.jpg`, `390-keepsake.jpg`, `390-hi-vows.jpg`, `390-footer.jpg`.
- **Fix:**
  - Use non-breaking spaces inside times (`1:00\u00A0pm`, `5:00\u00A0PM\u00A0IST`) so `pm` / `PM IST` never orphans alone on a new line (`390-rsvp.jpg`, `390-events.jpg`).
  - Add `text-wrap: balance;` on section headings, subtitles, and the closing sign-off (`"With love, Kavya, Siddharth & our families"` currently orphans `"families"` alone on `390-footer.jpg`, and `390-hi-vows.jpg` orphans `शब्द।`).
  - Keep `UDAIPUR, RAJASTHAN` `white-space: nowrap` in `390-keepsake.jpg`.
  - Still open from Round 2: nudge 1440 px Hero portrait slightly upward so `Kavya & Siddharth` completely clears Kavya's chin/mouth.

---

_Round 3 complete for Vachan. Overall trajectory is genuinely premium, sincere, and parent-forwardable once the mobile gallery blank-tile bug, stale font credit, and Vows `Pause` contrast are fixed._
