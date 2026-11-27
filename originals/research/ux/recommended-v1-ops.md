# Recommended v1 Operations Playbook (Hybrid Model)

Researched 2026-11-27. Companion to [`workflow-options.md`](workflow-options.md), [`originals/research/tech/architecture.md`](../tech/architecture.md), and [`originals/research/tech/rsvp-and-delivery.md`](../tech/rsvp-and-delivery.md).

**Core thesis:** Ship **Model 3 (Hybrid: Preview-First Automated DFY + Self-Serve Guest Links & RSVP Sheet)** for v1. Zero editor backend to build or maintain; **~20 minutes of studio time per couple**; scales cleanly to 50–100 weddings/month for a 1–2 person team while guaranteeing ₹3,999–₹4,999 / $49–$59 craft quality.

---

## 1. Concrete Minimal Tool Stack (Monthly Fixed Cost ≈ ₹0–₹1,000)

| Job                                        | Tool                                                                                                                                                                                    | Why this tool                                                                                                                                                  | Cost (v1)                                              |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| **1. Marketing + Live Name Preview**       | Our own static site on **Cloudflare Pages / Workers Static Assets**                                                                                                                     | Pure client-side query-param preview (`?p1=Kavya&p2=Siddharth&date=2027-02-20`) swaps names/dates on T1 & T2 demos live with zero sign-up.                     | **₹0** (free unlimited static bandwidth)               |
| **2. Payments (India + NRI)**              | **Razorpay Payment Pages & Payment Links** (India UPI/cards + International cards/DCC); add **Dodo Payments** (MoR) only if EU/UK B2C volume grows                                      | ₹0 setup/AMC; 2% + GST domestic, ~3% + GST international; built-in receipts & instant refunds. Avoid Lemon Squeezy (shuts down Mar 2027).                      | **0 fixed** (2.36% India / 3.54% intl per sale)        |
| **3. Structured Order Intake + Photos**    | **Fillout** (Free tier: 1,000 responses/mo, **20 MB/file** uploads, conditional logic, native Google Drive + webhook/Sheets sync)                                                       | 20 MB upload cap handles real uncrushed phone/photographer photos without forcing Google login (unlike Google Forms) or hitting Tally's 10 MB cap.             | **₹0**                                                 |
| **4. Studio Order Tracker & CRM**          | **Google Sheets** (Master Orders Sheet: `Order ID`, `Slug`, `Status`, `Payment ID`, `Staging URL`, `Live URL`, `RSVP Sheet URL`, `Revisions Used`)                                      | Zero extra SaaS; couples already live in Google Sheets; trivial to read/write from Bun CLI scripts.                                                            | **₹0**                                                 |
| **5. Config & Asset Pipeline**             | **Our repo + Bun CLI** (`form-to-json.ts` → `build:couple <slug>` with `sharp` AVIF/WebP + `pyftsubset` + OG 1200×630 + QR SVG) + **GitHub Actions**                                    | Per-couple static folder `dist/<slug>/` validated at build time (contrast, byte budget, missing Indic strings, broken crops).                                  | **₹0** (GitHub Actions free minutes)                   |
| **6. Hosting & Custom Domains**            | **Cloudflare Pages / Workers Static Assets** + **Cloudflare for SaaS** (100 free custom hostnames, auto-SSL)                                                                            | Fastest India + global edge; `https://domain.in/<slug>/` default; optional custom domain add-on (₹999–₹1,499/yr) costs us $0 up to 100 active domains.         | **₹0** (domain renewal ~₹850/yr for our studio domain) |
| **7. Couple RSVP Dashboard & Guest Links** | **Google Sheets (per-couple clone)** + **Studio-deployed Apps Script Web App** (or single Cloudflare Worker proxy) + **Static Client-Side Guest Link Generator**                        | Live per-event headcounts + dietary counts + `Tap to Send on WhatsApp` links (`wa.me`); couple adds late relatives themselves at 11 PM with zero studio touch. | **₹0**                                                 |
| **8. Privacy-First Analytics**             | **Umami Cloud** (Free: 100k events/mo, cookieless, shareable read-only link per couple) or **Cloudflare Web Analytics** (free, unlimited)                                               | Zero cookie banners; couple sees total opens + India/NRI country split + WhatsApp vs QR scans.                                                                 | **₹0**                                                 |
| **9. Couple Comms & Handover**             | **WhatsApp Business App** (dedicated studio number, Quick Replies, Catalog, Labels: `New`, `Waiting Photos`, `Draft Sent`, `Live`, `Post-Wedding`) + **Gmail** (automated confirmation) | Matches Indian & NRI buyer habits; Quick Replies cut support typing by 80%; zero WhatsApp Cloud API/BSP monthly fees in v1.                                    | **₹0**                                                 |

