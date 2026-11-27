# Critique — Tana Bana

_Judged against `originals/research/new-concepts/concepts-a.md` (Concept 2 · Tana Bana), `originals/plan/04-tana-bana-vachan-brief.md` (sincere, dignified, premium, zero gimmicks), and our benchmark `src/originals/opening-credits/`._

---

## Round 1 — Gate & Hero (`2026-11-27`)

**Reviewed shots:** `originals/plan/shots/tana-bana/`: `390-gate.jpg`, `1440-gate.jpg`, `390-hero-mid.jpg`, `1440-hero-mid.jpg`, `390-hero.jpg`, `1440-hero.jpg`.

### What Is Already Working Well

- **Authentic textile atmosphere:** The Banarasi Garnet ground, subtle centre zari seam, hanging zari tassel, and geometric diamond _buti_ borders immediately feel dignified, Indian, and free of tacky clipart.
- **Desktop Gate storytelling (`1440-gate.jpg`):** Placing `TANA · WARP / Kulkarni / PUNE` and `BANA · WEFT / Bhatia / CHANDIGARH` symmetrically on either silk fold flanking the central welcome card is genuinely poetic and parent-forwardable.
- **390 px Hero portrait intimacy (`390-hero.jpg`):** The warm forehead-kiss portrait sits cleanly in the upper half with clear emotional focus, and the `Prata` + `Noto Serif Devanagari` lockup (`Kavya & Siddharth` / `काव्या और सिद्धार्थ`) reads crisp and couture.

### Ranked Improvements (Fix Before Round 2)

#### 1. [P0 · Face Collision & Hard Scrim Box] Hero text box obscures Kavya's entire face on 1440 px and cuts a hard dark rectangle across the photo

- **Where:** `1440-hero.jpg`, `1440-hero-mid.jpg`, `390-hero-mid.jpg`, `390-hero.jpg`.
- **What's wrong:**
  - On `1440-hero.jpg`, `Kavya & Siddharth` and its dark translucent rectangular container sit **directly over the bride's entire face**—you cannot see Kavya at all on desktop!
  - Across both 390 px and 1440 px (especially visible in `390-hero-mid.jpg` and `1440-hero-mid.jpg`), the lower-third scrim is a **sharp-edged dark rectangle with a visible top border line** cutting across the couple, and that empty box appears before the text fades in.
- **Fix:**
  - Replace the bordered rectangular box with a **borderless, soft-feathered bottom gradient scrim** (`linear-gradient(to top, rgba(26, 9, 14, 0.90) 0%, rgba(26, 9, 14, 0.52) 50%, transparent 100%)`) spanning full frame width—zero sharp box edges slicing across the couple.
  - On desktop (`1440-hero.jpg`), re-frame the portrait (`object-position: 50% 18%` or taller vertical breathing room above the lower-third) and anchor the title block cleanly in the bottom ~32% so **both Kavya's and Siddharth's faces stay 100% unobstructed**.
  - Tie the bottom scrim's opacity transition to the text reveal so `hero-mid` never shows an empty dark box sitting over the photo.

#### 2. [P0 · Line-Through Bug] Horizontal weft line strikes straight through the surname "Bhatia" on 1440 px Gate

- **Where:** `1440-gate.jpg` (right fold: `BANA · WEFT / Bhatia / CHANDIGARH`).
- **What's wrong:** A thin gold horizontal line runs directly across the middle of the word `Bhatia`, reading like a strikethrough (and is missing/asymmetric on the left `Kulkarni` side).
- **Fix:** Move the horizontal warp/weft accent rule cleanly _above_ or _below_ the surname (or break it cleanly with a background mask/gap around the text) and make both the left (`Kulkarni`) and right (`Bhatia`) folds symmetrically balanced.

#### 3. [P1 · Missing Mobile Concept Hook] The "Tana / Warp · Bana / Weft" family threads disappear on 390 px Gate

- **Where:** `390-gate.jpg` vs `1440-gate.jpg`.
- **What's wrong:** On desktop, the left/right family folds (`TANA · WARP / Kulkarni / PUNE` and `BANA · WEFT / Bhatia / CHANDIGARH`) tell the whole concept at a glance. On 390 px (where >90% of WhatsApp guests open the invite), those family labels vanish completely, leaving only small `KULKARNI ♦ BHATIA`.
- **Fix:** Render a compact, symmetric two-column family crest right inside or above the 390 px Gate card (`TANA · Kulkarni · Pune` | `BANA · Bhatia · Chandigarh` divided by a fine vertical zari hairline) so mobile guests immediately feel both families weaving together.

#### 4. [P1 · Lopsided Ornament & ASCII Pipes] Invocation has a left-only diamond and uses `||`

- **Where:** `390-gate.jpg`, `1440-gate.jpg`, `390-hero.jpg`, `1440-hero.jpg`.
- **What's wrong:** `◈─ || Shri Ganeshaya Namah ||` places a decorative diamond+dash on the **left side only**, throwing off visual centering, and uses raw ASCII pipes `||`.
- **Fix:** Make the ornament symmetric (`◈─  ॥ Shri Ganeshaya Namah ॥  ─◈` or clean `॥ Shri Ganeshaya Namah ॥` with no lopsided diamond) and use authentic Unicode double danda `॥` (`U+0965`).

#### 5. [P1 · Floating Controls Overlap & Dangling Date Separator]

