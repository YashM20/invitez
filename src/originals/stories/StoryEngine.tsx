/**
 * The Stories vertical tap-through engine.
 *
 * Native interactions:
 * - Tap right 68% -> next chapter/sub-slide; left 32% -> previous (or restart video if > 28% in)
 * - Hold (> 180 ms) -> pauses timer & video, dims chrome after 350 ms; release resumes
 * - Horizontal swipe (|dx| > 48 px) -> live compositor drag feedback + snap to prev/next chapter
 * - Vertical swipe up (dy < -48 px) -> opens the chapter's Details / Travel / RSVP bottom sheet
 * - Desktop (>= 768 px): centred 9:16 stage over pre-blurred ambient backdrop, flanking chevrons,
 *   right-hand Chapter Rail, full keyboard nav (Left/Right/Space/Esc)
 * - GPU-composited progress bars via rAF scaleX (zero React state updates per frame)
 * - Strict auto-advance discipline: visual chapters advance gently; reading/action chapters fill
 *   and hold calmly so no guest ever has an address or timing ripped away mid-read.
 */
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import {
  LANG_NAMES,
  langAttrs,
  LangToggle,
  useAudioGate,
  useInvite,
  usePrefersReducedMotion,
  type Lang,
} from "../core";
import { ST } from "./copy";

const SHORT_LANG: Partial<Record<Lang, string>> = { en: "EN", hi: "हि", mr: "मर" };

export interface ChapterRenderCtx {
  active: boolean;
  preloadNext: boolean;
  paused: boolean;
  reducedMotion: boolean;
  chromeDimmed: boolean;
  /** Advance or step back programmatically from inside a chapter. */
  goNext: () => void;
  goPrev: () => void;
}

export interface StoryChapterDef {
  id: string;
  label: string;
  durationMs: number;
  autoAdvance: boolean;
  ambient: string;
  isVideo?: boolean;
  /** Optional vertical swipe-up action (e.g. open Details, Travel, or RSVP sheet). */
  onSwipeUp?: () => void;
  /** Optional sub-slide handler (Story beats / Gallery frames). Return true if handled. */
  onSubStep?: (dir: 1 | -1) => boolean;
  render: (ctx: ChapterRenderCtx) => ReactNode;
}

export interface StoryEngineProps {
  chapters: StoryChapterDef[];
  index: number;
  onIndexChange: (next: number) => void;
  /** True when a bottom sheet or lightbox is open (pauses story timer & gestures). */
  sheetOpen: boolean;
  onEnterOnePage: () => void;
  /** Rendered inside the 9:16 stage container so sheets slide up cleanly within the frame. */
  overlays?: ReactNode;
}

const INTERACTIVE_SELECTOR =
  'button, a, input, select, textarea, label, [role="dialog"], [data-interactive="true"]';

