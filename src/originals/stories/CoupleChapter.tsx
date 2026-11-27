/**
 * Chapter 1 · The Couple.
 * Full-bleed editorial couple portrait with symmetric partnerA / partnerB billing,
 * warm 1-line greeting addressed to the `?g=` household, and the first-load tap hint.
 */
import { langAttrs, useInvite } from "../core";
import { StoryPhoto } from "./assets";
import { ST } from "./copy";

export interface CoupleChapterProps {
  photo: string;
  active: boolean;
}

export function CoupleChapter({ photo, active }: CoupleChapterProps) {
  const { config, lang, t, greeting } = useInvite();
  const { partnerA, partnerB } = config;

  return (
    <article
      className={active ? "st-chapter st-couple is-active" : "st-chapter st-couple"}
      aria-label={t(ST.chCouple)}
      {...langAttrs(lang)}
    >
      <div className="st-media">
        <StoryPhoto name={photo} className="st-media-img st-ken-burns" />
      </div>
      <div className="st-scrim st-scrim--bottom" aria-hidden="true" />

      <div className="st-couple__inner">
        <div className="st-couple__lead st-rise">
          <p className="st-eyebrow">{greeting}</p>
          <h2 className="st-h2">{t(ST.coupleLead)}</h2>
          <p className="st-couple__request">{t(config.copy.requestLine)}</p>
        </div>

        <div className="st-couple__pair st-rise st-rise--d2">
          <div className="st-couple__card">
            <p className="st-couple__name">{t(partnerA.displayName)}</p>
            {partnerA.hometown && (
              <p className="st-couple__town">
                {t(ST.fromLabel)} {t(partnerA.hometown)}
              </p>
            )}
          </div>
          <span className="st-couple__amp" aria-hidden="true">
            &amp;
          </span>
          <div className="st-couple__card">
            <p className="st-couple__name">{t(partnerB.displayName)}</p>
            {partnerB.hometown && (
              <p className="st-couple__town">
                {t(ST.fromLabel)} {t(partnerB.hometown)}
              </p>
            )}
          </div>
        </div>

        <p className="st-tap-hint st-rise st-rise--d3">{t(ST.tapHint)}</p>
      </div>
    </article>
  );
}
