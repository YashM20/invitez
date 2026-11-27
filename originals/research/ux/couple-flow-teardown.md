# Couple-Flow UX Teardown (Template Selection → Customise → Publish → Share → Track RSVPs)

Audited 2026-11-27 from live public storefronts, template galleries, unauthenticated preview/customiser pages (see [`shots/`](shots/)), and documented platform flows/reviews (no accounts created, no forms submitted). Covers **Withjoy, Zola, Paperless Post, Greenvelope, Riley & Grey, The Knot, Minted**, and Indian web-invite sellers **Saath Studio, MyShaadhi Link, InviteCraze, Invitima, and Missing Piece**.

---

## 1. End-to-End Couple Flow Comparison Matrix

| Platform | 1. Choose Template | 2. Customise | 3. Preview Before Pay | 4. Publish & Domain | 5. Share | 6. Track RSVPs | Top Couple Friction |
|---|---|---|---|---|---|---|---|
| **Withjoy** | Free gallery; filter by style. | Web + app block editor; conditional RSVP questions & guest tags. | Free forever (no paywall). | Free `withjoy.com/<handle>`; paid custom domain via GoDaddy. | Link + Joy app handle; email invites. | Robust multi-event dashboard + CSV export. | Builder glitches (Trustpilot); desktop edits break mobile crops (`shots/g_withjoy_hero.jpg`); heavy app push. |
| **Zola** | Free themes matching print stationery. | Visual page builder; registry-centric. | Free forever. | Free `zola.com/wedding/<slug>`; custom domain $14.95–17.99/yr. | Link; paper invites upsell. | Clean dashboard with event-specific guest lists + meal tracking. | Ads/DoubleClick on couple site; guest name-lookup errors create manual cleanup; no Indian multi-ritual presets. |
| **The Knot** | Large free gallery (`shots/g_theknot_demo.jpg` hub); filter by style (`Bridgerton`, `Floral`, etc.). | Modular builder tightly coupled to vendor directory & registry. | Free forever. | Free `theknot.com/us/<slug>`; domain ~$19.99/yr. | Link; paper suite upsell. | Integrated guest list + meal/dietary tracking. | 231 reqs on hub; heavy cookie/ad clutter; clunky sub-event visibility; site expires ~1 yr post-wedding. |
| **Minted** | 901 artist templates (`shots/g_minted_gallery.jpg`), swatch pickers per card, "Demo Any Website". | Stationery-first editor; matches print menus/STDs. | Free site; live demo before signup. | Free `<slug>.minted.us`; paid 1-yr Custom URL upgrade. | Link + printed cards. | Basic online RSVP + registry links. | Digital UX feels secondary to print; gallery disables pinch-zoom & hits 8.3 s LCP; weaker per-event scoping. |
| **Paperless Post** | 1,204 wedding cards (`shots/g_paperlesspost_card.jpg`); color swatches + "Preview with my photo". | Card/envelope/stamp graphic studio + modular Event Page "Blocks". | Live preview + free test email to self. | Coin-per-recipient checkout (200 coins ≈ $46) or Pro $250–$400/yr. | Email, SMS, or shareable link. | Real-time open/RSVP tracker + guest surveys. | **Opaque Coin pricing** ("How pricing works" explainer + promo banners); no deep multi-page website; rigid text alignment. |
| **Greenvelope** | Curated gallery (Cloudflare-gated to bots); animated envelope previews. | Step-by-step wizard: card + liner + music + guest CSV + RSVP questions. | Free preview without credit card. | Flat tier per mailing by guest count ($19/20, $99/100, $249/250). | Email, SMS, **WhatsApp**, unique tokenized links. | Best-in-class open/click/RSVP audit log + per-event toggles. | Expensive for 300+ guest Indian weddings ($249+ per mailing); light on multi-page travel/story content. |
| **Riley & Grey** | Curated 40+ editorial designs (`shots/g_rileygrey_gallery.jpg`); live preview per design. | Minimalist block editor + **"Advanced Mode"** for per-guest event/section visibility. | Build free, unlimited trial; pay at publish. | **$39/mo or $299/yr**; custom domain included free. | Private URL + matching digital/print invites. | Clean RSVP + strict guest-list privacy + "preview site as guest". | Subscription stops site when cancelled; email wall before editing; slow mobile preview (4.3 s LCP). |
| **Saath Studio** | Filter by religion & regional language (Marathi, Bengali, Telugu, Gujarati, Punjabi, Assamese, South, Rajasthani — `shots/in_saath_home.jpg`). | **Type Bride + Groom names (+ हिन्दी) on homepage** → every design updates live (`shots/in_saath_rsvp.jpg`). Self-serve OR DFY (+₹1,499). | **Zero-signup live name preview** across all themes. | Flat ₹2,499–₹3,499 one-time (GST incl.) OR ₹11 shagun + ₹299–399/wk. | Per-family link + WhatsApp + optional video/PDF. | **WhatsApp RSVP + automated per-function caterer headcount.** | Weekly subscription adds mental math; DFY capped at 3 edits (+₹1,499); no `.ics` calendar. |
| **InviteCraze** | 138 designs with phone-frame live demos (`shots/in_invitecraze_demo.jpg`, `in_invitecraze_builder.jpg`). | Structured form + 24 colour themes + font pair picker + section toggles ("layout closes up neatly"). | **Build & preview 100% free; pay ₹299 to publish.** | ₹299 flat one-time; hosted subdomain + optional custom domain. | One WhatsApp link + **print QR code**. | Basic RSVP dashboard (name, phone, guest count, note). | **No per-event RSVP breakdown**; **page & all RSVPs permanently deleted 10 days after wedding!** |
| **Invitima** | Filtered by tradition (Hindu, Royal, 3D, South Indian, Maharashtrian, Punjabi, Muslim — `shots/in_invitima_home.jpg`). | Self-serve editor after `/register` signup. | 7-day free draft preview (after account creation). | ₹299–₹999 one-time; live 3 months (renewable) → Thank-You page. | One-tap WhatsApp share. | RSVP dashboard (mid-tier up) + **Wishes Wall**. | Account creation wall before trying editor; RSVP gated off cheapest tier; 3-month expiry timer. |
| **MyShaadhi Link** | 6 curated tiers (`Temple`, `Royal`, `South Indian`, `Christian`, `Classic` — `shots/in_myshaadhi_home.jpg`). | **100% WhatsApp DFY:** clicking `Buy Now` opens `wa.me/919553143929?text=Hi, I'm interested in...`. | Generic demo links only (cannot preview with your own names). | ₹1,999–₹3,999 one-time; 1–2 day turnaround, unlimited revisions. | WhatsApp link (`?to=Name`). | Per-event RSVP + dietary + accommodation dashboard. | Must chat on WhatsApp to order & send details; no instant name preview; generic look across tiers. |
| **Missing Piece** | 14 religion-filtered Framer templates (`shots/in_missingpiece_home.jpg`). | **DIY in Framer on a laptop** (must create Framer account + watch 8-min tutorial; no editing service). | Static demo only; pay ₹3,999 before getting Remix link. | Buyer self-hosts on Framer (Framer plan/domain/bandwidth costs fall on couple). | Manual WhatsApp share; separate pages per guest group. | **None** (couple must wire Google Form or WhatsApp link). | **Highest couple friction in India:** laptop-only Framer learning curve, all sales final, no RSVP backend, extra Framer hosting costs. |

