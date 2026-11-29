/**
 * Issue — The Contemporary Editorial Magazine (/o/issue).
 * Checkpoint 1: Cover, Cover-to-Contents Fold, Pinned Folio Bar, and "In This Issue" Contents.
 */
import { useCallback, useEffect, useState } from "react";
import {
  AudioGate,
  useAudioGate,
  useLangFonts,
  usePreloadFonts,
  usePrefersReducedMotion,
} from "../core";
import { Contents } from "./Contents";
import { Cover } from "./Cover";
import { FolioBar } from "./FolioBar";
import { issueDemo, type IssueConfig } from "./config";
import { HERO_PRELOAD_FONTS, ISSUE_FONTS } from "./copy";
import "./fonts.css";
import "./issue.css";

function IssueMagazine({ cfg }: { cfg: IssueConfig }) {
  useLangFonts(ISSUE_FONTS);
  usePreloadFonts(HERO_PRELOAD_FONTS);

  const { open } = useAudioGate();
  const reduced = usePrefersReducedMotion();
  const [folding, setFolding] = useState(false);
  const [showFolio, setShowFolio] = useState(false);
  const [activeSection, setActiveSection] = useState("contents");

  const jumpTo = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    },
    [reduced],
  );

  const handleOpenIssue = useCallback(() => {
    open();
    if (reduced) {
      jumpTo("contents");
      return;
    }
    setFolding(true);
    window.setTimeout(() => {
      jumpTo("contents");
      window.setTimeout(() => setFolding(false), 380);
    }, 480);
  }, [open, reduced, jumpTo]);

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
      { rootMargin: "-30% 0px -55% 0px" },
    );
    for (const el of els) io.observe(el);
    return () => io.disconnect();
  }, []);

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
      </main>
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
