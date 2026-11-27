import { langAttrs, useInvite } from "../core";
import { Art } from "./assets";
import { Patch, SectionHead } from "./stitch";

/** Placeholder patch art per beat (the couple's own photos replace these via `beat.image`). */
const PATCH_ART = ["patch1", "patch2", "patch3"];

export function Story() {
  const { config, t, lang } = useInvite();
  const story = config.story;
  if (!story || story.beats.length === 0) return null;
  return (
    <section id="rann-story" className="rst" aria-label={t(story.heading)}>
      <div className="rst-quilt" aria-hidden="true">
        <Art name="quilt" alt="" sizes="100vw" />
      </div>
      <SectionHead
        kicker={t({ en: "Stitched so far", hi: "अब तक की कढ़ाई" })}
        title={t(story.heading)}
        titleLang={langAttrs(lang)}
      />
      <ol className="rst-list">
        {story.beats.slice(0, 3).map((beat, i) => (
          <Patch
            key={beat.id}
            as="li"
            className={`rst-beat rst-beat--${i % 2 ? "r" : "l"}`}
            delay={60}
          >
            <div className="rst-art">
              <Art
                name={beat.image?.src ?? PATCH_ART[i % PATCH_ART.length]}
                alt={beat.image ? t(beat.image.alt) : ""}
                sizes="(min-width: 900px) 360px, 80vw"
              />
            </div>
            <div className="rst-text" {...langAttrs(lang)}>
              {beat.when && <p className="rst-when">{t(beat.when)}</p>}
              <h3 className="rst-title">{t(beat.title)}</h3>
              <p className="rst-body">{t(beat.body)}</p>
            </div>
          </Patch>
        ))}
      </ol>
    </section>
  );
}
