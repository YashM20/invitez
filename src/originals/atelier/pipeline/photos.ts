/**
 * Atelier photo pipeline (build-time only; never imported by the app).
 *
 *   bun src/originals/atelier/pipeline/photos.ts
 *   bun src/originals/atelier/pipeline/photos.ts --only=plate-1
 *
 * Grades every source photograph to Atelier's sunlit contemporary museum look (clean paper-white
 * highlights, lifted warm-graphite shadows, restrained gallery saturation), writes responsive
 * AVIF + WebP at 480 / 960 / 1440 px wide (<= 220 KB each), updates `assets.manifest.json`, and
 * generates `public/o/atelier/CREDITS.md`.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import sharp, { type Sharp } from "sharp";

type Grade = "gallery" | "warm" | "sunlit" | "dusk";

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
const PUBLIC_BASE = "/o/atelier";
const WIDTHS = [480, 960, 1440] as const;
const MAX_EDGE = 1600;
const MAX_BYTES = 220 * 1024;
const CACHE = join(tmpdir(), "atelier-photo-cache");

const GRADES: Record<
  Grade,
  {
    hi: [number, number, number];
    sh: [number, number, number];
    saturation: number;
    contrast: number;
  }
> = {
  gallery: { hi: [252, 249, 244], sh: [24, 22, 20], saturation: 0.96, contrast: 1.04 },
  warm: { hi: [253, 248, 240], sh: [26, 22, 19], saturation: 0.99, contrast: 1.03 },
  sunlit: { hi: [254, 251, 246], sh: [28, 25, 22], saturation: 1.02, contrast: 1.02 },
  dusk: { hi: [249, 244, 236], sh: [20, 19, 18], saturation: 0.98, contrast: 1.05 },
};

async function load(src: string): Promise<Buffer> {
  if (!/^https?:/.test(src)) {
    const file = join(ROOT, src);
    if (!existsSync(file)) throw new Error(`[atelier-photos] missing source file ${src}`);
    return readFileSync(file);
  }
  mkdirSync(CACHE, { recursive: true });
  const cached = join(CACHE, createHash("sha1").update(src).digest("hex") + ".bin");
  if (existsSync(cached) && statSync(cached).size > 0) return readFileSync(cached);
  const url = new URL(src);
  if (url.hostname === "images.pexels.com") url.search = "?auto=compress&cs=tinysrgb&w=2000";
  const res = await fetch(url);
  if (!res.ok) throw new Error(`[atelier-photos] ${res.status} fetching ${src}`);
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
  if (!meta.width || !meta.height) throw new Error(`[atelier-photos] ${s.key}: unreadable image`);

  let w = meta.width;
  let h = meta.height;
  if (s.crop) {
    const [cx, cy, cw, ch] = s.crop;
    const left = Math.round(cx * w);
    const top = Math.round(cy * h);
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
      let quality = fmt === "avif" ? 58 : 80;
      for (;;) {
        const pipe = sharp(graded).resize({ width: tw });
        const buf = await (
          fmt === "avif" ? pipe.avif({ quality, effort: 3 }) : pipe.webp({ quality, effort: 4 })
        ).toBuffer();
        if (buf.length <= MAX_BYTES || quality <= 30) {
          if (buf.length > MAX_BYTES) {
            throw new Error(`[atelier-photos] ${s.key}-${tw}.${fmt} is ${buf.length} B > budget`);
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

function writeCredits(sources: Source[]) {
  const rows = sources.map((s) => {
    const sourceLink = /^https?:/.test(s.page) ? `[source](${s.page})` : `\`${s.page}\``;
    return `| \`${s.key}\` | ${s.author} | ${s.licence} | ${sourceLink} |`;
  });

  const md = `# Atelier — Asset Credits & Licences

> **COPYRIGHTED — replace before selling.** Personal-use demo only; never deploy publicly.

Every external and generated asset bundled under \`public/o/atelier/\` is documented below.
Stock photography, ambient music, and fonts are used under their own licences (SIL OFL 1.1, CC BY 4.0, Pexels License).
Demo photography and stock stills are stand-ins to be swapped with a real couple's own photography in production.

## Demo & Exhibition Photography

Generated by \`src/originals/atelier/pipeline/photos.ts\` from \`pipeline/sources.json\`.
Exported as responsive AVIF + WebP at 480 / 960 / 1440 px wide (capped at source, ≤ 220 KB each).

| key | author | licence | source |
| --- | --- | --- | --- |
${rows.join("\n")}

## Ambient Gallery Score

- **"Heartwarming"** (\`audio/score.m4a\`) — Kevin MacLeod (incompetech.com) — [Source](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Heartwarming.mp3) — **CC BY 4.0** (credited visibly in the invitation Colophon).

## Typography (Self-Hosted Google Fonts · SIL OFL 1.1)

- **Cormorant Garamond** — Christian Thalmann (Catharsis Fonts) — \`public/o/atelier/fonts/OFL-cormorant-garamond.txt\`
- **Work Sans** — Wei Huang — \`public/o/atelier/fonts/OFL-work-sans.txt\`
- **IBM Plex Mono** — Mike Abbink & Bold Monday — \`public/o/atelier/fonts/OFL-ibm-plex-mono.txt\`
- **Tiro Devanagari Marathi** — Tiro Typeworks — \`public/o/atelier/fonts/OFL-tiro-devanagari-marathi.txt\` (Marathi \`locl\` verified)
- **Noto Sans Devanagari** — Google — \`public/o/atelier/fonts/OFL-noto-sans-devanagari.txt\` (Marathi \`locl\` verified)
`;

  writeFileSync(join(ROOT, "public/o/atelier/CREDITS.md"), md);
  console.log(`[atelier-photos] wrote public/o/atelier/CREDITS.md`);
}

const onlyArg = process.argv.find((a) => a.startsWith("--only="))?.slice("--only=".length);
const cfg = JSON.parse(readFileSync(join(HERE, "sources.json"), "utf8")) as {
  outDir?: string;
  photos: Source[];
};
const outRel = cfg.outDir ?? "photos";
const outDir = join(ROOT, "public/o/atelier", outRel);
mkdirSync(outDir, { recursive: true });

const manifestPath = join(HERE, "../assets.manifest.json");
const existing = existsSync(manifestPath)
  ? (JSON.parse(readFileSync(manifestPath, "utf8")) as {
      photos?: Record<string, unknown>;
    })
  : {};

const photosManifest: Record<string, unknown> = { ...existing.photos };
const targets = onlyArg ? cfg.photos.filter((p) => p.key === onlyArg) : cfg.photos;
if (onlyArg && targets.length === 0) {
  throw new Error(`[atelier-photos] unknown key "${onlyArg}"`);
}

const BATCH = 4;
for (let i = 0; i < targets.length; i += BATCH) {
  const chunk = targets.slice(i, i + BATCH);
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
console.log(`[atelier-photos] wrote ${manifestPath}`);
