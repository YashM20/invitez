/**
 * Our story (three dated beats with our own photographs), the gallery (an editorial contact
 * mosaic on core's accessible lightbox) and the FAQ (native <details> on hairlines).
 */
import { Gallery, Reveal, langAttrs, useInvite, type GalleryItem } from "../core";
import { Photo, photo } from "./assets";
import type { WeekendConfig } from "./config";
import { WK } from "./copy";
import { SectionHead } from "./SectionHead";

export function Story({ cfg }: { cfg: WeekendConfig }) {
  const { config, t, lang } = useInvite();
  const story = config.story;
  if (!story) return null;
  return (
    <section id="wk-story" className="wk-section wk-story" aria-labelledby="wk-story-h">
      <div className="wk-shell">
        <SectionHead
          id="wk-story-h"
          kicker={t(WK.storyKicker)}
          title={story.heading ? t(story.heading) : t(WK.storyKicker)}
        />
        <ol className="wk-story__beats">
          {story.beats.slice(0, 3).map((beat, i) => {
            const key = cfg.storyPhotos[beat.id];
            return (
              <Reveal as="li" key={beat.id} effect="rise" delay={i * 120} className="wk-beat">
                {key && (
                  <figure className="wk-beat__photo">
                    <Photo name={key} sizes="(min-width: 900px) 30vw, 92vw" />
                  </figure>
                )}
                <div {...langAttrs(lang)}>
                  {beat.when && <p className="wk-num wk-beat__when">{t(beat.when)}</p>}
                  <h3 className="wk-beat__title">{t(beat.title)}</h3>
                  <p className="wk-beat__body">{t(beat.body)}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export function GalleryBand({ cfg }: { cfg: WeekendConfig }) {
  const { t, lang } = useInvite();
  const items: GalleryItem[] = cfg.gallery.map((g) => {
    const a = photo(g.photo);
    const w = a.widths[a.widths.length - 1];
    return {
      image: {
        src: `${a.base}-${w}.webp`,
        alt: { en: a.alt },
        width: a.width,
        height: a.height,
        focus: { x: a.focus[0], y: a.focus[1] },
      },
      caption: g.caption,
    };
  });
  return (
    <section id="wk-gallery" className="wk-section wk-gallery" aria-labelledby="wk-gallery-h">
      <div className="wk-shell">
        <SectionHead
          id="wk-gallery-h"
          kicker={t(WK.galleryKicker)}
          title={t(WK.galleryHeading)}
          lead={t(WK.galleryHint)}
        />
        <Reveal effect="fade">
          <Gallery
            items={items}
            classNames={{
              grid: "wk-mosaic",
              item: "wk-tile",
              lightbox: "wk-lightbox",
              lightboxImage: "wk-lightbox__img",
              lightboxCaption: "wk-lightbox__cap",
              close: "wk-lightbox__btn wk-lightbox__close",
              prev: "wk-lightbox__btn wk-lightbox__prev",
              next: "wk-lightbox__btn wk-lightbox__next",
            }}
            renderItem={(item, { index, open, caption }) => (
              <>
                <button
                  type="button"
                  className="wk-tile__btn"
                  onClick={open}
                  aria-label={caption ?? t(item.image.alt)}
                >
                  <Photo
                    name={cfg.gallery[index].photo}
                    sizes="(min-width: 900px) 33vw, 50vw"
                    decorative
                  />
                </button>
                {caption && (
                  <p className="wk-tile__cap" {...langAttrs(lang)}>
                    {caption}
                  </p>
                )}
              </>
            )}
          />
        </Reveal>
      </div>
    </section>
  );
}

export function Faq() {
  const { config, t, lang } = useInvite();
  const faq = config.faq ?? [];
  if (faq.length === 0) return null;
  return (
    <section id="wk-faq" className="wk-section wk-faq" aria-labelledby="wk-faq-h">
      <div className="wk-shell wk-faq__grid">
        <SectionHead
          id="wk-faq-h"
          kicker={t(WK.faqKicker)}
          title={t(WK.faqHeading)}
          lead={t(WK.faqHint)}
        />
        <Reveal effect="rise" className="wk-faq__list">
          {faq.map((f) => (
            <details key={f.id} className="wk-qa" {...langAttrs(lang)}>
              <summary>
                <span>{t(f.q)}</span>
                <i aria-hidden="true" />
              </summary>
              <p>{t(f.a)}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
