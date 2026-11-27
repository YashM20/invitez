# Customisation & Delivery Workflow Options (DFY vs. Self-Serve vs. Hybrid)

Researched 2026-11-27 for a tiny studio (1–2 people) selling two original animated web wedding-invitation templates (**T1** illustrated, **T2** photo/editorial) at ₹3,999–₹4,999 in India and US$49–$59 for NRI/global buyers.

Aligned with the architecture in [`originals/research/tech/architecture.md`](../tech/architecture.md), [`content-schema.ts`](../tech/content-schema.ts), and [`rsvp-and-delivery.md`](../tech/rsvp-and-delivery.md): each couple's invite is a **per-couple static build** (`couples/<slug>/invite.json` + `photos/` → Cloudflare Pages/Workers static assets), with `?g=<token>` guest-scoped links and Apps Script → Google Sheets (+ WhatsApp `wa.me`) RSVPs.

---

## 1. The Three Operating Models

| Dimension | Model 1: Pure Done-For-You (DFY) | Model 2: Pure Self-Serve Editor | Model 3: Hybrid (Live Preview + Structured Form → Automated Build, Optional Concierge) |
|---|---|---|---|
| **How it works** | Couple fills an intake form or WhatsApp chat; studio hand-authors `invite.json`, crops photos, runs `build:couple`, sends staging link for approval, deploys. | Couple logs into a web studio, edits text/events/photos/music/tokens with a real-time preview, uploads CSV, pays at publish, auto-deploys via CI/Worker. | **Front door:** zero-login "Preview in your names" widget on our marketing page (Saath-style trust hook, client-side only). **Order:** structured intake form (Fillout/Tally) auto-maps to draft `invite.json` + photo folder via webhook/script; studio reviews typography/crops/bilingual copy in 15–20 min and clicks deploy. **Self-serve micro-edits** (typos, guest CSV → link generator, RSVP Sheet) need zero studio touch. |
| **Build effort before ₹1 earned** | **Low (1–2 days):** intake form + `form-to-json` converter script + build CLI. | **High (6–10 weeks):** auth, asset uploader, focal-point cropper, live iframe preview, bilingual form UI, payment webhook, CI deploy queue, rollback/error UI. | **Low–Medium (3–5 days):** zero-login name-preview widget on demo + intake form → JSON generator + standalone client-side Guest Link Generator + Google Sheet RSVP template. |
| **Studio labour per couple** | **45–90 min** (WhatsApp back-and-forth, typo cleanup, manual cropping, 2–3 edit cycles). | **2–5 min** (support tickets only — e.g. DNS help, broken crop, billing). | **15–25 min** (QA review of generated JSON, focal-point check, Indic line-break check, 1-click deploy, 1 revision pass). |
| **Capacity ceiling (1–2 people)** | ~15–25 weddings/month in peak season (Nov–Feb) before burnout. | 500+ weddings/month (bounded by support & Cloudflare quotas). | **50–100 weddings/month** with 1–2 people; upgrades cleanly to self-serve later because the schema is identical. |
| **Design quality risk** | **Lowest** — studio prevents ugly crops, broken Devanagari conjuncts, and 4 MB uncompressed photos. | **Highest** — couples upload blurry WhatsApp screenshots, awkward crops, 8-line event titles that overflow mobile cards. | **Low** — hard character/schema limits in the form + quick human QA pass protect the ₹3,999–₹4,999 art bar. |
| **Conversion friction** | **High** if no live preview ("I have to pay ₹3,999 before seeing my names?"). | **Lowest** ("build free, pay to publish" — InviteCraze/Saath norm). | **Low** — instant no-signup name/date preview on the demo kills checkout hesitation without building a full editor. |

---

## 2. Detailed Comparison Across All 11 Operational Dimensions

### 2.1 Order-Intake Form Fields

In all three models, fields map 1:1 to `InviteConfig` (`content-schema.ts`). The difference is **where validation happens**:

