# originals core

Shared, look-free logic for the original templates (`/o/rann`, `/o/opening-credits`): the per-couple
config, guest links, i18n, the headless sections, the motion hub and the RSVP sink. Templates own
every pixel; core owns data, behaviour and accessibility.

- Templates import **only** from `../core` (this folder's `index.ts`) and their own folder.
- Reference page: **`/o/core`** mounts every section unstyled with the demo couple. Try
  `?g=sharma-family` (inner circle, Hindi), `?g=ananya-dev`, `?g=rohan-mumbai` (reception only),
  `?lang=hi`.
- Tests: `bun test src/originals/core`.

## How a template plugs in

`/o/<slug>` lazily mounts `src/originals/<slug>/index.tsx`, without the recreations'
`TemplateFrame`/`TemplateChrome`, already wrapped in `<InviteProvider>` and `<InviteMeta>`:

```tsx
// src/originals/<slug>/index.tsx
import {
  useInvite,
  EventList,
  RsvpForm,
  Countdown,
  AudioGate,
  Reveal,
  LoopZone,
  langAttrs,
} from "../core";
import "./template.css";

export default function Template() {
  const { config, t, lang, greeting } = useInvite();
  return (
    <AudioGate gate={({ open }) => <Cover onOpen={open} />} muteButton={(a) => <MutePill {...a} />}>
      <p {...langAttrs(lang)}>{greeting}</p>
      <Reveal as="section">
        <EventList renderEvent={(view) => <EventCard view={view} />} />
      </Reveal>
      <Countdown>{(state) => <Dial state={state} />}</Countdown>
      <LoopZone className="loops">{/* idle CSS loops */}</LoopZone>
      <RsvpForm classNames={{ form: "rsvp", submit: "btn" }} />
    </AudioGate>
  );
}

// Optional: a different couple. Default: the demo couple (demo.ts).
// export const config: InviteConfig = { ... };
```

## API

### Context

- `useInvite()` → `{ config, guest, invalidToken, lang, setLang, events, greeting, t }`.
  `events` are the ones this guest may see; `t(localized)` picks the current language with an
  English fallback. Language priority: `?lang=` → the guest's language → `languages.default`.
  `setLang` mirrors into `?lang=` and sets `<html lang>`.
- `describeEvent(config, event, lang)` → `EventView`: title, `dayLabel` ("Saturday, 20 February
  2027"), `timeLabel` ("5:00 pm – 9:30 pm"), `zoneLabel` ("IST"), venue, dress code, muhurat, map
  links, UTC `times`. Used by `EventList` and `RsvpForm`.

### Sections (headless)

Each takes a render-prop `children` for full control, or `className` plus `classNames` slots for the
default markup. Default markup is semantic and unstyled.

| component               | render-prop gets                                   | notes                                                                                        |
| ----------------------- | -------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `<EventList>`           | `EventView[]` (or `renderEvent(view, i)` per card) | only the guest's events                                                                      |
| `<RsvpForm>`            | `RsvpFormApi` (also `useRsvpForm()`)               | per-event yes/no, headcount ≤ seats, meal; validation; Apps Script or mock; WhatsApp link    |
| `<Countdown>`           | `CountdownState`, event                            | `before` (days/h/m/s) · `day-of` · `after`, judged in the event's zone; ticks only on-screen |
| `<AddToCalendar event>` | `{ googleUrl, downloadIcs, ics }`                  | client-built `.ics` (UTC, folded, escaped)                                                   |
| `<MapLink venue>`       | `{ google, apple, directions, preferred }`         | deep links, no iframe; Apple Maps on Apple devices                                           |
| `<AudioGate gate>`      | `AudioGateApi` (also `useAudioGate()`)             | tap-to-open overlay; music starts in the tap with a fade; mute remembered per couple         |
| `<LangToggle>`          | `{ lang, available, setLang }`                     | each label carries its own `lang`                                                            |
| `<Gallery>`             | `renderItem(item, { open, img, caption })`         | focal-point crops (`focalStyle`), `<dialog>` lightbox with ←/→/Esc                           |

### Helpers

- Time (no date library): `zonedToEpoch`, `eventTimes`, `formatDay`, `formatTime`,
  `formatTimeRange`, `formatZoneName`, `formatDateSpan`. Always formatted in the **event's** zone.
- Guests: `encodeGuestToken(payload)` mints an ad-hoc `?g=` (base64url JSON: `n` name, `i` id,
  `t` tiers, `e` event bitmask, `l` lang, `s` seats, `p` members); `resolveGuest`, `visibleEvents`,
  `guestLink`.
- i18n: `t`, `langAttrs(lang)` (adds `lang` and `data-script="indic"`, which forces
  `letter-spacing: 0`), `isIndic`, `UI` strings (en/hi), `MEAL_LABELS`.
- Calendar/maps/RSVP: `buildIcs`, `calendarData`, `googleCalendarUrl`, `mapLinks`, `whatsappUrl`,
  `submitRsvp`, `isRsvpClosed`.
- Meta: `<InviteMeta>` (mounted by the route) sets title, description, OG, and `noindex,
  nofollow` unless `sharing.indexable`. WhatsApp does not run JS, so static per-couple tags come
  with the per-couple build later.

### Motion

- One shared hub: `observeInView` (pooled IntersectionObservers) and `subscribeScroll` (one passive
  scroll/resize listener, rAF-batched).
- `useInView(ref, { once, rootMargin })`, `useScrollProgress(ref, { range, cssVar, onProgress })`
  (writes `--p` 0..1 only while near the viewport, never React state), `useLoopPause(ref)`,
  `usePrefersReducedMotion()`.
- `<Reveal effect="rise|fade|scale|clip" mode="scroll|once">`: native `animation-timeline: view()`
  where supported, an IntersectionObserver transition otherwise; nothing moves under reduced motion.
  Tune with `--oc-reveal-distance` / `--oc-reveal-duration`.
- `<LoopZone>`: CSS animations inside pause while it is off-screen (`[data-offscreen]`). Gate the
  loops themselves with `@media (prefers-reduced-motion: no-preference)` in template CSS.
- Core CSS lives in `@layer oc-core`, so any template CSS wins.

### Fonts

`bun run src/originals/core/fonts/selfhost.ts --template <slug> --family "Mukta:wght@400;600"
--subsets latin,latin-ext,devanagari` downloads woff2 files to `public/o/<slug>/fonts/` and writes
`src/originals/<slug>/fonts.css` (`font-display: swap`, `unicode-range` per subset). Save each
family's OFL.txt (the script prints its URL). `usePreloadFonts([...])` preloads only the hero faces.

### Languages and per-language fonts

- Languages: `en`, `hi`, `mr` (Marathi), `gu`, `pa`. A couple offers any of them in
  `languages.available`; config text falls back to English per string, and so do core UI strings
  (only en/hi exist so far). To add a language: extend `Lang` (`types.ts`), `LOCALES` (`time.ts`),
  `LANG_NAMES` and, for Indic scripts, `INDIC_LANGS` (`i18n.ts`), and the guest-token list
  (`guest.ts`).
- Put `langAttrs(lang)` on text nodes: `lang="mr"` makes OpenType `locl` pick Marathi letterforms
  (ल, श, eyelash र), and `data-script="indic"` blocks letter-spacing.
- Declare a font stack per language and role, then `useLangFonts(FONTS)` sets
  `--oc-font-<role>` on `<html>` for the current language (roles fall back to `en`):

  ```ts
  const FONTS: LangFontStacks = {
    en: { display: '"Eczar", serif', body: '"Mukta", sans-serif' },
    mr: { display: '"Tiro Devanagari Marathi", serif' },
  };
  ```

  `mr` has no fallback: a template that offers Marathi must declare an `mr` stack, and a stack led
  by a font without Marathi forms (Rozha One, Kalam, Hind, Tiro Devanagari Hindi) throws. Verified
  for Marathi: Tiro Devanagari Marathi, Mukta, Martel / Martel Sans, Noto Devanagari, Baloo 2.

### First paint and loading (`/o/<slug>`)

- `first-paint.json` holds each template's background, text colour and names (system fonts, so
  nothing to download) and its hero preloads. Ask core to change your entry.
- `build/first-paint-plugin.ts` (registered in `vite.config.ts`) puts two inline scripts in
  `index.html`. On `/o/<slug>` the head script pins the background and starts every chunk the route
  needs (`modulepreload` of core's route chunk, the template's `index.tsx` chunk and their imports,
  its CSS, and the hero preloads) alongside the app entry. The body script draws the background and
  the names. On other paths both return at once.
- The route pins `<html>`/`<body>` to the template background while mounted (also after
  client-side navigation; restored on leaving), its loading fallbacks use the same colour, and
  `handOffFirstPaint()` fades the static paint out once the template has committed. Never white.
- Templates: keep the first view's LCP element cheap. Images in the first view should be in the
  `preload` list; anything that waits for an intro animation delays LCP.

## Adding a couple

1. Copy `demo.ts` into a new module and edit it; the
   `InviteConfig` type in `types.ts` documents every field. Rules:
   - `partnerA`/`partnerB`, never bride/groom; no caste or gotra fields.
   - Sacred symbols are opt-in: omit `invocation` for a secular invite. `swastika` also needs
     `confirmedSwastika: true`. Inter-faith couples put `symbol` on each ceremony's event instead.
   - Times are wall-clock `local` (`YYYY-MM-DDTHH:mm`) plus the venue's `timeZone`.
   - Event ids are permanent: guest bitmasks, RSVP rows and calendar UIDs use them.
2. Guest links: add households to `guestGroups.groups` (`?g=<token>`), or mint ad-hoc tokens with
   `encodeGuestToken`. `guestGroups.anonymous` sets what a link without `?g=` shows. Visibility is
   presentation only: every event is in the public bundle.
3. RSVP: set up the Apps Script ([rsvp/README.md](rsvp/README.md)) and put its URL in
   `rsvp.endpoint`. Without it the form runs in mock mode (localStorage).
4. Export the config from the template module (`export const config = myCouple`), or wire it per
   build later (stage 4).
