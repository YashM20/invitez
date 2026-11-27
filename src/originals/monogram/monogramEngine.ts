/**
 * Deterministic Typographic Monogram Engine — Latin + Devanagari / Marathi.
 *
 * Pure geometry & layout solver shared by `<MonogramMark />` (live SVG),
 * `<Hero />` (kinetic scroll lock-up), and `monogramExport.ts` (2048px PNG + SVG).
 */
import type { Lang } from "../core";

export type LatinLockupMode = "interlock" | "diagonal-seal" | "rule-counter";
export type DevanagariLockupMode = "shirorekha-rail" | "vertical-seal";
export type MonogramModePreference = "auto" | LatinLockupMode;
export type LetterGeometry = "diagonal" | "curved" | "stem";

export interface MonogramInput {
  /** Partner A first name (or explicit override glyph). */
  partnerA: string;
  /** Partner B first name (or explicit override glyph). */
  partnerB: string;
  /** Script / language controlling extraction & lockup rules. */
  lang: Lang;
  /** Two- or four-digit year stamp, e.g. "2027". */
  year?: string;
  /** Preferred Latin lockup mode ("auto" picks by letterform geometry). */
  mode?: MonogramModePreference;
  /** Optional explicit override glyphs (e.g. bare consonants "क" & "स"). */
  overrideA?: string;
  overrideB?: string;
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
  geomA?: LetterGeometry;
  geomB?: LetterGeometry;
  /** Logical SVG coordinate space (always square 400×400 for print/export parity). */
  viewBox: [number, number, number, number];
  /** Positions & optical metrics inside the 400×400 space. */
  a: { x: number; y: number; fontSize: number; italic?: boolean };
  b: { x: number; y: number; fontSize: number; italic?: boolean };
  /** Whether glyph B uses a background-coloured stroke knockout halo (Latin interlock only). */
  knockoutB: boolean;
  knockoutWidth: number;
  /** Decorative architectural rule(s) in 400×400 space. */
  rules: { x1: number; y1: number; x2: number; y2: number; width: number }[];
  /** Optional centred geometric bindu dot (Devanagari shirorekha/vertical seal). */
  bindu?: { cx: number; cy: number; r: number };
  /** Optional hairline framing cartouche (Diagonal Seal). */
  frame?: { x: number; y: number; w: number; h: number; rx: number };
  /** Optional micro year stamp coordinates. */
  stamp?: { x: number; y: number; text: string; anchor: "middle" | "end" | "start" };
}

const DIAGONAL_LETTERS = new Set(["A", "K", "M", "N", "V", "W", "X", "Y", "Z"]);
const CURVED_LETTERS = new Set(["B", "C", "D", "G", "O", "P", "Q", "R", "S", "U"]);
const NARROW_LETTERS = new Set(["I", "J", "L", "F", "T"]);
const WIDE_LETTERS = new Set(["M", "W", "Q", "G", "O"]);

/**
 * Optical kerning nudges (in SVG units within 400×400 space) for classic Latin pairs.
 * Negative pulls the pair closer; positive opens space so heavy serifs never collide.
 */
const PAIR_KERN: Record<string, number> = {
  KS: 2,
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

/** Devanagari virama (halant) and attaching vowel signs / diacritics. */
const VIRAMA = "\u094D";
const DEVA_RANGE = /[\u0900-\u097F]/;
const TALL_OR_WIDE_MATRA = /[\u093F\u0940\u0941\u0942\u0943\u0944\u0947\u0948\u094B\u094C\u094D]/;
const DEVA_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];

export function classifyLatin(ch: string): LetterGeometry {
  const up = ch.toUpperCase();
  if (DIAGONAL_LETTERS.has(up)) return "diagonal";
  if (CURVED_LETTERS.has(up)) return "curved";
  return "stem";
}

export function extractLatinInitial(name: string): string {
  const cleaned = name
    .trim()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "");
  const match = /[A-Za-z]/.exec(cleaned);
  return match ? match[0].toUpperCase() : "A";
}

