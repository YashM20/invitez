# Audio, RSVP/data, sharing and delivery — originals/

Status: research proposal, 2026-11-27. Context: [`architecture.md`](architecture.md), schema in [`content-schema.ts`](content-schema.ts). Items marked **(unverified)** come from one low-authority source or from memory and must be confirmed in the pilot; prices and free-tier limits change, so re-check before committing.

## 1. Audio

### 1.1 Autoplay policy (what the browsers actually do)

- **Chrome/Chromium:** unmuted autoplay is allowed only after a user gesture on the page, or on desktop when the site's **Media Engagement Index** is high enough (a per-origin score from past media playback of > 7 s). A brand-new invite origin has MEI 0, so **autoplay with sound will not work on a first visit**; Web Audio is covered by the same policy (Chrome 71+). Developers can bypass it only with a flag for testing (`--autoplay-policy=no-user-gesture-required`), never for users.
- **Safari/iOS:** requires a user gesture to play audio/video with sound; muted `playsinline` video may autoplay; scrolling is not a valid gesture. Apple's engine is not documented as a score, and third-party sources describe it differently, so treat Safari as "gesture required, always" (**sources secondary**).
- **Conclusion:** the only reliable design is a **tap-to-start overlay**. This is also the product's best moment: the "open the invite" envelope.

### 1.2 Tap-to-start envelope

Flow:

1. Page loads, static HTML shows the sealed envelope (or T2's equivalent gate) over the hero. LCP is the envelope/hero art (preloaded), not the music.
2. The guest taps. In the **same synchronous event handler** we call `audio.play()` (any async hop before `play()` can lose the gesture on iOS), then start the intro timeline (WAAPI/View Transition).
3. If `play()` rejects (battery saver, in-app browsers), the rejection is surfaced to the music button state ("Tap to play"), never swallowed; the invite still opens silently.
4. The overlay is a real `<button>` with an accessible name; keyboard users can open it with Enter/Space; with `prefers-reduced-motion` the envelope skips the elaborate animation and cross-fades.
5. Persist the choice (`localStorage`, per couple slug): returning guests get the music button, not the gate, and music is **off** if they muted it last time.

Rules:

- **Never autoplay, never loop silently-then-unmute.** One explicit user action starts sound; a visible mute/unmute button always exists after that (WCAG 1.4.2 audio control).
- Pause on `document.visibilityState === "hidden"` and when another audio source takes focus; resume only if the guest had it on.
- Expose lock-screen controls via the **Media Session API** (title, artwork) only if the couple enables it; otherwise the track keeps playing when the phone locks, which is a surprise.
- Honour Save-Data/slow networks: do not preload; fetch begins at the tap.

### 1.3 Formats and streaming

| Option                            | Detail                                                                                                                                                                        | Verdict                                  |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| **AAC-LC in M4A (MP4 container)** | Plays everywhere including iOS Safari; 64–96 kbit/s ≈ 0.7–1.1 MB per 90 s                                                                                                     | **Baseline** (always shipped)            |
| **Opus** (in WebM/Ogg)            | Better quality per byte at ≤ 64 kbit/s (≈ 0.4–0.6 MB per 90 s); Chrome/Firefox/Android all play it; Safari support for Opus in WebM/Ogg is recent and uneven **(unverified)** | Optional first `<source>` for non-Safari |
| MP3                               | Universal but larger per quality; encoder delay makes seamless loops harder                                                                                                   | Avoid                                    |
| HLS/DASH                          | Needs a manifest plus segmenter; no benefit for a 90 s loop                                                                                                                   | **No**                                   |

- Static hosts serve audio with **Range requests**; `<audio preload="none">` then the browser streams progressively once `play()` is called. Because users tap before audio data exists, **start fetching on envelope intersection after idle** when `!saveData && effectiveType === "4g"`; otherwise start at the tap and accept a ≈ 0.5–1 s delay (show the opening animation first so the delay is masked).
- Loops: `<audio loop>` is not guaranteed gapless (encoder padding). Pick a track that ends on a natural fade, or if gapless is required, decode with Web Audio (`decodeAudioData`; ≈ 16 MB of PCM for 90 s stereo at 44.1 kHz, a memory cost to weigh) **(budget decision for the pilot)**.
- Content licence: CC0 or royalty-free with the licence saved; logged in `assets/PROVENANCE.md`; `Music.track.licence` is a required field and the build fails without it.
- Do not host the music on a third-party streaming embed (YouTube/Spotify iframes): they add hundreds of KB, third-party cookies and autoplay problems.

## 2. RSVP and data: options without running our own backend

Constraints: free or near-free, India-friendly latency, per-couple isolation, couples must be able to read/export responses, small scale (50–600 guests per wedding, a spike in the first 48 h after sending), privacy-light, no ops.

| Option                                                    | How it works                                                                                              | Pros                                                                                                                                                                                                 | Cons                                                                                                                                                                                                                                                                                                                                                          | Cost/limits (check live)                                                                                                                                                           |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **A. Google Apps Script web app → couple's Google Sheet** | A tiny script bound to a Sheet, deployed as a web app (`doPost`), the invite `fetch()`es it               | Zero infra; data lives in the **couple's own Google account** (we never hold guest PII); real-time results in a Sheet couples already know; free; Sheets formulas/filters for headcount and catering | Cold-start latency 1–3 s; 302 redirect on POST and CORS quirks (use `Content-Type: text/plain` simple requests, `redirect: "follow"`; `no-cors` loses the response body); concurrent writes need `LockService`; script quotas apply **(daily limits unverified)**; couple must deploy the script once (we ship a copy-and-deploy guide or we deploy for them) | Free                                                                                                                                                                               |
| **B. Google Forms prefill/POST**                          | POST to the Form's `formResponse` URL with `entry.*` fields                                               | Truly zero code on Google's side                                                                                                                                                                     | Unofficial and brittle (entry IDs change on edit); cannot read the response in the browser; no custom validation                                                                                                                                                                                                                                              | Free                                                                                                                                                                               |
| **C. Formspree**                                          | Hosted form backend; HTML/fetch POST                                                                      | Instant setup, spam filtering, email notifications, Sheets integration                                                                                                                               | **Free = 50 submissions/month** (per several comparison sites; Formspree's own page not retrieved), paid from ≈ $10–15/month for hundreds **(unverified)**; guest data sits at a US vendor; webhooks only on higher plans **(unverified)**                                                                                                                    | Free tier too small for a 300-guest wedding, so a paid plan per couple                                                                                                             |
| **D. Cloudflare Worker + D1 (or KV)**                     | One tiny shared Worker validates, rate-limits, and writes rows; admin view via a small page or CSV export | Fast (edge, low latency in India), full control over validation/spam/CORS, one deployment for all couples, `Turnstile` built in                                                                      | **It is our own backend** (small, but ours): schema, auth for the admin export, data-processing responsibility, abuse handling, and exports for couples                                                                                                                                                                                                       | Workers Free: 100k requests/day; D1 free caps 5 GB total, 500 MB/db, and **from 2026-09-01 free-plan D1 queries fail past the daily row read/write caps** (hard stop, not degrade) |
| **E. Supabase**                                           | Postgres + REST/Edge Functions                                                                            | Real database, row-level security, dashboard                                                                                                                                                         | **Free projects pause after 1 week of low activity** (a nightmare when a wedding is months out, then busy), 2 active projects on Free, heavier client (JS SDK) or hand-written REST; admin UX is a SQL table editor                                                                                                                                           | Free tier has pause rule; Pro per org                                                                                                                                              |
| F. WhatsApp-only (`wa.me` prefilled message)              | Button opens WhatsApp with the RSVP text to a named contact                                               | No backend, matches Indian behaviour, zero data held                                                                                                                                                 | Responses land as chat messages, not rows; needs manual tally                                                                                                                                                                                                                                                                                                 | Free                                                                                                                                                                               |

### 2.1 Recommendation

**Primary: A (Apps Script → the couple's Google Sheet), always combined with F (WhatsApp confirmation) as the user-visible confirmation and as the failure fallback. Upgrade path to D (thin Cloudflare Worker proxy in front of the same Sheet) only if spam or CORS pain appears.**

Why: it holds **no guest data on our side** (couples own the Sheet; our liability under India's DPDP Act is minimal, to be confirmed with counsel), costs nothing, needs no admin UI, and matches how Indian families already coordinate (a Sheet plus a WhatsApp group). Formspree's free tier is too small and still stores data with a vendor; Supabase's pause rule is a trap for a one-off event; Workers+D1 is the best engineering but is a backend we would operate and be accountable for.

### 2.2 Flow

```
RSVP form ──validate (client)──► POST text/plain JSON ──► Apps Script doPost
                                                           ├─ LockService.getScriptLock()
                                                           ├─ validate payload (guestId ∈ Guests tab? slug matches?)
                                                           ├─ honeypot/time-trap/Turnstile (§4)
                                                           ├─ upsert row by guestId in "Responses" tab (one row per guest/event)
                                                           └─ ContentService.createTextOutput({ok:true}) JSON
success ► confirmation screen + [Send confirmation on WhatsApp] (wa.me link) + [Add to calendar]
failure ► keep answers in localStorage + same [WhatsApp] button; retry button
```

- **Sheet layout** (generated by the links CLI from `guests.csv`): `Guests` (id, name, party size, tags, token), `Responses` (guest id, event id, attending count, notes, timestamp), `Summary` (formulas: totals per event, meal counts).
- **Upsert by guest id** lets guests change their answer; the previous values stay in a `History` tab (append-only) so a family dispute ("I never said no") has a timestamped record.
- **Known-guest validation:** the script accepts submissions only for `guestId`s that exist in the Guests tab (the id comes from the guest's link). Walk-in or forwarded links go to a separate "Unlisted" tab for manual approval. This one rule removes most spam.
- **Edit window:** the script rejects submissions after `rsvp.deadline`.

### 2.3 WhatsApp-friendly confirmation

After submit, show a button: `https://wa.me/<E.164 number>?text=<URL-encoded message>`, message from `rsvp.whatsappTemplate` (e.g. "Hi! This is {guest}. We will attend {events} ({count} people). 🙏"). Opens WhatsApp (app or web) prefilled to the couple/family contact. Properties:

- It works with **no backend at all** (`rsvp.mode: "whatsapp"`), the same component, if the couple prefers.
- The number is public in the page; the couple chooses a contact (family point person) willing to receive them. Documented plainly in the couple guide.
- For `mode: "both"` the form is primary and WhatsApp is the "tell us in person" nudge; both write the same event ids.
- Message text is localized (Hindi etc.); encode with `encodeURIComponent` including emoji; keep it < ~1,000 characters.

## 3. Privacy and data minimisation

Aligned with the modern-web-guidance `privacy` principles (data minimisation, no third-party audits needed because no third parties load on the page).

- **Collect the minimum:** name (pre-filled from the link), attendance per event, headcount, optional dietary/note/song. **Phone/email are off by default** (`collectPhone: false`).
- **No third-party scripts** on the invite (no analytics, no embeds, no maps iframe). The only network egress is the RSVP POST and the WhatsApp/Maps links the guest taps.
- **Names in URLs:** acceptable for a link the couple sends privately, but the referrer and search engines must not see them: `Referrer-Policy: strict-origin-when-cross-origin`, `<meta name="robots" content="noindex,nofollow">`, `X-Robots-Tag: noindex` header, and the page is not in a sitemap.
- **Retention:** the couple owns the Sheet; our guide recommends deleting it (or the script's deployment) 30 days after the wedding. For Workers/D1 upgrade, scheduled deletion by `slug` and a documented export-then-delete flow.
- **Regulation:** India's Digital Personal Data Protection Act 2023 (rules phased in) and GDPR for overseas guests. Light-touch notice on the RSVP form: who receives the data, for what, how to delete. Legal review before any paid launch **(open question)**.
- **Child/minor data:** party lists may include children's first names; allow initials; do not collect ages.

## 4. Spam and abuse

Layers, cheapest first; each is optional, but the first three are always on:

1. **Honeypot field** (hidden, `tabindex=-1`, `autocomplete=off`, positioned off-screen, not `display:none`); non-empty → silently accept-and-discard.
2. **Time trap:** the form records render time; submissions < 2 s after first interaction are rejected.
3. **Known-guest id** (the guest link carries `i`): unlisted → quarantine tab.
4. **Per-id rate limit** in the script (`CacheService`, e.g. 5 submissions/hour per guest id).
5. **Cloudflare Turnstile** (free plan: unlimited challenges, up to 20 widgets, per Cloudflare's plans page; the docs position it for production use but check the current terms): invisible/managed widget loaded **only when the guest focuses the form**, so it adds nothing to first load; server-side verification via `UrlFetchApp` to `siteverify` from the script. Costs ≈ one extra request and a third-party script on form focus only.
6. **Payload caps:** string length limits, party size ≤ `maxParty`, JSON size ≤ 4 KB.

Expected threat level is low (links are private); layers 1–4 are enough for v1.

## 5. Sharing and delivery

### 5.1 OG image and the WhatsApp preview

- WhatsApp's crawler reads `og:title`, `og:description`, `og:image`, `og:url` from **static HTML, without running JS**; Meta documents that the markup must be within the **first 300 KB** of the HTML and the image **> 300 px wide, aspect ≤ 4:1, < 600 KB**; community reports consistently point to ≈ 300 KB as the practical cutoff, so **target ≤ 250 KB**. The common 1200×630 is a general recommendation and works. Per-couple static builds make this trivial (tags are in the prerendered HTML).
- **Per-couple OG image generated at build:** `tools/og.ts` composites hero art + names (couple's fonts, same subset) to a 1200×630 JPEG (progressive, q ≈ 78, ≤ 250 KB) with `sharp`; **use JPEG (or PNG) for OG, not AVIF/WebP**, since not every crawler decodes the newer formats. `og:image:alt`, `og:image:width/height`, `twitter:card=summary_large_image` set.
- **Caching:** WhatsApp caches previews and offers no official refresh tool; the standard workaround is a version query (`?v=2`) on the _shared_ URL. Because our guest links use `?g=`, append `&v=<buildId>` when regenerating links. A refresh gets only as far as the platform's cache lifetime **(unverified: "a few days")**; so finalise the OG image before sending links.
- **Per-guest personalised preview** ("Aarav, you're invited!") needs a server to render tags per `?g=`: optional Cloudflare Worker with `HTMLRewriter` replacing the `og:title` and `og:image` URL; the image can be pre-rendered per guest at build (cheap) or composited at the edge. **Not v1**: it breaks the "pure static" property. Document as an upsell.
- **`<title>` / `description`** localised in the default language; per-language previews would require per-language URLs (rejected for v1 in the architecture doc).

### 5.2 Add to calendar

Generated at build for each visible event (visibility is per guest, so the **.ics is assembled client-side** from the inlined epochs, ≤ 1 KB of code):

- **`.ics` (RFC 5545):** one `VEVENT` per event; `UID: <slug>-<eventId>@<domain>` stable across edits (so updates replace rather than duplicate); `DTSTART`/`DTEND` in **UTC (`…Z`)** computed from the venue zone at build, which avoids `VTIMEZONE` entirely (India has no DST, and UTC times import correctly everywhere); `SUMMARY`, `LOCATION` (venue name + address), `GEO`, `DESCRIPTION` (+ map link), a `VALARM` 1 day before. Delivered as a `Blob` URL with `download` attribute; on iOS Safari open as `text/calendar` which triggers the native sheet. A single "Add all my events" file (guest-visible only) plus per-event buttons.
- **Google Calendar link:** `https://calendar.google.com/calendar/render?action=TEMPLATE&text=…&dates=YYYYMMDDTHHMMSSZ/YYYYMMDDTHHMMSSZ&ctz=Asia/Kolkata&details=…&location=…` (UTC `Z` dates; `ctz` takes an IANA name); sources disagree on behaviour without `ctz`, so always send both. Verify the rendered time in Google Calendar (a Drupal issue shows a mismatch when time-zone parameters are passed through rather than converted).
- Outlook web has its own deep link; v1 relies on the `.ics` for Outlook and Apple.
- Android: `.ics` opens the default calendar; the Google link covers the common case.

### 5.3 Map deep link

No embedded map iframe (hundreds of KB, third-party cookies, tile fetches). Buttons:

- Google Maps: `https://www.google.com/maps/search/?api=1&query=<lat>,<lng>` and, when `googlePlaceId` exists, `&query_place_id=<id>` (more reliable for named venues).
- Apple Maps: `https://maps.apple.com/?ll=<lat>,<lng>&q=<name>` (shown on iOS only).
- Android intent fallback: `geo:<lat>,<lng>?q=<lat>,<lng>(<name>)`.
- Offer **"Copy address"** and **"Share location on WhatsApp"** (`wa.me` link with the Maps URL) because in India these are the most used actions.
- A decorative **illustrated map is our own SVG art**, not OSM tiles (licence and weight).

### 5.4 QR code

- **Generated at build** as inline SVG by a small library (`qrcode-generator` class, ≈ 4 KB, used only in the build; zero runtime), error correction M, quiet zone ≥ 4 modules, high contrast regardless of the theme.
- Targets: (a) printed stationery, (b) the footer "Open on another device" and (c) an RSVP QR at the venue welcome sign. Each QR encodes the **canonical URL without a guest token** unless the couple generates per-guest QR codes for printed invitations (the links CLI can emit them).
- Use a short URL path (`/<slug>`) to keep the QR low density.

### 5.5 Web Share and forward

`navigator.share({ title, text, url })` where available (mobile Chrome/Safari), with a `wa.me/?text=` fallback. The share URL is the canonical one (no guest token) so forwarding does not leak the sender's personalised name.

## 6. Hosting, per-couple builds, custom domains

### 6.1 Hosts compared

| Host                                          | Notes                                                                                                                                                                                                                                                                                                                                                  |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Cloudflare (Workers static assets; Pages)** | Free static bandwidth, large Asian/Indian edge footprint, `_headers` support for caching/`X-Robots-Tag`, Turnstile and an upgrade path to Workers/D1 in the same account. Cloudflare's current direction is Workers with static assets for new projects while Pages still works (secondary sources; **confirm on Cloudflare's docs before choosing**). |
| Netlify                                       | Excellent DX, forms; free-tier bandwidth/build-minute caps **(unverified)**                                                                                                                                                                                                                                                                            |
| Vercel                                        | Strong for frameworks; static-only needs here, hobby-tier commercial terms need checking **(unverified)**                                                                                                                                                                                                                                              |

**Recommendation: Cloudflare**, because the likely later additions (Turnstile, a thin Worker for guest-OG or an RSVP proxy, D1 if needed) live in the same account, and static asset requests are free.

### 6.2 Per-couple static build vs one runtime config

|                  | Per-couple build (static output per slug)             | One runtime build + config fetched at load                                      |
| ---------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------- |
| LCP              | No config fetch; OG tags and hero are in the HTML     | Config fetch in front of render (+1 RTT), OG tags must be rewritten at the edge |
| Bytes            | Tree-shaken: only chosen sections/languages/fonts/art | Everything for every couple                                                     |
| WhatsApp preview | Works (static tags)                                   | Needs edge rewriting                                                            |
| Fonts            | Text-subset per couple                                | Generic subsets only                                                            |
| Editing          | Rebuild+deploy (≈ 1 min; a button or CLI)             | Edit JSON live                                                                  |
| Hosting          | Many small folders                                    | One bundle                                                                      |
| Failure modes    | Stale deploy if forgot                                | Config 404 → blank page                                                         |

**Recommendation: per-couple static build**, from one codebase: `bun run build:couple <slug>` → `dist/<slug>/`; a CI workflow builds changed couples only and deploys all to one Cloudflare project. Editing flow for non-technical couples (later): a form or a Google-Sheet-backed content editor that commits `invite.json`; out of scope for v1.

### 6.3 URL structure and custom domains

- Default: `https://<our-domain>/<slug>/` (path), or `https://<slug>.<our-domain>/` (wildcard subdomain; needs DNS wildcard but no app change). Path is simpler to start; the code uses `import.meta.env.BASE_URL` so both work.
- **Couple's own domain** (`ananya-and-rohan.com`): couple adds it to the Cloudflare project (CNAME/flattened apex) with SSL issued automatically; per-couple project on demand. "Custom domains for many tenants" via Cloudflare for SaaS has its own pricing and limits **(unverified; not needed in v1)**.
- `noindex` default; `indexable: true` per couple if they want search visibility.
- **Lifecycle:** after the wedding, a "Thank you" variant (config flag) and the RSVP endpoint is disabled; keep the page up for 12 months by default, then archive.

### 6.4 Caching and headers

- Hashed asset filenames: `Cache-Control: public, max-age=31536000, immutable`.
- HTML: `max-age=0, must-revalidate` (so a corrected date reaches guests quickly).
- `Content-Security-Policy` with `default-src 'self'`, `connect-src 'self' <RSVP endpoint>`, `img-src 'self' data:`, `font-src 'self'`; no inline scripts except the one JSON config (`type="application/json"`, not executed) and nonce'd/hashed small inline head scripts.
- `Referrer-Policy`, `X-Content-Type-Options`, `Permissions-Policy: interest-cohort=()`.
- Brotli enabled; AVIF/WebP/WOFF2/M4A `Content-Type` correct; `Accept-Ranges: bytes` for audio/video.

## 7. Risks and open questions (this file)

1. **Apps Script CORS/302 behaviour** and quotas must be proven in a spike (text/plain POST + redirect follow + readable JSON response across Chrome/Safari/in-app browsers). Fallback is the Worker proxy.
2. **Couples deploying their own Apps Script** is a support burden; decide between (a) we deploy a script copy for each couple under our Google account (then **we** hold the data) vs (b) couples deploy themselves from a template with a guide. This changes the privacy position.
3. **WhatsApp preview cache** is not controllable; set expectations in the sending checklist ("finalise the preview first").
4. **HEVC-alpha encoding** (for alpha video in Safari) needs macOS tooling.
5. **Legal:** DPDP Act obligations when guests' data is stored; confirm with counsel.
6. **Per-guest OG** via a Worker is a clear upsell but crosses the "pure static" line.
7. **iOS in-app browsers** (WhatsApp's) may block audio, `download`, or `.ics` handling; test through a real chat link.
