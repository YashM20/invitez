import { Separator } from "@ui-sdk/react/separator";
import { Toggle, ToggleGroup, ToggleIcon } from "@ui-sdk/react/toggle";
import { Toolbar, ToolbarButton } from "@ui-sdk/react/toolbar";
import { animate } from "motion/mini";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MotionIcon, VolumeMutedIcon, VolumeOnIcon } from "./icons";
import { useEffectiveReducedMotion, useShellStore, type ReducedMotionOverride } from "./store";
import {
  COVER_DIMENSIONS,
  TEMPLATE_CATEGORIES,
  TEMPLATES,
  findTemplate,
  getCoverSources,
  type GalleryFilter,
} from "./templates";
import { SHELL_EASE_OUT_EXPO, markGalleryNavigation } from "./transition";

export interface GalleryProps {
  onNavigate: (path: string) => void;
  /** Optional chunk prefetcher wired by the router on card hover/focus. */
  onPrefetch?: (slug: string) => void;
}

const MOTION_CYCLE: readonly ReducedMotionOverride[] = ["system", "reduce", "no-preference"];

function motionLabel(mode: ReducedMotionOverride): string {
  if (mode === "reduce") return "Motion: Reduced";
  if (mode === "no-preference") return "Motion: Full";
  return "Motion: Auto";
}

function nextMotionMode(mode: ReducedMotionOverride): ReducedMotionOverride {
  const idx = MOTION_CYCLE.indexOf(mode);
  return MOTION_CYCLE[(idx + 1) % MOTION_CYCLE.length] ?? "system";
}

/** Our own templates (src/originals/), served at /o/<slug> without the recreation chrome. */
const ORIGINALS = [
  { slug: "rann", name: "Rann" },
  { slug: "opening-credits", name: "Opening Credits" },
] as const;

const CARD_SIZES =
  "(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) calc(50vw - 44px), 380px";

