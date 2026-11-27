/**
 * T1 · Rann — a Kutchi wedding stitched in mirror-work on the white salt desert, dusk to dawn.
 * Mounted at /o/rann by the originals core route (inside <InviteProvider>).
 */
import { lazy, Suspense, useEffect, useState } from "react";
import { AudioGate, langAttrs, useInvite, UI, type InviteConfig } from "../core";
import { rannDemo } from "./demo";
import { asset } from "./assets";
import { Hero } from "./Hero";
import "./fonts.css";
import "./rann.css";
import "./hero.css";

/** Everything below the hero: its own chunk, mounted once the hero has painted. */
const loadBelow = () => import("./Below");
const Below = lazy(loadBelow);

/**
 * Demo couple (moved to Kutch, see ./demo.ts) plus Rann's demo gallery. A gallery `image.src` is a key in ./assets.json; the
 * lightbox `full` image is the resolved URL.
 */
const GALLERY_KEYS = ["gallery1", "gallery2", "gallery3", "gallery4", "gallery5", "gallery6"];
export const config: InviteConfig = {
  ...rannDemo,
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
  const [rest, setRest] = useState(false);

  // Mount the rest after the intro has had the main thread (or at once if the guest scrolls).
  useEffect(() => {
    void loadBelow();
    let idle = 0;
    const mount = () => setRest(true);
    const timer = window.setTimeout(() => {
      idle = window.requestIdleCallback
        ? window.requestIdleCallback(mount, { timeout: 1500 })
        : window.setTimeout(mount, 0);
    }, 3000);
    window.addEventListener("scroll", mount, { once: true, passive: true });
    return () => {
      clearTimeout(timer);
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else clearTimeout(idle);
      window.removeEventListener("scroll", mount);
    };
  }, []);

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
        <Suspense fallback={<div className="rann-below-pending" />}>
          {rest ? <Below /> : <div className="rann-below-pending" />}
        </Suspense>
      </main>
    </AudioGate>
  );
}
