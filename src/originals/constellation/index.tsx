/**
 * T4 · Constellation: two lights, one sky.
 * Generative real-time night sky seeded from the couple's names.
 * Mounted automatically at /o/constellation.
 */
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import {
  AudioGate,
  LANG_NAMES,
  LangToggle,
  langAttrs,
  subscribeScroll,
  useAudioGate,
  useInvite,
  useLangFonts,
  usePreloadFonts,
  type Lang,
} from "../core";
import { CONSTELLATION_FONTS, demo, HERO_FONTS, type ConstellationTemplateConfig } from "./config";
import { COPY } from "./copy";
import { Gate } from "./Gate";
import { Hero } from "./Hero";
import { createCoupleSky } from "./seed";
import "./fonts.css";
import "./constellation.css";

const SHORT_LANG: Partial<Record<Lang, string>> = { en: "EN", hi: "हि" };

function useHideOnScroll(ref: RefObject<HTMLElement | null>, active: boolean) {
  useEffect(() => {
    if (!active) return;
    let lastY = window.scrollY;
    return subscribeScroll(() => {
      const el = ref.current;
      const y = window.scrollY;
      if (!el || Math.abs(y - lastY) < 6) return;
      el.toggleAttribute("data-hidden", y > lastY && y > 120);
      lastY = y;
    });
  }, [ref, active]);
}

function Controls() {
  const { t } = useInvite();
  const { opened, muted, toggleMute, hasMusic } = useAudioGate();
  const ref = useRef<HTMLDivElement>(null);
  useHideOnScroll(ref, opened);
  if (!opened) return null;

  return (
    <div ref={ref} className="cs-controls">
      <LangToggle>
        {({ lang, available, setLang }) => (
          <div className="cs-lang" role="group" aria-label={t(COPY.language)}>
            {available.map((code) => (
              <button
                key={code}
                type="button"
                className={code === lang ? "cs-pill is-active" : "cs-pill"}
                aria-pressed={code === lang}
                aria-label={LANG_NAMES[code]}
                onClick={() => setLang(code)}
                {...langAttrs(code)}
              >
                {SHORT_LANG[code] ?? code.toUpperCase()}
              </button>
            ))}
          </div>
        )}
      </LangToggle>
      {hasMusic && (
        <button
          type="button"
          className="cs-pill cs-pill--mute"
          aria-pressed={!muted}
          aria-label={t(muted ? COPY.unmute : COPY.mute)}
          onClick={toggleMute}
        >
          <span className="cs-eq" data-on={muted ? undefined : ""} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </button>
      )}
    </div>
  );
}

function ConstellationInvite({ cfg }: { cfg: ConstellationTemplateConfig }) {
  const { config } = useInvite();
  const [opened, setOpened] = useState(false);

  usePreloadFonts(HERO_FONTS);
  useLangFonts(CONSTELLATION_FONTS);

  const sky = useMemo(
    () => createCoupleSky(config.partnerA.firstName.en, config.partnerB.firstName.en),
    [config.partnerA.firstName.en, config.partnerB.firstName.en],
  );

  return (
    <AudioGate
      className="cs"
      gate={(api) => <Gate api={api} sky={sky} coordinates={cfg.coordinates} />}
      muteButton={null}
      onOpen={() => setOpened(true)}
    >
      <main className="cs-main">
        <Hero sky={sky} coordinates={cfg.coordinates} opened={opened} />
      </main>
      <Controls />
    </AudioGate>
  );
}

export const config = demo.invite;

export default function Constellation() {
  return <ConstellationInvite cfg={demo} />;
}
