/**
 * Stories · The Vertical Tap-Through Celebration (/o/stories).
 * Full-screen 9:16 chapters with segmented progress bars, hold-to-pause, swipe navigation,
 * desktop 9:16 theatre stage over pre-blurred ambient backdrop, personalised finale RSVP,
 * and one-tap "View as one page" Elder Mode (?view=page or ?elder=1).
 *
 * Chapter order (filtered by the `?g=` guest's events):
 * cover · couple · families · story (3 beats) · one per event · countdown · travel · gallery · RSVP.
 */
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  AudioGate,
  describeEvent,
  useAudioGate,
  useInvite,
  useLangFonts,
  usePreloadFonts,
  useRsvpForm,
  type RsvpFormApi,
} from "../core";
import { ambientFor } from "./assets";
import { BottomSheet } from "./BottomSheet";
import { storiesDemo, type StoriesConfig, type StoriesSkin } from "./config";
import { HERO_PRELOAD_FONTS, ST, STORIES_FONTS } from "./copy";
import { CountdownChapter } from "./CountdownChapter";
import { CoupleChapter } from "./CoupleChapter";
import { CoverChapter } from "./CoverChapter";
import { EventChapter, EventDetailsContent } from "./EventChapter";
import { FamiliesChapter } from "./FamiliesChapter";
import { GalleryChapter, GalleryGridContent } from "./GalleryChapter";
import { OnePageView } from "./OnePageView";
import { RsvpChapter } from "./RsvpChapter";
import { RsvpPanel } from "./RsvpSheet";
import { StoryChapter } from "./StoryChapter";
import { StoryEngine, type StoryChapterDef } from "./StoryEngine";
import { TravelChapter, TravelGuideContent } from "./TravelChapter";
import "./fonts.css";
import "./stories.css";
import "./chapters.css";

type Mode = "stories" | "page";
type Sheet =
  | { kind: "rsvp" }
  | { kind: "event"; eventId: string }
  | { kind: "travel" }
  | { kind: "gallery" }
  | null;

function readInitialMode(): Mode {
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
  useLangFonts(STORIES_FONTS);
  usePreloadFonts(HERO_PRELOAD_FONTS);

  const rsvp = useRsvpForm();
  const [mode, setMode] = useState<Mode>(readInitialMode);
  const skin = useMemo(() => readSkin(cfg.skin), [cfg.skin]);

  // Mirror view mode into the URL without losing ?g= or ?lang=.
  const switchMode = useCallback((next: Mode) => {
    setMode(next);
    const url = new URL(window.location.href);
    if (next === "page") url.searchParams.set("view", "page");
    else {
      url.searchParams.delete("view");
      url.searchParams.delete("elder");
    }
    window.history.replaceState(null, "", url.toString());
  }, []);

  // Lock page scroll only in Stories mode; the elder page scrolls normally.
  useEffect(() => {
    document.documentElement.dataset.storiesMode = mode;
    if (mode === "page") window.scrollTo(0, 0);
    return () => {
      delete document.documentElement.dataset.storiesMode;
    };
  }, [mode]);

  return (
    <AudioGate className="st-root" gate={() => null} muteButton={null}>
      <div className="st-skin" data-skin={skin}>
        {mode === "page" ? (
          <OnePageView cfg={cfg} rsvp={rsvp} onBackToStories={() => switchMode("stories")} />
        ) : (
          <StoriesInner cfg={cfg} rsvp={rsvp} onEnterOnePage={() => switchMode("page")} />
        )}
      </div>
    </AudioGate>
  );
}