- **Model 1 (DFY):** Multi-step form (Fillout or Tally) or structured WhatsApp questionnaire. Must strictly avoid free-form WhatsApp chat as the primary intake — scattered voice notes and 14 separate messages cause 70% of revision errors.
  - *Required field groups:*
    1. **Template & Visuals:** template (`T1`/`T2`), palette variant (`haldi`/`midnight`/`linen`/`ink`), community/invocation preset (Ganesha / Ik Onkar / Bismillah / Cross / Secular / None), bilingual toggle (`en` + optional `hi`/`mr`/`gu`/`ta`/`te`/`kn`/`ml`/`bn`/`pa`), couple names (in Latin + chosen Indic script — transliterated by couple, never machine-guessed).
    2. **Hosts & Families:** host style (parents-hosted / co-hosted / couple-hosted), bride-side & groom-side family lines, optional deceased-elder blessing line, name order preference (bride-first vs groom-first).
    3. **Events (repeatable block, 1–8 events):** event kind (`haldi`, `mehendi`, `sangeet`, `baraat`, `wedding`, `reception`, `other`), title, local date & start/end time, IANA timezone (default `Asia/Kolkata`), venue name, full address, **Google Maps pin URL** (we extract `lat,lng` + `placeId`), arrival/parking note, dress code, ritual etiquette note, visibility tier (`All guests` vs `Selected families only`), RSVP toggle.
    4. **Story, Photos & Music:** optional 3–5 story beats (title, approx date, 2-sentence note), music choice (pick from our 4–6 licensed tracks, or muted/off), couple hashtag, livestream link (optional for NRI elders).
    5. **RSVP & Logistics:** RSVP mode (`Form + WhatsApp confirmation` / `WhatsApp only` / `Off`), RSVP deadline, max party size, optional toggles (dietary Veg/Jain/Halal/Allergies, guest note, song request), family WhatsApp hospitality number, couple's Gmail (to own/view the RSVP Google Sheet).
    6. **URL & Extras:** preferred slug (`ananya-rohan`), optional custom domain add-on, optional second-family host-order version, optional Save-the-Date add-on.
- **Model 2 (Self-Serve):** Same fields broken into a 6-tab visual studio with inline character counters (`max 40 chars` for hero names, `max 120 chars` for event description) and instant preview. Hardest part: couples struggle with Indic transliteration keyboards and Google Maps Place IDs unless assisted with a Maps autocomplete widget (which adds Google Places API billing).
- **Model 3 (Hybrid):** **Zero-login micro-preview** asks only 4 fields (`Partner 1`, `Partner 2`, `Wedding Date`, `City` + optional Hindi names) to preview T1/T2 live. After payment (or ₹499 refundable deposit), couple receives a pre-filled **Fillout/Tally intake form** with conditional logic (only shows fields for the number of events and languages selected) and inline examples + character caps. A Bun script parses the webhook/CSV export directly into `couples/<slug>/invite.json`, flagging missing fields before a human touches anything.

### 2.2 Photo Collection and Cropping

Indian couples overwhelmingly share photos via WhatsApp (which silently crushes resolution to ~1200 px and strips quality) or huge 800 MB Google Drive photographer folders.

| Aspect | Model 1 (DFY) | Model 2 (Self-Serve) | Model 3 (Hybrid) |
|---|---|---|---|
| **Upload channel** | Fillout upload fields (up to 20 MB/file on free tier, auto-syncs to Google Drive) OR shared Google Drive link for photographer originals. Explicitly warn: **"Do not forward photos from WhatsApp — upload originals or Drive links."** | Direct browser upload to Cloudflare R2 via presigned URLs (max 15 MB/file, client-side resize/preview). | Fillout upload slots labeled by slot (`1. Hero portrait — vertical`, `2. Couple portrait`, `3–10. Gallery photos`) + fallback Drive folder link. |
| **Cropping & focal point** | Studio sets `focus: { x, y }` in `invite.json` (and runs `sharp` to emit AVIF/WebP ladders + 1200×630 OG card). Zero clipped heads. | Interactive focal-point dot picker (`object-position`) + live aspect-ratio preview (9:16 mobile + 16:9 desktop + 1.91:1 WhatsApp OG crop). | Automated `sharp` smart-crop (`attention` / face-bias) for draft + 2-minute human visual check on hero & OG 1200×630 crop to guarantee no sliced foreheads/faces. |
| **Budget enforcement** | Build script fails if any asset exceeds performance budget (`performance-budget.md`). | Automated server/WASM transcoding on upload; hard cap of 12–20 gallery photos. | Build pipeline (`tools/images.ts`) converts to AVIF+WebP ladders and enforces byte caps automatically. |

