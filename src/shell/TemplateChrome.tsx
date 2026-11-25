import { Button } from "@ui-sdk/react/button";
import { Toggle, ToggleIcon } from "@ui-sdk/react/toggle";
import { Toolbar, ToolbarLink, ToolbarSeparator } from "@ui-sdk/react/toolbar";
import { ArrowLeftIcon, VolumeMutedIcon, VolumeOnIcon } from "./icons";
import { COVER_DIMENSIONS, getCoverSources, type TemplateMeta } from "./templates";

export interface FloatingTemplateToolbarProps {
  templateName: string;
  muted: boolean;
  reducedMotion: boolean;
  onMutedChange: (muted: boolean) => void;
  onBack: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function FloatingTemplateToolbar({
  templateName,
  muted,
  reducedMotion,
  onMutedChange,
  onBack,
}: FloatingTemplateToolbarProps) {
  return (
    <div
      className="shell-floating"
      data-shell-chrome="floating"
      data-shell-reduced-motion={reducedMotion ? "true" : undefined}
    >
      <Toolbar aria-label={`${templateName} template controls`}>
        <ToolbarLink href="/" onClick={onBack} aria-label="Back to gallery" className="shell-focus">
          <ArrowLeftIcon />
          <span>Gallery</span>
        </ToolbarLink>

        <ToolbarSeparator />

        <Toggle
          pressed={muted}
          onPressedChange={onMutedChange}
          aria-label="Mute invitation audio"
          className="shell-focus"
        >
          <ToggleIcon>{muted ? <VolumeMutedIcon /> : <VolumeOnIcon />}</ToggleIcon>
          <span>{muted ? "Muted" : "Mute"}</span>
        </Toggle>
      </Toolbar>
    </div>
  );
}

export interface TemplateFallbackViewProps {
  slug: string;
  meta?: TemplateMeta;
  reducedMotion: boolean;
  onBack: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function TemplateFallbackView({
  slug,
  meta,
  reducedMotion,
  onBack,
}: TemplateFallbackViewProps) {
  if (!meta) {
    return (
      <div
        className="shell-root flex flex-col items-center justify-center px-6 py-16 text-center"
        data-shell-reduced-motion={reducedMotion ? "true" : undefined}
      >
        <p className="font-mono text-xs text-shell-muted">404</p>
        <h1 className="shell-heading mt-2 text-xl text-shell-ink">Template not found</h1>
        <p className="mt-2 text-sm text-shell-muted">
          Unknown template slug: <code className="font-mono">{slug}</code>
        </p>
        <Button
          render={<a href="/" onClick={onBack} />}
          className="shell-control-pill shell-focus mt-6 px-4"
        >
          <ArrowLeftIcon />
          <span>Back to gallery</span>
        </Button>
      </div>
    );
  }

  const cover = getCoverSources(meta.slug);
  return (
    <div
      className="shell-root flex flex-col items-center justify-center px-6 py-16 text-center"
      data-shell-reduced-motion={reducedMotion ? "true" : undefined}
    >
      <div className="w-full max-w-md overflow-hidden rounded-[12px] border border-shell-border bg-shell-surface">
        <div className="shell-card-media aspect-[960/624] w-full">
          <picture>
            <source type="image/avif" srcSet={cover.avifSrcSet} sizes="448px" />
            <source type="image/webp" srcSet={cover.webpSrcSet} sizes="448px" />
            <img
              src={cover.fallbackSrc}
              alt={`${meta.name} cover preview`}
              width={COVER_DIMENSIONS.width}
              height={COVER_DIMENSIONS.height}
              className="shell-card-img"
            />
          </picture>
        </div>
        <div className="px-6 py-5">
          <p className="text-xs text-shell-muted">{meta.category}</p>
          <h1 className="shell-heading mt-1 text-xl text-shell-ink">{meta.name}</h1>
          <p className="mt-2 text-sm text-shell-muted">
            Template <code className="font-mono text-xs">/t/{meta.slug}</code> is not ported yet.
          </p>
          <Button
            render={<a href="/" onClick={onBack} />}
            className="shell-control-pill shell-focus mt-5 px-4"
          >
            <ArrowLeftIcon />
            <span>Back to gallery</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
