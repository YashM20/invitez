# Image-Model Shoot-out Results — Antigravity (`agy-yash`)

## Run Summary

- **Date / time:** `2026-11-27 10:10:26` – `10:12:50 +05:30` (`2026-11-27T04:40:26Z` – `04:42:50Z`)
- **Harness / tool:** Antigravity ACP harness via `image-generator` subagent (`default_api:generate_image`)
- **Prompts completed:** `0 / 7`
- **Total `generate_image` calls used:** `7` (Prompt 1 initial + 1 retry, plus 1 attempt each for Prompts 2, 3, 4, 6, 5; stopped without burning extra retries once all 6 independent prompts failed with identical HTTP 500; Prompt 7 skipped because it requires Prompt 4's output as `ImagePaths` reference)
- **Total elapsed time:** `2m 24s` (`144 s` wall clock across the 7 calls)
- **Raw outputs dir:** `originals/research/assets/shootout/agy-yash/raw/` (empty; covered by `originals/research/assets/shootout/*/raw/` in root `.gitignore`)
- **Concurrent run note:** A separate Rann hero diagnostic run logged in commit `58559b3` (`10:11:05`–`10:13:13 +05:30`) also hit the identical `HTTP 500 INTERNAL` on 7/7 calls on this account.

## Tool, Model & Quota Inspection

- **Exposed subagent / tool:** Main agent has no direct `generate_image` tool; image generation is exposed via `invoke_subagent` (`TypeName: "image-generator"`), which exposes `default_api:generate_image` (`Generate an image, or edit existing images, from a text prompt.`).
- **Parameters:**
  - `Prompt` (`STRING`, required): `What the image should depict, or how to edit the given images.`
  - `ImageName` (`STRING`, required): `Short descriptive name for the saved file.`
  - `AspectRatio` (`STRING`, optional, enum: `["1:1", "2:3", "3:2", "3:4", "4:3", "9:16", "16:9"]`): `Defaults to 1:1.`
  - `ImagePaths` (`ARRAY` of `STRING`, optional): `Images to edit, combine, or use as references.`
- **Model name visible:** None (not disclosed in tool schema, parameters, system environment, or error payload).
- **Sizes / resolution:** No resolution, quality, or seed parameter is exposed (only `AspectRatio`). Actual output pixel dimensions could not be measured on this account because every call failed before returning an image.
- **Quota / rate-limit info visible:** None in tool definitions or system environment, and **no HTTP 429 quota error or reset timer** was returned.

## Error / Failure Wall Hit

Instead of a 429 quota error (`RESOURCE_EXHAUSTED`), every single `generate_image` call across all 6 independent prompts (`1:1`, `16:9`, and `3:2`; Kutchi embroidery, `#FF00FF` background, and candid rooftop photo) failed with an internal server error (HTTP 500).

**Exact verbatim error message (identical on all 7 calls):**

```text
Encountered error in tool execution: image failed to generate: transport error (Internal, HTTP 500): Internal error encountered.: INTERNAL (code 500): Internal error encountered.
```

- **Timestamp range of errors:** `2026-11-27 10:10:52` – `10:12:50 +05:30` (`2026-11-27T04:40:52Z` – `04:42:50Z`)
- **Reset time reported:** None (HTTP 500 `INTERNAL`, not HTTP 429 `RESOURCE_EXHAUSTED`)

## Per-Image Log

| #   | File                                        | Model / Tool                                             | Requested vs Actual Size                       | Time Taken                       | Retries | Quota / Limit / Error Message                                                                                                      | Notes (style fidelity, cultural accuracy, `#FF00FF` keying flatness, 100% detail, artefacts, #7 vs #4 consistency) |
| --- | ------------------------------------------- | -------------------------------------------------------- | ---------------------------------------------- | -------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 1   | `01-full-moon.webp` _(not generated)_       | `image-generator` / `generate_image` (model undisclosed) | Requested `1:1` · Actual: none                 | `26 s` (call 1) + `23 s` (retry) | `1`     | `INTERNAL (code 500): Internal error encountered.` (no 429 quota message; same verbatim error on initial call and 1 allowed retry) | Not generated — failed on both attempts with HTTP 500.                                                             |
| 2   | `02-rann-panorama.webp` _(not generated)_   | `image-generator` / `generate_image` (model undisclosed) | Requested `16:9` · Actual: none                | `24 s`                           | `0`     | `INTERNAL (code 500): Internal error encountered.` (no 429 quota message)                                                          | Not generated — failed on attempt 1 with HTTP 500; retry skipped after backend-wide 500 pattern.                   |
| 3   | `03-toran.webp` _(not generated)_           | `image-generator` / `generate_image` (model undisclosed) | Requested `16:9` · Actual: none                | `24 s`                           | `0`     | `INTERNAL (code 500): Internal error encountered.` (no 429 quota message)                                                          | Not generated — failed on attempt 1 with HTTP 500; retry skipped after backend-wide 500 pattern.                   |
| 4   | `04-couple-portrait.webp` _(not generated)_ | `image-generator` / `generate_image` (model undisclosed) | Requested `1:1` · Actual: none                 | `28 s`                           | `0`     | `INTERNAL (code 500): Internal error encountered.` (no 429 quota message)                                                          | Not generated — failed on attempt 1 with HTTP 500; blocks Prompt 7 reference input.                                |
| 5   | `05-garba-ring.webp` _(not generated)_      | `image-generator` / `generate_image` (model undisclosed) | Requested `1:1` · Actual: none                 | `18 s`                           | `0`     | `INTERNAL (code 500): Internal error encountered.` (no 429 quota message)                                                          | Not generated — failed on attempt 1 with HTTP 500; retry skipped after backend-wide 500 pattern.                   |
| 6   | `06-rooftop-couple.webp` _(not generated)_  | `image-generator` / `generate_image` (model undisclosed) | Requested `3:2` · Actual: none                 | `20 s`                           | `0`     | `INTERNAL (code 500): Internal error encountered.` (no 429 quota message)                                                          | Not generated — failed on attempt 1 with HTTP 500 (rules out `#FF00FF`/embroidery prompt-specific rejection).      |
| 7   | `07-couple-varmala.webp` _(skipped)_        | `image-generator` / `generate_image` (model undisclosed) | Requested `1:1` (ref: Prompt 4) · Actual: none | `0 s`                            | `0`     | Skipped — depends on Prompt 4 output via `ImagePaths`                                                                              | Not attempted — Prompt 4 produced no reference image and all calls hit HTTP 500.                                   |