### 2.3 Revision Rounds

Market research (`market/buyer-voice.md`) shows **"charging per edit" is the #1 hidden-cost grievance** in India, while unlimited unstructured WhatsApp tweaks destroy studio margins.

- **Model 1 (DFY):** Include **2 structured revision rounds** before go-live (consolidated via one revision form or numbered WhatsApp checklist — no voice notes) + **free factual corrections after publish** (typo, venue gate change, timing shift — propagates to the same URL). Changing template/theme or rewriting >50% of copy after draft delivery = paid change (₹999 / $15).
- **Model 2 (Self-Serve):** **Unlimited self-edits** until the wedding date (and post-wedding thank-you switch) — zero marginal cost to studio, matches InviteCraze/Saath expectations.
- **Model 3 (Hybrid):** **2 studio-assisted design/photo rounds** before publish + **unlimited minor text/time/venue updates** via a simple "Request Quick Update" form (takes 3 min to rebuild & deploy; or self-served via a mini-JSON form in v1.5). Explicitly market **"No hidden edit fees for date/time/typo changes — same link forever."**

### 2.4 Turnaround Target

| Model | First Draft Preview | Revision Turnaround | Rush Option |
|---|---|---|---|
| **Model 1 (DFY)** | **24–48 hours** after *complete* brief + photos received (matches MyShaadhi 1–2 days). | 12–24 hours per round. | +₹999 / $15 for 12-hour express. |
| **Model 2 (Self-Serve)** | **Instant** (5–15 minutes of couple effort). | Instant (30–60 s Cloudflare deploy). | N/A. |
| **Model 3 (Hybrid)** | **Instant** name/date preview before paying; **within 24 hours** for full photo + multi-event + bilingual staging link. | **Under 6–12 hours** (automated pipeline, quick QA). | +₹999 / $15 for same-day (4-hour) delivery. |

### 2.5 Publish Step (Per-Couple URL, Subdomain, Custom Domain)

- **Default URL structure:**
  - *Path URL:* `https://studio.in/ananya-rohan/` — zero DNS work, works instantly on a single Cloudflare Pages/Workers static project, keeps QR codes short and low-density.
  - *Wildcard subdomain:* `https://ananya-rohan.studio.in` — feels more bespoke ("our own site"), trivial with one Cloudflare wildcard DNS record + tiny Worker router mapping subdomain → static prefix `dist/<slug>/`.
  - *Recommendation:* Use **path URL (`https://domain.in/ananya-rohan`)** for v1 simplicity (or clean subdomain if our studio domain is short, e.g. `w.in` / `vows.in`), never ugly random hashes.
- **Custom domain option (`ananyaandrohan.com`):**
  - *Model 1 / Model 3:* Offered as a **₹999–₹1,499 / $19 add-on** (couple buys domain on Cloudflare Registrar/Namecheap/GoDaddy, or we buy on their behalf for 1 yr). Wired via **Cloudflare for SaaS Custom Hostnames** — Cloudflare's free plan includes **100 free custom hostnames** ($0.10/mo each beyond 100) with automated SSL, requiring only one CNAME from the couple (`www` or flattened apex via Cloudflare DNS). Turnaround: 15 min once DNS propagates.
  - *Model 2:* Automated domain-connect UI calling Cloudflare for SaaS API + TXT/CNAME verification polling. Adds significant support burden when couples misconfigure GoDaddy DNS.
- **Publish safety:** Always deploy to an unlisted staging slug first (`preview.studio.in/<slug>-draft`), verify WhatsApp OG card via a private WhatsApp self-chat (**before** final URL is shared, because WhatsApp caches OG previews aggressively), then flip to canonical URL with `<meta name="robots" content="noindex,nofollow">`.

### 2.6 RSVP Dashboard or Export for the Couple

