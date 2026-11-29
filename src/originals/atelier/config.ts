/**
 * Atelier exhibition configuration — couples core's `demoInvite` with museum plate casting,
 * room aesthetics, dress-code swatches, and permanent collection curation.
 */
import { demoInvite, type InviteConfig, type Localized } from "../core";
import type { PhotoKey } from "./assets";

export interface WalkPlate {
  id: string;
  catalogue: string;
  photo: PhotoKey;
  aspect: "landscape" | "portrait";
  align: "center" | "right" | "left";
  title: Localized;
  place: Localized;
  year: string;
  medium: Localized;
  caption: Localized;
}

export interface RoomCasting {
  roomNumber: string;
  photo: PhotoKey;
  wing: Localized;
  swatches: [string, string, string];
  swatchLabel: Localized;
}

export interface CollectionPlate {
  id: string;
  catalogue: string;
  photo: PhotoKey;
  title: Localized;
  caption: Localized;
  span?: "wide" | "tall" | "standard";
}

export interface AtelierConfig {
  invite: InviteConfig;
  exhibitionNumber: string;
  year: string;
  walkPlates: WalkPlate[];
  storyPhotos: Record<string, { photo: PhotoKey; place: Localized; plate: string }>;
  partnerPhotos: { partnerA: PhotoKey; partnerB: PhotoKey };
  rooms: Record<string, RoomCasting>;
  venuePhoto: PhotoKey;
  collection: CollectionPlate[];
}

