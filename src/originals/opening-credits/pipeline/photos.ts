/**
 * Opening Credits photo pipeline (build-time only; never imported by the app).
 *
 *   bun src/originals/opening-credits/pipeline/photos.ts
 *
 * Reads `sources.json`, fetches each source (URL or repo-relative file, cached in the OS temp dir),
 * crops, grades it to the template's shared duotone-leaning look, and writes AVIF + WebP at several
 * widths to `public/o/opening-credits/<outDir>/`. Then writes `../assets.manifest.json`, which is the
 * only thing the template reads. It also writes the 256 px grain tile.
 *
 * Swapping in real photos = editing `sources.json` (`src`, `outDir`) and re-running this script.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import sharp, { type Sharp } from "sharp";

type Grade = "morning" | "day" | "dusk" | "night";

interface Source {
  key: string;
  src: string;
  page: string;
  author: string;
  licence: string;
  alt: string;
  /** Focal point 0..1 after cropping (drives object-position). */
  focus: [number, number];
  /** Optional crop as fractions of the source: [left, top, width, height]. */
  crop?: [number, number, number, number];
  grade: Grade;
  /** Exposure multiplier before grading (1 = as shot). */
  exposure?: number;
}

const ROOT = resolve(import.meta.dir, "../../../..");
const HERE = import.meta.dir;
const PUBLIC_BASE = "/o/opening-credits";
const WIDTHS = [480, 960, 1600] as const;
const MAX_EDGE = 2000;
const MAX_BYTES = 250 * 1024;
const CACHE = join(tmpdir(), "oc-photo-cache");

/**
 * The shared look: shadows #14110F, highlights #F1E7D6 (concepts.md, T2-A). Each time of day nudges the
 * highlight and how far the colour leans to the duotone, so scenes progress morning → night.
 */
const GRADES: Record<
  Grade,
  { hi: [number, number, number]; sh: [number, number, number]; lean: number; contrast: number }
> = {
  morning: { hi: [236, 232, 222], sh: [20, 18, 17], lean: 0.62, contrast: 1.06 },
  day: { hi: [241, 231, 214], sh: [20, 17, 15], lean: 0.66, contrast: 1.08 },
  dusk: { hi: [246, 222, 186], sh: [22, 16, 13], lean: 0.62, contrast: 1.1 },
  night: { hi: [236, 212, 172], sh: [16, 13, 12], lean: 0.7, contrast: 1.14 },
};

async function load(src: string): Promise<Buffer> {
  if (!/^https?:/.test(src)) {
    const file = join(ROOT, src);
    if (!existsSync(file)) throw new Error(`[oc-photos] missing source file ${src}`);
    return readFileSync(file);
  }
  mkdirSync(CACHE, { recursive: true });
  const cached = join(CACHE, createHash("sha1").update(src).digest("hex") + ".bin");
  if (existsSync(cached) && statSync(cached).size > 0) return readFileSync(cached);
  const url = new URL(src);
  if (url.hostname === "images.pexels.com") url.search = "?auto=compress&cs=tinysrgb&w=2400";
  const res = await fetch(url);
  if (!res.ok) throw new Error(`[oc-photos] ${res.status} fetching ${src}`);
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(cached, buf);
  return buf;
}

function gradePipeline(img: Sharp, grade: Grade, exposure = 1): Sharp {
  const g = GRADES[grade];
  const l = [0.2126, 0.7152, 0.0722];
  // Lean each channel towards luminance (a partial desaturation that keeps a memory of colour).
  const m = [0, 1, 2].map((row) =>
    [0, 1, 2].map((col) => g.lean * l[col] + (1 - g.lean) * (row === col ? 1 : 0)),
  );
  const c = g.contrast;
  return (
    img
      .linear(exposure, 0)
      .recomb(m as [[number, number, number], [number, number, number], [number, number, number]])
      // Contrast around mid-grey, then map black→shadow and white→highlight per channel.
      .linear(c, -(c - 1) * 128)
      .linear(
        [0, 1, 2].map((i) => (g.hi[i] - g.sh[i]) / 255),
        [0, 1, 2].map((i) => g.sh[i]),
      )
  );
}

