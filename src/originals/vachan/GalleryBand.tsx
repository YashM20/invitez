/**
 * Section 6 · Portraits in Quiet Light (Gallery).
 * Uses core's `<Gallery>` for keyboard-accessible `<dialog>` lightbox.
 */
import { useMemo } from "react";
import { Gallery, langAttrs, Reveal, useInvite, type GalleryItem, type Localized } from "../core";
import { Photo, photo } from "./assets";
import { VC } from "./copy";

export function GalleryBand({ frames }: { frames: { photo: string; caption: Localized }[] }) {
  const { t, lang } = useInvite();

  const items = useMemo<GalleryItem[]>(
    () =>
      frames.map(({ photo: key, caption }) => {
        const a = photo(key);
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
          caption,
        };
      }),
    [frames],
  );

  return (
    <section id="vc-gallery" className="vc-section vc-gallery" aria-labelledby="vc-gallery-h">
      <div className="vc-wrap">
        <Reveal effect="fade" className="vc-head">
          <p className="vc-eyebrow" {...langAttrs(lang)}>
            {t(VC.galleryEyebrow)}
          </p>
          <h2 id="vc-gallery-h" className="vc-heading" {...langAttrs(lang)}>
            <span className="vc-gold-foil">{t(VC.galleryHeading)}</span>
          </h2>
          <p className="vc-lead" {...langAttrs(lang)}>
            {t(VC.galleryLead)}
          </p>
        </Reveal>

        <Gallery
          items={items}
          className="vc-gallery__root"
          classNames={{
            grid: "vc-gallery__grid",
            item: "vc-gallery__item",
            lightbox: "vc-lightbox",
            lightboxImage: "vc-lightbox__img",
            close: "vc-lightbox__btn vc-lightbox__close",
            prev: "vc-lightbox__btn vc-lightbox__prev",
            next: "vc-lightbox__btn vc-lightbox__next",
          }}
          renderItem={(_item, { index, open }) => {
            const f = frames[index];
            const a = photo(f.photo);
            const tall = index === 0 || index === 3;
            return (
              <Reveal
                effect="rise"
                className={tall ? "vc-gallery__card is-tall" : "vc-gallery__card"}
              >
                <button
                  type="button"
                  className="vc-gallery__btn"
                  onClick={open}
                  aria-label={`${t(f.caption)} — ${a.alt}`}
                >
                  <Photo
                    name={f.photo}
                    sizes="(min-width: 1024px) 30vw, 46vw"
                    className="vc-gallery__img"
                    decorative
                  />
                  <span className="vc-gallery__rim" aria-hidden="true" />
                  <span className="vc-gallery__cap" {...langAttrs(lang)}>
                    {t(f.caption)}
                  </span>
                </button>
              </Reveal>
            );
          }}
        />
      </div>
    </section>
  );
}