export function StoryEngine({
  chapters,
  index,
  onIndexChange,
  sheetOpen,
  onEnterOnePage,
  overlays,
}: StoryEngineProps) {
  const { t, lang } = useInvite();
  const { opened, muted, toggleMute, hasMusic } = useAudioGate();
  const reducedMotion = usePrefersReducedMotion();

  const [manualPaused, setManualPaused] = useState(false);
  const [holding, setHolding] = useState(false);
  const [chromeDimmed, setChromeDimmed] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [holdPulse, setHoldPulse] = useState(false);

  // Dual-layer ambient backdrop for zero-cost opacity crossfades on desktop.
  const activeChapter = chapters[Math.min(index, chapters.length - 1)];
  const [backdropUrl, setBackdropUrl] = useState(activeChapter?.ambient ?? "");
  const [prevBackdropUrl, setPrevBackdropUrl] = useState("");
  useEffect(() => {
    const nextUrl = activeChapter?.ambient ?? "";
    if (nextUrl && nextUrl !== backdropUrl) {
      setPrevBackdropUrl(backdropUrl);
      setBackdropUrl(nextUrl);
    }
  }, [activeChapter?.ambient, backdropUrl]);

  const paused = manualPaused || holding || sheetOpen || tabHidden || reducedMotion || !opened;

  const progressRef = useRef(0);
  const fillRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const stageTrackRef = useRef<HTMLDivElement>(null);

  const clampIndex = useCallback(
    (n: number) => Math.max(0, Math.min(chapters.length - 1, n)),
    [chapters.length],
  );

  const resetProgress = useCallback(() => {
    progressRef.current = 0;
    setHoldPulse(false);
    const activeFill = fillRefs.current[index];
    if (activeFill) activeFill.style.transform = "scaleX(0)";
  }, [index]);

  const goNext = useCallback(() => {
    if (activeChapter?.onSubStep?.(1)) {
      resetProgress();
      return;
    }
    if (index < chapters.length - 1) {
      onIndexChange(index + 1);
    }
  }, [activeChapter, index, chapters.length, onIndexChange, resetProgress]);

  const goPrev = useCallback(() => {
    if (activeChapter?.onSubStep?.(-1)) {
      resetProgress();
      return;
    }
    // Restart current video chapter if > 28% in (native Stories feel).
    if (activeChapter?.isVideo && progressRef.current > 0.28) {
      resetProgress();
      return;
    }
    if (index > 0) {
      onIndexChange(index - 1);
    }
  }, [activeChapter, index, onIndexChange, resetProgress]);

  // Keep tab visibility in sync.
  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // Reset progress bar whenever the active chapter changes.
  useEffect(() => {
    progressRef.current = 0;
    setHoldPulse(false);
    chapters.forEach((_, i) => {
      const el = fillRefs.current[i];
      if (!el) return;
      if (i < index) el.style.transform = "scaleX(1)";
      else if (i > index) el.style.transform = "scaleX(0)";
      else el.style.transform = reducedMotion ? "scaleX(1)" : "scaleX(0)";
    });
  }, [index, chapters, reducedMotion]);

  // GPU-composited rAF progress loop (zero React renders per frame).
  useEffect(() => {
    if (!activeChapter) return;
    const fillEl = fillRefs.current[index];
    if (reducedMotion) {
      if (fillEl) fillEl.style.transform = "scaleX(1)";
      return;
    }
    if (paused) return;

    let raf = 0;
    let last = performance.now();
    const duration = Math.max(1500, activeChapter.durationMs);

    const tick = (now: number) => {
      const dt = Math.min(100, Math.max(0, now - last));
      last = now;
      progressRef.current = Math.min(1, progressRef.current + dt / duration);
      const el = fillRefs.current[index];
      if (el) el.style.transform = `scaleX(${progressRef.current.toFixed(4)})`;

      if (progressRef.current >= 1) {
        if (activeChapter.autoAdvance) {
          goNext();
          return;
        }
        // Reading / action chapter: hold calmly at 100% with subtle pulse.
        setHoldPulse(true);
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [index, activeChapter, paused, reducedMotion, goNext]);

  // Keyboard navigation on desktop.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (sheetOpen) return;
      const target = e.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === " " && target?.tagName !== "BUTTON" && target?.tagName !== "A") {
        e.preventDefault();
        setManualPaused((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sheetOpen, goNext, goPrev]);

  // Pointer gesture state machine: tap vs hold-to-pause vs horizontal/vertical swipe.
  const gesture = useRef<{
    id: number;
    x0: number;
    y0: number;
    t0: number;
    dx: number;
    dy: number;
    swipingX: boolean;
    holdTimer: number;
    dimTimer: number;
    wasHold: boolean;
  } | null>(null);

  const clearTimers = () => {
    if (!gesture.current) return;
    window.clearTimeout(gesture.current.holdTimer);
    window.clearTimeout(gesture.current.dimTimer);
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLElement>) => {
    if (sheetOpen || e.button > 0) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest(INTERACTIVE_SELECTOR)) return;

    // Cover before Open Invitation lets buttons handle entry cleanly.
    if (index === 0 && !opened) return;

    const holdTimer = window.setTimeout(() => {
      if (gesture.current && !gesture.current.swipingX) {
        gesture.current.wasHold = true;
        setHolding(true);
      }
    }, 180);

    const dimTimer = window.setTimeout(() => {
      if (gesture.current && gesture.current.wasHold) {
        setChromeDimmed(true);
      }
    }, 350);

    gesture.current = {
      id: e.pointerId,
      x0: e.clientX,
      y0: e.clientY,
      t0: performance.now(),
      dx: 0,
      dy: 0,
      swipingX: false,
      holdTimer,
      dimTimer,
      wasHold: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    g.dx = e.clientX - g.x0;
    g.dy = e.clientY - g.y0;
    const dist = Math.hypot(g.dx, g.dy);

    if (dist > 10) {
      window.clearTimeout(g.holdTimer);
      window.clearTimeout(g.dimTimer);
      if (Math.abs(g.dx) > Math.abs(g.dy) * 1.15 && Math.abs(g.dx) > 14) {
        g.swipingX = true;
        if (stageTrackRef.current && !reducedMotion) {
          const damp =
            (index === 0 && g.dx > 0) || (index === chapters.length - 1 && g.dx < 0) ? 0.22 : 0.45;
          stageTrackRef.current.style.transition = "none";
          stageTrackRef.current.style.transform = `translate3d(${(g.dx * damp).toFixed(1)}px, 0, 0)`;
        }
      }
    }
  };

  const finishGesture = (e: ReactPointerEvent<HTMLElement>, cancelled: boolean) => {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    clearTimers();
    gesture.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (stageTrackRef.current) {
      stageTrackRef.current.style.transition = "";
      stageTrackRef.current.style.transform = "";
    }

    setHolding(false);
    setChromeDimmed(false);
    if (cancelled) return;

    const elapsed = performance.now() - g.t0;
    const absX = Math.abs(g.dx);
    const absY = Math.abs(g.dy);

    // 1. Horizontal swipe -> chapter switch
    if (absX > 48 && absX > absY * 1.15) {
      if (g.dx < 0) goNext();
      else goPrev();
      return;
    }

    // 2. Vertical swipe up -> open active sheet if available
    if (g.dy < -48 && absY > absX * 1.15 && activeChapter?.onSwipeUp) {
      activeChapter.onSwipeUp();
      return;
    }

    // 3. Short tap (< 180 ms and < 10 px) -> left 32% prev / right 68% next
    if (!g.wasHold && elapsed < 220 && absX < 10 && absY < 10) {
      const rect = e.currentTarget.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      if (relX < 0.32) goPrev();
      else goNext();
    }
  };

  return (
    <div className="st-shell" data-dimmed={chromeDimmed ? "" : undefined}>
      {/* Pre-blurred 48px desktop ambient backdrop (zero live filter cost) */}
      <div className="st-backdrop" aria-hidden="true">
        {prevBackdropUrl && (
          <div
            className="st-backdrop__layer"
            style={{ backgroundImage: `url(${prevBackdropUrl})` }}
          />
        )}
        {backdropUrl && (
          <div
            key={backdropUrl}
            className="st-backdrop__layer st-backdrop__layer--current"
            style={{ backgroundImage: `url(${backdropUrl})` }}
          />
        )}
        <div className="st-backdrop__veil" />
      </div>

      {/* Live region announcing active chapter */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {activeChapter ? `${index + 1} / ${chapters.length}: ${activeChapter.label}` : ""}
      </div>

      {/* Desktop theatre stage row */}
      <div className="st-theatre">
        {/* Desktop left chevron */}
        <button
          type="button"
          className="st-chevron st-chevron--prev"
          onClick={goPrev}
          disabled={index === 0}
          aria-label={t(ST.previousChapter)}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
            <path
              d="M13.5 5 7.5 11l6 6"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
        </button>

        {/* Centred 9:16 stage */}
        <section
          className="st-stage"
          aria-roledescription="story"
          aria-label={activeChapter?.label ?? "Wedding Story"}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={(e) => finishGesture(e, false)}
          onPointerCancel={(e) => finishGesture(e, true)}
        >
          {/* Segmented progress bar */}
          <div
            className={chromeDimmed ? "st-chrome is-dimmed" : "st-chrome"}
            data-interactive="true"
          >
            <div className="st-progress" aria-hidden="true">
              {chapters.map((ch, i) => (
                <div
                  key={ch.id}
                  className={
                    i === index && holdPulse ? "st-progress__seg is-holding" : "st-progress__seg"
                  }
                >
                  <span
                    ref={(el) => {
                      fillRefs.current[i] = el;
                    }}
                    className="st-progress__fill"
                    style={{ transform: i < index ? "scaleX(1)" : "scaleX(0)" }}
                  />
                </div>
              ))}
            </div>

            {/* Persistent top bar: chapter label / pause / sound / lang / one-page */}
            <div className="st-topbar" {...langAttrs(lang)}>
              <div className="st-topbar__left">
                <span className="st-topbar__index">
                  {String(index + 1).padStart(2, "0")}/{String(chapters.length).padStart(2, "0")}
                </span>
                <span className="st-topbar__label">{activeChapter?.label}</span>
              </div>

              <div className="st-topbar__controls">
                {opened && !reducedMotion && (
                  <button
                    type="button"
                    className="st-icon-pill"
                    onClick={() => setManualPaused((p) => !p)}
                    aria-pressed={manualPaused}
                    aria-label={t(manualPaused ? ST.playStory : ST.pauseStory)}
                  >
                    {manualPaused ? (
                      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M4 2.5 11.5 7 4 11.5V2.5Z" fill="currentColor" />
                      </svg>
                    ) : (
                      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                        <rect x="3.5" y="2.5" width="2.4" height="9" rx="0.8" fill="currentColor" />
                        <rect x="8.1" y="2.5" width="2.4" height="9" rx="0.8" fill="currentColor" />
                      </svg>
                    )}
                  </button>
                )}

                {opened && hasMusic && (
                  <button
                    type="button"
                    className="st-icon-pill"
                    onClick={toggleMute}
                    aria-pressed={!muted}
                    aria-label={t(muted ? ST.soundOff : ST.soundOn)}
                  >
                    <span className="st-eq" data-on={muted ? undefined : ""} aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                  </button>
                )}

                <LangToggle>
                  {({ lang: current, available, setLang }) => (
                    <div className="st-lang-group" role="group" aria-label={t(ST.language)}>
                      {available.map((code) => (
                        <button
                          key={code}
                          type="button"
                          className={code === current ? "st-pill is-active" : "st-pill"}
                          aria-pressed={code === current}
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

                <button
                  type="button"
                  className="st-pill st-pill--elder"
                  onClick={onEnterOnePage}
                  aria-label={t(ST.allPageLabel)}
                  title={t(ST.allPageLabel)}
                >
                  <svg width="13" height="13" viewBox="0 0 14 14" aria-hidden="true">
                    <path
                      d="M3.5 1.5h5l3 3v8h-8v-11Z M8.5 1.5v3h3 M5.5 7.5h4 M5.5 10h4"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </svg>
                  <span>{t(ST.allPageShort)}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Chapter viewport (only active + immediate neighbours mounted for performance) */}
          <div ref={stageTrackRef} className="st-stage__track">
            {chapters.map((ch, i) => {
              const isCurrent = i === index;
              const isNext = i === index + 1;
              const isPrev = i === index - 1;
              if (!isCurrent && !isNext && !isPrev) return null;
              // Before "Open Invitation" only the cover is mounted (cheap first paint).
              if (!opened && !isCurrent) return null;
              return (
                <div
                  key={ch.id}
                  className={isCurrent ? "st-slide is-active" : "st-slide"}
                  data-chapter={ch.id}
                  aria-hidden={!isCurrent || undefined}
                >
                  {ch.render({
                    active: isCurrent,
                    preloadNext: isNext,
                    paused: paused || !isCurrent,
                    reducedMotion,
                    chromeDimmed,
                    goNext,
                    goPrev,
                  })}
                </div>
              );
            })}
          </div>

          {/* Bottom sheets & lightboxes scoped cleanly inside the 9:16 stage */}
          {overlays}
        </section>

        {/* Desktop right chevron */}
        <button
          type="button"
          className="st-chevron st-chevron--next"
          onClick={goNext}
          disabled={index === chapters.length - 1}
          aria-label={t(ST.nextChapter)}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
            <path
              d="M8.5 5 14.5 11l-6 6"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
        </button>

        {/* Desktop Chapter Rail (>= 1120px) */}
        <nav className="st-rail" aria-label="Chapters" {...langAttrs(lang)}>
          <ol className="st-rail__list">
            {chapters.map((ch, i) => (
              <li key={ch.id}>
                <button
                  type="button"
                  className={
                    i === index
                      ? "st-rail__btn is-active"
                      : i < index
                        ? "st-rail__btn is-done"
                        : "st-rail__btn"
                  }
                  aria-current={i === index ? "step" : undefined}
                  onClick={() => onIndexChange(clampIndex(i))}
                >
                  <span className="st-rail__num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="st-rail__name">{ch.label}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  );
}
