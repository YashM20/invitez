/**
 * Entrance & Signature Moment — "The Private Viewing Walk".
 * 1) Sunlit white-cube gallery wall with soft clerestory daylight and the ?g= Private Viewing Card
 *    alongside Plate I (hero lead photo, immediate LCP).
 * 2) Scroll-driven gallery corridor where Plates II & III glide smoothly onto the sunlit walls
 *    with museum-style plaques (compositor-only, powered by core useScrollProgress).
 */
import { useRef } from "react";
import { LoopZone, fill, langAttrs, useAudioGate, useInvite, useScrollProgress } from "../core";
import { GalleryPhoto } from "./assets";
import type { WalkPlate } from "./config";
import { AT } from "./copy";

function GalleryBay({ plate }: { plate: WalkPlate }) {
  const { t, lang } = useInvite();
  const bayRef = useRef<HTMLElement>(null);
  useScrollProgress(bayRef, { range: "cover", cssVar: "--walk" });

  const alignClass =
    plate.align === "right" ? "at-bay--right" : plate.align === "left" ? "at-bay--left" : "";
  const aspectClass = plate.aspect === "portrait" ? "at-bay--portrait" : "at-bay--landscape";

  return (
    <article
      ref={bayRef}
      className={`at-bay ${alignClass} ${aspectClass}`.trim()}
      data-plate={plate.id}
    >
      <div className="at-bay__work">
        <div className="at-bay__wash" aria-hidden="true" />
        <div className="at-frame">
          <div className="at-frame__inner">
            <GalleryPhoto
              name={plate.photo}
              sizes={
                plate.aspect === "portrait"
                  ? "(min-width: 900px) 520px, 90vw"
                  : "(min-width: 900px) 760px, 90vw"
              }
            />
          </div>
        </div>
      </div>

      <aside className="at-bay__plaque">
        <div className="at-plaque">
          <span className="at-plaque__bar" aria-hidden="true" />
          <p className="at-plaque__code">
            <span>{plate.catalogue}</span>
            <span>{plate.year}</span>
          </p>
          <h3 className="at-plaque__title" {...langAttrs(lang)}>
            {t(plate.title)}
          </h3>
          <p className="at-plaque__meta" {...langAttrs(lang)}>
            {t(plate.place)} · {t(plate.medium)}
          </p>
          <p className="at-plaque__caption" {...langAttrs(lang)}>
            {t(plate.caption)}
          </p>
        </div>
      </aside>
    </article>
  );
}

