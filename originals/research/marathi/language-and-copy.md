# Marathi language, copy and typography

2026-11-27. Builds on [`../content/wording.md`](../content/wording.md) (7-part anatomy, Hindi samples, the
"no letter-spacing on Indic" rule). Sources: [sources.md](sources.md).

**All Marathi copy here is original and must be proofread by a native Marathi speaker before shipping.** The stock
phrases (सहकुटुंब सहपरिवार, शुभाशीर्वाद द्यावेत ही विनंती) are formulaic, shared by thousands of printed cards; the
sentences around them are ours.

## 1. How Marathi invites differ from Hindi ones

| Element             | Hindi card (typical)           | Marathi card (typical)                                                                                    | Note                                                                                |
| ------------------- | ------------------------------ | --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Word for the card   | निमंत्रण पत्र, शादी का कार्ड       | **लग्नपत्रिका**, निमंत्रण पत्रिका [S57]                                                                        |                                                                                     |
| Invocation          | ॥ श्री गणेशाय नमः ॥              | Same, **plus a family-deity line**: ॥ श्री खंडोबा प्रसन्न ॥, ॥ श्री तुळजाभवानी प्रसन्न ॥, ॥ श्री कुलस्वामिनी प्रसन्न ॥ | Make it `kuldevataLine`, opt-in, free text                                          |
| Groom honorific     | आयुष्मान / चि.                   | **चि.** (चिरंजीव, "may he live long")                                                                      |                                                                                     |
| Bride honorific     | सौभाग्यकांक्षिणी / आयुष्मती         | **चि. सौ. कां.** (चिरंजीव सौभाग्यकांक्षिणी) for an unmarried bride                                             | Meaning from general knowledge; search found no authoritative page _(verify)_ [S61] |
| Married woman / man | श्रीमती / श्री                   | **सौ.** (सौभाग्यवती) / **श्री.**                                                                            |                                                                                     |
| The late            | स्व. (स्वर्गीय)                   | **कै.** (कैलासवासी)                                                                                         | e.g. "कै. श्री. …"                                                                    |
| Son / daughter of   | सुपुत्र / सुपुत्री                   | **सुपुत्र / सुकन्या**, "…यांचे सुपुत्र", "…यांची सुकन्या"                                                              |                                                                                     |
| Core ask            | आप सपरिवार सादर आमंत्रित हैं; पधारें | **सहकुटुंब सहपरिवार उपस्थित राहून वधूवरांस शुभाशीर्वाद द्यावेत, ही आग्रहाची विनंती**                                   | "**सर्वांना आग्रहाचे निमंत्रण**" is the classic headline/sign-off [S54][S55]              |
| Event verb          | विवाह संपन्न होगा                | **…शुभविवाह करण्याचे योजिले आहे** / **…संपन्न होणार आहे**                                                         |                                                                                     |
| Time                | 11:42 बजे                       | **सकाळी ११ वा. ४२ मि.** (वाजता, मिनिटे); "**शुभमुहूर्त**"; "**गोरज मुहूर्त**" for dusk                            | Devanagari digits are common in Marathi print; make digits a config toggle          |
| Calendar line       | Vikram Samvat sometimes        | Tithi + **शके** (Shaka year), e.g. "पौष शु. ५, शके १९४८" _(placeholder, compute per couple)_                 |                                                                                     |
| Signatories         | विनीत, दर्शनाभिलाषी             | **निमंत्रक** (hosts), **स्वागतोत्सुक** (eager to welcome: a list of relatives), **कृपाभिलाषी**, आपले नम्र         | Keep lists short on mobile (content research: no 40-name blocks)                    |
| Venue               | स्थान                           | **स्थळ**; very often a "**मंगल कार्यालय**"                                                                   |                                                                                     |
| Food                | प्रीतिभोज                       | **भोजन** (and time), अल्पोपहार (snacks)                                                                    |                                                                                     |
| P.S.                | —                              | **ता. क.** (ताजा कलम)                                                                                     | Used for "flowers instead of akshata", "no gifts"                                   |
| Gift line           | उपहार न लाएँ                    | "**आपले आशीर्वाद हाच आमचा आहेर**" (your blessing is our gift)                                                | आहेर = gift at a wedding                                                             |
| RSVP                | कृपया उपस्थिति की पुष्टि करें        | "**कृपया आपली उपस्थिती कळवावी**"; warm: "**येताय ना? कळवा!**"                                                |                                                                                     |