**Total fixed tool cost for v1:** **~₹850/year** (studio domain only) + payment gateway % per order.

---

## 2. End-to-End Couple Lifecycle (Target: ~20 Minutes of Studio Work)

### Step 0 — Discovery & No-Signup Preview (0 min studio time)

1. Couple lands from Instagram / guest footer link ("Design by Studio") / Google.
2. Enters `Partner 1`, `Partner 2`, optional Hindi/regional names, `Date`, and `City` directly on our site → watches **T1** and **T2** live demos update with their names instantly (no login, no email wall).
3. Sees transparent flat pricing (**₹3,999 T1 / ₹4,999 T2**; **$49 / $59** abroad; all-inclusive, zero hidden edit fees, 12-month live guarantee + thank-you mode).

### Step 1 — Checkout & Instant Onboarding (0 min studio time)

1. Couple clicks **Order** → pays via **Razorpay Payment Page** (UPI / card / international card).
2. Razorpay redirect URL immediately opens our **Fillout Intake Form** (pre-filled with `Order ID`, `Template`, `Couple Email/Phone`) AND sends a WhatsApp Business auto-acknowledgment + email with the intake link and a 1-minute photo checklist (_"Upload originals or share a Google Drive link — never WhatsApp-forwarded photos"_).

### Step 2 — Automated Intake → Draft Build (5–8 min studio time)

1. Fillout submission triggers a webhook (or studio runs `bun run intake:pull <orderId>`):
   - Downloads uploaded photos into `couples/<slug>/photos/`.
   - Generates draft `couples/<slug>/invite.json` mapped 1:1 to `InviteConfig`.
   - Clones our **Master RSVP Google Sheet**, deploys the Apps Script endpoint (or registers the slug in our shared Worker), sets couple's Gmail as **Editor**, and writes the endpoint URL into `invite.json`.
2. Studio opens `invite.json` + runs `bun run dev:couple <slug>` for a **10-minute craft QA pass**:
   - Checks Indic script rendering & conjuncts (`क्ष त्र ज्ञ श्र`), line breaks on 390 px mobile, and elder legibility.
   - Verifies hero & 1200×630 WhatsApp OG photo focal points (`focus: { x, y }`) so no faces/crowns are cropped.
   - Verifies Google Maps pin links (`lat,lng` + `placeId`) and `.ics` calendar dates/timezones.
3. Studio runs `bun run build:couple <slug>` (passes contrast, budget, i18n, and reduced-motion gates) → deploys to staging URL (`https://preview.domain.in/<slug>-draft/`).
4. Sends staging link via WhatsApp Quick Reply within **24 hours** of complete intake.

### Step 3 — Structured Revisions (5–10 min studio time)

1. Couple reviews staging link on their phone and shares with parents.
2. Submits any changes via a short **"Request Changes"** form (or one numbered WhatsApp list — _explicitly no scattered voice notes_).
3. Studio applies edits (2 full rounds included), re-runs `build:couple`, and gets explicit `"Approved to go live"` confirmation on WhatsApp.

### Step 4 — Publish & Handover Pack (3 min studio time)

1. Deploy to canonical URL (`https://domain.in/<slug>/`, or wire custom domain via Cloudflare for SaaS CNAME if purchased).
2. Studio sends **one test link to our own WhatsApp** to verify the live 1200×630 OG card renders cleanly **before** handing over.
3. Send the **Launch Handover Pack** on WhatsApp + Email:
   - Live canonical URL + high-contrast **print-ready QR SVG/PNG** (for printed cards & venue welcome board).
   - Link to their **Live RSVP Google Sheet** (with pre-built `Summary` headcount & dietary tabs) + 1-min Loom/GIF showing how to read totals and manually add elder phone RSVPs.
   - Link to the **Self-Serve Guest Link & WhatsApp Sender Sheet/Tool**: couple pastes family names + ticks invited events → immediately gets `?g=<token>` personalised URLs + one-tap `Send on WhatsApp` buttons (plus a warning not to blast >50 unsaved contacts in one hour from a personal number).
   - Optional read-only **Umami Analytics** link ("Total opens & countries").
   - "Need a typo or venue-time fix later? Use this 30-second Quick Update form — always free, same link."

