import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

// Low default concurrency so background --force runs stay polite on shared machines
const concurrency = Math.max(1, Number(process.env.ASSETS_CONCURRENCY ?? 1) || 1);
sharp.concurrency(concurrency);

const REPO_ROOT = path.resolve(import.meta.dir, "..");
const RESEARCH_TEMPLATES = path.join(REPO_ROOT, "research", "missingpieceinvites", "templates");

const ALL_SLUGS = [
  "ayodhya",
  "beach",
  "city",
  "city-2",
  "city-3",
  "laavan",
  "meenaya",
  "meenaya-2",
  "mountain",
  "raabta",
  "raabta-2",
  "savethedate-city2",
  "thalassa",
  "whimsical",
] as const;

interface SrcsetVariant {
  descriptor: string;
  width_px: number;
  scale_down_to: number | null;
  url: string;
}

interface AssetMapEntry {
  url: string;
  local_path: string;
  type: "images" | "audio" | "video" | "fonts" | "other";
  bytes: number;
  local_dimensions: { width: number; height: number } | null;
  source_declared_dimensions: { width: number; height: number } | null;
  is_full_resolution: boolean | null;
  demo_only_ref_only: boolean;
  scale_down_to: number[];
  srcset_widths: string[];
  srcset_variants: SrcsetVariant[];
  referenced_by: string[];
}

interface AssetMapDoc {
  slug: string;
  assets: AssetMapEntry[];
}

interface FontMapEntry {
  family: string;
  weight: string;
  style: string;
  unicode_range: string | null;
  url: string;
  local_path: string;
  subset: string | null;
  sources: string[];
}

export interface ManifestVariant {
  width: number;
  scaleDownTo: number | null;
  webp: string;
  avif: string;
}

export interface ManifestAsset {
  kind: "image" | "svg" | "audio" | "video" | "other";
  src: string;
  avif?: string;
  width?: number;
  height?: number;
  variants?: ManifestVariant[];
}

export interface TemplateAssetManifest {
  slug: string;
  assets: Record<string, ManifestAsset>;
}

