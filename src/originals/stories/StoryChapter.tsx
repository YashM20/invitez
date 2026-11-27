/**
 * Chapter 3 · Our Story (toggleable, <= 3 crisp dated beats).
 * Cycles through the 3 sub-slides via tap or gentle auto-advance, with a dedicated
 * sub-beat indicator showing 01 / 03 -> 03 / 03.
 */
import { langAttrs, useInvite } from "../core";
import { StoryPhoto } from "./assets";
import { ST } from "./copy";

export interface StoryChapterProps {
  photos: [string, string, string];
  beatIndex: number;
  onSelectBeat: (i: number) => void;
  active: boolean;
}

export function StoryChapter({ photos, beatIndex, onSelectBeat, active }: StoryChapterProps) {
  const { config, lang, t } = useInvite();
  const beats = config.story?.beats.slice(0, 3) ?? [];
  const idx = Math.max(0, Math.min(beats.length - 1, beatIndex));
  const beat = beats[idx];
  if (!beat) return null;
  const photoKey = photos[idx] ?? photos[0];

  return (
    <article
      className={active ? "st-chapter st-story is-active" : "st-chapter st-story"}
      aria-label={t(ST.chStory)}
      {...langAttrs(lang)}
    >
      <div className="st-media">
        <StoryPhoto key={photoKey} name={photoKey} className="st-media-img st-ken-burns" />
      </div>
      <div className="st-scrim st-scrim--bottom" aria-hidden="true" />

      <div className="st-story__inner">
        <div
          className="st-story__subbar"
          data-interactive="true"
          role="tablist"
          aria-label={t(ST.chStory)}
        >
          {beats.map((b, i) => (
            <button
              key={b.id}
              type="button"
              role="tab"
              aria-selected={i === idx}
              className={i === idx ? "st-subpill is-active" : "st-subpill"}
              onClick={() => onSelectBeat(i)}
            >
              {b.when ? t(b.when) : `0${i + 1}`}
            </button>
          ))}
        </div>

        <div key={beat.id} className="st-story__copy st-rise">
          <p className="st-eyebrow">
            {config.story?.heading ? t(config.story.heading) : t(ST.storyEyebrow)}
            {beat.when ? ` · ${t(beat.when)}` : ""}
          </p>
          <h2 className="st-h2">{t(beat.title)}</h2>
          <p className="st-story__body">{t(beat.body)}</p>
        </div>
      </div>
    </article>
  );
}
