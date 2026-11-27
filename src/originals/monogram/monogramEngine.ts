/**
 * Deterministic typographic monogram engine: Latin + Devanagari / Marathi.
 *
 * Pure geometry shared by `<MonogramMark />` (live SVG), `<Hero />` (the kinetic lock-up renders
 * each glyph in this same 400×400 space, so the locked frame is pixel-identical), and
 * `monogramExport.ts` (SVG + 2048 px PNG).
 */
import type { Lang } from "../core";

export type LatinLockupMode = "interlock" | "diagonal-seal" | "rule-counter";
export type DevanagariLockupMode = "shirorekha-rail" | "vertical-seal";
export type MonogramModePreference = "auto" | LatinLockupMode;
export type LetterGeometry = "diagonal" | "curved" | "stem";

export interface MonogramInput {
  /** Partner A first name (the initial / akshara is extracted). */
  partnerA: string;
  /** Partner B first name. */
  partnerB: string;
  /** Script / language controlling extraction & lockup rules. */
  lang: Lang;
  /** Two- or four-digit year stamp, e.g. "2027". */
  year?: string;
  /** Preferred Latin lockup mode ("auto" picks by letterform geometry). */
  mode?: MonogramModePreference;
  /** Optional explicit glyphs (e.g. bare consonants "क" & "स"). */
  overrideA?: string;
  overrideB?: string;
  /**
   * Small-size layout (header crest, ≤ 40 px): Devanagari vertical seals collapse to a
   * side-by-side rail so both aksharas stay legible.
   */
  compact?: boolean;
}

export interface GlyphPlacement {
  x: number;
  /** Alphabetic baseline. */
  y: number;
  fontSize: number;
  italic?: boolean;
  /** Approximate optical centre (for transform origins in the kinetic hero). */
  cx: number;
  cy: number;
}

export interface MonogramLayout {
  script: "latin" | "devanagari";
  lang: Lang;
  glyphA: string;
  glyphB: string;
  yearShort: string;
  yearFull: string;
  latinMode?: LatinLockupMode;
  devaMode?: DevanagariLockupMode;
  /** The mode actually drawn (`latinMode ?? devaMode`). */
  mode: LatinLockupMode | DevanagariLockupMode;
  geomA?: LetterGeometry;
  geomB?: LetterGeometry;
  /** Logical SVG coordinate space (always 400×400 for print/export parity). */
  viewBox: [number, number, number, number];
  a: GlyphPlacement;
  b: GlyphPlacement;
  /** Glyph B gets a background-coloured knockout halo (Latin interlock on solid grounds only). */
  knockoutB: boolean;
  knockoutWidth: number;
  /** Hairline rules (stroked lines). */
  rules: { x1: number; y1: number; x2: number; y2: number; width: number }[];
  /** Filled bars: the extended shirorekha rail, fused exactly onto the glyphs' own headline. */
  rails: { x: number; y: number; w: number; h: number }[];
  /** Centred geometric bindu (Devanagari rail separator). */
  bindu?: { cx: number; cy: number; r: number };
  /** Hairline framing cartouche (Diagonal Seal). */
  frame?: { x: number; y: number; w: number; h: number };
  /** Year / house stamp. */
  stamp?: {
    x: number;
    y: number;
    text: string;
    anchor: "middle" | "end" | "start";
    size: number;
    /** Tracking in SVG units (Latin only; Devanagari is never tracked). */
    tracking: number;
  };
}

const DIAGONAL_LETTERS = new Set(["A", "K", "M", "N", "V", "W", "X", "Y", "Z"]);
const CURVED_LETTERS = new Set(["B", "C", "D", "G", "O", "P", "Q", "R", "S", "U"]);
const NARROW_LETTERS = new Set(["I", "J", "L", "F", "T"]);
const WIDE_LETTERS = new Set(["M", "W", "Q", "G", "O"]);

/**
 * Optical kerning nudges (SVG units in the 400 space) for awkward Latin pairs. Negative pulls the
 * pair closer; positive opens space so heavy serifs and italic terminals never collide.
 */
const PAIR_KERN: Record<string, number> = {
  KS: 14,
  KR: 10,
  KB: 10,
  XS: 12,
  AS: 6,
  SK: 0,
  AV: -18,
  VA: -18,
  AW: -14,
  WA: -14,
  LA: -12,
  TA: -16,
  AT: -14,
  PA: -14,
  FA: -12,
  YA: -16,
  AY: -14,
  OC: -8,
  CO: -6,
  QJ: 8,
  JQ: 8,
  IJ: 10,
  JI: 10,
  MW: 18,
  WM: 18,
  RM: 6,
  MR: 6,
  KA: -6,
  AK: -4,
  SV: -8,
  VS: -8,
};

