/**
 * Stories video loop pipeline (build-time only; never imported by the app).
 *
 *   bun src/originals/stories/pipeline/videos.ts
 *
 * Downloads free Mixkit stock clips, encodes vertical 540x960 24fps muted H.264 MP4 loops
 * (<= 1.5 MB; target 300-650 KB) with faststart, extracts AVIF + WebP posters and 48px
 * ambient desktop backdrops via sharp, updates `../assets.manifest.json`, and writes
 * `public/o/stories/CREDITS.md`.
 */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import sharp from "sharp";

interface VideoSource {
  key: string;
  title: string;
  src: string;
  page: string;
  licence: string;
  alt: string;
  startSec: number;
  durationSec: number;
  crf: number;
}

const ROOT = resolve(import.meta.dir, "../../../..");
const HERE = import.meta.dir;
const PUBLIC_BASE = "/o/stories";
const OUT_DIR = join(ROOT, "public/o/stories/videos");
const CACHE = join(tmpdir(), "stories-video-cache");
const MAX_VIDEO_BYTES = 1500 * 1024;

const VIDEOS: VideoSource[] = [
  {
    key: "candles",
    title: "Candles in the dark",
    src: "https://assets.mixkit.co/videos/17426/17426-720.mp4",
    page: "https://mixkit.co/free-stock-video/candles-in-the-dark-17426/",
    licence: "Mixkit Stock Video Free License",
    alt: "Warm flickering candlelight glowing softly in a quiet evening room",
    startSec: 0.5,
    durationSec: 4.5,
    crf: 28,
  },
  {
    key: "dusk-water",
    title: "Stunning sunset seen from the sea",
    src: "https://assets.mixkit.co/videos/4119/4119-1080.mp4",
    page: "https://mixkit.co/free-stock-video/stunning-sunset-seen-from-the-sea-4119/",
    licence: "Mixkit Stock Video Free License",
    alt: "Golden dusk sunlight shimmering gently across calm dark waters",
    startSec: 1.0,
    durationSec: 4.5,
    crf: 29,
  },
  {
    key: "bokeh-lights",
    title: "Blinking round lights with bokeh effect",
    src: "https://assets.mixkit.co/videos/38/38-1080.mp4",
    page: "https://mixkit.co/free-stock-video/blinking-round-lights-with-bokeh-effect-38/",
    licence: "Mixkit Stock Video Free License",
    alt: "Soft golden bokeh lights twinkling against a warm evening backdrop",
    startSec: 0.5,
    durationSec: 4.5,
    crf: 29,
  },
];

async function download(url: string): Promise<string> {
  mkdirSync(CACHE, { recursive: true });
  const file = join(CACHE, createHash("sha1").update(url).digest("hex") + ".mp4");
  if (existsSync(file) && statSync(file).size > 10_000) return file;
  const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!res.ok) throw new Error(`[stories-videos] ${res.status} fetching ${url}`);
  const buf = new Uint8Array(await res.arrayBuffer());
  writeFileSync(file, buf);
  return file;
}

mkdirSync(OUT_DIR, { recursive: true });

const manifestPath = join(HERE, "../assets.manifest.json");
const manifest = existsSync(manifestPath)
  ? (JSON.parse(readFileSync(manifestPath, "utf8")) as {
      photos: Record<string, unknown>;
      videos: Record<string, unknown>;
    })
  : { photos: {}, videos: {} };

const videosManifest: Record<string, unknown> = {};

