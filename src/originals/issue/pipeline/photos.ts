/**
 * Issue photo pipeline (build-time only; never imported by the app).
 *
 *   bun src/originals/issue/pipeline/photos.ts
 *   bun src/originals/issue/pipeline/photos.ts --only=cover
 *
 * Grades every source photo to Issue's archival print editorial look (warm cotton highlights,
 * clean charcoal blacks, balanced film contrast), writes responsive AVIF + WebP at
 * 480 / 960 / 1600 px wide (<= 220 KB each), writes `assets.manifest.json`, and updates
 * `public/o/issue/CREDITS.md`.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import sharp, { type Sharp } from "sharp";

type Grade = "cover" | "editorial" | "sunlit" | "evening";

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
const PUBLIC_BASE = "/o/issue";
const WIDTHS = [480, 960, 1600] as const;
const MAX_EDGE = 1600;
const MAX_BYTES = 220 * 1024;
const CACHE = join(tmpdir(), "issue-photo-cache");

const GRADES: Record<
  Grade,
  {
    hi: [number, number, number];
    sh: [number, number, number];
    saturation: number;
    contrast: number;
  }
> = {
  cover: { hi: [249, 244, 236], sh: [18, 16, 14], saturation: 1.03, contrast: 1.07 },
  editorial: { hi: [250, 245, 237], sh: [22, 19, 17], saturation: 1.01, contrast: 1.05 },
  sunlit: { hi: [253, 248, 239], sh: [26, 22, 19], saturation: 1.05, contrast: 1.04 },
  evening: { hi: [248, 241, 229], sh: [18, 16, 15], saturation: 1.04, contrast: 1.06 },
};

async function load(src: string): Promise<Buffer> {
  if (!/^https?:/.test(src)) {
    const file = join(ROOT, src);
    if (!existsSync(file)) throw new Error(`[issue-photos] missing source file ${src}`);
    return readFileSync(file);
  }
  mkdirSync(CACHE, { recursive: true });
  const cached = join(CACHE, createHash("sha1").update(src).digest("hex") + ".bin");
  if (existsSync(cached) && statSync(cached).size > 0) return readFileSync(cached);
  const url = new URL(src);
  if (url.hostname === "images.pexels.com") url.search = "?auto=compress&cs=tinysrgb&w=2000";
  const res = await fetch(url);
  if (!res.ok) throw new Error(`[issue-photos] ${res.status} fetching ${src}`);
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(cached, buf);
  return buf;
}

function gradePipeline(img: Sharp, grade: Grade, exposure = 1): Sharp {
  const g = GRADES[grade];
  const c = g.contrast;
  return img
    .linear(exposure, 0)
    .modulate({ saturation: g.saturation })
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
  if (!meta.width || !meta.height) throw new Error(`[issue-photos] ${s.key}: unreadable image`);
  let w = meta.width;
  let h = meta.height;

  if (s.crop) {
    const [cx, cy, cw, ch] = s.crop;
    const left = Math.max(0, Math.round(cx * w));
    const top = Math.max(0, Math.round(cy * h));
    const width = Math.min(w - left, Math.round(cw * w));
    const height = Math.min(h - top, Math.round(ch * h));
    base = base.extract({ left, top, width, height });
    w = width;
    h = height;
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
          fmt === "avif" ? pipe.avif({ quality, effort: 3 }) : pipe.webp({ quality, effort: 4 })
        ).toBuffer();
        if (buf.length <= MAX_BYTES || quality <= 30) {
          if (buf.length > MAX_BYTES) {
            throw new Error(`[issue-photos] ${s.key}-${tw}.${fmt} is ${buf.length} B > budget`);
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

function writeCredits(photos: Source[]) {
  const rows = photos.map((p) => {
    const isStock = /^https?:/.test(p.src);
    const note = isStock ? "COPYRIGHTED — replace before selling" : "Own generated demo couple";
    return `| \`${p.key}\` | ${p.author} | ${p.licence} | ${p.page} | ${note} |`;
  });
  const md = [
    "# Issue (`/o/issue`) — Media & Font Credits",
    "",
    "> **Notice:** Third-party stock photography in this demo edition is marked",
    "> **`COPYRIGHTED — replace before selling`**. Real couple builds replace every photo via",
    "> `src/originals/issue/pipeline/sources.json`.",
    "",
    "## Photography",
    "",
    "| key | author / source | licence | reference | status |",
    "| --- | --- | --- | --- | --- |",
    ...rows,
    "",
    "## Typography (Google Fonts, SIL OFL 1.1)",
    "",
    "- **Playfair Display** (Display / Masthead, Latin) — SIL Open Font License 1.1",
    "- **Tiro Devanagari Marathi** (Display / Masthead, Devanagari & Marathi `locl`) — SIL Open Font License 1.1",
    "- **DM Sans** (Editorial body & UI, Latin) — SIL Open Font License 1.1",
    "- **Mukta** (Editorial body & UI, Devanagari & Marathi `locl`) — SIL Open Font License 1.1",
    "- **IBM Plex Mono** (Folio numbers, issue dates, timestamps) — SIL Open Font License 1.1",
    "",
    "## Audio",
    "",
    '- **"Heartwarming"** — Kevin MacLeod (`incompetech.com`), licensed under Creative Commons: By Attribution 4.0 License (`CC-BY-4.0`), `public/o/issue/audio/score.m4a`.',
    "",
  ].join("\n");
  writeFileSync(join(ROOT, "public/o/issue/CREDITS.md"), md);
}

const onlyArg = process.argv.find((a) => a.startsWith("--only="))?.slice(7);
const cfg = JSON.parse(readFileSync(join(HERE, "sources.json"), "utf8")) as {
  outDir?: string;
  photos: Source[];
};
const outRel = cfg.outDir ?? "photos";
const outDir = join(ROOT, "public/o/issue", outRel);
mkdirSync(outDir, { recursive: true });

const manifestPath = join(HERE, "../assets.manifest.json");
const existing = existsSync(manifestPath)
  ? (JSON.parse(readFileSync(manifestPath, "utf8")) as { photos?: Record<string, unknown> })
  : {};
const photosManifest: Record<string, unknown> = { ...existing.photos };

const todo = onlyArg ? cfg.photos.filter((p) => p.key === onlyArg) : cfg.photos;
if (onlyArg && todo.length === 0) throw new Error(`[issue-photos] unknown key "${onlyArg}"`);

const BATCH = 4;
for (let i = 0; i < todo.length; i += BATCH) {
  const chunk = todo.slice(i, i + BATCH);
  await Promise.all(
    chunk.map(async (s) => {
      const r = await processPhoto(s, outDir);
      photosManifest[s.key] = {
        base: `${PUBLIC_BASE}/${outRel}/${s.key}`,
        width: r.width,
        height: r.height,
        widths: r.widths,
        alt: s.alt,
        focus: s.focus,
      };
      console.log(`${s.key.padEnd(18)} ${r.width}x${r.height} [${r.widths.join(", ")}]`);
    }),
  );
}

writeFileSync(manifestPath, JSON.stringify({ photos: photosManifest }, null, 2) + "\n");
writeCredits(cfg.photos);
console.log(`[issue-photos] wrote ${manifestPath} and public/o/issue/CREDITS.md`);
