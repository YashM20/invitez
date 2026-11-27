/**
 * Monogram Type Specimen & Verification Sheet (`/o/monogram?sheet=1`).
 *
 * Tests 10 representative Latin + Hindi + Marathi pairs (K&S, A&A, M&W, I&J, A&V, Q&J,
 * क&स, का&सि, श्री&प्रि, ल&श Marathi) across all 3 lockup modes, 3 render scales
 * (hero / card / header crest), and all 3 fashion-house colour palettes.
 */
import { useState } from "react";
import { langAttrs, useInvite } from "../core";
import type { MonogramPalette } from "./config";
import { MG } from "./copy";
import {
  SPECIMEN_PAIRS,
  computeMonogramLayout,
  type MonogramModePreference,
} from "./monogramEngine";
import { MonogramMark, MonogramSvg } from "./MonogramMark";

const PALETTE_SWATCHES: {
  id: MonogramPalette;
  title: string;
  canvas: string;
  sand: string;
  ink: string;
  accent: string;
  accent2: string;
}[] = [
  {
    id: "bone",
    title: "01 · Atelier Bone & Espresso",
    canvas: "#F6F2EB",
    sand: "#EAE2D6",
    ink: "#181614",
    accent: "#B85D3B",
    accent2: "#354539",
  },
  {
    id: "terracotta",
    title: "02 · Terracotta & Sun",
    canvas: "#F7F1E8",
    sand: "#E8D4A8",
    ink: "#231A15",
    accent: "#C96A42",
    accent2: "#3E5363",
  },
  {
    id: "noir",
    title: "03 · Noir & Ivory",
    canvas: "#121110",
    sand: "#1F1D1B",
    ink: "#F4EFE6",
    accent: "#C8A96E",
    accent2: "#6E232B",
  },
];

