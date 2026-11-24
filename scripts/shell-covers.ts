import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const REPO_ROOT = path.resolve(import.meta.dir, "..");
const SOURCE_DIR = path.join(
  REPO_ROOT,
  "research",
  "missingpieceinvites",
  "site",
  "_shared",
  "assets",
  "cms-covers",
);
const OUT_DIR = path.join(REPO_ROOT, "public", "shell", "covers");

/**
 * Source PNG (desktop hero artwork, ~1.51–1.54:1) per template slug.
 * Target 480x312 and 960x624 (1.538:1) preserves the full composition with zero distortion.
 */
const COVER_SOURCES: readonly { slug: string; file: string }[] = [
  { slug: "ayodhya", file: "ayodhya-desktop.png" },
  { slug: "beach", file: "beach-desktop.png" },
  { slug: "city", file: "city-desktop.png" },
  { slug: "city-2", file: "city-2-desktop.png" },
  { slug: "city-3", file: "city-3-desktop.png" },
  { slug: "laavan", file: "laavan-desktop.png" },
  { slug: "meenaya", file: "meenaya-desktop.png" },
  { slug: "meenaya-2", file: "meenaya-2-desktop.png" },
  { slug: "mountain", file: "mountain-desktop.png" },
  { slug: "raabta", file: "raabta-desktop.png" },
  { slug: "raabta-2", file: "raabta-2-desktop.png" },
  { slug: "savethedate-city2", file: "save-the-date-city-2-desktop.png" },
  { slug: "thalassa", file: "thalassa-desktop.png" },
  { slug: "whimsical", file: "whimsical-desktop.png" },
];

const SIZES = [
  { width: 480, height: 312 },
  { width: 960, height: 624 },
] as const;

async function main(): Promise<void> {
  await fs.mkdir(OUT_DIR, { recursive: true });

  let totalAvifBytes = 0;
  let totalWebpBytes = 0;

  for (const { slug, file } of COVER_SOURCES) {
    const srcPath = path.join(SOURCE_DIR, file);
    try {
      await fs.access(srcPath);
    } catch {
      throw new Error(`Missing CMS cover source for "${slug}": ${srcPath}`);
    }

    for (const { width, height } of SIZES) {
      const base = sharp(srcPath).resize(width, height, {
        fit: "cover",
        position: "centre",
      });

      const avifPath = path.join(OUT_DIR, `${slug}-${width}.avif`);
      const webpPath = path.join(OUT_DIR, `${slug}-${width}.webp`);

      const [avifInfo, webpInfo] = await Promise.all([
        base.clone().avif({ quality: 56, effort: 5 }).toFile(avifPath),
        base.clone().webp({ quality: 80, effort: 5 }).toFile(webpPath),
      ]);

      totalAvifBytes += avifInfo.size;
      totalWebpBytes += webpInfo.size;
    }

    console.log(`[shell-covers] ${slug} <- ${file}`);
  }

  console.log(
    `[shell-covers] Generated ${COVER_SOURCES.length * SIZES.length * 2} files in ${path.relative(REPO_ROOT, OUT_DIR)} ` +
      `(AVIF ${(totalAvifBytes / 1024).toFixed(1)} KB, WebP ${(totalWebpBytes / 1024).toFixed(1)} KB)`,
  );
}

await main();
