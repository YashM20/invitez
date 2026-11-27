import { useRef } from "react";
import { langAttrs, LangToggle, LANG_NAMES, useInvite } from "../core";
import { Art } from "./assets";
import { useEntered } from "./stitch";

/** Dawn on the salt: the toran sways once, a thank-you, a discreet credit. */
export function Footer() {
  const { config, t, lang } = useInvite();
  const ref = useRef<HTMLElement>(null);
  useEntered(ref, "-20%");
  return (
    <footer id="rann-footer" ref={ref} className="rf">
      <div className="rf-sky" aria-hidden="true">
        <i className="rf-sun" />
      </div>
      <div className="rf-toran" aria-hidden="true">
        <Art name="toran" alt="" sizes="(min-width: 700px) 560px, 92vw" />
      </div>
      <div className="rf-copy" {...langAttrs(lang)}>
        <p className="rf-closing">{t(config.copy.closingLine)}</p>
        <p className="rf-sign">{t(config.copy.signOff)}</p>
        {config.gifting && <p className="rf-gift">{t(config.gifting)}</p>}
        <p className="rf-mono" aria-hidden="true">
          {config.monogram}
        </p>
      </div>
      {config.languages.available.length > 1 && (
        <LangToggle>
          {({ available, setLang }) => (
            <div className="rf-langs" role="group" aria-label="Language">
              {available.map((l) => (
                <button
                  key={l}
                  type="button"
                  lang={l}
                  className="rf-lang"
                  aria-pressed={l === lang}
                  onClick={() => setLang(l)}
                >
                  {LANG_NAMES[l]}
                </button>
              ))}
            </div>
          )}
        </LangToggle>
      )}
      <div className="rf-land" aria-hidden="true">
        <Art name="heroFar" alt="" sizes="max(100vw, 900px)" />
      </div>
      <p className="rf-credit">
        Rann · {t({ en: "an original invitation", hi: "एक मौलिक निमंत्रण" })}
      </p>
    </footer>
  );
}
