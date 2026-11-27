# Critique — Monogram

_Judged against `originals/research/new-concepts/modern.md` (Section 2 · Monogram), `originals/plan/05-modern-wave1-brief.md` (modern, sincere, premium, zero gimmicks), and our benchmark `src/originals/opening-credits/`._

---

## Round 1 — Gate, Kinetic Hero & Monogram Specimen (`2026-11-27`)

**Reviewed shots:** `originals/plan/shots/monogram/`: `390-gate.jpg`, `1440-gate.jpg`, `390-hero-start.jpg`, `390-hero-mid.jpg`, `390-hero-locked.jpg`, `1440-hero-start.jpg`, `1440-hero-mid.jpg`, `1440-hero-locked.jpg`, `390-monogram-sheet.jpg`, `1440-monogram-sheet.jpg`.

### What Is Already Working Well

- **Genuine Parisian fashion-house DNA:** Atelier Bone & Espresso (`#F6F2EB`, `#EAE2D6`, `#181614`, muted terracotta italic `&`) with razor-thin `1 px` outer frames feels immediately contemporary, poised, and expensive—zero generic wedding-template clutter.
- **`1440-hero-start.jpg` composition:** Giant split `K` and `S` flanking the candid laughing couple portrait on wide bone negative space looks like an authentic Jacquemus / Lemaire campaign launch.
- **Deterministic Monogram Engine & Specimen Matrix:** Building a 10-pair verification sheet across all three Latin geometry classes (`Interlock`, `Diagonal Seal`, `Rule & Counter`) plus Devanagari/Marathi _akshara_ modes (`Shirorekha Rail`, `Vertical Seal`, verified Marathi `ल` and `श` in `Tiro Devanagari Marathi`) at Hero / 56 px / 28 px scales is serious typographic craft.

### Ranked Improvements (Fix Before Round 2)

#### 1. [P0 · Broken CTA] Gate primary button renders as a solid black rectangle with invisible text

- **Where:** `390-gate.jpg`, `1440-gate.jpg`.
- **What's wrong:** The primary `"Enter"` button beneath the date line is a completely blank solid `#181614` bar—either its label inherits dark ink on dark fill or an intro opacity/animation hides the text at rest. A guest opening the link sees an unreadable black box.
- **Fix:** Explicitly set crisp ivory ink (`color: var(--bg)` / `#F6F2EB`) on the Gate CTA button with verified contrast (`≥ 14:1`), visible immediately at first paint with zero opacity-0 stall.

#### 2. [P0 · Text Collision] `K / S · 27` sub-caption stamps straight across the locked `K` and `S` glyphs

- **Where:** `390-hero-locked.jpg`, `1440-hero-locked.jpg`.
- **What's wrong:** In the locked Hero state, the monospace `K / S · 27` label sits vertically centred _on top of_ the giant `K` stem and `S` curve instead of beneath the horizontal underline rule (which sits empty underneath). Compare with `390-gate.jpg`, where `K / S · 27` is positioned properly below the rule.
- **Fix:** Anchor the `K / S · 27` sub-label cleanly **below** the horizontal rule in the Hero lockup's SVG/layout coordinates, matching the Gate geometry, with at least `10–12 px` vertical breathing room below the rule.

#### 3. [P0 · Hero Readability & Sticker Halo] Locked Hero fogs the couple portrait to milky grey, stamps `KS` over their faces, and puts a thick white sticker-outline on `S`

- **Where:** `390-hero-start.jpg`, `390-hero-mid.jpg`, `390-hero-locked.jpg`, `1440-hero-mid.jpg`, `1440-hero-locked.jpg`.
- **What's wrong:** Three compounding issues weaken the signature moment:
  1. **Milky washout:** By `hero-locked`, a heavy pale veil washes the warm couple portrait down to ~20% flat grey haze, draining the emotional warmth that makes _Opening Credits_ unforgettable.
  2. **White sticker outline over photography:** Using the bone-white `#F6F2EB` knockout stroke (`paint-order: stroke fill`) on `S` works on a solid bone canvas (`gate.jpg`), but floating over a photo (`hero-mid.jpg` and `hero-locked.jpg`) it renders as a thick white sticker outline around the entire letter `S`—even when `K` and `S` haven't met yet!
  3. **390 px dark-on-dark start collision:** On `390-hero-start.jpg`, the portrait is wide enough that black `K` starts right on top of Kavya's dark hair and black `S` sits over Siddharth's dark jacket—almost disappearing at `--p = 0`.
- **Fix:**
  - **Keep the knockout stroke strictly for solid-ground monograms** (Gate, Header crest, Specimen, RSVP, Footer). Over photography in the Hero, drop the outer bone stroke on `S`—either render crisp luminous ivory (`#F6F2EB`) initials over a gentle warm dark vignette (no milky grey washout!) OR frame the locking initials cleanly inside a subtle translucent-bone architectural plinth/band positioned _below_ the couple's eyes and smiles so their faces stay vibrant and unobstructed.
  - On `390-hero-start.jpg`, narrow the portrait slightly (or give it generous left/right bone margins like `1440-hero-start.jpg`) so `K` and `S` open clearly against the bone canvas—or render them in luminous ivory if they start inside the photo bounds.