---

## 2. Step-by-Step Couple Journey: What's Delightful vs. Annoying

### Step 1: Choosing a Template
- **Delightful:**
  - **Saath Studio's zero-signup name preview (`shots/in_saath_rsvp.jpg`):** Two inputs (`Bride: Tanya`, `Groom: Vikram`, plus `Add your names in हिन्दी too`) sit right above the gallery and immediately personalize every card. This is the single strongest conversion pattern found across all 12 products.
  - **InviteCraze's transparent template card (`shots/in_invitecraze_builder.jpg`):** States `"₹299 one-time — nothing else to pay"` and `"Free to build and preview. Pay only when you publish"`, plus lets couples toggle colour themes and typography pairs right on the preview page.
  - **Cultural/regional filtering (`Saath`, `Invitima`, `Missing Piece`):** Indian couples immediately filter by community (Sikh, Muslim, South Indian, Marathi, Bengali, Gujarati) rather than Western style tags ("Rustic", "Boho").
- **Annoying:**
  - **Choice overload without guidance:** Minted (901 items) and Paperless Post (1,204 items) overwhelm couples on mobile; 256 small radio swatches on Minted's mobile page (`shots/g_minted_gallery.jpg`) cause tap errors.
  - **Pay-blind checkout (`Missing Piece`, `MyShaadhi`):** Asking for ₹3,999 before a couple can even see their own names in the headline typography creates avoidable hesitation.

### Step 2: Customising Text, Photos, Events & Music
- **Delightful:**
  - **Bounded tokens, not free-form canvas (`InviteCraze`, `Riley & Grey`):** InviteCraze explicitly tells couples *"Pick a palette. The template keeps its design either way"* and *"Switch off anything you don't need — the layout closes up neatly."* Guardrails prevent couples from ruining the art direction.
  - **Preview-as-guest (`Riley & Grey`):** Lets the couple test exactly what a "Ceremony-only" vs "All-events" guest sees before sending.
