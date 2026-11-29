/**
 * Section 5 · Our Story, three notes: an Aesop-style numbered dossier alternating cropped photos
 * with short prose and a date stamp (`2022 · Mumbai`).
 */
import { isIndic, langAttrs, useInvite, type Localized } from "../core";
import { Photo, type PhotoKey } from "./assets";
import { MG } from "./copy";
import { Rise, SectionHead, Wipe, plate } from "./ui";

export function Story({
  photos,
  places,
}: {
  photos: Record<string, PhotoKey>;
  places: Record<string, Localized>;
}) {
  const { config, t, lang } = useInvite();
  const story = config.story;
  if (!story) return null;
  const indic = isIndic(lang);
  return (
    <section id="mg-story" className="mg-section mg-story" aria-labelledby="mg-story-h">
      <div className="mg-container">
        <SectionHead id="mg-story-h" kicker={MG.storyKicker} heading={story.heading} />
        <ol className="mg-notes">
          {story.beats.map((beat, i) => {
            const photo = photos[beat.id];
            if (!photo) throw new Error(`[monogram] no story photo for beat "${beat.id}"`);
            const place = places[beat.id];
            return (
              <li key={beat.id} className="mg-note">
                <Wipe className="mg-note__media">
                  <Photo
                    name={photo}
                    sizes="(min-width: 900px) 46vw, 92vw"
                    className="mg-cover-img"
                  />
                </Wipe>
                <Rise className="mg-note__body">
                  <p className="mg-note__num" aria-hidden="true">
                    {plate(i + 1, indic)}
                  </p>
                  <p className="mg-note__stamp" {...langAttrs(lang)}>
                    {beat.when ? t(beat.when) : null}
                    {place ? ` · ${t(place)}` : null}
                  </p>
                  <h3 className="mg-note__title" {...langAttrs(lang)}>
                    {t(beat.title)}
                  </h3>
                  <p className="mg-note__text" {...langAttrs(lang)}>
                    {t(beat.body)}
                  </p>
                </Rise>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