export function Gallery({ onNavigate, onPrefetch }: GalleryProps) {
  const muted = useShellStore((s) => s.muted);
  const setMuted = useShellStore((s) => s.setMuted);
  const reducedMotionOverride = useShellStore((s) => s.reducedMotionOverride);
  const setReducedMotionOverride = useShellStore((s) => s.setReducedMotionOverride);
  const lastViewed = useShellStore((s) => s.lastViewed);

  const reducedMotion = useEffectiveReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);

  const [activeFilter, setActiveFilter] = useState<GalleryFilter>("All");
  const prefetchedRef = useRef<Set<string>>(new Set());

  // Use motion.dev's mini WAAPI driver so `/` never downloads the full template motion runtime.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;
    const controls: Array<{ stop: () => void }> = [];
    const header = root.querySelector<HTMLElement>("header[data-gallery-header]");
    if (header) {
      controls.push(
        animate(
          header,
          { opacity: [0, 1], transform: ["translateY(6px)", "translateY(0px)"] },
          { duration: 0.34, ease: SHELL_EASE_OUT_EXPO },
        ),
      );
    }
    const cards = root.querySelectorAll<HTMLElement>("article[data-gallery-card]");
    cards.forEach((card, index) => {
      controls.push(
        animate(
          card,
          { opacity: [0, 1], transform: ["translateY(10px)", "translateY(0px)"] },
          {
            duration: 0.36,
            delay: Math.min(index, 8) * 0.024,
            ease: SHELL_EASE_OUT_EXPO,
          },
        ),
      );
    });
    return () => {
      for (const c of controls) c.stop();
    };
  }, [reducedMotion]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: TEMPLATES.length };
    for (const tpl of TEMPLATES) {
      counts[tpl.category] = (counts[tpl.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const visibleTemplates = useMemo(
    () =>
      activeFilter === "All" ? TEMPLATES : TEMPLATES.filter((tpl) => tpl.category === activeFilter),
    [activeFilter],
  );

  const lastViewedMeta = useMemo(
    () => (lastViewed ? findTemplate(lastViewed) : undefined),
    [lastViewed],
  );

  const handlePrefetch = useCallback(
    (slug: string) => {
      if (!onPrefetch || prefetchedRef.current.has(slug)) return;
      prefetchedRef.current.add(slug);
      onPrefetch(slug);
    },
    [onPrefetch],
  );

  const openTemplate = useCallback(
    (slug: string, e: React.MouseEvent<HTMLAnchorElement>) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      markGalleryNavigation(slug);
      onNavigate(`/t/${slug}`);
    },
    [onNavigate],
  );

  return (
    <div
      ref={rootRef}
      className="shell-root"
      data-shell-reduced-motion={reducedMotion ? "true" : undefined}
    >
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12 lg:px-10">
        <header
          data-gallery-header=""
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <h1 className="shell-heading text-[22px] leading-tight text-shell-ink sm:text-[26px]">
              Wedding Invites
            </h1>
            <p className="mt-1 text-sm text-shell-muted">
              {TEMPLATES.length} templates · personal archive
            </p>
          </div>

          <Toolbar
            aria-label="Playback and motion preferences"
            className="flex flex-wrap items-center gap-2"
          >
            <Toggle
              pressed={muted}
              onPressedChange={setMuted}
              aria-label="Mute invitation audio"
              className="shell-control-pill shell-focus"
            >
              <ToggleIcon>{muted ? <VolumeMutedIcon /> : <VolumeOnIcon />}</ToggleIcon>
              <span>{muted ? "Muted" : "Sound"}</span>
            </Toggle>

            <ToolbarButton
              onClick={() => setReducedMotionOverride(nextMotionMode(reducedMotionOverride))}
              aria-label={`Motion preference, currently ${motionLabel(reducedMotionOverride)}. Click to cycle.`}
              data-pressed={reducedMotionOverride === "reduce" ? "" : undefined}
              className="shell-control-pill shell-focus"
            >
              <MotionIcon />
              <span>{motionLabel(reducedMotionOverride)}</span>
            </ToolbarButton>
          </Toolbar>
        </header>

        <Separator className="my-6" />

        <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <ToggleGroup
            value={[activeFilter]}
            deselectable={false}
            onValueChange={([next]) => {
              if (next) setActiveFilter(next);
            }}
            aria-label="Filter templates by category"
          >
            {TEMPLATE_CATEGORIES.map((category) => (
              <Toggle key={category} value={category} className="shell-filter-pill shell-focus">
                <span>{category}</span>
                <span className="text-[11px] opacity-65">{categoryCounts[category] ?? 0}</span>
              </Toggle>
            ))}
          </ToggleGroup>

          {lastViewedMeta && (
            <a
              href={`/t/${lastViewedMeta.slug}`}
              onMouseEnter={() => handlePrefetch(lastViewedMeta.slug)}
              onFocus={() => handlePrefetch(lastViewedMeta.slug)}
              onClick={(e) => openTemplate(lastViewedMeta.slug, e)}
              className="shell-focus inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-shell-border bg-shell-surface px-3 py-1.5 text-xs text-shell-ink-secondary transition-colors duration-150 hover:border-shell-border-strong hover:text-shell-ink sm:self-auto"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-shell-accent" aria-hidden="true" />
              <span>Last viewed:</span>
              <span className="font-medium text-shell-ink">{lastViewedMeta.name}</span>
            </a>
          )}
        </div>

        <nav
          aria-label="Original templates"
          className="mb-6 flex flex-wrap items-center gap-2 text-xs text-shell-ink-secondary"
        >
          <span>Originals:</span>
          {ORIGINALS.map((o) => (
            <a
              key={o.slug}
              href={`/o/${o.slug}`}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                e.preventDefault();
                onNavigate(`/o/${o.slug}`);
              }}
              className="shell-focus rounded-full border border-shell-border bg-shell-surface px-3 py-1.5 transition-colors duration-150 hover:border-shell-border-strong hover:text-shell-ink"
            >
              {o.name}
            </a>
          ))}
        </nav>

        <main aria-label="Template gallery">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleTemplates.map((tpl, index) => {
              const cover = getCoverSources(tpl.slug);
              const isLastViewed = lastViewed === tpl.slug;
              const eager = index < 6;
              const highPriority = index < 3;

              return (
                <article key={tpl.slug} data-gallery-card="">
                  <a
                    href={`/t/${tpl.slug}`}
                    onMouseEnter={() => handlePrefetch(tpl.slug)}
                    onPointerEnter={() => handlePrefetch(tpl.slug)}
                    onFocus={() => handlePrefetch(tpl.slug)}
                    onClick={(e) => openTemplate(tpl.slug, e)}
                    className="shell-card shell-focus group flex h-full flex-col overflow-hidden text-left no-underline"
                  >
                    <div className="shell-card-media aspect-[960/624] w-full">
                      <picture>
                        <source type="image/avif" srcSet={cover.avifSrcSet} sizes={CARD_SIZES} />
                        <source type="image/webp" srcSet={cover.webpSrcSet} sizes={CARD_SIZES} />
                        <img
                          src={cover.fallbackSrc}
                          alt={`${tpl.name} wedding invite cover`}
                          width={COVER_DIMENSIONS.width}
                          height={COVER_DIMENSIONS.height}
                          loading={eager ? "eager" : "lazy"}
                          fetchPriority={highPriority ? "high" : "auto"}
                          decoding="async"
                          className="shell-card-img"
                        />
                      </picture>
                    </div>

                    <div className="flex items-baseline justify-between gap-3 px-4 py-3.5">
                      <div className="min-w-0">
                        <h2 className="shell-heading truncate text-[15px] leading-snug text-shell-ink transition-colors duration-150 group-hover:text-shell-accent">
                          {tpl.name}
                        </h2>
                        <p className="mt-0.5 text-xs text-shell-muted">{tpl.category}</p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        {isLastViewed && (
                          <span
                            className="inline-flex items-center gap-1 text-[11px] text-shell-muted"
                            title="Last viewed"
                          >
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-shell-accent"
                              aria-hidden="true"
                            />
                            <span>Recent</span>
                          </span>
                        )}
                        <span
                          className="font-mono text-[11px] text-shell-muted opacity-75"
                          aria-hidden="true"
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                    </div>
                  </a>
                </article>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
}