// ── Devanagari metrics ────────────────────────────────────────────────────────
// Measured from Tiro Devanagari Marathi (canvas scan at 400 px, see README): the headline
// (shirorekha) runs from 0.66 em to 0.7275 em above the baseline across the full advance; upper
// matras (ि ी े ै ो ौ ं) rise to ~1.015 em; lower signs (ु ू ृ, rakar) drop to ~0.28 em.
export const DEVA_METRICS = {
  headTop: 0.7275,
  headBottom: 0.66,
  upperTop: 1.015,
  lowerBottom: 0.28,
} as const;

const VIRAMA = "्";
const DEVA_RANGE = /[ऀ-ॿ]/;
const DEVA_UPPER = /[ँंिीॅेैॉोौ]/;
const DEVA_LOWER = /[ुूृॄॢॣ]|्र/;
const DEVA_CONSONANT = /[ऄ-हक़-ॡॲ-ॿ]/;
const DEVA_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];

export function classifyLatin(ch: string): LetterGeometry {
  const up = ch.toUpperCase();
  if (DIAGONAL_LETTERS.has(up)) return "diagonal";
  if (CURVED_LETTERS.has(up)) return "curved";
  return "stem";
}

export function extractLatinInitial(name: string): string {
  const cleaned = name.trim().normalize("NFKD").replace(/[̀-ͯ]/g, "");
  const match = /[A-Za-z]/.exec(cleaned);
  if (!match) throw new Error(`[monogram] no Latin initial in "${name}"`);
  return match[0].toUpperCase();
}

/**
 * The first complete orthographic syllable (akshara) of a Devanagari word. Never slices by
 * codepoint: `Intl.Segmenter` graphemes, continued across a virama so conjuncts and matras stay
 * intact (`काव्या` → `का`, `सिद्धार्थ` → `सि`, `श्रीया` → `श्री`, `प्रिया` → `प्रि`).
 */
export function extractDevanagariAkshara(name: string, lang: Lang = "hi"): string {
  const trimmed = name.trim();
  if (!DEVA_RANGE.test(trimmed)) throw new Error(`[monogram] no Devanagari akshara in "${name}"`);

  const segmenter = new Intl.Segmenter(lang === "mr" ? "mr" : "hi", { granularity: "grapheme" });
  const clusters = Array.from(segmenter.segment(trimmed), (s) => s.segment);
  const startIdx = clusters.findIndex((c) => DEVA_RANGE.test(c));

  let akshara = clusters[startIdx];
  let idx = startIdx;
  while (
    akshara.endsWith(VIRAMA) &&
    idx + 1 < clusters.length &&
    DEVA_RANGE.test(clusters[idx + 1])
  ) {
    idx += 1;
    akshara += clusters[idx];
  }
  return akshara;
}

export function devaHasUpper(akshara: string): boolean {
  // Reph (र् + consonant) sits above the headline too.
  return DEVA_UPPER.test(akshara) || /^र्./.test(akshara);
}

export function devaHasLower(akshara: string): boolean {
  return DEVA_LOWER.test(akshara);
}

export function devaIsConjunct(akshara: string): boolean {
  return akshara.includes(VIRAMA);
}

/** Estimated advance in em for Tiro Devanagari Marathi (good to ±0.1 em; rails tolerate it). */
export function devaAdvance(akshara: string): number {
  const chars = Array.from(akshara);
  let w = 0;
  chars.forEach((ch, i) => {
    const next = chars[i + 1];
    if (DEVA_CONSONANT.test(ch) || /[ऄ-औ]/.test(ch)) {
      const half = next === VIRAMA;
      const isRakar = ch === "र" && chars[i - 1] === VIRAMA;
      const isReph = ch === "र" && half && i === 0;
      w += isRakar || isReph ? 0 : half ? 0.42 : 0.76;
    } else if (/[ािीोौॉ]/.test(ch)) {
      w += 0.26;
    }
  });
  return Math.max(0.6, w);
}

export function toDevanagariDigits(str: string): string {
  return str.replace(/[0-9]/g, (d) => DEVA_DIGITS[Number(d)] ?? d);
}

