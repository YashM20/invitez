/**
 * Section 11 · The keepsake mark: the couple's monogram as a downloadable identity. Pick the
 * script (Latin / Devanagari) and lockup, then export a print-ready SVG or a 2048 px PNG
 * (transparent or on the house canvas) for welcome boards, menus and wax seals.
 */
import { useState } from "react";
import { langAttrs, useInvite, type Lang } from "../core";
import { MG } from "./copy";
import { MonogramSvg } from "./MonogramMark";
import {
  computeMonogramLayout,
  type LatinLockupMode,
  type MonogramInput,
  type MonogramModePreference,
} from "./monogramEngine";
import { downloadMonogramPng, downloadMonogramSvg, type ExportStyle } from "./monogramExport";
import { Rise, SectionHead } from "./ui";

type Script = "latin" | "deva";
const MODES: readonly { id: "auto" | LatinLockupMode; label: typeof MG.modeAuto }[] = [
  { id: "auto", label: MG.modeAuto },
  { id: "interlock", label: MG.modeInterlock },
  { id: "diagonal-seal", label: MG.modeDiagonal },
  { id: "rule-counter", label: MG.modeRule },
];

export function Keepsake({
  year,
  mode: houseMode,
  exportStyle,
}: {
  year: string;
  mode: MonogramModePreference;
  /** Resolves the active palette's ink and canvas at click time. */
  exportStyle: () => ExportStyle;
}) {
  const { config, t, lang } = useInvite();
  const devaLang: Lang = config.languages.available.includes("mr") && lang === "mr" ? "mr" : "hi";
  const [script, setScript] = useState<Script>(lang === "en" ? "latin" : "deva");
  const [mode, setMode] = useState<MonogramModePreference>(houseMode);
  const [ground, setGround] = useState<"transparent" | "canvas">("transparent");
  const [busy, setBusy] = useState(false);

  const markLang: Lang = script === "latin" ? "en" : devaLang;
  const input: MonogramInput = {
    partnerA: config.partnerA.firstName[markLang] ?? config.partnerA.firstName.en,
    partnerB: config.partnerB.firstName[markLang] ?? config.partnerB.firstName.en,
    lang: markLang,
    year,
    mode,
  };
  const layout = computeMonogramLayout(input);
  const slug = `${config.slug}-monogram-${script}`;
  const style = (): ExportStyle => {
    const s = exportStyle();
    return ground === "transparent" ? { ...s, bg: "transparent", halo: s.bg } : s;
  };

  return (
    <section id="mg-keepsake" className="mg-section mg-keepsake" aria-labelledby="mg-keepsake-h">
      <div className="mg-container mg-keepsake__grid">
        <div className="mg-keepsake__copy">
          <SectionHead
            id="mg-keepsake-h"
            kicker={MG.keepsakeKicker}
            heading={MG.keepsakeHeading}
            lead={MG.keepsakeBody}
          />
          <Rise className="mg-keepsake__controls">
            <div className="mg-control">
              <span className="mg-kicker" {...langAttrs(lang)}>
                {t(MG.scriptLabel)}
              </span>
              <div className="mg-pills" role="radiogroup" aria-label={t(MG.scriptLabel)}>
                {(["latin", "deva"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    role="radio"
                    aria-checked={script === s}
                    className="mg-pill"
                    onClick={() => setScript(s)}
                    {...langAttrs(lang)}
                  >
                    {t(s === "latin" ? MG.scriptLatin : MG.scriptDeva)}
                  </button>
                ))}
              </div>
            </div>
            {script === "latin" && (
              <div className="mg-control">
                <span className="mg-kicker" {...langAttrs(lang)}>
                  {t(MG.lockupLabel)}
                </span>
                <div className="mg-pills" role="radiogroup" aria-label={t(MG.lockupLabel)}>
                  {MODES.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      role="radio"
                      aria-checked={mode === m.id}
                      className="mg-pill"
                      onClick={() => setMode(m.id)}
                      {...langAttrs(lang)}
                    >
                      {t(m.label)}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div className="mg-control">
              <span className="mg-kicker" {...langAttrs(lang)}>
                {t(MG.groundLabel)}
              </span>
              <div className="mg-pills" role="radiogroup" aria-label={t(MG.groundLabel)}>
                {(["transparent", "canvas"] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    role="radio"
                    aria-checked={ground === g}
                    className="mg-pill"
                    onClick={() => setGround(g)}
                    {...langAttrs(lang)}
                  >
                    {t(g === "transparent" ? MG.downloadTransparent : MG.downloadCard)}
                  </button>
                ))}
              </div>
            </div>
            <div className="mg-keepsake__downloads">
              <button
                type="button"
                className="mg-btn mg-btn--primary"
                disabled={busy}
                onClick={() => {
                  setBusy(true);
                  void downloadMonogramPng(input, style(), `${slug}.png`).finally(() =>
                    setBusy(false),
                  );
                }}
                {...langAttrs(lang)}
              >
                {t(MG.downloadPng)}
              </button>
              <button
                type="button"
                className="mg-btn mg-btn--outline"
                onClick={() => downloadMonogramSvg(input, style(), `${slug}.svg`)}
                {...langAttrs(lang)}
              >
                {t(MG.downloadSvg)}
              </button>
            </div>
          </Rise>
        </div>

        <Rise className="mg-keepsake__stage" data-ground={ground}>
          <MonogramSvg
            layout={layout}
            label={`${layout.glyphA} & ${layout.glyphB} · ${layout.yearFull}`}
          />
          <p className="mg-keepsake__spec mg-mono">
            {layout.mode.replace("-", " ")} · 400 × 400 · SVG / 2048 PX
          </p>
        </Rise>
      </div>
    </section>
  );
}
