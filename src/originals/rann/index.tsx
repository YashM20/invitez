/**
 * T1 · Rann — a Kutchi wedding stitched in mirror-work on the white salt desert, dusk to dawn.
 * Mounted at /o/rann by the originals core route (inside <InviteProvider>).
 */
import { useEffect } from "react";
import { AudioGate, demoInvite, langAttrs, useInvite, UI, type InviteConfig } from "../core";
import { asset } from "./assets";
import { CountdownRoundel } from "./CountdownRoundel";
import { Couple } from "./Couple";
import { Events } from "./Events";
import { Footer } from "./Footer";
import { GallerySection } from "./GallerySection";
import { Hero } from "./Hero";
import { Rsvp } from "./Rsvp";
import { Story } from "./Story";
import { Venue } from "./Venue";
import "./fonts.css";
import "./rann.css";
import "./hero.css";
import "./sections.css";

/**
 * Demo couple plus Rann's demo gallery. A gallery `image.src` is a key in ./assets.json; the
 * lightbox `full` image is the resolved URL.
 */
const GALLERY_KEYS = ["gallery1", "gallery2", "gallery3", "gallery4", "gallery5", "gallery6"];
export const config: InviteConfig = {
  ...demoInvite,
  gallery: {
    heading: { en: "Moments", hi: "पल" },
    items: GALLERY_KEYS.map((key) => {
      const a = asset(key);
      return {
        image: { src: key, alt: { en: a.alt }, width: a.w, height: a.h },
        full: { src: a.src, alt: { en: a.alt }, width: a.w, height: a.h },
      };
    }),
  },
};

export default function Rann() {
  const { lang, t } = useInvite();

  useEffect(() => {
    const prev = document.documentElement.lang;
    document.documentElement.lang = lang;
    return () => {
      document.documentElement.lang = prev;
    };
  }, [lang]);

  return (
    <AudioGate
      className="rann"
      gate={() => null}
      muteButton={(api) => (
        <button
          type="button"
          className="rann-btn rann-btn--ghost rann-mute"
          aria-pressed={!api.muted}
          onClick={api.toggleMute}
        >
          {t(api.muted ? UI.unmute : UI.mute)}
        </button>
      )}
    >
      <main {...langAttrs(lang)}>
        <Hero />
        <Couple />
        <Story />
        <Events />
        <CountdownRoundel />
        <Venue />
        <GallerySection />
        <Rsvp />
        <Footer />
      </main>
    </AudioGate>
  );
}
