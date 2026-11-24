import fs from "node:fs/promises";
import path from "node:path";

const REPO_ROOT = path.resolve(import.meta.dir, "..");
const RESEARCH_ROOT = path.join(REPO_ROOT, "research", "missingpieceinvites");
const FRAMER_SRC_ROOT = path.join(RESEARCH_ROOT, "framer-source");
const TEMPLATES_RESEARCH_ROOT = path.join(RESEARCH_ROOT, "templates");

const DEMO_ONLY_STEMS = new Set(["KHQgVYK_f", "LpQMHSxlP"]);

interface SourceGraphFile {
  file: string;
  filename: string;
  stem: string;
  display_name: string;
  imported_as: string[];
  role: "page" | "canvas_component" | "code_component" | "metadata" | "css" | "util" | "vendor";
  bytes: number;
  sha256: string;
  module_id: string | null;
  version: string | null;
  framer_apis: string[];
  imports_resolved: string[];
  demo_only: {
    is_demo_only_file: boolean;
    reasons: string[];
    demo_only_nodes: Array<{
      data_framer_name?: string;
      className?: string;
      component?: string;
      nodeId?: string | null;
    }>;
    demo_only_links: string[];
  };
}

interface SourceGraphDoc {
  slug: string;
  route_path: string;
  route_id: string;
  entry_file: string;
  files: SourceGraphFile[];
}

interface RouteEntry {
  path: string;
  route_id: string;
  anchors: Record<string, string>;
}

interface AssetManifestEntry {
  kind: "image" | "svg" | "audio" | "video" | "other";
  src: string;
  avif?: string;
  width?: number;
  height?: number;
  variants?: Array<{
    width: number;
    scaleDownTo: number | null;
    webp: string;
    avif: string;
  }>;
}

interface AssetManifest {
  slug: string;
  assets: Record<string, AssetManifestEntry>;
}

function toPosix(p: string): string {
  return p.replace(/\\/g, "/");
}

function relativeImport(fromFileAbs: string, toFileAbs: string): string {
  let rel = toPosix(path.relative(path.dirname(fromFileAbs), toFileAbs));
  if (!rel.startsWith(".")) {
    rel = "./" + rel;
  }
  return rel;
}

async function ensureDir(dir: string): Promise<void> {
  await fs.mkdir(dir, { recursive: true });
}

