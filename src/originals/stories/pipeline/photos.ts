/**
 * Stories photo pipeline (build-time only; never imported by the app).
 *
 *   bun src/originals/stories/pipeline/photos.ts
 *
 * Grades every source photo to Stories' warm obsidian editorial look (lifting harsh blacks to
 * #181614, balancing skin warmth, keeping crisp highlights), writes responsive AVIF + WebP at
 * 540 / 960 / 1440 px wide (<= 220 KB each), plus a tiny 48x85 pre-blurred ambient backdrop
 * data URI for the desktop 9:16 stage (zero live CSS blur cost).
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import sharp, { type Sharp } from "sharp";

type Grade = "obsidian" | "warm" | "sunlit" | "dusk";

interface Source {
  key: string;
  src: string;
  page: string;
  author: string;
  licence: string;
  alt: string;
  focus: [number, number];
  grade: Grade;
  exposure?: number;
}

const ROOT = resolve(import.meta.dir, "../../../..");
const HERE = import.meta.dir;
const PUBLIC_BASE = "/o/stories";
const WIDTHS = [540, 960, 1440] as const;
const MAX_EDGE = 1600;
const MAX_BYTES = 220 * 1024;
const CACHE = join(tmpdir(), "stories-photo-cache");

const GRADES: Record<
  Grade,
  {
    hi: [number, number, number];
    sh: [number, number, number];
    saturation: number;
    contrast: number;
  }
> = {
  obsidian: { hi: [248, 242, 232], sh: [20, 18, 16], saturation: 1.04, contrast: 1.06 },
  warm: { hi: [252, 244, 228], sh: [24, 19, 16], saturation: 1.06, contrast: 1.05 },
  sunlit: { hi: [254, 248, 236], sh: [26, 22, 18], saturation: 1.08, contrast: 1.04 },
  dusk: { hi: [240, 232, 220], sh: [16, 17, 20], saturation: 0.98, contrast: 1.08 },
};

async function load(src: string): Promise<Buffer> {
  if (!/^https?:/.test(src)) {
    const file = join(ROOT, src);
    if (!existsSync(file)) throw new Error(`[stories-photos] missing source file ${src}`);
    return readFileSync(file);
  }
  mkdirSync(CACHE, { recursive: true });
  const cached = join(CACHE, createHash("sha1").update(src).digest("hex") + ".bin");
  if (existsSync(cached) && statSync(cached).size > 0) return readFileSync(cached);
  const url = new URL(src);
  if (url.hostname === "images.pexels.com") url.search = "?auto=compress&cs=tinysrgb&w=2000";
  const res = await fetch(url);
  if (!res.ok) throw new Error(`[stories-photos] ${res.status} fetching ${src}`);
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
  const base = sharp(input).rotate();
  const meta = await base.metadata();
  if (!meta.width || !meta.height) throw new Error(`[stories-photos] ${s.key}: unreadable image`);
  const w = meta.width;
  const h = meta.height;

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
            throw new Error(`[stories-photos] ${s.key}-${tw}.${fmt} is ${buf.length} B > budget`);
          }
          writeFileSync(join(outDir, `${s.key}-${tw}.${fmt}`), buf);
          break;
        }
        quality -= 6;
      }
    }
  }

  // Pre-blurred 48x85 ambient colour backdrop for desktop stage (zero live CSS blur cost).
  const ambientBuf = await sharp(graded)
    .resize(48, 85, { fit: "cover", position: "centre" })
    .blur(8)
    .modulate({ brightness: 0.48, saturation: 1.15 })
    .webp({ quality: 55 })
    .toBuffer();
  const ambient = `data:image/webp;base64,${ambientBuf.toString("base64")}`;

  const height = Math.min(MAX_EDGE, Math.round((h / w) * fullW));
  return { width: fullW, height, widths, ambient };
}

const cfg = JSON.parse(readFileSync(join(HERE, "sources.json"), "utf8")) as {
  outDir?: string;
  photos: Source[];
};
const outRel = cfg.outDir ?? "photos";
const outDir = join(ROOT, "public/o/stories", outRel);
mkdirSync(outDir, { recursive: true });

const manifestPath = join(HERE, "../assets.manifest.json");
const existing = existsSync(manifestPath)
  ? (JSON.parse(readFileSync(manifestPath, "utf8")) as {
      photos?: Record<string, unknown>;
      videos?: Record<string, unknown>;
    })
  : {};

const photosManifest: Record<string, unknown> = {};
const BATCH = 4;
for (let i = 0; i < cfg.photos.length; i += BATCH) {
  const chunk = cfg.photos.slice(i, i + BATCH);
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
        ambient: r.ambient,
      };
      console.log(
        `${s.key.padEnd(18)} ${r.width}x${r.height} [${r.widths.join(", ")}] ambient=${r.ambient.length}B`,
      );
    }),
  );
}

writeFileSync(
  manifestPath,
  JSON.stringify(
    {
      photos: photosManifest,
      videos: existing.videos ?? {},
    },
    null,
    2,
  ) + "\n",
);
console.log(`[stories-photos] wrote ${manifestPath}`);
