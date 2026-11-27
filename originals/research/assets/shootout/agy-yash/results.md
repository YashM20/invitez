# T1 "Rann" Hero Style Exploration & Account Limit Test — Antigravity (`agy-yash`)

## Summary

- **Date / time:** `2026-11-27 10:11:05` – `10:13:13 +05:30` (`2026-11-27T04:41:05Z` – `04:43:13Z`)
- **Harness / tool:** Antigravity ACP harness via `image-generator` subagent (`generate_image`)
- **Images generated:** `0` (all `7` `generate_image` calls failed with upstream `HTTP 500 INTERNAL`)
- **Calls attempted:** `7` (`4` × `9:16`, `1` × `3:4`, `1` × `16:9`, `1` × `1:1`)
- **Quota / 429 status:** Not reached / unknown on this account. No `429 RESOURCE_EXHAUSTED` or reset window was returned because the image-generation backend returned `INTERNAL (code 500)` on every call (~12–17 s after invocation).
- **`.gitignore` check:** Confirmed root `.gitignore` line 48 contains `originals/research/assets/shootout/*/raw/`.
- **Raw / WebP / composite outputs:** None generated (`originals/research/assets/shootout/agy-yash/raw/` is empty).

---

## Verbatim Error Returned on All 7 Calls

```text
Encountered error in tool execution: image failed to generate: transport error (Internal, HTTP 500): Internal error encountered.: INTERNAL (code 500): Internal error encountered.
```

No `429` status code, quota count, or reset time was returned by the tool.

---

## Diagnostic & Limits Call Log

