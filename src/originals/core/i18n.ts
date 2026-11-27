/**
 * Localisation helpers and core UI strings. Rules: never letter-space or split Indic text; put
 * `lang` on every node whose language differs from the page (use `langAttrs`).
 */
import type { Lang, Localized, MealChoice } from "./types";

/** Text for `lang`, falling back to English. */
export function t(text: Localized, lang: Lang): string {
  return text[lang as Exclude<Lang, "en">] ?? text.en;
}

/** Same as `t`, but also reports the language actually used (for `lang` attributes). */
export function tWithLang(text: Localized, lang: Lang): { text: string; lang: Lang } {
  const own = text[lang as Exclude<Lang, "en">];
  return own === undefined ? { text: text.en, lang: "en" } : { text: own, lang };
}

const INDIC_LANGS = new Set<Lang>(["hi", "gu", "mr", "pa"]);

/** True for scripts that must never get letter-spacing or per-letter animation. */
export function isIndic(lang: Lang): boolean {
  return INDIC_LANGS.has(lang);
}

/**
 * Attributes for a text node: `lang`, plus `data-script="indic"` which core CSS uses to force
 * `letter-spacing: 0` (see `core/core.css`). Spread onto the element: `<h1 {...langAttrs("hi")}>`.
 */
export function langAttrs(lang: Lang): { lang: Lang; "data-script"?: "indic" } {
  return isIndic(lang) ? { lang, "data-script": "indic" } : { lang };
}

/** Replaces `{key}` placeholders. Unknown keys throw (fail loud). */
export function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => {
    if (!(key in vars)) throw new Error(`[originals/i18n] missing placeholder {${key}}`);
    return String(vars[key]);
  });
}

export const LANG_NAMES: Record<Lang, string> = {
  en: "English",
  hi: "हिन्दी",
  gu: "ગુજરાતી",
  mr: "मराठी",
  pa: "ਪੰਜਾਬੀ",
};

export const MEAL_LABELS: Record<MealChoice, Localized> = {
  veg: { en: "Vegetarian", hi: "शाकाहारी", mr: "शाकाहारी" },
  jain: { en: "Jain (no onion/garlic)", hi: "जैन (बिना प्याज़-लहसुन)", mr: "जैन (कांदा-लसूणविरहित)" },
  halal: { en: "Halal", hi: "हलाल", mr: "हलाल" },
  vegan: { en: "Vegan", hi: "वीगन", mr: "व्हीगन" },
  none: { en: "No preference", hi: "कोई प्राथमिकता नहीं", mr: "कोणतेही प्राधान्य नाही" },
};

/**
 * Core UI strings (en/hi/mr; Marathi awaits a native proofread). Other languages fall back to
 * English per string.
 */
