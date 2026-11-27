/**
 * Tana Bana asset manifest. Every photo and woven texture comes through here; swapping
 * placeholders for couple photos means updating files/sources.json, never component code.
 */
import type { CSSProperties } from "react";
import manifest from "./assets.manifest.json";

export interface PhotoAsset {
  base: string;
  width: number;
  height: number;
  widths: number[];
  alt: string;
  focus: [number, number];
}

const photos = manifest.photos as unknown as Record<string, PhotoAsset>;

export type PhotoKey = keyof typeof manifest.photos;

export const SILK_WEAVE_URL = manifest.textures.silk;
export const TUSSAR_WEAVE_URL = manifest.textures.tussar;
export const SCORE_URL = "/o/tana-bana/audio/weave-theme.m4a";

export function photo(key: string): PhotoAsset {
  const asset = photos[key];
  if (!asset) throw new Error(`[tana-bana] no photo "${key}" in assets.manifest.json`);
  return asset;
}

function srcSet(a: PhotoAsset, ext: "avif" | "webp") {
  return a.widths.map((w) => `${a.base}-${w}.${ext} ${w}w`).join(", ");
}

export interface PhotoProps {
  name: string;
  sizes?: string;
  className?: string;
  style?: CSSProperties;
  priority?: boolean;
  decorative?: boolean;
  alt?: string;
}

export function Photo({
  name,
  sizes = "100vw",
  className,
  style,
  priority,
  decorative,
  alt,
}: PhotoProps) {
  const a = photo(name);
  const largest = a.widths[a.widths.length - 1];
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet(a, "avif")} sizes={sizes} />
      <img
        src={`${a.base}-${largest}.webp`}
        srcSet={srcSet(a, "webp")}
        sizes={sizes}
        width={a.width}
        height={a.height}
        alt={decorative ? "" : (alt ?? a.alt)}
        aria-hidden={decorative || undefined}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : undefined}
        draggable={false}
        className={className}
        style={{ objectPosition: `${a.focus[0] * 100}% ${a.focus[1] * 100}%`, ...style }}
      />
    </picture>
  );
}