function StoriesInner({
  cfg,
  rsvp,
  onEnterOnePage,
}: {
  cfg: StoriesConfig;
  rsvp: RsvpFormApi;
  onEnterOnePage: () => void;
}) {
  const { config, events, lang, t } = useInvite();
  const { opened, open } = useAudioGate();
  const [index, setIndex] = useState(0);
  const [sheet, setSheet] = useState<Sheet>(null);
  const [beat, setBeat] = useState(0);
  const [frame, setFrame] = useState(0);

  const beatsCount = Math.min(3, config.story?.beats.length ?? 0);
  const frames = cfg.gallery;

  // Sub-step refs so the engine's handlers always see the latest beat/frame.
  const beatRef = useRef(beat);
  const frameRef = useRef(frame);
  beatRef.current = beat;
  frameRef.current = frame;

  const views = useMemo(
    () => events.map((e) => describeEvent(config, e, lang)),
    [config, events, lang],
  );

  const closeSheet = useCallback(() => setSheet(null), []);
  const openRsvp = useCallback(() => setSheet({ kind: "rsvp" }), []);

  const chapters = useMemo<StoryChapterDef[]>(() => {
    const list: StoryChapterDef[] = [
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
            onOpen={() => {
              open();
              setIndex(1);
            }}
            onEnterOnePage={onEnterOnePage}
          />
        ),
      },
      {
        id: "couple",
        label: t(ST.chCouple),
        durationMs: 6500,
        autoAdvance: true,
        ambient: ambientFor({ photo: cfg.couplePhoto }),
        render: ({ active }) => <CoupleChapter photo={cfg.couplePhoto} active={active} />,
      },
      {
        id: "families",
        label: t(ST.chFamilies),
        durationMs: 9000,
        autoAdvance: false,
        isVideo: true,
        ambient: ambientFor({ video: cfg.familiesVideo }),
        render: (ctx) => <FamiliesChapter video={cfg.familiesVideo} {...ctx} />,
      },
    ];

    if (beatsCount > 0) {
      list.push({
        id: "story",
        label: t(ST.chStory),
        durationMs: 5500,
        autoAdvance: true,
        ambient: ambientFor({ photo: cfg.storyPhotos[0] }),
        onSubStep: (dir) => {
          const next = beatRef.current + dir;
          if (next < 0 || next >= beatsCount) return false;
          setBeat(next);
          return true;
        },
        render: ({ active }) => (
          <StoryChapter
            photos={cfg.storyPhotos}
            beatIndex={beat}
            onSelectBeat={setBeat}
            active={active}
          />
        ),
      });
    }

    views.forEach((view, i) => {
      const visual = cfg.events[view.event.id];
      if (!visual) throw new Error(`[stories] no visual for event "${view.event.id}" in config.ts`);
      list.push({
        id: `event-${view.event.id}`,
        label: view.title,
        durationMs: 9000,
        autoAdvance: false,
        isVideo: Boolean(visual.video),
        ambient: ambientFor(visual),
        onSwipeUp: () => setSheet({ kind: "event", eventId: view.event.id }),
        render: (ctx) => (
          <EventChapter
            view={view}
            visual={visual}
            eventNumber={i + 1}
            eventTotal={views.length}
            {...ctx}
            onOpenDetails={() => setSheet({ kind: "event", eventId: view.event.id })}
          />
        ),
      });
    });

    list.push(
      {
        id: "countdown",
        label: t(ST.chCountdown),
        durationMs: 7000,
        autoAdvance: true,
        isVideo: true,
        ambient: ambientFor({ video: cfg.countdownVideo }),
        render: (ctx) => <CountdownChapter video={cfg.countdownVideo} {...ctx} />,
      },
      {
        id: "travel",
        label: t(ST.chTravel),
        durationMs: 9000,
        autoAdvance: false,
        ambient: ambientFor({ photo: cfg.venuePhoto }),
        onSwipeUp: () => setSheet({ kind: "travel" }),
        render: ({ active }) => (
          <TravelChapter
            photo={cfg.venuePhoto}
            active={active}
            onOpenGuide={() => setSheet({ kind: "travel" })}
          />
        ),
      },
      {
        id: "gallery",
        label: t(ST.chGallery),
        durationMs: 4500,
        autoAdvance: true,
        ambient: ambientFor({ photo: frames[frame]?.photo ?? cfg.coverPhoto }),
        onSwipeUp: () => setSheet({ kind: "gallery" }),
        onSubStep: (dir) => {
          const next = frameRef.current + dir;
          if (next < 0 || next >= frames.length) return false;
          setFrame(next);
          return true;
        },
        render: ({ active }) => (
          <GalleryChapter
            frames={frames}
            frameIndex={frame}
            onSelectFrame={setFrame}
            onOpenGrid={() => setSheet({ kind: "gallery" })}
            active={active}
          />
        ),
      },
      {
        id: "rsvp",
        label: t(ST.chRsvp),
        durationMs: 8000,
        autoAdvance: false,
        ambient: ambientFor({ photo: cfg.finalePhoto }),
        onSwipeUp: openRsvp,
        render: ({ active }) => (
          <RsvpChapter photo={cfg.finalePhoto} active={active} rsvp={rsvp} onOpenRsvp={openRsvp} />
        ),
      },
    );
    return list;
  }, [
    cfg,
    t,
    opened,
    open,
    onEnterOnePage,
    beatsCount,
    beat,
    views,
    frames,
    frame,
    rsvp,
    openRsvp,
  ]);

  // Entering a multi-beat chapter forwards starts at its first beat; backwards at its last.
  const changeIndex = useCallback(
    (next: number) => {
      const target = chapters[next]?.id;
      const forward = next > index;
      if (target === "story") setBeat(forward ? 0 : Math.max(0, beatsCount - 1));
      if (target === "gallery") setFrame(forward ? 0 : Math.max(0, frames.length - 1));
      // Leaving the cover by arrow, chevron or swipe counts as opening the invitation.
      if (!opened && next > 0) open();
      setIndex(next);
    },
    [chapters, index, beatsCount, frames.length, opened, open],
  );

  // The guest's events can change with language/guest; keep the index in range.
  const safeIndex = Math.min(index, chapters.length - 1);

  let sheetTitle = "";
  let sheetEyebrow = "";
  let sheetBody: ReactNode = null;
  if (sheet?.kind === "rsvp") {
    sheetEyebrow = t(ST.chRsvp);
    sheetTitle = t(ST.rsvpSheetTitle);
    sheetBody = <RsvpPanel api={rsvp} variant="sheet" />;
  } else if (sheet?.kind === "event") {
    const view = views.find((v) => v.event.id === sheet.eventId);
    const visual = cfg.events[sheet.eventId];
    if (view && visual) {
      sheetEyebrow = t(ST.detailsEyebrow);
      sheetTitle = view.title;
      sheetBody = <EventDetailsContent view={view} visual={visual} onJumpToRsvp={openRsvp} />;
    }
  } else if (sheet?.kind === "travel") {
    sheetEyebrow = t(ST.travelEyebrow);
    sheetTitle = t(ST.travelSheetTitle);
    sheetBody = <TravelGuideContent />;
  } else if (sheet?.kind === "gallery") {
    sheetEyebrow = t(ST.chGallery);
    sheetTitle = t(ST.gallerySheetTitle);
    sheetBody = <GalleryGridContent frames={frames} />;
  }

  return (
    <StoryEngine
      chapters={chapters}
      index={safeIndex}
      onIndexChange={changeIndex}
      sheetOpen={sheet !== null}
      onEnterOnePage={onEnterOnePage}
      overlays={
        <BottomSheet
          open={sheet !== null && sheetBody !== null}
          onClose={closeSheet}
          eyebrow={sheetEyebrow}
          title={sheetTitle}
        >
          {sheetBody}
        </BottomSheet>
      }
    />
  );
}

/** Mounted by core's /o/:slug route inside `<InviteProvider config={config}>`. */
export const config = storiesDemo.invite;

export default function Stories() {
  return <StoriesExperience cfg={storiesDemo} />;
}
