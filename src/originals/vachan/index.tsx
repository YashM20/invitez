/**
 * Vachan · The Spoken Promise (Concept 5).
 * Deep Banarasi emerald-obsidian silk (#0C1816) and liquid spun gold (#D9B262).
 * Mounted automatically at /o/vachan inside core's <InviteProvider> + <InviteMeta>.
 */
import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import {
  LANG_NAMES,
  LangToggle,
  langAttrs,
  subscribeScroll,
  useInvite,
  useLangFonts,
  usePreloadFonts,
  type Lang,
  type LangFontStacks,
} from "../core";
import { SILK_TEXTURE_URL } from "./assets";
import { demo, type VachanConfig } from "./config";
import { VC } from "./copy";
import { Gate } from "./Gate";
import { Hero } from "./Hero";
import { useVachanAudio, VachanAudioProvider } from "./sound";
import "./fonts.css";
import "./vachan.css";

/** Preload only the hero's Latin display faces; Devanagari loads lazily via unicode-range. */
const HERO_FONTS = [
  "/o/vachan/fonts/playfair-display-normal-latin-400.woff2",
  "/o/vachan/fonts/playfair-display-italic-latin-400.woff2",
];

/** Marathi-verified Devanagari stacks (per originals/research/tana-bana-vachan/vachan.md). */
const VACHAN_FONTS: LangFontStacks = {
  en: {
    display: '"Playfair Display", Georgia, serif',
    body: '"Plus Jakarta Sans", system-ui, sans-serif',
  },
  hi: {
    display: '"Noto Serif Devanagari", Georgia, serif',
    body: '"Noto Sans Devanagari", "Plus Jakarta Sans", system-ui, sans-serif',
  },
  mr: {
    display: '"Noto Serif Devanagari", Georgia, serif',
    body: '"Noto Sans Devanagari", system-ui, sans-serif',
  },
};

const SHORT_LANG: Partial<Record<Lang, string>> = { en: "EN", hi: "हि" };

function useHideOnScroll(ref: RefObject<HTMLElement | null>, active: boolean) {
  useEffect(() => {
    if (!active) return;
    let lastY = window.scrollY;
    return subscribeScroll(() => {
      const el = ref.current;
      const y = window.scrollY;
      if (!el || Math.abs(y - lastY) < 8) return;
      el.toggleAttribute("data-hidden", y > lastY && y > 140);
      lastY = y;
    });
  }, [ref, active]);
}

function Controls({ elderMode, onToggleElder }: { elderMode: boolean; onToggleElder: () => void }) {
  const { t } = useInvite();
  const { opened, muted, toggleMute } = useVachanAudio();
  const ref = useRef<HTMLDivElement>(null);
  useHideOnScroll(ref, opened);
  if (!opened) return null;

  return (
    <div ref={ref} className="vc-controls">
      <LangToggle>
        {({ lang, available, setLang }) => (
          <div className="vc-lang-group" role="group" aria-label={t(VC.language)}>
            {available.map((code) => (
              <button
                key={code}
                type="button"
                className={code === lang ? "vc-pill is-active" : "vc-pill"}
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

      <button
        type="button"
        className={elderMode ? "vc-pill vc-pill--elder is-active" : "vc-pill vc-pill--elder"}
        aria-pressed={elderMode}
        aria-label={t(elderMode ? VC.elderModeOn : VC.elderMode)}
        title={t(elderMode ? VC.elderModeOn : VC.elderMode)}
        onClick={onToggleElder}
      >
        <span aria-hidden="true">Aa</span>
      </button>

      <button
        type="button"
        className={!muted ? "vc-pill is-active" : "vc-pill"}
        aria-pressed={!muted}
        aria-label={t(muted ? VC.unmute : VC.mute)}
        onClick={toggleMute}
      >
        <span className="vc-pill__eq" data-on={muted ? undefined : ""} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </button>
    </div>
  );
}

function Sanctuary({ cfg }: { cfg: VachanConfig }) {
  const { opened, enter } = useVachanAudio();
  const [elderMode, setElderMode] = useState(false);

  usePreloadFonts(HERO_FONTS);
  useLangFonts(VACHAN_FONTS);

  return (
    <div
      className="vc"
      data-opened={opened ? "" : undefined}
      data-elder={elderMode ? "true" : undefined}
      style={{ "--vc-silk-url": `url(${SILK_TEXTURE_URL})` } as CSSProperties}
    >
      <main>
        <Hero photo={cfg.hero} elderMode={elderMode} />
      </main>

      {!opened && (
        <Gate
          api={{
            opened,
            open: () => enter(true),
            muted: false,
            toggleMute: () => undefined,
            hasMusic: true,
          }}
          heroPhoto={cfg.hero}
          onEnterWithSound={() => enter(true)}
          onEnterQuietly={() => enter(false)}
        />
      )}

      <Controls elderMode={elderMode} onToggleElder={() => setElderMode((v) => !v)} />
    </div>
  );
}

/** Mounted by core's /o/vachan route inside `<InviteProvider config={config}>`. */
export const config = demo.invite;

export default function Vachan() {
  return (
    <VachanAudioProvider>
      <Sanctuary cfg={demo} />
    </VachanAudioProvider>
  );
}
