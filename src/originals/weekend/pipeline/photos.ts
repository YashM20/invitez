/**
 * Weekend photo pipeline (build-time only; never imported by the app).
 *
 *   bun src/originals/weekend/pipeline/photos.ts
 *   bun src/originals/weekend/pipeline/photos.ts --only=hero-morning
 *
 * Reads `sources.json`, loads each source (repo-relative file or URL cached in OS temp),
 * crops, applies Weekend's warm sunlit sandstone/linen/evening film grade, exports AVIF + WebP
 * at 480 / 960 / 1600 px wide (<= 250 KB each), writes `../assets.manifest.json`, generates
 * a light linen-mineral grain tile, and writes `public/o/weekend/CREDITS.md`.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import sharp, { type Sharp } from "sharp";

type Grade = "morning" | "golden" | "evening" | "warm-couple";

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
const PUBLIC_BASE = "/o/weekend";
const WIDTHS = [480, 960, 1600] as const;
const MAX_EDGE = 2000;
const MAX_BYTES = 250 * 1024;
const CACHE = join(tmpdir(), "weekend-photo-cache");

/**
 * Cohesive Aman-resort hospitality film grades:
 * - morning: airy sunlit limestone highlights (#FAF6EE), gentle lifted walnut shadows (#241F1B)
 * - golden: warm Udaipur sandstone highlights (#F7E9D4), rich warm umber shadows (#221A14)
 * - evening: warm candlelit tungsten highlights (#F3E2C6), deep espresso shadows (#191512)
 * - warm-couple: preserves natural South Asian skin warmth while lifting shadows for linen harmony
 */
const GRADES: Record<
  Grade,
  { hi: [number, number, number]; sh: [number, number, number]; lean: number; contrast: number }
> = {
  morning: { hi: [250, 245, 236], sh: [34, 30, 26], lean: 0.16, contrast: 1.03 },
  golden: { hi: [248, 234, 212], sh: [32, 24, 19], lean: 0.18, contrast: 1.05 },
  evening: { hi: [244, 228, 200], sh: [24, 20, 17], lean: 0.14, contrast: 1.06 },
  "warm-couple": { hi: [248, 240, 228], sh: [30, 24, 20], lean: 0.1, contrast: 1.04 },
};

