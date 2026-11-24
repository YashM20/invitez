# How missingpieceinvites.com is built — Framer runtime teardown

Everything below was read from the public site: SSR HTML, the network log of every page (`../*/raw/network.json`), the downloaded ES-module bundles (`js/framer/*.mjs`, manifest `js/_manifest.json`), **their public source maps** (`js/maps/*.map` — Framer publishes `.map` files with `sourcesContent`, so the original code-component sources and the generated page components are readable: `js/sources/`), and the CMS binary chunks (`js/cms/*.framercms`, decoded to JSON).

## 1. Platform facts
| item | value |
|---|---|
| Builder / host | **Framer** (published site; `<meta name="generator" content="Framer 559aa4d">`, response header `Server: Framer/3e471b4`) |
| Framer project / site id | `3bR6R2YrHoycodLqL6z8ep` (bundles at `framerusercontent.com/sites/3bR6R2YrHoycodLqL6z8ep/`) |
| Framer events / analytics id | `b59e07eabc4895e072e22a0c6fed670cfb9b89108aaee0defa6398c5d1f028e0` |
| Edge | `Server-Timing: region=ap-south-1 (Mumbai), cache=cached, ssg-status=optimized` — statically pre-rendered pages, `Cache-Control: public, max-age=0, must-revalidate`, HSTS 1 year |
| Domain | `www.missingpieceinvites.com` (apex 308 → www) |
| Locale | single locale `en-US` (`default`) |
| Search | Framer site search index `searchIndex-ak9BdwkbSkrp.json` (no search UI is exposed) |
| robots | allow all; `sitemap.xml` lists 37 URLs |
| Staging / old copy | `defiant-pages-612500.framer.app` — a *different* Framer project (`6aqd5SlnQ96fRAZbdiF5Wz`) titled "Missing Piece: Website Wedding Invite Templates" that renders the **City** demo as its home (contains link typo `missingpiecevites.com`). It is what a remixed/published template looks like on a free `*.framer.app` domain. Saved: `related-sites/`. |

## 2. Rendering pipeline (what Framer emits)
1. **SSR HTML** per route (~0.5–0.9 MB each): fully rendered DOM for *every* breakpoint at once — elements for other breakpoints carry `ssr-variant hidden-<hash>` classes and are hidden by media-query CSS; `@font-face` for every Google-font unicode subset (~100 per page).
2. `<script type="framer/appear" id="__framer__appearAnimationsContent">` — JSON map `{appearId: {default|<breakpointHash>: {initial, animate{…transition}}}}` and `__framer__breakpoints` (`[{hash, mediaQuery}]`). An inline **`animator`** script (a tiny WAAPI engine that converts springs to CSS `linear()` easings) runs these *before hydration* on elements with `data-framer-appear-id`, so the first paint animates without React.
3. `script_main.<hash>.mjs` (module, `fetchpriority=low`) hydrates React 18 + Framer runtime (`framer.<hash>.mjs` ≈ Framer library, `motion.<hash>.mjs` = framer-motion, `react.<hash>.mjs`), with `framerHydrateV2` data on `#main` (routeId, breakpoints, collectionItemId).
4. Each route lazy-loads its page module (generated React component) + shared canvas-component chunks.
5. `<script type="framer/handover" id="__framer__handoverData">` carries CMS query results used during SSR so hydration doesn't refetch.

## 3. Routing (from `script_main`, 37 routes, all static)
- `/` (NU5gDu6ml), `/templates` (ftliO5er3), `/about-page` (HR6aM93Mr), `/contact-us` (FEC8Goujq), `/blogs/blog` (YCW0Lr1jy), 2 blog posts (L3bk35IcK, cJacBuqBZ), `/privacy-policy` (ZA56ODscC), `/terms` (yWsprztqQ), `/refund-policy` (CiiiQJ7Ve).
- **15 demo pages** `/demos/<slug>`: ayodhya, city, city-2, city-3, raabta, raabta-2, mountain, beach, laavan, whimsical, meenaya, meenaya-2, thalassa, savethedate-city2 (+ Wayback shows an older `/demos/mountains`).
- **14 product-card pages** `/product-cards/product-card-<slug>` (until ~Mar 2026 they lived at root: `/product-card-city`, … — see Wayback list in `../../business/company.md`).
- Every demo/product page is a **hand-built standalone Framer page** (not a CMS detail template). The demo pages' `elements` map exposes their scroll anchors: `invite`, `location`, `location-1`, `rsvp`, `bride-and-groom(-1)`, `meet-the-couple`, `things-to-know`, `instagram`, `footer`, `lantern-1…12`, `section-1`.
- Unknown paths → Framer's stock 404 ("Page Not Found | Framer", `../404/`) — no custom 404.
- Framer link handling: inline script rewrites in-page `a[href^="/"]` for client-side routing and preserves `framer_variant` query params.

