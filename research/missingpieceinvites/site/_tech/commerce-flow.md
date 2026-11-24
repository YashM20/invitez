# Commerce & delivery flow — Missing Piece

Evidence: page captures in `../*/content.md`, product-card + demo captures by Agents A/B (`../../templates/<slug>/`), Razorpay captures in `razorpay/` (no payment made), FAQ/terms/refund text, Framer source (`js/sources/`), Wayback snapshots (`../../business/wayback/`). Anything not directly observed is marked **(unverified)**.

## TL;DR
Missing Piece sells **Framer project templates**, not a hosted SaaS. You pay a fixed amount on a **Razorpay Payment Page**; you're emailed a **Framer "Remix"/"Template" link + an 8-minute tutorial video**; you duplicate the project into your *own free Framer account*, edit names/events/photos/music yourself in the Framer editor (laptop), and **publish it yourself** to a free `*.framer.website` subdomain (or your own domain on a paid Framer plan). RSVP is a WhatsApp deep link you point at your own number. Missing Piece does **no editing, no hosting, no refunds**.

## 1. Journey map
```
Instagram (@missingpieceinvites, ~33K, Meta ads tracked via PixelFlow pixel/CAPI)
  └─► missingpieceinvites.com  (home / /templates — gallery of 14 templates, INR 3999 pills)
        ├─► eye icon  ► /demos/<slug>       full live template with demo couple data,
        │                                    full-page "Missingpiece®" watermark overlay (fades in ~1.5 s)
        │                                    + fixed "Buy Now | INR 3999" pill  ──┐
        ├─► card      ► /product-cards/product-card-<slug>                         │
        │               device mock, "Demo" button, "Things included" list,        │
        │               comparison table, FAQ, buy box (hidden ₹5999 layer)  ──────┤
        └─► "INR 3999" pill ───────────────────────────────────────────────────────┤
                                                                                     ▼
                       https://rzp.io/rzp/<code>  ──302──►  https://pages.razorpay.com/<code>
                       (Razorpay Payment Page: name, email, phone, city → UPI/cards/netbanking)
                                                                                     ▼
                       Email (manual or Razorpay-triggered — unverified) with
                       "Template"/"Remix" link + tutorial video link
                                                                                     ▼
                       Buyer signs up to Framer (free) → template duplicated into their workspace
                       → edits text/images/events/map links/WhatsApp number/music (.mp3)
                       → Publish → https://<chosen-name>.framer.website  (e.g. "anshwedsneha.framer.website")
                       → share link on WhatsApp; edit & re-publish any time (same URL)
```

## 2. Prices & checkout links (all 14 Razorpay Payment Pages, fetched read-only)
`razorpay/payment-pages.tsv`, raw HTML in `razorpay/raw/`, rendered City page + screenshots `razorpay/city-*.png`, `razorpay/city.json`.

| template | short link | payment page | Razorpay payment-link id | amount (₹) |
|---|---|---|---|---|
| City | rzp.io/rzp/city | pages.razorpay.com/city | pl_RKazLLl7805pZk | **3,999.01** |
| Beach | rzp.io/rzp/beach | …/beach | pl_RKb4kBvsLkxNZg | 3,999.02 |
| Mountain | rzp.io/rzp/mountain | …/mountain | pl_RKbBRz7sX2h4Om | 3,999.03 |
| Laavan | rzp.io/rzp/laavan | …/laavan | pl_RtRoBWg4kveFfP | 3,999.04 |
| Whimsical | rzp.io/rzp/whimsical | …/whimsical | pl_RxoVKmrwdrtpSY | 3,999.05 |
| Raabta | rzp.io/rzp/raabta | …/raabta | pl_S5evSXJdaC21Xe | 3,999.06 |
| City 2 | rzp.io/rzp/city2 | …/city2 | pl_S9k7PUT7iZbmyZ | 3,999.07 |
| Meenaya | rzp.io/rzp/meenaaya | …/meenaaya | pl_SFd45072scT5CC | 3,999.08 |
| Thalassa | rzp.io/rzp/thalassa | …/thalassa | pl_SYyxaZluND7sHA | 3,999.09 |
| Raabta 2 | rzp.io/rzp/raabta2 | …/raabta2 | pl_SvA1dvOWyEVb3i | 3,999.11 |
| City 3 | rzp.io/rzp/city3 | …/city3 | pl_Sss8liL0XUSfmU | 3,999.12 |
| Meenaya 2 | rzp.io/rzp/meenaya2 | …/meenaya2 | pl_T4biF7wW8QjRpT | 3,999.13 |
| Ayodhya | rzp.io/rzp/ayodhyaa | …/ayodhyaa | pl_Tm9I4M4HKxdfqa | 3,999.14 |
| Save the date (City 2) | rzp.io/rzp/savethedatecity2 | …/savethedatecity2 | pl_SHYpBdd0uc0xz5 | **1,999.01** |

