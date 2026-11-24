import { useShellStore } from "./store";
import { TEMPLATES } from "./templates";

interface GalleryProps {
  onNavigate: (path: string) => void;
}

export function Gallery({ onNavigate }: GalleryProps) {
  const lastViewedSlug = useShellStore((s) => s.lastViewedSlug);

  return (
    <div className="shell-root px-6 py-12 sm:px-10">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10 flex flex-col gap-2 border-b border-shell-border pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="shell-heading text-2xl text-shell-ink">Wedding Invite Templates</h1>
            <p className="mt-1 text-sm text-shell-muted">
              14 templates · personal archive · click a template to preview at{" "}
              <code className="font-mono text-xs">/t/&lt;slug&gt;</code>
            </p>
          </div>
          {lastViewedSlug && (
            <span className="text-xs text-shell-muted">Last viewed: {lastViewedSlug}</span>
          )}
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TEMPLATES.map((tpl) => (
            <a
              key={tpl.slug}
              href={`/t/${tpl.slug}`}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigate(`/t/${tpl.slug}`);
              }}
              className="group flex flex-col justify-between rounded-[12px] border border-shell-border bg-shell-surface p-5 transition-colors duration-150 hover:border-shell-ink"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs uppercase tracking-wider text-shell-muted">
                    {tpl.category}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] ${
                      tpl.implemented
                        ? "bg-shell-ink text-shell-surface"
                        : "border border-shell-border text-shell-muted"
                    }`}
                  >
                    {tpl.implemented ? "Ready" : "Pending"}
                  </span>
                </div>
                <h2 className="shell-heading mt-3 text-lg text-shell-ink group-hover:text-shell-accent">
                  {tpl.name}
                </h2>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-shell-muted">
                <span className="font-mono">/t/{tpl.slug}</span>
                <span>{tpl.family}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
