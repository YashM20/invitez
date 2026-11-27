/**
 * Rann asset encoder: PNG/JPEG intermediates -> AVIF + WebP in public/o/rann/placeholder, and the
 * manifest at src/originals/rann/assets.json.
 *
 *   python -P src/originals/rann/tools/prep.py <cache> <prep>     (placeholders only)
 *   bun run src/originals/rann/tools/encode.ts <prep> [outDir]
 *
 * To drop in the real art: put the new intermediates in <prep> under the same file names (or edit
 * SPECS below), re-run this script with outDir `art`, done. Code reads only assets.json.
 */
import { existsSync, mkdirSync, writeFileSync, statSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

type Spec = {
  key: string;
  file: string;
  /** Output widths (px). The largest is capped at 2000 on the long edge. */
  widths: number[];
  alt: string;
  quality?: number;
  extra?: Record<string, unknown>;
};

// Toran mirror sockets, measured on toran.png (1234 x 576); x, y, r are fractions of the width/height.
const T_W = 1234;
const T_H = 576;
const mirrorPx: Array<[number, number, number]> = [
  // top band, left to right
  [87, 103, 21],
  [192, 103, 21],
  [296, 103, 21],
  [402, 103, 21],
  [510, 103, 21],
  [612, 103, 21],
  [715, 103, 21],
  [821, 103, 21],
  [925, 103, 21],
  [1030, 103, 21],
  [1133, 103, 21],
  // flaps
  [85, 240, 18],
  [85, 312, 15],
  [252, 257, 19],
  [252, 330, 19],
  [421, 252, 19],
  [421, 320, 13],
  [570, 253, 19],
  [654, 253, 19],
  [612, 323, 19],
  [612, 403, 19],
  [807, 250, 19],
  [810, 318, 13],
  [973, 260, 19],
  [973, 332, 19],
  [1140, 243, 18],
];
const mirrors = mirrorPx.map(([x, y, r]) => ({
  x: +(x / T_W).toFixed(4),
  y: +(y / T_H).toFixed(4),
  r: +(r / T_W).toFixed(4),
}));

const SPECS: Spec[] = [
  { key: "moon", file: "moon.png", widths: [360, 480, 720], alt: "" },
  { key: "heroFar", file: "hero-far.png", widths: [800, 1276], alt: "", quality: 60 },
  { key: "huts", file: "huts.png", widths: [260, 401], alt: "" },
  { key: "heroNear", file: "hero-near.png", widths: [800, 1276], alt: "", quality: 60 },
  { key: "toran", file: "toran.png", widths: [640, 900, 1234], alt: "", extra: { mirrors } },
  { key: "curtain", file: "curtain.jpg", widths: [560, 1087], alt: "", quality: 55 },
  { key: "grain", file: "grain.png", widths: [256], alt: "", quality: 50 },
  {
    key: "roundelA",
    file: "roundel-a.png",
    widths: [280, 560],
    alt: "Embroidered portrait of the first partner",
  },
  {
    key: "roundelB",
    file: "roundel-b.png",
    widths: [280, 560],
    alt: "Embroidered portrait of the second partner",
  },
  { key: "patch1", file: "patch-1.jpg", widths: [420, 840], alt: "Embroidered quilt patch" },
  { key: "patch2", file: "patch-2.jpg", widths: [420, 840], alt: "Embroidered quilt patch" },
  { key: "patch3", file: "patch-3.jpg", widths: [420, 840], alt: "Embroidered quilt patch" },
  { key: "quilt", file: "quilt.jpg", widths: [720, 1200], alt: "", quality: 40 },
  { key: "garbaRing", file: "garba-ring.png", widths: [360, 720], alt: "" },
  { key: "vignetteYoke", file: "vignette-yoke.png", widths: [280, 560], alt: "" },
  { key: "vignetteMedallion", file: "vignette-medallion.png", widths: [280, 560], alt: "" },
  { key: "vignetteVarmala", file: "vignette-varmala.png", widths: [320, 640], alt: "" },
  {
    key: "gallery1",
    file: "gallery-rooftop.jpg",
    widths: [480, 960],
    alt: "The couple laughing on a city rooftop at dusk",
  },
  {
    key: "gallery2",
    file: "gallery-portrait.jpg",
    widths: [480, 960],
    alt: "Embroidered portrait of the couple",
  },
  {
    key: "gallery3",
    file: "gallery-garba.jpg",
    widths: [480, 960],
    alt: "Garba dancers in mirror-work dress",
  },
  {
    key: "gallery4",
    file: "gallery-whitedesert.jpg",
    widths: [480, 960],
    alt: "The white salt desert of Kutch",
  },
  {
    key: "gallery5",
    file: "gallery-varmala.jpg",
    widths: [480, 960],
    alt: "Embroidered varmala moment",
  },
  {
    key: "gallery6",
    file: "gallery-saltdesert.jpg",
    widths: [480, 960],
    alt: "Walking out onto the salt flats",
  },
];

const prepDir = process.argv[2];
const outName = process.argv[3] ?? "placeholder";
if (!prepDir) throw new Error("usage: bun run encode.ts <prepDir> [outDir]");
const root = path.resolve(import.meta.dir, "../../../..");
const outDir = path.join(root, "public/o/rann", outName);
mkdirSync(outDir, { recursive: true });

const manifest: Record<string, unknown> = {};
for (const spec of SPECS) {
  const input = path.join(prepDir, spec.file);
  const meta = await sharp(input).metadata();
  if (!meta.width || !meta.height) throw new Error(`no size for ${input}`);
  const base = spec.file.replace(/\.(png|jpe?g)$/, "");
  const avif: string[] = [];
  const webp: string[] = [];
  let outW = 0;
  let outH = 0;
  for (const want of spec.widths) {
    const scale = Math.min(1, want / meta.width, 2000 / Math.max(meta.width, meta.height));
    const w = Math.round(meta.width * scale);
    const h = Math.round(meta.height * scale);
    const img = sharp(input).resize(w, h, { kernel: "lanczos3" });
    const q = spec.quality ?? 62;
    const aName = `${base}-${w}.avif`;
    const wName = `${base}-${w}.webp`;
    // Skip outputs newer than their input (re-runs only encode what changed).
    const fresh = (n: string) =>
      existsSync(path.join(outDir, n)) &&
      statSync(path.join(outDir, n)).mtimeMs > statSync(input).mtimeMs;
    if (!fresh(aName)) {
      await img.clone().avif({ quality: q, effort: 4 }).toFile(path.join(outDir, aName));
    }
    if (!fresh(wName)) {
      await img
        .clone()
        .webp({ quality: Math.min(q + 8, 80), effort: 5, alphaQuality: 90 })
        .toFile(path.join(outDir, wName));
    }
    for (const n of [aName, wName]) {
      const kb = statSync(path.join(outDir, n)).size / 1024;
      if (kb > 250) throw new Error(`${n} is ${kb.toFixed(0)} KB (> 250 KB budget)`);
    }
    avif.push(`/o/rann/${outName}/${aName} ${w}w`);
    webp.push(`/o/rann/${outName}/${wName} ${w}w`);
    outW = w;
    outH = h;
  }
  manifest[spec.key] = {
    w: outW,
    h: outH,
    avif: avif.join(", "),
    webp: webp.join(", "),
    src: webp[webp.length - 1].split(" ")[0],
    alt: spec.alt,
    ...spec.extra,
  };
  console.log(spec.key, `${outW}x${outH}`);
}

writeFileSync(
  path.join(root, "src/originals/rann/assets.json"),
  `${JSON.stringify(manifest, null, 2)}\n`,
);
