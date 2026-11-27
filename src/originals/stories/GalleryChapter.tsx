/**
 * Chapter 11 · Gallery.
 * Full-bleed interactive photo stack (8 curated portraits) cycling inside its own
 * sub-progress dots, plus a "Grid" pill opening a 2-column grid + core `<Gallery>` lightbox.
 */
import { Gallery, langAttrs, useInvite } from "../core";
import { photoAsset, StoryPhoto } from "./assets";
import type { GalleryFrame } from "./config";
import { ST } from "./copy";

export interface GalleryChapterProps {
  frames: GalleryFrame[];
  frameIndex: number;
  onSelectFrame: (i: number) => void;
  onOpenGrid: () => void;
  active: boolean;
}

export function GalleryChapter({
  frames,
  frameIndex,
  onSelectFrame,
  onOpenGrid,
  active,
}: GalleryChapterProps) {
  const { lang, t } = useInvite();
  const idx = Math.max(0, Math.min(frames.length - 1, frameIndex));
  const frame = frames[idx];
  if (!frame) return null;

  return (
    <article
      className={active ? "st-chapter st-gallery is-active" : "st-chapter st-gallery"}
      aria-label={t(ST.chGallery)}
      {...langAttrs(lang)}
    >
      <div className="st-media">
        <StoryPhoto key={frame.photo} name={frame.photo} className="st-media-img st-ken-burns" />
      </div>
      <div className="st-scrim st-scrim--bottom" aria-hidden="true" />

      <div className="st-gallery__inner">
        <div
          className="st-gallery__dots"
          data-interactive="true"
          role="tablist"
          aria-label={t(ST.chGallery)}
        >
          {frames.map((f, i) => (
            <button
              key={f.photo}
              type="button"
              role="tab"
              aria-selected={i === idx}
              aria-label={`${i + 1} / ${frames.length}`}
              className={i === idx ? "st-gdot is-active" : "st-gdot"}
              onClick={() => onSelectFrame(i)}
            />
          ))}
        </div>

        <div className="st-gallery__bar">
          <div className="st-gallery__cap">
            <p className="st-eyebrow">
              {t(ST.galleryEyebrow)} · {String(idx + 1).padStart(2, "0")}/
              {String(frames.length).padStart(2, "0")}
            </p>
            <p className="st-gallery__title">{t(frame.caption)}</p>
          </div>

          <button
            type="button"
            className="st-qpill st-qpill--accent"
            data-interactive="true"
            onClick={onOpenGrid}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <rect x="1.5" y="1.5" width="4.5" height="4.5" rx="1" fill="currentColor" />
              <rect x="8" y="1.5" width="4.5" height="4.5" rx="1" fill="currentColor" />
              <rect x="1.5" y="8" width="4.5" height="4.5" rx="1" fill="currentColor" />
              <rect x="8" y="8" width="4.5" height="4.5" rx="1" fill="currentColor" />
            </svg>
            <span>{t(ST.gridPill)}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

/** 2-column grid + core `<Gallery>` lightbox rendered inside the Gallery BottomSheet. */
export function GalleryGridContent({ frames }: { frames: GalleryFrame[] }) {
  const items = frames.map((f) => {
    const a = photoAsset(f.photo);
    const largest = a.widths[a.widths.length - 1];
    return {
      image: {
        src: `${a.base}-${largest}.webp`,
        alt: { en: a.alt },
        width: a.width,
        height: a.height,
        focus: { x: a.focus[0], y: a.focus[1] },
      },
      caption: f.caption,
    };
  });

  return (
    <Gallery
      items={items}
      classNames={{
        grid: "st-grid-sheet",
        item: "st-grid-sheet__item",
        button: "st-grid-sheet__btn",
        image: "st-grid-sheet__img",
        caption: "st-grid-sheet__cap",
        lightbox: "st-lightbox",
        lightboxImage: "st-lightbox__img",
        lightboxCaption: "st-lightbox__cap",
        close: "st-lightbox__close",
        prev: "st-lightbox__nav st-lightbox__prev",
        next: "st-lightbox__nav st-lightbox__next",
      }}
    />
  );
}
