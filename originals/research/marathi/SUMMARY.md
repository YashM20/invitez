# Marathi template (possible T3): research summary

2026-11-27. Research and planning only; nothing built. Files: [culture-and-ceremonies](culture-and-ceremonies.md) ·
[language-and-copy](language-and-copy.md) · [market](market.md) · [visual-inspiration](visual-inspiration.md) ·
[concepts](concepts.md) · [music](music.md) · [sources](sources.md).

## Cultural must-haves

1. **Daytime wedding.** The muhurat is usually late morning (some families use the dusk _goraj_ muhurat), with lunch
   after. Use a morning palette.
2. **The muhurat to the minute** (`सकाळी ११ वा. ४२ मि.`) as the most prominent fact, plus an optional tithi + Shaka
   line.
3. **Antarpat + Mangalashtak** is the climax: guests throw akshata at every "शुभमंगल सावधान", then the cloth drops.
   Families often write their own stanza, so make it a config field.
4. **Marathi conventions:**
   - honorifics चि. / चि. सौ. कां. / सौ. / कै.;
   - an opt-in **kuldevata line** (॥ श्री खंडोबा प्रसन्न ॥);
   - निमंत्रक and स्वागतोत्सुक signatories;
   - a mangal karyalay venue and the भोजन time;
   - "सर्वांना आग्रहाचे निमंत्रण".
5. **Rituals as options, never caste fields:** haldi, ghana bharane, seemant pujan, Gauri Har, bhojan, varat,
   grihapravesh, Satyanarayan, gondhal, sangeet. Regional dress cues: Puneri vs Kolhapuri pheta, nauvari or
   Paithani, mundavalya, green bangles.
6. **Symbols opt-in:**
   - Ganesha as a line, not art;
   - swastik off by default (traditional antarpats carry one);
   - **no Warli** (adivasi, GI-tagged);
   - no fort or flag imagery;
   - never use the "Sanskar Bharati" name (an RSS affiliate); say "freehand rangoli".
7. **Season:** no weddings in Chaturmas (≈ July–November), so no monsoon theme.

## Typography verdict (verified from the font files)

26 OFL Devanagari fonts were tested with fontTools + HarfBuzz (`lang="mr"` vs `"hi"`) and rendered for visual
confirmation.

- **Use:**
  - **Tiro Devanagari Marathi**: Marathi ल/श are its default glyphs, so it works without `lang`;
  - **Mukta**;
  - **Martel / Martel Sans**;
  - **Noto Serif/Sans Devanagari**;
  - **Baloo 2**.
- **Taken:** Eczar and Anek work but are used by Rann and Opening Credits; Gotu works but is overused by the
  references.
- **Display only:** **Yatra One** breaks on ऱ्या.
- **Not for Marathi:** **Kalam**, Rozha One, Hind, Tiro Devanagari Hindi and others have no Marathi forms.
- **Build rules:**
  - `lang="mr"` on Marathi nodes;
  - keep `locl`/`MAR` when subsetting;
  - test Safari `locl` in the spike.

## Market

Marathi digital invites are WhatsApp video slideshows and static e-cards at **₹300–1,000** (premium ₹2,000–20,000).
**No Marathi-first web invite with RSVP was found.**

- **Saturated:**
  - caricature couples in nauvari and pheta;
  - Ganesha on maroon and gold;
  - gold Paithani peacock borders.
- **Open:**
  - a ritual as structure;
  - morning light;
  - correct Marathi type;
  - RSVP and family links in Marathi.
- Instagram sellers could not be read, so this is an evidence gap.

## Concepts

| Concept                       | One line                                                            | Signature                                                                            | Risk     |
| ----------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | -------- |
| **A · Antarpat** ★            | A morning mandap in a Pune wada, seen from behind the silk antarpat | Scroll lowers the cloth at "सावधान"; akshata shower; live replay at the real muhurat | Medium   |
| **B · Umbartha** (thresholds) | A walk across Konkan thresholds to the new home                     | The guest tips the rice kalash; kumkum footprints walk in to the RSVP                | Med–high |
| **C · Lagna-ank**             | The wedding as a Marathi Diwali-ank magazine issue                  | The partner's name stamps into an ukhana                                             | Low–med  |

**Pick: A · Antarpat.**

- It is the one moment every Marathi guest recognises.
- It turns the muhurat (what families value most) into the climax.
- It is the opposite of Rann (night, horizontal, embroidery) and Opening Credits (black, photo, film).
- The signature is one image layer plus code. It needs about 18 assets.

Palette: cream `#F7EEDC`, marigold `#F2A007`, kumkum `#B3122E`, parrot green `#1F8A4C`, magenta `#B0246A`.
Type: Tiro Devanagari Marathi + Mukta.

## Music

No clean, free sanai-chaughada exists.

1. **Commission** a Pune troupe: a 90 s mangal-dhun, a tutari call and a "सावधान" swell, ₹3–8k with a written buyout.
2. Record a fresh **Natya-sangeet** instrumental of a public-domain composition (Kirloskar, Tembe, Khadilkar;
   verify the term).
3. **AI** fallback: ElevenLabs paid plan or Stable Audio.

Don't use any recorded Mangalashtak. The CC0 Freesound field recording is texture only, because of performer rights.

## Open questions for the user

- Approve T3 at all, and Antarpat as its direction?
- Who proofreads the Marathi copy and the ritual list (a native speaker, ideally a purohit)?
- Will you arrange the sanai/tutari recording?
- Should a ₹2,499 Marathi-only tier be tested?