export const UI = {
  addToCalendar: { en: "Add to calendar", hi: "कैलेंडर में जोड़ें", mr: "कॅलेंडरमध्ये जोडा" },
  googleCalendar: { en: "Google Calendar", hi: "गूगल कैलेंडर", mr: "गूगल कॅलेंडर" },
  appleCalendar: {
    en: "Apple / Outlook (.ics)",
    hi: "एप्पल / आउटलुक (.ics)",
    mr: "ॲपल / आउटलुक (.ics)",
  },
  openMap: { en: "Open map", hi: "नक्शा खोलें", mr: "नकाशा उघडा" },
  googleMaps: { en: "Google Maps", hi: "गूगल मैप्स", mr: "गूगल मॅप्स" },
  appleMaps: { en: "Apple Maps", hi: "एप्पल मैप्स", mr: "ॲपल मॅप्स" },
  dressCode: { en: "Dress code", hi: "परिधान", mr: "पोशाख" },
  rsvp: { en: "RSVP", hi: "आपकी उपस्थिति", mr: "आपली उपस्थिती" },
  yourName: { en: "Your name", hi: "आपका नाम", mr: "आपले नाव" },
  phone: { en: "Phone (optional)", hi: "फ़ोन (वैकल्पिक)", mr: "फोन (ऐच्छिक)" },
  attending: { en: "Joyfully attending", hi: "अवश्य आएँगे", mr: "नक्की येणार" },
  declining: { en: "Regretfully declining", hi: "नहीं आ पाएँगे", mr: "येऊ शकणार नाही" },
  guests: { en: "Guests", hi: "मेहमान", mr: "पाहुणे" },
  meal: { en: "Meal", hi: "भोजन", mr: "भोजन" },
  note: {
    en: "A note for the couple (optional)",
    hi: "दंपति के लिए संदेश (वैकल्पिक)",
    mr: "जोडप्यासाठी संदेश (ऐच्छिक)",
  },
  submit: { en: "Send RSVP", hi: "RSVP भेजें", mr: "उत्तर पाठवा" },
  sending: { en: "Sending…", hi: "भेजा जा रहा है…", mr: "पाठवत आहोत…" },
  thanks: {
    en: "Thank you! Your RSVP is in.",
    hi: "धन्यवाद! आपका उत्तर मिल गया।",
    mr: "धन्यवाद! आपले उत्तर मिळाले.",
  },
  confirmWhatsApp: {
    en: "Also confirm on WhatsApp",
    hi: "व्हाट्सऐप पर भी पुष्टि करें",
    mr: "व्हॉट्सॲपवरही कळवा",
  },
  rsvpClosed: {
    en: "RSVPs are closed. Please message the family on WhatsApp.",
    hi: "RSVP बंद हो चुके हैं। कृपया परिवार को व्हाट्सऐप करें।",
    mr: "उत्तर देण्याची मुदत संपली आहे. कृपया कुटुंबाला व्हॉट्सॲपवर संदेश पाठवा.",
  },
  errName: { en: "Please enter your name.", hi: "कृपया अपना नाम लिखें।", mr: "कृपया आपले नाव लिहा." },
  errNoEvent: {
    en: "Please answer for at least one event.",
    hi: "कृपया कम से कम एक कार्यक्रम के लिए उत्तर दें।",
    mr: "कृपया किमान एका कार्यक्रमासाठी उत्तर द्या.",
  },
  errCount: {
    en: "Please choose how many guests.",
    hi: "कृपया मेहमानों की संख्या चुनें।",
    mr: "कृपया पाहुण्यांची संख्या निवडा.",
  },
  errMeal: { en: "Please choose a meal.", hi: "कृपया भोजन चुनें।", mr: "कृपया भोजन निवडा." },
  errSend: {
    en: "We couldn't send your RSVP. Please try again, or confirm on WhatsApp.",
    hi: "RSVP नहीं भेजा जा सका। कृपया फिर से कोशिश करें या व्हाट्सऐप पर पुष्टि करें।",
    mr: "आपले उत्तर पाठवता आले नाही. कृपया पुन्हा प्रयत्न करा किंवा व्हॉट्सॲपवर कळवा.",
  },
  days: { en: "days", hi: "दिन", mr: "दिवस" },
  hours: { en: "hours", hi: "घंटे", mr: "तास" },
  minutes: { en: "minutes", hi: "मिनट", mr: "मिनिटे" },
  seconds: { en: "seconds", hi: "सेकंड", mr: "सेकंद" },
  today: { en: "Today's the day", hi: "आज शुभ दिन है", mr: "आज शुभदिन आहे" },
  married: {
    en: "Just married. Thank you for celebrating with us.",
    hi: "शुभ विवाह संपन्न। आपके आशीर्वाद के लिए धन्यवाद।",
    mr: "शुभविवाह संपन्न झाला. आपल्या आशीर्वादाबद्दल धन्यवाद.",
  },
  open: { en: "Open the invitation", hi: "निमंत्रण खोलें", mr: "निमंत्रण उघडा" },
  mute: { en: "Mute music", hi: "संगीत बंद करें", mr: "संगीत बंद करा" },
  unmute: { en: "Play music", hi: "संगीत चलाएँ", mr: "संगीत सुरू करा" },
  close: { en: "Close", hi: "बंद करें", mr: "बंद करा" },
  next: { en: "Next", hi: "अगला", mr: "पुढे" },
  previous: { en: "Previous", hi: "पिछला", mr: "मागे" },
} satisfies Record<string, Localized>;

export type UiKey = keyof typeof UI;
