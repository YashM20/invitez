/**
 * Rann asset manifest accessor. All art comes from ./assets.json (written by tools/encode.ts), so
 * swapping the placeholders for the real art changes files, never code. See ./README.md.
 */
import type { ImgHTMLAttributes } from "react";
import manifest from "./assets.json";

export interface Mirror {
  /** Centre and radius as fractions of the image width (x, r) and height (y). */
  x: number;
  y: number;
  r: number;
}

export interface AssetEntry {
  w: number;
  h: number;
  avif: string;
  webp: string;
  src: string;
  alt: string;
  mirrors?: Mirror[];
}

const ASSETS: Record<string, AssetEntry> = manifest;

export type AssetKey = keyof typeof manifest;

export function asset(key: AssetKey | string): AssetEntry {
  const entry = ASSETS[key];
  if (!entry) throw new Error(`[rann] missing asset "${key}" in assets.json`);
  return entry;
}

type ImgProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet"> & {
  name: AssetKey | string;
  /** Hero art loads eagerly with high priority; everything else is lazy. */
  priority?: boolean;
};

/** `<picture>` with AVIF + WebP sources, intrinsic size (no CLS) and lazy loading by default. */
export function Art({ name, priority, alt, sizes = "100vw", ...rest }: ImgProps) {
  const a = asset(name);
  return (
    <picture>
      <source type="image/avif" srcSet={a.avif} sizes={sizes} />
      <source type="image/webp" srcSet={a.webp} sizes={sizes} />
      <img
        src={a.src}
        width={a.w}
        height={a.h}
        alt={alt ?? a.alt}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : undefined}
        draggable={false}
        {...rest}
      />
    </picture>
  );
}