Observations
- **Unique paise per template** (₹3,999.01 … .14) — a cheap trick to tell which template was bought from the bare payment amount (bank/UPI statements), since the Payment Page has no product selector. The suffix also gives the **launch order**: City → Beach → Mountain → Laavan → Whimsical → Raabta → City 2 → Meenaya → Thalassa → (.10 missing — a retired page?) → Raabta 2 → City 3 → Meenaya 2 → Ayodhya.
- All pages share merchant/account id `RGty1iRq0Gvl78`, `status: active`, no expiry, `min_amount: null` (fixed amount), merchant display name "missingpieceinvites.com", puzzle logo.
- Old link still in a component: `rzp.io/rzp/6MnpN6uq` (generic "Buy Now" pill on an earlier product-card design).
- **Displayed price:** marketing text "INR 3999" / "INR 1999". Product-card/buy components contain a hidden variant layer **"₹ 5999"** (anchor/strike price, not shown) and a **GeoPricing** table showing local-currency prices to foreign visitors (IP lookup): US $42–44, GB £31, CA $58, AU $59, AE 152 AED, SA 173 SAR, SG $54, EU €36, … 45 countries (`js/sources/_comp_uPJGykgEo.js`). The May-2026 home snapshot showed "INR 3999 (≈ $43 USD)" via the `GeobasedCurrency` component; Feb-2026 showed "…" (price loaded client-side). Razorpay itself only charges INR on these pages (privacy policy claims "INR + USD").

### What the Razorpay page asks for (City, observed — form not submitted)
| field | type | required |
|---|---|---|
| Amount | fixed ₹3,999.01 (read-only) | – |
| First Name | text `first_name` | yes |
| Last Name | text `last_name` | yes |
| Email | text `email` | yes |
| Phone | country-code select (default IN +91) + tel → hidden `phone` | yes |
| City | text `city` | yes |
Button "Buy ₹ 3,999.01"; methods UPI / Visa / Mastercard / RuPay / net-banking. Left column: title "City - Wedding Invite Template", description "Perfect for city weddings—easy to edit and share.", **Contact Us: hello@missingpieceinvites.com, +91 95993 86003**, and Terms naming the legal owner **"Blue Beryl Enterprise"**, Copyright Act 1957 / IT Act 2000, courts of **Delhi**. "Merchant's business policies" → `merchant.razorpay.com/policy/RGty3bjJOQllRJ` (JS app, did not render headless).
**Nothing about the wedding (names, dates) is collected at checkout** — because the buyer does the customisation.

## 3. After payment — how the couple "sends their details"
They don't. Per FAQ/terms (verbatim in `../home/content.md`, `../terms/content.md`):
- "After you buy a template, you’ll get a **‘Remix’ link by email**. Click it to open the template in Framer. Sign up for a free account, and the template will be added to your workspace—ready to customize." (desktop FAQ; mobile copy says "'Template' link with a tutorial").
- "We provide an **8 minute+ tutorial video**… Click the template link in your email after purchase—Then click on the tutorial video link… Sign up, add your photos and text, and hit publish." (Tutorials are presumably unlisted YouTube videos — the public channel @MissingPieceInvites has only 2 videos; an older `@MissingPieceTutorials` channel is gone.)
- "You can purchase the template from any device and **edit it on laptop**" (Framer editor is desktop-only).
- Terms §4 **"No Editing Service — Missing Piece does not edit templates on behalf of buyers under any circumstances."** "Do you make custom invites? — No."
- Structural changes beyond the tutorial = "custom request", may incur a fee "payable via a separate custom payment link"; support is "limited, best-effort"; they may refuse to repair heavily edited copies.
- Delivery mechanism of the email (Razorpay webhook → automation vs. manual send) is **unverified**. Framer's remix links normally look like `https://framer.com/projects/new?duplicate=<id>` / `framer.link/<code>` **(unverified for this seller)** — a remix link lets anyone with the link duplicate the project, so the link itself is the product.

