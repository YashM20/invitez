/**
 * Tana Bana (The Weave) — Handloom Silk & Antique Zari Wedding Invitation.
 * Route: /o/tana-bana (?g=<token>, ?lang=en|hi|mr, ?skin=garnet|emerald|kasavu|plum).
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
  useLangFonts,
  usePreloadFonts,
  type Lang,
  type LangFontStacks,
} from "../core";
import { SILK_WEAVE_URL, TUSSAR_WEAVE_URL } from "./assets";
import { Ceremonies } from "./Ceremonies";
import { ClosingFold } from "./ClosingFold";
import { demo, type SilkSkin, type TanaBanaConfig } from "./config";
import { TB } from "./copy";
import { CountdownBand } from "./CountdownBand";
import { Families } from "./Families";
import { Gate } from "./Gate";
import { Hero } from "./Hero";
import { ZariDefs } from "./motifs";
import { PortraitGallery } from "./PortraitGallery";
import { RsvpSection } from "./RsvpSection";
import { Story } from "./Story";
import { VenueTravel } from "./VenueTravel";
import { Wishes } from "./Wishes";
import "./fonts.css";
import "./tb.css";
import "./sections.css";

const HERO_FONTS = [
  "/o/tana-bana/fonts/prata-normal-latin-400.woff2",
  "/o/tana-bana/fonts/plus-jakarta-sans-normal-latin-400.woff2",
];

/** Marathi-verified font stacks (Noto Serif & Noto Sans Devanagari carry MAR locl forms). */
const TANA_BANA_FONTS: LangFontStacks = {
  en: {
    display: '"Prata", Georgia, serif',
    body: '"Plus Jakarta Sans", system-ui, sans-serif',
  },
  hi: {
    display: '"Noto Serif Devanagari", "Prata", serif',
    body: '"Noto Sans Devanagari", "Plus Jakarta Sans", system-ui, sans-serif',
  },
  mr: {
    display: '"Noto Serif Devanagari", "Prata", serif',
    body: '"Noto Sans Devanagari", "Plus Jakarta Sans", system-ui, sans-serif',
  },
};

const SHORT_LANG: Partial<Record<Lang, string>> = { en: "EN", hi: "हि", mr: "मर" };
const SKINS: readonly SilkSkin[] = ["garnet", "emerald", "kasavu", "plum"];

function initialSkin(fallback: SilkSkin): SilkSkin {
  if (typeof window === "undefined") return fallback;
  const param = new URLSearchParams(window.location.search).get("skin");
  if (param && (SKINS as readonly string[]).includes(param)) return param as SilkSkin;
  return fallback;
}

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

/**
 * Mount below-the-fold sections after Gate Unfurl, one per idle slice, keeping initial paint
 * light and Total Blocking Time (TBT) near 0 ms on mobile.
 */
function useStagedMount(total: number, start: boolean): number {
  const [mounted, setMounted] = useState(0);
  useEffect(() => {
    if (!start || mounted >= total) return;
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(() => setMounted((v) => v + 1), { timeout: 350 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(() => setMounted((v) => v + 1), 36);
    return () => clearTimeout(id);
  }, [start, mounted, total]);
  return mounted;
}

function Controls() {
  const { t } = useInvite();
  const { opened, muted, toggleMute, hasMusic } = useAudioGate();
  const ref = useRef<HTMLDivElement>(null);
  useHideOnScroll(ref, opened);
  if (!opened) return null;

  return (
    <div ref={ref} className="tb-controls">
      <LangToggle>
        {({ lang, available, setLang }) => (
          <div className="tb-lang-group" role="group" aria-label={t(TB.language)}>
            {available.map((code) => (
              <button
                key={code}
                type="button"
                className={code === lang ? "tb-pill is-active" : "tb-pill"}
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
          className="tb-pill tb-pill--solo"
          aria-pressed={!muted}
          aria-label={t(muted ? TB.unmute : TB.mute)}
          onClick={toggleMute}
        >
          <span className="tb-eq" data-on={muted ? undefined : ""} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </button>
      )}
    </div>
  );
}

function Weave({ cfg }: { cfg: TanaBanaConfig }) {
  const [unfolded, setUnfolded] = useState(false);
  const [skin, setSkin] = useState<SilkSkin>(() => initialSkin(cfg.defaultSkin));

  useLangFonts(TANA_BANA_FONTS);
  usePreloadFonts(HERO_FONTS);

  const handleSkin = (next: SilkSkin) => {
    setSkin(next);
    if (typeof window !== "undefined") {
      const u = new URL(window.location.href);
      u.searchParams.set("skin", next);
      window.history.replaceState(null, "", u);
    }
  };

  const sections = [
    <Families key="families" partnerA={cfg.partners.partnerA} partnerB={cfg.partners.partnerB} />,
    <Story key="story" photos={cfg.storyPhotos} />,
    <Ceremonies key="events" ceremonies={cfg.ceremonies} />,
    <CountdownBand key="countdown" />,
    <VenueTravel key="venue" photo={cfg.venuePhoto} />,
    <PortraitGallery key="gallery" frames={cfg.gallery} />,
    <Wishes key="wishes" />,
    <RsvpSection key="rsvp" />,
    <ClosingFold key="footer" skin={skin} onSelectSkin={handleSkin} />,
  ];

  const mounted = useStagedMount(sections.length, unfolded);

  const surfaceVars = {
    "--tb-silk-weave-url": `url(${SILK_WEAVE_URL})`,
    "--tb-tussar-weave-url": `url(${TUSSAR_WEAVE_URL})`,
  } as CSSProperties;

  return (
    <div className="tb" data-skin={skin} style={surfaceVars}>
      <ZariDefs />
      <AudioGate
        gate={(api) => <Gate api={api} />}
        muteButton={null}
        onOpen={() => setUnfolded(true)}
      >
        <main className="tb-main">
          <Hero photo={cfg.hero} unfolded={unfolded} />
          {sections.slice(0, mounted)}
        </main>
        <Controls />
      </AudioGate>
    </div>
  );
}

export const config = demo.invite;

export default function TanaBana() {
  return <Weave cfg={demo} />;
}
