/**
 * Exhibition Statement — The couple's curatorial note and 3-beat archival story.
 */
import { Reveal, langAttrs, useInvite } from "../core";
import { GalleryPhoto } from "./assets";
import type { AtelierConfig } from "./config";
import { AT } from "./copy";

export function ExhibitionStatement({
  storyPhotos,
}: {
  storyPhotos: AtelierConfig["storyPhotos"];
}) {
  const { config, t, lang } = useInvite();
  const beats = config.story?.beats ?? [];

  return (
    <section
      className="at-section at-section--alcove"
      id="exhibition-statement"
      aria-labelledby="at-statement-heading"
    >
      <div className="at-container">
        <Reveal effect="rise" mode="once">
          <div className="at-statement__intro">
            <div>
              <p className="at-eyebrow" {...langAttrs(lang)}>
                {t(AT.statementEyebrow)}
              </p>
              <h2 className="at-h2" id="at-statement-heading" {...langAttrs(lang)}>
                {config.story?.heading ? t(config.story.heading) : t(AT.statementHeading)}
              </h2>
            </div>

            <div className="at-statement__essay">
              <p className="at-statement__host" {...langAttrs(lang)}>
                {t(config.copy.hostLine)}
              </p>
              <p className="at-statement__body" {...langAttrs(lang)}>
                {t(config.copy.requestLine)}
              </p>
            </div>
          </div>
        </Reveal>

        {beats.length > 0 && (
          <div className="at-story-grid">
            {beats.map((beat) => {
              const media = storyPhotos[beat.id];
              return (
                <Reveal
                  key={beat.id}
                  effect="rise"
                  mode="once"
                  as="article"
                  className="at-story-beat"
                >
                  {media && (
                    <div className="at-frame">
                      <div className="at-frame__inner">
                        <GalleryPhoto name={media.photo} sizes="(min-width: 860px) 360px, 90vw" />
                      </div>
                    </div>
                  )}

                  <p className="at-story-beat__meta">
                    <span>{media?.plate ?? "FIG."}</span>
                    <span {...langAttrs(lang)}>
                      {beat.when ? t(beat.when) : ""}
                      {media?.place ? ` · ${t(media.place)}` : ""}
                    </span>
                  </p>

                  <h3 className="at-story-beat__title" {...langAttrs(lang)}>
                    {t(beat.title)}
                  </h3>
                  <p className="at-story-beat__text" {...langAttrs(lang)}>
                    {t(beat.body)}
                  </p>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
