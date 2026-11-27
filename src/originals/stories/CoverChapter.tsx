/**
 * Chapter 0 · Cover / Audio Gate.
 * Full-bleed vertical hero portrait with immediate LCP paint (no opacity delay),
 * optional sacred invocation at top safe-area, monumental couple names, dates & city,
 * "Open Invitation" CTA (unlocking optional ambient score + advancing into the story),
 * and the prominent human-worded "Prefer a simple page?" link for elders.
 */
import { langAttrs, useInvite } from "../core";
import { StoryPhoto } from "./assets";
import { invocationText, ST } from "./copy";

export interface CoverChapterProps {
  photo: string;
  opened: boolean;
  onOpen: () => void;
  onEnterOnePage: () => void;
}

export function CoverChapter({ photo, opened, onOpen, onEnterOnePage }: CoverChapterProps) {
  const { config, lang, t, greeting, guest } = useInvite();
  const inv = config.invocation;
  const showInvocation = inv && inv.symbol !== "none" && inv.text;

  return (
    <article className="st-chapter st-cover" aria-label={t(ST.chCover)} {...langAttrs(lang)}>
      <div className="st-media">
        <StoryPhoto
          name={photo}
          priority
          sizes="(min-width: 768px) 520px, 100vw"
          className="st-media-img st-ken-burns"
        />
      </div>
      <div className="st-scrim st-scrim--cover" aria-hidden="true" />

      <div className="st-cover__inner">
        <header className="st-cover__top">
          {showInvocation && inv.text && (
            <p className="st-invocation">{invocationText(t(inv.text))}</p>
          )}
          <p className="st-eyebrow">{guest ? greeting : t(ST.weddingOf)}</p>
        </header>

        <div className="st-cover__bottom">
          <h1 className="st-cover__names">
            <span className="st-cover__name">{t(config.partnerA.firstName)}</span>
            <span className="st-cover__amp" aria-hidden="true">
              &amp;
            </span>
            <span className="st-cover__name">{t(config.partnerB.firstName)}</span>
          </h1>

          <p className="st-cover__meta">
            <span>{config.dateLine ? t(config.dateLine) : ""}</span>
            <span className="st-dot" aria-hidden="true">
              ·
            </span>
            <span>{t(config.city)}</span>
          </p>

          <div className="st-cover__actions" data-interactive="true">
            <button type="button" className="st-btn st-btn--primary st-cover__cta" onClick={onOpen}>
              <span>{t(ST.openInvitation)}</span>
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path
                  d="M3.5 8h9m0 0-3.5-3.5M12.5 8 9 11.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </button>

            <button type="button" className="st-cover__elder" onClick={onEnterOnePage}>
              {t(ST.elderLink)}
            </button>
          </div>

          {opened && <p className="st-cover__hint">{t(ST.tapContinue)}</p>}
        </div>
      </div>
    </article>
  );
}