async function processPhoto(s: Source, outDir: string) {
  const input = await load(s.src);
  let base = sharp(input).rotate();
  const meta = await base.metadata();
  if (!meta.width || !meta.height) throw new Error(`[oc-photos] ${s.key}: unreadable image`);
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
      let quality = fmt === "avif" ? 52 : 74;
      for (;;) {
        const pipe = sharp(graded).resize({ width: tw });
        const buf = await (
          fmt === "avif" ? pipe.avif({ quality, effort: 4 }) : pipe.webp({ quality, effort: 5 })
        ).toBuffer();
        if (buf.length <= MAX_BYTES || quality <= 30) {
          if (buf.length > MAX_BYTES)
            throw new Error(`[oc-photos] ${s.key}-${tw}.${fmt} is ${buf.length} B > budget`);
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

async function grainTile(dir: string) {
  // Low-entropy noise (8 grey levels) so the PNG stays under 30 KB.
  const size = 256;
  const px = Buffer.alloc(size * size * 2);
  let seed = 0x9e3779b9;
  const rand = () => {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    return (seed >>> 0) / 0xffffffff;
  };
  for (let i = 0; i < size * size; i++) {
    const v = Math.floor(rand() * 8);
    px[i * 2] = v < 4 ? 0 : 255;
    px[i * 2 + 1] = [56, 34, 18, 6, 6, 18, 34, 56][v];
  }
  const out = join(dir, "grain.png");
  await sharp(px, { raw: { width: size, height: size, channels: 2 } })
    .png({ palette: true, colours: 8, compressionLevel: 9 })
    .toFile(out);
  const bytes = statSync(out).size;
  if (bytes > 30 * 1024) throw new Error(`[oc-photos] grain tile ${bytes} B > 30 KB`);
}

const cfg = JSON.parse(readFileSync(join(HERE, "sources.json"), "utf8")) as {
  outDir?: string;
  photos: Source[];
};
const outRel = cfg.outDir ?? "placeholder";
const outDir = join(ROOT, "public/o/opening-credits", outRel);
mkdirSync(outDir, { recursive: true });
await grainTile(join(ROOT, "public/o/opening-credits"));

// `--only=hero,star-a` regrades just those keys and keeps the rest of the manifest.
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
    if (!previous[s.key])
      throw new Error(`[oc-photos] --only skips ${s.key}, which has no previous manifest entry`);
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
  console.log(`${s.key.padEnd(16)} ${r.width}×${r.height} [${r.widths.join(", ")}]`);
}
const rows = cfg.photos.map(
  (s) =>
    `| \`${s.key}\` | ${/^https?:/.test(s.src) ? `[source](${s.page})` : `\`${s.src}\``} | ${s.author} | ${s.licence} | ${s.grade} |`,
);
writeFileSync(
  join(outDir, outRel === "placeholder" ? "PLACEHOLDERS.md" : "CREDITS.md"),
  [
    `# Opening Credits: ${outRel === "placeholder" ? "placeholder photos (to be replaced by generated art)" : "photo credits"}`,
    "",
    "Generated by `src/originals/opening-credits/pipeline/photos.ts` from `pipeline/sources.json`. Every file",
    "here is graded (duotone-leaning, shadows #14110F, highlights #F1E7D6, per-scene time of day) and exported as",
    `AVIF + WebP at ${WIDTHS.join("/")} px wide (capped at the source, long edge ≤ ${MAX_EDGE}, each ≤ 250 KB).`,
    "",
    "Pexels License: free to use, no attribution required; credits kept anyway. Placeholders are for this",
    "personal build only and are **to be replaced by generated art** (agy/Gemini, `originals/research/assets/shootout/agy-work-oc/`).",
    "",
    "| key | source | author | licence | grade |",
    "| --- | --- | --- | --- | --- |",
    ...rows,
    "",
  ].join("\n"),
);
writeFileSync(
  manifestPath,
  JSON.stringify({ grain: `${PUBLIC_BASE}/grain.png`, photos: manifest }, null, 2) + "\n",
);
