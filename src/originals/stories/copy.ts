/**
 * Bilingual copy (en / hi) and Marathi-verified font stacks for Stories.
 * Devanagari strings never use letter-spacing or per-letter splits.
 */
import type { Lang, LangFontStacks, Localized, ResolvedGuest } from "../core";

/**
 * Display: Instrument Serif (en) / Noto Serif Devanagari (hi, mr — verified MARATHI_FONTS)
 * Body/UI: Plus Jakarta Sans (en) / Mukta (hi, mr — verified MARATHI_FONTS)
 * Mono: IBM Plex Mono (en tabular numerals & timestamps)
 */
export const STORIES_FONTS: LangFontStacks = {
  en: {
    display: '"Instrument Serif", Georgia, "Times New Roman", serif',
    body: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, SFMono-Regular, monospace',
  },
  hi: {
    display: '"Noto Serif Devanagari", "Instrument Serif", Georgia, serif',
    body: '"Mukta", "Plus Jakarta Sans", system-ui, sans-serif',
    mono: '"IBM Plex Mono", "Mukta", ui-monospace, monospace',
  },
  mr: {
    display: '"Noto Serif Devanagari", Georgia, serif',
    body: '"Mukta", system-ui, sans-serif',
    mono: '"IBM Plex Mono", "Mukta", ui-monospace, monospace',
  },
};

export const HERO_PRELOAD_FONTS = [
  "/o/stories/fonts/instrument-serif-normal-latin-400.woff2",
  "/o/stories/fonts/instrument-serif-italic-latin-400.woff2",
  "/o/stories/fonts/plus-jakarta-sans-normal-latin-400.woff2",
  "/o/stories/fonts/plus-jakarta-sans-normal-latin-500.woff2",
];

