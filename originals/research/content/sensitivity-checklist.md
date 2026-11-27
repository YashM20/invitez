# Cultural & Social Sensitivity Checklist

An actionable Do / Don't checklist for designers, copywriters, and template engineers building **T1** and **T2**. Every rule below prevents real-world cultural offence, awkwardness, or exclusion for domestic and NRI couples.

---

## 1. Religious Symbols & Sacred Text

| DO | DON'T |
| --- | --- |
| Make religious invocations and symbols **opt-in / configurable** (including a clean `none` / secular mode). | Hardcode Lord Ganesha, Om, or any deity icon into the template chrome or hero artwork. |
| Place sacred symbols/calligraphy reverently at the **top centre** with generous breathing room. | Overlay sacred symbols/text on top of couple photos, footer links, or cocktail/bar graphics. |
| **Swastika (Hindu / Jain) NRI Warning:** Offer the traditional upright Hindu/Jain Swastika only as an explicit opt-in with a clear UI hint advising diaspora couples about Western guest misinterpretation — and default NRI/global presets to Lotus, Kalash, or Om instead. | Include a Swastika automatically in any Hindu/Gujarati/Jain preset without explicit user selection. |
| **Sikh (*Anand Karaj*) Maryada:** Use exact, proofread Gurmukhi for `ੴ ਸਤਿਗੁਰ ਪ੍ਰਸਾਦਿ` and any Gurbani verse (with *Ang* reference). Keep Gurdwara ceremony details strictly separate from Cocktail / Reception cards where alcohol or non-veg food is served. | Place Hindu deities (Ganesha/Om) on a Sikh invite, apply CSS `letter-spacing` to Gurmukhi, or display bar/alcohol icons anywhere near *Ik Onkar* or Gurbani. |
| **Muslim (*Nikah / Walima*):** Offer Arabic *Bismillah* calligraphy as an optional header, and treat numeral **786** as a separate opt-in (it is culturally South Asian, not universally preferred by all observant Muslims). Ensure proper `dir="rtl"` and intact cursive shaping. | Force *Bismillah* or *786* onto every Muslim preset, break Arabic ligatures with letter-splitting animations, or pair sacred calligraphy with irreverent party graphics. |
| **Inter-faith / Dual-Ceremony:** Give both faiths equal visual weight — best done by placing each symbol strictly on its **own ceremony event card** rather than mashing two religious icons together on the cover. | Stack one partner's religious symbol larger/higher than the other's, or default to only the groom's/bride's faith. |
| **Jain Weddings:** Support *Navkar Mantra* and the *Ahimsa* hand cleanly, and support explicit "Pure Vegetarian / Jain Meal Available" dietary tags. | Show meat, alcohol, or leather-motif graphics on Jain presets. |

---

## 2. Caste, Gotra & Lineage Mentions

