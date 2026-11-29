/**
 * Monogram photo pipeline (build-time only; never imported by the app).
 *
 *   bun src/originals/monogram/pipeline/photos.ts
 *
 * Reads `sources.json`, grades each frame to Monogram's crisp editorial palette
 * (warm ivory highlights, rich espresso shadows, clean skin tones), and writes
 * AVIF + WebP at 480 / 960 / 1440 px into `public/o/monogram/photos/`.
 * Also writes `../assets.manifest.json` and `public/o/monogram/CREDITS.md`.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import sharp, { type Sharp } from "sharp";

type Grade = "atelier" | "sunlit" | "editorial" | "evening";

interface Source {
  key: string;
  src: string;
  page: string;
  author: string;
  licence: string;
  alt: string;
  focus: [number, number];
  crop?: [number, number, number, number];
  grade: Grade;
  exposure?: number;
}

const ROOT = resolve(import.meta.dir, "../../../..");
const HERE = import.meta.dir;
const PUBLIC_BASE = "/o/monogram";
const WIDTHS = [480, 960, 1440] as const;
const MAX_EDGE = 1800;
const MAX_BYTES = 180 * 1024;
const CACHE = join(tmpdir(), "mg-photo-cache");

/**
 * Crisp fashion-house editorial grades (Jacquemus / Lemaire / Aesop):
 * gentle saturation discipline, warm bone highlights (#F6F2EB), clean deep espresso shadows (#181614).
 */
const GRADES: Record<
  Grade,
  { hi: [number, number, number]; sh: [number, number, number]; lean: number; contrast: number }
> = {
  atelier: { hi: [248, 244, 236], sh: [20, 18, 16], lean: 0.14, contrast: 1.06 },
  sunlit: { hi: [250, 246, 238], sh: [26, 22, 19], lean: 0.16, contrast: 1.04 },
  editorial: { hi: [246, 240, 230], sh: [22, 19, 17], lean: 0.22, contrast: 1.08 },
  evening: { hi: [246, 238, 224], sh: [18, 16, 15], lean: 0.16, contrast: 1.07 },
};

async function load(src: string): Promise<Buffer> {
  if (!/^https?:/.test(src)) {
    const file = join(ROOT, src);
    if (!existsSync(file)) throw new Error(`[monogram-photos] missing source file ${src}`);
    return readFileSync(file);
  }
  mkdirSync(CACHE, { recursive: true });
  const cached = join(CACHE, createHash("sha1").update(src).digest("hex") + ".bin");
  if (existsSync(cached) && statSync(cached).size > 0) return readFileSync(cached);
  const url = new URL(src);
  if (url.hostname === "images.pexels.com") url.search = "?auto=compress&cs=tinysrgb&w=2000";
  const res = await fetch(url);
  if (!res.ok) throw new Error(`[monogram-photos] ${res.status} fetching ${src}`);
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(cached, buf);
  return buf;
}

function gradePipeline(img: Sharp, grade: Grade, exposure = 1): Sharp {
  const g = GRADES[grade];
  const l = [0.2126, 0.7152, 0.0722];
  const m = [0, 1, 2].map((row) =>
    [0, 1, 2].map((col) => g.lean * l[col] + (1 - g.lean) * (row === col ? 1 : 0)),
  );
  const c = g.contrast;
  return img
    .linear(exposure, 0)
    .recomb(m as [[number, number, number], [number, number, number], [number, number, number]])
    .linear(c, -(c - 1) * 128)
    .linear(
      [0, 1, 2].map((i) => (g.hi[i] - g.sh[i]) / 255),
      [0, 1, 2].map((i) => g.sh[i]),
    );
}

async function processPhoto(s: Source, outDir: string) {
  const input = await load(s.src);
  let base = sharp(input).rotate();
  const meta = await base.metadata();
  if (!meta.width || !meta.height) throw new Error(`[monogram-photos] ${s.key}: unreadable image`);
  let w = meta.width;
  let h = meta.height;
  if (s.crop) {
    const [cl, ct, cw, ch] = s.crop;
    const region = {
      left: Math.round(cl * w),
      top: Math.round(ct * h),
      width: Math.round(cw * w),
      height: Math.round(ch * h),
    };
    base = sharp(await base.extract(region).toBuffer());
    w = region.width;
    h = region.height;
  }

  const graded = await gradePipeline(base, s.grade, s.exposure)
    .toColourspace("srgb")
    .png()
    .toBuffer();

  const scale = Math.min(1, MAX_EDGE / Math.max(w, h));
  const fullW = Math.round(w * scale);
  const widths = [...new Set(WIDTHS.map((tw) => Math.min(tw, fullW)))];

  for (const tw of widths) {
    for (const fmt of ["avif", "webp"] as const) {
      let quality = fmt === "avif" ? 54 : 78;
      for (;;) {
        const pipe = sharp(graded).resize({ width: tw });
        const buf = await (
          fmt === "avif" ? pipe.avif({ quality, effort: 4 }) : pipe.webp({ quality, effort: 5 })
        ).toBuffer();
        if (buf.length <= MAX_BYTES || quality <= 32) {
          if (buf.length > MAX_BYTES) {
            throw new Error(`[monogram-photos] ${s.key}-${tw}.${fmt} is ${buf.length} B > budget`);
          }
          writeFileSync(join(outDir, `${s.key}-${tw}.${fmt}`), buf);
          break;
        }
        quality -= 6;
      }
    }
  }

  const height = Math.min(MAX_EDGE, Math.round((h / w) * fullW));
  return { width: fullW, height, widths };
}

