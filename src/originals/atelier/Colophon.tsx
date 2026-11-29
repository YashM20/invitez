/**
 * Colophon & Footer — Family sign-off, warm gifting note, visible credits, and language switch.
 */
import { LANG_NAMES, LangToggle, Reveal, langAttrs, useInvite, type Lang } from "../core";
import { AT } from "./copy";

const SHORT_LANG: Partial<Record<Lang, string>> = { en: "EN", hi: "हि", mr: "मर" };

export function Colophon({ year }: { year: string }) {
  const { config, t, lang } = useInvite();

  return (
    <footer className="at-footer" id="colophon">
      <div className="at-container">
        <Reveal effect="fade" mode="once">
          <div className="at-footer__top">
            <div>
              <p className="at-footer__signoff" {...langAttrs(lang)}>
                {t(config.copy.signOff)}
              </p>
              <p className="at-footer__closing" {...langAttrs(lang)}>
                {t(config.copy.closingLine)}
              </p>
            </div>

            {config.gifting && (
              <div className="at-footer__gifting">
                <p className="at-info-card__label" {...langAttrs(lang)}>
                  {t(AT.giftingEyebrow)}
                </p>
                <p className="at-info-card__text" style={{ marginTop: 8 }} {...langAttrs(lang)}>
                  {t(config.gifting)}
                </p>
              </div>
            )}
          </div>

          <div className="at-footer__bottom">
            <p className="at-footer__credits-title" {...langAttrs(lang)}>
              {t(AT.creditsHeading)}
            </p>
            <p className="at-footer__credits" {...langAttrs(lang)}>
              {t(AT.creditsBody)}
            </p>

            <div className="at-footer__seal">
              <span>
                ATELIER · {config.monogram} · {year}
              </span>

              <LangToggle>
                {({ lang: activeLang, available, setLang }) => (
                  <div className="at-lang-group" role="group" aria-label={t(AT.language)}>
                    {available.map((code) => (
                      <button
                        key={code}
                        type="button"
                        className={code === activeLang ? "at-lang-btn is-active" : "at-lang-btn"}
                        aria-pressed={code === activeLang}
                        aria-label={LANG_NAMES[code]}
                        onClick={() => setLang(code)}
                        {...langAttrs(code)}
                      >
                        {SHORT_LANG[code] ?? code.toUpperCase()}
                      </button>
                    ))}
                  </div>
                )}
              </LangToggle>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