## 4. CMS collections (decoded — `js/cms/`)
### Templates (`XFFL57Iyr`, id `e7595674-31e0-4014-800c-71e781908727`, 14 items)
| field id | title | type |
|---|---|---|
| `mORK5SnIb` | Name | String |
| `d0plEOKPR` | Price | String (`"INR 3999"`, `"INR 1999"`) |
| `I7cGDpA02` | Category | CollectionReference → Categories |
| `CD6YNSZ3Y` | Religion | String (duplicate of category title, e.g. "South Indian Weddings") |
| `Q9wbv37Q9` | Description | String |
| `KvYAAG9Fm` | Razorpay | Link (`https://rzp.io/rzp/<code>`) |
| `ex4E1R5qS` | Product card | Link (`{webPageId}` → `/product-cards/…`) |
| `gfIA_LzdF` | Demo | Link (`{webPageId}` → `/demos/…`) |
| `lfcblmiwM` | Cover - Desktop | ResponsiveImage (MacBook-screen cover) |
| `Q2ljTZDAU` | Cover - Phone | ResponsiveImage (phone-screen cover) |
| `IEUcfl7bz` | Slug | String |
| + `createdAt`, `updatedAt`, `previousItemId`, `nextItemId` | | |

All 14 items were (re)created 2026-02-25. Full decoded rows incl. resolved demo/product paths and downloaded covers: `js/cms/templates-collection.resolved.json`, images in `../_shared/assets/cms-covers/`.

### Categories (`D3CY4_EkD`, 6 items): Title + Slug
Hindu Weddings `hindu-weddings` · Christian Weddings `updates` · Sikh Weddings `sikh-weddings` · Muslim Weddings `basics` · South-Indian Weddings `pro-tips` · Save the date `cms`. (Slugs inherited from a blog-template category collection.)

### Reconstructed schema for a rebuild
```ts
type Category = { id: string; title: string; slug: string };
type Template = {
  slug: string; name: string; priceInr: number; compareAtInr?: number /* hidden ₹5999 layer */;
  categoryId: string; description: string;
  checkoutUrl: string;            // Razorpay payment page
  demoPath: string; productCardPath: string;
  coverDesktop: Image; coverPhone: Image;
};
```
Queries used: `Templates LEFT JOIN Categories WHERE (param IS NULL OR category.id == param)`, paginated with `useLoadMorePaginatedQuery(query, pageSize)`; filter param from `useCollectionReferenceQueryParam({collectionId:"D3CY4_EkD", parameterName:"category-2"})` → URL `?category-2=<slug>`. Chips are not wired to it (see `../templates/rebuild-spec.md`).
Data format: `.framercms` = big-endian binary (uint32 item count; per item uint16 field count; field = uint32-length UTF-8 key + uint8 type tag + value; tags 0 null,1 array,2 bool,3 color,4 date(int64 ms),5 enum,6 file,7 link(JSON),8 float64,9 object,10 responsive image(JSON),11 rich text,12 string,13 vector item) fetched with HTTP `range=` batches. Decoder used: `C:SERSINTEGR~1APPDATAocaltempaudedaf0527b5e58a809xe65a8d-cbe7-488a-8b28-de7858673d8cscratchpadgentcsdecode.py` (≈40 lines of python, reproducible from the format above).

## 5. Breakpoints
`(max-width: 809.98px)` Phone · `(810–1199.98px)` Tablet · `(1200–1999.98px)` Desktop · `(min-width: 2000px)` Extra-large. Some components use their own `(810–1093.98)` / `(≥1094)` split. Layouts are authored per breakpoint (separate Phone/Desktop frames, e.g. `Section 1 (Desktop)` vs `Section 1`, `Event Card - Desktop` vs `Event Card - Phone`).