async function fileExists(p: string): Promise<boolean> {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

/**
 * Compute destination path in src/ for a source-graph entry.
 * Returns null for vendor files handled by npm/shim or demo-only files.
 */
function targetPathForFile(slug: string, f: SourceGraphFile): string | null {
  if (f.demo_only.is_demo_only_file || DEMO_ONLY_STEMS.has(f.stem)) {
    return null;
  }
  if (f.role === "vendor") {
    return null;
  }
  if (f.role === "page") {
    return path.join(REPO_ROOT, "src", "templates", slug, "Page.js");
  }
  if (f.module_id && f.version) {
    return path.join(REPO_ROOT, "src", "framer-modules", f.module_id, f.version, f.filename);
  }
  if (f.file.includes("framer.com/m/framer/default-utils")) {
    return path.join(REPO_ROOT, "src", "framer-modules", "framer-m", "default-utils.js");
  }
  // Fallback: sanitized path under framer-modules/misc
  const safeName = f.filename.replace(/[^A-Za-z0-9._-]/g, "_");
  return path.join(REPO_ROOT, "src", "framer-modules", "misc", f.sha256.slice(0, 10), safeName);
}

/**
 * Strip `https://framerusercontent.com/(images|assets)/...` URLs using the template asset manifest.
 * For srcSet attributes, rewrites each variant URL to its matching optimized width WebP URL.
 */
function rewriteAssetUrls(
  code: string,
  manifest: AssetManifest,
  isSharedModule: boolean,
): { code: string; rewrittenCount: number } {
  let rewrittenCount = 0;

  // For shared modules like SlideShow.js, only rewrite URLs that are present in manifest;
  // for shared SlideShow arrow SVGs we copy them to /shared/images/ if referenced.
  const lookup = (fullUrl: string): string | null => {
    const [baseUrl, query] = fullUrl.split("?");
    const entry = manifest.assets[baseUrl];
    if (!entry) return null;

    if (entry.kind === "image" && entry.variants && query) {
      const params = new URLSearchParams(query);
      const scaleDownTo = params.get("scale-down-to");
      if (scaleDownTo) {
        const num = Number(scaleDownTo);
        const match = entry.variants.find((v) => v.scaleDownTo === num);
        if (match) return match.webp;
      }
    }
    return entry.src;
  };

  // Rewrite framerusercontent.com/(images|assets)/... inside string literals (preserving quotes & srcSet descriptors)
  const urlRe =
    /https:\/\/framerusercontent\.com\/(?:images|assets)\/[A-Za-z0-9._-]+(?:\?[^\s"',`)]*)?/g;
  const out = code.replace(urlRe, (match) => {
    // Skip Framer editor-only defaultAssetReference data URIs (won't match https anyway)
    const mapped = lookup(match);
    if (!mapped) {
      if (!isSharedModule) {
        // Might be demo-only asset or non-manifest reference; leave warning comment? No, keep valid JS.
      }
      return match;
    }
    rewrittenCount++;
    return mapped;
  });

  return { code: out, rewrittenCount };
}

/**
 * Strip demo-only imports (Watermark KHQgVYK_f, FloatingButton LpQMHSxlP) and vendor checkout URLs.
 */
function stripDemoOnlyCode(code: string, isPage: boolean): { code: string; stripped: string[] } {
  const stripped: string[] = [];
  let out = code;

  if (isPage) {
    // Replace Watermark import with null component stub
    out = out.replace(
      /import\s+([A-Za-z0-9_$]+)\s+from\s*["']#framer\/local\/canvasComponent\/KHQgVYK_f\/KHQgVYK_f\.js["'];?/g,
      (_m, ident: string) => {
        stripped.push(`import ${ident} (KHQgVYK_f Watermark)`);
        return `const ${ident}=()=>null;/* PORT: demo-only Watermark stripped */`;
      },
    );

    // Replace FloatingButton import with null component stub
    out = out.replace(
      /import\s+([A-Za-z0-9_$]+)\s+from\s*["']#framer\/local\/canvasComponent\/LpQMHSxlP\/LpQMHSxlP\.js["'];?/g,
      (_m, ident: string) => {
        stripped.push(`import ${ident} (LpQMHSxlP FloatingButton)`);
        return `const ${ident}=()=>null;/* PORT: demo-only FloatingButton stripped */`;
      },
    );

    // Strip Razorpay / vendor checkout links passed to FloatingButton or anywhere in rendered props
    out = out.replace(/https:\/\/rzp\.io\/[^\s"'`)]+/g, (m) => {
      stripped.push(`vendor link ${m}`);
      return "";
    });
    out = out.replace(/https?:\/\/(?:www\.)?missingpiece(?:in)?vites\.com[^\s"'`)]*/g, (m) => {
      stripped.push(`vendor link ${m}`);
      return "";
    });
  }

  return { code: out, stripped };
}

/**
 * Rewrite all ES import/export specifiers in a ported Framer source file.
 */
function rewriteImports(
  code: string,
  fileEntry: SourceGraphFile,
  destAbs: string,
  fileTargetBySourcePath: Map<string, string>,
  fileByModuleKey: Map<string, string>,
): string {
  const shimDir = path.join(REPO_ROOT, "src", "framer-shim");

  // Map resolved imports for this file by stem/basename/module_id for #framer/local/* resolution
  const localByStem = new Map<string, string>();
  for (const resolvedSrc of fileEntry.imports_resolved) {
    const resolvedDest = fileTargetBySourcePath.get(resolvedSrc);
    if (!resolvedDest) continue;
    const base = path.basename(resolvedSrc, path.extname(resolvedSrc));
    // Distinguish webPageMetadata vs canvasComponent vs css by folder or stem
    localByStem.set(base, resolvedDest);
    if (resolvedSrc.includes(`/modules/`)) {
      const m = /\/modules\/([^/]+)\/([^/]+)\/([^/]+)$/.exec(resolvedSrc);
      if (m) {
        localByStem.set(`${m[1]}/${m[2]}/${m[3]}`, resolvedDest);
      }
    }
  }

  const resolveSpecifier = (spec: string): string => {
    if (spec === "framer-motion") {
      return "motion/react";
    }
    if (
      spec === "framer" ||
      spec === "react" ||
      spec === "react-dom" ||
      spec === "react/jsx-runtime" ||
      spec === "lenis"
    ) {
      return spec;
    }
    if (spec === "@motionone/dom") {
      return relativeImport(destAbs, path.join(shimDir, "motionone-dom.ts"));
    }
    if (spec === "https://framer.com/m/framer/lodash.js@0.3.0") {
      return relativeImport(destAbs, path.join(shimDir, "lodash-throttle.ts"));
    }
    if (spec.includes("detectAutoSizingAxis.js")) {
      return relativeImport(destAbs, path.join(shimDir, "detect-auto-sizing.ts"));
    }
    if (spec === "https://framer.com/m/framer/default-utils.js@^0.45.0") {
      const target = path.join(REPO_ROOT, "src", "framer-modules", "framer-m", "default-utils.js");
      return relativeImport(destAbs, target);
    }

    // https://framerusercontent.com/modules/<id>/<ver>/<file>
    const modMatch = /^https:\/\/framerusercontent\.com\/modules\/([^/]+)\/([^/]+)\/(.+)$/.exec(
      spec,
    );
    if (modMatch) {
      const key = `${modMatch[1]}/${modMatch[2]}/${modMatch[3]}`;
      const target =
        fileByModuleKey.get(key) ??
        path.join(REPO_ROOT, "src", "framer-modules", modMatch[1], modMatch[2], modMatch[3]);
      return relativeImport(destAbs, target);
    }

    // #framer/local/<kind>/<id>/<file>
    const localMatch = /^#framer\/local\/([^/]+)\/([^/]+)\/([^/]+)$/.exec(spec);
    if (localMatch) {
      const kind = localMatch[1];
      const stem = localMatch[2];
      // Find matching entry in fileEntry.imports_resolved
      const candidates = fileEntry.imports_resolved.filter((p) => {
        const bn = path.basename(p, path.extname(p));
        if (bn !== stem) return false;
        if (kind === "webPageMetadata") {
          return p.startsWith(`src/${stem}/`) || p.includes(`/${stem}.js`);
        }
        return true;
      });
      // Prefer metadata folder for webPageMetadata, non-metadata for canvasComponent
      let chosen: string | undefined;
      if (kind === "webPageMetadata") {
        chosen = candidates.find((c) => c.startsWith(`src/${stem}/`)) ?? candidates[0];
      } else {
        chosen = candidates.find((c) => !c.startsWith(`src/${stem}/`)) ?? candidates[0];
      }
      if (chosen) {
        const target = fileTargetBySourcePath.get(chosen);
        if (target) {
          return relativeImport(destAbs, target);
        }
      }
      const fallback = localByStem.get(stem);
      if (fallback) {
        return relativeImport(destAbs, fallback);
      }
      throw new Error(`[port] Unresolved #framer/local specifier "${spec}" in ${fileEntry.file}`);
    }

    return spec;
  };

  // Match static ES imports and re-exports: `from "..."` / `from '...'`
  return code.replace(
    /(\bfrom\s*)(["'])([^"']+)\2/g,
    (_m, prefix: string, quote: string, spec: string) => {
      const next = resolveSpecifier(spec);
      return `${prefix}${quote}${next}${quote}`;
    },
  );
}

async function generateTemplateWrapper(
  slug: string,
  anchors: Record<string, string>,
  force: boolean,
): Promise<void> {
  const tplDir = path.join(REPO_ROOT, "src", "templates", slug);
  const bpSrc = path.join(
    TEMPLATES_RESEARCH_ROOT,
    slug,
    "rebuild",
    "css",
    "02-framer-breakpoint-css.css",
  );
  const bpDst = path.join(tplDir, "breakpoint.css");
  const rawBp = await fs.readFile(bpSrc, "utf8");
  const bpCss =
    `/* Auto-generated by scripts/port.ts from templates/${slug}/rebuild/css/02-framer-breakpoint-css.css */\n` +
    rawBp +
    `\n/* PORT: prevent stripped Watermark / Buy button 1px layout spacers from capturing pointer events */\n` +
    `[data-framer-name="Watermark"], [data-framer-name="Buy button stack"] { pointer-events: none !important; }\n`;
  await fs.writeFile(bpDst, bpCss, "utf8");

  const indexPath = path.join(tplDir, "index.tsx");
  if (!force && (await fileExists(indexPath))) {
    const existing = await fs.readFile(indexPath, "utf8");
    if (existing.includes("// PORT:")) {
      console.log(
        `[port:${slug}] preserving hand-edited ${path.relative(REPO_ROOT, indexPath)} (use --force to overwrite)`,
      );
      return;
    }
  }

  const wrapper = `// Auto-generated by scripts/port.ts for template "${slug}".
import "../../base.css";
import "./fonts.css";
import "./breakpoint.css";
import { FramerTemplateRoot } from "../../framer-shim/template-root";
import assetManifest from "./asset-manifest.json";
import Page from "./Page.js";

const ANCHORS: Record<string, string> = ${JSON.stringify(anchors, null, 2)};

export default function TemplatePage() {
  return (
    <FramerTemplateRoot slug=${JSON.stringify(slug)} anchors={ANCHORS} assetManifest={assetManifest}>
      <Page />
    </FramerTemplateRoot>
  );
}
`;
  await fs.writeFile(indexPath, wrapper, "utf8");
}

async function portTemplate(slug: string, force: boolean): Promise<void> {
  const sgPath = path.join(TEMPLATES_RESEARCH_ROOT, slug, "rebuild", "source-graph.json");
  const manifestPath = path.join(REPO_ROOT, "src", "templates", slug, "asset-manifest.json");
  const routesPath = path.join(FRAMER_SRC_ROOT, "routes.json");

  if (!(await fileExists(manifestPath))) {
    throw new Error(
      `[port:${slug}] Missing ${manifestPath}. Run "bun run scripts/assets.ts ${slug}" first.`,
    );
  }

  const sg = JSON.parse(await fs.readFile(sgPath, "utf8")) as SourceGraphDoc;
  const manifest = JSON.parse(await fs.readFile(manifestPath, "utf8")) as AssetManifest;
  const routes = JSON.parse(await fs.readFile(routesPath, "utf8")) as RouteEntry[];

  const routeEntry = routes.find((r) => r.path === sg.route_path || r.route_id === sg.route_id);
  const anchors = routeEntry?.anchors ?? {};

  // Build maps for import resolution
  const fileTargetBySourcePath = new Map<string, string>();
  const fileByModuleKey = new Map<string, string>();

  for (const f of sg.files) {
    const dest = targetPathForFile(slug, f);
    if (!dest) continue;
    fileTargetBySourcePath.set(f.file, dest);
    if (f.module_id && f.version) {
      fileByModuleKey.set(`${f.module_id}/${f.version}/${f.filename}`, dest);
    }
  }

  let portedCount = 0;
  let preservedCount = 0;
  let skippedDemo = 0;
  let skippedVendor = 0;
  let totalAssetRewrites = 0;
  const strippedNotes: string[] = [];

  for (const f of sg.files) {
    if (f.demo_only.is_demo_only_file || DEMO_ONLY_STEMS.has(f.stem)) {
      skippedDemo++;
      continue;
    }
    if (f.role === "vendor") {
      skippedVendor++;
      continue;
    }

    const destAbs = fileTargetBySourcePath.get(f.file);
    if (!destAbs) continue;

    // Respect manual `// PORT:` edits unless `--force`
    if (!force && (await fileExists(destAbs))) {
      const existing = await fs.readFile(destAbs, "utf8");
      if (existing.includes("// PORT:") && !existing.startsWith("// Ported by scripts/port.ts")) {
        preservedCount++;
        continue;
      }
    }

    const srcAbs = path.join(FRAMER_SRC_ROOT, f.file);
    if (!(await fileExists(srcAbs))) {
      throw new Error(`[port:${slug}] Missing Framer source file: ${srcAbs}`);
    }

    let code = await fs.readFile(srcAbs, "utf8");

    // Strip sourcemap trailer comments pointing to missing .map files
    code = code.replace(/\/\/#\s*sourceMappingURL=.*$/gm, "");

    const isPage = f.role === "page";
    const isSharedModule = !isPage;

    // 1. Strip demo-only imports/links
    const stripped = stripDemoOnlyCode(code, isPage);
    code = stripped.code;
    strippedNotes.push(...stripped.stripped);

    // 2. Rewrite ES imports
    code = rewriteImports(code, f, destAbs, fileTargetBySourcePath, fileByModuleKey);

    // 3. Rewrite asset URLs
    const assetsRes = rewriteAssetUrls(code, manifest, isSharedModule);
    code = assetsRes.code;
    totalAssetRewrites += assetsRes.rewrittenCount;

    // 4. For `Page.js`, remove Watermark `Trans` transparent-overlay images (demo-only helper)
    if (isPage) {
      code = code.replace(
        /data-framer-name":"Trans"/g,
        'data-framer-name":"Trans","aria-hidden":true',
      );
    }

    // 5. Add reproducible header
    const header = `// Ported by scripts/port.ts from ${f.file}\n`;
    await ensureDir(path.dirname(destAbs));
    await fs.writeFile(destAbs, header + code, "utf8");
    portedCount++;
  }

  // Copy base.css into src/base.css if missing or forced
  const baseCssSrc = path.join(FRAMER_SRC_ROOT, "runtime", "base.css");
  const baseCssDst = path.join(REPO_ROOT, "src", "base.css");
  if (force || !(await fileExists(baseCssDst))) {
    await fs.copyFile(baseCssSrc, baseCssDst);
  }

  await generateTemplateWrapper(slug, anchors, force);

  console.log(
    `[port:${slug}] done — ${portedCount} files ported (${preservedCount} preserved), ` +
      `${skippedDemo} demo-only skipped, ${skippedVendor} vendor mapped to npm/shim, ` +
      `${totalAssetRewrites} asset URLs rewritten, ${strippedNotes.length} demo-only items stripped`,
  );
  if (strippedNotes.length > 0) {
    console.log(`  stripped: ${strippedNotes.join("; ")}`);
  }
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const force = args.includes("--force");
  const slugs = args.filter((a) => !a.startsWith("--"));

  if (slugs.length === 0) {
    console.error("Usage: bun run scripts/port.ts <slug...> [--force]");
    process.exit(1);
  }

  for (const slug of slugs) {
    await portTemplate(slug, force);
  }
}

if (import.meta.main) {
  await main();
}