### Step 5 — Post-Wedding Lifecycle (2 min studio time, optional)

1. **Automatic (0 min):** Once the final event epoch passes, countdown flips to `"Celebrated with love"` and RSVP closes automatically with a warm message.
2. **Optional Thank-You Switch (included free):** 1–2 weeks post-wedding, we send one friendly WhatsApp check-in (_"Congratulations! Send 6–10 wedding photos + a thank-you note + your photographer gallery link and we'll switch your invite to a permanent Thank-You keepsake"_). Also ask for a **Google review** and permission to feature an anonymised screenshot in our portfolio (solves the zero-third-party-review trust gap!).
3. **Data hygiene (+30 days):** Remind couple to download/export their RSVP Sheet as CSV/XLSX; if studio-hosted Apps Script was used, transfer ownership or delete studio copy per our DPDPA notice.

---

## 3. Unit Economics & Capacity Check (1–2 Person Team)

| Metric                                           | T1 (₹3,999 / $49)                                                                     | T2 (₹4,999 / $59)         |
| ------------------------------------------------ | ------------------------------------------------------------------------------------- | ------------------------- |
| Gross revenue (India)                            | ₹3,999                                                                                | ₹4,999                    |
| Razorpay fee (2.36%)                             | −₹94                                                                                  | −₹118                     |
| Variable hosting / storage / email               | ~₹0                                                                                   | ~₹0                       |
| **Net contribution per wedding**                 | **~₹3,905**                                                                           | **~₹4,881**               |
| Studio active labour                             | ~20–25 min                                                                            | ~20–25 min                |
| **Effective hourly yield**                       | **~₹9,300–₹11,700 / hr**                                                              | **~₹11,700–₹14,600 / hr** |
| Monthly capacity (1 person, 4 hrs/day × 22 days) | ~200 weddings/mo theoretical; **60–80 weddings/mo comfortable** with WhatsApp support | Same                      |

---

## 4. Clear Triggers to Evolve from v1 Hybrid → v2 Self-Serve

Do **not** build a self-serve editor until at least **two** of these triggers fire:

1. **Volume trigger:** Consistently **> 40 paid orders/month** for 2 consecutive months (studio QA queue exceeds 24h SLA).
2. **Edit-volume trigger:** Post-publish edit requests exceed **15/week** across active weddings.
3. **Price-tier trigger:** Demand validated for a lower-priced DIY tier (₹1,499–₹1,999) where 20 min of human QA no longer makes economic sense.

Because v1 is already 100% driven by `InviteConfig` JSON + `build:couple`, v2 simply puts a thin authenticated web form + focal-point cropper + GitHub/Cloudflare build trigger in front of the exact same pipeline.

---

## 5. Policy Summary (Publish Transparently on Checkout Page)

- **Pricing:** Flat, one-time, GST-inclusive price shown on page 1. No per-guest fees, no subscriptions, no fake strike-through anchors.
- **Included:** 2 design/photo revision rounds before launch + unlimited factual corrections (dates, times, venue pins, typos) on the same link + 12 months guaranteed hosting + free Thank-You page switch.
- **Turnaround:** Instant name preview before paying; full staging draft within **24–48 hours** of complete brief; revisions within **12 hours**.
- **Refunds:** 100% refund before first draft starts (or if we miss our 48h SLA); 50% refund if cancelled after first draft before publish; non-refundable after final approval & canonical publish (except verified technical bugs).
- **Privacy (DPDPA / GDPR):** Zero ad trackers or cookies on invites; `noindex,nofollow` by default; minimal RSVP fields (phone optional); RSVP data lives in couple-accessible Google Sheet with documented 30-day post-wedding cleanup guidance.
