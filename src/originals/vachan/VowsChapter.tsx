/**
 * Section 3 · The Promise (Vows).
 * Always-visible poetic vow lines anchored to the vertical spun-gold thread — designed so muted
 * elders read every promise effortlessly, while active playback illuminates the spoken line in
 * radiant champagne gold. Includes a native `<details>` transcript disclosure.
 */
import { langAttrs, Reveal, useInvite } from "../core";
import { getVoiceClip } from "./assets";
import { VC } from "./copy";
import { useVachanAudio } from "./sound";

export function VowsChapter({ elderMode }: { elderMode: boolean }) {
  const { t, lang } = useInvite();
  const { playback, seekCue, toggleClip } = useVachanAudio();
  const clip = getVoiceClip(lang === "hi" ? "vow-hi" : "vow-en");
  const isVow = playback?.kind === "vow";
  const isPlaying = Boolean(isVow && playback?.playing);
  const activeIdx = isVow ? (playback?.cueIndex ?? -1) : -1;

  return (
    <section id="vc-vows" className="vc-section vc-vows" aria-labelledby="vc-vows-h">
      <div className="vc-wrap">
        <Reveal effect="fade" className="vc-head">
          <p className="vc-eyebrow" {...langAttrs(lang)}>
            {t(VC.vowsEyebrow)}
          </p>
          <h2 id="vc-vows-h" className="vc-heading" {...langAttrs(lang)}>
            <span className="vc-gold-foil">{t(VC.vowsHeading)}</span>
          </h2>
          <p className="vc-lead" {...langAttrs(lang)}>
            {t(VC.vowsLead)}
          </p>
        </Reveal>

        <ol className="vc-vows__list">
          {clip.cues.map((cue, idx) => {
            const active = isPlaying && idx === activeIdx;
            return (
              <Reveal key={`${clip.lang}-${idx}`} effect="rise" as="li" className="vc-vows__item">
                <button
                  type="button"
                  className={active ? "vc-vows__card is-active" : "vc-vows__card"}
                  onClick={() => seekCue("vow", idx)}
                  aria-current={active ? "true" : undefined}
                  {...langAttrs(lang)}
                >
                  <span className="vc-vows__knot" aria-hidden="true" />
                  <span className="vc-vows__speaker">{cue.speaker}</span>
                  <span className="vc-vows__text">“{cue.text}”</span>
                </button>
              </Reveal>
            );
          })}
        </ol>

        <div className="vc-vows__footer">
          <button
            type="button"
            className="vc-btn vc-btn--subtle"
            onClick={() => toggleClip("vow")}
            aria-pressed={isPlaying}
            {...langAttrs(lang)}
          >
            {isPlaying ? t(VC.pausePromise) : t(VC.replayPromise)}
          </button>

          <Reveal effect="fade" className="vc-vows__couplet-wrap">
            <blockquote className="vc-vows__couplet vc-silk-card" {...langAttrs(lang)}>
              <p className="vc-vows__couplet-text">{t(VC.mangalashtakVerse)}</p>
              <footer className="vc-vows__couplet-src">{t(VC.mangalashtakCaption)}</footer>
            </blockquote>
          </Reveal>

          <details className="vc-transcript" open={elderMode || undefined} {...langAttrs(lang)}>
            <summary className="vc-transcript__summary">
              {lang === "hi" ? "पूर्ण वचन पाठ पढ़ें (डेमो स्वर)" : "Read full vow transcript (demo voice)"}
            </summary>
            <div className="vc-transcript__body">
              <p className="vc-transcript__note">{clip.label}</p>
              {clip.cues.map((cue, i) => (
                <p key={i}>
                  <strong>{cue.speaker}:</strong> {cue.text}
                </p>
              ))}
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