/** Auto-select the Latin lockup for any pair of initials. */
export function pickLatinMode(
  a: string,
  b: string,
  pref: MonogramModePreference = "auto",
): LatinLockupMode {
  if (pref !== "auto") return pref;
  if (a === b) return "diagonal-seal";
  const gA = classifyLatin(a);
  const gB = classifyLatin(b);
  if (gA === "stem" && gB === "stem") return "diagonal-seal";
  if (WIDE_LETTERS.has(a) && WIDE_LETTERS.has(b)) return "rule-counter";
  if (
    DIAGONAL_LETTERS.has(a) &&
    DIAGONAL_LETTERS.has(b) &&
    (WIDE_LETTERS.has(a) || WIDE_LETTERS.has(b))
  )
    return "rule-counter";
  return "interlock";
}

/** Rail for clean aksharas; vertical seal when either carries a tall matra or a conjunct. */
export function pickDevanagariMode(a: string, b: string): DevanagariLockupMode {
  const tall = (g: string) => devaHasUpper(g) || devaIsConjunct(g);
  return tall(a) || tall(b) ? "vertical-seal" : "shirorekha-rail";
}

const round = (n: number) => Math.round(n * 100) / 100;

function devaRail(
  glyphA: string,
  glyphB: string,
): Pick<MonogramLayout, "a" | "b" | "rails" | "rules" | "bindu" | "stamp"> & { stampY: number } {
  const { headTop, headBottom, upperTop, lowerBottom } = DEVA_METRICS;
  const wA = devaAdvance(glyphA);
  const wB = devaAdvance(glyphB);
  const gap = 0.42;
  // Fit the row (plus rail overhang) into ~290 units.
  const F = Math.min(150, 290 / (wA + gap + wB + 0.44));
  const total = (wA + gap + wB) * F;
  const left = 200 - total / 2;
  const right = 200 + total / 2;
  const hasUpper = devaHasUpper(glyphA) || devaHasUpper(glyphB);
  const hasLower = devaHasLower(glyphA) || devaHasLower(glyphB);
  // Centre the ink box (top of rail / matras … baseline / lower signs) at y≈200.
  const top = (hasUpper ? upperTop : headTop) * F;
  const bottom = (hasLower ? lowerBottom : 0) * F;
  const baseline = 196 + (top - bottom) / 2;
  const overhang = 0.22 * F;
  const datumY = baseline + bottom + 0.27 * F;
  return {
    a: {
      x: round(left + (wA * F) / 2),
      y: round(baseline),
      fontSize: round(F),
      cx: round(left + (wA * F) / 2),
      cy: round(baseline - 0.4 * F),
    },
    b: {
      x: round(right - (wB * F) / 2),
      y: round(baseline),
      fontSize: round(F),
      cx: round(right - (wB * F) / 2),
      cy: round(baseline - 0.4 * F),
    },
    rails: [
      {
        x: round(left - overhang),
        y: round(baseline - headTop * F),
        w: round(total + overhang * 2),
        h: round((headTop - headBottom) * F),
      },
    ],
    rules: [
      {
        x1: round(left - overhang),
        y1: round(datumY),
        x2: round(right + overhang),
        y2: round(datumY),
        width: 1.4,
      },
    ],
    bindu: {
      cx: round(left + wA * F + (gap * F) / 2),
      cy: round(baseline - 0.3 * F),
      r: round(0.028 * F),
    },
    stampY: round(datumY + 32),
  };
}

