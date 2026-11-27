/**
 * Section 2 · The Illumination (Hero & Signature Moment).
 *
 * Six depth bands, back to front:
 *   1. Deep Banarasi emerald-obsidian silk field + CC0 Poly Haven silk-weave + geometric buti + sheen
 *   2. Velvet pine radial candlelight aura (breathing gently)
 *   3. Low-key candlelit couple portrait framed high so both faces shine cleanly above the title
 *   4. Floating zari gold-dust motes (compositor-only, paused off-screen in LoopZone)
 *   5. The Spoken Thread: opening liquid-gold pulse + live acoustic gold filament + timed captions
 *   6. Monumental gold-foil couple names (promotes Devanagari primary when lang === "hi"!), dates,
 *      city, and a clean segmented scroll-down golden thread below the cue label.
 */
import { useEffect, useState } from "react";
import { formatDateSpan, langAttrs, LoopZone, useInvite } from "../core";
import { getVoiceClip, Photo } from "./assets";
import { VC } from "./copy";
import { AcousticFilament } from "./Filament";
import { useVachanAudio } from "./sound";

const DUST_MOTES = [
  { x: 14, y: 78, size: 2.5, delay: 0, dur: 15 },
  { x: 26, y: 84, size: 1.8, delay: 3.4, dur: 18 },
  { x: 38, y: 72, size: 2.2, delay: 1.8, dur: 14 },
  { x: 64, y: 82, size: 2.0, delay: 4.5, dur: 17 },
  { x: 77, y: 74, size: 2.6, delay: 2.2, dur: 16 },
  { x: 88, y: 80, size: 1.8, delay: 6.1, dur: 19 },
] as const;

function formatInvocation(raw: string): string {
  return raw.replace(/\|\|/g, "॥");
}

export interface HeroProps {
  photo: string;
  elderMode: boolean;
}

