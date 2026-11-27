/**
 * `<MonogramMark />`: live inline SVG monogram backed by `monogramEngine.ts`.
 * Crisp at 28 px (header crest), 96 px (colophon) and hero scale. `<MonogramSvg parts>` draws a
 * subset of the lockup in the same 400×400 space; the kinetic hero uses it per moving piece.
 */
import type { CSSProperties } from "react";
import { computeMonogramLayout, type MonogramInput, type MonogramLayout } from "./monogramEngine";

export type MonogramPart = "structure" | "a" | "b" | "stamp";
const ALL_PARTS: readonly MonogramPart[] = ["structure", "a", "b", "stamp"];

export type MonogramVariant = "full" | "crest";

const LATIN_DISPLAY = '"Fraunces", Georgia, serif';
const DEVA_DISPLAY = '"Tiro Devanagari Marathi", "Noto Serif Devanagari", serif';
const LATIN_MONO = '"IBM Plex Mono", ui-monospace, monospace';
const DEVA_SANS = '"Noto Sans Devanagari", sans-serif';

export function MonogramSvg({
  layout,
  variant = "full",
  parts = ALL_PARTS,
  halo = true,
  haloColor = "var(--mg-canvas, #F6F2EB)",
  className,
  style,
  label,
}: {
  layout: MonogramLayout;
  variant?: MonogramVariant;
  parts?: readonly MonogramPart[];
  /** Draw the interlock knockout halo (solid grounds only; never over photographs). */
  halo?: boolean;
  haloColor?: string;
  className?: string;
  style?: CSSProperties;
  label?: string;
}) {
  const isIndic = layout.script === "devanagari";
  const crest = variant === "crest";
  // Hairlines vanish at 28 px: thicken structure strokes for the crest.
  const boost = crest ? 2.6 : 1;
  const show = (p: MonogramPart) => parts.includes(p);
  const knockout = halo && layout.knockoutB;
  const glyphStyle = (italic?: boolean): CSSProperties => ({
    fontFamily: isIndic ? DEVA_DISPLAY : LATIN_DISPLAY,
    fontWeight: isIndic ? 400 : 350,
    fontStyle: italic ? "italic" : "normal",
    fontVariationSettings: isIndic ? undefined : '"opsz" 144, "SOFT" 28',
    letterSpacing: isIndic ? 0 : undefined,
  });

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
      data-mode={layout.mode}
    >
      {show("structure") && (
        <g fill="currentColor" stroke="currentColor">
          {layout.frame && (
            <rect
              x={layout.frame.x}
              y={layout.frame.y}
              width={layout.frame.w}
              height={layout.frame.h}
              fill="none"
              strokeWidth={1.35 * boost}
              opacity={0.78}
            />
          )}
          {layout.rules.map((r, i) => (
            <line
              key={i}
              x1={r.x1}
              y1={r.y1}
              x2={r.x2}
              y2={r.y2}
              strokeWidth={r.width * boost}
              opacity={crest ? 0.9 : 0.72}
            />
          ))}
          {layout.rails.map((r, i) => (
            <rect key={`r${i}`} x={r.x} y={r.y} width={r.w} height={r.h} stroke="none" />
          ))}
          {layout.bindu && (
            <circle
              cx={layout.bindu.cx}
              cy={layout.bindu.cy}
              r={layout.bindu.r * (crest ? 1.4 : 1)}
              stroke="none"
            />
          )}
        </g>
      )}

      {show("a") && (
        <text
          x={layout.a.x}
          y={layout.a.y}
          textAnchor="middle"
          fill="currentColor"
          fontSize={layout.a.fontSize}
          style={glyphStyle(layout.a.italic)}
        >
          {layout.glyphA}
        </text>
      )}

      {show("b") && (
        <text
          x={layout.b.x}
          y={layout.b.y}
          textAnchor="middle"
          fill="currentColor"
          fontSize={layout.b.fontSize}
          stroke={knockout ? haloColor : undefined}
          strokeWidth={knockout ? layout.knockoutWidth * (crest ? 1.3 : 1) : undefined}
          strokeLinejoin={knockout ? "round" : undefined}
          style={{
            ...glyphStyle(layout.b.italic),
            paintOrder: knockout ? "stroke fill" : undefined,
          }}
        >
          {layout.glyphB}
        </text>
      )}

      {show("stamp") && !crest && layout.stamp && (
        <text
          x={layout.stamp.x}
          y={layout.stamp.y}
          textAnchor={layout.stamp.anchor}
          fill="currentColor"
          opacity={0.8}
          fontSize={layout.stamp.size}
          style={{
            fontFamily: isIndic ? DEVA_SANS : LATIN_MONO,
            fontWeight: 500,
            letterSpacing: isIndic ? 0 : layout.stamp.tracking,
          }}
        >
          {layout.stamp.text}
        </text>
      )}
    </svg>
  );
}

export interface MonogramMarkProps extends MonogramInput {
  variant?: MonogramVariant;
  haloColor?: string;
  className?: string;
  style?: CSSProperties;
  /** Accessible label; omit to mark decorative. */
  label?: string;
}

export function MonogramMark({
  variant = "full",
  haloColor,
  className,
  style,
  label,
  ...input
}: MonogramMarkProps) {
  const layout = computeMonogramLayout({ ...input, compact: input.compact ?? variant === "crest" });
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
