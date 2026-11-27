import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { useInvite } from "../context";
import { t, UI } from "../i18n";
import type { GalleryItem, ImageRef } from "../types";

/** `object-fit: cover` + `object-position` from the image's focal point (default centre). */
export function focalStyle(image: ImageRef): CSSProperties {
  const x = image.focus?.x ?? 0.5;
  const y = image.focus?.y ?? 0.5;
  return {
    objectFit: "cover",
    objectPosition: `${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%`,
  };
}

export interface GalleryImgProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  loading: "lazy";
  decoding: "async";
  style: CSSProperties;
}

export function imgProps(image: ImageRef, alt: string): GalleryImgProps {
  return {
    src: image.src,
    alt,
    width: image.width,
    height: image.height,
    loading: "lazy",
    decoding: "async",
    style: focalStyle(image),
  };
}

export type GallerySlot =
  | "grid"
  | "item"
  | "button"
  | "image"
  | "caption"
  | "lightbox"
  | "lightboxImage"
  | "lightboxCaption"
  | "close"
  | "prev"
  | "next";

export interface GalleryProps {
  /** Default: `config.gallery.items`. */
  items?: GalleryItem[];
  /** Replace a thumbnail; call `open()` to show it in the lightbox. */
  renderItem?: (
    item: GalleryItem,
    ctx: { index: number; open: () => void; img: GalleryImgProps; caption?: string },
  ) => ReactNode;
  className?: string;
  classNames?: Partial<Record<GallerySlot, string>>;
}

/**
 * Thumbnail grid with focal-point crops and a `<dialog>` lightbox (Esc closes, ←/→ navigate, focus
 * returns to the thumbnail). Thumbnails are lazy; the lightbox loads `full ?? image` on demand.
 */
export function Gallery({ items, renderItem, className, classNames = {} }: GalleryProps) {
  const { config, lang } = useInvite();
  const list = items ?? config.gallery?.items ?? [];
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const open = useCallback((i: number) => {
    openerRef.current = document.activeElement as HTMLElement | null;
    setIndex(i);
  }, []);
  const close = useCallback(() => dialogRef.current?.close(), []);
  const step = useCallback(
    (delta: number) => setIndex((i) => (i === null ? i : (i + delta + list.length) % list.length)),
    [list.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (index !== null && dialog && !dialog.open) dialog.showModal();
  }, [index]);

  if (list.length === 0) return null;
  const current = index === null ? null : list[index];
  const currentImage = current ? (current.full ?? current.image) : null;

  return (
    <div className={className}>
      <ul className={classNames.grid}>
        {list.map((item, i) => {
          const caption = item.caption && t(item.caption, lang);
          const img = {
            ...imgProps(item.image, t(item.image.alt, lang)),
            className: classNames.image,
          };
          return (
            <li key={item.image.src} className={classNames.item}>
              {renderItem ? (
                renderItem(item, { index: i, open: () => open(i), img, caption })
              ) : (
                <button type="button" className={classNames.button} onClick={() => open(i)}>
                  <img {...img} />
                  {caption && <span className={classNames.caption}>{caption}</span>}
                </button>
              )}
            </li>
          );
        })}
      </ul>
      <dialog
        ref={dialogRef}
        className={classNames.lightbox ?? "oc-lightbox"}
        aria-label={current?.caption ? t(current.caption, lang) : undefined}
        onClose={() => {
          setIndex(null);
          openerRef.current?.focus();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        {current && currentImage && (
          <figure>
            <img
              className={classNames.lightboxImage}
              src={currentImage.src}
              alt={t(currentImage.alt, lang)}
              width={currentImage.width}
              height={currentImage.height}
              decoding="async"
            />
            {current.caption && (
              <figcaption className={classNames.lightboxCaption}>
                {t(current.caption, lang)}
              </figcaption>
            )}
          </figure>
        )}
        {list.length > 1 && (
          <>
            <button type="button" className={classNames.prev} onClick={() => step(-1)}>
              {t(UI.previous, lang)}
            </button>
            <button type="button" className={classNames.next} onClick={() => step(1)}>
              {t(UI.next, lang)}
            </button>
          </>
        )}
        <button type="button" className={classNames.close} onClick={close} autoFocus>
          {t(UI.close, lang)}
        </button>
      </dialog>
    </div>
  );
}
