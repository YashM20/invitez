# Templates (`/templates`) — rebuild spec

Sources: `raw/*`, `raw/interactions-filters.json`, `raw/interactions-category-query-param.json`, `raw/animations-from-source.json`, `../_tech/js/sources/_page_templates.js` (original Framer page source from the source map), contact sheets in `screenshots/`, filter/Load More frames in `screenshots/interactions/`.
Height: **8,971 px desktop**, **16,847 px mobile**. Framer route id `ftliO5er3`; anchor `#choose-a-template`. Title "Wedding Invitation Templates Collection – Missing Piece".

The page is the home page **minus the hero** (it reuses the same section components), so for every section's detail see `../home/rebuild-spec.md`. Differences and the gallery behaviour are documented here.

## Section order
| # | Section | Desktop y | Mobile y | Notes |
|---|---|---|---|---|
| 0 | Nav bar + section-line rule | 0–92 | 0–110 | identical to home; CTA "Choose a template" → `./#choose-a-template` |
| 1 | Gallery heading | 164–263 | 116–261 | H1 "Designed for your BIG day. Easy-to-edit. Effortless to Share." (30/700 desktop, 31/700 mobile), H2 "Pick a template. Add your details. Share in minutes" |
| 2 | Category chips + card grid + Load More | 295–1,708 | 292–7,047 | see below |
| 3 | Features (sticky heading / sticky card stack) | 1,901–3,300 | 7,290–9,537 | same as home §3 |
| 4 | How it works (3 cards, 2 videos) | 3,530–4,318 | 9,659–11,551 | same as home §4 |
| 5 | Comparison table | 4,533–5,338 | 11,698–12,442 | same as home §5 |
| 6 | Testimonials ticker | 5,503–6,504 | 12,628–13,576 | Ticker speed 50, gap 10, left |
| 7 | FAQ accordion (24 Q) | 6,686–8,032 | 13,762–15,224 | same as home |
| 8 | **Subscribe section** | 8,074–8,306 | 15,148–15,461 | replaces home's Instagram card |
| 9 | Footer | 8,549–8,900 | 15,645–16,847 | shared |

## Gallery (the important part)
Data: Framer CMS **Templates** collection (14 items) joined to **Categories** (6 items) — full decoded data in `../_tech/js/cms/templates-collection.resolved.json`, schema in `../_tech/framer-runtime.md`.

### Filter chips ("Select Religion")
- Rendered from the Categories collection: **All · Hindu Weddings · Christian Weddings · Sikh Weddings · Muslim Weddings · South-Indian Weddings · Save the date** (component `fhpXUQBoX` "Tab": `Active` = black pill white text; `Default` = white pill, 1 px black border; h 40, radius 999, Manrope 14/400–500, gap ≈ 8, centred & wrapping, 2 rows on desktop).
- **Clicking a chip does nothing** (verified with Playwright: URL and card list unchanged; the chip instances have no link/onTap). Filtering is driven only by the URL query parameter **`?category-2=<category slug>`**:

| URL | Results (desktop) |
|---|---|
| `/templates` | 9 cards + Load More (14 total) |
| `?category-2=hindu-weddings` | Mountain, Ayodhya, City, City 2, City 3, Beach |
| `?category-2=updates` (Christian) | Whimsical, Thalassa |
| `?category-2=sikh-weddings` | Laavan |
| `?category-2=basics` (Muslim) | Raabta 2, Raabta |
| `?category-2=pro-tips` (South-Indian) | Meenaya, Meenaya 2 |
| `?category-2=cms` (Save the date) | Save the date (City 2) |

  (The odd slugs — `updates`, `basics`, `pro-tips`, `cms` — show the Categories collection was repurposed from a blog-template "categories" collection.) Active-state is also broken: on desktop every chip renders `Default`; on phone every chip renders `Active`.
- Rebuild: real buttons (or links `?category=<slug>`), client-side filter on a static JSON, correct `aria-pressed`, and the "All" reset.

### Cards
Same `Product card` component as home (MacBook mock on desktop/tablet, hand-holding-phone mock on phone; eye icon → demo; frame → product card page; black "INR 3999" pill → Razorpay; description; category tag). `Save the date (City 2)` uses the `… - 1999` variants with "INR 1999".
Order = CMS order: Mountain, Ayodhya, City, City 2, City 3, Meenaya, Laavan, Meenaya 2, Raabta 2, | Whimsical, Raabta, Beach, Thalassa, Save the date (City 2).
Grid: desktop 3 columns (card ≈ 350 px wide, MacBook mock ≈ 330×200 inside a 1 px-bordered rounded frame), tablet 2, phone 1 (card ≈ 350×650).

### Load More
- `useLoadMorePaginatedQuery(query, pageSize)`: **page size 9** on desktop & phone, **4 on tablet** (810–1199). One click on desktop loaded the remaining 5 (18→28 anchor count = 9→14 cards) and the button disappeared (variant `Hidden`); while fetching, the button shows the `Loading` variant (conic-gradient spinner). Screenshots `screenshots/interactions/desktop-loadmore-1.png`.
- Button: white pill, 1 px border, subtle inset shadow `rgb(99,99,99) 0 1px 5px inset`, Manrope 14, ≈ 100×40, centred under the grid.
- Rebuild: render the first N, `Load more` reveals the rest (all data is static, so no network needed); animate new cards with the same appear (opacity 0→1, spring bounce .2, 1 s).

### Appear animation
Single appear effect on the page: `Product cards` (`sbhw4e`) `opacity .001 → 1`, spring bounce .2, duration 1, delay 0. Mobile-only `lzmj5o` (hand-and-phone image) opacity → 1, dur .1.

## Subscribe section
- Card (≈ 600×230 desktop) with `AnimatedGradientBackground` WebGL shader **preset "Pulse"** (`color1 #fff`, `color2 #000`, `color3 #fff`, `shape:"Checks"`, `speed: 8`, `distortion: 12`, `swirl: 80`, `swirlIterations: 10`, `softness: 100`, `proportion: 35`, radius 29 px) — a slow grey liquid swirl.
- H1 "Be the first to know when a new template drops" (26/700) + "Stay updated on new template and feature releases." + email input (placeholder "Email address", underline style) + black "Subscribe" pill.
- Native **Framer Form** → `POST https://api.framer.com/forms/v1/forms/f9c29410-7a50-452f-8873-d06ded93f0b4/submit` (field `Email` + Framer's hidden honeypot inputs `website, company, message, subject, title, description, feedback, notes, details, remarks, comments`). Form states success/pending/error/incomplete map to button variants.
- Rebuild: simple form posting to your own endpoint (or Formspree/Resend); a CSS/Canvas gradient instead of the shader.

## Nav / footer
Shared — `../_shared/nav-footer.md`.
