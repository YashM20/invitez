# T3 · Departures — Visual & UX Critique

## Round 1 (Gate + Hero Board · `2026-11-27`)

Reviewed all 8 Round 1 screenshots in `originals/plan/shots/departures/`:
`390-gate.jpg`, `1440-gate.jpg`, `390-gate-guest-hi.jpg`, `390-hero-midflip.jpg`, `390-hero.jpg`,
`1440-hero-midflip.jpg`, `1440-hero.jpg`, `390-hero-guest-hi.jpg`.

### What's Already Working Really Well

- **Strong art direction & colour discipline:** The obsidian-and-Solari-amber palette (`#0E1013` /
  amber yellow / warm cream boarding pass) immediately reads as bespoke Swiss-transit aviation —
  distinct from every illustrated wedding invite.
- **Convincing mid-flip 3D motion:** `1440-hero-midflip.jpg` and `390-hero-midflip.jpg` show crisp
  3D flap folds with asynchronous per-column settling.
- **Smart Hindi Devanagari slats (`390-hero-guest-hi.jpg`):** Flipping `काव्या एवं सिद्धार्थ` and
  `अब बोर्डिंग: सदैव के लिए` as whole-line Solari slats instead of splitting Devanagari characters
  looks authentic and respects the script completely.
- **Tactile boarding-pass details:** Semicircular perforation notches, dashed tear line, Code 128
  barcode, and Hindi guest personalisation (`प्रिय शर्मा परिवार (सपरिवार) × 4`, `14A-14D`) already
  feel thoughtful.

---

### Ranked Improvements (Fix Before / During Round 2)

#### P0 — Must Fix (Visual Bugs / Truncation)

1. **Mobile hero board truncates all event names (`390-hero.jpg`, `390-hero-guest-hi.jpg`):**
   - `MEHE...`, `SANGE...`, `HALDI ...` and `स्वागत भोज ...`, `संगीत एवं ...`, `हल्दी एवं ...` are
     squeezed to 4–5 characters because the 7-char flight flap, event title, 3-char gate flap, and
     status pill all fight for one 310px row.
   - **Fix:** On `< 640px`, switch each board row to a clean **2-line flight row** (Row 1: flight
     code + full event title + status badge; Row 2: boarding time + gate), OR drop the redundant
     mini `G01` flap column on mobile so titles render in full without ellipsis.
2. **Small split-flap glyph misalignment / thick hinge cut (`390-hero.jpg`, `1440-hero.jpg`):**
   - On the smaller flap cells (`MEH 101`, `SNG 204`, `HLD 308`, `G01`, `19-21 FEB 2027`), the dark
     hinge groove + seam offset visibly cuts through the horizontal strokes of `E`, `H`, `0`, `8`,
     `9`, and `G`, making `0` and `G` harder to scan.
   - **Fix:** Slim the hinge split line to a crisp `1px` hairline (`rgba(0,0,0,0.6)`), eliminate any
     vertical border/padding difference between top and bottom halves, and center glyphs using
     identical `height: 200%` + `translateY(-50%)` on the bottom half. On full-line Devanagari slats
     (`19-21 फ़रवरी 2027`), soften the centre seam (`rgba(0,0,0,0.3)`) so it never clips vowel marks.
3. **Header rivets overlap the airplane icon & `KS 2027` pill (`390-hero.jpg`, `390-hero-guest-hi.jpg`):**
   - Top-left and top-right decorative screws sit directly on top of the corners of the `✈` badge
     and `KS 2027` pill at 390px.
   - **Fix:** Move the rivets outward into the bezel corners or add `12px` inner horizontal padding
     to the yellow `DEPARTURES` header bar so they have clear breathing room.
4. **Gate header truncates with ellipsis & date wraps awkwardly (`390-gate.jpg`, `1440-gate.jpg`):**
   - `K&S AIRWAYS · WEDDING...` truncates on 390px because of the `EN | हि` switcher. Shorten to
     `K&S AIRWAYS · CHARTER` (or tighten mobile tracking/size slightly) so there is zero ellipsis.
   - `19 - 21 February` wraps `2027` onto an orphan second line on both 390px and 1440px. Format as
     `19–21 FEB 2027` (authentic compact IATA date, fits one crisp line with `white-space: nowrap`).

#### P1 — High-Impact Craft & UX Polish

5. **Replace `...` audio button with a real sound icon (`390-hero.jpg`, `1440-hero.jpg`):**
   - The top-right control next to `EN | हि` displays `...`, which reads as an overflow menu instead
     of an audio mute/unmute toggle. Use a crisp speaker SVG icon (with slash when muted) and an
     accessible `aria-label`.
6. **Desktop `1440-gate.jpg` should be a wide 70/30 horizontal boarding pass:**
   - Currently `1440-gate.jpg` centres the vertical mobile card inside ~65% empty grid space. On
     `≥ 768px`, lay it out as an authentic **landscape two-zone boarding pass** (main flight ticket
     on the left 70% | vertical perforated tear line with top/bottom circular notches | boarding
     stub + barcode + `CHECK IN & BOARD` on the right 30%).