export function computeMonogramLayout(input: MonogramInput): MonogramLayout {
  const isIndicScript = input.lang === "hi" || input.lang === "mr";
  const yearFull = (input.year ?? "2027").trim();
  const yearShort = yearFull.slice(-2);
  const base = { lang: input.lang, viewBox: [0, 0, 400, 400] as [number, number, number, number] };

  if (isIndicScript) {
    const glyphA = input.overrideA?.trim() || extractDevanagariAkshara(input.partnerA, input.lang);
    const glyphB = input.overrideB?.trim() || extractDevanagariAkshara(input.partnerB, input.lang);
    const picked = pickDevanagariMode(glyphA, glyphB);
    const devaMode: DevanagariLockupMode = input.compact ? "shirorekha-rail" : picked;
    const yearStamp = toDevanagariDigits(yearFull);
    const common = {
      ...base,
      script: "devanagari" as const,
      glyphA,
      glyphB,
      yearShort: toDevanagariDigits(yearShort),
      yearFull: yearStamp,
      devaMode,
      mode: devaMode,
      knockoutB: false,
      knockoutWidth: 0,
    };

    if (devaMode === "vertical-seal") {
      const { headTop, upperTop, lowerBottom } = DEVA_METRICS;
      const F = 116;
      const topA = (devaHasUpper(glyphA) ? upperTop : headTop) * F;
      const botA = (devaHasLower(glyphA) ? lowerBottom : 0) * F;
      const topB = (devaHasUpper(glyphB) ? upperTop : headTop) * F;
      const botB = (devaHasLower(glyphB) ? lowerBottom : 0) * F;
      const air = 0.2 * F;
      const stampGap = 56;
      const height = topA + botA + air * 2 + topB + botB + stampGap;
      const y0 = (400 - height) / 2;
      const yA = y0 + topA;
      const yRule = yA + botA + air;
      const yB = yRule + air + topB;
      const halfRule = Math.max(devaAdvance(glyphA), devaAdvance(glyphB)) * F * 0.42;
      return {
        ...common,
        a: { x: 200, y: round(yA), fontSize: F, cx: 200, cy: round(yA - 0.4 * F) },
        b: { x: 200, y: round(yB), fontSize: F, cx: 200, cy: round(yB - 0.4 * F) },
        rules: [
          {
            x1: round(200 - halfRule),
            y1: round(yRule),
            x2: round(200 + halfRule),
            y2: round(yRule),
            width: 1.4,
          },
        ],
        rails: [],
        stamp: {
          x: 200,
          y: round(yB + botB + stampGap - 6),
          text: yearStamp,
          anchor: "middle",
          size: 20,
          tracking: 0,
        },
      };
    }

    const rail = devaRail(glyphA, glyphB);
    return {
      ...common,
      a: rail.a,
      b: rail.b,
      rails: rail.rails,
      rules: rail.rules,
      bindu: rail.bindu,
      stamp: { x: 200, y: rail.stampY, text: yearStamp, anchor: "middle", size: 20, tracking: 0 },
    };
  }

  // ── Latin ──────────────────────────────────────────────────────────────────
  const glyphA = input.overrideA?.trim().toUpperCase() || extractLatinInitial(input.partnerA);
  const glyphB = input.overrideB?.trim().toUpperCase() || extractLatinInitial(input.partnerB);
  const geomA = classifyLatin(glyphA);
  const geomB = classifyLatin(glyphB);
  const latinMode = pickLatinMode(glyphA, glyphB, input.mode);
  const common = {
    ...base,
    script: "latin" as const,
    glyphA,
    glyphB,
    yearShort,
    yearFull,
    latinMode,
    mode: latinMode,
    geomA,
    geomB,
    rails: [],
  };

  if (latinMode === "diagonal-seal") {
    // I1 upper-left, I2 lower-right across a 45° hairline inside a square cartouche.
    const narrowA = NARROW_LETTERS.has(glyphA) ? 4 : 0;
    const narrowB = NARROW_LETTERS.has(glyphB) ? -4 : 0;
    const F = 134;
    return {
      ...common,
      a: { x: 138 + narrowA, y: 174, fontSize: F, cx: 138 + narrowA, cy: 174 - 0.36 * F },
      b: {
        x: 262 + narrowB,
        y: 300,
        fontSize: F,
        italic: true,
        cx: 262 + narrowB,
        cy: 300 - 0.36 * F,
      },
      knockoutB: false,
      knockoutWidth: 0,
      rules: [{ x1: 112, y1: 288, x2: 288, y2: 112, width: 1.35 }],
      frame: { x: 40, y: 40, w: 320, h: 320 },
      stamp: { x: 70, y: 334, text: `EST. ${yearShort}`, anchor: "start", size: 16, tracking: 3.2 },
    };
  }

  if (latinMode === "rule-counter") {
    // Aesop / Celine minimal: two capitals either side of a tall architectural rule.
    const wide = WIDE_LETTERS.has(glyphA) || WIDE_LETTERS.has(glyphB);
    const F = wide ? 142 : 156;
    const offset = WIDE_LETTERS.has(glyphA) && WIDE_LETTERS.has(glyphB) ? 94 : 84;
    return {
      ...common,
      a: { x: 200 - offset, y: 244, fontSize: F, cx: 200 - offset, cy: 244 - 0.36 * F },
      b: { x: 200 + offset, y: 244, fontSize: F, cx: 200 + offset, cy: 244 - 0.36 * F },
      knockoutB: false,
      knockoutWidth: 0,
      rules: [{ x1: 200, y1: 86, x2: 200, y2: 294, width: 1.35 }],
      stamp: {
        x: 200,
        y: 340,
        text: `EST. ${yearFull}`,
        anchor: "middle",
        size: 16,
        tracking: 3.2,
      },
    };
  }

  // Interlock Axis: pair-specific optical kerning, I2 stepped down and italic, with a canvas-
  // coloured knockout halo where strokes cross (solid grounds only).
  const kern = PAIR_KERN[`${glyphA}${glyphB}`] ?? 0;
  const widthAdjA = WIDE_LETTERS.has(glyphA) ? 14 : NARROW_LETTERS.has(glyphA) ? -14 : 0;
  const widthAdjB = WIDE_LETTERS.has(glyphB) ? 14 : NARROW_LETTERS.has(glyphB) ? -14 : 0;
  const halfSpan = Math.max(40, Math.min(72, 54 + (widthAdjA + widthAdjB) * 0.45 + kern * 0.5));
  const F = WIDE_LETTERS.has(glyphA) || WIDE_LETTERS.has(glyphB) ? 182 : 196;
  const ax = 200 - halfSpan;
  const bx = 200 + halfSpan + 6;
  return {
    ...common,
    a: { x: ax, y: 226, fontSize: F, cx: ax, cy: 226 - 0.36 * F },
    b: { x: bx, y: 242, fontSize: F, italic: true, cx: bx, cy: 242 - 0.36 * F },
    knockoutB: true,
    knockoutWidth: 9,
    rules: [{ x1: 76, y1: 300, x2: 324, y2: 300, width: 1.35 }],
    stamp: {
      x: 200,
      y: 340,
      text: `${glyphA} / ${glyphB} · ${yearShort}`,
      anchor: "middle",
      size: 18,
      tracking: 4.6,
    },
  };
}