## 4. Delivery / hosting of the final invite
- Hosted **on the buyer's own Framer account**: free plan → `https://<name>.framer.website` (FAQ example `anshwedsneha.framer.website`); custom `.com` optional (buyer pays domain + Framer site plan). Missing Piece's terms §7: free-plan **bandwidth limits** apply; if exceeded for two consecutive months Framer may force a paid upgrade — cost borne by the buyer.
- The templates ship with the `withoutFramerUI` / `withoutFramerBadge` code overrides, which hide the "Made in Framer" badge that free-plan sites normally show, and `withoutRightClick`.
- Template demo chrome (watermark overlay, Buy pill) is removed in the purchased copy (A/B analysis).
- Edits after sharing: change in Framer → Publish → same URL updates for everyone ("no need to re-share").
- **RSVP:** `https://wa.me/91XXXXXXXXXX` deep link in every demo (buyer replaces the number); product card also mentions **Google Forms** as an option. Maps: Google Maps links per event (`maps.app.goo.gl/...`). Instagram link. Music: buyer uploads any .mp3 (terms: no autoplay, copyright is the buyer's responsibility). "Private event pages": duplicate pages per guest group (separate URLs) rather than auth.

### Live customer invites — what was found
- Web searches (`site:framer.website` + weds/Mehendi/Haldi/Rambagh, "© Missing Piece 2025", etc.) found **no indexed customer invites** — expected: Framer free sites are often `noindex`ed by users and the URLs are shared privately on WhatsApp.
- `https://defiant-pages-612500.framer.app/` — a published copy of the **City** template on Framer's random staging domain (separate project id `6aqd5SlnQ96fRAZbdiF5Wz`; demo couple data, link typo `missingpiecevites.com`). This is exactly what a freshly remixed+published template looks like before a custom subdomain is chosen. Saved in `related-sites/`.
- `missingpieceinvites.chaak.in/index.html` (search-indexed, now 404, Hostinger) and `shivamsapna.untitledagency.in/templates` (search-indexed title "Wedding Invitation Templates Collection", now unreachable; `untitledagency.in` is a Delhi/Noida brand agency) — copies of the Missing Piece site on third-party domains. Relationship unknown (clone, agency staging, or customer) **(unverified)**.
- URL patterns to expect: `https://<couple>.framer.website`, `https://<random-words-######>.framer.app`, custom domains.

## 5. Refunds, licence, support (verbatim summaries)
- **Refund policy** (`../refund-policy/content.md`): "Our templates are delivered as instantly downloadable digital products, all sales are final… INR, USD, or any other currency. Once access to a template has been provided, we do not offer refunds, cancellations, or exchanges." Wrong template bought by mistake → no exchange.
- **Licence** (terms §1): personal end-use only; no modifying illustrations, removing branding/copyright marks, resale, white-labelling, client use. "Purchasing a template does not grant ownership." Watermarks / hidden identifiers may be embedded (§8). Pricing comparisons and "10 minutes" claims are disclaimed (§9–10).
- **Privacy** (`../privacy-policy/content.md`): data controller **Blue Beryl Enterprise**; collects name, email, payment info via Razorpay (INR + USD); "Delivery is via email or direct download link"; claims no cookies/trackers (contradicted by GA4 + Contentsquare + Meta pixel); DPDPA 2023 rights; Delhi jurisdiction.

## 6. Contact points
| channel | value | where |
|---|---|---|
| Contact form | Framer Form `78f8c591-9534-4ccc-a0b9-32648462881d` — fields Name, Email, Message (message input is mis-named `Email`) | `/contact-us` |
| Newsletter | Framer Forms `327b0209…` (contact), `f9c29410…` (templates), `b3cba50b…` (about) — field Email | |
| Email | hello@missingpieceinvites.com (footer, Razorpay); hello@missingpiecedesign.com (FAQ "Email Us"; legacy studio domain, DNS now dead); contact@missingpiecedesign.com (2024 studio site) | |
| Phone / WhatsApp | +91 95993 86003 (Razorpay pages only; no WhatsApp widget on the site) | |
| Instagram | @missingpieceinvites (verified, ~33K followers, bio "Wedding invite website templates. Choose a template → Customize → Share. Available worldwide…") | |
| YouTube | @MissingPieceInvites (51 subscribers, 2 videos, joined 21 Jul 2025) | |

## 7. Implications for a personal rebuild
- The whole "product" is (a) the illustrated template design and (b) the no-code editing experience Framer provides. A personal clone needs: a template renderer driven by JSON (`templates/_schema.md`), a simple editor/admin to fill that JSON, static hosting per invite (`/i/<couple-slug>`), WhatsApp RSVP links (or a real RSVP form), and optionally a Razorpay Payment Link/Checkout if you ever sell it — see `../../REBUILD_PLAN.md`.
