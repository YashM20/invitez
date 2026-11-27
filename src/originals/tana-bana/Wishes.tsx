/**
 * Gifting Etiquette & Virtual Blessings (Livestream) — Optional woven tussar band.
 */
import {
  Reveal,
  formatDay,
  formatTime,
  formatZoneName,
  langAttrs,
  useInvite,
  zonedToEpoch,
} from "../core";
import { TB } from "./copy";
import { ButiDivider } from "./motifs";

export function Wishes() {
  const { config, t, lang } = useInvite();
  if (!config.gifting && !config.livestream) return null;

  const stream = config.livestream;
  const streamZone = stream?.starts.zone ?? config.timeZone;
  const streamEpoch = stream ? zonedToEpoch(stream.starts.local, streamZone) : 0;

  return (
    <section
      id="tb-wishes"
      className="tb-section tb-tussar tb-wishes"
      aria-labelledby="tb-wishes-h"
    >
      <div className="tb-wrap">
        <Reveal effect="rise" className="tb-head">
          <p className="tb-kicker" {...langAttrs(lang)}>
            {t(TB.wishesKicker)}
          </p>
          <h2 id="tb-wishes-h" className="tb-heading" {...langAttrs(lang)}>
            {t(TB.wishesTitle)}
          </h2>
          <ButiDivider tone="tussar" className="tb-head__divider" />
        </Reveal>

        <div className="tb-wishes__grid">
          {config.gifting && (
            <Reveal effect="rise" className="tb-dossier-card tb-wishes__card" {...langAttrs(lang)}>
              <h3 className="tb-dossier-card__h">{t(TB.giftingHeading)}</h3>
              <p className="tb-dossier-card__p">{t(config.gifting)}</p>
            </Reveal>
          )}

          {stream && (
            <Reveal effect="rise" className="tb-dossier-card tb-wishes__card" {...langAttrs(lang)}>
              <h3 className="tb-dossier-card__h">{t(TB.livestreamHeading)}</h3>
              <p className="tb-dossier-card__sub">
                {formatDay(streamEpoch, streamZone, lang)} ·{" "}
                {formatTime(streamEpoch, streamZone, lang)} (
                {formatZoneName(streamEpoch, streamZone, lang)})
              </p>
              <p className="tb-dossier-card__p">{t(stream.note)}</p>
              <a
                className="tb-btn tb-btn--outline tb-wishes__cta"
                href={stream.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t(TB.watchLive)}
              </a>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
