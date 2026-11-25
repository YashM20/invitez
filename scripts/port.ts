import fs from "node:fs/promises";
import path from "node:path";

const REPO_ROOT = path.resolve(import.meta.dir, "..");
const RESEARCH_ROOT = path.join(REPO_ROOT, "research", "missingpieceinvites");
const FRAMER_SRC_ROOT = path.join(RESEARCH_ROOT, "framer-source");
const FRAMER_SRC_DIR = path.join(FRAMER_SRC_ROOT, "src");
const TEMPLATES_RESEARCH_ROOT = path.join(RESEARCH_ROOT, "templates");

const DEMO_ONLY_STEMS = new Set(["KHQgVYK_f", "LpQMHSxlP"]);

// Shared modules that consume raw asset URLs outside Framer's <Image> component
// (e.g. raw <img> arrows in SlideShow, `new Image()` in ParticlesBackground_1, metadata strings).
// In these modules we rewrite remote framerusercontent.com URLs to runtime
// `resolveTemplateAssetUrl(...)` calls instead of baking `/t/<slug>/...`.
const RUNTIME_ASSET_SHARED_FILES = new Set([
  "SlideShow.js",
  "ParticlesBackground_1.js",
  "siteMetadata.js",
  "AnimatedLiquidBackground_Prod.js",
]);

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
  kind: string;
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
  const safeName = f.filename.replace(/[^A-Za-z0-9._@-]/g, "_");
  return path.join(REPO_ROOT, "src", "framer-modules", "misc", f.sha256.slice(0, 10), safeName);
}

/**
 * Locate a transitive module file under research/missingpieceinvites/framer-source/src/
 * when it was omitted from a template's source-graph.json (e.g. ayodhya's `warp.js`).
 */
async function findModuleInFramerSrc(
  moduleId: string,
  version: string,
  fileName: string,
): Promise<string | null> {
  const topDirs = await fs.readdir(FRAMER_SRC_DIR, { withFileTypes: true });
  for (const dirent of topDirs) {
    if (!dirent.isDirectory()) continue;
    const candidate = path.join(
      FRAMER_SRC_DIR,
      dirent.name,
      "framerusercontent.com",
      "modules",
      moduleId,
      version,
      fileName,
    );
    if (await fileExists(candidate)) {
      return toPosix(path.relative(FRAMER_SRC_ROOT, candidate));
    }
  }
  return null;
}

/**
 * Rewrite `https://framerusercontent.com/(images|assets)/...` URLs.
 * - On template-local Page.js: rewrites directly to `/t/<slug>/...` via asset-manifest.json.
 * - On shared modules (`src/framer-modules/**`): NEVER bakes `/t/<slug>/...`!
 *   - Framer `<Image>` components resolve original URLs via `AssetManifestContext` at runtime.
 *   - Non-`<Image>` shared modules (`SlideShow.js`, `ParticlesBackground_1.js`, `siteMetadata.js`,
 *     `AnimatedLiquidBackground_Prod.js`) wrap URLs with `resolveTemplateAssetUrl(...)` from `"framer"`.
 */
