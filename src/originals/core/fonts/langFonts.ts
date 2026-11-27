/**
 * Per-language font stacks. A template declares, per language, a stack per role (display, body…);
 * core writes the current language's stacks into CSS variables `--oc-font-<role>` on `<html>`.
 *
 *   const FONTS: LangFontStacks = {
 *     en: { display: '"Eczar", serif', body: '"Mukta", sans-serif' },
 *     hi: { display: '"Eczar", serif', body: '"Mukta", sans-serif' },
 *     mr: { display: '"Tiro Devanagari Marathi", serif', body: '"Mukta", sans-serif' },
 *   };
 *   useLangFonts(FONTS);   // CSS: h1 { font-family: var(--oc-font-display); }
 *
 * Marathi needs its own letterforms (ल, श, eyelash र) through OpenType `locl` under `lang="mr"`
 * (set by `langAttrs`). Some Devanagari fonts have no Marathi forms, so an `mr` stack led by one of
 * them is rejected.
 */
import { useEffect } from "react";
import { useInvite } from "../context";
import type { Lang } from "../types";

export type FontStacks = Record<string, string>;
/** `en` is required and is the fallback for languages without a stack (except `mr`). */
export type LangFontStacks = { en: FontStacks } & Partial<Record<Exclude<Lang, "en">, FontStacks>>;

/** Devanagari families with no Marathi letterforms (originals/research/marathi). */
export const NO_MARATHI_FORMS = ["Rozha One", "Kalam", "Hind", "Tiro Devanagari Hindi"] as const;
/** Verified with `MAR` `locl` / Marathi forms. */
export const MARATHI_FONTS = [
  "Tiro Devanagari Marathi",
  "Mukta",
  "Martel",
  "Martel Sans",
  "Noto Sans Devanagari",
  "Noto Serif Devanagari",
  "Baloo 2",
] as const;

/** `'"Tiro Devanagari Marathi", serif'` → `["Tiro Devanagari Marathi", "serif"]`. */
export function stackFamilies(stack: string): string[] {
  return stack
    .split(",")
    .map((f) => f.trim().replace(/^["']|["']$/g, ""))
    .filter(Boolean);
}

/** Throws when Marathi would render in a font without Marathi forms. */
export function assertMarathiStacks(stacks: LangFontStacks): void {
  const mr = stacks.mr;
  if (!mr) return;
  for (const [role, stack] of Object.entries(mr)) {
    const first = stackFamilies(stack)[0];
    if ((NO_MARATHI_FORMS as readonly string[]).includes(first)) {
      throw new Error(
        `[originals/fonts] mr "${role}" stack starts with "${first}", which has no Marathi forms; use one of: ${MARATHI_FONTS.join(", ")}`,
      );
    }
  }
}

/** The stacks for `lang`, role by role, falling back to `en`. `mr` must be declared explicitly. */
export function fontStacksFor(stacks: LangFontStacks, lang: Lang): FontStacks {
  const own = lang === "en" ? undefined : stacks[lang];
  if (lang === "mr" && !own) {
    throw new Error(
      '[originals/fonts] no "mr" font stack: Marathi needs fonts with Marathi forms (e.g. Tiro Devanagari Marathi, Mukta, Martel)',
    );
  }
  return { ...stacks.en, ...own };
}

/** `{ "--oc-font-display": "...", ... }` for inline styles or `style.setProperty`. */
export function fontVarsFor(stacks: LangFontStacks, lang: Lang): Record<string, string> {
  return Object.fromEntries(
    Object.entries(fontStacksFor(stacks, lang)).map(([role, stack]) => [
      `--oc-font-${role}`,
      stack,
    ]),
  );
}

/** Applies the current language's stacks as `--oc-font-<role>` on `<html>`. */
export function useLangFonts(stacks: LangFontStacks): void {
  const { lang } = useInvite();
  useEffect(() => {
    assertMarathiStacks(stacks);
    const vars = fontVarsFor(stacks, lang);
    const root = document.documentElement;
    for (const [name, value] of Object.entries(vars)) root.style.setProperty(name, value);
    return () => {
      for (const name of Object.keys(vars)) root.style.removeProperty(name);
    };
  }, [stacks, lang]);
}