**Script differences that hit rendering** (verified in §4):

- **ळ** (U+0933) is everyday Marathi (मंगळ, सगळे, कळवा). Every candidate font has it.
- **Eyelash ra**: Marathi writes **ऱ्य/ऱ्ह** (दुसऱ्या, कऱ्हाड, वाऱ्या). It is usually typed as ऱ (U+0931) + virama, and
  some fonts break on it.
- **Marathi letterforms of ल and श**: Marathi readers expect different shapes from Hindi ones. Fonts provide them
  through the OpenType `locl` feature under the `MAR` language system, triggered by `lang="mr"` [S33][S34][S35].
  The Hindi shapes look "Hindi" to a Marathi elder; it is the single most visible typographic tell [S32].
- **ॲ / ऑ / ॅ** (candra vowels) for English loanwords such as बॅंक, ऑफिस, हॉल must render.

## 2. Original sample copy: traditional tone (पारंपरिक)

Demo couple (fictional): **Rewa Kale** (रेवा काळे) and **Aditya Patil** (आदित्य पाटील), Pune, Thursday 21
January 2027. Bracketed items are config.

```text
॥ श्री गणेशाय नमः ॥                       [invocation: opt-in]
॥ श्री कुलस्वामिनी प्रसन्न ॥                 [kuldevataLine: opt-in]

शुभ विवाह

आमचे येथे श्रीकृपेकरून
चि. आदित्य
(श्री. मधुकर व सौ. सुनंदा पाटील यांचे सुपुत्र)
आणि
चि. सौ. कां. रेवा
(श्री. अविनाश व सौ. मेधा काळे यांची सुकन्या)
यांचा शुभविवाह

[तिथी], शके १९४८, गुरुवार, दि. २१ जानेवारी २०२७ रोजी
सकाळी ११ वा. ४२ मि. या शुभमुहूर्तावर
[स्थळ: श्री गणेश मंगल कार्यालय, कर्वे रस्ता, पुणे] येथे करण्याचे योजिले आहे.

तरी या मंगलप्रसंगी आपण सहकुटुंब सहपरिवार उपस्थित राहून
वधूवरांस शुभाशीर्वाद द्यावेत, ही आग्रहाची विनंती.

भोजन : दुपारी १ वाजल्यापासून

निमंत्रक : श्री. अविनाश व सौ. मेधा काळे
स्वागतोत्सुक : समस्त काळे व पाटील परिवार

ता. क. : कृपया अक्षतांऐवजी फुलांच्या पाकळ्यांचा वापर करावा.  [opt-in]
         आपले आशीर्वाद हाच आमचा आहेर.                       [opt-in]
```

Event cards (traditional labels): **हळदी समारंभ** · **सीमांतपूजन** · **गौरीहर पूजन** · **शुभविवाह (अंतरपाट व
मंगलाष्टके)** · **भोजन** · **स्वागत समारंभ**. RSVP: "आपल्या उपस्थितीची पूर्वकल्पना दिल्यास व्यवस्था करणे सोयीचे
होईल. कृपया आपली उपस्थिती कळवावी."

## 3. Original sample copy: warm-modern tone (आत्मीय)