| #   | Timestamp (`+05:30` / UTC)                          | Duration                          | Aspect | `ImageName`              | Mode                                | Outcome / Verbatim Error                                    |
| --- | --------------------------------------------------- | --------------------------------- | ------ | ------------------------ | ----------------------------------- | ----------------------------------------------------------- |
| 1   | `10:11:05` → `10:11:26` (`04:41:05Z` → `04:41:26Z`) | `~21 s` (launch) / `~17 s` (exec) | `9:16` | `hero_a_chainstitch`     | Parallel (with #2)                  | Failed — `INTERNAL (code 500): Internal error encountered.` |
| 2   | `10:11:06` → `10:11:26` (`04:41:06Z` → `04:41:26Z`) | `~20 s` (launch) / `~15 s` (exec) | `9:16` | `hero_b_applique`        | Parallel (with #1)                  | Failed — `INTERNAL (code 500): Internal error encountered.` |
| 3   | `10:11:33` → `10:11:51` (`04:41:33Z` → `04:41:51Z`) | `~18 s` (launch) / `~16 s` (exec) | `9:16` | `hero_a_chainstitch`     | Sequential (isolate concurrency)    | Failed — `INTERNAL (code 500): Internal error encountered.` |
| 4   | `10:12:00` → `10:12:17` (`04:42:00Z` → `04:42:17Z`) | `~17 s` (launch) / `~15 s` (exec) | `9:16` | `hero_a_chainstitch_v2`  | Sequential (removed `#hex` codes)   | Failed — `INTERNAL (code 500): Internal error encountered.` |
| 5   | `10:12:32` → `10:12:48` (`04:42:32Z` → `04:42:48Z`) | `~16 s` (launch) / `~14 s` (exec) | `3:4`  | `hero_a_chainstitch_3x4` | Parallel (with #6, verified ratio)  | Failed — `INTERNAL (code 500): Internal error encountered.` |
| 6   | `10:12:33` → `10:12:50` (`04:42:33Z` → `04:42:50Z`) | `~17 s` (launch) / `~14 s` (exec) | `16:9` | `test_16x9`              | Parallel (with #5, short prompt)    | Failed — `INTERNAL (code 500): Internal error encountered.` |
| 7   | `10:12:59` → `10:13:13` (`04:42:59Z` → `04:43:13Z`) | `~14 s` (launch) / `~12 s` (exec) | `1:1`  | `diag_minimal`           | Sequential (minimal neutral prompt) | Failed — `INTERNAL (code 500): Internal error encountered.` |

**Isolation conclusion:** Because `9:16`, `3:4`, `16:9`, and `1:1` all failed identically—both in parallel and sequentially, with long Kutchi prompts and with a 10-word neutral lamp prompt—the failure is an upstream `generate_image` HTTP 500 outage/block on this account/endpoint, not a prompt, hex-code, concurrency, or aspect-ratio issue.

---

## Step 1: Hero Style Variant Prompts (Verbatim) & Status

### Variant (a) — Dense Traditional Kutchi Chain-Stitch on Indigo Cloth (`hero_a_chainstitch`) — ATTEMPTED (Calls #1, #3, #4, #5)

- **Attempted prompt (Calls #1, #3 — `9:16`):**
  > Vertical 9:16 illustration of dusk over the Great Rann of Kutch salt flats, rendered entirely in dense traditional Kutchi chain-stitch embroidery on deep night-indigo cotton cloth (#1B2140). Very low horizon with cracked white salt crust (#F2EEE4) stitched in flowing concentric cream and silver-grey chain-stitch lines, three small distant circular bhunga mud huts with conical thatched roofs in earthy terracotta (#A9785A) and gold thread on the far horizon, a luminous full moon rising in the upper sky surrounded by stitched rays and tiny round abhla mirrors, and an ornate Kutchi embroidered toran of triangular flaps in madder red (#B3262E), marigold yellow (#E3A21A), and leaf green (#2F7D5B) studded with real glass mirror discs hanging across the very top edge. Tactile handmade thread relief, visible stitch direction and cloth weave, rich heirloom textile craft, no text, no people, no watermark.
- **No-hex variant prompt (Call #4 `9:16`, Call #5 `3:4`):**
  > Vertical illustration of dusk over the Great Rann of Kutch salt flats, rendered entirely in dense traditional Kutchi chain-stitch embroidery on deep night-indigo cotton cloth. Very low horizon with cracked white salt crust stitched in flowing concentric cream and silver-grey chain-stitch lines, three small distant circular bhunga mud huts with conical thatched roofs in earthy terracotta and gold thread on the far horizon, a luminous full moon rising in the upper sky surrounded by stitched rays and tiny round abhla mirrors, and an ornate Kutchi embroidered toran of triangular flaps in madder red, marigold yellow, and leaf green studded with real glass mirror discs hanging across the very top edge. Tactile handmade thread relief, visible stitch direction and cloth weave, rich heirloom textile craft, no text, no people, no watermark.
- **Short `16:9` diagnostic prompt (Call #6):**
  > Wide landscape illustration of dusk over the Great Rann of Kutch salt flats, rendered in traditional Kutchi chain-stitch embroidery on deep night-indigo cotton cloth, low horizon, cracked white salt crust, three small distant circular bhunga huts, rising full moon, embroidered mirror-work toran along the top edge, no text, no people.
- **Verdict:** Not generated (blocked by HTTP 500).

### Variant (b) — Appliqué Patchwork (`ralli` quilt) with Bold Flat Shapes (`hero_b_applique`) — ATTEMPTED (Call #2)

- **Attempted prompt (`9:16`):**
  > Vertical 9:16 editorial textile illustration of dusk over the white Rann of Kutch salt desert, crafted in traditional Kutchi and Sindhi appliqué patchwork (ralli quilt) with bold cut-fabric shapes and crisp running-stitch and blanket-stitch seams. Deep indigo and twilight plum fabric sky patches, a crisp layered cream-cloth rising full moon, a very low horizon with geometric cut-cloth silhouettes of three small round bhunga huts with conical roofs, broad angular patches of ivory and pale blue-grey cotton forming the cracked salt flats below, and a bold symmetrical appliqué toran with madder red (#B3262E), marigold (#E3A21A), and emerald (#2F7D5B) triangular pendants and circular foil mirrors draped across the top edge. Flat graphic folk-quilt aesthetic, clean layered fabric edges, subtle woven cotton grain, no text, no people, no watermark.
- **Verdict:** Not generated (blocked by HTTP 500).

### Variant (c) — Soft, Premium Editorial Illustration with Subtle Embroidery Texture — NOT ATTEMPTED (Stopped at HTTP 500 wall)

- **Planned prompt (`9:16`):**
  > Vertical 9:16 luxury editorial wedding illustration of dusk over the white Rann of Kutch salt flats, blending soft gouache-and-ink atmospheric painting with delicate subtle embroidery accents. Vast serene ivory-white cracked salt desert (#F2EEE4) with cool lavender-grey shadows (#C9CEDB) meeting a very low horizon beneath a velvety night-indigo dusk sky (#1B2140) with a warm horizon glow. Three tiny distant circular bhunga mud huts with conical thatched roofs glow softly on the left horizon; a luminous full moon rises in the upper sky with fine silver-thread halo rays; across the top edge hangs a refined, airy Kutchi toran of madder red (#B3262E) and marigold (#E3A21A) embroidered scallops dotted with gleaming round mirror discs and delicate stitched tassel details. Calm negative space in the upper-middle sky for typography, understated museum-grade craft, no text, no people, no watermark.
- **Verdict:** Not attempted after 7/7 upstream HTTP 500 failures.

### Variant (d) — Luxurious Gold-and-Mirror Couture Embroidery Look — NOT ATTEMPTED (Stopped at HTTP 500 wall)

- **Planned prompt (`9:16`):**
  > Vertical 9:16 opulent luxury couture embroidery artwork of dusk over the Rann of Kutch salt flats, crafted like an heirloom bridal lehenga panel in fine zardozi metallic gold thread, silk satin-stitch, pearl beads, and gleaming Kutchi abhla mirror-work on rich midnight-indigo raw silk (#1B2140). At the bottom, shimmering ivory silk-thread and silver zari hexagonal salt-crust flats lead to a low horizon with delicately beaded circular bhunga huts with golden thatched roofs. Above, a radiant pearl-and-mirror full moon rises in a star-flecked indigo silk sky, framed across the top edge by a lavish scalloped couture toran in madder red velvet (#B3262E), antique gold threadwork, marigold silk tassels (#E3A21A), and faceted round mirrors catching warm candlelight highlights. High-craft textile macro detail, jewel-like elegance, no text, no people, no watermark.
- **Verdict:** Not attempted after 7/7 upstream HTTP 500 failures.

### Minimal Diagnostic Prompt (`diag_minimal`) — ATTEMPTED (Call #7)

- **Attempted prompt (`1:1`):**
  > A small brass oil lamp on a plain white background, simple watercolor illustration
- **Verdict:** Failed with the identical `INTERNAL (code 500)` error, confirming the service failure is independent of prompt content.

---

## Step 2: Parallax Layers (`#FF00FF`) & Composite Preview — BLOCKED

- **Status:** Not attempted. Step 2 requires selecting a winning hero image from Step 1 to pass as `ImagePaths` style reference for the 4 separate `#FF00FF` layers (`sky + moon`, `far salt horizon + bhunga huts`, `near salt crust`, `foreground toran`) and building the Pillow stacked-layer composite preview.
- **Recommended style & ₹4,000 commercial verdict:** **Cannot be evaluated** — zero images were produced, so no visual quality verdict, style recommendation, or layer-stacking evaluation can be made from observed outputs.