/**
 * Extract the first complete orthographic syllable (akshara) from a Devanagari word.
 * Never slices by codepoint [0]: uses `Intl.Segmenter` and continues across virama (`्`)
 * so conjuncts + matras (`काव्या` → `का`, `सिद्धार्थ` → `सि`, `श्रीया` → `श्री`, `प्रिया` → `प्रि`)
 * stay intact and never render broken half-forms.
 */
export function extractDevanagariAkshara(name: string, lang: Lang = "hi"): string {
  const trimmed = name.trim();
  if (!trimmed) return "क";
  if (!DEVA_RANGE.test(trimmed)) return trimmed[0] ?? "क";

  const segmenter = new Intl.Segmenter(lang === "mr" ? "mr" : "hi", { granularity: "grapheme" });
  const clusters = Array.from(segmenter.segment(trimmed), (s) => s.segment);
  if (clusters.length === 0) return trimmed;

  // Walk from the first Devanagari cluster; merge any virama-linked conjunct cluster chain.
  const startIdx = clusters.findIndex((c) => DEVA_RANGE.test(c));
  if (startIdx < 0) return clusters[0];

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

export function hasTallOrWideDevaAttachment(akshara: string): boolean {
  return TALL_OR_WIDE_MATRA.test(akshara) || akshara.length >= 3;
}

export function toDevanagariDigits(str: string): string {
  return str.replace(/[0-9]/g, (d) => DEVA_DIGITS[Number(d)] ?? d);
}

/** Auto-select the strongest architectural Latin lockup mode for any pair of initials. */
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
  return "interlock";
}

/** Auto-select Devanagari lockup: shirorekha rail for clean syllables, vertical seal for tall/conjunct aksharas. */
export function pickDevanagariMode(a: string, b: string): DevanagariLockupMode {
  if (hasTallOrWideDevaAttachment(a) || hasTallOrWideDevaAttachment(b)) {
    return "vertical-seal";
  }
  return "shirorekha-rail";
}