const cfg = JSON.parse(readFileSync(join(HERE, "sources.json"), "utf8")) as {
  outDir?: string;
  photos: Source[];
};
const outRel = cfg.outDir ?? "photos";
const outDir = join(ROOT, "public/o/monogram", outRel);
mkdirSync(outDir, { recursive: true });

const only = process.argv
  .find((a) => a.startsWith("--only="))
  ?.slice(7)
  .split(",");
const manifestPath = join(HERE, "../assets.manifest.json");
const previous =
  only && existsSync(manifestPath)
    ? (JSON.parse(readFileSync(manifestPath, "utf8")).photos as Record<string, unknown>)
    : {};

const manifest: Record<string, unknown> = {};
for (const s of cfg.photos) {
  if (only && !only.includes(s.key)) {
    if (!previous[s.key]) {
      throw new Error(`[monogram-photos] --only skips ${s.key}, which has no previous entry`);
    }
    manifest[s.key] = previous[s.key];
    continue;
  }
  const r = await processPhoto(s, outDir);
  manifest[s.key] = {
    base: `${PUBLIC_BASE}/${outRel}/${s.key}`,
    width: r.width,
    height: r.height,
    widths: r.widths,
    alt: s.alt,
    focus: s.focus,
  };
  console.log(`${s.key.padEnd(18)} ${r.width}×${r.height} [${r.widths.join(", ")}]`);
}

const rows = cfg.photos.map(
  (s) =>
    `| \`${s.key}\` | ${/^https?:/.test(s.src) ? `[source](${s.page})` : `\`${s.src}\``} | ${s.author} | ${s.licence} | ${s.grade} |`,
);

writeFileSync(
  join(ROOT, "public/o/monogram/CREDITS.md"),
  [
    "# Monogram — Asset Credits & Licences",
    "",
    "Every external and generated asset bundled under `public/o/monogram/` is listed below.",
    "All bundled fonts, audio, and stock photos use free/open licences (SIL OFL 1.1, CC BY 4.0, Pexels License),",
    "and demo-couple portraits are our own generated assets.",
    "",
    "**COPYRIGHTED — replace before selling.** Stock photos are third-party work used as demo",
    "placeholders. The same marker and a short credit line are shown visibly in the invitation's",
    "colophon (footer).",
    "",
    "## Typography (Self-Hosted Google Fonts)",
    "",
    "- **Fraunces** — Undercase Type — [Google Fonts](https://fonts.google.com/specimen/Fraunces) — **SIL OFL 1.1**",
    "- **DM Sans** — Colophon Foundry & Google — [Google Fonts](https://fonts.google.com/specimen/DM+Sans) — **SIL OFL 1.1**",
    "- **IBM Plex Mono** — Mike Abbink & Bold Monday — [Google Fonts](https://fonts.google.com/specimen/IBM+Plex+Mono) — **SIL OFL 1.1**",
    "- **Tiro Devanagari Marathi** — Tiro Typeworks — [Google Fonts](https://fonts.google.com/specimen/Tiro+Devanagari+Marathi) — **SIL OFL 1.1** (Marathi `locl` verified)",
    "- **Noto Sans Devanagari** — Google — [Google Fonts](https://fonts.google.com/specimen/Noto+Sans+Devanagari) — **SIL OFL 1.1** (Marathi `locl` verified)",
    "",
    "## Music",
    "",
    '- **"Infinite Perspective"** (`audio/atelier-score.m4a`) — Kevin MacLeod (incompetech.com) — **CC BY 4.0** (credited visibly in the invitation colophon).',
    "",
    "## Photography",
    "",
    "Generated by `src/originals/monogram/pipeline/photos.ts` from `pipeline/sources.json`.",
    `Exported as AVIF + WebP at ${WIDTHS.join("/")} px wide (capped at source, long edge ≤ ${MAX_EDGE}, each ≤ 180 KB).`,
    "",
    "| key | source | author | licence | grade |",
    "| --- | --- | --- | --- | --- |",
    ...rows,
    "",
  ].join("\n"),
);

writeFileSync(manifestPath, JSON.stringify({ photos: manifest }, null, 2) + "\n");