export const ST = {
  // Cover / Gate
  openInvitation: { en: "Open Invitation", hi: "निमंत्रण खोलें" },
  elderLink: {
    en: "Prefer a simple page? View all details →",
    hi: "सरल एक पेज पर सभी विवरण देखें →",
  },
  allPageShort: { en: "Page", hi: "पेज" },
  allPageLabel: { en: "View as one page", hi: "एक पेज पर देखें" },
  backToStories: { en: "Stories view", hi: "स्टोरीज़ देखें" },
  weddingOf: { en: "The wedding celebration of", hi: "शुभ विवाह निमंत्रण" },
  soundOn: { en: "Sound on", hi: "संगीत चालू" },
  soundOff: { en: "Sound muted", hi: "संगीत बंद" },
  pauseStory: { en: "Pause story", hi: "रोकें" },
  playStory: { en: "Play story", hi: "चलाएँ" },
  previousChapter: { en: "Previous chapter", hi: "पिछला अध्याय" },
  nextChapter: { en: "Next chapter", hi: "अगला अध्याय" },
  language: { en: "Language", hi: "भाषा" },

  // Tap hint
  tapHint: {
    en: "Tap right for next · Hold to pause",
    hi: "आगे बढ़ने के लिए दाईं ओर टैप करें · रोकने के लिए दबाए रखें",
  },
  tapContinue: { en: "Tap right to continue →", hi: "आगे बढ़ने के लिए दाईं ओर टैप करें →" },

  // Chapter labels (rail + aria-live)
  chCover: { en: "Cover", hi: "आवरण" },
  chCouple: { en: "The Couple", hi: "वर-वधू" },
  chFamilies: { en: "Families & Elders", hi: "परिवार एवं आशीर्वाद" },
  chStory: { en: "Our Story", hi: "हमारी कहानी" },
  chCountdown: { en: "Countdown", hi: "उल्टी गिनती" },
  chTravel: { en: "Venue & Travel", hi: "स्थान एवं यात्रा" },
  chGallery: { en: "Gallery", hi: "तस्वीरें" },
  chRsvp: { en: "RSVP", hi: "उपस्थिति (RSVP)" },

  // Chapter 1: Couple
  coupleLead: { en: "We're getting married.", hi: "हम विवाह बंधन में बंध रहे हैं।" },
  fromLabel: { en: "From", hi: "निवासी" },

  // Chapter 2: Families
  familiesEyebrow: { en: "With the blessings of", hi: "बड़ों के पावन आशीर्वाद के साथ" },
  familiesHeading: {
    en: "Our Parents & Elders",
    hi: "हमारे माता-पिता एवं पूजनीय बुजुर्ग",
  },
  daughterOf: { en: "Daughter of", hi: "सुपुत्री" },
  sonOf: { en: "Son of", hi: "सुपुत्र" },
  parentsOf: { en: "Parents of", hi: "माता-पिता" },

  // Chapter 3: Story
  storyEyebrow: { en: "Three moments", hi: "तीन यादगार पल" },

  // Chapters 4–8: Events
  eventEyebrow: { en: "Celebration", hi: "समारोह" },
  dressCode: { en: "Dress code", hi: "परिधान" },
  muhuratLabel: { en: "Ritual timings", hi: "शुभ मुहूर्त एवं समय" },
  mapPill: { en: "Map", hi: "नक्शा" },
  calendarPill: { en: "Calendar", hi: "कैलेंडर" },
  googleCal: { en: "Google Calendar", hi: "गूगल कैलेंडर" },
  downloadIcs: { en: "Download .ics", hi: ".ics डाउनलोड करें" },
  detailsPill: { en: "Details ↑", hi: "विवरण ↑" },
  rsvpThisEvent: { en: "RSVP for celebrations", hi: "अपनी उपस्थिति दर्ज करें" },
  kidsWelcome: { en: "Children warmly welcome", hi: "बच्चे सादर आमंत्रित हैं" },
  etiquetteLabel: { en: "Good to know", hi: "विशेष जानकारी" },
  venueLabel: { en: "Venue", hi: "स्थान" },
  detailsEyebrow: { en: "Details", hi: "विवरण" },

  // Chapter 9: Countdown
  countdownEyebrow: { en: "Counting down to Udaipur", hi: "उदयपुर उत्सव तक शेष समय" },
  countdownToday: { en: "Today, we begin.", hi: "आज से हमारे नए जीवन की शुरुआत।" },
  countdownAfter: {
    en: "Thank you for celebrating with us.",
    hi: "हमारी खुशियाँ साझा करने के लिए हृदय से धन्यवाद।",
  },
  marriedDays: { en: "Married {n} days", hi: "विवाह के {n} दिन पूर्ण" },
  unitDays: { en: "Days", hi: "दिन" },
  unitHours: { en: "Hrs", hi: "घंटे" },
  unitMins: { en: "Min", hi: "मिनट" },
  unitSecs: { en: "Sec", hi: "सेकंड" },

  // Chapter 10: Travel & FAQ
  travelEyebrow: { en: "Destination Guide", hi: "यात्रा एवं ठहराव" },
  travelHeading: { en: "Udaipur & Stay", hi: "उदयपुर एवं व्यवस्था" },
  openTravelSheet: { en: "Open Travel & FAQ Guide ↑", hi: "यात्रा, होटल एवं प्रश्न देखें ↑" },
  airportLabel: { en: "Nearest Airport", hi: "निकटतम एयरपोर्ट" },
  staysLabel: { en: "Recommended Stays", hi: "होटल एवं कमरे" },
  roomCode: { en: "Room code", hi: "रूम कोड" },
  staysSummary: {
    en: "{n} partner hotels, room-block codes inside",
    hi: "{n} सहयोगी होटल, रूम कोड गाइड में",
  },
  weatherLabel: { en: "February Weather", hi: "फ़रवरी का मौसम" },
  conciergeLabel: { en: "Hospitality Desk", hi: "अतिथि सहायता" },
  whatsappDesk: { en: "Message Hospitality Desk", hi: "व्हाट्सऐप पर संपर्क करें" },
  livestreamLabel: { en: "Watch Live Online", hi: "सीधा प्रसारण (ऑनलाइन)" },
  faqLabel: { en: "Questions & Answers", hi: "सामान्य प्रश्न" },
  travelSheetTitle: { en: "Travel, stay & FAQ", hi: "यात्रा, ठहराव एवं प्रश्न" },

  // Chapter 11: Gallery
  galleryEyebrow: { en: "Moments", hi: "यादगार झलकियाँ" },
  gridPill: { en: "Grid", hi: "ग्रिड" },
  gallerySheetTitle: { en: "All photographs", hi: "सभी तस्वीरें" },
  closeSheet: { en: "Close", hi: "बंद करें" },

  // Chapter 12: Finale & RSVP
  youreInvited: { en: "You're invited,", hi: "सादर आमंत्रण," },
  defaultHousehold: { en: "Friends & Family", hi: "प्रिय मित्र एवं परिजन" },
  eventsReserved: {
    en: "{n} celebrations reserved for your household.",
    hi: "आपके परिवार के लिए {n} समारोह आरक्षित।",
  },
  oneEventReserved: {
    en: "1 celebration reserved for your household.",
    hi: "आपके परिवार के लिए 1 समारोह आरक्षित।",
  },
  confirmRsvp: { en: "Confirm RSVP", hi: "उपस्थिति दर्ज करें" },
  rsvpConfirmedCta: { en: "View Weekend Card", hi: "अपना वीकेंड कार्ड देखें" },
  whatsappFallback: { en: "RSVP on WhatsApp", hi: "व्हाट्सऐप से पुष्टि करें" },
  noBoxedGifts: { en: "Kindly no boxed gifts", hi: "कृपया बॉक्स पैक उपहार न लाएँ" },
  musicCredit: {
    en: 'Score: "Heartwarming" · Kevin MacLeod (CC BY 4.0)',
    hi: 'संगीत: "Heartwarming" · केविन मैकलियोड (CC BY 4.0)',
  },
  visualsCredit: {
    en: "Preview photography & video: Pexels, Mixkit and our own demo shoot",
    hi: "प्रीव्यू तस्वीरें एवं वीडियो: Pexels, Mixkit और हमारा डेमो शूट",
  },

  // RSVP Sheet & Weekend Card
  rsvpSheetTitle: { en: "Household RSVP", hi: "परिवार की उपस्थिति (RSVP)" },
  rsvpDeadlinePrefix: { en: "Kindly respond by", hi: "कृपया इस तिथि तक सूचित करें" },
  seatsCap: { en: "Up to {n} guests", hi: "अधिकतम {n} मेहमान" },
  attendingYes: { en: "Attending", hi: "शामिल होंगे" },
  attendingNo: { en: "Regretfully no", hi: "असमर्थ" },
  guestsCount: { en: "Guests", hi: "संख्या" },
  mealPref: { en: "Dietary preference", hi: "भोजन प्राथमिकता" },
  blessingPlaceholder: {
    en: "A warm wish, arrival flight, or dietary note…",
    hi: "शुभकामना, फ़्लाइट विवरण या विशेष सूचना…",
  },
  weekendCardEyebrow: { en: "Personal Weekend Card", hi: "आपका उत्सव कार्ड" },
  weekendCardTitle: { en: "We can't wait to welcome you", hi: "आपके स्वागत की प्रतीक्षा रहेगी" },
  weekendCardDeclined: {
    en: "We'll miss you — thank you for your warm wishes",
    hi: "आपकी कमी खलेगी — स्नेह और शुभकामनाओं के लिए धन्यवाद",
  },
  downloadWeekendIcs: { en: "Save all events (.ics)", hi: "सभी समारोह सेव करें (.ics)" },
  editResponse: { en: "Update response", hi: "विवरण बदलें" },
  mockNote: {
    en: "Demo mode: saved locally in this browser.",
    hi: "डेमो मोड: आपका उत्तर इस ब्राउज़र में सहेजा गया है।",
  },

  // Elder One-Page Mode
  elderBanner: {
    en: "All details on one page",
    hi: "सभी विवरण एक ही पेज पर",
  },
  confirmIn: { en: "Takes about 15 seconds", hi: "बस 15 सेकंड लगेंगे" },
  scheduleHeading: { en: "Your Celebrations", hi: "समारोह का कार्यक्रम" },
  rsvpHeading: { en: "Confirm Your Attendance", hi: "अपनी उपस्थिति की पुष्टि करें" },
} satisfies Record<string, Localized>;

/** Typesets an invocation with Devanagari double dandas instead of ASCII pipes. */
export function invocationText(text: string): string {
  return text.replace(/\|\|/g, "॥").replace(/\s+/g, " ").trim();
}

/**
 * Extracts a clean household display name for the finale headline:
 * "Dear Sharma Family" -> "The Sharma Family", "प्रिय शर्मा परिवार (सपरिवार)" -> "शर्मा परिवार".
 */
export function householdTitle(guest: ResolvedGuest | null, lang: Lang): string {
  if (!guest) return lang === "hi" ? ST.defaultHousehold.hi : ST.defaultHousehold.en;
  if (lang === "hi") {
    const raw = guest.greeting.hi ?? guest.name;
    return (
      raw
        .replace(/^प्रिय\s+/, "")
        .replace(/\s*\(सपरिवार\)/, "")
        .trim() || guest.name
    );
  }
  const raw = guest.greeting.en.replace(/^Dear\s+/i, "").trim();
  if (/family$/i.test(raw) && !/^the\s+/i.test(raw)) return `The ${raw}`;
  return raw || guest.name;
}
