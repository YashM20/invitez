/**
 * Closing Fold / Footer — Returns to deep heritage handloom silk with antique zari kinari border,
 * couple monogram crest, warm family sign-off, live 4-regional-skin colourway selector, and
 * transparent visible music/texture/font credits.
 */
import { LoopZone, Reveal, langAttrs, useInvite } from "../core";
import type { SilkSkin } from "./config";
import { TB } from "./copy";
import { ButiDivider, GathbandhanCrest, ZariKinariBorder, ZariTassel } from "./motifs";

const SKIN_SWATCHES: { id: SilkSkin; hex: string }[] = [
  { id: "garnet", hex: "#5A1721" },
  { id: "emerald", hex: "#15352D" },
  { id: "kasavu", hex: "#C79A43" },
  { id: "plum", hex: "#3D1934" },
];

export function ClosingFold({
  skin,
  onSelectSkin,
}: {
  skin: SilkSkin;
  onSelectSkin: (next: SilkSkin) => void;
}) {
  const { config, t, lang, guest } = useInvite();

  return (
    <footer id="tb-footer" className="tb-footer tb-silk">
      <div className="tb-section__edge tb-section__edge--top">
        <ZariKinariBorder patternId="tb-foot-kinari-t" />
      </div>

      <LoopZone className="tb-wrap tb-footer__inner">
        <div className="tb-footer__tassels" aria-hidden="true">
          <ZariTassel side="left" className="tb-footer__tassel tb-footer__tassel--l" />
          <ZariTassel side="right" className="tb-footer__tassel tb-footer__tassel--r" />
        </div>

        <Reveal effect="fade" className="tb-footer__body" {...langAttrs(lang)}>
          <GathbandhanCrest monogram={config.monogram} size={86} className="tb-footer__crest" />
          <p className="tb-kicker">{t(TB.footerGratitude)}</p>
          <p className="tb-footer__closing">{t(config.copy.closingLine)}</p>
          <p className="tb-footer__signoff">{t(config.copy.signOff)}</p>

          {guest && (
            <p className="tb-footer__guest">
              {t(TB.saparivarLead)} · {t(guest.greeting)}
            </p>
          )}

          <div className="tb-footer__families">
            {config.families.map((f) => (
              <span key={f.id}>{t(f.name)}</span>
            ))}
          </div>

          <ButiDivider tone="silk" className="tb-footer__divider" />

          {/* 4 Heritage Regional Silk Colourways */}
          <div className="tb-skins" role="group" aria-label={t(TB.colourway)}>
            <span className="tb-skins__label">{t(TB.colourway)}</span>
            <div className="tb-skins__list">
              {SKIN_SWATCHES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={s.id === skin ? "tb-skin-btn is-active" : "tb-skin-btn"}
                  aria-pressed={s.id === skin}
                  onClick={() => onSelectSkin(s.id)}
                >
                  <span
                    className="tb-skin-btn__dot"
                    style={{ backgroundColor: s.hex }}
                    aria-hidden="true"
                  />
                  <span>{t(TB.skins[s.id])}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Visible open-licence & music credits */}
          <div className="tb-footer__credits">
            {config.music && (
              <p>
                {t(TB.creditsMusic)}: “{config.music.title}” — {config.music.artist} (
                {config.music.licence})
              </p>
            )}
            <p>
              {t(TB.creditsCraft)} · Weave texture: ambientCG Fabric035 (CC0 1.0) · Type: Prata,
              Plus Jakarta Sans, Noto Devanagari (SIL OFL 1.1) · Demo photography: Pexels License
            </p>
          </div>
        </Reveal>
      </LoopZone>
    </footer>
  );
}
