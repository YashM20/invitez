# Status

| phase          | state       | owner      | notes                                                                                                                                                                                                                                                 |
| -------------- | ----------- | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0 scaffold     | done        | build-lead | git initialized (research binaries excluded), Bun + Vite 6.4.6 + React 19.3.1 + motion 14.14.0 + lenis 1.1.9 + Tailwind v4 + zustand + oxlint/oxfmt; `bun run check` green; gallery stub at `/` and `/t/<slug>`                                       |
| 1 pipelines    | done        | build-lead | `scripts/assets.ts` (37 raster images + 21 srcSet variants -> AVIF+WebP, 109 fonts self-hosted), `scripts/port.ts` (44 files ported, Watermark/FloatingButton/rzp.io stripped), `scripts/verify.ts` + `verify_runner.py` (sanity-tested on live site) |
| 2 shim + City  | in progress | build-lead | core Framer runtime shim + City verification                                                                                                                                                                                                          |
| 3 City family  | not started |            |                                                                                                                                                                                                                                                       |
| 4 remaining    | not started |            |                                                                                                                                                                                                                                                       |
| 5 TypeGPU      | not started |            |                                                                                                                                                                                                                                                       |
| 6 shell + perf | not started |            |                                                                                                                                                                                                                                                       |

## Template claims and diff results

| template | claimed by | 390     | 1024    | 1440    | intro   | interactions |
| -------- | ---------- | ------- | ------- | ------- | ------- | ------------ |
| city     | build-lead | pending | pending | pending | pending | pending      |
