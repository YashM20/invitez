/**
 * Stories · The Vertical Tap-Through Celebration (/o/stories).
 * Full-screen 9:16 chapters with segmented progress bars, hold-to-pause, swipe navigation,
 * desktop 9:16 theatre stage over pre-blurred ambient backdrop, personalised finale RSVP,
 * and one-tap "View as one page" Elder Mode (?view=page or ?elder=1).
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AudioGate,
  useAudioGate,
  useInvite,
  useLangFonts,
  usePreloadFonts,
  useRsvpForm,
  type Localized,
  type RsvpFormApi,
} from "../core";
import { ambientFor } from "./assets";
import { BottomSheet } from "./BottomSheet";
import { storiesDemo, type StoriesConfig, type StoriesSkin } from "./config";
import { HERO_PRELOAD_FONTS, ST, STORIES_FONTS } from "./copy";
import { CoverChapter } from "./CoverChapter";
import { OnePageView } from "./OnePageView";
import { RsvpChapter } from "./RsvpChapter";
import { RsvpPanel } from "./RsvpSheet";
import { StoryEngine, type StoryChapterDef } from "./StoryEngine";
import "./fonts.css";
import "./stories.css";

function readInitialMode(): "stories" | "page" {
  if (typeof window === "undefined") return "stories";
  const params = new URLSearchParams(window.location.search);
  if (params.get("view") === "page" || params.get("elder") === "1") return "page";
  return "stories";
}

function readSkin(fallback: StoriesSkin): StoriesSkin {
  if (typeof window === "undefined") return fallback;
  const s = new URLSearchParams(window.location.search).get("skin");
  if (s === "obsidian" || s === "limestone" || s === "forest") return s;
  return fallback;
}

function StoriesExperience({ cfg }: { cfg: StoriesConfig }) {
  const { t } = useInvite();
  useLangFonts(STORIES_FONTS);
  usePreloadFonts(HERO_PRELOAD_FONTS);

  const rsvp = useRsvpForm();
  const [mode, setMode] = useState<"stories" | "page">(readInitialMode);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const skin = useMemo(() => readSkin(cfg.skin), [cfg.skin]);

  // Mirror view mode into URL without losing ?g= or ?lang=.
  const switchMode = useCallback((next: "stories" | "page") => {
    setMode(next);
    setRsvpOpen(false);
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (next === "page") url.searchParams.set("view", "page");
    else {
      url.searchParams.delete("view");
      url.searchParams.delete("elder");
    }
    window.history.replaceState(null, "", url.toString());
  }, []);

  // Lock body scroll only while in vertical Stories mode; release in One-Page Elder Mode.
  useEffect(() => {
    document.documentElement.dataset.storiesMode = mode;
    return () => {
      delete document.documentElement.dataset.storiesMode;
    };
  }, [mode]);

  return (
    <AudioGate className="st-root" gate={() => null} muteButton={null}>
      <StoriesInner
        cfg={cfg}
        skin={skin}
        mode={mode}
        onSwitchMode={switchMode}
        chapterIndex={chapterIndex}
        onChapterIndex={setChapterIndex}
        rsvp={rsvp}
        rsvpOpen={rsvpOpen}
        onRsvpOpen={setRsvpOpen}
        t={t}
      />
    </AudioGate>
  );
}

function StoriesInner({
  cfg,
  skin,
  mode,
  onSwitchMode,
  chapterIndex,
  onChapterIndex,
  rsvp,
  rsvpOpen,
  onRsvpOpen,
  t,
}: {
  cfg: StoriesConfig;
  skin: StoriesSkin;
  mode: "stories" | "page";
  onSwitchMode: (m: "stories" | "page") => void;
  chapterIndex: number;
  onChapterIndex: (i: number) => void;
  rsvp: RsvpFormApi;
  rsvpOpen: boolean;
  onRsvpOpen: (v: boolean) => void;
  t: (loc: Localized) => string;
}) {
  const { opened, open } = useAudioGate();

  const handleOpenInvitation = useCallback(() => {
    open();
    onChapterIndex(1);
  }, [open, onChapterIndex]);

  const chapters = useMemo<StoryChapterDef[]>(
    () => [
      {
        id: "cover",
        label: t(ST.chCover),
        durationMs: 7000,
        autoAdvance: false,
        ambient: ambientFor({ photo: cfg.coverPhoto }),
        render: () => (
          <CoverChapter
            photo={cfg.coverPhoto}
            opened={opened}
            onOpen={handleOpenInvitation}
            onEnterOnePage={() => onSwitchMode("page")}
          />
        ),
      },
      {
        id: "rsvp",
        label: t(ST.chRsvp),
        durationMs: 7000,
        autoAdvance: false,
        ambient: ambientFor({ photo: cfg.finalePhoto }),
        onSwipeUp: () => onRsvpOpen(true),
        render: ({ active }) => (
          <RsvpChapter
            photo={cfg.finalePhoto}
            active={active}
            rsvp={rsvp}
            onOpenRsvp={() => onRsvpOpen(true)}
          />
        ),
      },
    ],
    [cfg, opened, handleOpenInvitation, onSwitchMode, rsvp, onRsvpOpen, t],
  );

  if (mode === "page") {
    return (
      <div className="st-skin" data-skin={skin}>
        <OnePageView cfg={cfg} rsvp={rsvp} onBackToStories={() => onSwitchMode("stories")} />
      </div>
    );
  }

  return (
    <div className="st-skin" data-skin={skin}>
      <StoryEngine
        chapters={chapters}
        index={Math.min(chapterIndex, chapters.length - 1)}
        onIndexChange={onChapterIndex}
        sheetOpen={rsvpOpen}
        onEnterOnePage={() => onSwitchMode("page")}
        overlays={
          <BottomSheet
            open={rsvpOpen}
            onClose={() => onRsvpOpen(false)}
            eyebrow={t(ST.chRsvp)}
            title={t(ST.rsvpSheetTitle)}
          >
            <RsvpPanel api={rsvp} variant="sheet" />
          </BottomSheet>
        }
      />
    </div>
  );
}

/** Mounted by core's /o/:slug route inside `<InviteProvider config={config}>`. */
export const config = storiesDemo.invite;

export default function Stories() {
  return <StoriesExperience cfg={storiesDemo} />;
}
