/**
 * Vachan photo & silk-texture pipeline (build-time only; never imported by the app).
 *
 *   bun src/originals/vachan/pipeline/photos.ts
 *
 * - Downloads Google Fonts OFL.txt licences into `public/o/vachan/fonts/`.
 * - Fetches the CC0 `crepe_satin` fabric weave from Poly Haven and builds a seamless, subtle
 *   emerald-silk tile (`public/o/vachan/textures/silk-weave.webp`, <= 35 KB).
 * - Grades every photo in `sources.json` to Vachan's nocturnal emerald-obsidian & candlelit-gold
 *   look (shadows #0C1816, highlights #F2E4CC, preserving natural skin warmth) and writes AVIF +
 *   WebP at 480 / 960 / 1600 px wide (each <= 250 KB) into `public/o/vachan/<outDir>/`.
 * - Writes `src/originals/vachan/assets.manifest.json` and `PLACEHOLDERS.md`.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import sharp, { type Sharp } from "sharp";

type Grade = "candlelit" | "twilight" | "warm";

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
const PUBLIC_BASE = "/o/vachan";
const WIDTHS = [480, 960, 1600] as const;
const MAX_EDGE = 2000;
const MAX_BYTES = 250 * 1024;
const CACHE = join(tmpdir(), "vachan-photo-cache");

/**
 * Nocturnal Banarasi emerald-obsidian shadows (#0C1816) with warm candlelit golden highlights
 * (#F2E4CC). Unlike Opening Credits' monochrome-leaning duotone, Vachan retains rich ceremonial
 * colour while lifting emerald-charcoal shadows and warming skin highlights.
 */
const GRADES: Record<
  Grade,
  { hi: [number, number, number]; sh: [number, number, number]; sat: number; contrast: number }
> = {
  candlelit: { hi: [242, 228, 202], sh: [12, 24, 22], sat: 0.82, contrast: 1.08 },
  twilight: { hi: [236, 224, 200], sh: [12, 26, 24], sat: 0.78, contrast: 1.07 },
  warm: { hi: [246, 232, 206], sh: [15, 27, 24], sat: 0.86, contrast: 1.05 },
};

async function load(src: string): Promise<Buffer> {
  if (!/^https?:/.test(src)) {
    const file = join(ROOT, src);
    if (!existsSync(file)) throw new Error(`[vachan-photos] missing source file ${src}`);
    return readFileSync(file);
  }
  mkdirSync(CACHE, { recursive: true });
  const cached = join(CACHE, createHash("sha1").update(src).digest("hex") + ".bin");
  if (existsSync(cached) && statSync(cached).size > 0) return readFileSync(cached);
  const url = new URL(src);
  if (url.hostname === "images.pexels.com") url.search = "?auto=compress&cs=tinysrgb&w=2200";
  const res = await fetch(url);
  if (!res.ok) throw new Error(`[vachan-photos] ${res.status} fetching ${src}`);
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(cached, buf);
  return buf;
}

function gradePipeline(img: Sharp, grade: Grade, exposure = 1): Sharp {
  const g = GRADES[grade];
  const c = g.contrast;
  return img
    .linear(exposure, 0)
    .modulate({ saturation: g.sat })
    .linear(c, -(c - 1) * 124)
    .linear(
      [0, 1, 2].map((i) => (g.hi[i] - g.sh[i]) / 255),
      [0, 1, 2].map((i) => g.sh[i]),
    );
}

