import { type AudioGateApi, useInvite, fill, langAttrs } from "../core";
import { OC } from "./copy";

/** The production line, "A Kulkarni × Bhatia production", from the partners' surnames. */
export function useProductionLine(): string {
  const { config, t } = useInvite();
  const a = config.partnerA.lastName ?? config.partnerA.firstName;
  const b = config.partnerB.lastName ?? config.partnerB.firstName;
  return fill(t(OC.production), { a: t(a), b: t(b) });
}

/** A black frame, one line, and Begin. The tap unlocks audio; the score fades in over 2 s. */
export function Gate({ api }: { api: AudioGateApi }) {
  const { t, lang, guest, greeting } = useInvite();
  const line = useProductionLine();
  return (
    <div className="oc-gate" role="dialog" aria-modal="true" aria-labelledby="oc-gate-line">
      <div className="oc-gate__inner">
        {guest && (
          <p className="oc-gate__guest" {...langAttrs(lang)}>
            {greeting}
          </p>
        )}
        <p id="oc-gate-line" className="oc-gate__line" {...langAttrs(lang)}>
          {line}
        </p>
        <button type="button" className="oc-gate__begin" onClick={api.open} {...langAttrs(lang)}>
          <span className="oc-gate__begin-label">{t(OC.begin)}</span>
        </button>
      </div>
    </div>
  );
}