for (const v of VIDEOS) {
  const raw = await download(v.src);
  const mp4Out = join(OUT_DIR, `${v.key}.mp4`);
  const posterPng = join(CACHE, `${v.key}-poster.png`);

  // Crop to crisp 9:16 vertical 540x960, 24fps, warm slight grade, muted (-an), faststart.
  const vf =
    "scale=540:960:force_original_aspect_ratio=increase,crop=540:960,fps=24,eq=contrast=1.05:saturation=0.92:brightness=-0.04";

  execFileSync(
    "ffmpeg",
    [
      "-y",
      "-ss",
      String(v.startSec),
      "-t",
      String(v.durationSec),
      "-i",
      raw,
      "-an",
      "-vf",
      vf,
      "-c:v",
      "libx264",
      "-profile:v",
      "main",
      "-level:v",
      "3.1",
      "-pix_fmt",
      "yuv420p",
      "-crf",
      String(v.crf),
      "-preset",
      "slow",
      "-movflags",
      "+faststart",
      mp4Out,
    ],
    { stdio: "pipe" },
  );

  const bytes = statSync(mp4Out).size;
  if (bytes > MAX_VIDEO_BYTES) {
    throw new Error(`[stories-videos] ${v.key}.mp4 is ${bytes} B > 1.5 MB budget`);
  }

  // Extract first frame as crisp poster -> AVIF + WebP + 48px ambient backdrop.
  execFileSync("ffmpeg", ["-y", "-i", mp4Out, "-vframes", "1", "-f", "image2", posterPng], {
    stdio: "pipe",
  });

  const posterBuf = readFileSync(posterPng);
  const avifBuf = await sharp(posterBuf).avif({ quality: 54, effort: 3 }).toBuffer();
  const webpBuf = await sharp(posterBuf).webp({ quality: 76, effort: 4 }).toBuffer();
  writeFileSync(join(OUT_DIR, `${v.key}-poster.avif`), avifBuf);
  writeFileSync(join(OUT_DIR, `${v.key}-poster.webp`), webpBuf);

  const ambientBuf = await sharp(posterBuf)
    .resize(48, 85, { fit: "cover" })
    .blur(8)
    .modulate({ brightness: 0.45, saturation: 1.15 })
    .webp({ quality: 55 })
    .toBuffer();

  videosManifest[v.key] = {
    mp4: `${PUBLIC_BASE}/videos/${v.key}.mp4`,
    posterAvif: `${PUBLIC_BASE}/videos/${v.key}-poster.avif`,
    posterWebp: `${PUBLIC_BASE}/videos/${v.key}-poster.webp`,
    width: 540,
    height: 960,
    durationSec: v.durationSec,
    alt: v.alt,
    ambient: `data:image/webp;base64,${ambientBuf.toString("base64")}`,
  };
  console.log(
    `${v.key.padEnd(14)} mp4=${(bytes / 1024).toFixed(1)}KB poster=${(avifBuf.length / 1024).toFixed(1)}KB`,
  );
}

manifest.videos = videosManifest;
writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");

// Write public/o/stories/CREDITS.md combining photos, videos, audio & fonts.
const photoSources = JSON.parse(readFileSync(join(HERE, "sources.json"), "utf8")) as {
  photos: { key: string; page: string; author: string; licence: string }[];
};

const photoRows = photoSources.photos.map(
  (p) => `| \`${p.key}\` | ${p.author} | ${p.licence} | ${p.page} |`,
);
const videoRows = VIDEOS.map(
  (v) =>
    `| \`${v.key}\` | [${v.title}](${v.page}) | ${v.licence} | 540×960 · ${v.durationSec}s · muted H.264 |`,
);

writeFileSync(
  join(ROOT, "public/o/stories/CREDITS.md"),
  [
    "# Stories — Asset Credits & Licences",
    "",
    "> **COPYRIGHTED — replace before selling.** Personal-use demo only; never deploy publicly.",
    "",
    "Every external asset bundled under `public/o/stories/` is documented below.",
    "Stock photos, video loops, music and fonts are used under their own licences (SIL OFL 1.1, CC BY 4.0, Pexels License, Mixkit Stock Video Free License).",
    "Demo photography and stock clips are stand-ins to be swapped with a real couple's own photography and vertical clips in production.",
    "",
    "## Demo Photography",
    "",
    "| key | author | licence | source |",
    "| --- | --- | --- | --- |",
    ...photoRows,
    "",
    "## Stock Video Loops",
    "",
    "| key | clip | licence | spec |",
    "| --- | --- | --- | --- |",
    ...videoRows,
    "",
    "## Ambient Score",
    "",
    '- **"Heartwarming"** (`audio/score.m4a`) — Kevin MacLeod (incompetech.com) — [Source](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Heartwarming.mp3) — **CC BY 4.0** (credited visibly in the invitation finale colophon and One-Page footer).',
    "",
    "## Typography (Self-Hosted Google Fonts · SIL OFL 1.1)",
    "",
    "- **Instrument Serif** — Rodrigo Fuenzalida — `public/o/stories/fonts/OFL-instrument-serif.txt`",
    "- **Plus Jakarta Sans** — Tokotype — `public/o/stories/fonts/OFL-plus-jakarta-sans.txt`",
    "- **IBM Plex Mono** — Mike Abbink & Bold Monday — `public/o/stories/fonts/OFL-ibm-plex-mono.txt`",
    "- **Noto Serif Devanagari** — Google — `public/o/stories/fonts/OFL-noto-serif-devanagari.txt` (Marathi `locl` verified)",
    "- **Mukta** — Ek Type — `public/o/stories/fonts/OFL-mukta.txt` (Marathi `locl` verified)",
    "",
  ].join("\n"),
);
console.log("[stories-videos] wrote public/o/stories/CREDITS.md and updated assets.manifest.json");
