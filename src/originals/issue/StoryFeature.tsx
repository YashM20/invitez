/**
 * Feature 01 (P. 02) — The Couple & Our Story.
 * Asymmetric Vogue/Kinfolk partner diptych followed by the 3-beat editorial timeline.
 */
import { Reveal, langAttrs, useInvite } from "../core";
import { IssuePhoto } from "./assets";
import { IS } from "./copy";

export interface StoryFeatureProps {
  partnerPhotos: { partnerA: string; partnerB: string };
  storyPhotos: [string, string, string];
}

export function StoryFeature({ partnerPhotos, storyPhotos }: StoryFeatureProps) {
  const { config, lang, t } = useInvite();
  const partners = [
    { key: "partnerA", data: config.partnerA, photo: partnerPhotos.partnerA, fig: "FIG. 02" },
    { key: "partnerB", data: config.partnerB, photo: partnerPhotos.partnerB, fig: "FIG. 03" },
  ] as const;
  const beats = config.story?.beats ?? [];

  return (
    <section id="story" className="is-section is-story" aria-labelledby="story-heading">
      <div className="is-wrap">
        <Reveal effect="rise">
          <div className="is-spread-head">
            <div className="is-spread-head__meta">
              <span className="is-mono is-eyebrow" {...langAttrs(lang)}>
                {t(IS.featureLabel)} 01
              </span>
              <span className="is-mono is-folio-tag">{t(IS.pagePrefix)} 02</span>
            </div>
            <h2 id="story-heading" className="is-display-lg" {...langAttrs(lang)}>
              {config.story?.heading ? t(config.story.heading) : t(IS.secStory)}
            </h2>
            <p className="is-standfirst is-spread-head__sub" {...langAttrs(lang)}>
              {t(IS.secStorySub)} — {t(config.partnerA.hometown ?? { en: "" })} &amp;{" "}
              {t(config.partnerB.hometown ?? { en: "" })}
            </p>
          </div>
        </Reveal>

        {/* Symmetric Partner Portrait Diptych */}
        <div className="is-partners">
          {partners.map(({ key, data, photo, fig }) => (
            <Reveal key={key} effect="clip" className="is-partner-card">
              <figure className="is-plate">
                <div className="is-plate__frame is-plate__frame--3x4">
                  <IssuePhoto
                    name={photo}
                    sizes="(min-width: 900px) 42vw, 100vw"
                    className="is-plate__img"
                  />
                </div>
                <figcaption className="is-plate__cap">
                  <span className="is-mono">{fig}</span>
                  <span {...langAttrs(lang)}>
                    {t(data.displayName)}
                    {data.hometown ? ` · ${t(data.hometown)}` : ""}
                  </span>
                </figcaption>
              </figure>

              <div className="is-partner-card__copy">
                <div className="is-partner-card__meta">
                  {data.hometown && (
                    <span className="is-mono is-folio-tag" {...langAttrs(lang)}>
                      {t(IS.fromCity)}: {t(data.hometown)}
                    </span>
                  )}
                </div>
                <h3 className="is-display-md" {...langAttrs(lang)}>
                  {t(data.displayName)}
                </h3>
                {data.bio && (
                  <p className="is-body is-dropcap" {...langAttrs(lang)}>
                    {t(data.bio)}
                  </p>
                )}
                {data.parents && (
                  <p className="is-partner-card__parents" {...langAttrs(lang)}>
                    <span className="is-mono is-eyebrow">{t(IS.parentsLabel)}</span>
                    <span>{t(data.parents)}</span>
                  </p>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        {/* Three-Beat Editorial Story Chapters */}
        {beats.length > 0 && (
          <div className="is-story-beats">
            {beats.map((beat, i) => {
              const photoKey = storyPhotos[i] ?? storyPhotos[0];
              return (
                <Reveal key={beat.id} effect="rise" className="is-beat">
                  <div className="is-beat__media">
                    <figure className="is-plate">
                      <div className="is-plate__frame is-plate__frame--4x3">
                        <IssuePhoto
                          name={photoKey}
                          sizes="(min-width: 900px) 30vw, 100vw"
                          className="is-plate__img"
                        />
                      </div>
                      <figcaption className="is-plate__cap">
                        <span className="is-mono">FIG. 0{i + 4}</span>
                        <span className="is-mono" {...langAttrs(lang)}>
                          {beat.when ? t(beat.when) : ""}
                        </span>
                      </figcaption>
                    </figure>
                  </div>
                  <div className="is-beat__copy">
                    <span className="is-mono is-eyebrow" {...langAttrs(lang)}>
                      {t(IS.chapterLabel)} 0{i + 1}
                      {beat.when ? ` · ${t(beat.when)}` : ""}
                    </span>
                    <h3 className="is-beat__title" {...langAttrs(lang)}>
                      {t(beat.title)}
                    </h3>
                    <p className="is-body" {...langAttrs(lang)}>
                      {t(beat.body)}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
