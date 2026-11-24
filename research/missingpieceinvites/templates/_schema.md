# template-data.json — shared schema

Every template folder has `rebuild/template-data.json`: all **editable** content of the invite with the demo values, so a rebuild can render any couple's data through the same template. Asset values are paths relative to the template folder (`assets/...`). Unknown / not-present fields are `null`; keys starting with `_` are notes.

_Created by Agent B (templates whimsical, raabta, raabta-2, meenaya, meenaya-2, thalassa) because the file did not exist yet when needed; Agent A may extend/reorganise — please keep the core keys stable._

## Core keys

```jsonc
{
  "template": "slug",
  "template_name": "Display name",
  "category": "religion / style, from product card",
  "price_inr": 3999,
  "checkout_url": "https://rzp.io/rzp/<slug>",
  "language": "en | en+hi | en+ur ...",
  "couple": {
    "bride": {"name": "", "parents": "", "grandparents": ""},
    "groom": {"name": "", "parents": "", "grandparents": ""},
    "display_names": {"hero": {...}, "invite": {...}},   // how names are split/joined in each place
    "hashtag": "#..."
  },
  "invocation": {"deity_image": "assets/images/..", "mantra": "ॐ श्री गणेशाय नमः"},
  "invite_text": { "blessings_line": "", "host_line": "", "request_line": "", "relation_line_bride": "", "relation_line_groom": "", "events_intro": "" },
  "events": [
    {"name": "", "date": "", "time": "", "venue": "", "address": "", "map_url": "", "image": "assets/images/..", "dress_code": ""}
  ],
  "story": {"eyebrow": "", "title": "", "message": ""},      // or null
  "thank_you": {"title": "", "message": ""},               // or null
  "gallery": [{"layer": "", "image": "assets/images/.."}],
  "rsvp": {"type": "whatsapp | google_form | none", "whatsapp": "91XXXXXXXXXX", "url": ""},
  "things_to_know": {"title": "", "intro": "", "items": [{"title": "", "text": "", "icon": "assets/images/.."}]},
  "social": {"instagram": ""},
  "countdown": {"target_iso": "2026-03-10T00:00:00.000Z"},
  "music": {"src": "assets/audio/..", "autoplay": true, "loop": true},
  "closing_text": "",
  "footer": {"copyright": ""}
}
```

## Agent B extensions (optional keys)

