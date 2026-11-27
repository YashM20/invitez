import { demoInvite, type InviteConfig, type LangFontStacks } from "../core";

export const SCORE_URL = "/o/constellation/audio/nocturne.m4a";

export const HERO_FONTS = [
  "/o/constellation/fonts/instrument-serif-normal-latin-400.woff2",
  "/o/constellation/fonts/instrument-serif-italic-latin-400.woff2",
  "/o/constellation/fonts/dm-sans-normal-latin-400.woff2",
];

/** Per-language font stacks applied by core's `useLangFonts`. */
export const CONSTELLATION_FONTS: LangFontStacks = {
  en: {
    display: '"Instrument Serif", "Tiro Devanagari Hindi", Georgia, serif',
    body: '"DM Sans", "Mukta", system-ui, -apple-system, sans-serif',
  },
  hi: {
    display: '"Tiro Devanagari Hindi", "Instrument Serif", Georgia, serif',
    body: '"Mukta", "DM Sans", system-ui, -apple-system, sans-serif',
  },
};

export interface ConstellationTemplateConfig {
  invite: InviteConfig;
  /** Astronomical observatory coordinates label shown in subtle chart chrome. */
  coordinates: string;
  /** Seeded guest stars already shining in the demo sky before the viewer RSVPs. */
  initialGuestStars: string[];
}

export const demo: ConstellationTemplateConfig = {
  invite: {
    ...demoInvite,
    music: {
      src: SCORE_URL,
      title: "Evening Fall (Harp)",
      artist: "Kevin MacLeod (incompetech.com)",
      licence: "CC-BY-4.0",
      volume: 0.5,
      fadeMs: 2200,
    },
    theme: {
      palette: {
        paper: "#050814",
        ink: "#f4eee1",
        accent: "#f5d693",
        accent2: "#c8dcff",
      },
      motionIntensity: 1,
    },
  },
  coordinates: "24°36′N · 73°40′E",
  initialGuestStars: [
    "Sunita & Mahesh Kulkarni",
    "Harpreet & Rajeev Bhatia",
    "Rhea Kulkarni",
    "Kabir Bhatia",
    "Ananya & Dev",
    "Sharma Family",
    "Meera & Vikram",
    "Rohan",
  ],
};
