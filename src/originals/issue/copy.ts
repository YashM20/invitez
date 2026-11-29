/**
 * Bilingual copy (en / hi), Marathi-safe font stacks, and hero font preloads for Issue.
 * Every Devanagari string is rendered with `langAttrs(lang)` (never letter-spaced or split).
 */
import type { LangFontStacks, Localized } from "../core";

export const ISSUE_FONTS: LangFontStacks = {
  en: {
    display: '"Playfair Display", Georgia, serif',
    body: '"DM Sans", system-ui, -apple-system, sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, monospace',
  },
  hi: {
    display: '"Tiro Devanagari Marathi", "Playfair Display", Georgia, serif',
    body: '"Mukta", "DM Sans", system-ui, sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, monospace',
  },
  mr: {
    display: '"Tiro Devanagari Marathi", Georgia, serif',
    body: '"Mukta", system-ui, sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, monospace',
  },
};

/** Only the two primary Latin cover faces are preloaded; Indic & italic load on demand. */
export const HERO_PRELOAD_FONTS = [
  "/o/issue/fonts/playfair-display-normal-latin-400.woff2",
  "/o/issue/fonts/dm-sans-normal-latin-400.woff2",
];

export const IS = {
  // Cover & Masthead
  weddingIssue: { en: "The Wedding Issue", hi: "विवाह विशेषांक" },
  issueLabel: { en: "Issue", hi: "अंक" },
  personalEdition: { en: "Personal Edition", hi: "विशेष संस्करण" },
  openIssue: { en: "Open Issue", hi: "अंक खोलें" },
  turnHint: { en: "Turn cover or scroll to read", hi: "अंक खोलें या नीचे पढ़ें" },
  coverLineStoryTitle: { en: "How We Got Here", hi: "हमारी कहानी" },
  coverLineStorySub: {
    en: "Bandra, Pune & Fateh Sagar",
    hi: "बांद्रा, पुणे और फ़तेह सागर",
  },
  coverLineFamiliesTitle: { en: "The Families Speak", hi: "परिवार की बातचीत" },
  coverLineFamiliesSub: {
    en: "Four generations on love",
    hi: "चार पीढ़ियों का स्नेह और आशीर्वाद",
  },
  coverLineWeekendTitle: { en: "The Weekend", hi: "उत्सव कार्यक्रम" },
  coverLineRsvpTitle: { en: "Reply Card", hi: "सदस्यता एवं RSVP" },
  coverLineRsvpSub: { en: "Perforated household RSVP", hi: "परिवार की उपस्थिति दर्ज करें" },
  celebrationsWord: { en: "curated celebrations", hi: "विशेष समारोह" },
  celebrationSingle: { en: "curated celebration", hi: "विशेष समारोह" },

  // Pinned Folio Bar
  folioCover: { en: "Cover", hi: "आवरण" },
  folioContents: { en: "Contents", hi: "विषय-सूची" },
  folioSchedule: { en: "Schedule", hi: "कार्यक्रम" },
  folioRsvp: { en: "RSVP", hi: "RSVP" },
  soundOn: { en: "Sound On", hi: "संगीत चालू" },
  soundOff: { en: "Sound", hi: "संगीत" },

  // In This Issue (Contents)
  inThisIssue: { en: "In This Issue", hi: "इस अंक में" },
  contentsEyebrow: { en: "Table of Contents", hi: "विषय-सूची" },
  editorsNote: { en: "Editors' Letter", hi: "संपादकीय संदेश" },
  reservedSingle: {
    en: "1 event reserved for your household",
    hi: "आपके परिवार के लिए 1 कार्यक्रम",
  },
  reservedPlural: {
    en: "{n} events reserved for your household",
    hi: "आपके परिवार के लिए {n} कार्यक्रम",
  },
  pagePrefix: { en: "P.", hi: "पृ." },

  // Section Titles (Contents + Headers)
  secStory: { en: "The Couple & Our Story", hi: "युगल परिचय एवं कहानी" },
  secStorySub: { en: "Two cities, three chapters", hi: "दो शहर, तीन अध्याय" },
  secInterviews: { en: "The Families Speak", hi: "परिवार के विचार" },
  secInterviewsSub: {
    en: "Short conversations with parents, elders & siblings",
    hi: "माता-पिता, बड़ों और भाई-बहनों के साथ संवाद",
  },
  secSchedule: { en: "The Weekend Features", hi: "उत्सव के प्रमुख अंक" },
  secScheduleSub: {
    en: "Ceremonies, dress notes, venues & calendars",
    hi: "रस्में, परिधान, स्थान और कैलेंडर",
  },
  secCountdown: { en: "The Date Folio", hi: "शुभ घड़ी की प्रतीक्षा" },
  secTravel: { en: "Field Notes: Udaipur", hi: "यात्रा एवं प्रवास मार्गदर्शिका" },
  secTravelSub: {
    en: "Transfers, hotel blocks, weather & Q&A",
    hi: "आगमन, होटल बुकिंग, मौसम एवं प्रश्नोत्तर",
  },
  secGallery: { en: "Photo Essay", hi: "चित्र-कथा" },
  secGallerySub: { en: "Eight plates from Mumbai to Udaipur", hi: "आठ चुनिंदा झलकियाँ" },
  secRsvp: { en: "Subscription & Reply Card", hi: "सदस्यता एवं RSVP कार्ड" },
  secRsvpSub: { en: "Confirm attendance per celebration", hi: "प्रत्येक कार्यक्रम हेतु पुष्टि करें" },

  // Feature 01 — Couple & Story
  featureLabel: { en: "Feature", hi: "विशेष लेख" },
  fromCity: { en: "From", hi: "निवास" },
  parentsLabel: { en: "Parents", hi: "माता-पिता" },
  chapterLabel: { en: "Chapter", hi: "अध्याय" },

  // Feature 02 — Family Interviews
  interviewsEyebrow: { en: "Conversations", hi: "आत्मीय संवाद" },
  interviewsStandfirst: {
    en: "Before the music begins, we sat down with the parents, grandparents, and siblings who shaped our lives to ask four simple questions.",
    hi: "उत्सव शुरू होने से पहले, हमने अपने माता-पिता, दादा-दादी और भाई-बहनों से चार सरल प्रश्न पूछे।",
  },
  questionMark: { en: "Q.", hi: "प्र." },
  answerMark: { en: "A.", hi: "उ." },
  eldersBlessingLabel: {
    en: "With Eternal & Affectionate Blessings",
    hi: "बड़ों के पावन आशीर्वाद सहित",
  },

  // Feature 03 — Events as Features
  scheduleStandfirst: {
    en: "Every celebration curated for your household—complete with exact timings, wardrobe palettes, directions, and calendar passes.",
    hi: "आपके परिवार के लिए निर्धारित सभी समारोह—समय, परिधान रंग, मानचित्र और कैलेंडर लिंक सहित।",
  },
  whenLabel: { en: "Date & Time", hi: "दिनांक एवं समय" },
  whereLabel: { en: "Venue", hi: "स्थान" },
  dressLabel: { en: "Wardrobe Palette", hi: "परिधान संकेत" },
  muhuratLabel: { en: "Ceremony Timings", hi: "शुभ मुहूर्त" },
  noteLabel: { en: "Editor's Note", hi: "विशेष सूचना" },
  addCalendar: { en: "Download .ics", hi: ".ics सहेजें" },
  googleCalendar: { en: "Google Calendar", hi: "गूगल कैलेंडर" },
  openMap: { en: "Directions", hi: "मानचित्र" },
  rsvpThisEvent: { en: "RSVP →", hi: "RSVP →" },
  kidsBadge: { en: "Children warmly welcome", hi: "बच्चे सादर आमंत्रित हैं" },

  // Feature 04 — Countdown
  countdownEyebrow: { en: "Going to Press", hi: "उत्सव की उलटी गिनती" },
  countdownBeforeTitle: { en: "Until the Lakeside Vows", hi: "उदयपुर में मिलन तक" },
  countdownDayOfTitle: {
    en: "Published Today · The Weekend Begins",
    hi: "आज ही शुभ दिन है · उत्सव प्रारंभ",
  },
  countdownAfterTitle: {
    en: "Edition Complete · Thank You for Celebrating",
    hi: "शुभ विवाह संपन्न · आप सभी का आभार",
  },
  days: { en: "Days", hi: "दिन" },
  hours: { en: "Hours", hi: "घंटे" },
  minutes: { en: "Minutes", hi: "मिनट" },
  seconds: { en: "Seconds", hi: "सेकंड" },

  // Feature 05 — Travel & FAQ
  travelArrivals: { en: "Arrivals & Shuttles", hi: "आगमन एवं शटल सेवा" },
  travelStays: { en: "Stays & Room Blocks", hi: "प्रवास एवं होटल ब्लॉक" },
  travelWeather: { en: "Weather & Packing", hi: "मौसम एवं तैयारी" },
  travelConcierge: { en: "Hospitality Desk", hi: "आतिथ्य डेस्क" },
  roomCodeLabel: { en: "Block Code", hi: "बुकिंग कोड" },
  copyCode: { en: "Copy", hi: "कॉपी करें" },
  copiedCode: { en: "Copied", hi: "कॉपी हुआ" },
  messageDesk: { en: "WhatsApp Concierge", hi: "व्हाट्सऐप सहायता" },
  livestreamLabel: { en: "Global Livestream", hi: "ऑनलाइन सीधा प्रसारण" },
  livestreamBtn: { en: "Watch Ceremony Stream", hi: "प्रसारण लिंक देखें" },
  faqHeading: { en: "Readers' Questions", hi: "प्रमुख प्रश्नोत्तर" },

  // Feature 06 — Photo Essay
  essayEyebrow: { en: "Portfolio", hi: "फ़ोटो निबंध" },
  essayStandfirst: {
    en: "Tap any plate to open the full archival print view. Navigate with arrow keys or swipe.",
    hi: "बड़े रूप में देखने के लिए किसी भी चित्र पर टैप करें।",
  },
  platePrefix: { en: "PLATE", hi: "चित्र" },

  // Feature 07 — Subscription RSVP Card
  rsvpCardTag: { en: "Perforated Reply Card", hi: "सदस्यता उत्तर कार्ड" },
  rsvpStampTop: { en: "POSTAGE PAID", hi: "सप्रेम आमंत्रित" },
  rsvpStampBottom: { en: "FEB 2027 · UDR", hi: "फ़रवरी 2027" },
  rsvpStandfirst: {
    en: "Please detach and return your attendance below so our families can prepare your seats, shuttles, and meals with care.",
    hi: "कृपया प्रत्येक समारोह के लिए अपनी उपस्थिति और भोजन प्राथमिकता दर्ज करें ताकि हम आपकी समुचित व्यवस्था कर सकें।",
  },
  rsvpSeatsNote: {
    en: "Up to {n} seats reserved under this edition",
    hi: "इस संस्करण के अंतर्गत अधिकतम {n} स्थान आरक्षित",
  },
  rsvpDeadlineLabel: { en: "Kindly reply by", hi: "कृपया उत्तर दें" },
  rsvpYes: { en: "Attending", hi: "शामिल होंगे" },
  rsvpNo: { en: "Regrets", hi: "असमर्थ" },
  rsvpGuestsCount: { en: "Seats", hi: "अतिथि संख्या" },
  rsvpMealLabel: { en: "Dietary preference", hi: "भोजन प्राथमिकता" },
  rsvpPhoneLabel: { en: "Mobile / WhatsApp (for shuttle alerts)", hi: "मोबाइल / व्हाट्सऐप नंबर" },
  rsvpNoteLabel: {
    en: "Flight details or a warm note for the couple",
    hi: "यात्रा विवरण या शुभकामना संदेश",
  },
  rsvpSubmit: { en: "Return Reply Card", hi: "उत्तर कार्ड भेजें" },
  rsvpSending: { en: "Recording reply…", hi: "दर्ज किया जा रहा है…" },
  rsvpConfirmedStamp: { en: "SUBSCRIBER CONFIRMED", hi: "उपस्थिति दर्ज हुई" },
  rsvpConfirmedTitle: {
    en: "Your place at the table is reserved.",
    hi: "उत्सव में आपका स्वागत है — आपकी पुष्टि दर्ज हो गई है।",
  },
  rsvpDownloadAll: { en: "Save Confirmed Events (.ics)", hi: "कैलेंडर डाउनलोड करें (.ics)" },
  rsvpMockNote: {
    en: "Demo edition: reply saved locally in this browser.",
    hi: "डेमो संस्करण: उत्तर इस ब्राउज़र में सहेजा गया है।",
  },
  rsvpEditAgain: { en: "Update WhatsApp confirmation", hi: "व्हाट्सऐप पर पुष्टि भेजें" },

  // Colophon
  colophonEyebrow: { en: "Colophon", hi: "प्रकाशन विवरण" },
  giftingTitle: { en: "A Note on Gifts", hi: "उपहारों के विषय में" },
  creditsTitle: { en: "Photography, Type & Audio Credits", hi: "फ़ोटोग्राफ़ी, फ़ॉन्ट एवं संगीत श्रेय" },
  creditsText: {
    en: "Demo couple photography generated with agy (Gemini). Supporting venue & ceremony stills via Pexels (COPYRIGHTED — replace before selling; full ledger in public/o/issue/CREDITS.md). Typefaces: Playfair Display, Tiro Devanagari Marathi, DM Sans, Mukta & IBM Plex Mono (SIL OFL 1.1). Score: “Heartwarming” by Kevin MacLeod (CC-BY-4.0).",
    hi: "डेमो युगल चित्र agy (Gemini) द्वारा निर्मित। अतिरिक्त स्थान एवं समारोह चित्र Pexels से (कॉपीराइट — बिक्री से पूर्व बदलें; विवरण public/o/issue/CREDITS.md में)। फ़ॉन्ट्स: Playfair Display, Tiro Devanagari Marathi, DM Sans, Mukta एवं IBM Plex Mono (SIL OFL 1.1)। संगीत: “Heartwarming” — Kevin MacLeod (CC-BY-4.0)।",
  },
  backToCover: { en: "Return to Cover ↑", hi: "आवरण पृष्ठ पर लौटें ↑" },
} satisfies Record<string, Localized>;
