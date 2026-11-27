/**
 * Vachan asset & audio manifest loader.
 * Every photo and audio clip comes through here so swapping placeholders for final couple photos
 * or couple-recorded voices changes files, never component code.
 */
import type { CSSProperties } from "react";
import photoManifest from "./assets.manifest.json";
import audioManifest from "./audio.manifest.json";

export interface PhotoAsset {
  base: string;
  width: number;
  height: number;
  widths: number[];
  alt: string;
  focus: [number, number];
}

export interface CaptionCue {
  speaker: string;
  text: string;
  start: number;
  end: number;
}

export interface VoiceClip {
  src: string;
  lang: "en" | "hi";
  kind: "vow" | "elder";
  label: string;
  duration: number;
  cues: CaptionCue[];
  peaks: number[];
}

export type VoiceClipId = "vow-en" | "vow-hi" | "elder-en" | "elder-hi";

const photos = photoManifest.photos as unknown as Record<string, PhotoAsset>;
const clips = audioManifest as unknown as Record<VoiceClipId, VoiceClip>;

export type PhotoKey = keyof typeof photoManifest.photos;
export const SILK_TEXTURE_URL = photoManifest.silkTexture;

export const AMBIENT_BED = audioManifest.ambient as {
  src: string;
  title: string;
  artist: string;
  licence: string;
  duration: number;
};

export function photo(key: string): PhotoAsset {
  const asset = photos[key];
  if (!asset) throw new Error(`[vachan] missing photo "${key}" in assets.manifest.json`);
  return asset;
}

export function getVoiceClip(id: VoiceClipId): VoiceClip {
  const clip = clips[id];
  if (!clip) throw new Error(`[vachan] missing voice clip "${id}" in audio.manifest.json`);
  return clip;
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

/** Graded Banarasi-candlelit `<picture>` (AVIF + WebP fallback) cropped to its focal point. */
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
