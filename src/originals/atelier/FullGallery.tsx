/**
 * Permanent Collection — Asymmetric museum salon hang backed by core <Gallery> + dark viewing-room lightbox.
 */
import { useMemo } from "react";
import { Gallery, Reveal, langAttrs, useInvite, type GalleryItem } from "../core";
import { GalleryPhoto, photoToImageRef } from "./assets";
import type { CollectionPlate } from "./config";
import { AT } from "./copy";

export function FullGallery({ plates }: { plates: CollectionPlate[] }) {
  const { t, lang } = useInvite();

  const items = useMemo<GalleryItem[]>(
    () =>
      plates.map((plate) => ({
        image: photoToImageRef(plate.photo, plate.title),
        caption: {
          en: `${plate.catalogue} · ${plate.title.en} — ${plate.caption.en}`,
          hi: `${plate.catalogue} · ${plate.title.hi ?? plate.title.en} — ${plate.caption.hi ?? plate.caption.en}`,
        },
      })),
    [plates],
  );

  return (
    <section
      className="at-section at-section--alcove at-section--lazy"
      id="permanent-collection"
      aria-labelledby="at-collection-heading"
    >
      <div className="at-container">
        <Reveal effect="rise" mode="once">
          <div className="at-collection__head">
            <div>
              <p className="at-eyebrow" {...langAttrs(lang)}>
                {t(AT.collectionEyebrow)}
              </p>
              <h2 className="at-h2" id="at-collection-heading" {...langAttrs(lang)}>
                {t(AT.collectionHeading)}
              </h2>
              <p className="at-lead" {...langAttrs(lang)}>
                {t(AT.collectionHint)}
              </p>
            </div>
            <p className="at-walk__count">FIG. 01 — 0{plates.length}</p>
          </div>
        </Reveal>

        <Reveal effect="fade" mode="once">
          <Gallery
            items={items}
            classNames={{
              grid: "at-salon",
              lightbox: "at-lightbox",
              lightboxImage: "at-lightbox__img",
              lightboxCaption: "at-lightbox__caption",
              close: "at-lightbox__close",
              prev: "at-lightbox__prev",
              next: "at-lightbox__next",
            }}
            renderItem={(_, { index, open }) => {
              const plate = plates[index];
              const span = plate.span ?? "standard";
              return (
                <div className={`at-salon__item--${span}`}>
                  <button
                    type="button"
                    className={`at-salon__trigger at-salon__frame-${span}`}
                    onClick={open}
                    aria-label={`${plate.catalogue}: ${t(plate.title)}`}
                  >
                    <div className="at-frame">
                      <div className="at-frame__inner">
                        <GalleryPhoto
                          name={plate.photo}
                          sizes={
                            span === "wide"
                              ? "(min-width: 1024px) 680px, 92vw"
                              : "(min-width: 1024px) 520px, 92vw"
                          }
                        />
                      </div>
                    </div>
                    <div className="at-salon__plaque">
                      <span className="at-salon__title" {...langAttrs(lang)}>
                        {t(plate.title)}
                      </span>
                      <span className="at-salon__code">{plate.catalogue}</span>
                    </div>
                  </button>
                </div>
              );
            }}
          />
        </Reveal>
      </div>
    </section>
  );
}