| DO | DON'T |
| --- | --- |
| Keep family introductions warm and **optional** (e.g., parents' names + city). | Include dedicated schema fields or placeholder prompts for *Caste*, *Sub-caste*, *Gotra*, *Kula*, or *Vansh*. |
| Allow **first-name-only** couple displays (many modern anti-caste, inter-caste, and feminist couples deliberately omit surnames on their invites). | Require a "Family Surname" field in the hero or monogram generator (support 2-letter first-name monograms like `K & S`, not `"The Bhatias"`). |
| Support flexible parentage wording: two parents, single parent, divorced parents on separate lines, adoptive/chosen family, deceased parents (*"With the heavenly blessings of Late…"*), or no parentage line at all. | Assume a rigid `"Mr. & Mrs. [Father's Name]"` schema where mothers' first names are erased! Always support **both parents' full first names** (e.g., *"Dr. Sunita & Mr. Mahesh Kulkarni"*). |
| Let couples skip patriarchal phrasing like *"give away our daughter"* (*Kanyadaan* phrasing on the invite itself) when they prefer *"celebrate the union of"*. | Bake `"Son of… / Daughter of…"` or `"Mr. & Mrs. [Father] give their daughter's hand"` into static template strings. |

---

## 3. Gender-Neutral & LGBTQ+-Inclusive Design

| DO | DON'T |
| --- | --- |
| Model partners symmetrically in data and UI as **`partnerA` and `partnerB`** (with customizable display roles if desired, or none at all). | Hardcode `"Bride"` and `"Groom"` labels in navigation, headings, RSVP forms, family intro tabs, or CSS class semantics exposed to users. |
| Support configurable honorifics (`Mx.`, `Dr.`, `Ms.`, `Mr.`, or **none** — preferred by most modern couples) and gender-neutral parentage (`Child of…`, `Loved by…`). | Force `"Bride's Side / Groom's Side"` binary radio buttons in RSVP forms — use dynamic partner names instead (*"Which side are you celebrating with? Kavya's / Siddharth's / Both!"*). |
| Support queer-affirming and non-traditional ceremony names (*Jaimala & Vows, Commitment Ceremony, Mehendi, Sangeet, Celebration Dinner*) without requiring heteronormative icons. | Assume couple illustrations or default icons must depict one woman in a lehenga and one man in a sherwani; keep core template visual motifs architectural, floral, celestial, or symbolic so they work naturally for **any** couple (two brides, two grooms, non-binary partners, mixed-gender couples). |
| Support **unlisted / passcode-protected / non-indexed (`noindex`)** web invites for LGBTQ+ and inter-caste/inter-faith couples who need selective privacy from unsupportive relatives or public search engines. | Make invites publicly searchable or require public social sharing to function. |

---

## 4. Second Marriages & Blended Families

| DO | DON'T |
| --- | --- |
| Make **couple-hosted** wording a first-class default (*"[A] & [B] joyfully invite you…"*), not an awkward override of a parent-hosted layout. | Assume every couple is young, marrying for the first time, and being "presented" by their parents. |
| Provide an optional **"Together with our children"** co-host slot so blended families can honour kids right on the main invitation (*"Ananya & Vikram, together with Maya and Kabir, invite you…"*). | Lock the family tree / host block to "Parents & Grandparents" only. |
| Keep celebratory copy warm, dignified, and forward-looking (*"celebrating love, partnership, and our next chapter"*). | Use patronising tropes ("second chance at happiness", overly coy jokes, or mandatory "how we met in college" timeline prompts). |
| Support smaller, 1-to-2 event layouts cleanly (e.g., Intimate Ceremony + Dinner) without empty grid gaps or awkward 5-card minimums. | Force a 5-event "Big Fat Indian Wedding" structure that breaks visually when a couple only has 1 or 2 events. |

---

## 5. Inter-Faith, Intercultural & Court / Civil Marriages

| DO | DON'T |
| --- | --- |
| Support **secular, joyful civil/court ceremony wording** (*Special Marriage Act* signing + reception/party) with the same design richness as religious templates. | Treat court marriages as "minimal/plain" or assume every wedding has a *Muhurat* and *Mandap*. |
| Provide an optional **"What to Expect"** 1-line cultural explainer per event so guests from either background (or international friends) feel welcomed rather than intimidated. | Exoticise Indian rituals with Orientalist clichés (*"mystical ancient Eastern rites"*); explain them plainly, warmly, and accurately. |
| Support nuanced dietary options in RSVP (`Vegetarian`, `Jain Vegetarian`, `Halal`, `Vegan`, `Gluten-Free`, `Allergies`) without judgment. | Hardcode only `Veg / Non-Veg` (which misses Jain and Halal requirements critical across Indian communities). |

---

## 6. Privacy, Accessibility & Guest Dignity

| DO | DON'T |
| --- | --- |
| Default `robots` meta to `noindex, nofollow` (opt-in indexing only) so personal phone numbers, venue schedules, and family photos stay private. | Expose guest lists, raw RSVP submissions, or full home addresses publicly on unauthenticated routes. |
| Keep ambient music **off by default** (or strictly opt-in after user tap) and respect `prefers-reduced-motion` for all scroll/entrance animations. | Auto-play loud audio on load or lock scrolling behind unskippable animations. |
| Frame **"Adults-Only"** (when chosen for a cocktail/party) and **"No Boxed Gifts"** with warmth and hospitality (*Atithi Devo Bhava*). | Use terse, scolding rules (*"NO KIDS ALLOWED"`, `"CASH ONLY — NO GIFTS"*). |
| Test every non-Latin script (Devanagari, Gujarati, Bengali, Tamil, Telugu, Kannada, Malayalam, Gurmukhi, RTL Urdu) with real text so vowel signs and cursive joins never clip or detach. | Animate Indic or Arabic/Urdu scripts by splitting characters into individual `<span>` tags. |