- **Annoying:**
  - **Laptop-only pro tools (`Missing Piece` / Framer):** Most Indian couples plan weddings on phones with parents over dinner; forcing a Framer account + desktop editor causes support dread.
  - **Desktop-to-mobile crop mismatch (`Withjoy`, `Zola`):** Couples upload horizontal photos on desktop and never realize faces are sliced in half on mobile (`shots/g_withjoy_hero.jpg`).
  - **Scattered WhatsApp intake (`MyShaadhi`, freelancers):** Chat-based DFY leads to 40 WhatsApp messages, compressed photos, misspelled uncle names, and endless revision loops.
  - **Account wall before trying (`Invitima`, `Riley & Grey`, `Zola`):** Forcing registration before seeing your own names kills casual Instagram traffic.

### Step 3: Publishing & Pricing
- **Delightful:**
  - **Flat, all-inclusive, GST-included pricing (`Saath`, `InviteCraze`):** No surprise taxes at checkout, no per-guest metering, no subscriptions for a 3-month wedding.
  - **Edit-after-publish on the same URL (`InviteCraze`, `Saath`, `MyShaadhi`, `Missing Piece`):** Crucial in India where venue gates, Baraat timings, or Sangeet start times shift 48 hours before the wedding — the link already sitting in 40 family WhatsApp groups must never break.
- **Annoying:**
  - **Coin pricing (`Paperless Post`):** Forces couples to do math ("2 coins × 350 guests + envelope liner + custom stamp = how many dollars?") while shouting seasonal coupon banners (`shots/g_paperlesspost_card.jpg`).
  - **Per-guest tiers (`Greenvelope`):** $249 for 250 guests breaks completely for a typical 300–500 guest Indian wedding (and charges again for Save-the-Date vs Invite!).
  - **Surprise link deletion (`InviteCraze`):** Permanently wiping the website and RSVP list 10 days after the wedding punishes couples who are still on their honeymoon.
  - **Subscription hostage (`Riley & Grey`):** Paying $39/mo forever just to keep a wedding gallery alive.

### Step 4: Sharing & Managing Guest Lists
- **Delightful:**
  - **Per-family scoped links (`Saath`, `Greenvelope`):** Solves the #1 Indian social tension — inviting close relatives to Haldi + Mehendi + Sangeet + Wedding while sending colleagues only the Reception, without awkward explanations.
  - **Print-ready QR code (`InviteCraze`):** Bridges the real Indian hybrid habit (printing 50–100 formal cards for elders with a QR code pointing to the web invite for maps & RSVP).
- **Annoying:**
  - **Manual bulk sending from personal WhatsApp:** Couples who blast 300 unsaved numbers risk personal WhatsApp account restrictions, yet enterprise WhatsApp Business API tools (Weddingkart at ₹5,999–₹14,999+) are overkill for most couples. Giving couples a **Google Sheet with per-row `Tap to Send on WhatsApp` buttons** lets families send 30–50 warm personal forwards a day safely.

### Step 5: Tracking RSVPs
- **Delightful:**
  - **Per-function headcount rollup (`Saath`, `Withjoy`, `Zola`, `Greenvelope`):** Gives exact totals per event ("Haldi: 64, Sangeet: 185, Wedding: 310") + dietary split ("Jain: 22, Veg: 210, Non-Veg: 78") — immediately shareable with the caterer and hotel.
  - **Dual WhatsApp + Dashboard confirmation (`Saath`):** Parents see replies ping on WhatsApp in real time while the couple reads clean totals in a table.
- **Annoying:**
  - **No RSVP at all (`Missing Piece`):** Charging ₹3,999 and making the couple duct-tape a generic Google Form ruins the luxury impression.
  - **Single-event RSVP (`InviteCraze`):** Forces couples back into spreadsheets and phone calls to figure out which functions each family is attending.
  - **No audit trail on edits (`Zola` / `Withjoy` complaints):** When a guest changes their RSVP from 4 to 2 or submits under a different spelling, duplicate rows confuse headcounts.

---

## 3. Couple-Flow Lessons Driving Our v1 Hybrid Workflow

1. **Steal Saath's #1 hook without building an editor:** Put a **zero-signup "Preview in your names (+ Hindi)"** box right above T1 & T2 demos.
2. **Protect design quality with bounded tokens + human QA:** Like InviteCraze/Riley & Grey, couples pick palette, font pair, invocation, and toggle sections — they never touch raw CSS or Framer. Our 20-minute QA pass catches bad mobile crops (preventing Withjoy's sliced-face bug) and Indic line-break glitches.
3. **Structured intake form (Fillout), never free-form WhatsApp chat:** Cleanly collects multi-event details, Google Maps pins, and uncrushed photos (up to 20 MB/file), mapping straight into `InviteConfig` JSON.
4. **Transparent flat price + 12-month live guarantee + free Thank-You page:** Directly undercuts Missing Piece's "all sales final + no RSVP + Framer costs" and InviteCraze's "10-day deletion" anxieties.
5. **Self-serve Guest Links + Google Sheet RSVP Dashboard:** Eliminates the 11 PM "Mom remembered 15 more relatives" bottleneck while giving caterer-ready per-event headcounts, dietary totals, an append-only `History` tab, and one-tap `wa.me` send links.
