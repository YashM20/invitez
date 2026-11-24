# Framer Build Fingerprint

Snapshot of the published Framer build of `https://www.missingpieceinvites.com/` captured in this repository. Use this to detect whether the live site has been republished since capture.

## Capture Metadata

| Field | Value |
|---|---|
| **Live URL** | `https://www.missingpieceinvites.com/` |
| **Capture date** | `2026-11-24` |
| **Published timestamp (HTML comment)** | `Nov 17, 2026, 11:32 AM UTC` |
| **Framer site ID (CDN path)** | `3bR6R2YrHoycodLqL6z8ep` (`https://framerusercontent.com/sites/3bR6R2YrHoycodLqL6z8ep/`) |
| **Framer site hash (`framerSiteId`)** | `b59e07eabc4895e072e22a0c6fed670cfb9b89108aaee0defa6398c5d1f028e0` |
| **HTML `<meta name="generator">`** | `Framer 559aa4d` |
| **Total chunks captured** | 111 `.mjs` chunks (381 extracted source files under `framer-source/src/`) |

## Core Runtime Chunk Hashes

| Role | Hashed Filename | Size (bytes) | SHA-256 |
|---|---|---:|---|
| **Main entrypoint** | `script_main.dJOktoGP.mjs` | 17,253 | `11c2907fd87b06ccf646f47ed09c023224e51b4175c5a480842a5904db86c80a` |
| **Framer runtime** | `framer.CkRZfaDr.mjs` | 431,260 | `544c5b49c7e13e4d87a14a0650166fa9a333968feb02b2c857eb93b99c1a87a6` |
| **Framer Motion** | `motion.DWIk71gU.mjs` | 154,944 | `279998b848c0a0522a7007f574c084b7f77e23e746b301806ffdd6fffcf932da` |
| **React** | `react.BaQrxSvd.mjs` | 145,081 | `a85a2bfe766d6dfa8ef2f5dd1d6da29862313088b3cf0fcd0899d183007f4fcb` |
| **Rolldown runtime** | `rolldown-runtime.Bi-D_2cA.mjs` | 244 | `7d48d4b615c3c358e8f680a9f3c18dbde02e565848e8986462f8259b8f7c7daa` |
| **Top-level deps** | `toplevel-deps.D9ZY1xlT.mjs` | 77,430 | `6a21df8b7163a42cd36f5c09af1f2cb5ab54bdd3c19d6a2d4357be2e9f761e20` |

## Re-Check Script

Run `_scripts/worker1/check_live.py` to fetch the live homepage and compare the referenced `script_main.*.mjs` and `framer.*.mjs` (plus supporting runtime chunks) against the fingerprint above:

```bash
python -I research/missingpieceinvites/_scripts/worker1/check_live.py
# Optionally also fetch script_main and framer chunks and verify their SHA-256:
python -I research/missingpieceinvites/_scripts/worker1/check_live.py --check-hashes
# Machine-readable JSON output:
python -I research/missingpieceinvites/_scripts/worker1/check_live.py --json
```

Exit codes: `0` = unchanged, `2` = live build changed, `1` = network/parse error.
