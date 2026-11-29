/**
 * In This Issue — Editorial Table of Contents spread on warm uncoated cotton paper.
 * Strictly filtered by the `?g=` guest's invited events.
 */
import { useMemo } from "react";
import { Reveal, describeEvent, fill, langAttrs, useInvite } from "../core";
import { IssuePhoto } from "./assets";
import { IS } from "./copy";

export interface ContentsProps {
  tocPhoto: string;
  issueNumber: string;
  onJump: (id: string) => void;
}

export function Contents({ tocPhoto, issueNumber, onJump }: ContentsProps) {
  const { config, events, greeting, lang, t } = useInvite();

  const views = useMemo(
    () => events.map((ev) => describeEvent(config, ev, lang)),
    [config, events, lang],
  );

  const reservedText =
    views.length === 1 ? t(IS.reservedSingle) : fill(t(IS.reservedPlural), { n: views.length });

  const invocationText =
    config.invocation && config.invocation.symbol !== "none" && config.invocation.text
      ? t(config.invocation.text)
      : null;

  return (
    <section id="contents" className="is-section is-contents" aria-labelledby="contents-heading">
      <div className="is-wrap">
        {/* Optional quiet sacred invocation — always on clean paper, never over photos */}
        {invocationText && (
          <Reveal effect="fade">
            <p className="is-invocation" {...langAttrs(lang)}>
              {invocationText}
            </p>
          </Reveal>
        )}

        {/* Section Folio Header */}
        <Reveal effect="rise">
          <div className="is-spread-head">
            <div className="is-spread-head__meta">
              <span className="is-mono is-eyebrow" {...langAttrs(lang)}>
                {t(IS.contentsEyebrow)}
              </span>
              <span className="is-mono is-folio-tag">
                {t(IS.issueLabel).toUpperCase()} {issueNumber} · {t(IS.pagePrefix)} 01
              </span>
            </div>
            <h2 id="contents-heading" className="is-display-lg" {...langAttrs(lang)}>
              {t(IS.inThisIssue)}
            </h2>
          </div>
        </Reveal>

        {/* Two-Column Cereal / System Contents Spread */}
        <div className="is-contents__grid">
          {/* Left Column: Framed Editorial Plate + Editors' Welcome Letter */}
          <Reveal effect="clip" className="is-contents__lead">
            <figure className="is-plate">
              <div className="is-plate__frame is-plate__frame--4x3">
                <IssuePhoto
                  name={tocPhoto}
                  sizes="(min-width: 1024px) 44vw, 100vw"
                  className="is-plate__img"
                />
              </div>
              <figcaption className="is-plate__cap">
                <span className="is-mono">FIG. 01</span>
                <span {...langAttrs(lang)}>
                  {t(config.partnerA.firstName)} &amp; {t(config.partnerB.firstName)} ·{" "}
                  {t(config.city)}
                </span>
              </figcaption>
            </figure>

            <div className="is-editors-letter">
              <div className="is-editors-letter__head">
                <span className="is-mono is-eyebrow" {...langAttrs(lang)}>
                  {t(IS.editorsNote)}
                </span>
                <span className="is-contents__badge" {...langAttrs(lang)}>
                  {reservedText}
                </span>
              </div>
              <p className="is-editors-letter__greeting" {...langAttrs(lang)}>
                {greeting},
              </p>
              <p className="is-body" {...langAttrs(lang)}>
                {t(config.copy.hostLine)} — {t(config.copy.requestLine)}
              </p>
              <p className="is-editors-letter__sign" {...langAttrs(lang)}>
                — {t(config.copy.signOff)}
              </p>
            </div>
          </Reveal>

          {/* Right Column: Numbered Interactive Contents Ledger */}
          <Reveal effect="rise" className="is-contents__index">
            <ol className="is-toc">
              <li className="is-toc__item">
                <button type="button" className="is-toc__btn" onClick={() => onJump("story")}>
                  <span className="is-mono is-toc__pg">{t(IS.pagePrefix)} 02</span>
                  <span className="is-toc__body">
                    <span className="is-toc__title" {...langAttrs(lang)}>
                      {t(IS.secStory)}
                    </span>
                    <span className="is-toc__sub" {...langAttrs(lang)}>
                      {t(IS.secStorySub)}
                    </span>
                  </span>
                  <span className="is-toc__arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              </li>

              <li className="is-toc__item">
                <button type="button" className="is-toc__btn" onClick={() => onJump("interviews")}>
                  <span className="is-mono is-toc__pg">{t(IS.pagePrefix)} 04</span>
                  <span className="is-toc__body">
                    <span className="is-toc__title" {...langAttrs(lang)}>
                      {t(IS.secInterviews)}
                    </span>
                    <span className="is-toc__sub" {...langAttrs(lang)}>
                      {t(IS.secInterviewsSub)}
                    </span>
                  </span>
                  <span className="is-toc__arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              </li>

              {/* Dynamic Guest-Scoped Schedule Block */}
              <li className="is-toc__item is-toc__item--features">
                <button type="button" className="is-toc__btn" onClick={() => onJump("schedule")}>
                  <span className="is-mono is-toc__pg">{t(IS.pagePrefix)} 06</span>
                  <span className="is-toc__body">
                    <span className="is-toc__title" {...langAttrs(lang)}>
                      {t(IS.secSchedule)}
                    </span>
                    <span className="is-toc__sub" {...langAttrs(lang)}>
                      {t(IS.secScheduleSub)}
                    </span>
                  </span>
                  <span className="is-toc__arrow" aria-hidden="true">
                    →
                  </span>
                </button>

                <ul className="is-toc__events" aria-label="Invited celebrations">
                  {views.map((view, idx) => (
                    <li key={view.event.id} className="is-toc__event">
                      <button
                        type="button"
                        className="is-toc__event-btn"
                        onClick={() => onJump(`event-${view.event.id}`)}
                      >
                        <span className="is-mono is-toc__event-no">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="is-toc__event-name" {...langAttrs(lang)}>
                          {view.title}
                        </span>
                        <span className="is-mono is-toc__event-meta" {...langAttrs(lang)}>
                          {view.dayLabel.split(",")[0]} · {view.timeLabel.split("–")[0].trim()}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </li>

              <li className="is-toc__item">
                <button type="button" className="is-toc__btn" onClick={() => onJump("countdown")}>
                  <span className="is-mono is-toc__pg">{t(IS.pagePrefix)} 10</span>
                  <span className="is-toc__body">
                    <span className="is-toc__title" {...langAttrs(lang)}>
                      {t(IS.secCountdown)}
                    </span>
                    <span className="is-toc__sub" {...langAttrs(lang)}>
                      {config.dateLine ? t(config.dateLine) : "19 – 21 February 2027"}
                    </span>
                  </span>
                  <span className="is-toc__arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              </li>

              <li className="is-toc__item">
                <button type="button" className="is-toc__btn" onClick={() => onJump("travel")}>
                  <span className="is-mono is-toc__pg">{t(IS.pagePrefix)} 11</span>
                  <span className="is-toc__body">
                    <span className="is-toc__title" {...langAttrs(lang)}>
                      {t(IS.secTravel)}
                    </span>
                    <span className="is-toc__sub" {...langAttrs(lang)}>
                      {t(IS.secTravelSub)}
                    </span>
                  </span>
                  <span className="is-toc__arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              </li>

              <li className="is-toc__item">
                <button type="button" className="is-toc__btn" onClick={() => onJump("gallery")}>
                  <span className="is-mono is-toc__pg">{t(IS.pagePrefix)} 12</span>
                  <span className="is-toc__body">
                    <span className="is-toc__title" {...langAttrs(lang)}>
                      {t(IS.secGallery)}
                    </span>
                    <span className="is-toc__sub" {...langAttrs(lang)}>
                      {t(IS.secGallerySub)}
                    </span>
                  </span>
                  <span className="is-toc__arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              </li>

              <li className="is-toc__item is-toc__item--rsvp">
                <button type="button" className="is-toc__btn" onClick={() => onJump("rsvp")}>
                  <span className="is-mono is-toc__pg">{t(IS.pagePrefix)} 14</span>
                  <span className="is-toc__body">
                    <span className="is-toc__title" {...langAttrs(lang)}>
                      {t(IS.secRsvp)}
                    </span>
                    <span className="is-toc__sub" {...langAttrs(lang)}>
                      {t(IS.secRsvpSub)}
                    </span>
                  </span>
                  <span className="is-toc__arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              </li>
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
