/**
 * The Silk Fold Gate (AudioGate overlay).
 * Two opposing handloom silk folds meet at a vertical antique-gold zari seam, carrying each
 * family's surname and hometown on either side plus a woven brocade card addressed to the guest
 * household. Tapping "Unfold the Invitation" unlocks audio and launches the 5.8 s weave intro.
 */
import {
  LANG_NAMES,
  LangToggle,
  LoopZone,
  type AudioGateApi,
  langAttrs,
  useInvite,
  type Lang,
} from "../core";
import { TB } from "./copy";
import { GathbandhanCrest, InvocationEmblem, ZariKinariBorder, ZariTassel } from "./motifs";

const SHORT_LANG: Partial<Record<Lang, string>> = { en: "EN", hi: "हि", mr: "मर" };

export function Gate({ api }: { api: AudioGateApi }) {
  const { config, t, lang, greeting } = useInvite();
  const a = config.partnerA;
  const b = config.partnerB;
  const famA = a.lastName ? t(a.lastName) : t(a.firstName);
  const famB = b.lastName ? t(b.lastName) : t(b.firstName);

  return (
    <div className="tb-gate" role="dialog" aria-modal="true" aria-labelledby="tb-gate-greeting">
      <LoopZone className="tb-gate__stage">
        {/* Two opposing heritage silk folds */}
        <div className="tb-gate__fold tb-gate__fold--left tb-silk" aria-hidden="true">
          <div className="tb-gate__selvedge tb-gate__selvedge--left" />
          <div className="tb-gate__thread-accent tb-gate__thread-accent--a" />
          <div className="tb-gate__lineage tb-gate__lineage--left" {...langAttrs(lang)}>
            <span className="tb-gate__loom-role">{t(TB.warpLabel)}</span>
            <span className="tb-gate__surname">{famA}</span>
            {a.hometown && <span className="tb-gate__city">{t(a.hometown)}</span>}
          </div>
        </div>

        <div className="tb-gate__fold tb-gate__fold--right tb-silk" aria-hidden="true">
          <div className="tb-gate__selvedge tb-gate__selvedge--right" />
          <div className="tb-gate__thread-accent tb-gate__thread-accent--b" />
          <div className="tb-gate__lineage tb-gate__lineage--right" {...langAttrs(lang)}>
            <span className="tb-gate__loom-role">{t(TB.weftLabel)}</span>
            <span className="tb-gate__surname">{famB}</span>
            {b.hometown && <span className="tb-gate__city">{t(b.hometown)}</span>}
          </div>
        </div>

        {/* Central antique-gold zari vertical seam */}
        <div className="tb-gate__seam" aria-hidden="true">
          <span className="tb-gate__seam-line" />
        </div>

        {/* Top & bottom woven kinari selvedge borders */}
        <div className="tb-gate__edge tb-gate__edge--top">
          <ZariKinariBorder patternId="tb-gate-kinari-t" />
        </div>
        <div className="tb-gate__edge tb-gate__edge--bottom">
          <ZariKinariBorder patternId="tb-gate-kinari-b" flip />
        </div>

        {/* Language toggle directly accessible on the gate */}
        <div className="tb-gate__lang">
          <LangToggle>
            {({ lang: current, available, setLang }) => (
              <div className="tb-lang-group" role="group" aria-label={t(TB.language)}>
                {available.map((code) => (
                  <button
                    key={code}
                    type="button"
                    className={code === current ? "tb-pill is-active" : "tb-pill"}
                    aria-pressed={code === current}
                    aria-label={LANG_NAMES[code]}
                    onClick={() => setLang(code)}
                    {...langAttrs(code)}
                  >
                    {SHORT_LANG[code] ?? code.toUpperCase()}
                  </button>
                ))}
              </div>
            )}
          </LangToggle>
        </div>

        {/* Woven brocade invitation ribbon card across the seam */}
        <div className="tb-gate__center">
          <div className="tb-gate__card tb-silk">
            <div className="tb-gate__card-border" aria-hidden="true" />
            {config.invocation?.text && (
              <p className="tb-gate__invocation" {...langAttrs(lang)}>
                <InvocationEmblem symbol={config.invocation.symbol} />
                <span>{t(config.invocation.text).replace(/\|\|/g, "॥")}</span>
                <InvocationEmblem symbol={config.invocation.symbol} />
              </p>
            )}

            <GathbandhanCrest monogram={config.monogram} size={80} className="tb-gate__crest" />

            {/* Mobile symmetric Tana / Bana family threads hook (desktop shows full silk-fold labels) */}
            <div className="tb-gate__mobile-threads" {...langAttrs(lang)}>
              <div className="tb-gate__mthread tb-gate__mthread--a">
                <span className="tb-gate__mthread-role">{t(TB.warpLabel)}</span>
                <span className="tb-gate__mthread-name">{famA}</span>
                {a.hometown && <span className="tb-gate__mthread-city">{t(a.hometown)}</span>}
              </div>
              <span className="tb-gate__mthread-sep" aria-hidden="true" />
              <div className="tb-gate__mthread tb-gate__mthread--b">
                <span className="tb-gate__mthread-role">{t(TB.weftLabel)}</span>
                <span className="tb-gate__mthread-name">{famB}</span>
                {b.hometown && <span className="tb-gate__mthread-city">{t(b.hometown)}</span>}
              </div>
            </div>

            <div className="tb-gate__family-strip" {...langAttrs(lang)}>
              <span>{famA}</span>
              <span className="tb-gate__knot-dot" aria-hidden="true" />
              <span>{famB}</span>
            </div>

            <p className="tb-gate__lead" {...langAttrs(lang)}>
              {t(TB.saparivarLead)}
            </p>
            <h1 id="tb-gate-greeting" className="tb-gate__greeting" {...langAttrs(lang)}>
              {greeting}
            </h1>

            <p className="tb-gate__couple" {...langAttrs(lang)}>
              {t(a.firstName)} <span className="tb-amp">{lang === "en" ? "&" : "और"}</span>{" "}
              {t(b.firstName)}
            </p>

            <button
              type="button"
              className="tb-gate__unfold"
              onClick={api.open}
              {...langAttrs(lang)}
            >
              <span className="tb-gate__unfold-sheen" aria-hidden="true" />
              <span className="tb-gate__unfold-label">{t(TB.unfold)}</span>
            </button>

            <p className="tb-gate__hint" {...langAttrs(lang)}>
              {t(TB.audioHint)}
            </p>
          </div>

          {/* Hanging silk-and-zari tassel below the brocade welcome card */}
          <div className="tb-gate__tassel-wrap" aria-hidden="true">
            <ZariTassel side="center" />
          </div>
        </div>
      </LoopZone>
    </div>
  );
}
