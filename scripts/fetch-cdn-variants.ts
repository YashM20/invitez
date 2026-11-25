/**
 * Fetch the Framer CDN's own encoded bytes for every raster image variant a browser can
 * request (extraction step; output is research data, like assets/).
 *
 * For each raster image in research/.../templates/<slug>/rebuild/asset-map.json this fetches
 * the full-size URL and every srcset variant URL twice:
 *   - Accept "image/avif,image/webp,*\/*"  (what Chromium sends)  -> usually image/avif
 *   - Accept "image/webp,*\/*"              (the <img> WebP fallback) -> usually image/webp
 * The CDN content-negotiates /images/ URLs; /assets/ URLs come back as the original file.
 *
 * Output: research/.../templates/<slug>/assets-cdn/<name>.<ext> plus cdn-manifest.json
 * (url, accept, status, content type, bytes, sha256, file). Resumable: a record whose file
 * still exists with the recorded sha256 is skipped unless --force.
 *
 * Usage: bun run scripts/fetch-cdn-variants.ts <slug...> | --all [--force] [--concurrency N]
 */
import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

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

// Generic desktop Chrome UA; no project or personal details.
const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

export const ACCEPTS = {
  avif: "image/avif,image/webp,*/*",
  webp: "image/webp,*/*",
} as const;
export type AcceptKey = keyof typeof ACCEPTS;

const EXT_BY_TYPE: Record<string, string> = {
  "image/avif": "avif",
  "image/webp": "webp",
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/gif": "gif",
};

interface SrcsetVariant {
  descriptor: string;
  width_px: number;
  scale_down_to: number | null;
  url: string;
}

interface AssetMapEntry {
  url: string;
  local_path: string;
  type: string;
  local_dimensions: { width: number; height: number } | null;
  source_declared_dimensions: { width: number; height: number } | null;
  demo_only_ref_only: boolean;
  srcset_variants: SrcsetVariant[];
}

/** One fetchable image file: the full-size image (`name` = stem) or a `<stem>-<w>w` variant. */
export interface CdnTarget {
  assetUrl: string;
  name: string;
  url: string;
  width: number | null;
  scaleDownTo: number | null;
}

export interface CdnRecord {
  name: string;
  url: string;
  accept: AcceptKey;
  status: number;
  contentType: string | null;
  bytes: number;
  sha256: string | null;
  file: string | null;
  error?: string;
  fetchedAt: string;
}

export interface CdnManifest {
  slug: string;
  userAgent: string;
  accepts: typeof ACCEPTS;
  records: CdnRecord[];
}

export function isRasterPath(p: string): boolean {
  return /\.(png|jpe?g|webp)$/i.test(p);
}

/**
 * The exact URLs a browser can request for an asset: the full-size URL (the srcset entry
 * without scale-down-to, or the src the page renders: base URL plus ?width&height when
 * declared) and every unique-width srcset variant.
 */
export function targetsForEntry(entry: AssetMapEntry): CdnTarget[] {
  const stem = path.basename(entry.local_path, path.extname(entry.local_path));
  const fullVariant = entry.srcset_variants.find((v) => v.scale_down_to === null);
  const dims = entry.source_declared_dimensions;
  const fullUrl =
    fullVariant?.url ??
    (dims && entry.url.includes("/images/")
      ? `${entry.url}?width=${dims.width}&height=${dims.height}`
      : entry.url);
  const targets: CdnTarget[] = [
    { assetUrl: entry.url, name: stem, url: fullUrl, width: null, scaleDownTo: null },
  ];
  const seen = new Set<number>();
  for (const v of entry.srcset_variants) {
    if (!v.width_px || v.scale_down_to === null || seen.has(v.width_px)) continue;
    seen.add(v.width_px);
    targets.push({
      assetUrl: entry.url,
      name: `${stem}-${v.width_px}w`,
      url: v.url,
      width: v.width_px,
      scaleDownTo: v.scale_down_to,
    });
  }
  return targets;
}

export async function loadImageTargets(slug: string): Promise<CdnTarget[]> {
  const mapPath = path.join(RESEARCH_TEMPLATES, slug, "rebuild", "asset-map.json");
  const doc = JSON.parse(await fs.readFile(mapPath, "utf8")) as { assets: AssetMapEntry[] };
  return doc.assets
    .filter(
      (a) =>
        !a.demo_only_ref_only &&
        (a.type === "images" || a.type === "image") &&
        isRasterPath(a.local_path),
    )
    .flatMap(targetsForEntry);
}

export function cdnDir(slug: string): string {
  return path.join(RESEARCH_TEMPLATES, slug, "assets-cdn");
}

export async function readCdnManifest(slug: string): Promise<CdnManifest | null> {
  try {
    return JSON.parse(
      await fs.readFile(path.join(cdnDir(slug), "cdn-manifest.json"), "utf8"),
    ) as CdnManifest;
  } catch {
    return null;
  }
}

function sha256(buf: Uint8Array): string {
  return createHash("sha256").update(buf).digest("hex");
}

