/**
 * Weekend — The Boutique Hospitality & Destination Gathering Guide.
 * Mounted at /o/weekend (?g=<token>, ?lang=en|hi, ?horizon=morning|golden|evening).
 */
import { type CSSProperties } from "react";
import { AudioGate, useLangFonts, usePreloadFonts, type LangFontStacks } from "../core";
import { LINEN_GRAIN_URL } from "./assets";
import { demo, type WeekendConfig } from "./config";
import { Hero } from "./Hero";
import { HorizonProvider, useHorizon } from "./HorizonContext";
import "./fonts.css";
import "./wk.css";

const HERO_FONTS = [
  "/o/weekend/fonts/newsreader-normal-latin-300_500.woff2",
  "/o/weekend/fonts/plus-jakarta-sans-normal-latin-400.woff2",
];

/** Marathi-safe Devanagari stacks verified against core's MARATHI_FONTS. */
const WEEKEND_FONTS: LangFontStacks = {
  en: {
    display: '"Newsreader", Georgia, serif',
    body: '"Plus Jakarta Sans", system-ui, sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, monospace',
  },
  hi: {
    display: '"Tiro Devanagari Marathi", "Newsreader", Georgia, serif',
    body: '"Mukta", "Plus Jakarta Sans", system-ui, sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, monospace',
  },
  mr: {
    display: '"Tiro Devanagari Marathi", "Newsreader", Georgia, serif',
    body: '"Mukta", "Plus Jakarta Sans", system-ui, sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, monospace',
  },
};

function WeekendShell({ cfg }: { cfg: WeekendConfig }) {
  const { phase } = useHorizon();
  useLangFonts(WEEKEND_FONTS);
  usePreloadFonts(HERO_FONTS);

  const surfaceVars = {
    "--wk-grain-url": `url(${LINEN_GRAIN_URL})`,
  } as CSSProperties;

  return (
    <div className="wk" data-horizon={phase} style={surfaceVars}>
      <div className="wk__grain" aria-hidden="true" />
      <AudioGate gate={() => null} muteButton={null}>
        <main className="wk-main">
          <Hero cfg={cfg} />
        </main>
      </AudioGate>
    </div>
  );
}

/** Route mounts this inside `<InviteProvider config={config}>` with `<InviteMeta />`. */
export const config = demo.invite;

export default function Weekend() {
  return (
    <HorizonProvider>
      <WeekendShell cfg={demo} />
    </HorizonProvider>
  );
}