export function PrivateViewing({
  plates,
  year,
  showWalk = true,
}: {
  plates: WalkPlate[];
  year: string;
  showWalk?: boolean;
}) {
  const { config, guest, events, greeting, t, lang } = useInvite();
  const { opened, muted, open, toggleMute, hasMusic } = useAudioGate();

  const [leadPlate, ...corridorPlates] = plates;
  const aFirst = t(config.partnerA.firstName);
  const bFirst = t(config.partnerB.firstName);
  const dateText = config.dateLine ? t(config.dateLine) : "";
  const cityText = t(config.city);

  const seats = guest?.seats ?? config.rsvp.maxParty;
  const passText = seats === 1 ? t(AT.passesSingular) : fill(t(AT.passesPlural), { n: seats });
  const roomText =
    events.length === 1 ? t(AT.roomsSingular) : fill(t(AT.roomsPlural), { n: events.length });
  const isPlaying = opened && !muted;

  return (
    <>
      <section className="at-entrance" aria-label="Private Viewing Entrance">
        <LoopZone>
          <div className="at-skylight" aria-hidden="true" />
          <div className="at-rail" aria-hidden="true" />
        </LoopZone>

        <div className="at-container">
          <div className="at-entrance__grid">
            {/* Private Viewing Invitation Card for the ?g= family */}
            <div className="at-pv-card">
              <LoopZone>
                <div className="at-pv-sheen" aria-hidden="true" />
              </LoopZone>

              {config.invocation?.text && (
                <p className="at-invocation" {...langAttrs(lang)}>
                  {t(config.invocation.text)}
                </p>
              )}

              <div className="at-pv-card__kicker" {...langAttrs(lang)}>
                <span>{t(AT.exhibitionTag)}</span>
                <span className="at-pv-card__year">{year}</span>
              </div>

              <h1 className="at-pv-card__names" {...langAttrs(lang)}>
                {aFirst}
                <span className="at-pv-card__amp" aria-hidden="true">
                  &amp;
                </span>
                {bFirst}
              </h1>

              <div className="at-pv-card__meta at-intro-1" {...langAttrs(lang)}>
                {dateText && <span>{dateText}</span>}
                {dateText && cityText && <span className="at-pv-card__dot" aria-hidden="true" />}
                {cityText && <span>{cityText}</span>}
              </div>

              <div className="at-admit at-intro-2">
                <p className="at-admit__label" {...langAttrs(lang)}>
                  {t(AT.admitLabel)}
                </p>
                <p className="at-admit__guest" {...langAttrs(lang)}>
                  {greeting}
                </p>
                <div className="at-admit__badges" {...langAttrs(lang)}>
                  <span>{passText}</span>
                  <span aria-hidden="true">·</span>
                  <span>{roomText}</span>
                  {guest?.saparivar && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{t(AT.saparivarNote)}</span>
                    </>
                  )}
                </div>
              </div>

              <div className="at-pv-card__actions at-intro-3">
                <a className="at-btn at-btn--primary" href="#gallery-walk" {...langAttrs(lang)}>
                  {t(AT.enterCta)}
                </a>
                {hasMusic && (
                  <button
                    type="button"
                    className="at-btn at-btn--ghost"
                    onClick={() => {
                      if (!opened) open();
                      else toggleMute();
                    }}
                    aria-pressed={isPlaying}
                    {...langAttrs(lang)}
                  >
                    {t(isPlaying ? AT.soundOn : AT.listenScore)}
                  </button>
                )}
              </div>
            </div>

            {/* Lead Plate I hung directly on the sunlit entrance wall */}
            {leadPlate && (
              <figure className="at-lead-hang" style={{ margin: 0 }}>
                <LoopZone>
                  <div className="at-tracklight" aria-hidden="true" />
                </LoopZone>
                <div className="at-lead-hang__frame">
                  <LoopZone>
                    <div className="at-frame">
                      <div className="at-frame__inner at-ken-burns">
                        <GalleryPhoto
                          name={leadPlate.photo}
                          priority
                          sizes="(min-width: 1024px) 620px, 92vw"
                        />
                      </div>
                    </div>
                  </LoopZone>
                </div>

                <figcaption className="at-lead-hang__plaque">
                  <div className="at-lead-hang__plaque-main">
                    <p className="at-plaque__code">
                      <span>{leadPlate.catalogue}</span>
                      <span>{leadPlate.year}</span>
                    </p>
                    <p className="at-plaque__title" {...langAttrs(lang)}>
                      {t(leadPlate.title)}
                    </p>
                    <p className="at-plaque__meta" {...langAttrs(lang)}>
                      {t(leadPlate.place)} · {t(leadPlate.medium)}
                    </p>
                    <p className="at-plaque__caption" {...langAttrs(lang)}>
                      {t(leadPlate.caption)}
                    </p>
                  </div>

                  <LoopZone>
                    <a className="at-walk-cue" href="#gallery-walk" {...langAttrs(lang)}>
                      <span className="at-walk-cue__line" aria-hidden="true" />
                      <span>{t(AT.walkEyebrow)}</span>
                    </a>
                  </LoopZone>
                </figcaption>
              </figure>
            )}
          </div>
        </div>
      </section>

      {/* Scroll-driven Private Viewing Walk — Plates II & III gliding onto sunlit walls */}
      {showWalk && (
        <section className="at-walk" id="gallery-walk" aria-labelledby="at-walk-heading">
          <div className="at-container">
            <div className="at-walk__header">
              <div>
                <p className="at-eyebrow" {...langAttrs(lang)}>
                  {t(AT.walkEyebrow)}
                </p>
                <h2 className="at-h2" id="at-walk-heading" {...langAttrs(lang)}>
                  {aFirst} &amp; {bFirst}
                </h2>
              </div>
              <p className="at-walk__count">
                01 — 0{plates.length} · {year}
              </p>
            </div>

            <div className="at-walk__corridor">
              {corridorPlates.map((plate) => (
                <GalleryBay key={plate.id} plate={plate} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
