import type { Localized } from "../core";

/** All Vachan UI copy (English & Hindi). Every Devanagari string renders whole-word, zero tracking. */
export const VC = {
  // Controls & Accessibility
  language: { en: "Language", hi: "भाषा" },
  elderMode: { en: "Elder view", hi: "सुगम पठन" },
  elderModeOn: { en: "Larger text on", hi: "बड़े अक्षर चालू" },
  mute: { en: "Mute sound", hi: "ध्वनि बंद करें" },
  unmute: { en: "Turn sound on", hi: "ध्वनि चालू करें" },
  skipToInvite: { en: "Skip to invitation", hi: "आमंत्रण पर जाएँ" },

  // Gate
  witnessesPrefix: { en: "Witnesses to our promise", hi: "हमारे वचन के साक्षी" },
  hearPromise: { en: "Hear Their Promise", hi: "उनका वचन सुनें" },
  enterQuietly: { en: "Enter Quietly", hi: "शांत प्रवेश करें" },
  gateNote: {
    en: "21 s spoken vow · captions included · works quietly",
    hi: "21 सेकंड का वचन · उपशीर्षक सहित · शांत मोड उपलब्ध",
  },

  // Hero & Filament
  demoVoiceTag: {
    en: "Demo voice · Captions",
    hi: "डेमो स्वर · शब्द साथ में",
  },
  soundOffReading: {
    en: "Sound off · Captions",
    hi: "ध्वनि बंद · शब्द साथ में",
  },
  playPromise: { en: "Play their promise", hi: "वचन सुनें" },
  replayPromise: { en: "Replay promise", hi: "पुनः सुनें" },
  pausePromise: { en: "Pause", hi: "रोकें" },
  scrollCue: { en: "Follow the golden thread", hi: "स्वर्ण सूत्र के साथ नीचे चलें" },

  // Vows Chapter
  vowsEyebrow: { en: "Chapter I · Vachan", hi: "प्रथम अध्याय · वचन" },
  vowsHeading: { en: "The Spoken Promise", hi: "हमारा वचन" },
  vowsLead: {
    en: "Words spoken aloud before the sacred fire and the families who shaped us.",
    hi: "पवित्र अग्नि और हमारे परिवारों की साक्षी में कहे गए संकल्प के शब्द।",
  },
  mangalashtakVerse: {
    en: "May our hearts walk in quiet accord, our home remain a lamp of hospitality, and our bond endure through every season.",
    hi: "सप्तपदी के हर पग में विश्वास हो, हमारे आँगन में अपनों का स्नेह हो, और हर ऋतु में यह साथ अडिग रहे।",
  },
  mangalashtakCaption: {
    en: "Inspired by Saptapadi & Mangalashtak",
    hi: "सप्तपदी एवं मंगलाष्टक से प्रेरित",
  },

  // Couple Chapter
  coupleEyebrow: { en: "Chapter II · The Union", hi: "द्वितीय अध्याय · मिलन" },
  coupleHeading: { en: "Two Lives, One Thread", hi: "दो जीवन, एक सूत्र" },
  fromCity: { en: "From", hi: "मूल स्थान" },
  parentsOf: { en: "Child of", hi: "सुपुत्री / सुपुत्र" },

  // Story Chapter
  storyEyebrow: { en: "Chapter III · The Journey", hi: "तृतीय अध्याय · सफ़र" },

  // Elders' Witness & Blessings
  eldersEyebrow: { en: "Chapter IV · Ashirwad", hi: "चतुर्थ अध्याय · आशीर्वाद" },
  eldersHeading: { en: "The Elders’ Witness & Blessings", hi: "बड़ों की साक्षी एवं आशीर्वाद" },
  eldersLead: {
    en: "Every promise stands taller beneath the grace of those who walked before us.",
    hi: "हर वचन उन बड़ों के आशीर्वाद से पावन होता है जिन्होंने हमारा मार्ग प्रशस्त किया।",
  },
  eternalMemory: { en: "In Eternal Memory", hi: "पावन स्मृति में" },
  withBlessingsOf: { en: "With Affectionate Blessings", hi: "स्नेहाशीष सहित" },
  bothFamilies: { en: "Hosted With Love By", hi: "सप्रेम आतिथ्य" },
  listenElder: { en: "Hear Elders’ Blessing", hi: "बड़ों का आशीर्वाद सुनें" },
  pauseElder: { en: "Pause Blessing", hi: "आशीर्वाद रोकें" },
  elderDemoTag: {
    en: "Demo voice · Transcript below",
    hi: "डेमो स्वर · पाठ नीचे उपलब्ध",
  },

  // Events Chapter
  eventsEyebrow: { en: "Chapter V · The Gatherings", hi: "पंचम अध्याय · उत्सव क्रम" },
  eventsHeading: { en: "The Celebrations", hi: "मंगल उत्सव" },
  eventsLead: {
    en: "Curated for your household — each ceremony anchored to its hour and attire.",
    hi: "आपके परिवार के लिए आमंत्रित प्रत्येक समारोह का समय, मुहूर्त एवं परिधान विवरण।",
  },
  muhurat: { en: "Muhurat", hi: "शुभ मुहूर्त" },
  dressCode: { en: "Attire", hi: "परिधान" },
  venue: { en: "Venue", hi: "स्थान" },
  directions: { en: "Directions", hi: "दिशा-निर्देश" },
  addCalendar: { en: "Add to Calendar", hi: "कैलेंडर में जोड़ें" },
  googleCal: { en: "Google Calendar", hi: "गूगल कैलेंडर" },
  downloadIcs: { en: "Apple / Outlook", hi: "कैलेंडर फ़ाइल" },

  // Countdown
  countdownEyebrow: { en: "The Auspicious Hour", hi: "शुभ बेला की प्रतीक्षा" },
  countdownBefore: { en: "Until the Vows Are Spoken", hi: "शुभ मुहूर्त तक शेष समय" },
  countdownToday: { en: "Today the Promise Begins", hi: "आज शुभ विवाह का पावन दिन है" },
  countdownAfter: {
    en: "Thank You for Witnessing Our Beginning",
    hi: "हमारे नए सफ़र के साक्षी बनने हेतु हृदय से आभार",
  },
  days: { en: "Days", hi: "दिन" },
  hours: { en: "Hours", hi: "घंटे" },
  minutes: { en: "Min", hi: "मिनट" },
  seconds: { en: "Sec", hi: "सेकंड" },
  marriedDays: { en: "Day {n} of our promise", hi: "हमारे साथ का {n}वाँ दिन" },

  // Venue & Hospitality
  venueEyebrow: { en: "Chapter VI · Hospitality", hi: "षष्ठ अध्याय · आतिथ्य एवं यात्रा" },
  venueHeading: { en: "Udaipur & Concierge Guide", hi: "उदयपुर आवास एवं यात्रा मार्गदर्शिका" },
  gettingThere: { en: "Getting There", hi: "कैसे पहुँचें" },
  stays: { en: "Accommodations", hi: "आवास व्यवस्था" },
  roomCode: { en: "Block code", hi: "रूम कोड" },
  weather: { en: "February Weather", hi: "फ़रवरी का मौसम" },
  concierge: { en: "Hospitality Desk", hi: "आतिथ्य सहायता" },
  giftingTitle: { en: "A Note on Gifts", hi: "उपहारों के विषय में निवेदन" },
  livestreamTitle: { en: "Join From Afar", hi: "दूर से आशीर्वाद एवं सीधा प्रसारण" },
  faqTitle: { en: "Questions & Notes", hi: "सामान्य प्रश्न" },

  // Gallery
  galleryEyebrow: { en: "Chapter VII · Quiet Light", hi: "सप्तम अध्याय · स्मृति झलकियाँ" },
  galleryHeading: { en: "Portraits in Quiet Light", hi: "स्नेह और उजास की झलकियाँ" },
  galleryLead: {
    en: "Select any portrait to view it in full.",
    hi: "पूर्ण चित्र देखने के लिए किसी भी तस्वीर पर स्पर्श करें।",
  },

  // RSVP & Keepsake Card
  rsvpEyebrow: { en: "Chapter VIII · Witness Ledger", hi: "अष्टम अध्याय · साक्षी पुष्टि" },
  rsvpHeading: { en: "Stand as Our Witness", hi: "हमारे वचन के साक्षी बनें" },
  rsvpLead: {
    en: "Confirm your presence for each celebration and leave a one-line blessing for our keepsake.",
    hi: "कृपया प्रत्येक उत्सव में अपनी उपस्थिति की पुष्टि करें और हमारे लिए एक पंक्ति का आशीर्वाद लिखें।",
  },
  attending: { en: "Attending", hi: "उपस्थित" },
  declining: { en: "Unable to join", hi: "असमर्थ" },
  blessingLabel: {
    en: "Your One-Line Blessing (Ashirwad / Wish)",
    hi: "आपका एक पंक्ति का आशीर्वाद / शुभकामना",
  },
  blessingPlaceholder: {
    en: "e.g., May your home always glow with warmth and laughter…",
    hi: "जैसे — आपका जीवन सदैव स्नेह, शांति और खुशियों से भरा रहे…",
  },
  voiceBlessingTitle: {
    en: "Optional Voice Blessing (Demo Mock Mode)",
    hi: "वैकल्पिक ध्वनि आशीर्वाद (डेमो मॉक मोड)",
  },
  voiceBlessingHint: {
    en: "Record a short 10-second blessing stored only in your browser for this demo.",
    hi: "इस डेमो में केवल आपके ब्राउज़र में सुरक्षित रहने वाला 10 सेकंड का संदेश रिकॉर्ड करें।",
  },
  recordStart: { en: "Record voice blessing", hi: "आशीर्वाद रिकॉर्ड करें" },
  recordStop: { en: "Stop recording", hi: "रिकॉर्डिंग रोकें" },
  recordRecorded: {
    en: "Voice blessing attached (local demo)",
    hi: "ध्वनि आशीर्वाद संलग्न (स्थानीय डेमो)",
  },
  recordClear: { en: "Remove", hi: "हटाएँ" },
  recordUnavailable: {
    en: "Microphone unavailable here — written blessings are always treasured.",
    hi: "माइक्रोफ़ोन उपलब्ध नहीं है — लिखित आशीर्वाद सदैव अमूल्य हैं।",
  },
  submitWitness: { en: "Seal My Witness & RSVP", hi: "साक्षी एवं उपस्थिति दर्ज करें" },
  elderWhatsapp: {
    en: "Prefer to RSVP by WhatsApp?",
    hi: "व्हाट्सऐप द्वारा पुष्टि करना चाहते हैं?",
  },
  mockNotice: {
    en: "Demo mode: saved locally in your browser (no data sent to a server).",
    hi: "डेमो मोड: केवल आपके ब्राउज़र में सहेजा गया है।",
  },

  // Keepsake Witness Card
  keepsakeBadge: { en: "Official Witness Keepsake", hi: "साक्षी स्मृति-पत्र" },
  keepsakeTitle: { en: "Witness to the Promise", hi: "वचन के साक्षी" },
  keepsakeSubtitle: {
    en: "Inscribed in witness for",
    hi: "साक्षी रूप में अंकित",
  },
  keepsakeEventsLabel: { en: "Confirmed Celebrations", hi: "पुष्ट समारोह" },
  keepsakeBlessingLabel: { en: "Your Inscribed Blessing", hi: "आपका आशीर्वाद" },
  keepsakePreviewEvents: {
    en: "Select your celebrations above to inscribe them here.",
    hi: "ऊपर समारोह चुनें — वे यहाँ स्वर्णाक्षरों में अंकित होंगे।",
  },
  keepsakeNoEvents: {
    en: "Sending blessings from afar — you are held closely in our hearts.",
    hi: "दूर से भेजे गए आपके आशीर्वाद हमारे हृदय के सबसे निकट हैं।",
  },
  downloadCard: { en: "Save Keepsake Card", hi: "स्मृति-पत्र सहेजें" },
  addAllIcs: { en: "Add All My Events", hi: "सभी समारोह जोड़ें" },
  editRsvp: { en: "Update response", hi: "विवरण बदलें" },
  previewCardHint: {
    en: "Submit your RSVP above to inscribe your family’s personal gold-on-emerald Witness Keepsake Card.",
    hi: "अपना व्यक्तिगत सुवर्ण साक्षी स्मृति-पत्र प्राप्त करने हेतु ऊपर पुष्टि दर्ज करें।",
  },

  // Footer & Credits
  footerSignOffTitle: { en: "With Gratitude & Warmth", hi: "सस्नेह एवं कृतज्ञता सहित" },
  creditsToggle: { en: "Credits & Licences", hi: "श्रेय एवं लाइसेंस" },
  creditsSummary: {
    en: "Demo voices: AI-synthesised preview (Microsoft Edge Neural TTS en-IN / hi-IN — replace before selling). Silk weave: Poly Haven “Crepe Satin” (CC0 1.0). Ambient tanpura drone: original synthesis (CC0 1.0). Fonts: Playfair Display, Noto Serif Devanagari, Plus Jakarta Sans, Noto Sans Devanagari (SIL OFL 1.1). Demo photos: Pexels License & project-generated placeholder (see CREDITS.md).",
    hi: "डेमो स्वर: एआई-निर्मित पूर्वावलोकन (Microsoft Edge Neural TTS)। सिल्क बनावट: Poly Haven “Crepe Satin” (CC0 1.0)। तानपुरा ध्वनि: मौलिक संश्लेषण (CC0 1.0)। फ़ॉन्ट्स: Playfair Display, Noto Serif Devanagari, Plus Jakarta Sans, Noto Sans Devanagari (SIL OFL 1.1)। डेमो तस्वीरें: Pexels License (विस्तार CREDITS.md में)।",
  },
} satisfies Record<string, Localized>;
