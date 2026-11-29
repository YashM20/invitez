/**
 * Section 9 · Lookbook: an asymmetric editorial grid (one full-bleed frame, 2:3 diptychs, a wide
 * 16:9 breather) with FIG. plate numbers. Any frame opens core's dark-room `<dialog>` lightbox.
 */
import { useMemo } from "react";
import { Gallery, langAttrs, useInvite, type GalleryItem } from "../core";
import { Photo, photo } from "./assets";
import type { LookbookFrame } from "./config";
import { MG } from "./copy";
import { SectionHead, Wipe } from "./ui";

const SIZES: Record<LookbookFrame["layout"], string> = {
  hero: "(min-width: 900px) 92vw, 100vw",
  diptych: "(min-width: 900px) 44vw, 92vw",
  wide: "(min-width: 900px) 92vw, 100vw",
};

export function Lookbook({ frames }: { frames: LookbookFrame[] }) {
  const { t, lang } = useInvite();
  const items = useMemo<GalleryItem[]>(
    () =>
      frames.map((f) => {
        const a = photo(f.photo);
        const largest = a.widths[a.widths.length - 1];
        return {
          image: {
            src: `${a.base}-480.webp`,
            alt: { en: a.alt },
            width: a.width,
            height: a.height,
          },
          full: {
            src: `${a.base}-${largest}.webp`,
            alt: { en: a.alt },
            width: a.width,
            height: a.height,
          },
          caption: f.caption,
        };
      }),
    [frames],
  );

  return (
    <section id="mg-gallery" className="mg-section mg-lookbook" aria-labelledby="mg-gallery-h">
      <div className="mg-container">
        <SectionHead
          id="mg-gallery-h"
          kicker={MG.galleryKicker}
          heading={MG.galleryHeading}
          lead={MG.galleryHint}
        />
        <Gallery
          items={items}
          className="mg-lookbook__root"
          classNames={{
            grid: "mg-lookbook__grid",
            item: "mg-lookbook__item",
            lightbox: "mg-lightbox",
            lightboxImage: "mg-lightbox__img",
            close: "mg-lightbox__btn mg-lightbox__close",
            prev: "mg-lightbox__btn mg-lightbox__prev",
            next: "mg-lightbox__btn mg-lightbox__next",
          }}
          renderItem={(_item, { index, open }) => {
            const f = frames[index];
            return (
              <Wipe className={`mg-frame mg-frame--${f.layout}`}>
                <button
                  type="button"
                  className="mg-frame__btn"
                  onClick={open}
                  aria-label={`${f.plate} — ${t(f.caption)}`}
                >
                  <Photo
                    name={f.photo}
                    sizes={SIZES[f.layout]}
                    className="mg-cover-img"
                    decorative
                  />
                </button>
                <p className="mg-frame__cap">
                  <span className="mg-plate">{f.plate}</span>
                  <span className="mg-frame__text" {...langAttrs(lang)}>
                    {t(f.caption)}
                  </span>
                </p>
              </Wipe>
            );
          }}
        />
      </div>
    </section>
  );
}