export const demo: AtelierConfig = {
  invite: {
    ...demoInvite,
    music: {
      src: "/o/atelier/audio/score.m4a",
      title: "Heartwarming",
      artist: "Kevin MacLeod (incompetech.com)",
      licence: "CC BY 4.0",
      volume: 0.45,
      fadeMs: 1800,
    },
    theme: {
      palette: {
        paper: "#f8f7f4",
        ink: "#161513",
        accent: "#8c6b43",
        accent2: "#59554e",
      },
    },
  },
  exhibitionNumber: "01",
  year: "2027",

  walkPlates: [
    {
      id: "old-city",
      catalogue: "PLATE 01",
      photo: "plate-1",
      aspect: "landscape",
      align: "center",
      title: { en: "Old City, Dusk", hi: "पुराना शहर, गोधूलि" },
      place: { en: "Udaipur Study · Sandstone Lane", hi: "उदयपुर · शाम की गली" },
      year: "2026",
      medium: { en: "35mm Archival Print · 120 × 80 cm", hi: "35mm आर्काइवल प्रिंट" },
      caption: {
        en: "Captured at twilight between weathered sandstone walls and doorway lanterns — where our three-day gathering begins.",
        hi: "संध्या के सुनहरे प्रकाश में एक साथ चलते कदम — यहीं से हमारे उत्सव की शुरुआत होती है।",
      },
    },
    {
      id: "rooftop",
      catalogue: "PLATE 02",
      photo: "plate-2",
      aspect: "landscape",
      align: "right",
      title: { en: "Rooftop, Blue Hour", hi: "छत पर नीली शाम" },
      place: { en: "Mumbai · Terrace Portrait", hi: "मुंबई · संध्या चित्र" },
      year: "2025",
      medium: { en: "35mm Archival Print · 90 × 60 cm", hi: "35mm आर्काइवल प्रिंट" },
      caption: {
        en: "An unhurried evening above the city — warm terrace lights, quiet laughter, and the conversations that brought us here.",
        hi: "शहर की रोशनियों के ऊपर एक शांत शाम — हल्की मुस्कान और अनकही बातें।",
      },
    },
    {
      id: "unposed",
      catalogue: "PLATE 03",
      photo: "plate-3",
      aspect: "portrait",
      align: "left",
      title: { en: "Unposed Study", hi: "स्वाभाविक मुस्कान" },
      place: { en: "Portrait · Kavya & Siddharth", hi: "काव्या एवं सिद्धार्थ" },
      year: "2026",
      medium: { en: "35mm Archival Print · 70 × 105 cm", hi: "35mm आर्काइवल प्रिंट" },
      caption: {
        en: "No choreography, no studio flash — just the quiet joy we hope to share with every person in the room.",
        hi: "बिना किसी बनावट के — वही सच्ची खुशी जिसे हम आप सभी के साथ बाँटना चाहते हैं।",
      },
    },
  ],

  storyPhotos: {
    bandra: {
      photo: "plate-2",
      place: { en: "Mumbai", hi: "मुंबई" },
      plate: "FIG. A",
    },
    families: {
      photo: "story-lawn",
      place: { en: "Pune & Chandigarh", hi: "पुणे एवं चंडीगढ़" },
      plate: "FIG. B",
    },
    "fateh-sagar": {
      photo: "venue-udaipur",
      place: { en: "Fateh Sagar, Udaipur", hi: "फ़तेह सागर, उदयपुर" },
      plate: "FIG. C",
    },
  },

  partnerPhotos: {
    partnerA: "partner-a",
    partnerB: "partner-b",
  },

  rooms: {
    "welcome-mehendi": {
      roomNumber: "01",
      photo: "room-mehendi",
      wing: { en: "East Courtyard Wing", hi: "पूर्व आँगन कक्ष" },
      swatches: ["#d8c7b0", "#a6b29a", "#c88d6b"],
      swatchLabel: { en: "Linen · Sage · Terracotta", hi: "लिनन · हल्का हरा · मिट्टी रंग" },
    },
    "sangeet-cocktail": {
      roomNumber: "02",
      photo: "room-sangeet",
      wing: { en: "Darbar Evening Hall", hi: "दरबार संध्या कक्ष" },
      swatches: ["#1e2835", "#6d2932", "#c9a66b"],
      swatchLabel: { en: "Midnight · Garnet · Gold", hi: "नीला · गहरा लाल · स्वर्ण" },
    },
    "haldi-chooda": {
      roomNumber: "03",
      photo: "room-haldi",
      wing: { en: "Lotus Pool Terrace", hi: "लोटस पूल प्रांगण" },
      swatches: ["#e8b741", "#d9822b", "#f4eee1"],
      swatchLabel: { en: "Marigold · Saffron · Ivory", hi: "गेंदा · केसरिया · आइवरी" },
    },
    "baraat-pheras": {
      roomNumber: "04",
      photo: "room-wedding",
      wing: { en: "Lakeside Mandap Pavilion", hi: "झील किनारा मंडप" },
      swatches: ["#8f2d34", "#c79a52", "#ede4d3"],
      swatchLabel: { en: "Crimson · Antique Gold · Silk", hi: "सिंदूरी · स्वर्ण · रेशम" },
    },
    "farewell-reception": {
      roomNumber: "05",
      photo: "room-reception",
      wing: { en: "South Verandah Gallery", hi: "दक्षिण वरांडा दीर्घा" },
      swatches: ["#ece6db", "#c2a88d", "#6d786b"],
      swatchLabel: { en: "Chalk · Champagne · Olive", hi: "आइवरी · शैंपेन · ऑलिव" },
    },
  },

  venuePhoto: "venue-udaipur",

  collection: [
    {
      id: "col-01",
      catalogue: "FIG. 01",
      photo: "plate-1",
      span: "wide",
      title: { en: "Old City, Dusk", hi: "पुराना शहर, गोधूलि" },
      caption: {
        en: "Kavya and Siddharth walking hand-in-hand between sandstone walls at blue hour.",
        hi: "संध्या के प्रकाश में पुरानी गली में एक साथ चलते काव्या और सिद्धार्थ।",
      },
    },
    {
      id: "col-02",
      catalogue: "FIG. 02",
      photo: "plate-3",
      span: "tall",
      title: { en: "Unposed Study", hi: "स्वाभाविक मुस्कान" },
      caption: {
        en: "Warm evening light, close portrait mid-laugh.",
        hi: "शाम की हल्की रोशनी में स्वाभाविक मुस्कान।",
      },
    },
    {
      id: "col-03",
      catalogue: "FIG. 03",
      photo: "partner-a",
      span: "tall",
      title: { en: "Mehendi & Masala Chai", hi: "मेहंदी और कुल्हड़ चाय" },
      caption: {
        en: "Kavya cradling a warm terracotta kulhad with fresh bridal mehendi.",
        hi: "मेहंदी सजे हाथों में गरमा-गरम कुल्हड़ चाय।",
      },
    },
    {
      id: "col-04",
      catalogue: "FIG. 04",
      photo: "plate-2",
      span: "wide",
      title: { en: "Rooftop, Blue Hour", hi: "छत पर नीली शाम" },
      caption: {
        en: "Mumbai terrace at twilight with warm tungsten bulbs.",
        hi: "मुंबई की छत पर संध्या की सुनहरी रोशनी।",
      },
    },
    {
      id: "col-05",
      catalogue: "FIG. 05",
      photo: "story-lawn",
      span: "standard",
      title: { en: "Garden Lawn, Night", hi: "बगीचे की शांत शाम" },
      caption: {
        en: "Holding hands beneath string lights across the evening lawn.",
        hi: "रोशनियों के नीचे शांत बगीचे में एक साथ।",
      },
    },
    {
      id: "col-06",
      catalogue: "FIG. 06",
      photo: "room-sangeet",
      span: "standard",
      title: { en: "Sangeet Movement", hi: "संगीत की थिरकन" },
      caption: {
        en: "Slow-shutter study of a mid-dance twirl under courtyard lights.",
        hi: "आँगन की रोशनी में संगीत की खुशियों भरा क्षण।",
      },
    },
    {
      id: "col-07",
      catalogue: "FIG. 07",
      photo: "gallery-bangles",
      span: "standard",
      title: { en: "Gold & Zari Detail", hi: "स्वर्ण एवं ज़री" },
      caption: {
        en: "Study of bridal hands, heirloom gold bangles, and woven zari.",
        hi: "कंगन और पारंपरिक ज़री की बारीक कलाकारी।",
      },
    },
    {
      id: "col-08",
      catalogue: "FIG. 08",
      photo: "gallery-garlands",
      span: "standard",
      title: { en: "Garlands & Blessings", hi: "वरमाला एवं स्नेह" },
      caption: {
        en: "Floral garlands exchanged amidst cheering family.",
        hi: "परिवारजनों के स्नेह के बीच वरमाला का क्षण।",
      },
    },
  ],
};
