/**
 * Monogram — The Couple as a Modern Fashion House.
 * Route: /o/monogram (?g=<token>, ?lang=en|hi|mr, ?palette=bone|terracotta|noir, ?sheet=1).
 */
import { useState } from "react";
import {
  AudioGate,
  LANG_NAMES,
  LangToggle,
  langAttrs,
  useAudioGate,
  useInvite,
  useLangFonts,
  usePreloadFonts,
  type Lang,
  type LangFontStacks,
} from "../core";
import { demo, type MonogramConfig, type MonogramPalette } from "./config";
import { MG } from "./copy";
import { Gate } from "./Gate";
import { Hero } from "./Hero";
import { MonogramMark } from "./MonogramMark";
import { SpecimenSheet } from "./SpecimenSheet";
import "./fonts.css";
import "./monogram.css";

/** Only hero Latin faces preloaded; Devanagari loads lazily on demand via unicode-range. */
const HERO_FONTS = [
  "/o/monogram/fonts/fraunces-normal-latin-300_600.woff2",
  "/o/monogram/fonts/fraunces-italic-latin-300_600.woff2",
  "/o/monogram/fonts/dm-sans-normal-latin-400.woff2",
];

/** Marathi-verified font stacks (Tiro Devanagari Marathi + Noto Sans Devanagari carry MAR locl). */
const MONOGRAM_FONTS: LangFontStacks = {
  en: {
    display: '"Fraunces", Georgia, serif',
    body: '"DM Sans", system-ui, sans-serif',
  },
  hi: {
    display: '"Tiro Devanagari Marathi", "Fraunces", serif',
    body: '"Noto Sans Devanagari", "DM Sans", system-ui, sans-serif',
  },
  mr: {
    display: '"Tiro Devanagari Marathi", "Fraunces", serif',
    body: '"Noto Sans Devanagari", "DM Sans", system-ui, sans-serif',
  },
};

const SHORT_LANG: Partial<Record<Lang, string>> = { en: "EN", hi: "हि", mr: "मर" };
const PALETTES: readonly { id: MonogramPalette; dot: string }[] = [
  { id: "bone", dot: "#F6F2EB" },
  { id: "terracotta", dot: "#C96A42" },
  { id: "noir", dot: "#151413" },
];

function initialPalette(fallback: MonogramPalette): MonogramPalette {
  if (typeof window === "undefined") return fallback;
  const qs = new URLSearchParams(window.location.search);
  const p = qs.get("palette") ?? qs.get("skin");
  if (p === "bone" || p === "terracotta" || p === "noir") return p;
  return fallback;
}

function initialSheetMode(): boolean {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).get("sheet") === "1";
}

function HouseHeader({
  visible,
  year,
  mode,
}: {
  visible: boolean;
  year: string;
  mode: MonogramConfig["monogramMode"];
}) {
  const { config, t, lang } = useInvite();
  const { opened, muted, toggleMute, hasMusic } = useAudioGate();
  const aFirst = t(config.partnerA.firstName);
  const bFirst = t(config.partnerB.firstName);

  if (!opened) return null;

  return (
    <header className="mg-header" data-visible={visible ? "" : undefined}>
      <div className="mg-header__inner">
        <button
          type="button"
          className="mg-header__brand"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label={`${aFirst} & ${bFirst}`}
        >
          <span className="mg-header__crest">
            <MonogramMark
              partnerA={aFirst}
              partnerB={bFirst}
              lang={lang}
              year={year}
              mode={mode}
              variant="crest"
            />
          </span>
          <span className="mg-header__title" {...langAttrs(lang)}>
            {aFirst} &amp; {bFirst}
          </span>
        </button>

        <div className="mg-header__tools">
          <LangToggle>
            {({ lang: activeLang, available, setLang }) => (
              <div className="mg-lang-group" role="group" aria-label={t(MG.language)}>
                {available.map((code) => (
                  <button
                    key={code}
                    type="button"
                    className={code === activeLang ? "mg-lang-btn is-active" : "mg-lang-btn"}
                    aria-pressed={code === activeLang}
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
              className="mg-sound-btn"
              aria-pressed={!muted}
              aria-label={t(muted ? MG.unmute : MG.mute)}
              onClick={toggleMute}
            >
              <span className="mg-eq" data-on={muted ? undefined : ""} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

function Atelier({ cfg }: { cfg: MonogramConfig }) {
  const [palette, setPalette] = useState<MonogramPalette>(() => initialPalette(cfg.defaultPalette));
  const [sheetOpen, setSheetOpen] = useState<boolean>(() => initialSheetMode());
  const [headerLocked, setHeaderLocked] = useState(false);

  useLangFonts(MONOGRAM_FONTS);
  usePreloadFonts(HERO_FONTS);

  const handlePalette = (next: MonogramPalette) => {
    setPalette(next);
    if (typeof window !== "undefined") {
      const u = new URL(window.location.href);
      u.searchParams.set("palette", next);
      window.history.replaceState(null, "", u);
    }
  };

  const toggleSheet = (open: boolean) => {
    setSheetOpen(open);
    if (typeof window !== "undefined") {
      const u = new URL(window.location.href);
      if (open) u.searchParams.set("sheet", "1");
      else u.searchParams.delete("sheet");
      window.history.replaceState(null, "", u);
      window.scrollTo({ top: 0 });
    }
  };

  if (sheetOpen) {
    return (
      <div className="mg" data-palette={palette}>
        <SpecimenSheet
          palette={palette}
          onSelectPalette={handlePalette}
          onClose={() => toggleSheet(false)}
        />
      </div>
    );
  }

  return (
    <div className="mg" data-palette={palette}>
      <AudioGate
        gate={(api) => <Gate api={api} year={cfg.year} mode={cfg.monogramMode} />}
        muteButton={null}
      >
        <HouseHeader visible={headerLocked} year={cfg.year} mode={cfg.monogramMode} />
        <main className="mg-main">
          <Hero
            photo={cfg.hero}
            year={cfg.year}
            mode={cfg.monogramMode}
            onLockChange={setHeaderLocked}
          />
        </main>
      </AudioGate>
    </div>
  );
}

export const config = demo.invite;

export default function Monogram() {
  return <Atelier cfg={demo} />;
}