export function SpecimenSheet({
  palette,
  onSelectPalette,
  onClose,
}: {
  palette: MonogramPalette;
  onSelectPalette: (p: MonogramPalette) => void;
  onClose: () => void;
}) {
  const { t, lang } = useInvite();
  const [customA, setCustomA] = useState("Kavya");
  const [customB, setCustomB] = useState("Siddharth");
  const [customMode, setCustomMode] = useState<MonogramModePreference>("auto");

  return (
    <div className="mg-specimen">
      <header className="mg-specimen__head">
        <div>
          <p className="mg-kicker">MONOGRAM ENGINE · TYPE SPECIMEN &amp; VERIFICATION MATRIX</p>
          <h1 className="mg-specimen__title">Deterministic Architectural Lockups</h1>
          <p className="mg-specimen__lead">
            10 tested pairs across Latin geometry classes (Interlock Axis, Diagonal Seal, Rule &amp;
            Counter) and Devanagari / Marathi akshara physics (Shirorekha Rail, Vertical Seal,
            Marathi <code>locl</code> forms).
          </p>
        </div>
        <button
          type="button"
          className="mg-btn mg-btn--outline"
          onClick={onClose}
          {...langAttrs(lang)}
        >
          {t(MG.backToInvite)}
        </button>
      </header>

      {/* 3 Colour Systems Strip */}
      <section className="mg-specimen__section" aria-label="Three palette options">
        <div className="mg-specimen__subhead">
          <span className="mg-kicker">COLOUR-BLOCK SYSTEM · 3 CURATED FASHION-HOUSE SKINS</span>
        </div>
        <div className="mg-specimen__palettes">
          {PALETTE_SWATCHES.map((p) => (
            <button
              key={p.id}
              type="button"
              className={palette === p.id ? "mg-palette-card is-active" : "mg-palette-card"}
              style={{ background: p.canvas, color: p.ink }}
              onClick={() => onSelectPalette(p.id)}
            >
              <div className="mg-palette-card__top">
                <span className="mg-mono">{p.title}</span>
                <span className="mg-palette-card__tag">
                  {palette === p.id ? "ACTIVE" : "SELECT"}
                </span>
              </div>
              <div className="mg-palette-card__mark">
                <MonogramMark
                  partnerA="Kavya"
                  partnerB="Siddharth"
                  lang="en"
                  year="2027"
                  haloColor={p.canvas}
                />
              </div>
              <div className="mg-palette-card__swatches">
                {[p.canvas, p.sand, p.ink, p.accent, p.accent2].map((hex) => (
                  <span key={hex} className="mg-swatch-chip">
                    <i style={{ background: hex }} />
                    <span>{hex}</span>
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 10-Pair Verification Grid */}
      <section className="mg-specimen__section" aria-label="Pair test matrix">
        <div className="mg-specimen__subhead">
          <span className="mg-kicker">PAIR MATRIX · HERO / CARD / CREST SCALE VERIFICATION</span>
        </div>
        <div className="mg-specimen__grid">
          {SPECIMEN_PAIRS.map((pair) => {
            const input = {
              partnerA: pair.partnerA,
              partnerB: pair.partnerB,
              lang: pair.lang,
              year: "2027",
              mode: pair.mode,
              overrideA: pair.overrideA,
              overrideB: pair.overrideB,
            };
            const layout = computeMonogramLayout(input);
            const crestLayout = computeMonogramLayout({ ...input, compact: true });
            return (
              <article key={pair.id} className="mg-specimen-card">
                <div className="mg-specimen-card__head">
                  <strong className="mg-specimen-card__label">{pair.label}</strong>
                  <span className="mg-specimen-card__badge">{layout.mode}</span>
                </div>

                <div className="mg-specimen-card__stage">
                  <div className="mg-specimen-card__hero">
                    <MonogramSvg layout={layout} variant="full" />
                  </div>
                  <div className="mg-specimen-card__scales">
                    <div className="mg-specimen-card__mini">
                      <MonogramSvg layout={layout} variant="full" />
                      <span className="mg-mono">56px</span>
                    </div>
                    <div className="mg-specimen-card__crest">
                      <MonogramSvg layout={crestLayout} variant="crest" />
                      <span className="mg-mono">28px</span>
                    </div>
                  </div>
                </div>

                <p className="mg-specimen-card__note">{pair.note}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Interactive Custom Tester */}
      <section className="mg-specimen__section mg-specimen__tester" aria-label="Custom pair tester">
        <div className="mg-specimen__subhead">
          <span className="mg-kicker">INTERACTIVE PAIR TESTER</span>
        </div>
        <div className="mg-tester-grid">
          <div className="mg-tester-controls">
            <label className="mg-field">
              <span>Partner A</span>
              <input value={customA} onChange={(e) => setCustomA(e.target.value)} />
            </label>
            <label className="mg-field">
              <span>Partner B</span>
              <input value={customB} onChange={(e) => setCustomB(e.target.value)} />
            </label>
            <div className="mg-mode-pills">
              {(["auto", "interlock", "diagonal-seal", "rule-counter"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  className={customMode === m ? "mg-pill is-active" : "mg-pill"}
                  onClick={() => setCustomMode(m)}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
          <div className="mg-tester-preview">
            <TesterPreview a={customA} b={customB} mode={customMode} />
          </div>
        </div>
      </section>
    </div>
  );
}

/** Validates typed names before handing them to the engine (which throws on unusable input). */
function TesterPreview({ a, b, mode }: { a: string; b: string; mode: MonogramModePreference }) {
  const deva = /[ऀ-ॿ]/;
  const latin = /[A-Za-z]/;
  const bothDeva = deva.test(a) && deva.test(b);
  const bothLatin = latin.test(a) && latin.test(b);
  if (!bothDeva && !bothLatin) {
    return <p className="mg-mono">Type two names in the same script (Latin or Devanagari).</p>;
  }
  return (
    <MonogramMark partnerA={a} partnerB={b} lang={bothDeva ? "hi" : "en"} year="2027" mode={mode} />
  );
}
