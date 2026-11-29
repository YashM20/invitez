/**
 * Monogram — The Couple as a Modern Fashion House.
 * Route: /o/monogram (?g=<token>, ?lang=en|hi|mr, ?palette=bone|terracotta|noir, ?sheet=1).
 */
import { useRef, useState, type ReactNode } from "react";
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
import { Colophon } from "./Colophon";
import { Concierge } from "./Concierge";
import { CountdownBand } from "./CountdownBand";
import { Couple } from "./Couple";
import { GuestCard } from "./GuestCard";
import { Hero } from "./Hero";
import { Houses } from "./Houses";
import { Keepsake } from "./Keepsake";
import { Lookbook } from "./Lookbook";
import type { ExportStyle } from "./monogramExport";
import { Schedule } from "./Schedule";
import { Story } from "./Story";
import { MonogramMark } from "./MonogramMark";
import { SpecimenSheet } from "./SpecimenSheet";
import "./fonts.css";
import "./monogram.css";
import "./hero.css";
import "./sections.css";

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

/**
 * Below-the-fold sections mount only once the gate is open: while it is closed the guest sees
 * the gate and nothing else, so the first load lays out the gate and the hero (behind it) only.
 */
function AfterGate({ children }: { children: ReactNode }) {
  const { opened } = useAudioGate();
  return opened ? <>{children}</> : null;
}

function Atelier({ cfg }: { cfg: MonogramConfig }) {
  const [palette, setPalette] = useState<MonogramPalette>(() => initialPalette(cfg.defaultPalette));
  const [sheetOpen, setSheetOpen] = useState<boolean>(() => initialSheetMode());
  const [headerLocked, setHeaderLocked] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useLangFonts(MONOGRAM_FONTS);
  usePreloadFonts(HERO_FONTS);

  const handlePalette = (next: MonogramPalette) => {
    setPalette(next);
    const u = new URL(window.location.href);
    u.searchParams.set("palette", next);
    window.history.replaceState(null, "", u);
  };

  const toggleSheet = (open: boolean) => {
    setSheetOpen(open);
    const u = new URL(window.location.href);
    if (open) u.searchParams.set("sheet", "1");
    else u.searchParams.delete("sheet");
    window.history.replaceState(null, "", u);
    window.scrollTo({ top: 0 });
  };

  /** The active palette's ink and canvas, read at click time for exports. */
  const exportStyle = (): ExportStyle => {
    const root = rootRef.current;
    if (!root) throw new Error("[monogram] root not mounted");
    const cs = getComputedStyle(root);
    const ink = cs.getPropertyValue("--mg-ink").trim();
    const bg = cs.getPropertyValue("--mg-canvas").trim();
    if (!ink || !bg) throw new Error("[monogram] palette tokens missing");
    return { ink, bg };
  };

  if (sheetOpen) {
    return (
      <div className="mg" data-palette={palette} ref={rootRef}>
        <SpecimenSheet
          palette={palette}
          onSelectPalette={handlePalette}
          onClose={() => toggleSheet(false)}
        />
      </div>
    );
  }

  return (
    <div className="mg" data-palette={palette} ref={rootRef}>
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
          <AfterGate>
            <Couple photos={cfg.couple} />
            <Houses />
            <Story photos={cfg.storyPhotos} places={cfg.storyPlaces} />
            <Schedule editions={cfg.events} />
            <CountdownBand year={cfg.year} mode={cfg.monogramMode} />
            <Concierge venuePhoto={cfg.venuePhoto} venueTitle={cfg.venueTitle} />
            <Lookbook frames={cfg.lookbook} />
            <GuestCard year={cfg.year} mode={cfg.monogramMode} passStyle={exportStyle} />
            <Keepsake year={cfg.year} mode={cfg.monogramMode} exportStyle={exportStyle} />
          </AfterGate>
        </main>
        <AfterGate>
          <Colophon
            year={cfg.year}
            mode={cfg.monogramMode}
            palette={palette}
            onPalette={handlePalette}
            onSpecimen={() => toggleSheet(true)}
          />
        </AfterGate>
      </AudioGate>
    </div>
  );
}

export const config = demo.invite;

export default function Monogram() {
  return <Atelier cfg={demo} />;
}
