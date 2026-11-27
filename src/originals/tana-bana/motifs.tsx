/**
 * Geometric handloom & antique-zari SVG primitives for Tana Bana.
 * Strictly geometric linework (chauk diamonds, korvai temple teeth, muthu beading,
 * gathbandhan interlocking crest, and silk latkan tassels) — zero clipart or live SVG filters.
 */
import type { SymbolId } from "../core";

/** Shared antique spun-zari & silk-thread linear gradients, rendered once at the template root. */
export function ZariDefs() {
  return (
    <svg className="tb-svg-defs" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="tb-zari-h" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8E682B" />
          <stop offset="26%" stopColor="#CFA55B" />
          <stop offset="50%" stopColor="#EDD6A3" />
          <stop offset="76%" stopColor="#C2954B" />
          <stop offset="100%" stopColor="#8E682B" />
        </linearGradient>
        <linearGradient id="tb-zari-v" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#8E682B" />
          <stop offset="30%" stopColor="#CFA55B" />
          <stop offset="52%" stopColor="#EDD6A3" />
          <stop offset="78%" stopColor="#B88B42" />
          <stop offset="100%" stopColor="#8E682B" />
        </linearGradient>
        <linearGradient id="tb-zari-d" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9E7432" />
          <stop offset="45%" stopColor="#EDD6A3" />
          <stop offset="100%" stopColor="#8E682B" />
        </linearGradient>
        <linearGradient id="tb-warp-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--tb-thread-a)" stopOpacity="0.18" />
          <stop offset="25%" stopColor="var(--tb-thread-a)" stopOpacity="0.92" />
          <stop offset="52%" stopColor="#EDD6A3" stopOpacity="0.95" />
          <stop offset="80%" stopColor="var(--tb-thread-a)" stopOpacity="0.88" />
          <stop offset="100%" stopColor="var(--tb-thread-a)" stopOpacity="0.18" />
        </linearGradient>
        <linearGradient id="tb-weft-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--tb-thread-b)" stopOpacity="0.18" />
          <stop offset="25%" stopColor="var(--tb-thread-b)" stopOpacity="0.92" />
          <stop offset="50%" stopColor="#EDD6A3" stopOpacity="0.98" />
          <stop offset="78%" stopColor="var(--tb-thread-b)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--tb-thread-b)" stopOpacity="0.18" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Interlocking geometric gathbandhan crest framing the couple's monogram.
 * Built from crisp nested chauk lozenges, twin interlocking arcs, and muthu corner dots.
 */
export function GathbandhanCrest({
  monogram,
  size = 84,
  className,
}: {
  monogram: string;
  size?: number;
  className?: string;
}) {
  return (
    <div
      className={className ? `tb-crest ${className}` : "tb-crest"}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true">
        {/* Outer chauk lozenge */}
        <polygon
          points="60,6 114,60 60,114 6,60"
          fill="none"
          stroke="url(#tb-zari-d)"
          strokeWidth="1"
          opacity="0.88"
        />
        {/* Inner stitched diamond */}
        <polygon
          points="60,14 106,60 60,106 14,60"
          fill="none"
          stroke="url(#tb-zari-h)"
          strokeWidth="0.7"
          strokeDasharray="2 2.5"
          opacity="0.62"
        />
        {/* Interlocking warp & weft arcs (gathbandhan knot geometry) */}
        <path
          d="M 38 40 C 50 26, 70 26, 82 40 C 94 54, 94 66, 82 80 C 70 94, 50 94, 38 80 C 26 66, 26 54, 38 40 Z"
          fill="none"
          stroke="url(#tb-zari-d)"
          strokeWidth="0.9"
          opacity="0.78"
        />
        {/* Cardinal muthu gold beads */}
        <circle cx="60" cy="6" r="2.2" fill="#EDD6A3" />
        <circle cx="114" cy="60" r="2.2" fill="#EDD6A3" />
        <circle cx="60" cy="114" r="2.2" fill="#EDD6A3" />
        <circle cx="6" cy="60" r="2.2" fill="#EDD6A3" />
      </svg>
      <span className="tb-crest__text" lang="en">
        {monogram}
      </span>
    </div>
  );
}

/**
 * Horizontal woven kinari (selvedge) zari border with korvai temple triangles and muthu beads.
 * Uses viewBox tiling via SVG <pattern> so it stays razor sharp at every viewport width & DPR.
 */
export function ZariKinariBorder({
  className,
  patternId = "tb-kinari",
  flip = false,
}: {
  className?: string;
  patternId?: string;
  flip?: boolean;
}) {
  return (
    <div
      className={className ? `tb-kinari ${className}` : "tb-kinari"}
      aria-hidden="true"
      data-flip={flip ? "" : undefined}
    >
      <svg width="100%" height="18" preserveAspectRatio="none">
        <defs>
          <pattern id={patternId} width="24" height="18" patternUnits="userSpaceOnUse">
            {/* Top & bottom selvedge hairlines */}
            <line
              x1="0"
              y1="2"
              x2="24"
              y2="2"
              stroke="url(#tb-zari-h)"
              strokeWidth="0.85"
              opacity="0.82"
            />
            <line
              x1="0"
              y1="16"
              x2="24"
              y2="16"
              stroke="url(#tb-zari-h)"
              strokeWidth="0.85"
              opacity="0.82"
            />
            {/* Repeating chauk diamond */}
            <polygon
              points="12,4.5 17,9 12,13.5 7,9"
              fill="none"
              stroke="url(#tb-zari-d)"
              strokeWidth="0.8"
              opacity="0.9"
            />
            {/* Central muthu dot */}
            <circle cx="12" cy="9" r="1.15" fill="#EDD6A3" opacity="0.9" />
            {/* Interstitial korvai tick */}
            <circle cx="0" cy="9" r="0.9" fill="#CFA55B" opacity="0.65" />
            <circle cx="24" cy="9" r="0.9" fill="#CFA55B" opacity="0.65" />
          </pattern>
        </defs>
        <rect width="100%" height="18" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

/** Minimal geometric chauk buti divider flanked by hairline antique-zari threads. */
export function ButiDivider({
  className,
  tone = "silk",
}: {
  className?: string;
  tone?: "silk" | "tussar";
}) {
  return (
    <div
      className={className ? `tb-buti ${className}` : "tb-buti"}
      data-tone={tone}
      aria-hidden="true"
    >
      <span className="tb-buti__line" />
      <svg width="34" height="16" viewBox="0 0 34 16">
        <polygon
          points="17,1.5 24,8 17,14.5 10,8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle cx="17" cy="8" r="1.8" fill="currentColor" />
        <circle cx="4" cy="8" r="1.2" fill="currentColor" opacity="0.7" />
        <circle cx="30" cy="8" r="1.2" fill="currentColor" opacity="0.7" />
      </svg>
      <span className="tb-buti__line" />
    </div>
  );
}

/** Delicate handloom silk-and-zari tassel (latkan) that sways gently in idle loops. */
export function ZariTassel({
  className,
  side,
}: {
  className?: string;
  side?: "left" | "right" | "center";
}) {
  return (
    <svg
      className={className ? `tb-tassel ${className}` : "tb-tassel"}
      data-side={side}
      viewBox="0 0 24 72"
      width="20"
      height="60"
      aria-hidden="true"
    >
      {/* Hanging spun-gold cord */}
      <line x1="12" y1="0" x2="12" y2="20" stroke="url(#tb-zari-v)" strokeWidth="1.1" />
      {/* Woven zari bead knot */}
      <circle cx="12" cy="22" r="3.4" fill="url(#tb-zari-d)" />
      <rect x="8.5" y="25.5" width="7" height="3.2" rx="1.4" fill="#EDD6A3" opacity="0.9" />
      {/* Silk tassel strands */}
      <line
        x1="9.5"
        y1="29"
        x2="6.5"
        y2="62"
        stroke="url(#tb-zari-v)"
        strokeWidth="0.9"
        opacity="0.82"
      />
      <line
        x1="10.8"
        y1="29"
        x2="9.2"
        y2="67"
        stroke="url(#tb-zari-v)"
        strokeWidth="0.95"
        opacity="0.92"
      />
      <line x1="12" y1="29" x2="12" y2="70" stroke="#EDD6A3" strokeWidth="1" opacity="0.95" />
      <line
        x1="13.2"
        y1="29"
        x2="14.8"
        y2="67"
        stroke="url(#tb-zari-v)"
        strokeWidth="0.95"
        opacity="0.92"
      />
      <line
        x1="14.5"
        y1="29"
        x2="17.5"
        y2="62"
        stroke="url(#tb-zari-v)"
        strokeWidth="0.9"
        opacity="0.82"
      />
    </svg>
  );
}

/** Minimal opt-in geometric invocation emblem (never clipart; only renders when configured). */
export function InvocationEmblem({ symbol }: { symbol?: SymbolId }) {
  if (!symbol || symbol === "none") return null;
  return (
    <svg
      className="tb-invocation-mark"
      viewBox="0 0 36 22"
      width="32"
      height="20"
      aria-hidden="true"
    >
      <path
        d="M 4 11 L 12 11 M 24 11 L 32 11 M 18 3 L 24 11 L 18 19 L 12 11 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="18" cy="11" r="2" fill="currentColor" />
    </svg>
  );
}
