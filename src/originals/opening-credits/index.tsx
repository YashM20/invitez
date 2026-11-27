/**
 * T2 · Opening Credits: the wedding as a film's title sequence; the guests are the cast.
 * Mounted at /o/opening-credits. Content: `config.ts` (core's demo couple + this template's casting).
 */
import { useState, type CSSProperties } from "react";
import {
  AudioGate,
  LANG_NAMES,
  LangToggle,
  langAttrs,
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

function Controls() {
  const { t } = useInvite();
  const { opened, muted, toggleMute, hasMusic } = useAudioGate();
  if (!opened) return null;
  return (
    <div className="oc-controls">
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

function Film({ cfg }: { cfg: OpeningCreditsConfig }) {
  const [rolling, setRolling] = useState(false);
  usePreloadFonts(HERO_FONTS);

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
        <Starring a={cfg.starring.partnerA} b={cfg.starring.partnerB} />
        <Story frames={cfg.story} />
        <Scenes scenes={cfg.scenes} />
        <Premiere />
        <Locations photo={cfg.location} />
        <ContactSheet frames={cfg.gallery} />
        <CallSheet />
        <EndCredits />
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
