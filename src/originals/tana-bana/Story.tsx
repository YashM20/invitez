/**
 * Our Weave — Crisp 3-beat couple story set on deep heritage silk with tussar-ivory woven cards
 * and inset warm-graded candid portraits linked by a central zari running stitch.
 */
import { Reveal, langAttrs, useInvite } from "../core";
import { Photo } from "./assets";
import { TB } from "./copy";
import { ButiDivider, ZariKinariBorder } from "./motifs";

export function Story({ photos }: { photos: string[] }) {
  const { config, t, lang } = useInvite();
  if (!config.story || config.story.beats.length === 0) return null;

  return (
    <section id="tb-story" className="tb-section tb-silk tb-story" aria-labelledby="tb-story-h">
      <div className="tb-section__edge tb-section__edge--top">
        <ZariKinariBorder patternId="tb-story-kinari-t" />
      </div>

      <div className="tb-wrap">
        <Reveal effect="rise" className="tb-head">
          <p className="tb-kicker" {...langAttrs(lang)}>
            {t(TB.storyKicker)}
          </p>
          <h2 id="tb-story-h" className="tb-heading" {...langAttrs(lang)}>
            {t(config.story.heading)}
          </h2>
          <ButiDivider tone="silk" className="tb-head__divider" />
        </Reveal>

        <ol className="tb-story__list">
          {config.story.beats.map((beat, i) => {
            const photoKey = photos[i % photos.length];
            const flip = i % 2 === 1;
            return (
              <li key={beat.id} className={flip ? "tb-beat is-flipped" : "tb-beat"}>
                <Reveal effect="rise" className="tb-beat__grid">
                  <div className="tb-beat__media">
                    <div className="tb-zari-mat">
                      <Photo
                        name={photoKey}
                        sizes="(min-width: 900px) 42vw, 90vw"
                        className="tb-beat__img"
                      />
                    </div>
                  </div>
                  <div className="tb-beat__card tb-tussar" {...langAttrs(lang)}>
                    <div className="tb-beat__corner" aria-hidden="true" />
                    {beat.when && <p className="tb-beat__year">{t(beat.when)}</p>}
                    <h3 className="tb-beat__title">{t(beat.title)}</h3>
                    <p className="tb-beat__body">{t(beat.body)}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="tb-section__edge tb-section__edge--bottom">
        <ZariKinariBorder patternId="tb-story-kinari-b" flip />
      </div>
    </section>
  );
}
