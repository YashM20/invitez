# Home (`/`) — rebuild spec

Sources: `raw/page.html` (SSR), `raw/page.rendered*.html`, `raw/_extract.json` (computed styles, sticky/fixed elements, text blocks), `raw/appear-animations.json` (Framer SSR appear data), `raw/animations-from-source.json` + `../_tech/js/sources/_page_home.js` (the page's original Framer-generated React source, recovered from the public source map), `screenshots/{mobile,desktop}-contact-sheet.jpg`, `screenshots/interactions/`.
Page height: **9,852 px desktop (1440)**, **16,908 px mobile (390)**. Framer route id `NU5gDu6ml`; in-page anchors: `#choose-a-template`, `#hero-ticker`, `#testimonials`.

Global: white page (`#ffffff`), near-black ink (`#000` / `#1c1c1c` / `#1e1e1e`), **Manrope only** (400–800). Max content width ≈ 1300 px (nav rule spans x=70→1370 at 1440). Breakpoints (Framer): Phone `<810`, Tablet `810–1199`, Desktop `1200–1999`, XL `≥2000`.

---

## 0. Navigation bar (shared — see `../_shared/nav-footer.md`)
- Desktop: logo (puzzle-piece mark + "Missingpiece®" wordmark, `_shared/brand/logo-wordmark.png`) at left, x≈88, y≈32; right: black pill **"Choose a template"** (bg `#000`, text `#fff` Manrope 14/600, padding 15×30, radius 60, h≈48) linking `./#choose-a-template`; then a 48 px outlined circle hamburger (1 px black ring, two 2 px lines).
- Under the nav sits the signature **"section line"**: a 1 px black horizontal rule with short vertical ticks at its ends and at the nav item boundaries (component `ZesZMpwC0` "SectionLine"); the same rule-with-ticks reappears above each section as a section label holder.
- Hamburger opens a **vaul bottom-sheet Drawer** (`Drawer_Prod` code component from Framer University; overlay `rgba(0,0,0,.4)`, sheet white, top radius ~40 px, grab handle 48×6 grey pill): "Menu" (Manrope 48/800) + links Home / Templates / Contact / Blog / Terms (Manrope 20, active underlined) + hairline + Instagram / YouTube outline icons. Screenshot: `screenshots/interactions/mobile-menu-open.png`.
- Not sticky; scrolls away (no `position:fixed` elements on the page).

## 1. Hero (`Section 1 (Desktop)` / mobile `Section 1`)
Content (centred):
- eyebrow "Premium" (Manrope 20/400, `#3b3b3b`)
- H1 "Wedding Invitation / Website Templates" — desktop 49 px / 700–800, line-height 1.2, letter-spacing −1.47 px; mobile 36 px / −1.08 px
- sub "Choose a template, customise in 10 minutes / and share it with your guests." (Manrope ~20/400, `#5e5e5e`)
- CTA black pill "Choose a template" (same style as nav CTA, ~228×47).

**3D template carousel** ("Content: Heading + Ticker" → `Carousel`): template cover cards (portrait, radius ~20, soft drop shadow + floor reflection) arranged on a ring and rotated continuously:
- Framer *loop effect*: `rotateY: 0 → -360`, `transition {type:"tween", duration: 50, ease: [0,0,1,1]}` (linear, 50 s per revolution), `repeatType: "loop"`, `pauseOffscreen: true`, `style.transformPerspective: 800`, `transformTemplate: translateY(-50%)`.
- Rebuild: CSS `@keyframes spin { to { transform: translateY(-50%) perspective(800px) rotateY(-360deg) } }` on a `transform-style:preserve-3d` ring; children placed with `rotateY(i*360/n) translateZ(r)`. Pause with IntersectionObserver.
- Desktop ring sits under the CTA (y≈350–850), wider than the viewport; mobile shows the "Phone Ticker Stack" (two large tilted cards, appear `x:-100 → 0`).

Appear animations (from `__framer__appearAnimationsContent`, all `initial.opacity 0.001`):
| appear id | layer | from | transition |
|---|---|---|---|
| `1e873xe` | Section 1 | `y:-20` | spring bounce .2, **dur 1.5**, delay 0 |
| `z7xci9` | Hero Content (phone) | — | spring .2, dur .5, **delay .8** |
| `43q9ix` | Main CTA | — | spring .2, dur 1, **delay .6** |
| `ofgrln` | Desktop Ticker Stack (carousel) | — | spring .2, **dur 2, delay .7** |
| `5mkyeo` | Phone Ticker Stack | `x:-100` | spring .2, dur 2.3 |

Text effects (Framer "Text Effect", trigger `onMount`): effect = `{filter: blur(10px), opacity: .001, y: 10}` → normal;
- per **character**, spring bounce 0, dur 2 (`textEffect`), and per character dur .2 delay .05 (`textEffect5`);
- per **word**, spring bounce 0, dur 1.5 stagger .05 (`textEffect1/2`), and dur .5 with startDelay 0 / .2 (`textEffect3/4`).
Rebuild with Motion `stagger()` over split words/chars: `initial {opacity:0, y:10, filter:"blur(10px)"}` → `animate {opacity:1, y:0, filter:"blur(0px)"}`.

## 2. Template gallery (`Section 2`, anchor `#choose-a-template`)
- Section label chip "New Releases" (outlined, radius 6, Manrope 10–12/500) on the section-line rule.
- H1 "Designed for your BIG day. Easy-to-edit. Effortless to Share." (desktop 30/700 centred, mobile 31/700 left) + H2 "Pick a template. Add your details. Share in minutes" (14/400 `#3b3b3b`).
- "Select Religion" (10/500 `#a6a6a6`) + **category chips** (component `fhpXUQBoX`, variants `Active` = black fill / white text, `Default` = 1 px `#000` outline, radius 999, h≈40, Manrope 14): All · Hindu Weddings · Christian Weddings · Sikh Weddings · Muslim Weddings · South-Indian Weddings · Save the date. Chips are rendered from the **Categories** CMS collection.
  - **Behaviour (verified):** the chips have *no tap handler*. Filtering only happens through the URL query param **`?category-2=<category slug>`** (`useCollectionReferenceQueryParam({collectionId:"D3CY4_EkD", parameterName:"category-2"})`). Slugs: `hindu-weddings`, `updates` (Christian), `sikh-weddings`, `basics` (Muslim), `pro-tips` (South-Indian), `cms` (Save the date). On desktop all chips render "Default" (except All); on phone every chip renders "Active" — a Framer variant-override bug. Results: `raw/../templates/raw/interactions-category-query-param.json`.
  - Rebuild: make chips real `<a href="?category=hindu">` / buttons with client filtering and a correct active state.
- **Card grid** — CMS list over **Templates** collection LEFT JOIN Categories, `where category == param OR param == null`, **paginated "Load More"** (`useLoadMorePaginatedQuery`): page size **9 desktop, 8 phone, 6 tablet** on home (9/9/4 on `/templates`). Measured: desktop shows 9 (3×3; Mountain → Raabta 2) then Load More appends the remaining 5 (Whimsical, Raabta, Beach, Thalassa, Save the date (City 2)) and the button hides. Load More button = component `S43i7qjBK` (variants Default / **Loading** (conic spinner) / Hidden), white pill with 1 px border + inset shadow `rgb(99,99,99) 0 1px 5px inset`.
- **Card** (`DqRM4fSK8` "Product card", variants Desktop / Tablet / Phone and `- 1999` variants for the ₹1999 save-the-date):
  - device mock: desktop = MacBook frame (`Macbook` image layer) showing `Cover - Desktop`; phone = photo of a **hand holding an iPhone** (`Hand and the phone`) showing `Cover - Phone`. Outer frame: 1 px `#000` border, radius 30–40, white.
  - eye icon (circle, top-right) → links the demo (`/demos/<slug>`); whole frame links the product card page.
  - row: template name (Manrope 20/400; mobile 25/600) + black price pill **"INR 3999"** (Manrope 14/600 white on black, radius 30, padding 10) → Razorpay link from CMS.
  - description "Perfect for Hindu weddings — effortless to edit, share. Designed to feel completely yours." (14/400 `#3b3b3b`)
  - category tag: outlined chip, 10–14/500 `#a6a6a6`.
  - Appear: `Product cards` opacity → 1, spring bounce .2, dur 1 (`e0akz0`, `w54xv1`, `1gki3vz`); per-item `117brx3` dur .4.
- Grid: desktop 3 columns × ~350 px cards, gap ≈ 26 px; tablet 2; phone 1 column, each card ≈ 350×650 (phone mock dominates). Covers: `../_shared/assets/cms-covers/*-desktop.png|*-phone.png`.

## 3. Features (`Section 3`)
- Label chip "Features".
- Desktop: two columns. Left column = **sticky** (`top: 50px`) "Main features heading": H1 "The Wedding Invite, Reinvented." (30/700) + H2 "Mobile-first, effortless to share. Costs less than printed cards, but feels far more premium." + black CTA. Right column = 6 rows separated by 1 px `#e8e8e8` rules, each: 3D glossy icon (≈80 px; PNGs in `_shared/assets/images`, layer `IMG_8247 1`), tiny label (10–12/500 grey) and statement (22–24/400 `#1e1e1e`):
  1. Elder-Friendly Design — "No more squinting at tiny-boring whatsapp videos" (magnifier)
  2. Cost — "Cheaper than most WhatsApp and printed invites *" (pink piggy bank)
  3. Pre-Wedding Highlight — "Showcase your shoot like never before" (camera)
  4. Instant Edits — "Any change? Update anything instantly even after sharing" (timer)
  5. Ritual-Ready Templates — "Includes deities and editable mantras (for Hindu wedding invites)" (Ganesha)
  6. Private Event Pages — "Invite different guests to different events" (padlock)
- Mobile: a 2,046 px tall track; each "Feature Combined" card is `position: sticky; top: 200px` so cards stack over each other as you scroll (card-stack effect); heading sticky at `top: 50px`. Rebuild: CSS sticky stack — no JS needed.

## 4. How it works (`Section 4`, component `JXklGs1jr` "How to 1")
- H1 "Create a Stunning Wedding Invite Website in 10 Minutes" (30/700) + H2 "Easily change everything — text, photos, layout, colors — and make your love story the star."
- 3 cards (1 px black border, radius ~20, white, ≈340×520): media on top, then H3 step (14/800) + H4 copy (20/400):
  1. "1 - Choose a template" / "Choose a design that fits your wedding aesthetics" — **autoplay muted loop video** of a phone scrolling a demo (`GyLSa7KwGWvtKooDkbMKCh1x68.mp4`), flanked by tilted phone images.
  2. "2 - Customise & Publish" / "Add your story, event details, hit publish." — video `paAQ2aBdPcVzJKxQPEovuHhBc04.mp4` of the Framer editor (black "Edit" tag).
  3. "3 - Share anywhere" / "Share your invite with friends and family" — WhatsApp chat mock ("Hey, is your wedding date finalised?" … "Bought a template from missingpieceinvites.com").
- CTA "Choose a template" (centred). Videos: `<video autoplay muted loop playsinline preload=auto object-fit:cover>` (Framer `Video` component).

## 5. Comparison table (`Section 5`, component `TJkxi9qG5`)
- H1 "What Cards and Video Invites Can’t Do (But These Templates Can)" + H2 "See how your invite can go from one-time share to a lasting experience — without extra cost or hassle."
- 4 columns: (row label with icon) · Printed Cards · Whatsapp Videos · **Missingpiece logo**. Rows: ₹ Cost (High / Moderate / **Low**), ✎ Customization (Limited / Hard / **Easy**), ◉ Interactivity (Static / View-only / **Responsive**), ↻ Updating (Impossible / Difficult / **Instant**). Last column bold black; others `#5e5e5e`. Rows separated by 1 px light rules. Mobile labels shorten (Editing / Touch / Interactive).
- CTA.

## 6. Testimonials (`Section 6`, anchor `#testimonials`)
- Label chip "Testimonials"; H1 "Don’t Take Our Word for It — Here’s What Real Couples Are Saying"; H2 "One link. Endless compliments."
- **Ticker / marquee** (`Ticker` code component): `direction:"left"`, `speed: 50` (px/s), `gap: 10`, `padding: 10`, `hoverFactor: 1` (no slow-down on hover), `fadeOptions.fadeContent:false`. Track measured 5,981 px wide at 1440 (4,013 at 390), height 550.
- Card `Kfko2SHhJ` "Testimonial card" 280×523, radius ~30, full-bleed couple photo (holding a phone showing their invite) with dark bottom gradient, white quote (Manrope ~17/600) + names. Card images: `assets/images/*` (e.g. `mIfP03UzgOnprLEtDTQ5yFV30Ow.png` "Siddharth & Shreya"). Source has 7 cards with quotes such as "We ditched the boring video invite— and our guests couldn’t stop sharing ours" (Siddharth & Shreya), "Our parents wanted traditional. We wanted modern. This gave us both." (Angad & Guneet), "…easier than ordering food on Zomato." (Varun & Tanya)… (all in `_page_home.js`).
- Rebuild: CSS marquee (`@keyframes` translateX(-50%) on duplicated list, duration = trackWidth/50 s) or Motion `useAnimationFrame`.

## 7. FAQ + Instagram CTA + footer (`Section 7`)
- H1 "Questions ? Answers." (30/700).
- **Accordion** (`WCpNorLVw`, variants Closed/Open): 24 rows, each "+" icon + question (Manrope 15/500), 1 px bottom border, answer hidden at `opacity:0` + collapsed height in the DOM (answers are in the SSR HTML — full text in `content.md`). Width ≈ 470 px centred. Below: black pill "Any other question? Email Us" → `mailto:hello@missingpiecedesign.com` (note: different domain from the site email).
- **Instagram CTA** card (≈320×270, radius 23): `AnimatedGradientBackground` WebGL shader (`preset:"Mist"`, colors `#cfcfcf / #000 / #fff`, `shape:"Checks"`, `speed:36`, `distortion:12`, `swirl:80`, `swirlIterations:10`, `softness:100`, `proportion:35`) behind "Follow us on Instagram" / "Be the first to see our new launches and features" / black "Follow" pill → instagram.com/missingpieceinvites. (On `/templates` and `/about-page` this slot is the email **Subscribe** form instead.)
- Footer — see `../_shared/nav-footer.md`.

## Hover / interaction notes
- Hover probe (30 links/buttons, 1440 px) found **no computed-style hover changes** on CTAs, cards or links — the site is essentially hover-free; the only motion is appear effects, the carousel loop, the ticker and sticky stacking.
- Smooth scrolling: the marketing pages do **not** load `SmoothScroll_Prod` (Lenis) — only demos do.
- **Right-click is disabled site-wide**: the footer component (`pHRKi0e8z` "Main Footer") is wrapped in the `withoutRightClick` code override, which adds a `document` `contextmenu` → `preventDefault()` listener on mount (cheap image-protection; skip in the rebuild).

## Assets
- Page-specific: `assets/images/` (testimonial photos, step-card images), `assets/video/` (2 step videos + 3 others); shared covers/devices/icons in `../_shared/assets/`; fonts `../_shared/fonts/` (Manrope woff2 subsets, Framer emits every unicode-range subset — only latin + latin-ext needed).
- Manifest: `assets-manifest.json` (url, local_path, bytes, used_on, context).
