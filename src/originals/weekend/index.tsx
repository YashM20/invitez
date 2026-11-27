/**
 * Weekend: the wedding weekend as a sunlit boutique-hotel guide, with a live horizon that moves
 * from morning linen to golden sandstone to evening espresso with the gathering in view.
 * Mounted at /o/weekend (?g=<token>, ?lang=en|hi, ?horizon=morning|golden|evening).
 */
import { useEffect, useRef, type CSSProperties } from "react";
import {
  AudioGate,
  observeInView,
  useLangFonts,
  usePreloadFonts,
  type LangFontStacks,
} from "../core";
import { LINEN_GRAIN_URL } from "./assets";
import { demo, type WeekendConfig } from "./config";
import { Hero } from "./Hero";
import { HorizonProvider, useHorizon } from "./HorizonContext";
import { Ribbon } from "./Ribbon";
import "./fonts.css";
import "./wk.css";

/** Only the two Latin hero faces are preloaded; Devanagari arrives by unicode-range on demand. */
const HERO_FONTS = [
  "/o/weekend/fonts/newsreader-normal-latin-300_500.woff2",
  "/o/weekend/fonts/plus-jakarta-sans-normal-latin-var.woff2",
];

/** Marathi-safe stacks (Tiro Devanagari Marathi and Mukta are in core's MARATHI_FONTS). */
const FONTS: LangFontStacks = {
  en: {
    display: '"Newsreader", Georgia, serif',
    body: '"Plus Jakarta Sans", system-ui, sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, monospace',
  },
  hi: {
    display: '"Tiro Devanagari Marathi", "Newsreader", Georgia, serif',
    body: '"Mukta", "Plus Jakarta Sans", system-ui, sans-serif',
    mono: '"Mukta", "IBM Plex Mono", ui-monospace, monospace',
  },
  mr: {
    display: '"Tiro Devanagari Marathi", "Newsreader", Georgia, serif',
    body: '"Mukta", "Plus Jakarta Sans", system-ui, sans-serif',
    mono: '"Mukta", "IBM Plex Mono", ui-monospace, monospace',
  },
};

const GRAIN_STYLE = { "--wk-grain-url": `url(${LINEN_GRAIN_URL})` } as CSSProperties;

function Shell({ cfg }: { cfg: WeekendConfig }) {
  const { phase } = useHorizon();
  const root = useRef<HTMLDivElement>(null);
  useLangFonts(FONTS);
  usePreloadFonts(HERO_FONTS);

  // Phones: the floating horizon dock appears once the hero's own switcher has scrolled away.
  useEffect(() => {
    const el = root.current;
    const hero = el?.querySelector(".wk-switch");
    if (!el || !hero) throw new Error("[weekend] hero switcher missing");
    return observeInView(hero, (entry) => {
      el.toggleAttribute("data-dock", !entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
  }, []);

  return (
    <div ref={root} className="wk" data-horizon={phase} style={GRAIN_STYLE}>
      <div className="wk-wash" aria-hidden="true">
        <i className="wk-wash__morning" />
        <i className="wk-wash__golden" />
        <i className="wk-wash__evening" />
      </div>
      <AudioGate gate={() => null} muteButton={null}>
        <Ribbon cfg={cfg} />
        <main>
          <Hero cfg={cfg} />
        </main>
      </AudioGate>
      <div className="wk-grain" aria-hidden="true" />
    </div>
  );
}

/** The route mounts this inside `<InviteProvider config={config}>` with `<InviteMeta />`. */
export const config = demo.invite;

export default function Weekend() {
  return (
    <HorizonProvider>
      <Shell cfg={demo} />
    </HorizonProvider>
  );
}
