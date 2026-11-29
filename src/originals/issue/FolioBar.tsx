/**
 * Pinned editorial folio bar that glides smoothly into view once the reader passes the cover.
 * Compositor-only transform + opacity transition.
 */
import { LangToggle, LoopZone, langAttrs, useAudioGate, useInvite } from "../core";
import { IS } from "./copy";

export interface FolioBarProps {
  visible: boolean;
  issueNumber: string;
  activeSection: string;
  onJump: (id: string) => void;
}

export function FolioBar({ visible, issueNumber, activeSection, onJump }: FolioBarProps) {
  const { config, lang, t } = useInvite();
  const { opened, open, muted, toggleMute, hasMusic } = useAudioGate();

  const handleSound = () => {
    if (!opened) open();
    else toggleMute();
  };

  const soundActive = opened && !muted;

  return (
    <header
      className={visible ? "is-folio-bar is-visible" : "is-folio-bar"}
      aria-label="Issue navigation"
      aria-hidden={!visible}
    >
      <div className="is-folio-bar__inner">
        <button
          type="button"
          className="is-folio-bar__brand"
          onClick={() => onJump("cover")}
          tabIndex={visible ? 0 : -1}
        >
          <LoopZone className="is-folio-bar__dot-wrap" aria-hidden="true">
            <span className="is-folio-bar__dot" />
          </LoopZone>
          <span className="is-mono is-folio-bar__num">
            {t(IS.issueLabel)} {issueNumber}
          </span>
          <span className="is-folio-bar__sep" aria-hidden="true">
            /
          </span>
          <span className="is-folio-bar__names" {...langAttrs(lang)}>
            {t(config.partnerA.firstName)} {lang === "en" ? "&" : "एवं"}{" "}
            {t(config.partnerB.firstName)}
          </span>
        </button>

        <nav className="is-folio-bar__nav" aria-label="Issue sections">
          {(
            [
              ["contents", IS.folioContents],
              ["schedule", IS.folioSchedule],
              ["rsvp", IS.folioRsvp],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              tabIndex={visible ? 0 : -1}
              className={
                activeSection === id
                  ? "is-folio-bar__link is-current"
                  : id === "rsvp"
                    ? "is-folio-bar__link is-folio-bar__link--accent"
                    : "is-folio-bar__link"
              }
              onClick={() => onJump(id)}
              {...langAttrs(lang)}
            >
              {t(label)}
            </button>
          ))}
        </nav>

        <div className="is-folio-bar__controls">
          <LangToggle>
            {({ available, setLang }) =>
              available.length > 1 ? (
                <div className="is-lang-switch" role="group" aria-label="Language">
                  {available.map((code) => (
                    <button
                      key={code}
                      type="button"
                      tabIndex={visible ? 0 : -1}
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

          {hasMusic && (
            <button
              type="button"
              tabIndex={visible ? 0 : -1}
              className={soundActive ? "is-sound-pill is-playing" : "is-sound-pill"}
              aria-pressed={soundActive}
              onClick={handleSound}
              aria-label={t(soundActive ? IS.soundOn : IS.soundOff)}
            >
              <LoopZone className="is-eq" aria-hidden="true">
                <span className="is-eq__bar" />
                <span className="is-eq__bar" />
                <span className="is-eq__bar" />
              </LoopZone>
              <span className="is-sound-pill__label" {...langAttrs(lang)}>
                {t(soundActive ? IS.soundOn : IS.soundOff)}
              </span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
