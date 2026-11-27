/**
 * Tana Bana photo & CC0 silk-texture pipeline (build-time only; never imported by the app).
 *
 *   bun src/originals/tana-bana/pipeline/photos.ts
 *
 * Reads `sources.json`, grades each photo to Tana Bana's warm jewel-tone editorial film look
 * (deep velvety clove shadows #1A0E10, soft tussar highlights #F8EFE0, natural rich crimsons
 * and golds), exports AVIF + WebP at 480 / 960 / 1600 px wide (<= 250 KB each), converts the
 * CC0 ambientCG Fabric035 weave texture into seamless lightweight silk & tussar tiles, and
 * writes `../assets.manifest.json`, `PLACEHOLDERS.md`, and `public/o/tana-bana/CREDITS.md`.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import sharp, { type Sharp } from "sharp";

type Grade = "royal" | "warm" | "sunlit" | "evening";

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

interface TextureSource {
  id: string;
  sourceUrl: string;
  zipUrl: string;
  author: string;
  licence: string;
}

const ROOT = resolve(import.meta.dir, "../../../..");
const HERE = import.meta.dir;
const PUBLIC_BASE = "/o/tana-bana";
const WIDTHS = [480, 960, 1600] as const;
const MAX_EDGE = 2000;
const MAX_BYTES = 250 * 1024;
const CACHE = join(tmpdir(), "tb-photo-cache");

/**
 * Joseph Radhik / Raw Mango inspired jewel-tone film grade:
 * preserves rich natural crimsons, golds, emeralds & warm skin tones while harmonising shadows
 * to velvety clove (#1A0E10) and highlights to tussar ivory (#F8EFE0).
 */
const GRADES: Record<
  Grade,
  {
    hi: [number, number, number];
    sh: [number, number, number];
    saturation: number;
    contrast: number;
  }
> = {
  royal: { hi: [248, 238, 222], sh: [24, 12, 15], saturation: 1.06, contrast: 1.08 },
  warm: { hi: [250, 241, 226], sh: [26, 15, 16], saturation: 1.04, contrast: 1.06 },
  sunlit: { hi: [252, 245, 232], sh: [28, 18, 17], saturation: 1.05, contrast: 1.05 },
  evening: { hi: [244, 228, 200], sh: [18, 10, 12], saturation: 1.02, contrast: 1.1 },
};