- **Where:** `390-hero.jpg`, `1440-hero.jpg`.
- **What's wrong:**
  1. The top-right `EN | हि` + audio controls sit **directly on top of the gold diamond zari top border and top-right tassel**, clipping the frame ornament.
  2. On `390-hero.jpg`, `19 – 21 FEBRUARY 2027 ♦` wraps onto two lines leaving a **dangling diamond `♦`** at the end of line 1 above `UDAIPUR, RAJASTHAN`.
- **Fix:**
  1. Give the top controls clean clearance (on desktop, tuck them neatly into the outer garnet silk margin above/beside the zari frame; on 390 px, trim control height slightly and pad the top zari border below the header bar or shift the top-right tassel inward).
  2. Hide the `♦` separator when date and city stack on narrow viewports (show it only when single-line on `>= 640px`).

#### 6. [P2 · Silk Lustre & Portrait Colour Harmony]

- **Where:** Gate folds (`390-gate.jpg`, `1440-gate.jpg`) and Hero portrait (`390-hero.jpg`, `1440-hero.jpg`).
- **What's wrong:**
  - The weave texture on the Gate currently reads slightly closer to matte raw linen/burlap than **lustrous handloom _katan_ silk** because the slub grain contrast is slightly high and lacks a soft directional satin sheen.
  - On the Hero portrait, the cool cyan/teal bokeh behind the bride's hair and blue-green specular highlights on the groom's hair fight the warm Banarasi Garnet (`#5A1721`) frame.
- **Fix:**
  - Dial the weave overlay opacity down ~25% (`0.10–0.13`) and add a soft vertical silk-fold satin highlight gradient catching light near the centre seam and falling into deep clove `#26090F` at the outer edges.
  - In `pipeline/photos.ts`, warm the portrait grade slightly (nudge cool cyan-greens gently toward warm amber-olive and clove-tinted shadows `#1A0E10`) so the photography harmonises with garnet silk like a _Sabyasachi_ / _Joseph Radhik_ campaign.

---

## Round 2 — Gate & Hero Polish Check (`2026-11-27`, `14:36–14:37`)

**Reviewed shots:** `originals/plan/shots/tana-bana/`: `390-gate.jpg`, `1440-gate.jpg`, `390-hero-mid.jpg`, `1440-hero-mid.jpg`, `390-hero.jpg`, `1440-hero.jpg`.

### Huge Leap From Round 1

- **`1440-hero.jpg` is genuinely couture:** Removing the hard dark box and moving the controls into the outer garnet silk margin transformed desktop Hero into a _Sabyasachi_ / _Vogue India_ frame—both faces glow in warm candlelight and `Kavya & Siddharth` sits gracefully in the lower third.
- **Mobile Gate concept clarity (`390-gate.jpg`):** Adding the symmetric two-column `TANA · WARP / Kulkarni / PUNE | BANA · WEFT / Bhatia / CHANDIGARH` lockup brings the "Two Threads, One Weave" story straight onto phones.
- **Clean details fixed:** Symmetric `◈─ ॥ Shri Ganeshaya Namah ॥ ─◈` with authentic Unicode `॥`, dangling `♦` removed from `390-hero.jpg` date, and the strikethrough over `Bhatia` on `1440-gate.jpg` is gone.

### Remaining Improvements (For Round 3)

#### 1. [P0 · Visual Artifact] Sharp-edged vertical sheen strip cuts across the portrait on 390 px

- **Where:** `390-hero-mid.jpg` (very visible vertical band across Siddharth's cheek/chest) and faintly visible vertical seam down the right-of-centre axis in `390-hero.jpg`.
- **What's wrong:** The animated silk/zari sheen strip has abrupt left/right opacity edges, reading as a translucent rectangular bar rather than soft reflected light.
- **Fix:** Feather both edges of the sheen `linear-gradient` cleanly to `transparent` (`transparent 0%, rgba(237, 214, 163, 0.14) 50%, transparent 100%`) with zero sharp edges or clip seams across the photo.

#### 2. [P1 · Residual Asymmetric Line] Stray right-only horizontal gold rule on `1440-gate.jpg`

- **Where:** `1440-gate.jpg`, below `CHANDIGARH` (running from the central card's lower-right edge to the right selvedge border).
- **What's wrong:** There is no matching horizontal line on the left fold under `PUNE`, making the desktop Gate look accidentally lopsided.
- **Fix:** Either mirror the weft hairline symmetrically on the left fold or remove it cleanly.

#### 3. [P1 · Silk Drape Realism] Soften vertical fold stripes on Gate

- **Where:** `390-gate.jpg`, `1440-gate.jpg`.
- **What's wrong:** The repeating vertical light/dark shadow bands add lustre, but at current contrast they read slightly like pleated theatre curtains rather than two folded silk panels meeting at a handloom seam.
- **Fix:** Dial back the vertical fold gradient contrast ~35–40% and use broader, softer directional light catching gently near the centre seam so the surface reads unmistakably as handwoven _katan_ silk.

#### 4. [P2 · Portfolio Distinctiveness] Shared hero photo with _Vachan_

- **Note:** Both _Tana Bana_ and _Vachan_ currently use the exact same placeholder couple portrait in the Hero. Before final gallery sign-off, swap one template's hero portrait in `sources.json` so the two flagship invites feel visually distinct side by side.

---

_Waiting for Round 3 shots: full below-the-fold sections (`390` + `1440` + `hi` + colourway preview): Two Threads on Tussar Ivory, Our Weave, Celebrations Itinerary, Countdown, Travel, Gallery, RSVP & Confirmation Card, Closing Fold._
