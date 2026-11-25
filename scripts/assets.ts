import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import {
  cdnDir,
  readCdnManifest,
  targetsForEntry,
  type CdnRecord,
  type CdnTarget,
} from "./fetch-cdn-variants";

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

/**
 * CDN bytes (scripts/fetch-cdn-variants.ts) keyed by request URL and Accept. `avif` is what a
 * browser that accepts AVIF receives (usually AVIF; the CDN serves WebP for some large images
 * and the original file for /assets/ URLs); `webp` is what the WebP-only fallback receives.
 */
type CdnIndex = Map<string, { avif?: CdnRecord; webp?: CdnRecord }>;

async function loadCdnIndex(slug: string): Promise<CdnIndex> {
  const index: CdnIndex = new Map();
  const doc = await readCdnManifest(slug);
  for (const r of doc?.records ?? []) {
    if (!r.file || !r.sha256 || r.error) continue;
    const slot = index.get(r.url) ?? {};
    slot[r.accept] = r;
    index.set(r.url, slot);
  }
  return index;
}

async function copyIfChanged(src: string, dst: string, force: boolean): Promise<void> {
  if (!force) {
    try {
      const [a, b] = await Promise.all([fs.stat(src), fs.stat(dst)]);
      if (a.size === b.size) return;
    } catch {
      // destination missing: copy
    }
  }
  await fs.copyFile(src, dst);
}

/**
 * Copy one target's CDN files into public/t/<slug>/images as-is. Returns public URLs, or null
 * when either Accept variant is missing (the caller then falls back to a sharp encode).
 */
async function placeCdnTarget(
  slug: string,
  t: CdnTarget,
  index: CdnIndex,
  pubImages: string,
  force: boolean,
): Promise<{ avif: string; webp: string; passthrough: boolean } | null> {
  const slot = index.get(t.url);
  if (!slot?.avif?.file || !slot.webp?.file) return null;
  const dir = cdnDir(slug);
  // For some very large /images/ the CDN answers the AVIF request with the unconverted
  // original (e.g. meenaya's 25 MB 1168x12275 tower PNG) while the WebP request gets WebP.
  // The capture-time network log shows the same URL served as AVIF to one capture and PNG
  // to another, so the PNG is a CDN fallback state, not a stable answer. Use the lossy WebP
  // for both slots there.
  const webpRec = slot.webp;
  const webpFile = slot.webp.file;
  const avifIsRawOriginal =
    t.url.includes("/images/") &&
    slot.avif.file !== webpFile &&
    (slot.avif.contentType === "image/png" || slot.avif.contentType === "image/jpeg") &&
    webpRec.contentType === "image/webp";
  const avifRec = avifIsRawOriginal ? webpRec : slot.avif;
  const avifFile = avifIsRawOriginal ? webpFile : slot.avif.file;
  for (const file of new Set([avifFile, webpFile])) {
    const src = path.join(dir, file);
    if (!(await fileExists(src))) return null;
    await copyIfChanged(src, path.join(pubImages, file), force);
  }
  const passthrough =
    avifFile === webpFile &&
    avifRec.contentType !== "image/avif" &&
    avifRec.contentType !== "image/webp";
  return {
    avif: `/t/${slug}/images/${avifFile}`,
    webp: `/t/${slug}/images/${webpFile}`,
    passthrough,
  };
}