async function processPhoto(s: Source, outDir: string) {
  const input = await load(s.src);
  let base = sharp(input).rotate();
  const meta = await base.metadata();
  if (!meta.width || !meta.height) throw new Error(`[vachan-photos] ${s.key}: unreadable image`);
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
      let quality = fmt === "avif" ? 50 : 72;
      for (;;) {
        const pipe = sharp(graded).resize({ width: tw });
        const buf = await (
          fmt === "avif" ? pipe.avif({ quality, effort: 4 }) : pipe.webp({ quality, effort: 5 })
        ).toBuffer();
        if (buf.length <= MAX_BYTES || quality <= 30) {
          if (buf.length > MAX_BYTES) {
            throw new Error(`[vachan-photos] ${s.key}-${tw}.${fmt} is ${buf.length} B > budget`);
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

/**
 * Fetch Poly Haven's CC0 `crepe_satin` seamless weave texture and tint it into a delicate
 * Banarasi emerald-silk overlay tile (<= 35 KB WebP) so CSS sheen layers breathe over real weave.
 */
async function buildSilkTexture(texDir: string): Promise<{ url: string; sourceUrl: string }> {
  mkdirSync(texDir, { recursive: true });
  const out = join(texDir, "silk-weave.webp");
  let sourceUrl = "https://polyhaven.com/a/crepe_satin";

  let rawBuf: Buffer | null = null;
  try {
    const apiRes = await fetch("https://api.polyhaven.com/files/crepe_satin");
    if (apiRes.ok) {
      const json = (await apiRes.json()) as Record<
        string,
        Record<string, Record<string, { url?: string }>>
      >;
      const dlUrl =
        json.Diffuse?.["1k"]?.jpg?.url ??
        json.Diffuse?.["1k"]?.png?.url ??
        json.Displacement?.["1k"]?.png?.url;
      if (dlUrl) {
        rawBuf = await load(dlUrl);
        sourceUrl = dlUrl;
      }
    }
  } catch (err) {
    console.warn("[vachan-photos] Poly Haven fetch warning:", err);
  }

  if (!rawBuf) {
    throw new Error("[vachan-photos] failed to fetch CC0 Poly Haven crepe_satin texture");
  }

  // Convert into a subtle 512x512 weave relief tinted toward Banarasi emerald-obsidian sheen.
  const buf = await sharp(rawBuf)
    .resize(512, 512, { fit: "cover" })
    .modulate({ saturation: 0 })
    .normalize()
    .linear([0.22, 0.34, 0.3], [6, 18, 16])
    .webp({ quality: 68, effort: 5 })
    .toBuffer();

  if (buf.length > 45 * 1024) {
    const smaller = await sharp(rawBuf)
      .resize(384, 384, { fit: "cover" })
      .modulate({ saturation: 0 })
      .normalize()
      .linear([0.22, 0.34, 0.3], [6, 18, 16])
      .webp({ quality: 58, effort: 6 })
      .toBuffer();
    writeFileSync(out, smaller);
    console.log(`silk-weave.webp  384x384 (${Math.round(smaller.length / 1024)} KB)`);
  } else {
    writeFileSync(out, buf);
    console.log(`silk-weave.webp  512x512 (${Math.round(buf.length / 1024)} KB)`);
  }

  return { url: `${PUBLIC_BASE}/textures/silk-weave.webp`, sourceUrl };
}

async function fetchFontLicences(fontDir: string) {
  mkdirSync(fontDir, { recursive: true });
  const ofls: [string, string][] = [
    [
      "notosansdevanagari",
      "https://raw.githubusercontent.com/google/fonts/main/ofl/notosansdevanagari/OFL.txt",
    ],
    [
      "notoserifdevanagari",
      "https://raw.githubusercontent.com/google/fonts/main/ofl/notoserifdevanagari/OFL.txt",
    ],
    [
      "playfairdisplay",
      "https://raw.githubusercontent.com/google/fonts/main/ofl/playfairdisplay/OFL.txt",
    ],
    [
      "plusjakartasans",
      "https://raw.githubusercontent.com/google/fonts/main/ofl/plusjakartasans/OFL.txt",
    ],
  ];
  for (const [name, url] of ofls) {
    const target = join(fontDir, `OFL-${name}.txt`);
    if (existsSync(target)) continue;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`[vachan-photos] ${res.status} fetching OFL for ${name}`);
    writeFileSync(target, await res.text());
    console.log(`OFL-${name}.txt saved`);
  }
}

const cfg = JSON.parse(readFileSync(join(HERE, "sources.json"), "utf8")) as {
  outDir?: string;
  photos: Source[];
};
const outRel = cfg.outDir ?? "placeholder";
const outDir = join(ROOT, "public/o/vachan", outRel);
mkdirSync(outDir, { recursive: true });

await fetchFontLicences(join(ROOT, "public/o/vachan/fonts"));
const silk = await buildSilkTexture(join(ROOT, "public/o/vachan/textures"));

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
      throw new Error(`[vachan-photos] --only skips ${s.key}, which has no previous entry`);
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
  console.log(`${s.key.padEnd(16)} ${r.width}x${r.height} [${r.widths.join(", ")}]`);
}

const rows = cfg.photos.map(
  (s) =>
    `| \`${s.key}\` | ${/^https?:/.test(s.src) ? `[source](${s.page})` : `\`${s.src}\``} | ${s.author} | ${s.licence} | ${s.grade} | to be replaced by generated art |`,
);
writeFileSync(
  join(outDir, "PLACEHOLDERS.md"),
  [
    "# Vachan — placeholder photos (to be replaced by generated art)",
    "",
    "Generated by `src/originals/vachan/pipeline/photos.ts` from `pipeline/sources.json`.",
    "Every image is graded to Vachan's nocturnal emerald-obsidian (#0C1816) and candlelit gold (#F2E4CC)",
    `look and exported as AVIF + WebP at ${WIDTHS.join("/")} px wide (long edge <= ${MAX_EDGE}, each <= 250 KB).`,
    "",
    "| key | source | author | licence | grade | status |",
    "| --- | --- | --- | --- | --- | --- |",
    ...rows,
    "",
  ].join("\n"),
);

writeFileSync(
  manifestPath,
  JSON.stringify(
    {
      silkTexture: silk.url,
      silkSource: silk.sourceUrl,
      photos: manifest,
    },
    null,
    2,
  ) + "\n",
);
console.log("wrote assets.manifest.json");