| key | meaning |
|---|---|
| `location_cta` `{title, subtitle, url}` | standalone "See the route" ring CTA (separate from per-event map links) |
| `gallery_settings` `{type, autoplay, interval_s, direction, draggable, frame, dots}` | SlideShow configuration as set in Framer |
| `things_to_know.header_icon` | icon above the "Things to know" title |
| `rsvp.title` / `rsvp.subtitle`, `social.title` / `social.subtitle` | CTA copy |
| `countdown.title`, `countdown.utc_hour`, `countdown.format` | Framer Countdown props (`pickTime`, display props) |
| `music.volume`, `music.toggle_bg` | Framer Audio props |
| `theme.fonts` / `theme.colors` | design tokens used by the template (not user-editable in the product, but needed to re-skin) |
| `events[].map_link_label`, `events[]._note` | label of the per-event route link; notes |
| `invocation.dua` / `invocation.bismillah` / `nikah` fields | Muslim templates (raabta*): Arabic/Urdu invocation text, nikah-specific wording |
| `invite_text.native_script` `{script, lines[]}` | invites that repeat text in a native script (Devanagari / Urdu / Tamil …) |
| `invocation.bismillah` `{arabic, transliteration, font}` | raabta*: the Bismillah line (Arabic + Latin transliteration) that replaces the Hindu templates' mantra slot (Framer component `Blessing of` / `Mantra`, text layer still named `ॐ श्री गणेशाय नम`) |
| `invite_text.blessings_names`, `invite_text.separator`, `invite_text.request_line_2`, `invite_text.bride_parents_line` | raabta*: names after "With the heavenly blessings of", the "——" divider, the line after the big "INVITE", and the bride's parents line |
| `nikah` | reserved for nikah-specific wording (mahr, qazi, etc.); `null` in raabta* (only an event named "Nikah") |
| `story.message_title`, `couple.display_names.closing` | thalassa: separate heading above the couple's message ("A message from the couple"); third place the names are shown (closing scene above the footer) |
| `footer.credit` / `footer.credit_url`; `location_cta.art` / `.icon`, `rsvp.art` / `.icon`, `social.art` / `.icon`; `theme.backgrounds` | thalassa: footer "Get your wedding invite from …" line + link; the big CTA artwork (sun / shell / moon) and the small linked icon on it; section background images by role |
| `events[].cover` | per-card background/frame image prop (raabta Event Card `cover`; all cards use the same default arch). `events[].image` stays the per-event picture (raabta-2 `image` = painting inside the fixed frame) |
| `effects.falling_petals` `{component, petal_image, particle_count, particle_count_phone, particle_size, density, speed, rotation_speed_deg_s, fade_in_s, background, area}` | raabta-2: canvas rose-petal particle component (Framer layer `DO NOT EDIT \| CHANGES IRREVERSIBLE`) |
| `footer.credit` `{text, url}` | vendor credit line in the footer (raabta-2: "Get your wedding invite from missingpieceinvites.com") — demo/vendor only |
| `theme.art` | key background / breaker art per breakpoint (`{mobile, desktop}` or a single path) — not user-editable, needed to re-skin |
| `_language_note`, `couple._note`, `_events_note` | provenance / inference notes (e.g. groom-side family mapping inferred from reading order) |
| `invocation.mantra_script`, `invocation.mantra_font` | meenaya*: script + font of the mantra line (`Devanagari` / `Gotu`; text rendered "ॐ श्री गणेशाय नम", no visarga) |
| `invite_text.invite_word` | meenaya*: the big standalone word between request lines ("INVITE") |
| `theme.smooth_scroll` `{lib, duration_phone, duration_desktop}` or `null` | meenaya*: Lenis duration from Framer `SmoothScroll_Prod` intensity/10 (`null` = no smooth-scroll module, e.g. meenaya-2) |

## Agent A extensions (templates ayodhya, city, city-2, city-3, mountain, beach, laavan, savethedate-city2)

Agent A's files follow the core keys above (same order) and are generated from the **Framer page-component source** (published `.mjs.map` sourcemaps → `../framer-source/src/…`), i.e. the values are the exact property-control values the designer typed, then cross-checked with rendered DOM text.

| key | meaning |
|---|---|
| `couple._note` | how Name 1 / Name 2 of Framer's "Couple's names" / "Bride & Groom" components map to groom/bride |
| `invite_text._rendered_lines` | the invite block exactly as rendered (mobile), in order — use when a line doesn't fit a named slot |
| `events[]` | as core; `map_url` is the per-card Framer `Location` (Link) control (empty in most demos), `image` = the card's `Cover` image |
| `location_cta` | same as Agent B (`title`, `subtitle`, `url`) |
| `gallery[].layer` | Framer component that holds the SlideShow (e.g. `Mirror`) |
| `gallery_settings` | as Agent B + `items_visible`, `border_radius`, `arrows`, `transition` (spring stiffness/damping/mass), `in_component` |
| `rsvp.title` / `rsvp.subtitle`, `social.title` / `social.subtitle` | CTA copy (title = words before the "Click…" line) |
| `countdown.format` | human summary of the Countdown `displayProps` |
| `music.autoplay` | Framer Audio `playing` prop at Desktop; phone overrides noted in `music._note` / layer-tree |
| `demo_only` | `{buy_url, watermark}` — things present only in the shop demo (drop in a real invite) |
| `_static_copy_by_section` | non-editable headings/paragraph copy grouped by Framer section layer |
| `_editable_fields_raw` | **every** component instance's props (by Framer property-control title) and every text layer, verbatim — the complete edit surface, even fields that don't map to a schema key |
| `_sources` | provenance note |

Save-the-date (`savethedate-city2`) uses the same schema with `invocation`, `story`, `rsvp`, `things_to_know`, `countdown`, `music` = `null` (the product only has hero names, event cards and a "formal invite to follow" line).