/** Curated verification pairs for the specimen sheet (Latin + Hindi + Marathi). */
export interface SpecimenPair {
  id: string;
  label: string;
  partnerA: string;
  partnerB: string;
  lang: Lang;
  mode?: MonogramModePreference;
  overrideA?: string;
  overrideB?: string;
  note: string;
}

export const SPECIMEN_PAIRS: readonly SpecimenPair[] = [
  {
    id: "ks-auto",
    label: "K & S · Interlock (demo)",
    partnerA: "Kavya",
    partnerB: "Siddharth",
    lang: "en",
    note: "Diagonal + curved → interlock axis, kerned so the S terminal clears the K leg",
  },
  {
    id: "aa-auto",
    label: "A & A · Diagonal Seal",
    partnerA: "Aarav",
    partnerB: "Ananya",
    lang: "en",
    note: "Identical initials → 45° hairline and cartouche; they never collide",
  },
  {
    id: "mw-auto",
    label: "M & W · Rule & Counter",
    partnerA: "Meera",
    partnerB: "Waseem",
    lang: "en",
    note: "Two wide diagonals → tall Aesop-style axis rule",
  },
  {
    id: "ij-auto",
    label: "I & J · Diagonal Seal",
    partnerA: "Ishaan",
    partnerB: "Jiya",
    lang: "en",
    note: "Two narrow stems → seal, balanced without crowding",
  },
  {
    id: "av-interlock",
    label: "A & V · Interlock",
    partnerA: "Aditi",
    partnerB: "Vikram",
    lang: "en",
    mode: "interlock",
    note: "Counter-angled diagonals pulled tight by the kerning table (−18)",
  },
  {
    id: "qj-rule",
    label: "Q & J · Rule & Counter",
    partnerA: "Qasim",
    partnerB: "Jhanvi",
    lang: "en",
    mode: "rule-counter",
    note: "The Q tail kept clear of the narrow J",
  },
  {
    id: "deva-bare",
    label: "क & स · Shirorekha Rail",
    partnerA: "कविता",
    partnerB: "समीर",
    lang: "hi",
    overrideA: "क",
    overrideB: "स",
    note: "One rail fused onto both headlines (0.66–0.73 em), bindu between, no tracking",
  },
  {
    id: "deva-demo",
    label: "का & सि · Vertical Seal (demo)",
    partnerA: "काव्या",
    partnerB: "सिद्धार्थ",
    lang: "hi",
    note: "Akshara extraction (का + सि); the ि matra triggers the stacked seal",
  },
  {
    id: "deva-conjunct",
    label: "श्री & प्रि · Conjuncts",
    partnerA: "श्रीया",
    partnerB: "प्रिया",
    lang: "hi",
    note: "Segmenter + virama continuation keeps conjuncts whole",
  },
  {
    id: "marathi-locl",
    label: "ल & श · Marathi forms",
    partnerA: "लक्ष्मी",
    partnerB: "शंतनू",
    lang: "mr",
    overrideA: "ल",
    overrideB: "श",
    note: "lang=mr in Tiro Devanagari Marathi gives the Marathi ल and श",
  },
];
