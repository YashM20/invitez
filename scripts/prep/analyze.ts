import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

const REPO_ROOT = path.resolve(import.meta.dir, "..", "..");
const RESEARCH_ROOT = path.join(REPO_ROOT, "research", "missingpieceinvites");
const FRAMER_SRC_ROOT = path.join(RESEARCH_ROOT, "framer-source");
const TEMPLATES_RESEARCH_ROOT = path.join(RESEARCH_ROOT, "templates");

const DEMO_ONLY_STEMS = new Set(["KHQgVYK_f", "LpQMHSxlP"]);

export const PREP_SLUGS = [
  "ayodhya",
  "beach",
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

const KNOWN_EXTERNAL_SPECS = new Set([
  "framer",
  "motion/react",
  "react",
  "react-dom",
  "react/jsx-runtime",
  "lenis",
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

interface SourceGraphUnresolvedImport {
  from?: string;
  specifier?: string;
  reason?: string;
}

interface SourceGraphDoc {
  slug: string;
  route_path: string;
  route_id: string;
  entry_file: string;
  summary?: {
    total_files?: number;
    files_to_port?: number;
    demo_only_files?: number;
    unresolved_imports?: number;
  };
  framer_apis?: string[];
  external_packages?: Record<string, string[]>;
  demo_only_strip_list?: Array<{
    file: string;
    role: string;
    reasons: string[];
    demo_only_nodes: Array<{
      data_framer_name?: string;
      className?: string;
      component?: string;
      nodeId?: string | null;
    }>;
    demo_only_links?: string[];
  }>;
  unresolved_imports?: SourceGraphUnresolvedImport[];
  files: SourceGraphFile[];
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

interface ExistingModuleDiff {
  destRel: string;
  sourceFile: string;
  sha256: string;
  hasPortComment: boolean;
  startsWithPortHeader: boolean;
  wouldBePreservedByPortTs: boolean;
  differsFromResearchBody: boolean;
  differsFromPortOutput: boolean;
  diffReason: string[];
}

interface UnresolvedImportFinding {
  sourceFile: string;
  destRel: string;
  specifier: string;
  kind:
    | "source-graph-shimmed"
    | "source-graph-unresolved"
    | "local-unresolved"
    | "missing-target-file"
    | "unhandled-specifier"
    | "missed-dynamic-or-side-effect"
    | "regex-prose-false-positive";
  detail: string;
}

interface UnrewrittenAssetFinding {
  destRel: string;
  isSharedModule: boolean;
  url: string;
}

interface LeftoverDemoFinding {
  destRel: string;
  label: string;
  match: string;
}

interface TemplateAnalysis {
  slug: string;
  totalGraphFiles: number;
  filesToPort: number;
  skippedDemoFiles: number;
  skippedVendorFiles: number;
  missingSourceFiles: string[];
  alreadyInFramerModules: number;
  sharedWithCityBySha: number;
  existingDiffs: ExistingModuleDiff[];
  newModulesByPath: number;
  newModulesUniqueByPath: number;
  newModulesSharedByPath: number;
  newModulesBySha: number;
  uniqueModulesBySha: number;
  newModulePaths: string[];
  uniqueModulePathsBySha: string[];
  framerApisInGraph: string[];
  framerApisInPortedFiles: string[];
  missingShimApis: string[];
  missingMotionExports: string[];
  blockingUnresolvedImports: UnresolvedImportFinding[];
  shimmedGraphImports: UnresolvedImportFinding[];
  regexProseHazards: UnresolvedImportFinding[];
  demoOnlyNodesInGraph: number;
  demoOnlyStrippedByPortTs: string[];
  leftoverDemoMatches: LeftoverDemoFinding[];
  rewrittenAssetUrlCount: number;
  unrewrittenAssets: UnrewrittenAssetFinding[];
  manifestSource: "public" | "src" | "research-fallback";
  assetStats: {
    publicExists: boolean;
    publicFiles: number;
    publicBytes: number;
    manifestAssetCount: number;
    unoptimizedRasterInManifest: number;
  };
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

async function fileExists(p: string): Promise<boolean> {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

function sha256Text(text: string): string {
  return crypto.createHash("sha256").update(text, "utf8").digest("hex");
}

function isShimmedByPortTs(spec: string): boolean {
  return (
    spec === "https://framer.com/m/framer/lodash.js@0.3.0" ||
    spec.includes("detectAutoSizingAxis.js")
  );
}

/**
 * Exact replica of scripts/port.ts targetPathForFile().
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
  const safeName = f.filename.replace(/[^A-Za-z0-9._-]/g, "_");
  return path.join(REPO_ROOT, "src", "framer-modules", "misc", f.sha256.slice(0, 10), safeName);
}

/**
 * Exact replica of scripts/port.ts stripDemoOnlyCode().
 */
function stripDemoOnlyCode(code: string, isPage: boolean): { code: string; stripped: string[] } {
  const stripped: string[] = [];
  let out = code;

  if (isPage) {
    out = out.replace(
      /import\s+([A-Za-z0-9_$]+)\s+from\s*["']#framer\/local\/canvasComponent\/KHQgVYK_f\/KHQgVYK_f\.js["'];?/g,
      (_m, ident: string) => {
        stripped.push(`import ${ident} (KHQgVYK_f Watermark)`);
        return `const ${ident}=()=>null;/* PORT: demo-only Watermark stripped */`;
      },
    );

    out = out.replace(
      /import\s+([A-Za-z0-9_$]+)\s+from\s*["']#framer\/local\/canvasComponent\/LpQMHSxlP\/LpQMHSxlP\.js["'];?/g,
      (_m, ident: string) => {
        stripped.push(`import ${ident} (LpQMHSxlP FloatingButton)`);
        return `const ${ident}=()=>null;/* PORT: demo-only FloatingButton stripped */`;
      },
    );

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
 * Exact replica of scripts/port.ts rewriteAssetUrls(), plus recording unrewritten URLs.
 */
function rewriteAssetUrls(
  code: string,
  manifest: AssetManifest,
  destRel: string,
  isSharedModule: boolean,
): { code: string; rewrittenCount: number; unrewritten: UnrewrittenAssetFinding[] } {
  let rewrittenCount = 0;
  const unrewritten: UnrewrittenAssetFinding[] = [];
  const seenUnrewritten = new Set<string>();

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
    if (!mapped) {
      if (!seenUnrewritten.has(match)) {
        seenUnrewritten.add(match);
        unrewritten.push({ destRel, isSharedModule, url: match });
      }
      return match;
    }
    rewrittenCount++;
    return mapped;
  });

  return { code: out, rewrittenCount, unrewritten };
}

/**
 * Parse named exports from src/framer-shim/index.ts.
 */
async function readShimExports(): Promise<Set<string>> {
  const indexPath = path.join(REPO_ROOT, "src", "framer-shim", "index.ts");
  const content = await fs.readFile(indexPath, "utf8");
  const exports = new Set<string>();

  const blockRe = /export\s*\{([^}]+)\}/g;
  let m: RegExpExecArray | null;
  while ((m = blockRe.exec(content)) !== null) {
    for (const part of m[1].split(",")) {
      const cleaned = part
        .replace(/\/\/.*$/gm, "")
        .replace(/\/\*[\s\S]*?\*\//g, "")
        .replace(/^\s*type\s+/, "")
        .trim();
      if (!cleaned) continue;
      const asMatch = /^[^\s]+\s+as\s+([^\s]+)$/.exec(cleaned);
      exports.add(asMatch ? asMatch[1] : cleaned);
    }
  }

  const declRe = /export\s+(?:async\s+)?(?:function|const|let|var|class)\s+([A-Za-z0-9_$]+)/g;
  while ((m = declRe.exec(content)) !== null) {
    exports.add(m[1]);
  }

  return exports;
}

/**
 * Extract named imports from a given specifier in JS source text.
 */
function extractNamedImports(code: string, targetSpec: string): string[] {
  const names = new Set<string>();
  const escaped = targetSpec.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`import\\s*\\{([^}]+)\\}\\s*from\\s*["']${escaped}["']`, "g");
  let m: RegExpExecArray | null;
  while ((m = re.exec(code)) !== null) {
    for (const part of m[1].split(",")) {
      const cleaned = part.trim();
      if (!cleaned) continue;
      const orig = cleaned.split(/\s+as\s+/)[0]?.trim();
      if (orig) names.add(orig);
    }
  }
  return [...names];
}

/**
 * Reproduce scripts/port.ts rewriteImports() without throwing, capturing all unresolved/missing targets.
 */
async function simulateRewriteImports(
  code: string,
  fileEntry: SourceGraphFile,
  destAbs: string,
  fileTargetBySourcePath: Map<string, string>,
  fileByModuleKey: Map<string, string>,
  allPlannedDestAbs: Set<string>,
): Promise<{
  code: string;
  blocking: UnresolvedImportFinding[];
  proseHazards: UnresolvedImportFinding[];
}> {
  const shimDir = path.join(REPO_ROOT, "src", "framer-shim");
  const destRel = toPosix(path.relative(REPO_ROOT, destAbs));
  const blocking: UnresolvedImportFinding[] = [];
  const proseHazards: UnresolvedImportFinding[] = [];

  const localByStem = new Map<string, string>();
  for (const resolvedSrc of fileEntry.imports_resolved) {
    const resolvedDest = fileTargetBySourcePath.get(resolvedSrc);
    if (!resolvedDest) continue;
    const base = path.basename(resolvedSrc, path.extname(resolvedSrc));
    localByStem.set(base, resolvedDest);
    if (resolvedSrc.includes(`/modules/`)) {
      const m = /\/modules\/([^/]+)\/([^/]+)\/([^/]+)$/.exec(resolvedSrc);
      if (m) {
        localByStem.set(`${m[1]}/${m[2]}/${m[3]}`, resolvedDest);
      }
    }
  }

  const resolveSync = (spec: string): { next: string; checkFileAbs?: string } => {
    if (spec === "framer-motion") {
      return { next: "motion/react" };
    }
    if (
      spec === "framer" ||
      spec === "react" ||
      spec === "react-dom" ||
      spec === "react/jsx-runtime" ||
      spec === "lenis"
    ) {
      return { next: spec };
    }
    if (spec === "@motionone/dom") {
      const target = path.join(shimDir, "motionone-dom.ts");
      return { next: relativeImport(destAbs, target), checkFileAbs: target };
    }
    if (spec === "https://framer.com/m/framer/lodash.js@0.3.0") {
      const target = path.join(shimDir, "lodash-throttle.ts");
      return { next: relativeImport(destAbs, target), checkFileAbs: target };
    }
    if (spec.includes("detectAutoSizingAxis.js")) {
      const target = path.join(shimDir, "detect-auto-sizing.ts");
      return { next: relativeImport(destAbs, target), checkFileAbs: target };
    }
    if (spec === "https://framer.com/m/framer/default-utils.js@^0.45.0") {
      const target = path.join(REPO_ROOT, "src", "framer-modules", "framer-m", "default-utils.js");
      return { next: relativeImport(destAbs, target), checkFileAbs: target };
    }

    const modMatch = /^https:\/\/framerusercontent\.com\/modules\/([^/]+)\/([^/]+)\/(.+)$/.exec(
      spec,
    );
    if (modMatch) {
      const key = `${modMatch[1]}/${modMatch[2]}/${modMatch[3]}`;
      const target =
        fileByModuleKey.get(key) ??
        path.join(REPO_ROOT, "src", "framer-modules", modMatch[1], modMatch[2], modMatch[3]);
      return { next: relativeImport(destAbs, target), checkFileAbs: target };
    }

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
      } else {
        chosen = candidates.find((c) => !c.startsWith(`src/${stem}/`)) ?? candidates[0];
      }
      if (chosen) {
        const target = fileTargetBySourcePath.get(chosen);
        if (target) {
          return { next: relativeImport(destAbs, target), checkFileAbs: target };
        }
      }
      const fallback = localByStem.get(stem);
      if (fallback) {
        return { next: relativeImport(destAbs, fallback), checkFileAbs: fallback };
      }
      blocking.push({
        sourceFile: fileEntry.file,
        destRel,
        specifier: spec,
        kind: "local-unresolved",
        detail: `port.ts would throw: Unresolved #framer/local specifier "${spec}"`,
      });
      return { next: spec };
    }

    if (spec.startsWith("./") || spec.startsWith("../")) {
      const target = path.resolve(path.dirname(destAbs), spec);
      return { next: spec, checkFileAbs: target };
    }

    // Detect port.ts /from\s*["'].../ false positives inside JSX prose strings (e.g. `children:"... from"})`)
    if (/[\s{}()]/.test(spec)) {
      proseHazards.push({
        sourceFile: fileEntry.file,
        destRel,
        specifier: spec,
        kind: "regex-prose-false-positive",
        detail: `port.ts /\\bfrom\\s*["'].../ regex matched inside JSX text literal (currently harmless fallthrough)`,
      });
      return { next: spec };
    }

    blocking.push({
      sourceFile: fileEntry.file,
      destRel,
      specifier: spec,
      kind: "unhandled-specifier",
      detail: `Passed through unchanged by port.ts (not in known packages or rewrite rules)`,
    });
    return { next: spec };
  };

  const pendingFileChecks: Array<{ spec: string; targetAbs: string }> = [];
  const rewritten = code.replace(
    /(\bfrom\s*)(["'])([^"']+)\2/g,
    (_m, prefix: string, quote: string, spec: string) => {
      const { next, checkFileAbs } = resolveSync(spec);
      if (checkFileAbs) {
        pendingFileChecks.push({ spec, targetAbs: checkFileAbs });
      }
      return `${prefix}${quote}${next}${quote}`;
    },
  );

  for (const check of pendingFileChecks) {
    const normalized = path.resolve(check.targetAbs);
    if (!allPlannedDestAbs.has(normalized) && !(await fileExists(normalized))) {
      blocking.push({
        sourceFile: fileEntry.file,
        destRel,
        specifier: check.spec,
        kind: "missing-target-file",
        detail: `Rewrites to ${toPosix(path.relative(REPO_ROOT, normalized))}, which is NOT in this template's source-graph and does NOT exist on disk`,
      });
    }
  }

  const sideEffectRe = /(?:^|[;\n])\s*import\s*(["'])([^"']+)\1/g;
  let sm: RegExpExecArray | null;
  while ((sm = sideEffectRe.exec(code)) !== null) {
    const spec = sm[2];
    if (!KNOWN_EXTERNAL_SPECS.has(spec)) {
      blocking.push({
        sourceFile: fileEntry.file,
        destRel,
        specifier: spec,
        kind: "missed-dynamic-or-side-effect",
        detail: `Side-effect import not matched by port.ts /\\bfrom\\s*/ regex`,
      });
    }
  }

  const dynRe = /\bimport\s*\(\s*(["'])([^"']+)\1\s*\)/g;
  while ((sm = dynRe.exec(code)) !== null) {
    const spec = sm[2];
    if (
      spec.startsWith("#framer/") ||
      spec.startsWith("https://") ||
      spec.startsWith("http://") ||
      spec === "framer-motion"
    ) {
      blocking.push({
        sourceFile: fileEntry.file,
        destRel,
        specifier: spec,
        kind: "missed-dynamic-or-side-effect",
        detail: `Dynamic import() not matched by port.ts /\\bfrom\\s*/ regex`,
      });
    }
  }

  return { code: rewritten, blocking, proseHazards };
}

async function loadManifestForSlug(
  slug: string,
): Promise<{ manifest: AssetManifest; source: "public" | "src" | "research-fallback" }> {
  const pubManifest = path.join(REPO_ROOT, "public", "t", slug, "asset-manifest.json");
  if (await fileExists(pubManifest)) {
    return {
      manifest: JSON.parse(await fs.readFile(pubManifest, "utf8")) as AssetManifest,
      source: "public",
    };
  }
  const srcManifest = path.join(REPO_ROOT, "src", "templates", slug, "asset-manifest.json");
  if (await fileExists(srcManifest)) {
    return {
      manifest: JSON.parse(await fs.readFile(srcManifest, "utf8")) as AssetManifest,
      source: "src",
    };
  }

  const assetMapPath = path.join(TEMPLATES_RESEARCH_ROOT, slug, "rebuild", "asset-map.json");
  const raw = JSON.parse(await fs.readFile(assetMapPath, "utf8")) as {
    assets: Array<{
      url: string;
      local_path: string;
      type: string;
      demo_only_ref_only: boolean;
    }>;
  };
  const assets: Record<string, AssetManifestEntry> = {};
  for (const a of raw.assets) {
    if (a.demo_only_ref_only) continue;
    const base = path.basename(a.local_path);
    const stem = path.basename(base, path.extname(base));
    const ext = path.extname(base).toLowerCase();
    const isRaster = [".png", ".jpg", ".jpeg", ".webp"].includes(ext);
    if (a.type === "images" && isRaster) {
      assets[a.url] = { kind: "image", src: `/t/${slug}/images/${stem}.webp` };
    } else if (a.type === "audio" || a.type === "video") {
      assets[a.url] = { kind: a.type, src: `/t/${slug}/${a.type}/${base}` };
    } else {
      assets[a.url] = {
        kind: ext === ".svg" ? "svg" : "other",
        src: `/t/${slug}/images/${base}`,
      };
    }
  }
  return { manifest: { slug, assets }, source: "research-fallback" };
}

async function getDirStats(
  dir: string,
): Promise<{ exists: boolean; files: number; bytes: number }> {
  if (!(await fileExists(dir))) {
    return { exists: false, files: 0, bytes: 0 };
  }
  let files = 0;
  let bytes = 0;
  async function walk(d: string): Promise<void> {
    const entries = await fs.readdir(d, { withFileTypes: true });
    for (const e of entries) {
      const full = path.join(d, e.name);
      if (e.isDirectory()) {
        await walk(full);
      } else if (e.isFile()) {
        const st = await fs.stat(full);
        files++;
        bytes += st.size;
      }
    }
  }
  await walk(dir);
  return { exists: true, files, bytes };
}

function normalizeForBodyCompare(code: string): string {
  const noHeader = code.replace(/^\/\/ Ported by scripts\/port\.ts from .*\r?\n/, "");
  return noHeader.replace(/\r\n/g, "\n").trimEnd();
}

function findLeftoverDemoMatches(code: string, destRel: string): LeftoverDemoFinding[] {
  // Strip port.ts's own `/* PORT: demo-only ... */` comments before scanning so minified lines still get checked
  const sanitized = code.replace(/\/\* PORT: demo-only[^*]*\*\//g, "");
  const findings: LeftoverDemoFinding[] = [];
  const patterns: Array<{ label: string; re: RegExp }> = [
    { label: "rzp.io", re: /https?:\/\/rzp\.io\/[^\s"'`)]+/g },
    { label: "missingpiece*", re: /https?:\/\/(?:www\.)?missingpiece[^\s"'`)]+/gi },
    {
      label: "ig/missingpieceinvites",
      re: /https?:\/\/(?:www\.)?instagram\.com\/missingpieceinvites[^\s"'`)]*/gi,
    },
    { label: "KHQgVYK_f ref", re: /KHQgVYK_f/g },
    { label: "LpQMHSxlP ref", re: /LpQMHSxlP/g },
  ];
  const seen = new Set<string>();
  for (const p of patterns) {
    let m: RegExpExecArray | null;
    while ((m = p.re.exec(sanitized)) !== null) {
      const key = `${p.label}:${m[0]}`;
      if (!seen.has(key)) {
        seen.add(key);
        findings.push({ destRel, label: p.label, match: m[0] });
      }
    }
  }
  return findings;
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const jsonOutIdx = args.indexOf("--json");
  const jsonOutPath = jsonOutIdx !== -1 ? args[jsonOutIdx + 1] : null;
  const includeCity = args.includes("--include-city");

  const shimExports = await readShimExports();
  const motionReact = (await import("motion/react")) as Record<string, unknown>;
  const motionExportSet = new Set(Object.keys(motionReact));

  const all14Slugs = ["city", ...PREP_SLUGS];
  const templatesUsingDest = new Map<string, Set<string>>();
  const templatesUsingSha = new Map<string, Set<string>>();
  const cityShas = new Set<string>();
  const destToShas = new Map<string, Map<string, string[]>>();
  const shaToDests = new Map<string, Map<string, string[]>>();
  const sgBySlug = new Map<string, SourceGraphDoc>();

  for (const slug of all14Slugs) {
    const sgPath = path.join(TEMPLATES_RESEARCH_ROOT, slug, "rebuild", "source-graph.json");
    const sg = JSON.parse(await fs.readFile(sgPath, "utf8")) as SourceGraphDoc;
    sgBySlug.set(slug, sg);

    for (const f of sg.files) {
      const dest = targetPathForFile(slug, f);
      if (!dest || f.role === "page") continue;
      const destRel = toPosix(path.relative(REPO_ROOT, dest));

      if (slug === "city") {
        cityShas.add(f.sha256);
      }

      let destUsers = templatesUsingDest.get(destRel);
      if (!destUsers) {
        destUsers = new Set();
        templatesUsingDest.set(destRel, destUsers);
      }
      destUsers.add(slug);

      let shaUsers = templatesUsingSha.get(f.sha256);
      if (!shaUsers) {
        shaUsers = new Set();
        templatesUsingSha.set(f.sha256, shaUsers);
      }
      shaUsers.add(slug);

      let shaMap = destToShas.get(destRel);
      if (!shaMap) {
        shaMap = new Map();
        destToShas.set(destRel, shaMap);
      }
      const slugList = shaMap.get(f.sha256) ?? [];
      slugList.push(slug);
      shaMap.set(f.sha256, slugList);

      let destMap = shaToDests.get(f.sha256);
      if (!destMap) {
        destMap = new Map();
        shaToDests.set(f.sha256, destMap);
      }
      const dSlugs = destMap.get(destRel) ?? [];
      dSlugs.push(slug);
      destMap.set(destRel, dSlugs);
    }
  }

  const crossTemplateShaCollisions: Array<{
    destRel: string;
    variants: Array<{ sha256: string; slugs: string[] }>;
  }> = [];
  for (const [destRel, shaMap] of destToShas) {
    if (shaMap.size > 1) {
      crossTemplateShaCollisions.push({
        destRel,
        variants: [...shaMap.entries()].map(([sha256, slugs]) => ({ sha256, slugs })),
      });
    }
  }

  const duplicateByteIdenticalPaths: Array<{
    sha256: string;
    destCount: number;
    dests: Array<{ destRel: string; slugs: string[] }>;
  }> = [];
  for (const [sha256, destMap] of shaToDests) {
    if (destMap.size > 1) {
      duplicateByteIdenticalPaths.push({
        sha256,
        destCount: destMap.size,
        dests: [...destMap.entries()].map(([destRel, slugs]) => ({ destRel, slugs })),
      });
    }
  }

  const sharedModuleRenderedOutputs = new Map<
    string,
    Array<{ slug: string; outputSha: string; bodySha: string; rewrittenAssetUrls: number }>
  >();

  const targetSlugs = includeCity ? all14Slugs : [...PREP_SLUGS];
  const results: TemplateAnalysis[] = [];

  for (const slug of targetSlugs) {
    const sg = sgBySlug.get(slug)!;
    const { manifest, source: manifestSource } = await loadManifestForSlug(slug);
    const pubStats = await getDirStats(path.join(REPO_ROOT, "public", "t", slug));

    const fileTargetBySourcePath = new Map<string, string>();
    const fileByModuleKey = new Map<string, string>();
    const allPlannedDestAbs = new Set<string>();

    for (const f of sg.files) {
      const dest = targetPathForFile(slug, f);
      if (!dest) continue;
      fileTargetBySourcePath.set(f.file, dest);
      allPlannedDestAbs.add(path.resolve(dest));
      if (f.module_id && f.version) {
        fileByModuleKey.set(`${f.module_id}/${f.version}/${f.filename}`, dest);
      }
    }

    let filesToPort = 0;
    let skippedDemoFiles = 0;
    let skippedVendorFiles = 0;
    let alreadyInFramerModules = 0;
    let sharedWithCityBySha = 0;
    let newModulesByPath = 0;
    let newModulesUniqueByPath = 0;
    let newModulesSharedByPath = 0;
    let newModulesBySha = 0;
    let uniqueModulesBySha = 0;
    let rewrittenAssetUrlCount = 0;

    const missingSourceFiles: string[] = [];
    const existingDiffs: ExistingModuleDiff[] = [];
    const newModulePaths: string[] = [];
    const uniqueModulePathsBySha: string[] = [];
    const blockingUnresolvedImports: UnresolvedImportFinding[] = [];
    const shimmedGraphImports: UnresolvedImportFinding[] = [];
    const regexProseHazards: UnresolvedImportFinding[] = [];
    const demoOnlyStrippedByPortTs: string[] = [];
    const leftoverDemoMatches: LeftoverDemoFinding[] = [];
    const unrewrittenAssets: UnrewrittenAssetFinding[] = [];
    const framerApisInPortedFiles = new Set<string>();
    const motionApisInPortedFiles = new Set<string>();

    if (Array.isArray(sg.unresolved_imports)) {
      for (const u of sg.unresolved_imports) {
        const spec = u.specifier ?? "(unknown)";
        if (isShimmedByPortTs(spec)) {
          shimmedGraphImports.push({
            sourceFile: u.from ?? "(unknown)",
            destRel: "(source-graph)",
            specifier: spec,
            kind: "source-graph-shimmed",
            detail: `${u.reason ?? "unresolved in source-graph"} (mapped to local shim by port.ts)`,
          });
        } else {
          blockingUnresolvedImports.push({
            sourceFile: u.from ?? "(unknown)",
            destRel: "(source-graph)",
            specifier: spec,
            kind: "source-graph-unresolved",
            detail: u.reason ?? "Reported in source-graph.json unresolved_imports",
          });
        }
      }
    }

    for (const f of sg.files) {
      if (f.demo_only.is_demo_only_file || DEMO_ONLY_STEMS.has(f.stem)) {
        skippedDemoFiles++;
        continue;
      }
      if (f.role === "vendor") {
        skippedVendorFiles++;
        continue;
      }

      const destAbs = fileTargetBySourcePath.get(f.file);
      if (!destAbs) continue;
      filesToPort++;

      const destRel = toPosix(path.relative(REPO_ROOT, destAbs));
      const srcAbs = path.join(FRAMER_SRC_ROOT, f.file);
      if (!(await fileExists(srcAbs))) {
        missingSourceFiles.push(f.file);
        continue;
      }

      let code = await fs.readFile(srcAbs, "utf8");
      code = code.replace(/\/\/#\s*sourceMappingURL=.*$/gm, "");

      for (const api of extractNamedImports(code, "framer")) {
        framerApisInPortedFiles.add(api);
      }
      for (const api of extractNamedImports(code, "framer-motion")) {
        motionApisInPortedFiles.add(api);
      }

      const isPage = f.role === "page";
      const isSharedModule = !isPage;

      const stripped = stripDemoOnlyCode(code, isPage);
      code = stripped.code;
      demoOnlyStrippedByPortTs.push(...stripped.stripped);

      const importRes = await simulateRewriteImports(
        code,
        f,
        destAbs,
        fileTargetBySourcePath,
        fileByModuleKey,
        allPlannedDestAbs,
      );
      code = importRes.code;
      blockingUnresolvedImports.push(...importRes.blocking);
      regexProseHazards.push(...importRes.proseHazards);

      const assetRes = rewriteAssetUrls(code, manifest, destRel, isSharedModule);
      code = assetRes.code;
      rewrittenAssetUrlCount += assetRes.rewrittenCount;
      unrewrittenAssets.push(...assetRes.unrewritten);

      if (isPage) {
        code = code.replace(
          /data-framer-name":"Trans"/g,
          'data-framer-name":"Trans","aria-hidden":true',
        );
      }

      leftoverDemoMatches.push(...findLeftoverDemoMatches(code, destRel));

      const fullPortedOutput = `// Ported by scripts/port.ts from ${f.file}\n${code}`;

      if (isSharedModule) {
        const list = sharedModuleRenderedOutputs.get(destRel) ?? [];
        list.push({
          slug,
          outputSha: sha256Text(fullPortedOutput),
          bodySha: sha256Text(normalizeForBodyCompare(fullPortedOutput)),
          rewrittenAssetUrls: assetRes.rewrittenCount,
        });
        sharedModuleRenderedOutputs.set(destRel, list);

        if (cityShas.has(f.sha256)) {
          sharedWithCityBySha++;
        } else {
          newModulesBySha++;
          const shaUsers = templatesUsingSha.get(f.sha256);
          if (shaUsers && shaUsers.size === 1) {
            uniqueModulesBySha++;
            uniqueModulePathsBySha.push(destRel);
          }
        }

        const existsOnDisk = await fileExists(destAbs);
        if (existsOnDisk) {
          alreadyInFramerModules++;
          const existingContent = await fs.readFile(destAbs, "utf8");
          const hasPortComment = existingContent.includes("// PORT:");
          const startsWithPortHeader = existingContent.startsWith("// Ported by scripts/port.ts");
          const wouldBePreservedByPortTs = hasPortComment && !startsWithPortHeader;

          const existingBody = normalizeForBodyCompare(existingContent);
          const expectedBody = normalizeForBodyCompare(fullPortedOutput);
          const differsFromResearchBody = existingBody !== expectedBody;
          const differsFromPortOutput =
            existingContent.replace(/\r\n/g, "\n") !== fullPortedOutput.replace(/\r\n/g, "\n");

          if (differsFromResearchBody || differsFromPortOutput || hasPortComment) {
            const diffReason: string[] = [];
            if (hasPortComment) {
              diffReason.push(
                startsWithPortHeader
                  ? "has // PORT: comment AND Ported header (port.ts WILL CLOBBER!)"
                  : "has // PORT: comment without Ported header (preserved)",
              );
            }
            if (differsFromResearchBody) {
              diffReason.push("body differs from transformed research source");
            } else if (differsFromPortOutput) {
              diffReason.push("header path differs (different chunk src/<hash>/... folder)");
            }

            existingDiffs.push({
              destRel,
              sourceFile: f.file,
              sha256: f.sha256,
              hasPortComment,
              startsWithPortHeader,
              wouldBePreservedByPortTs,
              differsFromResearchBody,
              differsFromPortOutput,
              diffReason,
            });
          }
        } else {
          newModulesByPath++;
          newModulePaths.push(destRel);
          const users = templatesUsingDest.get(destRel);
          if (users && users.size === 1) {
            newModulesUniqueByPath++;
          } else {
            newModulesSharedByPath++;
          }
        }
      }
    }

    const framerApisInGraph = [...(sg.framer_apis ?? [])].sort();
    const sortedPortedApis = [...framerApisInPortedFiles].sort();
    const allNeededFramerApis = new Set([...framerApisInGraph, ...sortedPortedApis]);
    const missingShimApis = [...allNeededFramerApis].filter((api) => !shimExports.has(api)).sort();
    const missingMotionExports = [...motionApisInPortedFiles]
      .filter((api) => !motionExportSet.has(api))
      .sort();

    let demoOnlyNodesInGraph = 0;
    if (Array.isArray(sg.demo_only_strip_list)) {
      for (const item of sg.demo_only_strip_list) {
        demoOnlyNodesInGraph += item.demo_only_nodes?.length ?? 0;
      }
    }

    results.push({
      slug,
      totalGraphFiles: sg.files.length,
      filesToPort,
      skippedDemoFiles,
      skippedVendorFiles,
      missingSourceFiles,
      alreadyInFramerModules,
      sharedWithCityBySha,
      existingDiffs,
      newModulesByPath,
      newModulesUniqueByPath,
      newModulesSharedByPath,
      newModulesBySha,
      uniqueModulesBySha,
      newModulePaths: newModulePaths.sort(),
      uniqueModulePathsBySha: uniqueModulePathsBySha.sort(),
      framerApisInGraph,
      framerApisInPortedFiles: sortedPortedApis,
      missingShimApis,
      missingMotionExports,
      blockingUnresolvedImports,
      shimmedGraphImports,
      regexProseHazards,
      demoOnlyNodesInGraph,
      demoOnlyStrippedByPortTs,
      leftoverDemoMatches,
      rewrittenAssetUrlCount,
      unrewrittenAssets,
      manifestSource,
      assetStats: {
        publicExists: pubStats.exists,
        publicFiles: pubStats.files,
        publicBytes: pubStats.bytes,
        manifestAssetCount: Object.keys(manifest.assets).length,
        unoptimizedRasterInManifest: Object.values(manifest.assets).filter((a) => {
          if (a.kind !== "other") return false;
          const ext = path.extname(a.src).toLowerCase();
          return ext === ".png" || ext === ".jpg" || ext === ".jpeg" || ext === ".webp";
        }).length,
      },
    });
  }

  const sharedModuleBodyDivergences: Array<{
    destRel: string;
    uniqueBodies: number;
    uniqueOutputs: number;
    templates: Array<{ slug: string; rewrittenAssetUrls: number }>;
  }> = [];
  for (const [destRel, entries] of sharedModuleRenderedOutputs) {
    if (entries.length <= 1) continue;
    const uniqueBodies = new Set(entries.map((e) => e.bodySha)).size;
    const uniqueOutputs = new Set(entries.map((e) => e.outputSha)).size;
    if (uniqueBodies > 1) {
      sharedModuleBodyDivergences.push({
        destRel,
        uniqueBodies,
        uniqueOutputs,
        templates: entries.map((e) => ({
          slug: e.slug,
          rewrittenAssetUrls: e.rewrittenAssetUrls,
        })),
      });
    }
  }

  const missingApiCounts = new Map<string, string[]>();
  const allApiCounts = new Map<string, string[]>();
  for (const r of results) {
    const used = new Set([...r.framerApisInGraph, ...r.framerApisInPortedFiles]);
    for (const api of used) {
      const list = allApiCounts.get(api) ?? [];
      list.push(r.slug);
      allApiCounts.set(api, list);
    }
    for (const api of r.missingShimApis) {
      const list = missingApiCounts.get(api) ?? [];
      list.push(r.slug);
      missingApiCounts.set(api, list);
    }
  }
  const rankedFramerApisUsed = [...allApiCounts.entries()]
    .map(([api, slugs]) => ({
      api,
      count: slugs.length,
      exportedInShim: shimExports.has(api),
      slugs,
    }))
    .sort((a, b) => b.count - a.count || a.api.localeCompare(b.api));
  const rankedMissingShimApis = [...missingApiCounts.entries()]
    .map(([api, slugs]) => ({ api, count: slugs.length, slugs }))
    .sort((a, b) => b.count - a.count || a.api.localeCompare(b.api));

  const report = {
    generatedAt: new Date().toISOString(),
    shimExportCount: shimExports.size,
    shimExports: [...shimExports].sort(),
    rankedFramerApisUsed,
    rankedMissingShimApis,
    crossTemplateShaCollisions,
    duplicateByteIdenticalPathCount: duplicateByteIdenticalPaths.length,
    duplicateByteIdenticalPaths,
    sharedModuleBodyDivergences,
    templates: results,
  };

  if (jsonOutPath) {
    await fs.mkdir(path.dirname(jsonOutPath), { recursive: true });
    await fs.writeFile(jsonOutPath, JSON.stringify(report, null, 2) + "\n", "utf8");
    console.log(`Wrote JSON report to ${jsonOutPath}`);
  }

  console.log(`\n=== Framer Shim Exports (${shimExports.size}) ===`);
  console.log([...shimExports].sort().join(", "));

  console.log(`\n=== Missing Shim APIs Across ${results.length} Templates ===`);
  if (rankedMissingShimApis.length === 0) {
    console.log(
      "None! All template-imported `framer` APIs are already exported by src/framer-shim/index.ts.",
    );
  } else {
    for (const m of rankedMissingShimApis) {
      console.log(`  - ${m.api}: ${m.count} template(s) [${m.slugs.join(", ")}]`);
    }
  }

  console.log(`\n=== Per-Template Summary ===`);
  for (const r of results) {
    const bodyDiffs = r.existingDiffs.filter((d) => d.differsFromResearchBody).length;
    console.log(
      `${r.slug.padEnd(18)} | port=${String(r.filesToPort).padStart(2)} | cityDisk=${String(r.alreadyInFramerModules).padStart(2)} (bodyDiff=${bodyDiffs}) | newPath=${String(r.newModulesByPath).padStart(2)} | uniqSha=${String(r.uniqueModulesBySha).padStart(2)} | blockUnres=${r.blockingUnresolvedImports.length} | shimUnres=${r.shimmedGraphImports.length} | proseHaz=${r.regexProseHazards.length} | missShim=${r.missingShimApis.length} | demo=${r.demoOnlyNodesInGraph}/strip=${r.demoOnlyStrippedByPortTs.length}/leftover=${r.leftoverDemoMatches.length} | unrewrWoff=${r.unrewrittenAssets.length} | unoptRaster=${r.assetStats.unoptimizedRasterInManifest}`,
    );
  }

  console.log(
    `\n=== Byte-Identical Modules Duplicated Across Multiple Paths by port.ts: ${duplicateByteIdenticalPaths.length} ===`,
  );
  console.log(
    `=== Shared Modules Whose Rewritten Body Diverges Across Templates: ${sharedModuleBodyDivergences.length} ===`,
  );
  for (const d of sharedModuleBodyDivergences) {
    console.log(
      `  - ${d.destRel} (${d.uniqueBodies} bodies across ${d.templates.length} templates)`,
    );
  }
}

if (import.meta.main) {
  await main();
}