async function fileSha(p: string): Promise<string | null> {
  try {
    return sha256(new Uint8Array(await fs.readFile(p)));
  } catch {
    return null;
  }
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function fetchWithRetry(
  url: string,
  accept: string,
  tries = 5,
): Promise<{ status: number; type: string | null; body: Uint8Array | null; error?: string }> {
  let lastErr = "";
  for (let attempt = 0; attempt < tries; attempt++) {
    if (attempt > 0) await sleep(1000 * 2 ** (attempt - 1));
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": USER_AGENT, Accept: accept },
        redirect: "follow",
      });
      if (res.status === 429 || res.status >= 500) {
        lastErr = `HTTP ${res.status}`;
        continue;
      }
      const type = (res.headers.get("content-type") ?? "").split(";")[0].trim() || null;
      if (!res.ok) return { status: res.status, type, body: null, error: `HTTP ${res.status}` };
      return { status: res.status, type, body: new Uint8Array(await res.arrayBuffer()) };
    } catch (e) {
      lastErr = String(e);
    }
  }
  return { status: 0, type: null, body: null, error: lastErr || "failed" };
}

async function fetchSlug(slug: string, force: boolean, concurrency: number): Promise<void> {
  const dir = cdnDir(slug);
  await fs.mkdir(dir, { recursive: true });
  const prev = force ? null : await readCdnManifest(slug);
  const prevByKey = new Map((prev?.records ?? []).map((r) => [`${r.url}\n${r.accept}`, r]));

  const targets = await loadImageTargets(slug);
  const jobs = targets.flatMap((t) =>
    (Object.keys(ACCEPTS) as AcceptKey[]).map((accept) => ({ t, accept })),
  );
  const records: CdnRecord[] = [];
  let fetched = 0;
  let reused = 0;
  let failed = 0;
  let next = 0;

  const worker = async () => {
    while (next < jobs.length) {
      const { t, accept } = jobs[next++];
      const old = prevByKey.get(`${t.url}\n${accept}`);
      if (old && old.file && old.sha256) {
        const sha = await fileSha(path.join(dir, old.file));
        if (sha === old.sha256) {
          records.push(old);
          reused++;
          continue;
        }
      }
      const res = await fetchWithRetry(t.url, ACCEPTS[accept]);
      const rec: CdnRecord = {
        name: t.name,
        url: t.url,
        accept,
        status: res.status,
        contentType: res.type,
        bytes: res.body?.byteLength ?? 0,
        sha256: res.body ? sha256(res.body) : null,
        file: null,
        fetchedAt: new Date().toISOString(),
      };
      if (res.body && res.type && EXT_BY_TYPE[res.type]) {
        // Same type from both Accepts (e.g. /assets/ PNGs) lands in the same file name;
        // name by Accept only if the bytes differ.
        let file = `${t.name}.${EXT_BY_TYPE[res.type]}`;
        const existing = await fileSha(path.join(dir, file));
        const sibling = records.find((r) => r.file === file && r.url === t.url);
        if (sibling && sibling.sha256 !== rec.sha256)
          file = `${t.name}.${accept}.${EXT_BY_TYPE[res.type]}`;
        if (existing !== rec.sha256) await fs.writeFile(path.join(dir, file), res.body);
        rec.file = file;
        fetched++;
      } else {
        rec.error = res.error ?? `unexpected content-type ${res.type}`;
        failed++;
      }
      records.push(rec);
    }
  };
  await Promise.all(Array.from({ length: concurrency }, worker));

  records.sort((a, b) => a.name.localeCompare(b.name) || a.accept.localeCompare(b.accept));
  const manifest: CdnManifest = { slug, userAgent: USER_AGENT, accepts: ACCEPTS, records };
  await fs.writeFile(
    path.join(dir, "cdn-manifest.json"),
    JSON.stringify(manifest, null, 2) + "\n",
    "utf8",
  );
  const types = new Map<string, number>();
  for (const r of records) {
    const k = `${r.accept}->${r.contentType ?? "ERR"}`;
    types.set(k, (types.get(k) ?? 0) + 1);
  }
  console.log(
    `[cdn:${slug}] ${targets.length} targets, ${jobs.length} requests: ${fetched} fetched, ` +
      `${reused} reused, ${failed} failed | ${[...types].map(([k, n]) => `${k}:${n}`).join(" ")}`,
  );
  for (const r of records.filter((r) => r.error)) {
    console.log(`  FAIL ${r.accept} ${r.url} (${r.error})`);
  }
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const force = args.includes("--force");
  const ci = args.indexOf("--concurrency");
  const concurrency = Math.min(4, Math.max(1, ci >= 0 ? Number(args[ci + 1]) || 3 : 3));
  const slugs = args.includes("--all")
    ? [...ALL_SLUGS]
    : args.filter((a, i) => !a.startsWith("--") && args[i - 1] !== "--concurrency");
  if (slugs.length === 0) {
    console.error(
      "Usage: bun run scripts/fetch-cdn-variants.ts <slug...> | --all [--force] [--concurrency N]",
    );
    process.exit(1);
  }
  for (const slug of slugs) {
    await fetchSlug(slug, force, concurrency);
  }
}

if (import.meta.main) {
  await main();
}
