/**
 * Weekend: the wedding weekend as a sunlit boutique-hotel guide, with a live horizon that moves
 * from morning linen to golden sandstone to evening espresso with the gathering in view.
 * Mounted at /o/weekend (?g=<token>, ?lang=en|hi, ?horizon=morning|golden|evening).
 */
import { startTransition, useEffect, useRef, useState, type CSSProperties } from "react";
import {
  AudioGate,
  observeInView,
  useLangFonts,
  usePreloadFonts,
  type LangFontStacks,
} from "../core";
import { LINEN_GRAIN_URL } from "./assets";
import { demo, type WeekendConfig } from "./config";
import { Concierge } from "./Concierge";
import { CountdownBand } from "./CountdownBand";
import { Footer } from "./Footer";
import { Gatherings } from "./Gatherings";
import { Glance } from "./Glance";
import { Hero } from "./Hero";
import { HorizonProvider, useHorizon } from "./HorizonContext";
import { Ribbon } from "./Ribbon";
import { Rsvp } from "./Rsvp";
import { Faq, GalleryBand, Story } from "./Story";
import { Welcome } from "./Welcome";
import "./fonts.css";
import "./wk.css";
import "./sections.css";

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

/**
 * The hero paints alone; everything below the fold mounts right after in an interruptible
 * transition (time-sliced, so no long task competes with the first paint). A deep link
 * (#wk-rsvp…) is honoured once the sections exist.
 */
function useBelowFold(): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => startTransition(() => setReady(true)));
    });
    return () => cancelAnimationFrame(raf);
  }, []);
  useEffect(() => {
    if (!ready || !location.hash) return;
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, [ready]);
  return ready;
}

function Shell({ cfg }: { cfg: WeekendConfig }) {
  const { phase } = useHorizon();
  const root = useRef<HTMLDivElement>(null);
  const rest = useBelowFold();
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
          {rest && (
            <>
              <Welcome cfg={cfg} />
              <Glance cfg={cfg} />
              <Gatherings cfg={cfg} />
              <CountdownBand />
              <Concierge cfg={cfg} />
              <Story cfg={cfg} />
              <GalleryBand cfg={cfg} />
              <Faq />
              <Rsvp />
            </>
          )}
        </main>
        {rest && <Footer />}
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
