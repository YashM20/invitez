/**
 * Vite plugin for the original templates' first paint. It injects two inline scripts into
 * index.html; both do nothing unless the URL is `/o/<slug>` with an entry in first-paint.json.
 *
 * - head: pins the page background (no white flash) and, in builds, starts fetching the route's
 *   JS (`modulepreload`) and CSS plus the hero assets in parallel with the app entry, instead of the
 *   entry → React → core route → template waterfall.
 * - body (before #root): draws the background and the couple's names, so the first paint needs
 *   no JS chunk at all. The core route fades it out once the template has committed.
 *
 * Recreations (`/t/…`) and the gallery are untouched: the scripts return at once on other paths.
 */
import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { FIRST_PAINT_ID, validateFirstPaints, type FirstPaint } from "../first-paint";

export interface RouteAssets {
  js: string[];
  css: string[];
}

/** The parts of a Rollup output chunk this plugin reads (kept small for tests). */
export interface ChunkLike {
  type: "chunk" | "asset";
  fileName: string;
  isEntry?: boolean;
  facadeModuleId?: string | null;
  /** Every module in the chunk (a dynamic-import target can be merged into a shared chunk). */
  moduleIds?: string[];
  imports?: string[];
  viteMetadata?: { importedCss: Set<string> };
}

/**
 * JS and CSS each `/o/<slug>` needs before it can render: the core route chunk, the template's
 * `index.tsx` chunk and their static imports, minus what the app entry already loads.
 */
export function collectRouteAssets(
  bundle: Record<string, ChunkLike>,
  slugs: string[],
  base = "/",
): Record<string, RouteAssets> {
  const chunks = Object.values(bundle).filter((c) => c.type === "chunk");
  const byFile = new Map(chunks.map((c) => [c.fileName, c]));
  const closure = (start: ChunkLike, into: Set<string>) => {
    if (into.has(start.fileName)) return;
    into.add(start.fileName);
    for (const dep of start.imports ?? []) {
      const next = byFile.get(dep);
      if (next) closure(next, into);
    }
  };
  const entryFiles = new Set<string>();
  for (const c of chunks) if (c.isEntry) closure(c, entryFiles);

  const norm = (id: string) => id.replace(/\\/g, "/");
  const containing = (re: RegExp) =>
    chunks.find(
      (c) =>
        (c.facadeModuleId && re.test(norm(c.facadeModuleId))) ||
        (c.moduleIds ?? []).some((id) => re.test(norm(id))),
    );
  const route = containing(/\/src\/originals\/core\/route\.tsx$/);
  if (!route) throw new Error("[first-paint] no chunk contains src/originals/core/route.tsx");

  const out: Record<string, RouteAssets> = {};
  for (const slug of slugs) {
    const template = containing(new RegExp(`/src/originals/${slug}/index\\.tsx$`));
    if (!template) {
      throw new Error(`[first-paint] no chunk contains src/originals/${slug}/index.tsx`);
    }
    const files = new Set<string>();
    closure(route, files);
    closure(template, files);
    const js = [...files].filter((f) => !entryFiles.has(f));
    const css = new Set<string>();
    for (const f of js) byFile.get(f)?.viteMetadata?.importedCss.forEach((c) => css.add(c));
    out[slug] = { js: js.map((f) => base + f), css: [...css].map((f) => base + f) };
  }
  return out;
}

interface ClientEntry extends FirstPaint, RouteAssets {}

/** Head script: background, preloads. `map` is inlined as JSON. */
export function headScript(map: Record<string, ClientEntry>): string {
  return `(function(){var m=/^\\/o\\/([a-z0-9-]+)\\/?$/i.exec(location.pathname);if(!m)return;var p=(${JSON.stringify(
    map,
  )})[m[1].toLowerCase()];if(!p)return;window.__ocFirstPaint=p;var d=document,h=d.documentElement,hd=d.head;h.style.background=p.background;h.style.colorScheme=p.colorScheme;function l(a){var e=d.createElement("link");for(var k in a)e.setAttribute(k,a[k]);hd.appendChild(e)}p.js.forEach(function(f){l({rel:"modulepreload",crossorigin:"",href:f})});p.css.forEach(function(f){l({rel:"preload",as:"style",crossorigin:"",href:f})});p.preload.forEach(function(a){var o={rel:"preload"};for(var k in a)o[k]=a[k];if(a.as==="image")o.fetchpriority="high";if(a.as==="font")o.crossorigin="";l(o)})})();`;
}

/** Body script: the static first paint (background + names). */
export function bodyScript(): string {
  return `(function(){var p=window.__ocFirstPaint;if(!p)return;var d=document,b=d.body;b.style.background=p.background;var e=d.createElement("div");e.id=${JSON.stringify(
    FIRST_PAINT_ID,
  )};e.setAttribute("aria-hidden","true");e.style.cssText="position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:24px;text-align:center;transition:opacity .45s ease;background:"+p.background+";color:"+p.color+";font:"+p.font;var t=d.createElement("p");t.style.margin="0";t.textContent=p.title;e.appendChild(t);b.appendChild(e)})();`;
}

export function originalsFirstPaint(): Plugin {
  let root = process.cwd();
  let base = "/";
  return {
    name: "invitez:originals-first-paint",
    configResolved(config) {
      root = config.root;
      base = config.base;
    },
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        const file = path.join(root, "src/originals/core/first-paint.json");
        const paints = validateFirstPaints(JSON.parse(fs.readFileSync(file, "utf8")));
        const slugs = Object.keys(paints);
        const assets = ctx.bundle
          ? collectRouteAssets(ctx.bundle as unknown as Record<string, ChunkLike>, slugs, base)
          : {};
        const map: Record<string, ClientEntry> = {};
        for (const slug of slugs)
          map[slug] = { ...paints[slug], ...(assets[slug] ?? { js: [], css: [] }) };
        // Right after <meta charset> (which must stay in the first 1024 bytes) and before the
        // entry's stylesheet, which would otherwise hold an inline script until it loads.
        const charset = /<meta charset="UTF-8"\s*\/?>/i;
        if (!charset.test(html))
          throw new Error('[first-paint] index.html lost <meta charset="UTF-8">');
        return {
          html: html.replace(
            charset,
            (m) => `${m}
    <script>${headScript(map)}</script>`,
          ),
          tags: [{ tag: "script", children: bodyScript(), injectTo: "body-prepend" }],
        };
      },
    },
  };
}