## 6. Animation system
| Framer feature | how it appears in the output | values seen |
|---|---|---|
| **Appear effect** (on load / in view) | `data-framer-appear-id` + JSON in `__framer__appearAnimationsContent`, executed by inline `animator` (WAAPI) then framer-motion `withOptimizedAppearEffect` | marketing: opacity .001→1 springs (bounce .2, dur .4–2.3, delays .6–.8), `y:-20`, `x:-100`. Demos: dominant `y: 400 → 0`, spring bounce 0, **duration 5.2–5.6 s** (slow "rising" illustrations), see templates' `analysis.md` |
| **Text effects** | `textEffect = {effect:{filter:"blur(10px)",opacity:.001,y:10}, tokenization:"character"\|"word", trigger:"onMount", type:"appear"}` | char dur 2 s / .2 s; words dur 1.5 s stagger .05, .5 s with startDelay .2 |
| **Loop effect** | `__framer__loop`, `__framer__loopTransition`, `loopRepeatType:"loop"`, `loopPauseOffscreen` | home 3D carousel `rotateY -360`, tween 50 s linear, perspective 800 |
| **Scroll/sticky** | plain CSS `position: sticky` frames | home features: heading `top:50px`; mobile card stack `top:200px`; demos: 12 sticky frames (illustration layers pinned while text scrolls) |
| **Variants / hover** | `humanReadableVariantMap` per component; Framer `whileHover` not used on marketing pages (hover probe found no changes) | accordion Closed/Open, chips Active/Default, Load More Default/Loading/Hidden |
| **Smooth scroll** | `SmoothScroll_Prod` code component (Lenis 1.1.9) — **demo pages only** | `new Lenis({duration: intensity/10})`, intensity 10–30 → 1–3 s |

## 7. Code components (custom React in the project) — sources in `js/sources/`
| component | file | origin | what it does | props seen | where |
|---|---|---|---|---|---|
| `SmoothScroll` | `SmoothScroll_Prod.js` | Framer University (frameruni) | Lenis smooth scroll; stops when `[data-frameruni-stop-scroll]` exists or `html{overflow:hidden}`; marks `overflow:auto` elements `data-lenis-prevent`; handles in-page anchor links | `intensity` (10/17/20/30) | demos |
| `Drawer` | `Drawer_Prod.js` + `Bundle.js` (vaul) | Framer University | bottom-sheet menu | overlay `rgba(0,0,0,.4)`, handle 48×6 | nav menu, all pages |
| `Ticker` | `Ticker.js` | Framer official | infinite marquee of slot children | speed 50, gap 10, direction left, hoverFactor 1 | testimonials |
| `AnimatedGradientBackground` | `AnimatedLiquidBackground_Prod.js` + `shader_mount.js`, `warp.js` (paper-design shaders) | Framer University | WebGL "warp" liquid gradient | presets Mist (speed 36) / Pulse (speed 8), shape Checks, distortion 12, swirl 80 | IG / subscribe cards |
| `SlideShow` | `SlideShow.js` | Framer official | carousel with drag, autoplay, arrows, dots, 3D effects | (see A/B gallery_settings) | demo galleries ("Meet the bride & groom") |
| `Audio` | `Audio.js` (+ `Slider.js`, `time.js`) | Framer official | `<audio>` player w/ play/pause, `pauseOnExit` | src File (.mp3), loop | demo music toggle |
| `CountdownTimer` | `Countdown.js` | Framer official | days:hours:min:sec to a date; zeros after the date | `date`, `pickTime` (UTC hour), labels | demo footers |
| `Video` | `Video.js` | Framer official | `<video>` autoplay muted loop | | home "How it works" |
| `ParticlesBackground` | `ParticlesBackground_1.js` | custom/AI-made | canvas of falling, rotating **rose-petal sprites** (`0TbeToJpZ0axXLhIwO9c4AInc8.png`) | particleCount 50, speed, rotationSpeed .2, fadeDuration 2 | City 3 demo |
| `GeoPricing` | `GeoPricing.js` | custom | IP-geolocates (api.country.is / get.geojs.io) and shows a per-country price from a CSV table | `countryMode:"auto"`, table `IN 3999 INR, US 42/44 USD, GB 31 GBP, AE 152 AED, …` (45 countries) | buy box/pill components (`uPJGykgEo`, `Eqp24mpEm`) |
| `GeobasedCurrency` | `Location_Currency.js` | SegmentUI v1.1 | ipwho.is → restcountries → open.er-api conversion of `amount` from base currency | amount 3999, base INR | "(≈ $43 USD)" line seen in May-2026 snapshot |

**Code overrides (HOCs)**
- `withoutFramerUI` (`Combined.js`, `Combines.js`) and `withoutFramerBadge` (`Badge.js`): inject CSS `#__framer-badge-container, #__framer-editorbar… {display:none!important}` — hides the "Made in Framer" badge (buyers on free Framer plans would otherwise show it) and the editor bar. Applied in demo pages, so **every remixed copy inherits the badge-hiding override**.
- `withoutRightClick` (`no_Right_click_save.js`): `document.addEventListener("contextmenu", e => e.preventDefault())` — on the footer (marketing) and demos.

