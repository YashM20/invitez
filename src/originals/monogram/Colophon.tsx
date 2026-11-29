/**
 * Section 12 · Colophon: deep ink band, the full locked monogram at 96 px, both families'
 * credit, the sign-off, the house line ("House of K & S · 2027"), the three colour systems, and
 * the visible photo / music / font credits.
 */
import { fill, langAttrs, useInvite } from "../core";
import type { MonogramPalette } from "./config";
import { MG } from "./copy";
import { MonogramMark } from "./MonogramMark";
import type { MonogramModePreference } from "./monogramEngine";
import { Rise } from "./ui";

const SWATCH: Record<MonogramPalette, [string, string]> = {
  bone: ["#F6F2EB", "#181614"],
  terracotta: ["#C96A42", "#F7F1E8"],
  noir: ["#121110", "#C8A96E"],
};

export function Colophon({
  year,
  mode,
  palette,
  onPalette,
  onSpecimen,
}: {
  year: string;
  mode: MonogramModePreference;
  palette: MonogramPalette;
  onPalette: (p: MonogramPalette) => void;
  onSpecimen: () => void;
}) {
  const { config, t, lang } = useInvite();
  const aFirst = t(config.partnerA.firstName);
  const bFirst = t(config.partnerB.firstName);
  const famA = config.families.find((f) => f.side === "partnerA");
  const famB = config.families.find((f) => f.side === "partnerB");
  return (
    <footer id="mg-footer" className="mg-colophon" aria-labelledby="mg-footer-h">
      <div className="mg-container mg-colophon__inner">
        <Rise className="mg-colophon__mark">
          <MonogramMark
            partnerA={aFirst}
            partnerB={bFirst}
            lang={lang}
            year={year}
            mode={mode}
            haloColor="var(--mg-foot-bg)"
            label={`${aFirst} & ${bFirst}`}
          />
        </Rise>
        <Rise>
          <h2 id="mg-footer-h" className="mg-colophon__house" {...langAttrs(lang)}>
            {fill(t(MG.houseOf), { a: aFirst, b: bFirst })} · {year}
          </h2>
          <p className="mg-colophon__closing" {...langAttrs(lang)}>
            {t(config.copy.closingLine)}
          </p>
          <p className="mg-colophon__sign" {...langAttrs(lang)}>
            {t(config.copy.signOff)}
          </p>
          {famA && famB && (
            <p className="mg-colophon__families" {...langAttrs(lang)}>
              {t(famA.name)} <span aria-hidden="true">·</span> {t(famB.name)}
            </p>
          )}
        </Rise>

        <div className="mg-colophon__meta">
          <div className="mg-colophon__palettes">
            <span className="mg-kicker" {...langAttrs(lang)}>
              {t(MG.paletteLabel)}
            </span>
            <div className="mg-palettes" role="radiogroup" aria-label={t(MG.paletteLabel)}>
              {(Object.keys(SWATCH) as MonogramPalette[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  role="radio"
                  aria-checked={palette === p}
                  className="mg-palette"
                  onClick={() => onPalette(p)}
                  {...langAttrs(lang)}
                >
                  <span
                    className="mg-palette__dot"
                    style={{
                      background: `linear-gradient(135deg, ${SWATCH[p][0]} 50%, ${SWATCH[p][1]} 50%)`,
                    }}
                    aria-hidden="true"
                  />
                  {t(MG.palettes[p])}
                </button>
              ))}
            </div>
            <button type="button" className="mg-link" onClick={onSpecimen} {...langAttrs(lang)}>
              {t(MG.specimenLink)} →
            </button>
          </div>
          <p className="mg-colophon__credits" {...langAttrs(lang)}>
            {t(MG.colophonCredit)}{" "}
            <strong className="mg-colophon__flag">{t(MG.copyrightFlag)}</strong>
            {config.hashtag && <span className="mg-colophon__tag"> {config.hashtag}</span>}
          </p>
        </div>
      </div>
    </footer>
  );
}
