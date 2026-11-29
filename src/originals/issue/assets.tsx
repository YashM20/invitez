/**
 * Issue asset manifest helpers. Every photograph resolves through `assets.manifest.json`,
 * produced by `pipeline/photos.ts`. Missing keys fail loudly in dev and prod.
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

export const SCORE_URL = "/o/issue/audio/score.m4a";

export function photoAsset(key: string): PhotoAsset {
  const asset = photos[key];
  if (!asset) throw new Error(`[issue] missing photo "${key}" in assets.manifest.json`);
  return asset;
}

function srcSet(a: PhotoAsset, ext: "avif" | "webp"): string {
  return a.widths.map((w) => `${a.base}-${w}.${ext} ${w}w`).join(", ");
}

export function fallbackPhotoUrl(key: string, preferWidth?: number): string {
  const a = photoAsset(key);
  const w =
    preferWidth && a.widths.includes(preferWidth) ? preferWidth : a.widths[a.widths.length - 1];
  return `${a.base}-${w}.webp`;
}

export interface IssuePhotoProps {
  name: string;
  sizes?: string;
  className?: string;
  pictureClassName?: string;
  style?: CSSProperties;
  priority?: boolean;
  decorative?: boolean;
  alt?: string;
}

/** Graded responsive `<picture>` (AVIF + WebP) anchored to its curated focal point. */
export function IssuePhoto({
  name,
  sizes = "(min-width: 1024px) 52vw, 100vw",
  className,
  pictureClassName,
  style,
  priority,
  decorative,
  alt,
}: IssuePhotoProps) {
  const a = photoAsset(name);
  const fallbackW = a.widths[a.widths.length - 1];
  return (
    <picture className={pictureClassName ? `is-picture ${pictureClassName}` : "is-picture"}>
      <source type="image/avif" srcSet={srcSet(a, "avif")} sizes={sizes} />
      <img
        src={`${a.base}-${fallbackW}.webp`}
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
        style={{
          objectPosition: `${(a.focus[0] * 100).toFixed(1)}% ${(a.focus[1] * 100).toFixed(1)}%`,
          ...style,
        }}
      />
    </picture>
  );
}