async function load(src: string): Promise<Buffer> {
  if (!/^https?:/.test(src)) {
    const file = join(ROOT, src);
    if (!existsSync(file)) throw new Error(`[tb-photos] missing source file ${src}`);
    return readFileSync(file);
  }
  mkdirSync(CACHE, { recursive: true });
  const cached = join(CACHE, createHash("sha1").update(src).digest("hex") + ".bin");
  if (existsSync(cached) && statSync(cached).size > 0) return readFileSync(cached);
  const url = new URL(src);
  if (url.hostname === "images.pexels.com") url.search = "?auto=compress&cs=tinysrgb&w=2400";
  const res = await fetch(url);
  if (!res.ok) throw new Error(`[tb-photos] ${res.status} fetching ${src}`);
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
  if (!meta.width || !meta.height) throw new Error(`[tb-photos] ${s.key}: unreadable image`);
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
      let quality = fmt === "avif" ? 54 : 76;
      for (;;) {
        const pipe = sharp(graded).resize({ width: tw });
        const buf = await (
          fmt === "avif" ? pipe.avif({ quality, effort: 2 }) : pipe.webp({ quality, effort: 3 })
        ).toBuffer();
        if (buf.length <= MAX_BYTES || quality <= 30) {
          if (buf.length > MAX_BYTES)
            throw new Error(`[tb-photos] ${s.key}-${tw}.${fmt} is ${buf.length} B > budget`);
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
 * Build seamless lightweight silk-weave and tussar-weave tiles from the downloaded CC0
 * ambientCG Fabric035 texture (already tileable PBR albedo/displacement maps).
 */
async function buildWeaveTiles(texturesDir: string) {
  mkdirSync(texturesDir, { recursive: true });
  const silkOut = join(texturesDir, "silk-weave.webp");
  const tussarOut = join(texturesDir, "tussar-weave.webp");
  const colorPath = join(tmpdir(), "Fabric035", "Fabric035_1K-JPG_Color.jpg");
  const dispPath = join(tmpdir(), "Fabric035", "Fabric035_1K-JPG_Displacement.jpg");
  if (!existsSync(colorPath)) {
    if (existsSync(silkOut) && existsSync(tussarOut)) {
      console.log(
        `[tb-textures] keeping existing tiles (${(statSync(silkOut).size / 1024).toFixed(1)} KB / ${(statSync(tussarOut).size / 1024).toFixed(1)} KB)`,
      );
      return;
    }
    throw new Error(
      `[tb-photos] expected CC0 texture at ${colorPath} (download Fabric035_1K-JPG.zip from ambientCG first)`,
    );
  }

  // Fine silk weave tile: high-frequency crisp warp/weft grain (neutral greyscale for all 4 colourways).
  await sharp(existsSync(dispPath) ? dispPath : colorPath)
    .resize(256, 256, { fit: "fill" })
    .greyscale()
    .normalise({ lower: 15, upper: 85 })
    .linear(0.5, 64)
    .webp({ quality: 58, effort: 5 })
    .toFile(silkOut);

  // Raw tussar weave tile: subtle warm organic slub weave for ivory tussar cards/sections.
  await sharp(colorPath)
    .resize(256, 256, { fit: "fill" })
    .greyscale()
    .normalise({ lower: 15, upper: 85 })
    .linear(0.25, 182)
    .webp({ quality: 60, effort: 5 })
    .toFile(tussarOut);

  console.log(
    `[tb-textures] silk-weave.webp ${(statSync(silkOut).size / 1024).toFixed(1)} KB, tussar-weave.webp ${(statSync(tussarOut).size / 1024).toFixed(1)} KB`,
  );
}

const cfg = JSON.parse(readFileSync(join(HERE, "sources.json"), "utf8")) as {
  outDir?: string;
  texture: TextureSource;
  photos: Source[];
};
const outRel = cfg.outDir ?? "placeholder";
const outDir = join(ROOT, "public/o/tana-bana", outRel);
const texturesDir = join(ROOT, "public/o/tana-bana/textures");
mkdirSync(outDir, { recursive: true });

await buildWeaveTiles(texturesDir);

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

const BATCH = 4;
for (let i = 0; i < cfg.photos.length; i += BATCH) {
  const chunk = cfg.photos.slice(i, i + BATCH);
  await Promise.all(
    chunk.map(async (s) => {
      if (only && !only.includes(s.key)) {
        if (!previous[s.key])
          throw new Error(
            `[tb-photos] --only skips ${s.key}, which has no previous manifest entry`,
          );
        manifest[s.key] = previous[s.key];
        return;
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
    }),
  );
}

const rows = cfg.photos.map(
  (s) => `| \`${s.key}\` | [${s.key}](${s.page}) | ${s.author} | ${s.licence} | ${s.grade} |`,
);

writeFileSync(
  join(outDir, "PLACEHOLDERS.md"),
  [
    "# Tana Bana: placeholder photography (to be replaced by couple / generated art)",
    "",
    "Generated by `src/originals/tana-bana/pipeline/photos.ts` from `pipeline/sources.json`.",
    `Each photo is graded to Tana Bana's warm jewel-tone editorial film palette and exported as AVIF + WebP at ${WIDTHS.join("/")} px wide (long edge ≤ ${MAX_EDGE}, each ≤ 250 KB).`,
    "",
    "All files in this folder are free Pexels placeholders for this demo build and are **to be replaced by couple photos or generated art**.",
    "",
    "| key | source | author | licence | grade |",
    "| --- | --- | --- | --- | --- |",
    ...rows,
    "",
  ].join("\n"),
);

writeFileSync(
  join(ROOT, "public/o/tana-bana/CREDITS.md"),
  [
    "# Tana Bana — Asset Credits & Licences",
    "",
    "Every external asset bundled under `public/o/tana-bana/` is listed below. All assets are free/open-licensed (SIL OFL 1.1, CC0 1.0, CC BY 4.0, Pexels License); none are copyrighted-unlicensed.",
    "",
    "## Woven Fabric Textures",
    "",
    `- **Silk & Tussar Weave Tiles** (\`textures/silk-weave.webp\`, \`textures/tussar-weave.webp\`): Derived from **${cfg.texture.id}** by ${cfg.texture.author} — [ambientCG](${cfg.texture.sourceUrl}) — **${cfg.texture.licence}**`,
    "",
    "## Music",
    "",
    '- **"Vadodora Chill Mix"** (`audio/weave-theme.m4a`) — Kevin MacLeod (incompetech.com) — [Source](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Vadodora%20Chill%20Mix.mp3) — **CC BY 4.0** (credited visibly in the invitation footer).',
    "",
    "## Typography (Self-Hosted Google Fonts)",
    "",
    "- **Prata** — Cyreal — [Google Fonts](https://fonts.google.com/specimen/Prata) — **SIL OFL 1.1**",
    "- **Plus Jakarta Sans** — Tokotype — [Google Fonts](https://fonts.google.com/specimen/Plus+Jakarta+Sans) — **SIL OFL 1.1**",
    "- **Noto Serif Devanagari** — Google — [Google Fonts](https://fonts.google.com/specimen/Noto+Serif+Devanagari) — **SIL OFL 1.1** (Marathi `locl` verified)",
    "- **Noto Sans Devanagari** — Google — [Google Fonts](https://fonts.google.com/specimen/Noto+Sans+Devanagari) — **SIL OFL 1.1** (Marathi `locl` verified)",
    "",
    "## Demo Photography (Placeholders)",
    "",
    "Pexels License (free to use; placeholder demo imagery to be swapped with couple photographs in production).",
    "",
    "| key | source | author | licence | grade |",
    "| --- | --- | --- | --- | --- |",
    ...rows,
    "",
  ].join("\n"),
);

writeFileSync(
  manifestPath,
  JSON.stringify(
    {
      textures: {
        silk: `${PUBLIC_BASE}/textures/silk-weave.webp`,
        tussar: `${PUBLIC_BASE}/textures/tussar-weave.webp`,
      },
      photos: manifest,
    },
    null,
    2,
  ) + "\n",
);