#### 4. [P1 · Monogram Engine Polish] Fix Devanagari _bindu_ collision in Vertical Seal, double bar in Shirorekha Rail, and `K/S` serif notch

- **Where:** `1440-monogram-sheet.jpg`, `390-monogram-sheet.jpg`, `390-hero-locked.jpg`.
- **What's wrong:**
  1. **Vertical Seal (`का & सि`, `श्री & प्रि`):** The centred _bindu_ dot touches/collides with the upper loop of the `ि` matra on `सि` and `प्रि`, and there is no separating hairline rule. At `28 px` crest size, the vertical lockup becomes microscopic.
  2. **Shirorekha Rail (`क & स`, `ल & श`):** The SVG horizontal bar hovers ~4 px _above_ the glyphs' own shirorekhas, creating a misaligned **double top bar** (very noticeable in `ल · श`).
  3. **Interlock (`K & S`):** At the bottom-left serif of the italic `S`, the sharp spur pokes straight through `K`'s right leg, leaving a spiky triangular notch.
- **Fix:**
  - In **Vertical Seal**, replace the cramped dot with a clean horizontal hairline rule (`1 px`, `40%` width) and increase vertical gap between the rule and `Akshara₂` so tall `ि`/`ी` matras have clear air (`≥ 6 px` in viewBox units). For `28 px` header crests, switch Vertical Seal to a compact side-by-side `का · सि` layout so it remains legible at small size.
  - In **Shirorekha Rail**, either align the bridging bar exactly to the font's shirorekha Y-offset spanning _between_ the two aksharas (no doubled line over the letters) or lift it into an intentional wide architectural overline (`≥ 12 px` clear gap) paired with the bottom rule.
  - In `K & S` Interlock, nudge `S` right by `+0.03em` (or lift its baseline slightly) so `S`'s lower terminal clears `K`'s diagonal foot cleanly.

#### 5. [P1 · Couture Restraint] Remove template-store skin switcher from the live sticky header

- **Where:** `390-hero-locked.jpg`, `1440-hero-locked.jpg`.
- **What's wrong:** The pinned top header displays a bordered 3-circle colour-skin picker (`Bone` / `Terracotta` / `Noir`) beside `EN | हि | मर` and `Sound`. On a real wedding invitation, an interactive theme switcher in the primary navbar breaks the illusion of a bespoke couple's house and feels like a SaaS template preview.
- **Fix:** Remove the 3-dot skin switcher from the sticky header bar (keep skin switching available via `?skin=` query param and on the Specimen Sheet / Footer colophon if needed). Keep the sticky header whisper-clean like _Opening Credits_: `[KS crest] Kavya & Siddharth` on the left, `[EN | हि | मर] [Sound]` on the right.

#### 6. [P1 · Mobile Typography & Stationery Details] Fix ASCII pipes, dangling bullet, cramped 390 px wraps, and tiny Gate sub-caption

- **Where:** `390-gate.jpg`, `1440-gate.jpg`, `390-hero-start.jpg`.
- **What's wrong:**
  1. `|| Shri Ganeshaya Namah ||` uses ASCII double-pipes (`||`) instead of authentic Devanagari double dandas (`॥`) or clean flanking hairlines.
  2. On `390-gate.jpg`, `AN INVITATION FOR ·` leaves a dangling dot at the end of line 1, and `19 - 21 FEBRUARY / 2027` · `UDAIPUR, / RAJASTHAN` splits awkwardly into two cramped 2-line columns.
  3. On `390-hero-start.jpg`, the top header splits `AN INVITATION / FOR` · `DEAR FRIENDS AND / FAMILY` across two uneven lines.
  4. Below the Gate monogram (`390-gate.jpg`, `1440-gate.jpg`), `K / S · 27` is tiny (~6–7 px visually) and unreadable on a phone.
- **Fix:**
  - Replace `||` with `॥` (or omit pipes in English in favour of quiet flanking hairlines).
  - Stack `AN INVITATION FOR` over `DEAR FRIENDS AND FAMILY` cleanly on mobile with zero trailing bullet; stack `19 – 21 FEBRUARY 2027` cleanly above `UDAIPUR, RAJASTHAN` on `< 480 px` (using a proper en-dash `–`).
  - Keep the Hero top ribbon single-line on `390 px` (e.g., `FOR DEAR FRIENDS & FAMILY` left, or centred single line).
  - Bump Gate `K / S · 27` to at least `10–11 px` tracked mono so it reads clearly on mobile.

#### 7. [P2 · Round 2 Coverage Request] Add Hindi, Marathi, and guest-scoped shots next round

- **What to include in Round 2:** Capture `390-hero-hi.jpg`, `390-hero-mr.jpg`, and `?g=sharma-family` alongside the full-page sections (Families, Story, Colour-Blocked Schedule, Countdown, Concierge, Lookbook, RSVP, Footer) so we can verify live Devanagari lockup motion, contrast across all colour-blocked event bands, and Marathi `locl` rendering end-to-end.
