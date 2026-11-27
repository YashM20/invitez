/**
 * Story Chapter · Three Milestones Along the Golden Thread.
 */
import { langAttrs, Reveal, useInvite } from "../core";
import { Photo } from "./assets";
import { VC } from "./copy";

export function Story({ photos }: { photos: Record<string, string> }) {
  const { config, t, lang } = useInvite();
  const story = config.story;
  if (!story || story.beats.length === 0) return null;

  return (
    <section id="vc-story" className="vc-section vc-story" aria-labelledby="vc-story-h">
      <div className="vc-wrap">
        <Reveal effect="fade" className="vc-head">
          <p className="vc-eyebrow" {...langAttrs(lang)}>
            {t(VC.storyEyebrow)}
          </p>
          <h2 id="vc-story-h" className="vc-heading" {...langAttrs(lang)}>
            <span className="vc-gold-foil">{t(story.heading)}</span>
          </h2>
        </Reveal>

        <ol className="vc-story__timeline">
          {story.beats.map((beat, idx) => {
            const photoKey = photos[beat.id];
            return (
              <Reveal
                key={beat.id}
                effect="rise"
                as="li"
                className={idx % 2 === 1 ? "vc-story__beat is-alt" : "vc-story__beat"}
              >
                <span className="vc-story__knot" aria-hidden="true" />
                {photoKey && (
                  <div className="vc-story__media">
                    <Photo
                      name={photoKey}
                      sizes="(min-width: 900px) 42vw, 92vw"
                      className="vc-story__img"
                    />
                  </div>
                )}
                <div className="vc-story__copy vc-silk-card" {...langAttrs(lang)}>
                  {beat.when && <p className="vc-story__year">{t(beat.when)}</p>}
                  <h3 className="vc-story__title">{t(beat.title)}</h3>
                  <p className="vc-story__body">{t(beat.body)}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
