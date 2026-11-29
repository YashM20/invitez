/**
 * Sticky minimalist gallery navigation bar: exhibition mark, room anchors,
 * EN / हि language toggle, and opt-in gallery score control.
 */
import {
  LANG_NAMES,
  LangToggle,
  LoopZone,
  langAttrs,
  useAudioGate,
  useInvite,
  type Lang,
} from "../core";
import { AT } from "./copy";

const SHORT_LANG: Partial<Record<Lang, string>> = { en: "EN", hi: "हि", mr: "मर" };

export function GalleryHeader({ year }: { year: string }) {
  const { config, t, lang } = useInvite();
  const { opened, muted, open, toggleMute, hasMusic } = useAudioGate();
  const aFirst = t(config.partnerA.firstName);
  const bFirst = t(config.partnerB.firstName);
  const isPlaying = opened && !muted;

  const handleSound = () => {
    if (!opened) open();
    else toggleMute();
  };

  return (
    <header className="at-header">
      <div className="at-header__inner">
        <button
          type="button"
          className="at-header__brand"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label={`${config.monogram} — ${aFirst} & ${bFirst}`}
          title={`${aFirst} & ${bFirst}`}
        >
          <span className="at-header__mark" {...langAttrs(lang)}>
            {config.monogram}
          </span>
          <span className="at-header__tag">ATELIER · {year}</span>
        </button>

        <nav className="at-header__nav" aria-label="Exhibition sections">
          <a className="at-header__link" href="#exhibition-rooms" {...langAttrs(lang)}>
            {t(AT.navRooms)}
          </a>
          <a className="at-header__link" href="#permanent-collection" {...langAttrs(lang)}>
            {t(AT.navGallery)}
          </a>
          <a className="at-header__link" href="#guest-book" {...langAttrs(lang)}>
            {t(AT.navGuestBook)}
          </a>
        </nav>

        <div className="at-header__tools">
          <LangToggle>
            {({ lang: activeLang, available, setLang }) => (
              <div className="at-lang-group" role="group" aria-label={t(AT.language)}>
                {available.map((code) => (
                  <button
                    key={code}
                    type="button"
                    className={code === activeLang ? "at-lang-btn is-active" : "at-lang-btn"}
                    aria-pressed={code === activeLang}
                    title={LANG_NAMES[code]}
                    onClick={() => setLang(code)}
                    {...langAttrs(code)}
                  >
                    {SHORT_LANG[code] ?? code.toUpperCase()}
                  </button>
                ))}
              </div>
            )}
          </LangToggle>

          {hasMusic && (
            <LoopZone>
              <button
                type="button"
                className="at-sound-btn"
                aria-pressed={isPlaying}
                aria-label={t(isPlaying ? AT.mute : AT.unmute)}
                onClick={handleSound}
              >
                <span className="at-eq" data-on={isPlaying ? "" : undefined} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="at-sound-btn__label" {...langAttrs(lang)}>
                  {t(isPlaying ? AT.soundOn : AT.soundOff)}
                </span>
              </button>
            </LoopZone>
          )}

          <a className="at-rsvp-pill" href="#guest-book" {...langAttrs(lang)}>
            {t(AT.navGuestBook)}
          </a>
        </div>
      </div>
    </header>
  );
}