async function processTemplateAssets(slug: string, force: boolean, prune: boolean): Promise<void> {
  const tplResearchDir = path.join(RESEARCH_TEMPLATES, slug);
  const cdnIndex = await loadCdnIndex(slug);
  const fallbacks: string[] = [];
  let cdnTargets = 0;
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
      const pubImages = path.join(pubBase, "images");
      const [fullTarget, ...variantTargets] = targetsForEntry(entry);
      rasterCount++;

      // Full-size image: the CDN's own bytes (PORT: Q3 fidelity), else a sharp encode.
      let full = await placeCdnTarget(slug, fullTarget, cdnIndex, pubImages, force);
      if (full) {
        cdnTargets++;
      } else {
        fallbacks.push(fullTarget.url);
        await encodeImagePair(
          srcAbs,
          path.join(pubImages, `${stem}.webp`),
          path.join(pubImages, `${stem}.avif`),
          null,
          null,
          force,
        );
        full = {
          webp: `/t/${slug}/images/${stem}.webp`,
          avif: `/t/${slug}/images/${stem}.avif`,
          passthrough: false,
        };
      }

      const variants: ManifestVariant[] = [];
      const fullWidth = entry.srcset_variants.find((v) => v.scale_down_to === null)?.width_px;
      if (fullWidth) {
        variants.push({ width: fullWidth, scaleDownTo: null, webp: full.webp, avif: full.avif });
      }

      for (const t of variantTargets) {
        const width = t.width as number;
        const placed = await placeCdnTarget(slug, t, cdnIndex, pubImages, force);
        if (placed) {
          cdnTargets++;
          variants.push({
            width,
            scaleDownTo: t.scaleDownTo,
            webp: placed.webp,
            avif: placed.avif,
          });
          continue;
        }
        fallbacks.push(t.url);
        const fitsOriginal =
          t.scaleDownTo === null || (dims && Math.max(dims.width, dims.height) <= t.scaleDownTo);
        if (fitsOriginal) {
          variants.push({ width, scaleDownTo: t.scaleDownTo, webp: full.webp, avif: full.avif });
          continue;
        }
        await encodeImagePair(
          srcAbs,
          path.join(pubImages, `${t.name}.webp`),
          path.join(pubImages, `${t.name}.avif`),
          t.scaleDownTo,
          width,
          force,
        );
        variantCount++;
        variants.push({
          width,
          scaleDownTo: t.scaleDownTo,
          webp: `/t/${slug}/images/${t.name}.webp`,
          avif: `/t/${slug}/images/${t.name}.avif`,
        });
      }

      variants.sort((a, b) => a.width - b.width);

      // A passthrough file (CDN serves /assets/ originals unchanged) is a plain <img src>.
      manifest.assets[entry.url] = {
        kind: "image",
        src: full.webp,
        avif: full.passthrough ? undefined : full.avif,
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

  // Fail loud: every file the manifest points at must exist in public/t/<slug>.
  const referenced = new Set<string>();
  for (const a of Object.values(manifest.assets)) {
    for (const u of [a.src, a.avif, ...(a.variants ?? []).flatMap((v) => [v.webp, v.avif])]) {
      if (u) referenced.add(u);
    }
  }
  const missing: string[] = [];
  for (const u of referenced) {
    if (!(await fileExists(path.join(REPO_ROOT, "public", u)))) missing.push(u);
  }
  if (missing.length > 0) {
    throw new Error(
      `[assets:${slug}] ${missing.length} manifest files missing:\n  ${missing.join("\n  ")}`,
    );
  }

  // --prune: drop stale encodes in images/ that no manifest entry references any more.
  let pruned = 0;
  if (prune) {
    const keep = new Set(
      [...referenced]
        .filter((u) => u.startsWith(`/t/${slug}/images/`))
        .map((u) => path.basename(u)),
    );
    for (const f of await fs.readdir(path.join(pubBase, "images"))) {
      if (!keep.has(f)) {
        await fs.rm(path.join(pubBase, "images", f));
        pruned++;
      }
    }
  }

  const manifestJson = JSON.stringify(manifest, null, 2) + "\n";
  await Promise.all([
    fs.writeFile(path.join(srcTplDir, "asset-manifest.json"), manifestJson, "utf8"),
    fs.writeFile(path.join(pubBase, "asset-manifest.json"), manifestJson, "utf8"),
  ]);

  console.log(
    `[assets:${slug}] done — ${rasterCount} raster images: ${cdnTargets} CDN files used as-is, ` +
      `${fallbacks.length} sharp fallbacks (+${variantCount} encoded variants), ` +
      `${copiedCount} svg/audio/video copied, ${copiedFonts.size} fonts self-hosted, ` +
      `${skippedDemo} demo-only skipped${prune ? `, ${pruned} stale files pruned` : ""}`,
  );
  for (const u of fallbacks) console.log(`  FALLBACK (sharp encode, no CDN bytes): ${u}`);
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const force = args.includes("--force");
  const prune = args.includes("--prune");
  const all = args.includes("--all");
  const slugs = all ? [...ALL_SLUGS] : args.filter((a) => !a.startsWith("--"));

  if (slugs.length === 0) {
    console.error("Usage: bun run scripts/assets.ts <slug...> | --all [--force] [--prune]");
    process.exit(1);
  }

  for (const slug of slugs) {
    await processTemplateAssets(slug, force, prune);
  }
}

if (import.meta.main) {
  await main();
}