7. **Replace `ORIGIN: ALL` with a real IATA code & unify Hindi couple separator:**
   - `ALL` looks like a filter dropdown rather than an airport code. Default anonymous guests to
     `BOM` (Mumbai, the couple's home base) with `BOM · PNQ · IXC` underneath, or `YOUR CITY` /
     `HOME`.
   - On `390-gate-guest-hi.jpg`, change `काव्या & सिद्धार्थ` to `काव्या एवं सिद्धार्थ` to match the
     Hindi hero board.
8. **Show the main Wedding Ceremony (`BARAAT & PHERAS`) on the hero board preview:**
   - Currently the 3 preview rows show `MEHENDI`, `SANGEET & COCKTAIL`, and `HALDI & CHOODA` — the
     actual wedding ceremony (`WED 404 · BARAAT & PHERAS`) is missing above the fold. Either list
     all 5 flights (or highlight `MEHENDI`, `SANGEET`, and `BARAAT & PHERAS`).

#### P2 — Looking Ahead to Round 2 Shots

- Capture and verify the remaining sections at both `390` and `1440`: **Flight Path SVG story map**
  (`BOM → PNQ / IXC → UDR`), full **Events flights list** (with baggage allowance/dress code, `.ics`,
  map link), **Countdown** (before/day-of/after), **Passport-stamp Gallery**, **Check-in RSVP +
  personalised boarding-pass confirmation**, **Footer**, and **`prefers-reduced-motion`** state.

---

## Round 2 (Full-Page Review · `2026-11-27`)

Reviewed all 20 updated 390px and 1440px full-page screenshots (`gate`, `hero`, `story`, `flights`,
`countdown`, `travel`, `gallery`, `rsvp`, `rsvp-confirmed`, `footer`).

### Resolved Since Round 1 (Huge Step Forward!)

- **Every Round 1 P0 & P1 hero/gate item landed cleanly:** `BOM` replaces `ALL`, `19-21 FEB 2027`
  fits one line, `K&S AIRWAYS · CHARTER` has zero ellipsis, the speaker SVG icon replaced `...`,
  rivets sit cleanly inside the dark board bezel, mobile hero rows switched to a crisp 2-line layout
  with zero truncation, and `WED 715 · BARAAT & WEDDING · FINAL CALL` now headlines the hero board.
- **Standout new sections:** The **Flights Itinerary** cards (`BAGGAGE ALLOWANCE · SUNLIT PASTELS`,
  `.ics`, Google Cal, Gate Map, Check In), the **Departure Clock** split-flap countdown (`085 03 31
  52`), the **METAR weather block** (`METAR VAUD 190730Z 27006KT CAVOK 26/09 Q1015`), and the
  transparent **Credits & Licences** footer all feel authentically crafted.

---

### Ranked Improvements (For Final Round 3 Polish)

#### P0 — Must Fix (Visual Bugs)

1. **Desktop gate tear-off notch collision & missing vertical perforation (`1440-gate.jpg`):**
   - Between `DESTINATION UDR` and `FLIGHT KS 2027` at the top of the cream card, two black
     semicircular notches overlap side-by-side (`●●`) like a smudge, and there is no vertical dashed
     tear line separating the main ticket from the stub.
   - **Fix:** On `≥ 768px`, place one notch at the **top** and one at the **bottom** of the seam
     between main pass and stub, connected by a `2px dashed` vertical perforation line. Also keep
     `CHECK IN & BOARD ✈` on one line inside the stub CTA button (tighten font-size 1px or widen the
     stub slightly).
2. **RSVP confirmation boarding pass not captured / scrolled past (`390-rsvp-confirmed.jpg`, `1440-rsvp-confirmed.jpg`):**
   - Both `*-rsvp-confirmed.jpg` shots landed on the **Footer**, showing only `"Demo mode: check-in
     saved locally on this device."` at the very top edge — the personalised confirmation boarding
     pass (with Save PNG / PDF417) is out of frame.
   - **Fix:** On RSVP submit, call `scrollIntoView({ behavior: "smooth", block: "center" })` on the
     confirmed boarding pass card (fixes real mobile UX when the form collapses shorter) and capture
     the actual confirmed boarding pass in Round 3.

#### P1 — High-Impact Visual Polish

3. **Passport stamps look like opaque stickers over faces (`390-gallery.jpg`, `1440-gallery.jpg`):**
   - On `PG 01` (_First coffee in Bandra_), the solid pale-blue `BOM · 22` disc sits heavily across
     the groom's cheek like a sticker; `PG 03` also shows a stray blue focus outline around the
     card in `1440-gallery.jpg`.
   - **Fix:** Render stamps as **translucent ink** (transparent or `rgba(..., 0.12)` fill, crisp
     double border + ink text) and anchor each stamp **straddling the bottom-right corner of the
     photo onto the cream passport margin** — authentic immigration-stamp overlap that never blocks
     faces. Clear any residual focus ring during screenshot capture.
4. **Route map label collides with `PNQ · IXC` pill border (`390-story.jpg`, `1440-story.jpg`):**
   - `2024 · 30.73°N` sits right on top of the upper stroke of the `PNQ · IXC` box. Move it `8px`
     higher (or below the node, matching `BOM` and `UDR`).
5. **RSVP flight rows have `<fieldset>` border cuts & wide empty boxes (`1440-rsvp.jpg`, `390-rsvp.jpg`):**
   - Each yellow flight pill (`MEH 101`, `SNG 204`…) punches through the card's top border, leaving
     a tall empty dark strip beside `ON BOARD | REGRETS` on desktop.
   - **Fix:** Use a clean flex row inside the card (flight badge + title + date on the left; `ON
     BOARD | REGRETS` right-aligned on desktop) — cuts form height cleanly in half and removes the
     broken top border.
6. **Tighten hero mobile vertical rhythm & tiny countdown flap alignment (`390-hero.jpg`, `390-countdown.jpg`):**
   - On `390-hero.jpg`, `PROCEED TO FLIGHT PATH` is clipped right at the bottom edge of the 844px
     fold; trimming ~18px of vertical padding inside the board brings the CTA cleanly into view.
   - On `390-countdown.jpg`, `085` / `28` still show slight mid-seam pinching on small mobile flap
     cells (desktop `1440-countdown.jpg` looks much crisper).

#### P2 — Round 3 Verification

- Updated Hindi guest shots (`390-gate-guest-hi.jpg`, `390-hero-guest-hi.jpg`,
  `390-flights-guest-hi.jpg`, `390-gallery-guest-hi.jpg`) now verified: `काव्या एवं सिद्धार्थ`
  unification, full-line Devanagari slats, and untruncated 2-line Hindi hero rows all look crisp!
  (Tiny polish: `COURTYARD` / `DARBAR` beside `गेट G01` can stay or localize; same translucent
  corner-straddling passport-stamp fix from P1 #3 applies to `390-gallery-guest-hi.jpg`.)
- Still needed for final sign-off: desktop gate notch fix (`1440-gate.jpg`), actual confirmed RSVP
  boarding-pass shots (`390` + `1440`), and `prefers-reduced-motion`.

---

## Round 3 (Polish Verification · `2026-11-27`)

Reviewed all 10 updated Round 3 screenshots (`1440-gate`, `1440-story`, `1440-gallery`, `1440-rsvp`,
`1440-rsvp-confirmed`, `390-story`, `390-countdown`, `390-gallery`, `390-rsvp`,
`390-rsvp-confirmed`).

### Resolved Since Round 2 (Ship-Ready Quality!)

- **Desktop Gate (`1440-gate.jpg`):** Completely fixed — crisp top/bottom semicircular notches,
  clean vertical dashed tear line, single-line `CHECK IN & BOARD ✈`, balanced 70/30 layout.
- **Confirmed RSVP Boarding Pass (`1440-rsvp-confirmed.jpg`, `390-rsvp-confirmed.jpg`):** Looks
  terrific — `Mehta Family`, `BOOKING REF KS2F29`, `CHECKED IN · CONFIRMED`, meal choice, flight
  tag, PDF417 barcode, and `SAVE BOARDING PASS (PNG)` / `.ICS` / WhatsApp buttons all in view.
- **Desktop RSVP (`1440-rsvp.jpg`), Route Map (`story.jpg`), Countdown (`390-countdown.jpg`), and
  Mobile Translucent Stamps (`390-gallery.jpg`):** All four Round 2 fixes landed cleanly; the
  corner-straddling translucent stamp on `PG 01` looks genuinely inked onto passport paper.

### Remaining Micro-Polish (Optional Final Tweaks)

1. **Desktop Gallery reveal & stamp visibility (`1440-gallery.jpg`):** `"Stamped Moments"` heading
   appears dim (~15% opacity) and all 6 stamps had not yet triggered in the desktop capture; loosen
   the `useInView` trigger threshold/margin so desktop scroll lands with stamps visible, and give
   translucent stamps a faint cream wash (`rgba(244,239,227,0.22)`) so dark-corner photos like
   `PG 02` keep their ink legible.
2. **Prevent flight badge wrapping on mobile RSVP (`390-rsvp.jpg`):** Add `white-space: nowrap;
   flex-shrink: 0` to the yellow flight-code pills (`MEH 101` / `SNG 204` currently wrap onto 2
   lines while `HLD 308` stays 1 line).
3. **PDF417 aspect on desktop (`1440-rsvp-confirmed.jpg`):** Slightly increase column density or cap
   barcode width (`max-width: 360px`) so the 2D modules stay crisp instead of wide horizontal bars.
