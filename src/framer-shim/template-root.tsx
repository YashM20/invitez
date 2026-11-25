import { MotionConfig } from "motion/react";
import {
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  useEffect,
  useMemo,
  type CSSProperties,
  type ReactNode,
} from "react";
import { useShellStore } from "../shell/store";

export interface AssetManifestVariant {
  width: number;
  scaleDownTo: number | null;
  webp: string;
  avif: string;
}

export interface AssetManifestEntry {
  kind: string;
  src: string;
  avif?: string;
  width?: number;
  height?: number;
  variants?: AssetManifestVariant[];
}

export interface TemplateAssetManifest {
  slug: string;
  assets: Record<string, AssetManifestEntry>;
}

export interface IndexedAssetManifest {
  slug: string;
  byOriginalUrl: Record<string, AssetManifestEntry>;
  byLocalSrc: Record<string, AssetManifestEntry>;
}

const AnchorElementsContext = createContext<Record<string, string>>({});
const AssetManifestContext = createContext<IndexedAssetManifest | null>(null);

// Module-level active manifest updated synchronously during render so shared
// non-hook code (e.g. SlideShow default arrows, ParticlesBackground canvas img,
// siteMetadata) resolves framerusercontent.com URLs to the active template's
// local /t/<slug>/... path without baking slugs into src/framer-modules/.
let activeIndexedManifest: IndexedAssetManifest | null = null;

export function resolveTemplateAssetUrl(url: string | undefined | null): string {
  if (!url) return "";
  if (!url.startsWith("https://framerusercontent.com/")) return url;
  const manifest = activeIndexedManifest;
  if (!manifest) return url;
  const [baseUrl, query] = url.split("?");
  const entry = manifest.byOriginalUrl[baseUrl];
  if (!entry) return url;
  if (entry.kind === "image" && entry.variants && query) {
    const scaleDownTo = new URLSearchParams(query).get("scale-down-to");
    if (scaleDownTo) {
      const num = Number(scaleDownTo);
      const match = entry.variants.find((v) => v.scaleDownTo === num);
      if (match) return match.webp;
    }
  }
  return entry.src;
}

export function useRouteElementId(elementId: string, _routeId?: string): string {
  const anchors = useContext(AnchorElementsContext);
  return anchors[elementId] ?? elementId;
}

export function useAssetManifest(): IndexedAssetManifest | null {
  return useContext(AssetManifestContext);
}

export interface FramerTemplateRootProps {
  slug: string;
  anchors: Record<string, string>;
  assetManifest: TemplateAssetManifest;
  children: ReactNode;
}

export function FramerTemplateRoot({
  slug,
  anchors,
  assetManifest,
  children,
}: FramerTemplateRootProps) {
  const reducedMotionOverride = useShellStore((s) => s.reducedMotionOverride);
  const muted = useShellStore((s) => s.muted);

  const indexed = useMemo<IndexedAssetManifest>(() => {
    const byLocalSrc: Record<string, AssetManifestEntry> = {};
    for (const entry of Object.values(assetManifest.assets)) {
      byLocalSrc[entry.src] = entry;
      if (entry.avif) byLocalSrc[entry.avif] = entry;
      if (entry.variants) {
        for (const v of entry.variants) {
          byLocalSrc[v.webp] = entry;
          byLocalSrc[v.avif] = entry;
        }
      }
    }
    // PORT: port.ts baked `<stem>[-<w>w].webp` local paths into Page.js. When the CDN serves
    // the WebP-slot bytes as JPEG/PNG (assets.ts keeps the real extension), also index each
    // path under that legacy .webp name so the lookup still finds the entry. Never overrides.
    for (const [key, entry] of Object.entries(byLocalSrc)) {
      const legacy = key.replace(/\.(jpe?g|png|gif)$/i, ".webp");
      if (legacy !== key && !(legacy in byLocalSrc)) byLocalSrc[legacy] = entry;
    }
    return { slug, byOriginalUrl: assetManifest.assets, byLocalSrc };
  }, [slug, assetManifest]);

  activeIndexedManifest = indexed;

  // Sync global shell mute state to any template <audio> elements
  useEffect(() => {
    const audios = document.querySelectorAll<HTMLAudioElement>("audio.framer-audio");
    audios.forEach((a) => {
      a.muted = muted;
    });
  }, [muted]);

  const reducedMotionProp =
    reducedMotionOverride === "reduce"
      ? "always"
      : reducedMotionOverride === "no-preference"
        ? "never"
        : "user";

  return (
    <AnchorElementsContext.Provider value={anchors}>
      <AssetManifestContext.Provider value={indexed}>
        <MotionConfig reducedMotion={reducedMotionProp}>
          <div id="main" style={{ width: "100%", minHeight: "100vh" }}>
            {isValidElement<{ style?: CSSProperties }>(children)
              ? // PORT: Framer's router mounts the page root with data-framer-root and an inline
                // `min-height:100vh;width:auto` (see raw/demo.html). It overrides the fixed
                // design-canvas widths (390/810/1200px) in the breakpoint CSS, so the page fills
                // the viewport at 1024 and 1440 instead of leaving a right-hand gutter.
                cloneElement(children, {
                  "data-framer-root": "",
                  style: { minHeight: "100vh", width: "auto", ...children.props.style },
                } as { style: CSSProperties })
              : children}
          </div>
        </MotionConfig>
      </AssetManifestContext.Provider>
    </AnchorElementsContext.Provider>
  );
}
