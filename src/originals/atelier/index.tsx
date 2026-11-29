/**
 * Atelier — The Contemporary Photography Exhibition.
 * Route: /o/atelier (?g=<token>, ?lang=en|hi).
 */
import { useEffect, useState } from "react";
import { AudioGate, useLangFonts, usePreloadFonts, type LangFontStacks } from "../core";
import { Colophon } from "./Colophon";
import { demo, type AtelierConfig } from "./config";
import { ExhibitionRooms } from "./ExhibitionRooms";
import { ExhibitionStatement } from "./ExhibitionStatement";
import { FullGallery } from "./FullGallery";
import { GalleryHeader } from "./GalleryHeader";
import { GuestBook } from "./GuestBook";
import { OpeningNight } from "./OpeningNight";
import { Patrons } from "./Patrons";
import { PrivateViewing } from "./PrivateViewing";
import { VisitorInfo } from "./VisitorInfo";
import "./fonts.css";
import "./atelier.css";
import "./walk.css";
import "./sections.css";

/** Only hero Latin faces preloaded; Devanagari loads lazily on demand via unicode-range. */
const HERO_FONTS = [
  "/o/atelier/fonts/cormorant-garamond-normal-latin-400.woff2",
  "/o/atelier/fonts/work-sans-normal-latin-400.woff2",
];

/** Marathi-verified font stacks (Tiro Devanagari Marathi + Noto Sans Devanagari carry MAR locl). */
const ATELIER_FONTS: LangFontStacks = {
  en: {
    display: '"Cormorant Garamond", "Cormorant Fallback", Georgia, serif',
    body: '"Work Sans", system-ui, -apple-system, sans-serif',
  },
  hi: {
    display:
      '"Tiro Devanagari Marathi", "Cormorant Garamond", "Cormorant Fallback", Georgia, serif',
    body: '"Noto Sans Devanagari", "Work Sans", system-ui, sans-serif',
  },
  mr: {
    display:
      '"Tiro Devanagari Marathi", "Cormorant Garamond", "Cormorant Fallback", Georgia, serif',
    body: '"Noto Sans Devanagari", "Work Sans", system-ui, sans-serif',
  },
};

function Exhibition({ cfg }: { cfg: AtelierConfig }) {
  useLangFonts(ATELIER_FONTS);
  usePreloadFonts(HERO_FONTS);

  // Mount below-the-fold walk & rooms on first scroll/interaction or idle so first load stays light.
  const [roomsMounted, setRoomsMounted] = useState(
    () => typeof window !== "undefined" && Boolean(window.location.hash),
  );

  useEffect(() => {
    if (roomsMounted) return;
    const mount = () => setRoomsMounted(true);
    const events = ["scroll", "pointerdown", "keydown", "touchstart"] as const;
    for (const ev of events) window.addEventListener(ev, mount, { once: true, passive: true });
    const timer = globalThis.setTimeout(mount, 1800);
    return () => {
      for (const ev of events) window.removeEventListener(ev, mount);
      globalThis.clearTimeout(timer);
    };
  }, [roomsMounted]);

  return (
    <div className="at">
      <AudioGate gate={() => null} muteButton={null}>
        <GalleryHeader year={cfg.year} />
        <main>
          <PrivateViewing plates={cfg.walkPlates} year={cfg.year} showWalk={roomsMounted} />
          {roomsMounted && (
            <>
              <ExhibitionStatement storyPhotos={cfg.storyPhotos} />
              <Patrons partnerPhotos={cfg.partnerPhotos} />
              <ExhibitionRooms rooms={cfg.rooms} />
              <OpeningNight />
              <VisitorInfo venuePhoto={cfg.venuePhoto} />
              <FullGallery plates={cfg.collection} />
              <GuestBook />
            </>
          )}
        </main>
        {roomsMounted && <Colophon year={cfg.year} />}
      </AudioGate>
    </div>
  );
}

export const config = demo.invite;

export default function Atelier() {
  return <Exhibition cfg={demo} />;
}
