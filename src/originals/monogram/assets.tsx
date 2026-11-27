/**
 * Monogram asset manifest accessor.
 * Every photo renders as `<picture>` (AVIF + WebP srcset) with focal-point cropping.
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

export function photo(key: string): PhotoAsset {
  const asset = photos[key];
  if (!asset) throw new Error(`[monogram] missing photo "${key}" in assets.manifest.json`);
  return asset;
}

function srcSet(a: PhotoAsset, ext: "avif" | "webp"): string {
  return a.widths.map((w) => `${a.base}-${w}.${ext} ${w}w`).join(", ");
}

export interface PhotoProps {
  name: PhotoKey;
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
