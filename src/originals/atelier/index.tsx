/**
 * Atelier — The Contemporary Photography Exhibition.
 * Route: /o/atelier (?g=<token>, ?lang=en|hi).
 */
import { AudioGate, useLangFonts, usePreloadFonts, type LangFontStacks } from "../core";
import { demo, type AtelierConfig } from "./config";
import { GalleryHeader } from "./GalleryHeader";
import { PrivateViewing } from "./PrivateViewing";
import "./fonts.css";
import "./atelier.css";
import "./walk.css";

/** Only hero Latin faces preloaded; Devanagari loads lazily on demand via unicode-range. */
const HERO_FONTS = [
  "/o/atelier/fonts/cormorant-garamond-normal-latin-400.woff2",
  "/o/atelier/fonts/work-sans-normal-latin-400.woff2",
];

/** Marathi-verified font stacks (Tiro Devanagari Marathi + Noto Sans Devanagari carry MAR locl). */
const ATELIER_FONTS: LangFontStacks = {
  en: {
    display: '"Cormorant Garamond", Georgia, serif',
    body: '"Work Sans", system-ui, -apple-system, sans-serif',
  },
  hi: {
    display: '"Tiro Devanagari Marathi", "Cormorant Garamond", Georgia, serif',
    body: '"Noto Sans Devanagari", "Work Sans", system-ui, sans-serif',
  },
  mr: {
    display: '"Tiro Devanagari Marathi", "Cormorant Garamond", Georgia, serif',
    body: '"Noto Sans Devanagari", "Work Sans", system-ui, sans-serif',
  },
};

function Exhibition({ cfg }: { cfg: AtelierConfig }) {
  useLangFonts(ATELIER_FONTS);
  usePreloadFonts(HERO_FONTS);

  return (
    <div className="at">
      <AudioGate gate={() => null} muteButton={null}>
        <GalleryHeader year={cfg.year} />
        <main>
          <PrivateViewing plates={cfg.walkPlates} year={cfg.year} />
        </main>
      </AudioGate>
    </div>
  );
}

export const config = demo.invite;

export default function Atelier() {
  return <Exhibition cfg={demo} />;
}