export function Hero({ photo, elderMode }: HeroProps) {
  const { config, t, lang, events, greeting } = useInvite();
  const { opened, muted, playback, toggleClip, seekCue } = useVachanAudio();
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (!opened) return;
    const id = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(id);
  }, [opened]);

  const a = config.partnerA;
  const b = config.partnerB;
  const isHindi = lang === "hi";
  const dateLine = config.dateLine ? t(config.dateLine) : formatDateSpan(config, events, lang);
  const clip = getVoiceClip(isHindi ? "vow-hi" : "vow-en");

  const isVowActive = playback?.kind === "vow";
  const isVowPlaying = Boolean(isVowActive && playback?.playing);
  const activeCue = isVowActive ? playback?.activeCue : null;
  const activeCueIdx = isVowActive ? (playback?.cueIndex ?? -1) : -1;
  const shownCue = activeCue ?? clip.cues[0];

  return (
    <section
      id="vc-hero"
      className="vc-hero"
      data-entered={entered ? "" : undefined}
      aria-labelledby="vc-hero-title"
    >
      <LoopZone className="vc-hero__stage">
        {/* Band 1: Banarasi emerald-obsidian silk + CC0 weave + subtle buti + drifting sheen */}
        <div className="vc-hero__silk-bg" aria-hidden="true">
          <div className="vc-silk-weave" />
          <div className="vc-silk-buti" />
          <div className="vc-silk-sheen" />
        </div>

        {/* Band 2: Warm candlelit radial aura */}
        <div className="vc-hero__aura" aria-hidden="true" />

        {/* Band 3: Luminous candlelit couple portrait (Gate already preloads it; avoid double decode before open) */}
        <div className="vc-hero__portrait-wrap" aria-hidden="true">
          <div className="vc-hero__portrait-frame">
            {opened && (
              <Photo
                name={photo}
                priority
                sizes="100vw"
                className="vc-hero__portrait-img"
                style={{ objectPosition: "50% 13%" }}
                decorative
              />
            )}
          </div>
          <div className="vc-hero__vignette" />
        </div>

        {/* Band 4: Floating zari gold-dust motes */}
        <div className="vc-hero__dust" aria-hidden="true">
          {DUST_MOTES.map((m, i) => (
            <span
              key={i}
              className="vc-dust-mote"
              style={{
                left: `${m.x}%`,
                top: `${m.y}%`,
                width: `${m.size}px`,
                height: `${m.size}px`,
                animationDelay: `${m.delay}s`,
                animationDuration: `${m.dur}s`,
              }}
            />
          ))}
        </div>

        {/* Band 5 (opening pulse): Single transient liquid-gold light drop on reveal */}
        <div className="vc-hero__pulse-track" aria-hidden="true">
          <span className="vc-hero__spine-pulse" />
        </div>

        {/* Band 6: Foreground ceremonial masthead, gold-foil names, filament & timed captions */}
        <div className="vc-hero__content">
          <header className="vc-hero__header">
            <span className="vc-hero__top-thread" aria-hidden="true" />
            {config.invocation?.text && (
              <p className="vc-hero__invocation" {...langAttrs(lang)}>
                {formatInvocation(t(config.invocation.text))}
              </p>
            )}
            <p className="vc-hero__witness" {...langAttrs(lang)}>
              <span className="vc-hero__witness-tag">{t(VC.witnessesPrefix)}</span>
              <span className="vc-dot" aria-hidden="true" />
              <span className="vc-hero__witness-name">{greeting}</span>
            </p>
          </header>

          {/* Lower composition leaves clear breathing room over the couple's portrait above */}
          <div className="vc-hero__lower">
            <div className="vc-hero__title-block">
              <div className="vc-mask-reveal">
                {isHindi && a.firstName.hi && b.firstName.hi ? (
                  <h1
                    id="vc-hero-title"
                    className="vc-hero__names vc-hero__names--hi"
                    lang="hi"
                    data-script="indic"
                  >
                    <span className="vc-gold-foil vc-gold-foil--hero">
                      {a.firstName.hi} <span className="vc-hero__deva-sep">और</span>{" "}
                      {b.firstName.hi}
                    </span>
                  </h1>
                ) : (
                  <h1 id="vc-hero-title" className="vc-hero__names" lang="en">
                    <span className="vc-gold-foil vc-gold-foil--hero">
                      {a.firstName.en}
                      <span className="vc-hero__amp" aria-label="and">
                        {" "}
                        &amp;{" "}
                      </span>
                      {b.firstName.en}
                    </span>
                  </h1>
                )}
              </div>

              <div className="vc-mask-reveal">
                {isHindi ? (
                  <p className="vc-hero__sub-names" lang="en">
                    {a.firstName.en} &amp; {b.firstName.en}
                  </p>
                ) : (
                  a.firstName.hi &&
                  b.firstName.hi && (
                    <p className="vc-hero__deva" lang="hi" data-script="indic">
                      <span className="vc-gold-foil">
                        {a.firstName.hi} <span className="vc-hero__deva-sep">और</span>{" "}
                        {b.firstName.hi}
                      </span>
                    </p>
                  )
                )}
              </div>

              <p className="vc-hero__meta" {...langAttrs(lang)}>
                <span className="vc-nowrap">{dateLine}</span>
                <span className="vc-dot" aria-hidden="true" />
                <span className="vc-nowrap">{t(config.city)}</span>
              </p>
            </div>

            {/* Signature Moment: Thin gold sound filament + timed spoken-vow captions */}
            <div className="vc-hero__vow-stage">
              <AcousticFilament kind="vow" elderMode={elderMode} className="vc-hero__filament" />

              <div
                className="vc-caption-stage"
                role="status"
                aria-live="polite"
                aria-atomic="true"
                {...langAttrs(lang)}
              >
                <div className="vc-caption-stage__meta">
                  <span className="vc-caption-stage__speaker">{shownCue.speaker}</span>
                  <span className="vc-dot" aria-hidden="true" />
                  <span className="vc-caption-stage__note">
                    {muted ? t(VC.soundOffReading) : t(VC.demoVoiceTag)}
                  </span>
                </div>
                <p
                  key={`${clip.lang}-${activeCueIdx}`}
                  className={
                    isVowPlaying && activeCue
                      ? "vc-caption-stage__line is-speaking"
                      : "vc-caption-stage__line"
                  }
                >
                  “{shownCue.text}”
                </p>
              </div>

              <div className="vc-hero__audio-bar">
                <button
                  type="button"
                  className="vc-btn vc-btn--subtle"
                  onClick={() => toggleClip("vow")}
                  aria-pressed={isVowPlaying}
                  {...langAttrs(lang)}
                >
                  <span className="vc-btn__icon" aria-hidden="true">
                    {isVowPlaying ? (
                      <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor">
                        <rect x="3" y="2.5" width="3.5" height="11" rx="0.8" />
                        <rect x="9.5" y="2.5" width="3.5" height="11" rx="0.8" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor">
                        <path d="M4 2.6v10.8a.6.6 0 0 0 .92.5l8.1-5.4a.6.6 0 0 0 0-1l-8.1-5.4A.6.6 0 0 0 4 2.6Z" />
                      </svg>
                    )}
                  </span>
                  <span>
                    {isVowPlaying
                      ? t(VC.pausePromise)
                      : playback?.ended
                        ? t(VC.replayPromise)
                        : t(VC.playPromise)}
                  </span>
                </button>

                <div className="vc-cue-dots" role="group" aria-label={t(VC.vowsHeading)}>
                  {clip.cues.map((c, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className={idx === activeCueIdx ? "vc-cue-dot is-active" : "vc-cue-dot"}
                      onClick={() => seekCue("vow", idx)}
                      aria-label={`${c.speaker}: ${c.text}`}
                      aria-current={idx === activeCueIdx ? "true" : undefined}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="vc-hero__scroll-cue" aria-hidden="true">
              <span className="vc-hero__scroll-label" {...langAttrs(lang)}>
                {t(VC.scrollCue)}
              </span>
              <span className="vc-hero__scroll-thread" />
            </div>
          </div>
        </div>
      </LoopZone>
    </section>
  );
}