**Canvas components (designed in Framer, generated code)** — readable in `js/sources/_comp_*.js`: `DqRM4fSK8` product card (variants Desktop/Tablet/Phone/–1999/Beach), `fhpXUQBoX` category tab, `S43i7qjBK` Load More (Default/Loading/Hidden), `JXklGs1jr` how-to card, `WCpNorLVw` accordion, `TJkxi9qG5` comparison table, `Kfko2SHhJ` testimonial card, `HYEJo7hq0` nav bar, `pHRKi0e8z` footer, `enDRnjdQs` footer CTA ("Couple ad", has unused "Phone - Discount Button" variant), `uPJGykgEo` buy box ("Desktop Buy Box", "Floating button", "Buy - Beach/Mountains", contains hidden "₹ 5999" layer, old template names "Himalaya"/"Mountains"), `Eqp24mpEm` "Buy Now" product-card pill (old Razorpay link `rzp.io/rzp/6MnpN6uq`).

## 8. Forms
Native Framer Forms (`<form data-framer-form method=post>`), posted by JS to Framer's form API; submissions go to the Framer dashboard/email:
| page | form | endpoint | fields |
|---|---|---|---|
| `/contact-us` | contact | `https://api.framer.com/forms/v1/forms/78f8c591-9534-4ccc-a0b9-32648462881d/submit` | `Name` (text), `Email` (email), *message textarea also named `Email`* (bug — the message overwrites/duplicates the email field) |
| `/contact-us` | subscribe | `…/forms/327b0209-da17-4ab8-9e5f-b5dc39d200cf/submit` | `Email` |
| `/templates` | subscribe | `…/forms/f9c29410-7a50-452f-8873-d06ded93f0b4/submit` | `Email` |
| `/about-page` | subscribe | `…/forms/b3cba50b-27a2-47e1-8412-8fafc4cf04b2/submit` | `Email` |
All forms include Framer's hidden honeypot inputs (`website, company, message, subject, title, description, feedback, notes, details, remarks, comments`). No form was submitted during research.

## 9. Third-party scripts / tracking (every marketing page)
| script | id | purpose |
|---|---|---|
| Google Analytics 4 — `googletagmanager.com/gtag/js?id=G-VCMPQ02N6E` | `G-VCMPQ02N6E` | page analytics |
| **Contentsquare** UXA — `t.contentsquare.net/uxa/ce8a8d35ab051.js` (+ `1300144-…js`) | tag `ce8a8d35ab051` | session replay / heatmaps |
| **Framer Analytics** — `events.framer.com/script?v=2` `data-fid=b59e07…` | | Framer built-in analytics + pageview events |
| **PixelFlow** — `slrgkgulru.pixelflow.so/pfm.js`, events to `api.pixelflow.so/event` (apiKey `784f02f4…`, siteId = Framer fid) | | Meta (Facebook) Pixel + Conversions API proxy — i.e. Meta ads attribution |
| Framer editor bar loader (`framer.com/edit/init.mjs`) | only if `localStorage.__framer_force_showing_editorbar_since` | owner editing |
No chat widget, no WhatsApp widget, no Hotjar/Clarity. (The privacy policy nevertheless says "We do not collect cookies, trackers…".)

## 10. Assets / CDN
- Images: `framerusercontent.com/images/<id>.<ext>?scale-down-to=512|1024|2048&width=&height=` — originals obtained by stripping the query. Mostly **PNG** (covers 0.5–4 MB each!) — no AVIF/WebP originals.
- Videos: `framerusercontent.com/assets/<id>.mp4`; fonts: `framerusercontent.com/assets/…woff2` mirrors of Google Fonts + `fonts.gstatic.com`.
- Template demos add audio (`.mp3`) and very large PNG illustration layers (see each `templates/<slug>/assets-manifest.json`).

## 11. Files in `_tech/js/`
`framer/` 83 site modules (every module seen in any marketing-page or template network log) · `third-party/` GA, Contentsquare, Framer events, PixelFlow, editor bar · `maps/` 61 source maps · `sources/` extracted readable sources (code components, `_page_home.js`, `_page_templates.js`, `_page_about.js`, `_page_contact.js`, `_comp_*.js`) · `cms/` raw `.framercms` chunks + decoded JSON · `_manifest.json` (url → local file, which pages loaded it).
