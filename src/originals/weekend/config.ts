/**
 * Weekend configuration: core's demo couple plus Weekend-specific hospitality metadata
 * (horizon time-of-day mapping, 3-swatch dress palettes, packing notes, shuttle timings,
 * and photo casting). A real couple swaps this file; components never change.
 */
import { demoInvite, type InviteConfig, type Localized } from "../core";
import { SCORE_URL } from "./assets";

export type HorizonPhase = "morning" | "golden" | "evening";

export interface EventHospitalityMeta {
  /** Which ambient horizon mood matches this gathering. */
  horizon: HorizonPhase;
  /** Manifest photo key (optional — omits cleanly for weak-photo colour-field fallback). */
  photo?: string;
  /** 3 tactile fabric colour swatches for the dress-code strip. */
  swatches: [string, string, string];
  /** Short concierge arrival / shuttle line. */
  shuttle?: Localized;
  /** Short daytime/evening chapter label ("Day 01 · Afternoon"). */
  dayTag: Localized;
}

export interface WeekendDayMeta {
  /** ISO date key `YYYY-MM-DD` matching event local dates. */
  dateKey: string;
  dayNumber: string;
  theme: Localized;
  defaultHorizon: HorizonPhase;
}

export interface PackingNote {
  label: Localized;
  detail: Localized;
}

export interface WeekendConfig {
  invite: InviteConfig;
  weatherSummary: {
    tempC: number;
    dayHighC: number;
    nightLowC: number;
    condition: Localized;
  };
  heroPhotos: Record<HorizonPhase, string>;
  welcomePhoto: string;
  conciergePhoto: string;
  storyPhotos: string[];
  days: WeekendDayMeta[];
  eventsMeta: Record<string, EventHospitalityMeta>;
  packingList: PackingNote[];
  gallery: { photo: string; caption: Localized; span?: "wide" | "tall" }[];
}

