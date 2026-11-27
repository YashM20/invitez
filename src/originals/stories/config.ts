/**
 * Stories template configuration: core's demo couple + Stories-specific visual direction
 * (curated skin, per-event media & dress-code colour swatches, gallery sequence).
 */
import { demoInvite, type InviteConfig, type Localized } from "../core";
import { SCORE_URL } from "./assets";

export type StoriesSkin = "obsidian" | "limestone" | "forest";

export interface EventVisual {
  /** Graded still (Ken Burns drift). Ignored when `video` is set. */
  photo?: string;
  /** Muted 9:16 loop with poster; takes precedence over `photo`. */
  video?: string;
  /** Three tactile dress-code colour dots shown on the event card. */
  swatches: [string, string, string];
  /** Subtle mood eyebrow tag. */
  mood: Localized;
  /** Optional subtle accent tint for the event pill/dot border. */
  accent: string;
}

export interface GalleryFrame {
  photo: string;
  caption: Localized;
}

export interface StoriesConfig {
  invite: InviteConfig;
  skin: StoriesSkin;
  coverPhoto: string;
  couplePhoto: string;
  familiesVideo: string;
  familiesFallbackPhoto: string;
  storyPhotos: [string, string, string];
  events: Record<string, EventVisual>;
  countdownVideo: string;
  venuePhoto: string;
  finalePhoto: string;
  gallery: GalleryFrame[];
}

export const storiesDemo: StoriesConfig = {
  invite: {
    ...demoInvite,
    music: {
      src: SCORE_URL,
      title: "Heartwarming",
      artist: "Kevin MacLeod (incompetech.com)",
      licence: "CC-BY-4.0",
      volume: 0.45,
      fadeMs: 1800,
    },
    theme: {
      palette: {
        paper: "#0e0d0c",
        ink: "#f7f3ec",
        accent: "#d6b67a",
        accent2: "#b56e45",
      },
      variant: "obsidian",
      motionIntensity: 1,
    },
  },
  skin: "obsidian",
  coverPhoto: "cover",
  couplePhoto: "couple",
  familiesVideo: "candles",
  familiesFallbackPhoto: "story-3",
  storyPhotos: ["story-1", "finale", "story-3"],
  events: {
    "welcome-mehendi": {
      photo: "story-2",
      swatches: ["#E6D5B8", "#C89F7B", "#7F9B82"],
      mood: { en: "Afternoon Courtyard", hi: "दोपहर का आँगन" },
      accent: "#d6b67a",
    },
    "sangeet-cocktail": {
      video: "bokeh-lights",
      swatches: ["#233329", "#7C2D3B", "#D4AF6A"],
      mood: { en: "Evening Lights", hi: "संगीत की शाम" },
      accent: "#e3b76c",
    },
    "haldi-chooda": {
      photo: "event-haldi",
      swatches: ["#E5A93B", "#D4842A", "#F4ECE0"],
      mood: { en: "Morning Sun", hi: "सुबह की धूप" },
      accent: "#e8b347",
    },
    "baraat-pheras": {
      photo: "event-wedding",
      swatches: ["#9C2D34", "#D6B26B", "#EFE5D4"],
      mood: { en: "Sunset Ceremony", hi: "सूर्यास्त विवाह" },
      accent: "#dfb974",
    },
    "farewell-reception": {
      photo: "event-reception",
      swatches: ["#EDE5D8", "#C4A88C", "#8EA197"],
      mood: { en: "Sunlit Brunch", hi: "विदाई ब्रंच" },
      accent: "#d9c29c",
    },
  },
  countdownVideo: "dusk-water",
  venuePhoto: "venue-dusk",
  finalePhoto: "finale",
  gallery: [
    { photo: "cover", caption: { en: "Sangeet night, mid-twirl", hi: "संगीत की रात, थिरकते क़दम" } },
    { photo: "finale", caption: { en: "The laugh we fell for", hi: "वही हँसी, जिस पर दिल आया" } },
    { photo: "couple", caption: { en: "Rooftop at blue hour, Mumbai", hi: "मुंबई की छत पर साँझ" } },
    { photo: "story-1", caption: { en: "Old city lanes, hand in hand", hi: "पुराने शहर की गलियाँ" } },
    {
      photo: "story-2",
      caption: { en: "Kulhad chai, fresh mehendi", hi: "कुल्हड़ चाय और ताज़ा मेहंदी" },
    },
    { photo: "story-3", caption: { en: "Under the string lights", hi: "झालरों की रोशनी तले" } },
    { photo: "event-haldi", caption: { en: "Marigold morning", hi: "गेंदे की सुनहरी सुबह" } },
    { photo: "gallery-bangles", caption: { en: "Heirloom gold", hi: "पुश्तैनी सोना" } },
  ],
};
