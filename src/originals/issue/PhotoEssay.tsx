/**
 * Feature 06 (P. 12) — Photo Essay Gallery.
 * Asymmetric Kinfolk contact portfolio backed by core `<Gallery>` for focal-point crops
 * and accessible `<dialog>` lightbox (`←` / `→` / `Esc`).
 */
import { useMemo } from "react";
import { Gallery, Reveal, langAttrs, useInvite, type GalleryItem } from "../core";
import { IssuePhoto, fallbackPhotoUrl, photoAsset } from "./assets";
import type { PhotoEssayPlate } from "./config";
import { IS } from "./copy";

export interface PhotoEssayProps {
  plates: PhotoEssayPlate[];
}

export function PhotoEssay({ plates }: PhotoEssayProps) {
  const { lang, t } = useInvite();

  const items = useMemo<GalleryItem[]>(
    () =>
      plates.map((p) => {
        const asset = photoAsset(p.photo);
        return {
          image: {
            src: fallbackPhotoUrl(p.photo, 960),
            alt: p.caption,
            width: asset.width,
            height: asset.height,
            focus: { x: asset.focus[0], y: asset.focus[1] },
          },
          full: {
            src: fallbackPhotoUrl(p.photo),
            alt: p.caption,
            width: asset.width,
            height: asset.height,
            focus: { x: asset.focus[0], y: asset.focus[1] },
          },
          caption: p.caption,
        };
      }),
    [plates],
  );

  return (
    <section
      id="gallery"
      className="is-section is-section--vellum is-section--deferred is-essay"
      aria-labelledby="gallery-heading"
    >
      <div className="is-wrap">
        <Reveal effect="rise">
          <div className="is-spread-head">
            <div className="is-spread-head__meta">
              <span className="is-mono is-eyebrow" {...langAttrs(lang)}>
                {t(IS.essayEyebrow)}
              </span>
              <span className="is-mono is-folio-tag">{t(IS.pagePrefix)} 12</span>
            </div>
            <h2 id="gallery-heading" className="is-display-lg" {...langAttrs(lang)}>
              {t(IS.secGallery)}
            </h2>
            <p className="is-standfirst is-spread-head__sub" {...langAttrs(lang)}>
              {t(IS.essayStandfirst)}
            </p>
          </div>
        </Reveal>

        <Gallery
          items={items}
          className="is-essay__gallery"
          classNames={{
            grid: "is-essay__grid",
            item: "is-essay__cell",
            lightbox: "is-lightbox",
            lightboxImage: "is-lightbox__img",
            lightboxCaption: "is-lightbox__cap",
            close: "is-lightbox__close",
            prev: "is-lightbox__nav is-lightbox__nav--prev",
            next: "is-lightbox__nav is-lightbox__nav--next",
          }}
          renderItem={(_item, { index, open, caption }) => {
            const plate = plates[index];
            return (
              <Reveal effect="clip" className={`is-essay-plate is-essay-plate--${plate.layout}`}>
                <button
                  type="button"
                  className="is-essay-plate__btn"
                  onClick={open}
                  aria-label={`${t(IS.platePrefix)} ${plate.plateNo}: ${caption ?? ""}`}
                >
                  <div className="is-essay-plate__frame">
                    <IssuePhoto
                      name={plate.photo}
                      sizes={
                        plate.layout === "lead" || plate.layout === "wide"
                          ? "(min-width: 900px) 66vw, 100vw"
                          : "(min-width: 900px) 34vw, 100vw"
                      }
                      className="is-essay-plate__img"
                    />
                  </div>
                  <div className="is-plate__cap">
                    <span className="is-mono">
                      {t(IS.platePrefix)} {plate.plateNo} · {t(plate.location)}
                    </span>
                    <span {...langAttrs(lang)}>{caption}</span>
                  </div>
                </button>
              </Reveal>
            );
          }}
        />
      </div>
    </section>
  );
}
