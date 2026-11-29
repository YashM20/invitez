/**
 * Issue — The Contemporary Editorial Magazine (/o/issue).
 *
 * Full edition running order (strictly filtered by `?g=` guest events, bilingual en / hi):
 * - Cover (`05-old-city-lane`, masthead, cover lines, personal edition stamp, Cover-to-Contents fold)
 * - In This Issue (Table of Contents + Editors' Letter)
 * - Feature 01 · The Couple & Our Story (partner profiles + 3-beat monograph)
 * - Feature 02 · The Families Speak (short Q&A interviews with parents, grandparents & siblings)
 * - Feature 03 · The Weekend Features (guest-scoped ceremonies as asymmetric magazine features)
 * - Feature 04 · The Date Folio (obsidian countdown supporting before / day-of / after)
 * - Feature 05 · Field Notes: Udaipur (arrivals, copyable stay block codes, weather, concierge, FAQ)
 * - Feature 06 · Photo Essay (8-plate Kinfolk portfolio + accessible core `<Gallery>` lightbox)
 * - Feature 07 · Subscription & Reply Card (perforated per-event RSVP with subscriber pass + .ics)
 * - Colophon (gifting note, sign-off, visible photography/font/audio credits)
 */
import { useCallback, useEffect, useState } from "react";
import {
  AudioGate,
  useAudioGate,
  useLangFonts,
  usePreloadFonts,
  usePrefersReducedMotion,
} from "../core";
import { Colophon } from "./Colophon";
import { Contents } from "./Contents";
import { CountdownFolio } from "./CountdownFolio";
import { Cover } from "./Cover";
import { FamilyInterviews } from "./FamilyInterviews";
import { FolioBar } from "./FolioBar";
import { PhotoEssay } from "./PhotoEssay";
import { RsvpSubscriptionCard } from "./RsvpSubscriptionCard";
import { ScheduleFeatures } from "./ScheduleFeatures";
import { StoryFeature } from "./StoryFeature";
import { TravelFieldNotes } from "./TravelFieldNotes";
import { issueDemo, type IssueConfig } from "./config";
import { HERO_PRELOAD_FONTS, ISSUE_FONTS } from "./copy";
import "./fonts.css";
import "./issue.css";
import "./sections.css";

function IssueMagazine({ cfg }: { cfg: IssueConfig }) {
  useLangFonts(ISSUE_FONTS);
  usePreloadFonts(HERO_PRELOAD_FONTS);

  const { open } = useAudioGate();
  const reduced = usePrefersReducedMotion();
  const [folding, setFolding] = useState(false);
  const [showFolio, setShowFolio] = useState(false);
  const [activeSection, setActiveSection] = useState("contents");
  const [mountedBody, setMountedBody] = useState(false);

  // Mount below-the-fold spreads on first user gesture (Open Issue, scroll, touch, keydown)
  // so initial paint keeps TBT near zero while real readers see every section seamlessly.
  useEffect(() => {
    if (mountedBody) return;
    const activate = () => setMountedBody(true);
    const onScroll = () => {
      if (window.scrollY > 16) activate();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", activate, { passive: true, once: true });
    window.addEventListener("keydown", activate, { once: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", activate);
      window.removeEventListener("keydown", activate);
    };
  }, [mountedBody]);

  const jumpTo = useCallback(
    (id: string) => {
      if (!mountedBody) setMountedBody(true);
      const scrollNow = () => {
        const el = document.getElementById(id);
        if (!el) return;
        el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      };
      if (document.getElementById(id)) scrollNow();
      else window.requestAnimationFrame(scrollNow);
    },
    [mountedBody, reduced],
  );

  const handleOpenIssue = useCallback(() => {
    open();
    if (!mountedBody) setMountedBody(true);
    if (reduced) {
      jumpTo("contents");
      return;
    }
    setFolding(true);
    window.setTimeout(() => {
      jumpTo("contents");
      window.setTimeout(() => setFolding(false), 380);
    }, 480);
  }, [open, mountedBody, reduced, jumpTo]);

  useEffect(() => {
    const coverEl = document.getElementById("cover");
    if (!coverEl) return;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setShowFolio(entry.intersectionRatio < 0.25);
      },
      { threshold: [0, 0.25, 0.5] },
    );
    io.observe(coverEl);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!mountedBody) return;
    const ids = [
      "contents",
      "story",
      "interviews",
      "schedule",
      "countdown",
      "travel",
      "gallery",
      "rsvp",
    ];
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((e): e is HTMLElement => Boolean(e));
    if (els.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActiveSection(e.target.id);
        }
      },
      { rootMargin: "-28% 0px -56% 0px" },
    );
    for (const el of els) io.observe(el);
    return () => io.disconnect();
  }, [mountedBody]);

  return (
    <div className="is-root">
      <FolioBar
        visible={showFolio}
        issueNumber={cfg.issueNumber}
        activeSection={activeSection}
        onJump={jumpTo}
      />

      <main>
        <Cover
          photo={cfg.coverPhoto}
          issueNumber={cfg.issueNumber}
          folding={folding}
          onOpenIssue={handleOpenIssue}
        />

        <Contents tocPhoto={cfg.tocPhoto} issueNumber={cfg.issueNumber} onJump={jumpTo} />

        {mountedBody && (
          <>
            <StoryFeature partnerPhotos={cfg.partnerPhotos} storyPhotos={cfg.storyPhotos} />
            <FamilyInterviews interviews={cfg.interviews} />
            <ScheduleFeatures metaByEvent={cfg.events} onJumpToRsvp={() => jumpTo("rsvp")} />
            <CountdownFolio />
            <TravelFieldNotes venuePhoto={cfg.venuePhoto} />
            <PhotoEssay plates={cfg.essay} />
            <RsvpSubscriptionCard issueNumber={cfg.issueNumber} />
          </>
        )}
      </main>

      {mountedBody && <Colophon issueNumber={cfg.issueNumber} onJump={jumpTo} />}
    </div>
  );
}

/** Mounted by core's /o/:slug route inside `<InviteProvider config={config}>`. */
export const config = issueDemo.invite;

export default function Issue() {
  return (
    <AudioGate gate={() => null} muteButton={null}>
      <IssueMagazine cfg={issueDemo} />
    </AudioGate>
  );
}
