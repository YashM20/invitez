/**
 * Section 4 · The Elders' Witness & Blessings.
 * A serene Banarasi frosted-silk folio honoring grandparents and both sets of parents — names
 * glowing in satin gold foil, paired with written blessings and an optional spoken elder's
 * blessing clip with its own spun-gold acoustic filament and full transcript.
 */
import { langAttrs, Reveal, useInvite } from "../core";
import { getVoiceClip } from "./assets";
import type { ElderBlessingEntry } from "./config";
import { VC } from "./copy";
import { AcousticFilament } from "./Filament";
import { useVachanAudio } from "./sound";

export function EldersWitness({
  elders,
  elderMode,
}: {
  elders: ElderBlessingEntry[];
  elderMode: boolean;
}) {
  const { config, t, lang } = useInvite();
  const { muted, playback, toggleClip } = useVachanAudio();
  const clip = getVoiceClip(lang === "hi" ? "elder-hi" : "elder-en");

  const isElderActive = playback?.kind === "elder";
  const isPlaying = Boolean(isElderActive && playback?.playing);
  const activeCue = isElderActive ? playback?.activeCue : null;
  const shownCue = activeCue ?? clip.cues[0];

  return (
    <section id="vc-elders" className="vc-section vc-elders" aria-labelledby="vc-elders-h">
      <div className="vc-wrap">
        <Reveal effect="fade" className="vc-head">
          <p className="vc-eyebrow" {...langAttrs(lang)}>
            {t(VC.eldersEyebrow)}
          </p>
          <h2 id="vc-elders-h" className="vc-heading" {...langAttrs(lang)}>
            <span className="vc-gold-foil">{t(VC.eldersHeading)}</span>
          </h2>
          <p className="vc-lead" {...langAttrs(lang)}>
            {t(VC.eldersLead)}
          </p>
        </Reveal>

        {/* Dedicated Spoken Blessing Folio with live gold filament & full transcript */}
        <Reveal effect="rise" className="vc-elders__voice vc-silk-card vc-buti-surface">
          <div className="vc-elders__voice-top">
            <div {...langAttrs(lang)}>
              <p className="vc-eyebrow vc-eyebrow--tight">{t(VC.withBlessingsOf)}</p>
              <h3 className="vc-elders__voice-speaker">
                <span className="vc-gold-foil">{shownCue.speaker}</span>
              </h3>
            </div>
            <button
              type="button"
              className="vc-btn vc-btn--gold"
              onClick={() => toggleClip("elder")}
              aria-pressed={isPlaying}
              {...langAttrs(lang)}
            >
              <span className="vc-play-ring" aria-hidden="true">
                {isPlaying ? (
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
              <span>{isPlaying ? t(VC.pauseElder) : t(VC.listenElder)}</span>
            </button>
          </div>

          <AcousticFilament kind="elder" elderMode={elderMode} />

          <div
            className="vc-elders__caption"
            role="status"
            aria-live="polite"
            aria-atomic="true"
            {...langAttrs(lang)}
          >
            <p className={isPlaying ? "vc-elders__quote is-speaking" : "vc-elders__quote"}>
              “{shownCue.text}”
            </p>
            <p className="vc-elders__demo-note">
              {muted ? t(VC.soundOffReading) : t(VC.elderDemoTag)}
            </p>
          </div>

          <details className="vc-transcript" open={elderMode || undefined} {...langAttrs(lang)}>
            <summary className="vc-transcript__summary">
              {lang === "hi"
                ? "बड़ों के आशीर्वाद का पूर्ण पाठ पढ़ें"
                : "Read full elders’ blessing transcript"}
            </summary>
            <div className="vc-transcript__body">
              <p className="vc-transcript__note">{clip.label}</p>
              {clip.cues.map((c, i) => (
                <p key={i}>“{c.text}”</p>
              ))}
            </div>
          </details>
        </Reveal>

        {/* Gold-foil Elders & Parents Grid (excludes the featured spoken elder above to avoid repetition) */}
        <div className="vc-elders__grid">
          {elders
            .filter((entry) => entry.id !== "bhatia-grandparents")
            .map((entry) => (
              <Reveal
                key={entry.id}
                effect="rise"
                as="article"
                className={
                  entry.inMemory
                    ? "vc-elder-card vc-silk-card is-memory"
                    : "vc-elder-card vc-silk-card"
                }
              >
                <p className="vc-elder-card__tag" {...langAttrs(lang)}>
                  {t(entry.tag)}
                </p>
                <h3 className="vc-elder-card__names" {...langAttrs(lang)}>
                  <span className="vc-gold-foil">{t(entry.names)}</span>
                </h3>
                <p className="vc-elder-card__rel" {...langAttrs(lang)}>
                  {t(entry.relation)}
                </p>
                <p className="vc-elder-card__blessing" {...langAttrs(lang)}>
                  {t(entry.blessing)}
                </p>
              </Reveal>
            ))}
        </div>

        {config.invocation?.eldersBlessing && (
          <Reveal effect="fade" className="vc-elders__lineage" {...langAttrs(lang)}>
            <p>{t(config.invocation.eldersBlessing)}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
