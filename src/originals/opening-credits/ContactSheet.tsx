/**
 * Gallery as a contact sheet: frames on strips of film base with edge numbers; the picks are circled
 * in grease pencil. Tap any frame for the full image (core Gallery's dialog lightbox).
 */
import { useMemo } from "react";
import { Gallery, Reveal, langAttrs, useInvite, type GalleryItem } from "../core";
import { Photo, photo } from "./assets";
import { OC } from "./copy";

/** A hand-drawn loop; each pick gets a slightly different one. */
const CIRCLES = [
  "M52 8C25 6 5 22 6 48s22 45 50 44 39-20 38-45S74 4 46 9",
  "M47 6C20 9 4 27 7 52s25 42 51 39 37-24 34-48S70 7 40 10",
  "M55 9C28 4 6 20 5 46s19 46 47 46 42-18 42-44S78 6 49 8",
  "M50 5C22 7 6 25 6 50s23 43 49 42 40-22 38-47S72 5 44 9",
];

export function ContactSheet({ frames }: { frames: { photo: string; pick?: boolean }[] }) {
  const { t, lang } = useInvite();
  const items = useMemo<GalleryItem[]>(
    () =>
      frames.map(({ photo: key }) => {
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
  let pickNo = 0;
  return (
    <section id="oc-contact" className="oc-section oc-contact" aria-labelledby="oc-contact-h">
      <Reveal effect="fade" className="oc-section__head">
        <h2 id="oc-contact-h" className="oc-title-card" {...langAttrs(lang)}>
          {t(OC.contactSheet)}
        </h2>
        <p className="oc-section__kicker" {...langAttrs(lang)}>
          {t(OC.contactHint)}
        </p>
      </Reveal>
      <Gallery
        items={items}
        className="oc-contact__sheet"
        classNames={{
          grid: "oc-contact__grid",
          item: "oc-contact__item",
          lightbox: "oc-lightbox",
          lightboxImage: "oc-lightbox__img",
          close: "oc-lightbox__btn oc-lightbox__close",
          prev: "oc-lightbox__btn oc-lightbox__prev",
          next: "oc-lightbox__btn oc-lightbox__next",
        }}
        renderItem={(_item, { index, open }) => {
          const f = frames[index];
          const circle = f.pick ? CIRCLES[pickNo++ % CIRCLES.length] : null;
          return (
            <Reveal
              effect="fade"
              className={f.pick ? "oc-contact__cell is-pick" : "oc-contact__cell"}
            >
              <button
                type="button"
                className="oc-contact__frame"
                onClick={open}
                aria-label={`${t(OC.frame)} ${index + 1}: ${photo(f.photo).alt}`}
              >
                <Photo
                  name={f.photo}
                  sizes="(min-width: 1024px) 22vw, 31vw"
                  className="oc-contact__img"
                  decorative
                />
              </button>
              <span className="oc-contact__edge" aria-hidden="true">
                <span>{index + 1}</span>
                <span className="oc-contact__arrow">▸</span>
                <span>{index + 1}A</span>
              </span>
              {circle && (
                <svg
                  className="oc-contact__circle"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d={circle} pathLength={1} />
                </svg>
              )}
            </Reveal>
          );
        }}
      />
    </section>
  );
}
