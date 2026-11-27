/** Hairline light icons for the horizon controls (sun high, sun setting, crescent). */
import type { HorizonPhase } from "./config";

export function HorizonIcon({ phase }: { phase: HorizonPhase }) {
  const common = {
    className: "wk-hicon",
    viewBox: "0 0 20 20",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.3,
    strokeLinecap: "round" as const,
    "aria-hidden": true,
  };
  if (phase === "morning") {
    return (
      <svg {...common}>
        <circle cx="10" cy="10" r="3.4" />
        <path d="M10 2.6v1.9M10 15.5v1.9M2.6 10h1.9M15.5 10h1.9M4.8 4.8l1.3 1.3M13.9 13.9l1.3 1.3M15.2 4.8l-1.3 1.3M6.1 13.9l-1.3 1.3" />
      </svg>
    );
  }
  if (phase === "golden") {
    return (
      <svg {...common}>
        <path d="M2.5 14h15M6 14a4 4 0 0 1 8 0M10 5.4v1.8M4.6 8.6l1.3 1.2M15.4 8.6l-1.3 1.2" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M14.6 12.1A5.6 5.6 0 0 1 8 5.3a5.6 5.6 0 1 0 6.6 6.8Z" strokeLinejoin="round" />
    </svg>
  );
}
