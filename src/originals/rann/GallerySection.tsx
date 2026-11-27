import { type CSSProperties } from "react";
import { Gallery, langAttrs, useInvite } from "../core";
import { Art } from "./assets";
import { Patch, SectionHead } from "./stitch";

/** Photos inside round and arched mirror frames; a sheen sweeps each frame as it enters. */
export function GallerySection() {
  const { config, t, lang } = useInvite();
  const items = config.gallery?.items ?? [];
  if (items.length === 0) return null;
  return (
    <section id="rann-gallery" className="rg" aria-label={t({ en: "Gallery" })}>
      <SectionHead
        kicker={t({ en: "Caught in the mirrors", hi: "शीशों में क़ैद पल" })}
        title={t(config.gallery?.heading ?? { en: "Moments", hi: "पल" })}
        titleLang={langAttrs(lang)}
      />
      <Gallery
        className="rg-grid"
        classNames={{
          grid: "rg-list",
          lightbox: "rg-lightbox",
          lightboxImage: "rg-lb-img",
          lightboxCaption: "rg-lb-cap",
          prev: "rann-btn rann-btn--ghost rg-lb-btn rg-lb-prev",
          next: "rann-btn rann-btn--ghost rg-lb-btn rg-lb-next",
          close: "rann-btn rg-lb-btn rg-lb-close",
        }}
        renderItem={(item, { index, open, caption }) => (
          <Patch
            className={`rg-item rg-item--${index % 3 === 1 ? "arch" : "round"}`}
            frame={false}
            delay={(index % 3) * 120}
            style={{ "--i": index } as CSSProperties}
          >
            <button
              type="button"
              className="rg-frame"
              onClick={open}
              aria-label={caption ?? t(item.image.alt)}
            >
              <span className="rg-photo">
                <Art
                  name={item.image.src}
                  alt={t(item.image.alt)}
                  sizes="(min-width: 900px) 30vw, 46vw"
                />
              </span>
              <i className="rg-sheen" aria-hidden="true" />
            </button>
          </Patch>
        )}
      />
    </section>
  );
}
