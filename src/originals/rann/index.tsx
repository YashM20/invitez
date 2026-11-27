/**
 * T1 · Rann — a Kutchi wedding stitched in mirror-work on the white salt desert, dusk to dawn.
 * Mounted at /o/rann by the originals core route (inside <InviteProvider>).
 */
import { useEffect } from "react";
import { AudioGate, langAttrs, useInvite, UI } from "../core";
import "./fonts.css";
import "./rann.css";
import "./hero.css";
import { Hero } from "./Hero";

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
      </main>
    </AudioGate>
  );
}