export function computeMonogramLayout(input: MonogramInput): MonogramLayout {
  const isIndicScript = input.lang === "hi" || input.lang === "mr";
  const yearFull = (input.year ?? "2027").trim();
  const yearShort = yearFull.slice(-2);

  if (isIndicScript) {
    const glyphA = input.overrideA?.trim() || extractDevanagariAkshara(input.partnerA, input.lang);
    const glyphB = input.overrideB?.trim() || extractDevanagariAkshara(input.partnerB, input.lang);
    const devaMode = pickDevanagariMode(glyphA, glyphB);
    const yearStamp = toDevanagariDigits(yearFull);

    if (devaMode === "vertical-seal") {
      // Clean horizontal hairline rule (no bindu touching upper matra loops) + generous clearance
      // so tall matras (ि, ी, ै) on Akshara2 have crisp air below the divider.
      return {
        script: "devanagari",
        lang: input.lang,
        glyphA,
        glyphB,
        yearShort: toDevanagariDigits(yearShort),
        yearFull: yearStamp,
        devaMode,
        viewBox: [0, 0, 400, 400],
        a: { x: 200, y: 146, fontSize: 112 },
        b: { x: 200, y: 318, fontSize: 112 },
        knockoutB: false,
        knockoutWidth: 0,
        rules: [{ x1: 120, y1: 184, x2: 280, y2: 184, width: 1.5 }],
        stamp: { x: 200, y: 376, text: yearStamp, anchor: "middle" },
      };
    }

    // Shirorekha Unification: both bare aksharas aligned on a single baseline with an intentional
    // wide architectural overline (clear gap above glyph shirorekhas — zero double-bar clash),
    // centred bindu separator, and lower datum hairline.
    return {
      script: "devanagari",
      lang: input.lang,
      glyphA,
      glyphB,
      yearShort: toDevanagariDigits(yearShort),
      yearFull: yearStamp,
      devaMode,
      viewBox: [0, 0, 400, 400],
      a: { x: 128, y: 248, fontSize: 142 },
      b: { x: 272, y: 248, fontSize: 142 },
      knockoutB: false,
      knockoutWidth: 0,
      rules: [
        // Architectural overline framing bar with generous air above natural glyph shirorekha
        { x1: 68, y1: 116, x2: 332, y2: 116, width: 1.4 },
        // Lower architectural datum hairline
        { x1: 68, y1: 298, x2: 332, y2: 298, width: 1.4 },
      ],
      bindu: { cx: 200, cy: 208, r: 4.2 },
      stamp: { x: 200, y: 344, text: yearStamp, anchor: "middle" },
    };
  }

  // ── Latin Engine ──────────────────────────────────────────────────────────
  const glyphA = input.overrideA?.trim().toUpperCase() || extractLatinInitial(input.partnerA);
  const glyphB = input.overrideB?.trim().toUpperCase() || extractLatinInitial(input.partnerB);
  const geomA = classifyLatin(glyphA);
  const geomB = classifyLatin(glyphB);
  const latinMode = pickLatinMode(glyphA, glyphB, input.mode);
  const pairKey = `${glyphA}${glyphB}`;

  if (latinMode === "diagonal-seal") {
    // Upper-left I1, lower-right I2 across a razor-thin 45° architectural hairline slash
    // inside a crisp square cartouche with tabular year stamp in lower-left.
    const narrowA = NARROW_LETTERS.has(glyphA) ? 4 : 0;
    const narrowB = NARROW_LETTERS.has(glyphB) ? -4 : 0;
    return {
      script: "latin",
      lang: input.lang,
      glyphA,
      glyphB,
      yearShort,
      yearFull,
      latinMode,
      geomA,
      geomB,
      viewBox: [0, 0, 400, 400],
      a: { x: 138 + narrowA, y: 174, fontSize: 134, italic: false },
      b: { x: 262 + narrowB, y: 300, fontSize: 134, italic: true },
      knockoutB: false,
      knockoutWidth: 0,
      rules: [{ x1: 112, y1: 288, x2: 288, y2: 112, width: 1.35 }],
      frame: { x: 40, y: 40, w: 320, h: 320, rx: 0 },
      stamp: { x: 70, y: 332, text: `EST. ${yearShort}`, anchor: "start" },
    };
  }

  if (latinMode === "rule-counter") {
    // Aesop / Celine ultra-minimal: wide-tracked glyphs separated by a tall architectural bar.
    const wideScale = WIDE_LETTERS.has(glyphA) || WIDE_LETTERS.has(glyphB) ? 142 : 156;
    const offset = WIDE_LETTERS.has(glyphA) && WIDE_LETTERS.has(glyphB) ? 94 : 84;
    return {
      script: "latin",
      lang: input.lang,
      glyphA,
      glyphB,
      yearShort,
      yearFull,
      latinMode,
      geomA,
      geomB,
      viewBox: [0, 0, 400, 400],
      a: { x: 200 - offset, y: 244, fontSize: wideScale, italic: false },
      b: { x: 200 + offset, y: 244, fontSize: wideScale, italic: false },
      knockoutB: false,
      knockoutWidth: 0,
      rules: [{ x1: 200, y1: 86, x2: 200, y2: 294, width: 1.35 }],
      stamp: { x: 200, y: 344, text: `EST. ${yearFull}`, anchor: "middle" },
    };
  }

  // Default: Interlock Axis — pair-specific optical kerning + slight vertical step on I2
  // with background-coloured stroke knockout (`paint-order: stroke fill`) so crossing serifs
  // weave cleanly like an engraved Parisian couture emblem.
  const kern = PAIR_KERN[pairKey] ?? 0;
  const widthAdjA = WIDE_LETTERS.has(glyphA) ? 14 : NARROW_LETTERS.has(glyphA) ? -14 : 0;
  const widthAdjB = WIDE_LETTERS.has(glyphB) ? 14 : NARROW_LETTERS.has(glyphB) ? -14 : 0;
  const halfSpan = Math.max(40, Math.min(72, 54 + (widthAdjA + widthAdjB) * 0.45 + kern * 0.5));
  const baseFontSize = WIDE_LETTERS.has(glyphA) || WIDE_LETTERS.has(glyphB) ? 182 : 196;

  return {
    script: "latin",
    lang: input.lang,
    glyphA,
    glyphB,
    yearShort,
    yearFull,
    latinMode: "interlock",
    geomA,
    geomB,
    viewBox: [0, 0, 400, 400],
    a: { x: 200 - halfSpan, y: 226, fontSize: baseFontSize, italic: false },
    b: { x: 200 + halfSpan + 6, y: 246, fontSize: baseFontSize, italic: true },
    knockoutB: true,
    knockoutWidth: 9,
    rules: [{ x1: 68, y1: 310, x2: 332, y2: 310, width: 1.35 }],
    stamp: { x: 200, y: 356, text: `${glyphA} / ${glyphB} · ${yearShort}`, anchor: "middle" },
  };
}

