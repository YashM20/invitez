/**
 * Tana Bana UI copy (bilingual English / Hindi, plus Marathi-ready fallbacks).
 * Couple-specific content lives in config.ts; this file holds template chrome and headings only.
 */
import type { Localized } from "../core";

export const TB = {
  // Gate & Hero
  tagline: {
    en: "Two family threads · One handloom weave",
    hi: "दो परिवारों के धागे · एक पावन ताना-बाना",
  },
  saparivarLead: {
    en: "Woven with warmth for",
    hi: "सादर सपरिवार आमंत्रण",
  },
  unfold: {
    en: "Unfold the Invitation",
    hi: "आमंत्रण खोलें",
  },
  audioHint: {
    en: "Best experienced with sound",
    hi: "मधुर संगीत के साथ अनुभव करें",
  },
  warpLabel: {
    en: "Tana · Warp",
    hi: "ताना",
  },
  weftLabel: {
    en: "Bana · Weft",
    hi: "बाना",
  },
  scrollCue: {
    en: "Scroll to follow the weave",
    hi: "आगे बढ़ने के लिए स्क्रॉल करें",
  },

  // Controls
  language: { en: "Language", hi: "भाषा" },
  mute: { en: "Mute music", hi: "संगीत बंद करें" },
  unmute: { en: "Play music", hi: "संगीत चलाएँ" },
  colourway: { en: "Silk Colourway", hi: "सिल्क रंग" },
  skins: {
    garnet: { en: "Banarasi Garnet", hi: "बनारसी गार्नेट" },
    emerald: { en: "Kanjivaram Emerald", hi: "कांजीवरम पन्ना" },
    kasavu: { en: "Kasavu Ivory", hi: "कसावु हाथीदांत" },
    plum: { en: "Paithani Plum", hi: "पैठणी जामुनी" },
  },

  // Two Threads / Families
  familiesKicker: { en: "Two Threads · One Cloth", hi: "दो धागे · एक वस्त्र" },
  familiesTitle: { en: "With the Blessings of Our Families", hi: "दोनों परिवारों के आशीर्वाद के साथ" },
  parentsOf: { en: "Parents of", hi: "माता-पिता" },
  fromCity: { en: "From", hi: "निवासी" },

  // Story
  storyKicker: { en: "Our Weave", hi: "हमारा ताना-बाना" },

  // Events / Celebrations
  eventsKicker: { en: "The Celebrations", hi: "मांगलिक कार्यक्रम" },
  eventsTitle: { en: "Three Days of Rituals & Joy", hi: "तीन दिनों के उत्सव एवं रस्में" },
  eventsPrivateNote: {
    en: "Prepared personally for your family",
    hi: "आपके परिवार के लिए विशेष रूप से तैयार",
  },
  muhuratLabel: { en: "Shubh Muhurat", hi: "शुभ मुहूर्त" },
  attireLabel: { en: "Attire & Palette", hi: "परिधान एवं रंग" },
  directions: { en: "Directions", hi: "दिशा-निर्देश" },
  addCalendar: { en: "Add to Calendar", hi: "कैलेंडर में जोड़ें" },
  googleCal: { en: "Google Calendar", hi: "गूगल कैलेंडर" },
  rsvpThis: { en: "RSVP", hi: "उपस्थिति दर्ज करें" },

  // Countdown
  countdownKicker: { en: "Until the Knot Is Tied", hi: "शुभ लग्न की प्रतीक्षा" },
  countdownTitle: { en: "Counting Down to the Pheras", hi: "शुभ विवाह की उलटी गिनती" },
  todayTitle: { en: "Today, the Weave Begins", hi: "आज शुभ विवाह का पावन दिन है" },
  afterTitle: { en: "Woven Together Forever", hi: "सदा के लिए एक सूत्र में बंधे" },
  marriedDays: {
    en: "Married {n} days · Thank you for celebrating with us",
    hi: "विवाह के {n} दिन पूर्ण · आपके स्नेह हेतु धन्यवाद",
  },
  days: { en: "Days", hi: "दिन" },
  hours: { en: "Hours", hi: "घंटे" },
  minutes: { en: "Minutes", hi: "मिनट" },
  seconds: { en: "Seconds", hi: "सेकंड" },

  // Venue, Travel & Hospitality
  venueKicker: { en: "Venue & Hospitality", hi: "स्थान एवं आतिथ्य" },
  venueTitle: { en: "By the Lakes of Udaipur", hi: "उदयपुर की झीलों के किनारे" },
  openMaps: { en: "Open in Maps", hi: "मैप में खोलें" },
  gettingThere: { en: "Getting There", hi: "पहुँचने का मार्ग" },
  accommodations: { en: "Accommodations", hi: "ठहरने की व्यवस्था" },
  roomCode: { en: "Block Code", hi: "कोड" },
  weather: { en: "February Weather", hi: "मौसम की जानकारी" },
  concierge: { en: "Hospitality Desk", hi: "आतिथ्य सहायता" },
  faqTitle: { en: "Questions & Etiquette", hi: "सामान्य प्रश्न एवं जानकारी" },

  // Gallery
  galleryKicker: { en: "Selected Portraits", hi: "स्मृति झरोखा" },
  galleryTitle: { en: "Moments in Silk & Light", hi: "कुछ अनमोल पल" },
  galleryHint: { en: "Tap any portrait to view full frame", hi: "पूर्ण चित्र देखने के लिए टैप करें" },
  portraitAlt: { en: "Portrait", hi: "चित्र" },

  // Gifting & Livestream
  wishesKicker: { en: "Blessings & Broadcast", hi: "आशीर्वाद एवं सीधा प्रसारण" },
  wishesTitle: { en: "Warmth From Near & Far", hi: "समीप एवं दूर से स्नेहाशीष" },
  giftingHeading: { en: "Your Presence Is Our Blessing", hi: "आपकी उपस्थिति ही हमारा उपहार है" },
  livestreamHeading: { en: "Join Us Live From Afar", hi: "दूर से ही हमारे उत्सव में जुड़ें" },
  watchLive: { en: "Ceremony Broadcast Link", hi: "सीधा प्रसारण लिंक" },

  // RSVP
  rsvpKicker: { en: "Kindly Respond", hi: "कृपया उपस्थिति सूचित करें" },
  rsvpTitle: { en: "Confirm Your Presence", hi: "अपनी उपस्थिति दर्ज करें" },
  rsvpHint: {
    en: "Please let us know which ceremonies your family will grace so we may welcome you warmly.",
    hi: "कृपया बताएँ कि आपका परिवार किन कार्यक्रमों में पधार रहा है, ताकि हम आपका समुचित स्वागत कर सकें।",
  },
  attendingYes: { en: "Joyfully Attending", hi: "सहर्ष आएँगे" },
  attendingNo: { en: "Sending Blessings", hi: "आशीर्वाद भेजेंगे" },
  confirmSubmit: { en: "Seal Our Response", hi: "प्रतिक्रिया दर्ज करें" },
  whatsappFallback: { en: "RSVP on WhatsApp", hi: "व्हाट्सऐप पर सूचित करें" },
  keepsakeStamp: { en: "Woven Into Our Celebration", hi: "आपके स्वागत की प्रतीक्षा में" },
  keepsakeLead: {
    en: "Your personalised family itinerary is confirmed below.",
    hi: "आपके परिवार का कार्यक्रम विवरण नीचे सुरक्षित है।",
  },
  keepsakeDecline: {
    en: "We will feel your warm blessings with us in Udaipur.",
    hi: "आपकी अनुपस्थिति खलेगी, पर आपका स्नेहाशीष सदा हमारे साथ रहेगा।",
  },
  downloadAllIcs: { en: "Save Full Itinerary (.ics)", hi: "सभी कार्यक्रम सेव करें (.ics)" },
  mockNote: {
    en: "Demo mode: saved locally in this browser.",
    hi: "डेमो मोड: इस ब्राउज़र में सहेजा गया।",
  },

  // Footer
  footerGratitude: { en: "With Gratitude & Warmth", hi: "हार्दिक कृतज्ञता एवं स्नेह सहित" },
  creditsMusic: { en: "Music", hi: "संगीत" },
  creditsCraft: {
    en: "Crafted with handloom silk textures & open type",
    hi: "हैंडलूम सिल्क टेक्सचर एवं ओपन टाइप से निर्मित",
  },
} satisfies Record<string, Localized | Record<string, Localized>>;