```text
नमस्कार!

आमच्या आयुष्यातला एक सुंदर दिवस
तुमच्याशिवाय अपूर्ण आहे.

रेवा आणि आदित्य
लग्नगाठ बांधत आहेत —
दोन्ही कुटुंबांसोबत, तुमच्या आशीर्वादाने.

गुरुवार, २१ जानेवारी २०२७
अंतरपाट दूर होईल सकाळी ११ वाजून ४२ मिनिटांनी.
त्याआधी या, अक्षता हाती घ्या,
आणि "सावधान" म्हणताना आमच्यासोबत असा.

— काळे आणि पाटील कुटुंबीय
```

UI strings (warm): कार्यक्रम (events) · स्थळ आणि नकाशा · पेहराव (dress code) · **येताय ना? कळवा!** (RSVP) · प्रवास
आणि निवास · आमची गोष्ट · प्रश्नोत्तरे · कॅलेंडरमध्ये जोडा (add to calendar) · आवाज चालू / बंद (sound on/off).

Countdown states: before "शुभमुहूर्ताला अजून **४२** दिवस" · day-of "आज लग्न! मुहूर्त सकाळी ११:४२" · after
"शुभविवाह संपन्न. आपल्या आशीर्वादाबद्दल मनःपूर्वक आभार."

Family-link greeting: "**[देशपांडे] कुटुंबीय**, आपल्याला आग्रहाचे निमंत्रण!" (WhatsApp OG title, too).

A **family Mangalashtak** stanza (config, written by the family; our sample, original):

```text
आली मंगल घडी, सजले अंगण, दारी तोरण हसते,
रेवा-आदित्य यांच्या संसारी सुखाची पहाट उगवते।
आजी-आजोबा, मामा-मावशी, आशीर्वाद देती सारे,
कुर्यात् सदा मंगलम्, शुभमंगल सावधान॥
```

(The closing "कुर्यात् सदा मंगलम्, शुभमंगल सावधान" is the traditional refrain [S5]; metre is loose and should be
polished by a native speaker.)

## 4. English (both tones, short)

- **Traditional:** "With the blessings of Shri Ganesha and our family deity, Shri Avinash and Sau. Medha Kale
  request the honour of your presence, with your family, at the wedding of their daughter **Rewa** with **Aditya**,
  son of Shri Madhukar and Sau. Sunanda Patil. **Muhurat: 11:42 am**, Thursday 21 January 2027, Shri Ganesh Mangal
  Karyalay, Karve Road, Pune. Lunch follows."
- **Warm-modern:** "Rewa and Aditya are getting married, and it won't feel right without you. The antarpat comes
  down at **11:42 am** on Thursday 21 January 2027 in Pune. Come early, take a handful of akshata, and be there when
  everyone says _saavdhan_."

English must explain the two words NRI guests won't know: _muhurat_ (the auspicious minute; arrive before it) and
_akshata_ (rice you will be handed to shower on the couple).

## 5. Typography: verified Marathi support

### Method

26 Devanagari fonts were downloaded from `github.com/google/fonts` (OFL) and tested with fontTools (GSUB
`ScriptList`) and HarfBuzz (`uharfbuzz`), shaping each string with `language="mr"` and `language="hi"` and comparing
glyphs, then rendering a glyph sheet with FreeType for visual confirmation. Script:
`uvx --from fonttools --with uharfbuzz --with freetype-py --with pillow python …` (scripts were kept in the session
scratchpad, not committed). Passing `language="mr"` to HarfBuzz (the shaper inside Chrome, Firefox and Android)
selected the `MAR` glyphs, which shows the BCP 47 `mr` → OpenType `MAR` mapping works with `lang="mr"`.

### Results

