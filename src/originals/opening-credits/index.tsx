/**
 * T2 · Opening Credits: the wedding as a film's title sequence; the guests are the cast.
 * Mounted at /o/opening-credits. Content: `config.ts` (core's demo couple + this template's casting).
 */
import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import {
  AudioGate,
  LANG_NAMES,
  LangToggle,
  langAttrs,
  subscribeScroll,
  useAudioGate,
  useInvite,
  usePreloadFonts,
  type Lang,
} from "../core";
import { GRAIN_URL } from "./assets";
import { demo, type OpeningCreditsConfig } from "./config";
import { OC } from "./copy";
import { Gate } from "./Gate";
import { CallSheet } from "./CallSheet";
import { ContactSheet } from "./ContactSheet";
import { EndCredits } from "./EndCredits";
import { Hero } from "./Hero";
import { Locations } from "./Locations";
import { Premiere } from "./Premiere";
import { Scenes } from "./Scenes";
import { Starring } from "./Starring";
import { Story } from "./Story";
import "./fonts.css";
import "./oc.css";
import "./sections.css";

/** Only the hero title's faces are preloaded; everything else loads lazily by unicode-range. */
const HERO_FONTS = [
  "/o/opening-credits/fonts/bodoni-moda-latin.woff2",
  "/o/opening-credits/fonts/bodoni-moda-latin-italic.woff2",
];

const SHORT_LANG: Partial<Record<Lang, string>> = { en: "EN", hi: "हि" };

/** Hide the floating controls while scrolling down so they never sit on text; back on scroll up. */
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
    <div ref={ref} className="oc-controls">
      <LangToggle>
        {({ lang, available, setLang }) => (
          <div className="oc-lang" role="group" aria-label={t(OC.language)}>
            {available.map((code) => (
              <button
                key={code}
                type="button"
                className={code === lang ? "oc-pill is-active" : "oc-pill"}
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
          className="oc-pill"
          aria-pressed={!muted}
          aria-label={t(muted ? OC.unmute : OC.mute)}
          onClick={toggleMute}
        >
          <span className="oc-pill__eq" data-on={muted ? undefined : ""} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </button>
      )}
    </div>
  );
}

/**
 * Everything below the hero is hidden behind the gate until Begin, so it mounts afterwards, one
 * reel per idle slice: first paint carries only the gate and the hero, and no single render task
 * is long enough to stall the intro.
 */
function useReels(total: number, start: boolean): number {
  const [mounted, setMounted] = useState(0);
  useEffect(() => {
    if (!start || mounted >= total) return;
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(() => setMounted((v) => v + 1), { timeout: 500 });
      return () => window.cancelIdleCallback(id);
    }
    // Safari has no requestIdleCallback.
    const id = setTimeout(() => setMounted((v) => v + 1), 40);
    return () => clearTimeout(id);
  }, [start, mounted, total]);
  return mounted;
}

function Film({ cfg }: { cfg: OpeningCreditsConfig }) {
  const [rolling, setRolling] = useState(false);
  usePreloadFonts(HERO_FONTS);
  const reels = [
    <Starring key="starring" a={cfg.starring.partnerA} b={cfg.starring.partnerB} />,
    <Story key="story" frames={cfg.story} />,
    <Scenes key="scenes" scenes={cfg.scenes} />,
    <Premiere key="premiere" />,
    <Locations key="locations" photo={cfg.location} />,
    <ContactSheet key="contact" frames={cfg.gallery} />,
    <CallSheet key="callsheet" />,
    <EndCredits key="credits" />,
  ];
  const mounted = useReels(reels.length, rolling);

  return (
    <AudioGate
      className="oc"
      gate={(api) => <Gate api={api} />}
      muteButton={null}
      onOpen={() => setRolling(true)}
    >
      <div
        className="oc-film"
        data-rolling={rolling ? "" : undefined}
        style={{ "--oc-grain-url": `url(${GRAIN_URL})` } as CSSProperties}
      >
        <Hero photo={cfg.hero} />
        {reels.slice(0, mounted)}
      </div>
      <Controls />
    </AudioGate>
  );
}

/** The route mounts this inside `<InviteProvider config={config}>` with `<InviteMeta />`. */
export const config = demo.invite;

export default function OpeningCredits() {
  return <Film cfg={demo} />;
}
