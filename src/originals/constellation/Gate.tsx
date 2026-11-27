import { fill, langAttrs, LoopZone, useInvite, type AudioGateApi } from "../core";
import { playStarChime } from "./chime";
import { COPY } from "./copy";
import type { CoupleSky } from "./seed";

export interface GateProps {
  api: AudioGateApi;
  sky: CoupleSky;
  coordinates: string;
}

/**
 * Opening gate: pitch night, a single breathing point of starlight,
 * optional invocation (opt-in from config), guest greeting (?g=),
 * and "Tap to look up" to unlock the harp nocturne and open the sky.
 */
export function Gate({ api, sky, coordinates }: GateProps) {
  const { config, guest, greeting, lang, t } = useInvite();
  const inv = config.invocation;
  const showInvocation = inv && inv.symbol !== "none" && inv.text;
  const aName = t(config.partnerA.firstName);
  const bName = t(config.partnerB.firstName);

  return (
    <div className="cs-gate" role="dialog" aria-modal="true" aria-labelledby="cs-gate-title">
      <div className="cs-gate__top">
        {showInvocation && (
          <p className="cs-gate__invocation" {...langAttrs(lang)}>
            {t(inv.text!)}
          </p>
        )}
        <p className="cs-gate__coords" aria-hidden="true">
          <span>{sky.catalog}</span>
          <span className="cs-dot" />
          <span>{coordinates}</span>
        </p>
      </div>

      <div className="cs-gate__center">
        <LoopZone className="cs-gate__star-wrap" aria-hidden="true">
          <span className="cs-gate__halo cs-gate__halo--outer" />
          <span className="cs-gate__halo cs-gate__halo--inner" />
          <span className="cs-gate__ray cs-gate__ray--h" />
          <span className="cs-gate__ray cs-gate__ray--v" />
          <span className="cs-gate__point" />
        </LoopZone>

        {guest && (
          <p className="cs-gate__guest" {...langAttrs(lang)}>
            {greeting}
          </p>
        )}

        <p className="cs-gate__eyebrow" {...langAttrs(lang)}>
          {t(COPY.gateEyebrow)}
        </p>

        <h1 id="cs-gate-title" className="cs-gate__names" {...langAttrs(lang)}>
          {aName}{" "}
          <span className="cs-gate__amp" aria-hidden="true">
            &amp;
          </span>{" "}
          {bName}
        </h1>

        <button
          type="button"
          className="cs-gate__button"
          onClick={() => {
            playStarChime(sky.seed, api.muted);
            api.open();
          }}
          {...langAttrs(lang)}
        >
          <span className="cs-gate__button-star" aria-hidden="true" />
          <span>{t(COPY.gateButton)}</span>
        </button>

        <p className="cs-gate__subtle" {...langAttrs(lang)}>
          {t(COPY.gateSubtle)}
        </p>
      </div>

      <p className="cs-gate__seed" {...langAttrs(lang)}>
        {fill(t(COPY.gateSeedNote), { a: aName, b: bName })}
      </p>
    </div>
  );
}
