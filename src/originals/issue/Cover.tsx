/**
 * Cover — The Contemporary Magazine Cover & Signature Moment ("Cover-to-Contents Fold").
 *
 * 6 depth bands (back to front):
 * 1. Archival obsidian folio backdrop & outer hairline frame
 * 2. Slow-breathing full-bleed lead photograph (`05-old-city-lane`, unique to Issue)
 * 3. Precision top/bottom reading scrims (unobstructed center for faces)
 * 4. Hairline vertical magazine spine crease & fold shadow
 * 5. Masthead, top folio, personal ?g= edition stamp, cover lines, barcode & Open Issue CTA
 * 6. Fine archival print sheen overlay
 *
 * Clicking "Open Issue" triggers a compositor-only 3D magazine cover turn (`rotateY` + spine
 * shadow) into "In This Issue" and unlocks optional acoustic audio. Scrolling naturally also
 * progressively folds the cover along the spine via core's `useScrollProgress`.
 */
import { useRef } from "react";
import {
  LangToggle,
  LoopZone,
  langAttrs,
  useAudioGate,
  useInvite,
  useScrollProgress,
} from "../core";
import { IssuePhoto } from "./assets";
import { IS } from "./copy";

export interface CoverProps {
  photo: string;
  issueNumber: string;
  folding: boolean;
  onOpenIssue: () => void;
}