Aligned with `rsvp-and-delivery.md §2`:
- **Model 1 (DFY) & Model 3 (Hybrid):** Every couple gets a **pre-formatted Google Sheet** cloned from our master template with 3 tabs:
  1. `Summary` — live formulas showing **Attending / Declined / Pending headcount per event** (Haldi, Mehendi, Sangeet, Wedding, Reception), **Dietary breakdown** (Veg / Jain / Non-Veg / Halal / Allergies), and **% Responded** (the exact numbers Indian caterers demand).
  2. `Responses` — upserted by `guestId` (one clean row per family/guest, zero duplicates when someone edits their RSVP).
  3. `History` & `Unlisted` — append-only audit log (settles "I never declined!" family friction) + quarantine tab for forwarded/unlisted guests.
  - **Crucial ops decision (resolves `rsvp-and-delivery.md` Open Question #2):** Do **NOT** ask couples to deploy Google Apps Script themselves — 90% will drop off or hit Google's "Unverified App" scary warning screen. Instead, **the studio clones the Sheet + deploys the Apps Script web app in 90 seconds from a dedicated studio Google Workspace account**, shares the Sheet with the couple as **Editor**, and hands over full CSV/XLSX export + scheduled deletion 30 days post-wedding (with a clear DPDPA privacy notice). Alternatively, a single thin **Cloudflare Worker proxy** writing to each couple's shared Sheet via Google Sheets API (service account) eliminates per-couple Apps Script deployments completely!
  - **Backup / elder channel:** Always enable `rsvp.mode: "both"` (web form primary + one-tap WhatsApp confirmation `wa.me` to the family hospitality number).
- **Model 2 (Self-Serve):** Native web dashboard backed by Cloudflare D1 or Postgres with login, per-event filters, search, manual RSVP entry (for elders who called on the phone!), and one-click CSV/Excel export. High engineering + ongoing data-controller liability.

### 2.7 Guest-List Import (CSV / WhatsApp Contacts) → Personalised Links

Indian couples do NOT have clean CSVs ready — their guest lists live in **parents' WhatsApp chats, phone contacts, and messy Excel sheets**.

- **How couples actually prepare the list:**
  - Provide a **2-minute Google Sheet "Guest List Template"** with just 5 columns: `Family / Guest Display Name` ("Sharma Uncle & Family"), `Party Members (optional)` ("Rajesh, Sunita, Rohan"), `Phone (optional, for click-to-WhatsApp)`, `Invited Events` (checkboxes: Haldi / Mehendi / Sangeet / Wedding / Reception), `Language` (`en`/`hi`).
  - Include a short guide for extracting contacts from **Google Contacts** (export CSV) or **WhatsApp groups** (without sketchy spam tools — stick to official Google Contacts export or manual copy into the Sheet; warn against bulk-sending via personal WhatsApp past ~100 people due to Meta's 256-broadcast cap and spam-ban risk).
- **How personalised links are generated:**
  - **Model 1 (DFY):** Couple shares their filled Guest List Sheet → studio runs `bun run links <slug> guests.csv` → adds two columns back into the couple's Sheet:
    1. `Personalised Invite Link` (`https://domain.in/ananya-rohan/?g=<base64url>.<mac>`)
    2. `Tap to Send on WhatsApp` (`=HYPERLINK("https://wa.me/91" & Phone & "?text=" & ENCODEURL(Message), "Send on WhatsApp")`) — clicking each row opens WhatsApp with the personalised greeting + link prefilled so the couple/parents can send 30–50 warm personal messages a day with zero ban risk!
  - **Model 2 (Self-Serve):** In-app CSV importer + row editor + one-click copy/WhatsApp buttons, plus optional paid WhatsApp Business Cloud API broadcast (Meta India utility/marketing rates: ₹0.115/utility or ₹0.863/marketing + BSP fees + GST, requiring pre-approved templates — overkill for v1).
  - **Model 3 (Hybrid):** **Zero-backend client-side Link Generator page** (static page hosted at `studio.in/tools/links` or built straight into the couple's Google Sheet via a formula / tiny browser tool!). The couple pastes names + checks events in their own browser or Sheet, and instantly gets `?g=<token>` links + `Tap to Send on WhatsApp` buttons — **zero studio bottleneck when Mom remembers 18 more relatives at 11 PM!**

### 2.8 Analytics (Opens, RSVPs)

Couples love knowing *"Did people open it?"* without creepy ad-tech or cookie banners.

| Metric | Model 1 (DFY) | Model 2 (Self-Serve) | Model 3 (Hybrid) |
|---|---|---|---|
| **Page opens / views** | **Cloudflare Web Analytics** (free, cookieless, zero cookie banner) — studio shares a weekly snapshot or keeps it aggregate. Limitation: no custom events or per-guest opens. | Per-couple **Umami** (self-hosted or cloud free tier: 100k events/mo, cookieless) or Worker counter showing total opens, device split, country (India vs US/UK/CA for NRIs), and QR vs WhatsApp UTM split. | **Umami Cloud / self-hosted Umami** (1 KB script, cookieless, shareable read-only public link per couple!) OR zero-JS Cloudflare Worker edge log counter. Gives couple a live "Opens" link alongside their RSVP Sheet without building a dashboard. |
| **RSVP funnel & headcounts** | Live in the couple's Google Sheet `Summary` tab (Invited vs Responded vs Pending). | Live in couple dashboard + "Silent guests" filter for reminder nudges. | Live in Google Sheet `Summary` tab (includes automatic `Pending / Not Yet Replied` list by joining `Guests` vs `Responses`!). |
| **Per-guest "Read receipt"** | Not in v1 (avoids privacy/creepiness & keeps page 100% static). | Possible via Worker logging `?g=` guestId on open. | Optional v2 upsell via Worker (`openedAt` column written back to Sheet); skip in v1 to preserve zero-tracker simplicity. |

### 2.9 Post-Wedding Lifecycle (Thank-You Page, Gallery, Keepsake / Archive)

Market research highlights a sharp contrast: **InviteCraze deletes invites + RSVPs 10 days after the wedding** (anxiety-inducing), while **Saath and Invitima keep a Thank-You page** (major trust & word-of-mouth driver).

- **Model 1 (DFY) & Model 3 (Hybrid):**
  - **Active period:** Invite stays live for **12 months** (guaranteed upfront on the pricing page — zero surprise expiry).
  - **Post-wedding Thank-You switch (free, 5-min config flip):** After the last event date passes, the countdown automatically flips from "Counting down" to `"Celebrated with love"` and the RSVP form switches to `"Thank you for celebrating with us"` (pure client-side epoch check — zero manual work!). Optionally, the couple submits 6–12 wedding photos + a thank-you note + link to their full photographer gallery (Google Photos / Pic-Time / Pixieset), and we flip `postWedding: true` and redeploy.
  - **Keepsake / archive:** Offer a downloadable **offline HTML/PDF keepsake zip** (or free 1-year renewal / ₹499/yr static archive renewal; hosting a 2 MB static folder on Cloudflare costs ≈ ₹0/yr, so "stays live as a thank-you keepsake for at least 2 years" is essentially free marketing for us because guests revisit it and click our discreet footer credit!).
- **Model 2 (Self-Serve):** One-click "Switch to Thank-You Mode" toggle in couple dashboard + photo gallery uploader + automated 30-day RSVP data export & purge reminder.

### 2.10 Payment Collection (India + NRI / Global)

| Market | Best Rail (2026) | Effective Fees | Operational Reality for a Tiny Indian Studio |
|---|---|---|---|
| **India (Domestic)** | **Razorpay Payment Pages / Payment Links** (UPI, GPay, PhonePe, Paytm, RuPay, domestic cards, NetBanking). | **2% + 18% GST = 2.36%** standard (₹0 setup/AMC; new-merchant promos often waive domestic fees up to ₹5L GMV / 90 days; UPI zero-MDR rules apply at bank level, gateway fee depends on plan). | Instant KYC (PAN + Udyam/Sole Prop + bank account). Zero backend code needed: create one Payment Page per template/bundle or generate Payment Links per order; auto-receipts + instant refunds via dashboard. |
| **NRI & Global (USD / GBP / CAD / AUD / EUR)** | **Option A: Razorpay International** (International Visa/MC/Amex + DCC in USD/GBP/EUR/CAD/AUD settling in INR). | **~3% + 18% GST = 3.54%**. | Single dashboard with Indian orders; direct inward remittance with FIRA/FIRC trail for CA. **Caveat:** you are Seller of Record (monitor foreign digital-tax thresholds as volume grows; negligible at <$50k/yr per country, except EU VAT which has no low threshold for B2C digital services!). |
| **NRI & Global (Strict Tax Compliance / Self-Serve Scale)** | **Option B: Dodo Payments** (or Paddle) as **Merchant of Record (MoR)**. *(Note: Lemon Squeezy is shutting down payment processing on March 31, 2027 — do NOT build on it.)* | **~4%–5% + $0.40** per transaction. | Handles EU VAT, UK VAT, US state sales tax automatically across 190+ countries and pays out to Indian accounts. **Ideal for Model 2 (self-serve) and global EU/UK sales**; for Model 1/3 custom DFY service invoices to US/NRI families, Razorpay International + GST LUT (0% export of services) is cleaner and cheaper at low volume. |
| **Payment timing** | **100% upfront** for fixed-price template packages (₹3,999 / $49) *after* the couple tests the free live name-preview; or **50% advance / 50% before final publish** for Studio/custom tiers (₹9,999+). | — | 100% upfront after live preview eliminates unpaid-draft ghosting; matches Saath/InviteCraze/MP norms. |

### 2.11 Refund and Revision Policy Norms

Digital custom wedding invites are **bespoke/personalised digital deliverables** — clear rules upfront prevent chargebacks and emotional disputes during high-stress wedding weeks.

- **Industry norms in India & globally:**
  - *Missing Piece:* "All sales final" (zero refunds — causes buyer hesitation when paired with no free preview and no reviews).
  - *Indian DFY studios:* 100% refund before work starts (12–24h window); 50% refund during draft stage; **no refunds after final approval / live link delivery** except verified technical failure.
  - *Western SaaS (Riley & Grey / Greenvelope):* Try/build free before paying; once published or sent, non-refundable.
- **Recommended fair, high-trust policy (works across Model 1 & Model 3):**
  1. **Try free before paying:** Live name-and-date preview on our site eliminates "not what I expected" refunds.
  2. **100% refund before production begins:** Full refund via Razorpay Instant Refund (5–7 business days to source) if cancelled before we generate the first staging draft (or if we miss our promised 48-hour draft SLA).
  3. **50% refund at first draft:** If the couple dislikes the first staging preview and chooses not to proceed (before the live canonical URL is published).
  4. **No refund after final publish & live link delivery** (custom digital good), **except** unresolved critical technical bugs on mainstream mobile browsers.
  5. **Revisions clearly scoped:** 2 full rounds before publish + unlimited factual/typo/timing updates on the same URL until the wedding. Template switch after draft = ₹999 / $15 fee.

---

## 3. Verdict: Which Model for v1?

- **Why NOT Pure Self-Serve (Model 2) for v1:** Building a reliable bilingual editor, photo cropper, auth, payment webhooks, and self-serve deploy pipeline takes **6–10 weeks** before validating whether T1 and T2 convert at ₹3,999–₹4,999. Worse, couples will break our typography and image budgets unless we engineer heavy guardrails.
- **Why NOT Pure DFY (Model 1) alone:** Pure DFY without a live preview hurts conversion against Saath ("see your names in every design before paying") and InviteCraze ("build free, pay ₹299 to publish"), and manual WhatsApp intake + manual guest-link regeneration at 11 PM creates a studio bottleneck past ~20 weddings/month.
- **Winner for v1: Model 3 — Hybrid ("Preview-First Automated DFY + Self-Serve Guest Links & RSVP Sheet").**
  - Gives couples the **instant gratification** of seeing their names on T1/T2 before paying.
  - Keeps **zero backend & zero editor engineering** for v1 (3–5 days of ops wiring instead of 8 weeks).
  - Cuts studio time to **~20 minutes per wedding** (supporting up to 50–100 weddings/month for 1–2 people).
  - Eliminates the two biggest post-publish support headaches via **self-serve guest-link generation** and a **live Google Sheet RSVP dashboard**.
  - Shares the **exact same `InviteConfig` JSON schema**, so if volume crosses 40+ weddings/month, we can layer a thin self-serve editor on top in v2 without rewriting a single template component.
