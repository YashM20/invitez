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