export const demo: WeekendConfig = {
  invite: {
    ...demoInvite,
    music: {
      src: SCORE_URL,
      title: "Evening Fall (Harp)",
      artist: "Kevin MacLeod (incompetech.com)",
      licence: "CC-BY-4.0",
      volume: 0.45,
      fadeMs: 1800,
    },
  },
  weatherSummary: {
    tempC: 24,
    dayHighC: 26,
    nightLowC: 12,
    condition: { en: "Clear & Sunlit", hi: "सुहावनी धूप" },
  },
  heroPhotos: {
    morning: "hero-morning",
    golden: "hero-golden",
    evening: "hero-evening",
  },
  welcomePhoto: "welcome-couple",
  conciergePhoto: "concierge-lake",
  storyPhotos: ["story-1", "story-2", "story-3"],
  days: [
    {
      dateKey: "2027-02-19",
      dayNumber: "01",
      theme: { en: "Arrival & Sangeet", hi: "आगमन एवं संगीत" },
      defaultHorizon: "morning",
    },
    {
      dateKey: "2027-02-20",
      dayNumber: "02",
      theme: { en: "Haldi & The Vows", hi: "हल्दी एवं शुभ विवाह" },
      defaultHorizon: "golden",
    },
    {
      dateKey: "2027-02-21",
      dayNumber: "03",
      theme: { en: "Farewell Brunch", hi: "स्वागत एवं विदाई ब्रंच" },
      defaultHorizon: "evening",
    },
  ],
  eventsMeta: {
    "welcome-mehendi": {
      horizon: "morning",
      photo: "event-mehendi",
      swatches: ["#E8DEC8", "#B7C3AE", "#D9A88F"],
      shuttle: {
        en: "Complimentary UDR airport shuttles run 9:00 am – 5:00 pm; luggage check-in opens at 12:00 pm.",
        hi: "एयरपोर्ट से निःशुल्क शटल सुबह 9:00 से शाम 5:00 बजे तक उपलब्ध हैं।",
      },
      dayTag: { en: "Day 01 · Afternoon", hi: "पहला दिन · दोपहर" },
    },
    "sangeet-cocktail": {
      horizon: "evening",
      photo: "event-sangeet",
      swatches: ["#2E3E36", "#7D3338", "#C8A462"],
      shuttle: {
        en: "Partner hotel shuttles depart Aravalli Suites every 15 minutes from 7:00 pm onwards.",
        hi: "अरावली सुइट्स से शाम 7:00 बजे से हर 15 मिनट पर शटल चलेंगी।",
      },
      dayTag: { en: "Day 01 · Evening", hi: "पहला दिन · संध्या" },
    },
    "haldi-chooda": {
      horizon: "morning",
      photo: "event-haldi",
      swatches: ["#E8B73B", "#D98A2B", "#F5EFE1"],
      shuttle: {
        en: "A sunlit poolside breakfast counter opens at 9:30 am before rituals begin.",
        hi: "रस्म शुरू होने से पहले सुबह 9:30 बजे पूल किनारे हल्का जलपान रहेगा।",
      },
      dayTag: { en: "Day 02 · Morning", hi: "दूसरा दिन · प्रातः" },
    },
    "baraat-pheras": {
      horizon: "golden",
      photo: "event-wedding",
      swatches: ["#A84632", "#D5A856", "#EFE4D0"],
      shuttle: {
        en: "Baraat assembles at the South Courtyard Gate at 4:45 pm sharp; golf carts available for elders.",
        hi: "बारात शाम 4:45 बजे साउथ कोर्टयार्ड गेट पर एकत्र होगी; बुजुर्गों हेतु गोल्फ़ कार्ट उपलब्ध हैं।",
      },
      dayTag: { en: "Day 02 · Golden Hour", hi: "दूसरा दिन · सूर्यास्त" },
    },
    "farewell-reception": {
      horizon: "morning",
      photo: "event-reception",
      swatches: ["#EFE8DA", "#C9B09A", "#7A8C78"],
      shuttle: {
        en: "Late check-out until 2:00 pm; airport departure transfers run 2:00 pm – 6:00 pm.",
        hi: "दोपहर 2:00 बजे तक चेक-आउट; एयरपोर्ट ड्रॉप शटल 2:00 से 6:00 बजे तक उपलब्ध हैं।",
      },
      dayTag: { en: "Day 03 · Morning", hi: "तीसरा दिन · प्रातः" },
    },
  },
  packingList: [
    {
      label: { en: "Warm evening layer", hi: "शाम के लिए हल्का शॉल या जैकेट" },
      detail: {
        en: "Lakeside lawns cool to 12 °C after sunset — bring a pashmina, stole, or tailored jacket.",
        hi: "सूर्यास्त के बाद झील किनारे तापमान 12°C तक गिर जाता है।",
      },
    },
    {
      label: { en: "Lawn-friendly footwear", hi: "लॉन के लिए आरामदायक फुटवियर" },
      detail: {
        en: "Block heels, wedges, juttis, or loafers work best across sandstone steps and garden grass.",
        hi: "सैंडस्टोन सीढ़ियों और लॉन के लिए जूती, ब्लॉक हील्स या लोफ़र्स सबसे आरामदायक रहेंगे।",
      },
    },
    {
      label: { en: "Daytime sun protection", hi: "दोपहर के लिए धूप का चश्मा" },
      detail: {
        en: "Bright Rajasthan afternoons reach 26 °C — sunglasses and breathable cotton/linen are ideal.",
        hi: "दिन में लगभग 26°C और सुहावनी धूप रहेगी; हल्के सूती या लिनन कपड़े उपयुक्त रहेंगे।",
      },
    },
    {
      label: { en: "Turmeric-friendly Haldi outfit", hi: "हल्दी के लिए हल्के पीले परिधान" },
      detail: {
        en: "Only organic turmeric and marigold petals are used, though cottons you can wash freely work best.",
        hi: "केवल प्राकृतिक हल्दी व गेंदे के फूलों का उपयोग होगा।",
      },
    },
  ],
  gallery: [
    {
      photo: "welcome-couple",
      caption: { en: "Quiet laughter before the weekend begins", hi: "उत्सव से पहले की मुस्कान" },
      span: "tall",
    },
    {
      photo: "hero-morning",
      caption: { en: "Morning calm across the lakes of Udaipur", hi: "उदयपुर की झील पर शांत सुबह" },
      span: "wide",
    },
    {
      photo: "story-1",
      caption: { en: "Blue hour on a Mumbai terrace", hi: "मुंबई की छत पर एक शाम" },
    },
    {
      photo: "event-mehendi",
      caption: { en: "Fresh mehendi and steaming kulhad chai", hi: "ताज़ा मेहंदी और कुल्हड़ चाय" },
      span: "tall",
    },
    {
      photo: "story-3",
      caption: { en: "Sandstone lanes at dusk", hi: "सूर्यास्त में पुरानी गलियाँ" },
      span: "wide",
    },
    {
      photo: "event-sangeet",
      caption: { en: "Mid-twirl under courtyard string lights", hi: "संगीत की जगमगाती रात" },
    },
    {
      photo: "hero-golden",
      caption: { en: "Golden hour along the haveli waterfront", hi: "झील किनारे सुनहरी शाम" },
    },
    {
      photo: "hero-evening",
      caption: { en: "Under the evening garden lanterns", hi: "बाग़ में रोशनी के नीचे" },
      span: "wide",
    },
  ],
};
