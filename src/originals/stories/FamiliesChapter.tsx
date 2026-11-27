/**
 * Chapter 2 · Families & Elders.
 * Dedicated full-screen blessings chapter right after the cover/couple so parents and elders
 * have prominent, dignified billing over a living flickering-candlelight video loop and
 * warm translucent linen-dark scrim. Never auto-skips.
 */
import { langAttrs, useInvite } from "../core";
import { StoryVideo } from "./assets";
import { ST } from "./copy";

export interface FamiliesChapterProps {
  video: string;
  active: boolean;
  preloadNext: boolean;
  paused: boolean;
  reducedMotion: boolean;
}

export function FamiliesChapter({
  video,
  active,
  preloadNext,
  paused,
  reducedMotion,
}: FamiliesChapterProps) {
  const { config, lang, t } = useInvite();
  const { partnerA, partnerB, invocation } = config;

  return (
    <article
      className={active ? "st-chapter st-families is-active" : "st-chapter st-families"}
      aria-label={t(ST.chFamilies)}
      {...langAttrs(lang)}
    >
      <div className="st-media">
        <StoryVideo
          name={video}
          active={active}
          preloadNext={preloadNext}
          paused={paused}
          reducedMotion={reducedMotion}
        />
      </div>
      <div className="st-scrim st-scrim--linen" aria-hidden="true" />

      <div className="st-families__inner">
        <div className="st-families__head st-rise">
          <p className="st-eyebrow">{t(ST.familiesEyebrow)}</p>
          <h2 className="st-h2">{t(ST.familiesHeading)}</h2>
        </div>

        {invocation?.eldersBlessing && (
          <blockquote className="st-families__elders st-rise st-rise--d2">
            {t(invocation.eldersBlessing)}
          </blockquote>
        )}

        <div className="st-families__houses st-rise st-rise--d3">
          <div className="st-families__house">
            <p className="st-families__role">
              {t(ST.parentsOf)} · {t(partnerA.firstName)}
            </p>
            {partnerA.parents && (
              <p className="st-families__parents">{t(partnerA.parents)}</p>
            )}
            {partnerA.hometown && (
              <p className="st-families__city">{t(partnerA.hometown)}</p>
            )}
          </div>

          <div className="st-families__rule" aria-hidden="true" />

          <div className="st-families__house">
            <p className="st-families__role">
              {t(ST.parentsOf)} · {t(partnerB.firstName)}
            </p>
            {partnerB.parents && (
              <p className="st-families__parents">{t(partnerB.parents)}</p>
            )}
            {partnerB.hometown && (
              <p className="st-families__city">{t(partnerB.hometown)}</p>
            )}
          </div>
        </div>

        <p className="st-families__host">{t(config.copy.hostLine)}</p>
      </div>
    </article>
  );
}
