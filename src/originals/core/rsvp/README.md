# RSVP sink: Google Apps Script → the couple's Google Sheet

The invite's `<RsvpForm>` POSTs each RSVP to a Google Apps Script web app that writes into the
couple's own Google Sheet. We hold no guest data. The script is [`apps-script.gs`](apps-script.gs).

## Setup (about 5 minutes per couple)

1. Create a Google Sheet in the couple's account (or the studio account, then share it), e.g.
   "Kavya & Siddharth — RSVPs".
2. **Extensions → Apps Script.** Delete the sample code and paste all of `apps-script.gs`.
3. Optional: set `SLUG` at the top to the couple's `config.slug`, so posts for other invites are
   rejected. Adjust `MAX_PARTY` if a household can bring more than 12.
4. **Deploy → New deployment → Select type: Web app.**
   - Description: `rsvp v1`
   - Execute as: **Me**
   - Who has access: **Anyone** (required: guests are not signed in)
5. Authorise when asked (Google warns that the app is unverified: _Advanced → Go to … (unsafe)_;
   it is your own script).
6. Copy the **Web app URL** (`https://script.google.com/macros/s/…/exec`) into the couple's config:

   ```ts
   rsvp: { mode: "both", endpoint: "https://script.google.com/macros/s/…/exec", … }
   ```

7. Test: open the URL in a browser (expects `{"ok":true,"service":"invite-rsvp"}`), then send one
   RSVP from the invite and check the `Responses`, `History` and `Summary` tabs.

**After editing the script** use _Deploy → Manage deployments → Edit → Version: New version_. A new
deployment gets a new URL; editing the existing one keeps it.

## How it works

- The request is `POST` with `Content-Type: text/plain;charset=utf-8` and a JSON body: a CORS
  "simple request", so the browser sends no preflight (Apps Script cannot answer `OPTIONS`). Apps
  Script replies with a 302 to `script.googleusercontent.com`, which `fetch` follows and which
  allows any origin, so the JSON answer is readable.
- Sheets:
  - `Responses`: one row per guest and event. A guest who answers again **replaces** their rows
    (key: the `?g=` guest id, else the lower-cased name).
  - `History`: every submission, append-only, raw JSON.
  - `Summary`: per event, households yes/no, total headcount and meals. Rebuilt on every post.
- Spam: a honeypot field (`hp`), a 2 s time trap (`elapsedMs`), strict validation, and cells
  starting with `= + - @` are escaped against formula injection.
- Quotas: Apps Script's consumer limits (simultaneous executions, daily runtime) are far above a
  wedding's RSVP volume; a `LockService` lock serialises writes. Check Google's current quota page
  before a very large wedding.

## Without an endpoint (mock mode)

When `config.rsvp.endpoint` is unset, submissions are saved to `localStorage["oc-rsvp:<slug>"]` and
logged to the console, and the form still shows its success state and the WhatsApp link. Use this for
demos and for development.
