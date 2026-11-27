# Opening Credits Demo Photos — Antigravity (`agy-work-oc`)

## Run Summary

- **Date / time:** `2026-11-27 14:25:18` – `14:33:18 +05:30` (`2026-11-27T08:55:18Z` – `09:03:18Z`)
- **Template target:** T2-A **Opening Credits** (`originals/research/design/concepts.md`) — dark, cinematic, photo-led 35mm film aesthetic with duotone-leaning grade (shadows `#14110F`, highlights `#F1E7D6`, tungsten `#D9A441`).
- **Harness / tool:** Antigravity ACP harness via built-in `image-generator` subagent (`generate_image`), conditioned on #1 via `ImagePaths` for #2–#6.
- **Underlying model observed:** `gemini-3.1-flash-image` (surfaced verbatim by Call #3's HTTP 503 error).
- **Images completed:** `6 / 6` (1 anchor + 5 reference-conditioned)
- **Total `generate_image` calls used:** `9` (`8` succeeded, `1` transient HTTP 503 failure; `0` HTTP 429 quota-wall errors).
- **Retries used (limit: ≤1 per image):** `#1`: `0`, `#2`: `1` (lighting/hand upgrade), `#3`: `1` (after HTTP 503), `#4`: `0`, `#5`: `0`, `#6`: `1` (arm-tangle fix & motion-blur attempt).
- **Quota status:** Clear — no HTTP 429 `RESOURCE_EXHAUSTED` hit (previous 5-hour quota window had reset at `14:17:22 +05:30`). Running two calls concurrently (#2 and #3) triggered a transient HTTP 503 server-capacity error on #3; running the remaining calls sequentially produced zero further errors.
- **Native output dimensions:** `3:2` → `1264 × 848` (`1.07 MP`), `2:3` → `848 × 1264` (`1.07 MP`), opaque sRGB JPEG (`687–836 KB` raw).
- **WebP copies:** Saved at native dimensions (long edge `1264 ≤ 1600`), Pillow `quality=90, method=6`, `120–225 KB` each (`≤ 400 KB`).
- **Raw archive:** `originals/research/assets/shootout/agy-work-oc/raw/` (gitignored; includes the 6 final JPEGs plus superseded `02-mehendi-chai-v1.jpg` and `06-sangeet-dancing-v1.jpg`).

---

## Output Summary & Verdicts

| #   | WebP File                        | Aspect | Pixels     | Raw JPEG   | WebP (`q=90`) | Retries | Verdict (Realism · Consistency · Artefacts · T2-A Grade)                                                                                                                                                                                                                                             |
| --- | -------------------------------- | ------ | ---------- | ---------- | ------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `01-rooftop-blue-hour.webp`      | `3:2`  | `1264×848` | `788.4 KB` | `167.7 KB`    | `0`     | **Strong anchor.** Convincing 35mm candid realism, unretouched South Asian skin texture, authentic blue-hour parapet & tungsten bulb halation. No hands in frame, zero text/watermarks.                                                                                                              |
| 2   | `02-mehendi-chai.webp` _(v2)_    | `2:3`  | `848×1264` | `686.8 KB` | `120.0 KB`    | `1`     | **Strong (after retry).** Exact woman, jhumka, and terracotta drape from #1; dark night tungsten bokeh matches T2-A; crisp bridal mehendi, steaming ribbed kulhad, clean 4+4 visible finger anatomy with no extra digits. (v1 rejected for bright daytime beige wall and crowded bottom fingertips.) |
| 3   | `03-farmhouse-lawn-night.webp`   | `3:2`  | `1264×848` | `687.6 KB` | `122.7 KB`    | `1`     | **Strong.** Spot-on face & outfit lock in profile; moody `#14110F` shadows and glowing tungsten string lights (even one unlit bulb) fit T2-A well. Joined hands are clean; chair symmetry feels slightly staged. Zero text.                                                                          |
| 4   | `04-laughing-closeup.webp`       | `2:3`  | `848×1264` | `782.4 KB` | `200.6 KB`    | `0`     | **Strongest realism.** Indistinguishable from a real 35mm cinema still from the same roll—pores, laugh lines, jhumka, linen weave, and teeth are natural. Minor note: left-right staging echoes #1's rooftop backdrop closely.                                                                       |
| 5   | `05-old-city-lane.webp`          | `3:2`  | `1264×848` | `836.1 KB` | `225.2 KB`    | `0`     | **Good, slightly static.** Authentic weathered doors, shutters, and dusk lanterns with zero hallucinated signage/text; exact face/outfit match. Minor critique: faces repeat #1's exact left-right profile angle; joined hands are compact.                                                          |
| 6   | `06-sangeet-dancing.webp` _(v2)_ | `3:2`  | `1264×848` | `753.3 KB` | `157.8 KB`    | `1`     | **Good (fixed anatomy, mild blur).** Retry eliminated v1's tangled extra-hand overlap cleanly and broke the static pose echo with a joyful mid-twirl, flying hair, and clapping guests. Motion blur is subtle (hair/clapping hands/hem) rather than heavy 1/8s light streaks. Zero text.             |

### Overall Assessment

- **Face & wardrobe consistency across all 6 frames:** Exceptionally high when conditioning #2–#6 on #1 via `ImagePaths`—facial bone structure, skin tone, smile, eyebrows, jhumka earrings, rust-terracotta silk weave, and charcoal-brown linen bandhgala held steady across close-ups, profiles, wide shots, and spinning movement.
- **Single-reference anchoring trade-off:** Relying on #1 alone caused a noticeable left-right pose echo in #3, #4, and #5 (woman on left looking up-right, man on right looking down-left) until #6 v2 explicitly directed an open mid-twirl posture.
- **Slow-shutter motion blur limitation:** Even when prompted explicitly for `1/8-second` streaks, `gemini-3.1-flash-image` strongly prefers sharp faces and clean bokeh over heavy experimental long-exposure smear.
- **Text & artefacts:** Explicit negative constraints ("blank weathered walls… zero shop signs… zero lettering") completely prevented garbled street signage in #5; zero watermarks, logos, or text appeared in any of the 6 finals.

---

## Verbatim Prompts

All prompts for #2–#6 passed Image #1 (`01_rooftop_blue_hour_1795769729781.jpg`) via `ImagePaths`.

### 1. `01-rooftop-blue-hour` (`3:2`, no reference)

```text
Candid 35mm film editorial medium shot of a late-20s South Asian couple standing close together on an old Indian city rooftop terrace at blue hour, looking at each other and smiling warmly. The woman has warm medium-brown skin, expressive dark eyebrows, shoulder-length wavy dark hair loosely tucked behind one ear, small antique gold jhumkas, subtle kohl around her eyes, wearing a muted rust-terracotta raw silk drape. The man has warm medium-tan skin, short tousled dark wavy hair, light neatly trimmed short beard, wearing a dark charcoal-brown textured linen bandhgala jacket over a cream cotton kurta. Behind them is a soft-focus twilight city skyline and weathered parapet wall lit by a few warm tungsten terrace bulbs. Shot on 35mm cinema film with a 50mm f/1.8 lens, natural shallow depth of field, authentic fine film grain, realistic unretouched skin texture, subtle tungsten halation, duotone-leaning film color grade with deep warm-charcoal shadows and muted warm cream-ivory highlights. Documentary candid photography, natural evening light. No text, no logos, no borders, no watermarks.
```

### 2. `02-mehendi-chai` (`2:3`, ref: `#1`)

**Attempt 1 (archived in `raw/02-mehendi-chai-v1.jpg`, superseded):**

```text
Intimate vertical 35mm film close-up candid photograph featuring the same South Asian woman from the reference image. In crisp foreground focus, her two hands—decorated with intricate fresh dark reddish-brown bridal mehendi henna patterns across her fingers and wrists, wearing thin antique gold bangles—gently cradle a small warm unglazed terracotta clay kulhad cup of steaming masala chai. Natural, anatomically accurate hands with five fingers on each hand. Softly blurred in the shallow-focus background, her warm smiling face, wavy dark hair, small antique gold jhumka earring, and rust-terracotta raw silk drape match the reference image, lit by warm tungsten evening light against deep charcoal shadows. Shot on 35mm cinema film with a 50mm f/1.8 lens, soft authentic silver-halide film grain, muted warm duotone-leaning film color grade matching the reference photo with deep warm-charcoal shadows and warm cream-ivory highlights. Documentary candid photography. No text, no logos, no borders, no watermarks.
```

**Attempt 2 — Final (`02-mehendi-chai.webp`):**

```text
Intimate vertical 35mm film close-up candid photograph at night featuring the same late-20s South Asian woman from the reference image against a deeply shadowed, dark charcoal evening background with faint warm tungsten bokeh. In crisp foreground focus, her two hands—decorated with intricate fresh dark reddish-brown bridal mehendi henna patterns across the backs of her hands, fingers, and wrists, wearing thin antique gold bangles—hold a small warm unglazed terracotta clay kulhad cup of steaming masala chai cleanly from the left and right sides, with natural, clearly separated, anatomically accurate fingers. Softly out of focus behind the rising steam, her warm downward smile, wavy dark hair, small antique gold jhumka earring, and muted rust-terracotta raw silk drape match the reference photo, illuminated by warm directional tungsten lamp light falling off into deep dark evening shadows. Shot on 35mm cinema film with a 50mm f/1.8 lens, authentic fine silver-halide film grain, muted warm duotone-leaning film color grade matching the reference photo with deep warm-charcoal shadows and warm cream-ivory highlights. Documentary candid photography. No text, no logos, no borders, no watermarks.
```

### 3. `03-farmhouse-lawn-night` (`3:2`, ref: `#1`)

Used verbatim on both Attempt 1 (failed HTTP 503) and Attempt 2 (Final `03-farmhouse-lawn-night.webp`):

```text
Wide cinematic 35mm film candid photograph of a moody North Indian farmhouse lawn at night strung overhead with glowing warm tungsten fairy string lights draped between tall dark garden trees. Rows of rustic wooden chairs and quiet garden paths stretch across the lawn in deep night shadow. Standing close together in the middle ground under a warm pool of string-light glow is the exact same late-20s South Asian couple from the reference image, preserving their faces, hairstyles, and outfits—the woman in her muted rust-terracotta raw silk drape and small gold jhumkas, the man in his dark charcoal-brown linen bandhgala jacket over a cream kurta—sharing a quiet unposed conversation, holding hands naturally. Shot on 35mm cinema film with a 35mm f/2 lens, soft halation around the glowing tungsten bulbs, authentic fine film grain, muted warm duotone-leaning film color grade matching the reference photo with deep warm-charcoal shadows and warm cream-ivory highlights. Documentary editorial photography. No text, no logos, no borders, no watermarks.
```

### 4. `04-laughing-closeup` (`2:3`, ref: `#1`)

```text
Tight vertical 35mm film candid close-up portrait of the exact same late-20s South Asian couple from the reference image, leaning close together mid-laugh, foreheads nearly touching, eyes crinkling with genuine unposed joy. Preserve their exact facial features, skin tones, and hairstyles from the reference photo: the woman with her wavy dark hair, small antique gold jhumkas, and muted rust-terracotta raw silk drape; the man with his short tousled dark hair, neatly trimmed short beard, and dark charcoal-brown linen bandhgala jacket over a cream kurta. Warm tungsten side-lighting catches their laughing faces and eyes against a deeply shadowed, softly blurred dark evening background with faint warm bokeh. Shot on 35mm cinema film with an 85mm f/1.8 lens, very shallow depth of field, authentic fine film grain, realistic unretouched skin texture, muted warm duotone-leaning film color grade matching the reference photo with deep warm-charcoal shadows and warm cream-ivory highlights. Documentary editorial photography. No text, no logos, no borders, no watermarks.
```

### 5. `05-old-city-lane` (`3:2`, ref: `#1`)

```text
Candid 35mm film editorial medium-wide shot of the exact same late-20s South Asian couple from the reference image walking hand-in-hand down a narrow historic old Indian city lane at dusk, captured mid-stride in a natural three-quarter angle as they glance toward each other and smile. Preserve their exact faces, skin tones, hairstyles, and outfits from the reference photo: the woman with wavy dark hair, small antique gold jhumkas, and flowing muted rust-terracotta raw silk drape; the man with short tousled dark hair, trimmed short beard, and dark charcoal-brown linen bandhgala jacket over a cream kurta. Tall weathered plaster and sandstone walls, aged carved wooden doors, and quiet closed shutters line the cobblestone alley, softly illuminated by warm tungsten doorway lanterns and a single glowing overhead streetlamp against the deep twilight sky. Completely blank weathered walls and doors with zero shop signs, zero posters, and zero lettering anywhere. Shot on 35mm cinema film with a 35mm f/2 lens, natural shallow depth of field, authentic fine film grain, muted warm duotone-leaning film color grade matching the reference photo with deep warm-charcoal shadows and warm cream-ivory highlights. Documentary candid photography. No text, no signage, no logos, no borders, no watermarks.
```

### 6. `06-sangeet-dancing` (`3:2`, ref: `#1`)

**Attempt 1 (archived in `raw/06-sangeet-dancing-v1.jpg`, superseded):**

```text
Candid 35mm slow-shutter film photograph of the exact same late-20s South Asian couple from the reference image dancing joyfully together mid-spin at an evening sangeet celebration. Preserve their exact faces, skin tones, and hairstyles from the reference photo: the woman with her wavy dark hair flying slightly in motion, small antique gold jhumkas, and muted rust-terracotta raw silk drape swirling around her as she twirls; the man with his short tousled dark hair, neatly trimmed short beard, and dark charcoal-brown linen bandhgala jacket over a cream kurta, holding one of her hands as he laughs with her. Expressive photographic motion blur streaks across her swirling terracotta fabric, moving arms, and the warmly lit background crowd and overhead tungsten string lights, while their joyful laughing faces stay relatively clear in warm golden light. Shot on 35mm cinema film with a 35mm lens at a slow 1/15s shutter speed, authentic silver-halide film grain, warm tungsten halation and slight light trails, muted warm duotone-leaning film color grade matching the reference photo with deep warm-charcoal shadows and warm cream-ivory highlights. Documentary candid photography. No text, no logos, no borders, no watermarks.
```

**Attempt 2 — Final (`06-sangeet-dancing.webp`):**

```text
Dynamic candid 35mm slow-shutter film photograph of the exact same late-20s South Asian couple from the reference image dancing joyfully on an outdoor courtyard dance floor at a night sangeet celebration. Captured mid-twirl with strong, unmistakable 1/8-second slow-shutter motion blur: her muted rust-terracotta raw silk dupatta and wavy dark hair sweep across the frame in expressive blurred streaks, and the clapping guests and overhead warm tungsten string lights smear into soft golden light trails behind them, while their laughing faces stay recognizable in a warm tungsten spotlight. Preserve their exact facial features, skin tones, and outfits from the reference photo (woman in rust-terracotta silk and antique gold jhumkas; man in dark charcoal-brown linen bandhgala over cream kurta). Keep their posture open and natural—he spins her by holding one of her hands raised slightly above shoulder height while her other hand gathers her swirling silk—with clean, unobstructed arm and hand anatomy. Shot on 35mm cinema film with a 35mm lens, authentic heavy film grain, warm tungsten halation, duotone-leaning film color grade matching the reference photo with deep warm-charcoal shadows and warm cream-ivory highlights. Documentary candid photography. No text, no logos, no borders, no watermarks.
```

---

## Limits & Call Log

Every `generate_image` tool execution in chronological order (tool start/end timestamps extracted from subagent logs):

| Call | Image / Attempt                   | Aspect | Ref | Start (`+05:30`)            | End (`+05:30`)              | Duration | Outcome                    | Quota / Error Message (Verbatim)                                                                                                                                                                                                                                             |
| ---- | --------------------------------- | ------ | --- | --------------------------- | --------------------------- | -------- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | `01-rooftop-blue-hour` (#1 v1)    | `3:2`  | No  | `2026-11-27T14:25:18+05:30` | `2026-11-27T14:25:29+05:30` | `11 s`   | Saved (`final`)            | None                                                                                                                                                                                                                                                                         |
| 2    | `02-mehendi-chai` (#2 v1)         | `2:3`  | #1  | `2026-11-27T14:26:37+05:30` | `2026-11-27T14:26:48+05:30` | `11 s`   | Saved (`superseded by #9`) | None                                                                                                                                                                                                                                                                         |
| 3    | `03-farmhouse-lawn-night` (#3 v1) | `3:2`  | #1  | `2026-11-27T14:26:43+05:30` | `2026-11-27T14:26:46+05:30` | `3 s`    | **Failed (HTTP 503)**      | `Encountered error in tool execution: image failed to generate: transport error (Unavailable, HTTP 503): No capacity available for model gemini-3.1-flash-image on the server: UNAVAILABLE (code 503): No capacity available for model gemini-3.1-flash-image on the server` |
| 4    | `03-farmhouse-lawn-night` (#3 v2) | `3:2`  | #1  | `2026-11-27T14:27:31+05:30` | `2026-11-27T14:27:42+05:30` | `11 s`   | Saved (`final`)            | None                                                                                                                                                                                                                                                                         |
| 5    | `04-laughing-closeup` (#4 v1)     | `2:3`  | #1  | `2026-11-27T14:28:32+05:30` | `2026-11-27T14:28:42+05:30` | `10 s`   | Saved (`final`)            | None                                                                                                                                                                                                                                                                         |
| 6    | `05-old-city-lane` (#5 v1)        | `3:2`  | #1  | `2026-11-27T14:29:58+05:30` | `2026-11-27T14:30:12+05:30` | `14 s`   | Saved (`final`)            | None                                                                                                                                                                                                                                                                         |
| 7    | `06-sangeet-dancing` (#6 v1)      | `3:2`  | #1  | `2026-11-27T14:31:05+05:30` | `2026-11-27T14:31:15+05:30` | `10 s`   | Saved (`superseded by #8`) | None                                                                                                                                                                                                                                                                         |
| 8    | `06-sangeet-dancing-v2` (#6 v2)   | `3:2`  | #1  | `2026-11-27T14:32:20+05:30` | `2026-11-27T14:32:29+05:30` | `9 s`    | Saved (`final`)            | None                                                                                                                                                                                                                                                                         |
| 9    | `02-mehendi-chai-v2` (#2 v2)      | `2:3`  | #1  | `2026-11-27T14:33:09+05:30` | `2026-11-27T14:33:18+05:30` | `9 s`    | Saved (`final`)            | None                                                                                                                                                                                                                                                                         |

- **Total `generate_image` execution time:** `88 s` across 9 calls (`9–14 s` per successful generation; `3 s` on the 503 failure).
- **Concurrency finding:** Calls #2 and #3 overlapped (`14:26:37–14:26:48` vs `14:26:43–14:26:46`), coinciding with the single `HTTP 503 UNAVAILABLE` response. Calls #4–#9 were issued sequentially and all 6 succeeded on the first try (`9–14 s` each).
