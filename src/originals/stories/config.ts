/**
 * Stories template configuration: core's demo couple + Stories-specific visual direction
 * (curated skin, per-event media & dress-code colour swatches, gallery sequence).
 */
import { demoInvite, type InviteConfig, type Localized } from "../core";
import { SCORE_URL } from "./assets";

export type StoriesSkin = "obsidian" | "limestone" | "forest";

export interface EventVisual {
  photo: string;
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
  storyPhotos: ["story-1", "story-2", "story-3"],
  events: {
    "welcome-mehendi": {
      photo: "event-mehendi",
      swatches: ["#E6D5B8", "#C89F7B", "#7F9B82"],
      mood: { en: "Afternoon Courtyard", hi: "दोपहर का आँगन" },
      accent: "#d6b67a",
    },
    "sangeet-cocktail": {
      photo: "event-sangeet",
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
  finalePhoto: "story-3",
  gallery: [
    {
      photo: "cover",
      caption: { en: "Blue hour laughter, Mumbai", hi: "मुंबई की एक शाम" },
    },
    {
      photo: "couple",
      caption: { en: "Rooftop terrace at dusk", hi: "छत पर गोधूलि बेला" },
    },
    {
      photo: "story-1",
      caption: { en: "Old city lanterns, hand in hand", hi: "पुराने शहर की गलियाँ" },
    },
    {
      photo: "event-mehendi",
      caption: { en: "Fresh mehendi & kulhad chai", hi: "मेहंदी और कुल्हड़ चाय" },
    },
    {
      photo: "event-sangeet",
      caption: { en: "Mid-twirl under courtyard lights", hi: "रोशनी तले संगीत की धुन" },
    },
    {
      photo: "story-3",
      caption: { en: "Quiet moments beneath string lights", hi: "रोशनी के नीचे शांत पल" },
    },
    {
      photo: "event-haldi",
      caption: { en: "Marigold showers in morning light", hi: "सुबह की धूप और गेंदे के फूल" },
    },
    {
      photo: "gallery-bangles",
      caption: { en: "Antique gold & heirloom weave", hi: "सोने के कंगन और रेशम" },
    },
  ],
};
