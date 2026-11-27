/**
 * Portrait Gallery — 8 warm-graded photographs mounted on deep heritage silk backing with
 * hairline antique-zari margins and full-screen accessible lightbox via core <Gallery>.
 */
import { useMemo } from "react";
import { Gallery, Reveal, langAttrs, useInvite, type GalleryItem } from "../core";
import { Photo, photo } from "./assets";
import { TB } from "./copy";
import { ButiDivider, ZariKinariBorder } from "./motifs";

export function PortraitGallery({ frames }: { frames: string[] }) {
  const { t, lang } = useInvite();

  const items = useMemo<GalleryItem[]>(
    () =>
      frames.map((key) => {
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
        };
      }),
    [frames],
  );

  return (
    <section
      id="tb-gallery"
      className="tb-section tb-silk tb-gallery"
      aria-labelledby="tb-gallery-h"
    >
      <div className="tb-section__edge tb-section__edge--top">
        <ZariKinariBorder patternId="tb-gal-kinari-t" />
      </div>

      <div className="tb-wrap">
        <Reveal effect="rise" className="tb-head">
          <p className="tb-kicker" {...langAttrs(lang)}>
            {t(TB.galleryKicker)}
          </p>
          <h2 id="tb-gallery-h" className="tb-heading" {...langAttrs(lang)}>
            {t(TB.galleryTitle)}
          </h2>
          <p className="tb-head__sub" {...langAttrs(lang)}>
            {t(TB.galleryHint)}
          </p>
          <ButiDivider tone="silk" className="tb-head__divider" />
        </Reveal>

        <Gallery
          items={items}
          className="tb-gallery__wrap"
          classNames={{
            grid: "tb-gallery__grid",
            item: "tb-gallery__item",
            lightbox: "tb-lightbox",
            lightboxImage: "tb-lightbox__img",
            close: "tb-lightbox__btn tb-lightbox__close",
            prev: "tb-lightbox__btn tb-lightbox__prev",
            next: "tb-lightbox__btn tb-lightbox__next",
          }}
          renderItem={(_item, { index, open }) => {
            const key = frames[index];
            const a = photo(key);
            const wide = index === 0 || index === 5;
            return (
              <Reveal
                effect="fade"
                className={wide ? "tb-gallery__cell is-wide" : "tb-gallery__cell"}
              >
                <button
                  type="button"
                  className="tb-gallery__frame"
                  onClick={open}
                  aria-label={`${t(TB.portraitAlt)} ${index + 1}: ${a.alt}`}
                >
                  <Photo
                    name={key}
                    sizes={wide ? "(min-width: 900px) 58vw, 94vw" : "(min-width: 900px) 28vw, 46vw"}
                    className="tb-gallery__img"
                    decorative
                  />
                  <span className="tb-gallery__sheen" aria-hidden="true" />
                </button>
              </Reveal>
            );
          }}
        />
      </div>

      <div className="tb-section__edge tb-section__edge--bottom">
        <ZariKinariBorder patternId="tb-gal-kinari-b" flip />
      </div>
    </section>
  );
}