async function load(src: string): Promise<Buffer> {
  if (!/^https?:/.test(src)) {
    const file = join(ROOT, src);
    if (!existsSync(file)) throw new Error(`[weekend-photos] missing source file ${src}`);
    return readFileSync(file);
  }
  mkdirSync(CACHE, { recursive: true });
  const cached = join(CACHE, createHash("sha1").update(src).digest("hex") + ".bin");
  if (existsSync(cached) && statSync(cached).size > 0) return readFileSync(cached);
  const url = new URL(src);
  if (url.hostname === "images.pexels.com") url.search = "?auto=compress&cs=tinysrgb&w=2400";
  const res = await fetch(url, { headers: { "User-Agent": "invitez-weekend-pipeline/1.0" } });
  if (!res.ok) throw new Error(`[weekend-photos] ${res.status} fetching ${src}`);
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
  if (!meta.width || !meta.height) throw new Error(`[weekend-photos] ${s.key}: unreadable image`);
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
      let quality = fmt === "avif" ? 56 : 78;
      for (;;) {
        const pipe = sharp(graded).resize({ width: tw });
        const buf = await (
          fmt === "avif" ? pipe.avif({ quality, effort: 4 }) : pipe.webp({ quality, effort: 5 })
        ).toBuffer();
        if (buf.length <= MAX_BYTES || quality <= 30) {
          if (buf.length > MAX_BYTES) {
            throw new Error(`[weekend-photos] ${s.key}-${tw}.${fmt} is ${buf.length} B > budget`);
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

async function linenGrainTile(dir: string) {
  const size = 256;
  const px = Buffer.alloc(size * size * 2);
  let seed = 0x517cc1b7;
  const rand = () => {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    return (seed >>> 0) / 0xffffffff;
  };
  for (let i = 0; i < size * size; i++) {
    const v = Math.floor(rand() * 8);
    px[i * 2] = v < 4 ? 30 : 245;
    px[i * 2 + 1] = [28, 18, 10, 4, 4, 10, 18, 28][v];
  }
  const out = join(dir, "linen-grain.png");
  await sharp(px, { raw: { width: size, height: size, channels: 2 } })
    .png({ palette: true, colours: 8, compressionLevel: 9 })
    .toFile(out);
  const bytes = statSync(out).size;
  if (bytes > 30 * 1024) throw new Error(`[weekend-photos] linen grain tile ${bytes} B > 30 KB`);
}

const cfg = JSON.parse(readFileSync(join(HERE, "sources.json"), "utf8")) as {
  outDir?: string;
  photos: Source[];
};
const outRel = cfg.outDir ?? "photos";
const publicRoot = join(ROOT, "public/o/weekend");
const outDir = join(publicRoot, outRel);
mkdirSync(outDir, { recursive: true });
await linenGrainTile(publicRoot);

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
      throw new Error(`[weekend-photos] --only skips ${s.key}, which has no previous entry`);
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
    `| \`${s.key}\` | ${/^https?:/.test(s.src) ? `[source](${s.page})` : `\`${s.src}\``} | ${s.author} | ${s.licence} | ${/^https?:/.test(s.src) ? "COPYRIGHTED — replace before selling" : "own"} |`,
);

writeFileSync(
  join(publicRoot, "CREDITS.md"),
  [
    "# Weekend — Media, Audio & Typography Credits",
    "",
    "> **COPYRIGHTED — replace before selling.** Stock photographs (Unsplash, Pexels, Wikimedia",
    "> Commons) and the music are third-party works used for a personal demo. Rows marked",
    "> `own` are our generated demo couple. Credited visibly in the page footer.",
    "",
    "Generated by `src/originals/weekend/pipeline/photos.ts` from `pipeline/sources.json`.",
    "Every photograph is colour-graded for Weekend's sunlit linen / golden sandstone / evening espresso",
    `palettes and exported as AVIF + WebP at ${WIDTHS.join("/")} px wide (long edge ≤ ${MAX_EDGE}, each ≤ 250 KB).`,
    "",
    "## Photographs",
    "",
    "| key | source | author | licence | status |",
    "| --- | --- | --- | --- | --- |",
    ...rows,
    "",
    "## Music",
    "",
    '- `"Evening Fall (Harp)"` by **Kevin MacLeod** (<https://incompetech.com>) — Licensed under **Creative Commons: By Attribution 4.0 (CC BY 4.0)** (<https://creativecommons.org/licenses/by/4.0/>). Transcoded to 64 kbps AAC (`public/o/weekend/audio/score.m4a`).',
    "",
    "## Fonts (Self-Hosted WOFF2 · SIL OFL 1.1)",
    "",
    "- **Newsreader** — Production Type (SIL OFL 1.1, `fonts/OFL-newsreader.txt`)",
    "- **Plus Jakarta Sans** — Tokotype (SIL OFL 1.1, `fonts/OFL-plusjakartasans.txt`)",
    "- **Tiro Devanagari Marathi** — Tiro Typeworks (SIL OFL 1.1, `fonts/OFL-tirodevanagarimarathi.txt`)",
    "- **Mukta** — Ek Type (SIL OFL 1.1, `fonts/OFL-mukta.txt`)",
    "- **IBM Plex Mono** — IBM (SIL OFL 1.1, `fonts/OFL-ibmplexmono.txt`)",
    "",
    "## Surface Texture",
    "",
    "- `linen-grain.png` — Procedurally generated 256×256 subtle mineral-linen noise tile (own generated asset, < 30 KB).",
    "",
  ].join("\n"),
);

writeFileSync(
  manifestPath,
  JSON.stringify({ grain: `${PUBLIC_BASE}/linen-grain.png`, photos: manifest }, null, 2) + "\n",
);