/** Curated verification pairs for the Monogram Specimen Sheet (Latin + Hindi + Marathi). */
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
    label: "K & S · Interlock (Demo)",
    partnerA: "Kavya",
    partnerB: "Siddharth",
    lang: "en",
    mode: "auto",
    note: "Diagonal + Curved → Interlock Axis with optical kern & stroke halo",
  },
  {
    id: "aa-auto",
    label: "A & A · Diagonal Seal",
    partnerA: "Aarav",
    partnerB: "Ananya",
    lang: "en",
    mode: "auto",
    note: "Identical initials → 45° hairline slash & architectural cartouche",
  },
  {
    id: "mw-auto",
    label: "M & W · Rule & Counter",
    partnerA: "Meera",
    partnerB: "Waseem",
    lang: "en",
    mode: "auto",
    note: "Wide symmetric diagonals → tall Aesop-style vertical axis bar",
  },
  {
    id: "ij-auto",
    label: "I & J · Diagonal Seal",
    partnerA: "Ishaan",
    partnerB: "Jiya",
    lang: "en",
    mode: "auto",
    note: "Narrow vertical stems → balanced seal without crowding",
  },
  {
    id: "av-interlock",
    label: "A & V · Tight Tapered Kern",
    partnerA: "Aditi",
    partnerB: "Vikram",
    lang: "en",
    mode: "interlock",
    note: "Counter-angled diagonals pulled tight via PAIR_KERN (-18)",
  },
  {
    id: "qj-rule",
    label: "Q & J · Rule & Counter",
    partnerA: "Qasim",
    partnerB: "Jhanvi",
    lang: "en",
    mode: "rule-counter",
    note: "Descender tail Q separated cleanly from narrow J",
  },
  {
    id: "deva-bare",
    label: "क & स · Shirorekha Rail",
    partnerA: "क",
    partnerB: "स",
    lang: "hi",
    overrideA: "क",
    overrideB: "स",
    note: "Unified shirorekha top bar + centred bindu, zero letter-spacing",
  },
  {
    id: "deva-demo",
    label: "का & सि · Vertical Seal (Demo HI)",
    partnerA: "काव्या",
    partnerB: "सिद्धार्थ",
    lang: "hi",
    note: "Full akshara extraction (का + सि); matra auto-selects vertical seal",
  },
  {
    id: "deva-conjunct",
    label: "श्री & प्रि · Conjunct Preservation",
    partnerA: "श्रीया",
    partnerB: "प्रिया",
    lang: "hi",
    note: "Intl.Segmenter + virama continuation keeps conjuncts unbroken",
  },
  {
    id: "marathi-locl",
    label: "ल & श · Marathi locl Forms",
    partnerA: "लक्ष्मी",
    partnerB: "शंतनू",
    lang: "mr",
    overrideA: "ल",
    overrideB: "श",
    note: "lang='mr' in Tiro Devanagari Marathi preserves authentic Marathi ल & श",
  },
];
