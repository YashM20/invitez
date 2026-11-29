/**
 * Colophon & Footer (P. 16) — Authentic print-magazine closing colophon with gifting note,
 * family sign-off, language toggle, visible photography/font/music credits, and return-to-cover.
 */
import { LangToggle, Reveal, langAttrs, useInvite } from "../core";
import { IS } from "./copy";

export interface ColophonProps {
  issueNumber: string;
  onJump: (id: string) => void;
}

export function Colophon({ issueNumber, onJump }: ColophonProps) {
  const { config, lang, t } = useInvite();

  return (
    <footer
      id="colophon"
      className="is-section is-section--obsidian is-section--deferred is-colophon"
      aria-label="Issue colophon"
    >
      <div className="is-wrap">
        <Reveal effect="fade">
          <div className="is-colophon__top">
            <div className="is-colophon__brand">
              <span className="is-mono is-countdown__eyebrow" {...langAttrs(lang)}>
                {t(IS.colophonEyebrow)} · {t(IS.issueLabel).toUpperCase()} {issueNumber}
              </span>
              <p className="is-colophon__masthead" {...langAttrs(lang)}>
                {t(config.partnerA.firstName)} {lang === "en" ? "&" : "एवं"}{" "}
                {t(config.partnerB.firstName)}
              </p>
              <p className="is-colophon__closing" {...langAttrs(lang)}>
                {t(config.copy.closingLine)}
              </p>
              <p className="is-colophon__sign" {...langAttrs(lang)}>
                {t(config.copy.signOff)}
              </p>
            </div>

            {config.gifting && (
              <div className="is-colophon__gifting">
                <span className="is-mono is-countdown__eyebrow" {...langAttrs(lang)}>
                  {t(IS.giftingTitle)}
                </span>
                <p className="is-colophon__note" {...langAttrs(lang)}>
                  {t(config.gifting)}
                </p>
              </div>
            )}
          </div>

          <div className="is-colophon__credits">
            <div className="is-colophon__credit-block">
              <span className="is-mono is-countdown__eyebrow" {...langAttrs(lang)}>
                {t(IS.creditsTitle)}
              </span>
              <p className="is-colophon__credit-text" {...langAttrs(lang)}>
                {t(IS.creditsText)}
              </p>
            </div>

            <div className="is-colophon__actions">
              <LangToggle>
                {({ available, setLang }) =>
                  available.length > 1 ? (
                    <div
                      className="is-lang-switch is-lang-switch--cover"
                      role="group"
                      aria-label="Language"
                    >
                      {available.map((code) => (
                        <button
                          key={code}
                          type="button"
                          className={code === lang ? "is-lang-btn is-active" : "is-lang-btn"}
                          aria-pressed={code === lang}
                          onClick={() => setLang(code)}
                          lang={code}
                          data-script={code === "en" ? undefined : "indic"}
                        >
                          {code === "en" ? "EN" : "हि"}
                        </button>
                      ))}
                    </div>
                  ) : null
                }
              </LangToggle>

              <button
                type="button"
                className="is-btn is-btn--dark-outline"
                onClick={() => onJump("cover")}
                {...langAttrs(lang)}
              >
                {t(IS.backToCover)}
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
