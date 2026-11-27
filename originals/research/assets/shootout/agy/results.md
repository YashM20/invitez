# Image-Model Shoot-out Results — Antigravity (`agy`)

## Run Summary

- **Date / time:** `2026-11-27 09:46:11` – `09:46:25 +05:30` (`2026-11-27T04:16:11Z` – `04:16:25Z`)
- **Harness / tool:** Antigravity ACP harness via `image-generator` subagent (`generate_image`; model undisclosed in tool metadata, ~1 MP Gemini/Imagen tier per `originals/research/assets/image-gen-capabilities.md`)
- **Prompts completed:** `0 / 7`
- **Total `generate_image` calls used:** `1` (Prompt 1 failed immediately with HTTP 429; stopped per shoot-out rules without retrying or queuing Prompts 2–7)
- **Total elapsed time:** `14 s` (subagent launch + 1 failed `generate_image` call: `~10 s` execution)
- **Raw outputs dir:** `originals/research/assets/shootout/agy/raw/` (none produced; pattern `originals/research/assets/shootout/*/raw/` added to root `.gitignore`)

## Quota Wall Hit

Prompt 1 immediately hit the 5-hour rolling quota wall already exhausted by the earlier pilot run logged in `originals/research/assets/image-gen-capabilities.md` (~11 calls / 5 hours; previously reported `4h50m0s` remaining ~19 minutes earlier).

**Exact verbatim error message:**

```text
Encountered error in tool execution: image generation quota exceeded, try again later: transport error (ResourceExhausted, HTTP 429): You have exhausted your capacity on this model. Your quota will reset after 4h30m57s.: RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Your quota will reset after 4h30m57s.
```

- **Timestamp of error:** `2026-11-27 09:46:25 +05:30` (`2026-11-27T04:16:25Z`)
- **Reported reset window:** `4h30m57s`
- **Estimated reset time:** `2026-11-27 14:17:22 +05:30` (`2026-11-27T08:47:22Z`)

## Per-Image Log

| #   | File                                  | Model / Tool                         | Requested vs Actual Size                              | Time Taken           | Retries | Quota / Limit Message                                                                                                  | Notes (style fidelity, cultural accuracy, `#FF00FF` keying flatness, 100% detail, artefacts, #7 vs #4 consistency) |
| --- | ------------------------------------- | ------------------------------------ | ----------------------------------------------------- | -------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 1   | `01-full-moon.webp` _(not generated)_ | `image-generator` / `generate_image` | Requested `1:1` (expected `1024×1024`) · Actual: none | `14 s` (call failed) | `0`     | `RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Your quota will reset after 4h30m57s.` | Not generated — hit quota wall on call 1.                                                                          |
| 2   | `02-rann-panorama.webp` _(skipped)_   | `image-generator` / `generate_image` | Requested `16:9` (expected `1376×768`) · Actual: none | `0 s`                | `0`     | Skipped after Prompt 1 `RESOURCE_EXHAUSTED (code 429)`                                                                 | Not attempted — stopped at quota wall.                                                                             |
| 3   | `03-toran.webp` _(skipped)_           | `image-generator` / `generate_image` | Requested `16:9` (expected `1376×768`) · Actual: none | `0 s`                | `0`     | Skipped after Prompt 1 `RESOURCE_EXHAUSTED (code 429)`                                                                 | Not attempted — stopped at quota wall.                                                                             |
| 4   | `04-couple-portrait.webp` _(skipped)_ | `image-generator` / `generate_image` | Requested `1:1` (expected `1024×1024`) · Actual: none | `0 s`                | `0`     | Skipped after Prompt 1 `RESOURCE_EXHAUSTED (code 429)`                                                                 | Not attempted — stopped at quota wall.                                                                             |
| 5   | `05-garba-ring.webp` _(skipped)_      | `image-generator` / `generate_image` | Requested `1:1` (expected `1024×1024`) · Actual: none | `0 s`                | `0`     | Skipped after Prompt 1 `RESOURCE_EXHAUSTED (code 429)`                                                                 | Not attempted — stopped at quota wall.                                                                             |
| 6   | `06-rooftop-couple.webp` _(skipped)_  | `image-generator` / `generate_image` | Requested `3:2` · Actual: none                        | `0 s`                | `0`     | Skipped after Prompt 1 `RESOURCE_EXHAUSTED (code 429)`                                                                 | Not attempted — stopped at quota wall.                                                                             |
| 7   | `07-couple-varmala.webp` _(skipped)_  | `image-generator` / `generate_image` | Requested `1:1` (ref: Prompt 4) · Actual: none        | `0 s`                | `0`     | Skipped after Prompt 1 `RESOURCE_EXHAUSTED (code 429)`                                                                 | Not attempted — stopped at quota wall (also depends on Prompt 4 output as `ImagePaths` reference).                 |

## Next Step

Re-run this shoot-out after **`2026-11-27 14:17:22 +05:30` (`08:47:22Z`)** when the 5-hour Antigravity image-generation quota resets (7 prompts fit comfortably inside the ~11-call / 5-hour ceiling if no other generations consume the window first, leaving up to 4 spare calls for retries).
