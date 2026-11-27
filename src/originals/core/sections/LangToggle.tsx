import type { ReactNode } from "react";
import { useInvite } from "../context";
import { LANG_NAMES, langAttrs } from "../i18n";
import type { Lang } from "../types";

export interface LangToggleProps {
  children?: (api: { lang: Lang; available: Lang[]; setLang: (lang: Lang) => void }) => ReactNode;
  className?: string;
  classNames?: Partial<Record<"button" | "active", string>>;
}

/** Language switch (en/hi). Each label carries its own `lang`; Devanagari is never letter-spaced. */
export function LangToggle({ children, className, classNames = {} }: LangToggleProps) {
  const { lang, setLang, config } = useInvite();
  const available = config.languages.available;
  if (available.length < 2) return null;
  if (children) return <>{children({ lang, available, setLang })}</>;
  return (
    <div className={className} role="group" aria-label="Language">
      {available.map((code) => (
        <button
          key={code}
          type="button"
          aria-pressed={code === lang}
          className={
            [classNames.button, code === lang && classNames.active].filter(Boolean).join(" ") ||
            undefined
          }
          onClick={() => setLang(code)}
          {...langAttrs(code)}
        >
          {LANG_NAMES[code]}
        </button>
      ))}
    </div>
  );
}
