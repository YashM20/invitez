import { MotionConfig } from "motion/react";
import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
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
  byOriginalUrl: Record<string, AssetManifestEntry>;
  byLocalSrc: Record<string, AssetManifestEntry>;
}

const AnchorElementsContext = createContext<Record<string, string>>({});
const AssetManifestContext = createContext<IndexedAssetManifest | null>(null);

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

export function FramerTemplateRoot({ anchors, assetManifest, children }: FramerTemplateRootProps) {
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
    return { byOriginalUrl: assetManifest.assets, byLocalSrc };
  }, [assetManifest]);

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
            {children}
          </div>
        </MotionConfig>
      </AssetManifestContext.Provider>
    </AnchorElementsContext.Provider>
  );
}