export function Cover({ photo, issueNumber, folding, onOpenIssue }: CoverProps) {
  const { config, events, greeting, lang, t } = useInvite();
  const { opened, open, muted, toggleMute, hasMusic } = useAudioGate();
  const stageRef = useRef<HTMLElement>(null);

  useScrollProgress(stageRef, { cssVar: "--cover-p", range: "cover" });

  const handleSound = () => {
    if (!opened) open();
    else toggleMute();
  };

  const soundActive = opened && !muted;
  const eventCountLabel =
    events.length === 1
      ? `1 ${t(IS.celebrationSingle)}`
      : `${events.length} ${t(IS.celebrationsWord)}`;

  return (
    <section
      id="cover"
      ref={stageRef}
      className={folding ? "is-cover is-folding" : "is-cover"}
      aria-label={`${t(config.partnerA.firstName)} & ${t(config.partnerB.firstName)} — ${t(IS.weddingIssue)}`}
    >
      {/* 3D page-turn leaf (compositor-only transform & opacity) */}
      <div className="is-cover__leaf">
        {/* Band 1 & 2: Full-bleed lead portrait with slow breathing drift */}
        <LoopZone className="is-cover__media">
          <IssuePhoto
            name={photo}
            priority
            sizes="100vw"
            className="is-cover__img"
            pictureClassName="is-cover__picture"
          />
        </LoopZone>

        {/* Band 3: Precision top/bottom scrims preserving warm center skin tones */}
        <div className="is-cover__scrim" aria-hidden="true" />

        {/* Band 4: Magazine center spine crease & animated light sheen */}
        <LoopZone className="is-cover__spine" aria-hidden="true">
          <span className="is-cover__spine-rule" />
          <span className="is-cover__spine-sheen" />
        </LoopZone>

        {/* Band 5: Editorial cover grid — top folio, monumental masthead, flanking cover lines */}
        <div className="is-cover__frame">
          {/* Top folio strip */}
          <div className="is-cover__top-bar">
            <div className="is-cover__folio-meta">
              <span className="is-mono">
                {t(IS.issueLabel).toUpperCase()} {issueNumber}
              </span>
              <span className="is-cover__dot is-hide-sm" aria-hidden="true">
                ·
              </span>
              <span className="is-mono" {...langAttrs(lang)}>
                {config.dateLine ? t(config.dateLine) : "19 – 21 FEB 2027"}
              </span>
              <span className="is-cover__dot is-hide-sm" aria-hidden="true">
                ·
              </span>
              <span className="is-mono is-hide-sm" {...langAttrs(lang)}>
                {t(config.city)}
              </span>
            </div>

            <div className="is-cover__top-controls">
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

              {hasMusic && (
                <button
                  type="button"
                  className={
                    soundActive
                      ? "is-sound-pill is-sound-pill--cover is-playing"
                      : "is-sound-pill is-sound-pill--cover"
                  }
                  aria-pressed={soundActive}
                  aria-label={t(soundActive ? IS.soundOn : IS.soundOff)}
                  onClick={handleSound}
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

          <div className="is-cover__rule" aria-hidden="true" />

          {/* Monumental Vogue/Kinfolk Masthead — painted immediately for LCP */}
          <div className="is-cover__masthead-wrap">
            <p className="is-cover__kicker" {...langAttrs(lang)}>
              {t(IS.weddingIssue)}
            </p>
            <h1 className="is-cover__masthead" {...langAttrs(lang)}>
              <span>{t(config.partnerA.firstName)}</span>
              <em className="is-cover__amp" aria-hidden="true">
                {lang === "en" ? "&" : "एवं"}
              </em>
              <span>{t(config.partnerB.firstName)}</span>
            </h1>
          </div>

          {/* Unobstructed portrait breathing space in center */}
          <div className="is-cover__spacer" aria-hidden="true" />

          {/* Bottom editorial cover lines & Open Issue fold CTA */}
          <div className="is-cover__bottom">
            {/* Left cover lines */}
            <div className="is-cover__col is-cover__col--left">
              <div className="is-cover__edition-pill">
                <span className="is-mono is-cover__edition-tag" {...langAttrs(lang)}>
                  {t(IS.personalEdition)}
                </span>
                <p className="is-cover__greeting" {...langAttrs(lang)}>
                  {greeting}
                </p>
              </div>

              <ul className="is-cover__lines" aria-label="Inside highlights">
                <li className="is-cover__line">
                  <span className="is-mono is-cover__pg">{t(IS.pagePrefix)} 02</span>
                  <div>
                    <strong {...langAttrs(lang)}>{t(IS.coverLineStoryTitle)}</strong>
                    <span {...langAttrs(lang)}>{t(IS.coverLineStorySub)}</span>
                  </div>
                </li>
                <li className="is-cover__line">
                  <span className="is-mono is-cover__pg">{t(IS.pagePrefix)} 04</span>
                  <div>
                    <strong {...langAttrs(lang)}>{t(IS.coverLineFamiliesTitle)}</strong>
                    <span {...langAttrs(lang)}>{t(IS.coverLineFamiliesSub)}</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Center Open Issue CTA */}
            <div className="is-cover__cta-col">
              <button type="button" className="is-cover__cta" onClick={onOpenIssue}>
                <span {...langAttrs(lang)}>{t(IS.openIssue)}</span>
                <LoopZone className="is-cover__cta-arrow" aria-hidden="true">
                  <span>→</span>
                </LoopZone>
              </button>
              <p className="is-cover__hint" {...langAttrs(lang)}>
                {t(IS.turnHint)}
              </p>
            </div>

            {/* Right cover lines & minimalist barcode stamp */}
            <div className="is-cover__col is-cover__col--right">
              <ul className="is-cover__lines is-cover__lines--right" aria-label="Schedule and RSVP">
                <li className="is-cover__line">
                  <span className="is-mono is-cover__pg">{t(IS.pagePrefix)} 06</span>
                  <div>
                    <strong {...langAttrs(lang)}>{t(IS.coverLineWeekendTitle)}</strong>
                    <span {...langAttrs(lang)}>{eventCountLabel}</span>
                  </div>
                </li>
                <li className="is-cover__line">
                  <span className="is-mono is-cover__pg">{t(IS.pagePrefix)} 14</span>
                  <div>
                    <strong {...langAttrs(lang)}>{t(IS.coverLineRsvpTitle)}</strong>
                    <span {...langAttrs(lang)}>{t(IS.coverLineRsvpSub)}</span>
                  </div>
                </li>
              </ul>

              {/* Crisp SVG print barcode & ISSN */}
              <div className="is-cover__barcode" aria-hidden="true">
                <svg viewBox="0 0 84 26" width="84" height="26" fill="currentColor">
                  <rect x="0" y="0" width="2" height="26" />
                  <rect x="4" y="0" width="1" height="26" />
                  <rect x="7" y="0" width="3" height="26" />
                  <rect x="13" y="0" width="1" height="26" />
                  <rect x="16" y="0" width="2" height="26" />
                  <rect x="21" y="0" width="4" height="26" />
                  <rect x="27" y="0" width="1" height="26" />
                  <rect x="30" y="0" width="2" height="26" />
                  <rect x="35" y="0" width="1" height="26" />
                  <rect x="38" y="0" width="3" height="26" />
                  <rect x="44" y="0" width="1" height="26" />
                  <rect x="47" y="0" width="2" height="26" />
                  <rect x="52" y="0" width="3" height="26" />
                  <rect x="57" y="0" width="1" height="26" />
                  <rect x="61" y="0" width="2" height="26" />
                  <rect x="66" y="0" width="4" height="26" />
                  <rect x="72" y="0" width="1" height="26" />
                  <rect x="76" y="0" width="2" height="26" />
                  <rect x="81" y="0" width="3" height="26" />
                </svg>
                <span className="is-mono">ISSN 2027 · 0219 · UDR</span>
              </div>
            </div>
          </div>
        </div>

        {/* Band 6: Subtle archival paper texture sheen */}
        <div className="is-cover__grain" aria-hidden="true" />
      </div>

      {/* Folding shadow revealed cleanly beneath the turning cover */}
      <div className="is-cover__under-shadow" aria-hidden="true" />
    </section>
  );
}