async function fileExists(p: string): Promise<boolean> {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function ensureDir(dir: string): Promise<void> {
  await fs.mkdir(dir, { recursive: true });
}

function isRasterImage(filePath: string): boolean {
  const ext = path.extname(filePath).toLowerCase();
  return ext === ".png" || ext === ".jpg" || ext === ".jpeg" || ext === ".webp";
}

async function encodeImagePair(
  srcPath: string,
  webpPath: string,
  avifPath: string,
  scaleDownTo: number | null,
  resizeWidth: number | null,
  force: boolean,
): Promise<void> {
  const needWebp = force || !(await fileExists(webpPath));
  const needAvif = force || !(await fileExists(avifPath));
  if (!needWebp && !needAvif) return;

  // Match Framer CDN's `?scale-down-to=N` resize math: cap the longest side to N
  // while preserving the original aspect ratio (Math.round on the short side),
  // rather than resizing by the floored `srcset` width descriptor.
  const basePipeline = () => {
    const p = sharp(srcPath, { limitInputPixels: false });
    if (scaleDownTo !== null) {
      return p.resize({
        width: scaleDownTo,
        height: scaleDownTo,
        fit: "inside",
        withoutEnlargement: true,
      });
    }
    return resizeWidth ? p.resize({ width: resizeWidth, withoutEnlargement: true }) : p;
  };

  if (needWebp) {
    await basePipeline().webp({ quality: 85, alphaQuality: 100 }).toFile(webpPath);
  }
  if (needAvif) {
    await basePipeline()
      .avif({ quality: 85, effort: 2, chromaSubsampling: "4:4:4" })
      .toFile(avifPath);
  }
}

async function processTemplateAssets(slug: string, force: boolean): Promise<void> {
  const tplResearchDir = path.join(RESEARCH_TEMPLATES, slug);
  const assetMapPath = path.join(tplResearchDir, "rebuild", "asset-map.json");
  const fontMapPath = path.join(tplResearchDir, "assets", "fonts", "font-map.json");
  const fontCssPath = path.join(tplResearchDir, "rebuild", "css", "01-framer-font-css.css");

  const assetMap = JSON.parse(await fs.readFile(assetMapPath, "utf8")) as AssetMapDoc;
  const fontMap = JSON.parse(await fs.readFile(fontMapPath, "utf8")) as FontMapEntry[];

  const pubBase = path.join(REPO_ROOT, "public", "t", slug);
  const srcTplDir = path.join(REPO_ROOT, "src", "templates", slug);
  await Promise.all([
    ensureDir(path.join(pubBase, "images")),
    ensureDir(path.join(pubBase, "audio")),
    ensureDir(path.join(pubBase, "video")),
    ensureDir(path.join(pubBase, "fonts")),
    ensureDir(srcTplDir),
  ]);

  const manifest: TemplateAssetManifest = { slug, assets: {} };
  let rasterCount = 0;
  let variantCount = 0;
  let copiedCount = 0;
  let skippedDemo = 0;

  for (const entry of assetMap.assets) {
    if (entry.demo_only_ref_only) {
      skippedDemo++;
      continue;
    }

    const srcAbs = path.join(tplResearchDir, entry.local_path);
    if (!(await fileExists(srcAbs))) {
      throw new Error(`[assets:${slug}] Missing source asset: ${srcAbs}`);
    }

    const fileName = path.basename(srcAbs);
    const stem = path.basename(fileName, path.extname(fileName));

    if (
      ((entry.type as string) === "images" || (entry.type as string) === "image") &&
      isRasterImage(srcAbs)
    ) {
      const dims = entry.local_dimensions ?? entry.source_declared_dimensions;
      const fullWebpName = `${stem}.webp`;
      const fullAvifName = `${stem}.avif`;
      const fullWebpAbs = path.join(pubBase, "images", fullWebpName);
      const fullAvifAbs = path.join(pubBase, "images", fullAvifName);

      await encodeImagePair(srcAbs, fullWebpAbs, fullAvifAbs, null, null, force);
      rasterCount++;

      const variants: ManifestVariant[] = [];
      const seenWidths = new Set<number>();

      for (const v of entry.srcset_variants) {
        if (!v.width_px || seenWidths.has(v.width_px)) continue;
        seenWidths.add(v.width_px);

        const fitsOriginal =
          v.scale_down_to === null ||
          (dims && Math.max(dims.width, dims.height) <= v.scale_down_to);

        if (fitsOriginal) {
          variants.push({
            width: v.width_px,
            scaleDownTo: v.scale_down_to,
            webp: `/t/${slug}/images/${fullWebpName}`,
            avif: `/t/${slug}/images/${fullAvifName}`,
          });
        } else {
          const vWebpName = `${stem}-${v.width_px}w.webp`;
          const vAvifName = `${stem}-${v.width_px}w.avif`;
          await encodeImagePair(
            srcAbs,
            path.join(pubBase, "images", vWebpName),
            path.join(pubBase, "images", vAvifName),
            v.scale_down_to,
            v.width_px,
            force,
          );
          variantCount++;
          variants.push({
            width: v.width_px,
            scaleDownTo: v.scale_down_to,
            webp: `/t/${slug}/images/${vWebpName}`,
            avif: `/t/${slug}/images/${vAvifName}`,
          });
        }
      }

      variants.sort((a, b) => a.width - b.width);

      manifest.assets[entry.url] = {
        kind: "image",
        src: `/t/${slug}/images/${fullWebpName}`,
        avif: `/t/${slug}/images/${fullAvifName}`,
        width: dims?.width,
        height: dims?.height,
        variants: variants.length > 0 ? variants : undefined,
      };
    } else if ((entry.type as string) === "images" || (entry.type as string) === "image") {
      const dstAbs = path.join(pubBase, "images", fileName);
      if (force || !(await fileExists(dstAbs))) {
        await fs.copyFile(srcAbs, dstAbs);
      }
      copiedCount++;
      manifest.assets[entry.url] = {
        kind: path.extname(fileName).toLowerCase() === ".svg" ? "svg" : "other",
        src: `/t/${slug}/images/${fileName}`,
      };
    } else if (entry.type === "audio" || entry.type === "video") {
      const subDir = entry.type;
      const dstAbs = path.join(pubBase, subDir, fileName);
      if (force || !(await fileExists(dstAbs))) {
        await fs.copyFile(srcAbs, dstAbs);
      }
      copiedCount++;
      manifest.assets[entry.url] = {
        kind: entry.type,
        src: `/t/${slug}/${subDir}/${fileName}`,
      };
    } else {
      const dstAbs = path.join(pubBase, "images", fileName);
      if (force || !(await fileExists(dstAbs))) {
        await fs.copyFile(srcAbs, dstAbs);
      }
      copiedCount++;
      manifest.assets[entry.url] = {
        kind: "other",
        src: `/t/${slug}/images/${fileName}`,
      };
    }
  }

  // Copy all self-hosted fonts from font-map.json and build URL -> local URL map
  const fontUrlToLocal = new Map<string, string>();
  const copiedFonts = new Set<string>();

  for (const font of fontMap) {
    const srcAbs = path.join(tplResearchDir, font.local_path);
    if (!(await fileExists(srcAbs))) {
      throw new Error(`[assets:${slug}] Missing font file: ${srcAbs}`);
    }
    const baseName = path.basename(srcAbs);
    const localUrl = `/t/${slug}/fonts/${baseName}`;
    fontUrlToLocal.set(font.url, localUrl);

    if (!copiedFonts.has(baseName)) {
      const dstAbs = path.join(pubBase, "fonts", baseName);
      if (force || !(await fileExists(dstAbs))) {
        await fs.copyFile(srcAbs, dstAbs);
      }
      copiedFonts.add(baseName);
    }
  }

  // Rewrite 01-framer-font-css.css to reference self-hosted /t/<slug>/fonts/*
  const rawFontCss = await fs.readFile(fontCssPath, "utf8");
  let missingFontUrls = 0;
  const rewrittenFontCss = rawFontCss.replace(
    /url\((['"]?)(https?:\/\/[^)'"]+)\1\)/g,
    (_match, _quote: string, url: string) => {
      const local = fontUrlToLocal.get(url);
      if (!local) {
        missingFontUrls++;
        throw new Error(
          `[assets:${slug}] Font URL in 01-framer-font-css.css missing from font-map.json: ${url}`,
        );
      }
      return `url(${local})`;
    },
  );
  if (missingFontUrls > 0) {
    throw new Error(`[assets:${slug}] ${missingFontUrls} font URLs could not be mapped`);
  }

  const header = `/* Auto-generated by scripts/assets.ts for template "${slug}". Do not edit by hand. */\n`;
  await fs.writeFile(path.join(srcTplDir, "fonts.css"), header + rewrittenFontCss, "utf8");

  const manifestJson = JSON.stringify(manifest, null, 2) + "\n";
  await Promise.all([
    fs.writeFile(path.join(srcTplDir, "asset-manifest.json"), manifestJson, "utf8"),
    fs.writeFile(path.join(pubBase, "asset-manifest.json"), manifestJson, "utf8"),
  ]);

  console.log(
    `[assets:${slug}] done — ${rasterCount} raster images (+${variantCount} srcSet variants) -> AVIF+WebP, ` +
      `${copiedCount} svg/audio/video copied, ${copiedFonts.size} fonts self-hosted, ${skippedDemo} demo-only skipped`,
  );
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const force = args.includes("--force");
  const all = args.includes("--all");
  const slugs = all ? [...ALL_SLUGS] : args.filter((a) => !a.startsWith("--"));

  if (slugs.length === 0) {
    console.error("Usage: bun run scripts/assets.ts <slug...> | --all [--force]");
    process.exit(1);
  }

  for (const slug of slugs) {
    await processTemplateAssets(slug, force);
  }
}

if (import.meta.main) {
  await main();
}