function rewriteAssetUrls(
  code: string,
  manifest: AssetManifest,
  isPage: boolean,
  fileName: string,
): { code: string; rewrittenCount: number } {
  let rewrittenCount = 0;

  if (isPage) {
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

    const urlRe =
      /https:\/\/framerusercontent\.com\/(?:images|assets)\/[A-Za-z0-9._-]+(?:\?[^\s"',`)]*)?/g;
    const out = code.replace(urlRe, (match) => {
      const mapped = lookup(match);
      if (!mapped) return match;
      rewrittenCount++;
      return mapped;
    });
    return { code: out, rewrittenCount };
  }

  // Shared module: only wrap non-<Image> consumers with runtime `resolveTemplateAssetUrl(...)`
  if (RUNTIME_ASSET_SHARED_FILES.has(fileName)) {
    const quotedUrlRe =
      /(["'])(https:\/\/framerusercontent\.com\/(?:images|assets)\/[A-Za-z0-9._-]+(?:\?[^"']*)?)\1/g;
    let out = code.replace(quotedUrlRe, (_m, quote: string, url: string) => {
      rewrittenCount++;
      return `resolveTemplateAssetUrl(${quote}${url}${quote})`;
    });
    // Also wrap dynamic `img.src = petalImage?.src || ""` in ParticlesBackground_1.js
    if (fileName === "ParticlesBackground_1.js") {
      out = out.replace(
        /img\.src\s*=\s*petalImage\?\.src\s*\|\|\s*""/g,
        'img.src=resolveTemplateAssetUrl(petalImage?.src||"")',
      );
      out = out.replace(/src:petalImage\?\.src/g, "src:resolveTemplateAssetUrl(petalImage?.src)");
    }
    if (rewrittenCount > 0 || fileName === "ParticlesBackground_1.js") {
      out = `import{resolveTemplateAssetUrl}from"framer";\n` + out;
    }
    return { code: out, rewrittenCount };
  }

  return { code, rewrittenCount: 0 };
}

/**
 * Strip demo-only imports (Watermark KHQgVYK_f, FloatingButton LpQMHSxlP) and vendor URLs.
 * Uses `/* PORT-AUTO: ... *\/` so auto-generated stripping never collides with manual `// PORT:` guards.
 */
function stripDemoOnlyCode(code: string, isPage: boolean): { code: string; stripped: string[] } {
  const stripped: string[] = [];
  let out = code;

  if (isPage) {
    out = out.replace(
      /import\s+([A-Za-z0-9_$]+)\s+from\s*["']#framer\/local\/canvasComponent\/KHQgVYK_f\/KHQgVYK_f\.js["'];?/g,
      (_m, ident: string) => {
        stripped.push(`import ${ident} (KHQgVYK_f Watermark)`);
        return `const ${ident}=()=>null;/* PORT-AUTO: demo-only Watermark stripped */`;
      },
    );

    out = out.replace(
      /import\s+([A-Za-z0-9_$]+)\s+from\s*["']#framer\/local\/canvasComponent\/LpQMHSxlP\/LpQMHSxlP\.js["'];?/g,
      (_m, ident: string) => {
        stripped.push(`import ${ident} (LpQMHSxlP FloatingButton)`);
        return `const ${ident}=()=>null;/* PORT-AUTO: demo-only FloatingButton stripped */`;
      },
    );
  }

  // Strip vendor URLs across page & component files
  const vendorPatterns: RegExp[] = [
    /https?:\/\/rzp\.io\/[^\s"'`)]+/g,
    /https?:\/\/(?:www\.)?missingpiece(?:in)?vites\.com[^\s"'`)]*/g,
    /https?:\/\/(?:www\.)?missingpiecedesign\.com[^\s"'`)]*/g,
    /https?:\/\/(?:www\.)?instagram\.com\/missingpieceinvites[^\s"'`)]*/g,
  ];
  for (const re of vendorPatterns) {
    out = out.replace(re, (m) => {
      stripped.push(`vendor link ${m}`);
      return "";
    });
  }

  return { code: out, stripped };
}

/**
 * Rewrite all ES import/export specifiers in a ported Framer source file.
 * Uses a strict import/export regex so JSX prose containing `"from"` is never touched.
 * Returns any discovered transitive `framerusercontent.com/modules/...` dependencies
 * that weren't in source-graph.json so the caller can port them recursively.
 */
function rewriteImports(
  code: string,
  fileEntry: SourceGraphFile,
  destAbs: string,
  fileTargetBySourcePath: Map<string, string>,
  fileByModuleKey: Map<string, string>,
  allFiles: SourceGraphFile[],
): {
  code: string;
  missingModules: Array<{ moduleId: string; version: string; fileName: string }>;
} {
  const shimDir = path.join(REPO_ROOT, "src", "framer-shim");
  const missingModules: Array<{ moduleId: string; version: string; fileName: string }> = [];

  const localByStem = new Map<string, string>();
  for (const resolvedSrc of fileEntry.imports_resolved) {
    const resolvedDest = fileTargetBySourcePath.get(resolvedSrc);
    if (!resolvedDest) continue;
    const base = path.basename(resolvedSrc, path.extname(resolvedSrc));
    localByStem.set(base, resolvedDest);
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

    // Generic https://framer.com/m/<rest> (e.g. ayodhya's index-uMsj.js@PVl4bshKvCOZO36e3vK1)
    const framerMMatch = /^https:\/\/framer\.com\/m\/(.+)$/.exec(spec);
    if (framerMMatch) {
      const suffix = framerMMatch[1];
      const matchSrc =
        fileEntry.imports_resolved.find(
          (p) => p.includes(`framer.com/m/${suffix}`) || p.endsWith(`/${suffix}.js`),
        ) ??
        allFiles.find(
          (f) => f.file.includes(`framer.com/m/${suffix}`) || f.file.endsWith(`/${suffix}.js`),
        )?.file;
      if (matchSrc) {
        const target = fileTargetBySourcePath.get(matchSrc);
        if (target) return relativeImport(destAbs, target);
      }
      throw new Error(`[port] Unresolved framer.com/m specifier "${spec}" in ${fileEntry.file}`);
    }

    // https://framerusercontent.com/modules/<id>/<ver>/<file>
    const modMatch = /^https:\/\/framerusercontent\.com\/modules\/([^/]+)\/([^/]+)\/(.+)$/.exec(
      spec,
    );
    if (modMatch) {
      const [, moduleId, version, fileName] = modMatch;
      const key = `${moduleId}/${version}/${fileName}`;
      const existing = fileByModuleKey.get(key);
      if (existing) {
        return relativeImport(destAbs, existing);
      }
      const target = path.join(REPO_ROOT, "src", "framer-modules", moduleId, version, fileName);
      missingModules.push({ moduleId, version, fileName });
      return relativeImport(destAbs, target);
    }

    // #framer/local/<kind>/<id>/<file>
    const localMatch = /^#framer\/local\/([^/]+)\/([^/]+)\/([^/]+)$/.exec(spec);
    if (localMatch) {
      const kind = localMatch[1];
      const stem = localMatch[2];
      const candidates = fileEntry.imports_resolved.filter((p) => {
        const bn = path.basename(p, path.extname(p));
        if (bn !== stem) return false;
        if (kind === "webPageMetadata") {
          return p.startsWith(`src/${stem}/`) || p.includes(`/${stem}.js`);
        }
        return true;
      });
      let chosen: string | undefined;
      if (kind === "webPageMetadata") {
        chosen = candidates.find((c) => c.startsWith(`src/${stem}/`)) ?? candidates[0];
      } else if (kind === "siteMetadata") {
        chosen = candidates.find((c) => c.includes("siteMetadata")) ?? candidates[0];
      } else {
        chosen = candidates.find((c) => !c.startsWith(`src/${stem}/`)) ?? candidates[0];
      }
      if (chosen) {
        const target = fileTargetBySourcePath.get(chosen);
        if (target) return relativeImport(destAbs, target);
      }
      const fallback = localByStem.get(stem);
      if (fallback) return relativeImport(destAbs, fallback);
      throw new Error(`[port] Unresolved #framer/local specifier "${spec}" in ${fileEntry.file}`);
    }

    return spec;
  };

  // Strict ES import/export `from "..."` regex supporting both minified (`import{...}from"..."`,
  // `import*as X from"..."`, `export{...}from"..."`) and spaced syntax without matching JSX prose.
  const importExportRe =
    /(\b(?:import|export)(?:\s+(?:type\s+)?|(?=[{*]))[^;"'`]+?(?:\s+|(?<=[}]))from\s*)(["'])([^"']+)\2/g;
  const rewritten = code.replace(
    importExportRe,
    (_m, prefix: string, quote: string, spec: string) => {
      const next = resolveSpecifier(spec);
      return `${prefix}${quote}${next}${quote}`;
    },
  );

  return { code: rewritten, missingModules };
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
    `\n/* PORT-AUTO: prevent stripped Watermark / Buy button 1px layout spacers from capturing pointer events */\n` +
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
  let transitiveCount = 0;
  let totalAssetRewrites = 0;
  const strippedNotes: string[] = [];

  // Process sg.files + any discovered transitive dependencies (e.g. warp.js in ayodhya)
  const queue: SourceGraphFile[] = [...sg.files];
  const queuedKeys = new Set<string>(sg.files.map((f) => f.file));

  while (queue.length > 0) {
    const f = queue.shift()!;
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

    // Protect ANY file containing a manual `// PORT:` comment unless `--force`
    if (!force && (await fileExists(destAbs))) {
      const existing = await fs.readFile(destAbs, "utf8");
      if (existing.includes("// PORT:")) {
        preservedCount++;
        continue;
      }
    }

    const srcAbs = path.join(FRAMER_SRC_ROOT, f.file);
    if (!(await fileExists(srcAbs))) {
      throw new Error(`[port:${slug}] Missing Framer source file: ${srcAbs}`);
    }

    let code = await fs.readFile(srcAbs, "utf8");
    code = code.replace(/\/\/#\s*sourceMappingURL=.*$/gm, "");

    const isPage = f.role === "page";

    // 1. Strip demo-only imports & vendor URLs
    const stripped = stripDemoOnlyCode(code, isPage);
    code = stripped.code;
    strippedNotes.push(...stripped.stripped);

    // 2. Rewrite ES import/export specifiers & discover transitive modules
    const impRes = rewriteImports(
      code,
      f,
      destAbs,
      fileTargetBySourcePath,
      fileByModuleKey,
      sg.files,
    );
    code = impRes.code;

    for (const miss of impRes.missingModules) {
      const foundRel = await findModuleInFramerSrc(miss.moduleId, miss.version, miss.fileName);
      if (!foundRel) {
        throw new Error(
          `[port:${slug}] Missing transitive module ${miss.moduleId}/${miss.version}/${miss.fileName} referenced by ${f.file}`,
        );
      }
      if (!queuedKeys.has(foundRel)) {
        queuedKeys.add(foundRel);
        const targetAbs = path.join(
          REPO_ROOT,
          "src",
          "framer-modules",
          miss.moduleId,
          miss.version,
          miss.fileName,
        );
        fileTargetBySourcePath.set(foundRel, targetAbs);
        fileByModuleKey.set(`${miss.moduleId}/${miss.version}/${miss.fileName}`, targetAbs);
        queue.push({
          file: foundRel,
          filename: miss.fileName,
          stem: path.basename(miss.fileName, path.extname(miss.fileName)),
          display_name: miss.fileName,
          imported_as: [],
          role: "util",
          bytes: 0,
          sha256: "",
          module_id: miss.moduleId,
          version: miss.version,
          framer_apis: [],
          imports_resolved: [],
          demo_only: {
            is_demo_only_file: false,
            reasons: [],
            demo_only_nodes: [],
            demo_only_links: [],
          },
        });
        transitiveCount++;
      }
    }

    // 3. Rewrite asset URLs (direct `/t/<slug>/...` on Page.js; runtime resolver on shared modules)
    const assetsRes = rewriteAssetUrls(code, manifest, isPage, f.filename);
    code = assetsRes.code;
    totalAssetRewrites += assetsRes.rewrittenCount;

    // 4. Mark Watermark Trans overlays aria-hidden
    if (isPage) {
      code = code.replace(
        /data-framer-name":"Trans"/g,
        'data-framer-name":"Trans","aria-hidden":true',
      );
    }

    const header = `// Ported by scripts/port.ts from ${f.file}\n`;
    await ensureDir(path.dirname(destAbs));
    await fs.writeFile(destAbs, header + code, "utf8");
    portedCount++;
  }

  const baseCssSrc = path.join(FRAMER_SRC_ROOT, "runtime", "base.css");
  const baseCssDst = path.join(REPO_ROOT, "src", "base.css");
  if (force || !(await fileExists(baseCssDst))) {
    await fs.copyFile(baseCssSrc, baseCssDst);
  }

  await generateTemplateWrapper(slug, anchors, force);

  console.log(
    `[port:${slug}] done — ${portedCount} files ported (+${transitiveCount} transitive, ${preservedCount} preserved), ` +
      `${skippedDemo} demo-only skipped, ${skippedVendor} vendor mapped, ` +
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