| Font                                                                        | `MAR` + `locl` | Marathi ल श with `lang="mr"`                            | ऱ्या (दुसऱ्या)                        | Eyelash via ZWJ (र्‍य) | Verdict                                                                                                               |
| --------------------------------------------------------------------------- | -------------- | ------------------------------------------------------- | ---------------------------------- | -------------------- | --------------------------------------------------------------------------------------------------------------------- |
| **Tiro Devanagari Marathi**                                                 | no `locl`      | **Yes, by default** (Marathi forms are the base glyphs) | ✓                                  | ✓                    | **Best display/text serif.** Works even without `lang`; literary, western-Devanagari style [S30][S31]. Includes Latin |
| **Mukta**                                                                   | ✓ (deva, dev2) | ✓ `La.MAR`, `Sha.MAR`                                   | ✓                                  | ✓                    | **Best UI/body sans**                                                                                                 |
| **Martel**, **Martel Sans**                                                 | ✓              | ✓ `.loclMAR`                                            | ✓                                  | ✗ (visible virama)   | Good serif/sans superfamily, 200–900 weights                                                                          |
| **Noto Serif / Sans Devanagari**                                            | ✓              | ✓                                                       | ✓                                  | ✓                    | Safe body; plain                                                                                                      |
| **Anek Devanagari**                                                         | ✓              | ✓                                                       | ✓                                  | ✓                    | Good, but Opening Credits already uses Anek                                                                           |
| **Baloo 2**                                                                 | ✓              | ✓                                                       | ✓                                  | ✓                    | Friendly rounded display/UI                                                                                           |
| **Eczar**                                                                   | ✓ (dev2)       | ✓                                                       | ✓                                  | ✗                    | Good, but Rann already uses Eczar                                                                                     |
| **Gotu**                                                                    | ✓              | ✓                                                       | ✓                                  | ✓                    | Works, but **avoid**: 13/14 reference templates use Gotu                                                              |
| **Yatra One**                                                               | ✓              | ✓                                                       | **✗ broken** (nukta + virama show) | ✗                    | Display only, and only for strings without ऱ (lint for it)                                                            |
| **Palanquin, Sahitya, Sura**                                                | ✓              | ✓                                                       | ✓                                  | ✗                    | Usable alternates                                                                                                     |
| **Amita**                                                                   | ✓              | ✓                                                       | ✗                                  | ✗                    | Avoid                                                                                                                 |
| **Kalam**                                                                   | ✗              | **No** (Hindi forms)                                    | ✓                                  | ✓                    | **Not for Marathi** (despite being a popular "handwritten" pick)                                                      |
| **Rozha One**                                                               | ✗              | No                                                      | ✓                                  | ✗                    | Not for Marathi                                                                                                       |
| **Tiro Devanagari Hindi**                                                   | ✗              | No (Hindi defaults)                                     | ✓                                  | ✓                    | Use the Marathi sibling instead                                                                                       |
| Hind, Laila, Khand, Karma, Halant, Kurale (tofu on ऱ), Tillana, Yantramanav | ✗              | No                                                      | mostly ✓                           | —                    | Not for Marathi                                                                                                       |

ZWJ-eyelash (र्‍य) is rare in real text; ऱ्य is the common encoding, so the ऱ्या column matters more.

### Rules for the build

1. Put `lang="mr"` on every Marathi node (and `lang="en"` on English), never only on `<html>` when the page mixes
   languages.
2. **Subsetting must keep `locl` and the `MAR` language system** (pyftsubset keeps `locl` in its default feature
   list; use `--layout-features='*'` to be safe) and must include ऱ, ळ, ॲ, ऑ and Devanagari digits in the glyph set.
3. **Safari/CoreText is unverified** for `lang`-driven `locl`. Test on an iPhone in the spike; Tiro Devanagari Marathi
   sidesteps it because its defaults are already Marathi.
4. Line-height ≥ 1.6 for Devanagari; no `letter-spacing`; animate whole words or lines (from wording.md).
5. Add a build-time check that renders the couple's strings with the chosen font and fails on `.notdef` or a visible
   virama before ऱ.

**Shortlist:** Tiro Devanagari Marathi (serif, display + text) · Mukta (sans UI/body) · Martel + Martel Sans
(superfamily) · Baloo 2 (friendly display) · Yatra One (poster masthead, ऱ-free strings only).
