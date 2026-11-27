/**
 * `<MonogramMark />` — Live inline SVG monogram component backed by `monogramEngine.ts`.
 * Renders crisp at 28 px header crest scale, 96 px colophon scale, and 260 px hero scale.
 */
import type { CSSProperties } from "react";
import { computeMonogramLayout, type MonogramInput, type MonogramLayout } from "./monogramEngine";

export interface MonogramMarkProps extends MonogramInput {
  /** Render density preset: "crest" hides micro year stamp for crisp 28–36 px legibility. */
  variant?: "full" | "crest" | "minimal";
  /** Background colour used for the Latin interlock knockout halo (defaults to var(--mg-canvas)). */
  haloColor?: string;
  className?: string;
  style?: CSSProperties;
  /** Accessible label; omit to mark decorative. */
  label?: string;
}

export function MonogramSvg({
  layout,
  variant = "full",
  haloColor = "var(--mg-canvas, #F6F2EB)",
  className,
  style,
  label,
}: {
  layout: MonogramLayout;
  variant?: "full" | "crest" | "minimal";
  haloColor?: string;
  className?: string;
  style?: CSSProperties;
  label?: string;
}) {
  const isIndic = layout.script === "devanagari";
  const fontFamily = isIndic
    ? '"Tiro Devanagari Marathi", "Noto Serif Devanagari", serif'
    : '"Fraunces", Georgia, serif';
  const monoFamily = isIndic
    ? '"Noto Sans Devanagari", sans-serif'
    : '"IBM Plex Mono", ui-monospace, monospace';

  const showStamp = variant === "full" && Boolean(layout.stamp);
  const strokeBoost = variant === "crest" ? 2.4 : 1;

  // At 28 px header crest size, switch tall Devanagari vertical seals to a compact side-by-side
  // layout (`का · सि`) so both aksharas remain crisp and unmistakable.
  const compactDevaCrest = variant === "crest" && isIndic && layout.devaMode === "vertical-seal";
  const aPos = compactDevaCrest ? { x: 116, y: 252, fontSize: 146 } : layout.a;
  const bPos = compactDevaCrest ? { x: 284, y: 252, fontSize: 146 } : layout.b;
  const rules = compactDevaCrest
    ? [{ x1: 54, y1: 318, x2: 346, y2: 318, width: 1.4 }]
    : layout.rules;
  const bindu = compactDevaCrest ? { cx: 200, cy: 206, r: 5.5 } : layout.bindu;

  return (
    <svg
      viewBox={layout.viewBox.join(" ")}
      className={className ? `mg-mark ${className}` : "mg-mark"}
      style={style}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      lang={layout.lang}
      data-script={isIndic ? "indic" : undefined}
      data-mode={layout.latinMode ?? layout.devaMode}
    >
      {layout.frame && (
        <rect
          x={layout.frame.x}
          y={layout.frame.y}
          width={layout.frame.w}
          height={layout.frame.h}
          rx={layout.frame.rx}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.35 * strokeBoost}
          opacity={0.78}
        />
      )}

      {/* Architectural hairline rules */}
      {rules.map((r, i) => (
        <line
          key={i}
          x1={r.x1}
          y1={r.y1}
          x2={r.x2}
          y2={r.y2}
          stroke="currentColor"
          strokeWidth={r.width * strokeBoost}
          opacity={variant === "crest" ? 0.9 : 0.72}
        />
      ))}

      {/* Centred geometric bindu for Devanagari lockups */}
      {bindu && (
        <circle
          cx={bindu.cx}
          cy={bindu.cy}
          r={bindu.r * (variant === "crest" ? 1.35 : 1)}
          fill="currentColor"
        />
      )}

      {/* Primary initial / akshara A */}
      <text
        x={aPos.x}
        y={aPos.y}
        textAnchor="middle"
        fill="currentColor"
        style={{
          fontFamily,
          fontSize: `${aPos.fontSize}px`,
          fontWeight: isIndic ? 400 : 350,
          fontStyle: "italic" in aPos && aPos.italic ? "italic" : "normal",
          fontVariationSettings: isIndic ? undefined : '"opsz" 144, "SOFT" 28',
          letterSpacing: isIndic ? 0 : undefined,
        }}
      >
        {layout.glyphA}
      </text>

      {/* Secondary initial / akshara B (with Latin interlock halo) */}
      <text
        x={bPos.x}
        y={bPos.y}
        textAnchor="middle"
        fill="currentColor"
        stroke={layout.knockoutB ? haloColor : "none"}
        strokeWidth={layout.knockoutB ? layout.knockoutWidth * (variant === "crest" ? 1.2 : 1) : 0}
        strokeLinejoin="round"
        style={{
          fontFamily,
          fontSize: `${bPos.fontSize}px`,
          fontWeight: isIndic ? 400 : 350,
          fontStyle: "italic" in bPos && bPos.italic ? "italic" : "normal",
          fontVariationSettings: isIndic ? undefined : '"opsz" 144, "SOFT" 28',
          paintOrder: layout.knockoutB ? "stroke fill" : undefined,
          letterSpacing: isIndic ? 0 : undefined,
        }}
      >
        {layout.glyphB}
      </text>

      {/* Micro year / house edition stamp */}
      {showStamp && layout.stamp && (
        <text
          x={layout.stamp.x}
          y={layout.stamp.y}
          textAnchor={layout.stamp.anchor}
          fill="currentColor"
          opacity={0.78}
          style={{
            fontFamily: monoFamily,
            fontSize: isIndic ? "22px" : "20px",
            fontWeight: 500,
            letterSpacing: isIndic ? 0 : "0.24em",
          }}
        >
          {layout.stamp.text}
        </text>
      )}
    </svg>
  );
}

export function MonogramMark({
  partnerA,
  partnerB,
  lang,
  year,
  mode,
  overrideA,
  overrideB,
  variant = "full",
  haloColor,
  className,
  style,
  label,
}: MonogramMarkProps) {
  const layout = computeMonogramLayout({
    partnerA,
    partnerB,
    lang,
    year,
    mode,
    overrideA,
    overrideB,
  });

  return (
    <MonogramSvg
      layout={layout}
      variant={variant}
      haloColor={haloColor}
      className={className}
      style={style}
      label={label}
    />
  );
}
