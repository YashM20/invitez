# Content & Cultural Research Summary (T1 & T2)

2026-11-27. Full files: [communities.md](communities.md) · [wording.md](wording.md) · [sections-and-personalisation.md](sections-and-personalisation.md) · [demo-content.json](demo-content.json) · [demo-content.md](demo-content.md) · [sensitivity-checklist.md](sensitivity-checklist.md) · [sources.md](sources.md).

## Core Findings

1. **Never hardcode North Indian Hindu defaults.** Across the 14 Indian wedding communities researched, timings, colours, and sacred norms invert sharply:
   - **Timings:** North Indian & Bengali ceremonies run evening/late night, whereas Tamil, Kannada, Malayali, Maharashtrian, and Sikh (_Anand Karaj_, before noon) are morning rituals; Telugu _Muhurtham_ can be morning or 10 PM–3 AM; Parsi _Lagan_ is sunset and famously punctual; Tamil/Kannada receptions often happen the **evening before** the wedding.
   - **Colours:** Stark white is avoided in North Indian Hindu rituals, yet **white/ivory is auspicious for all guests at Parsi _Lagan_**, **ivory-and-gold (_Kasavu_) is iconic for Malayali Hindu**, and **white is reserved strictly for the bride** in Indian Christian weddings. Pure black is widely avoided at core rituals (acceptable at cocktails/receptions).
   - **Sacred Symbols & Separation:** Make every invocation/symbol opt-in (`none` secular mode included). Respect strict community rules: **no Hindu deities on Sikh invites** and visually separate _Anand Karaj_ (`ੴ` / Gurbani) from alcohol/cocktail cards; treat **Swastika** as explicit opt-in with an NRI warning; treat Muslim **786** separately from Arabic _Bismillah_; put inter-faith symbols per-ceremony rather than mashed on the cover.
2. **Wording spans three real tones and bilingual reality.** Every invite follows a 7-part anatomy (Invocation → Host Line → Request → Couple/Parentage → Per-Event Details → RSVP → Closing). Modern/NRI couples increasingly co-host (_"Together with our families"_) or self-host, while elders expect respectful parent/grandparent blessings (including _"Late"_ lines and both mothers' and fathers' first names).
3. **Indic & Urdu script rendering is a hard technical rule.** Devanagari, Gujarati, Tamil, Bengali, Gurmukhi, South Indian scripts, and RTL Urdu (`dir="rtl"`, Nastaliq `line-height: 2.1–2.4`) are frequently mixed into English invites for headers/blessings or bilingual toggles. **Never apply CSS `letter-spacing` or character-splitting `<span>` animations to Indic or Perso-Arabic text**—animate whole lines or words so OpenType ligatures and cursive joins stay intact.
4. **WhatsApp & tiered guest lists drive real UX.** Over 70% of invites circulate via WhatsApp, reinforcing [market/SUMMARY.md](../market/SUMMARY.md): OG preview cards are the digital envelope, elders still expect a phone call first, and **household-scoped links showing only invited events** prevent social friction (e.g., Mehendi/Haldi for Tier 1 close family vs Reception-only for Tier 3 colleagues). Use _Saparivar_ strictly for household-inclusive invites; handle adults-only cocktails and _"no boxed gifts"_ warmly.
5. **Kill the cringe.** Guests reject novel-length "How We Met" essays, forced portmanteau hashtags, auto-playing loud music without mute, giant 40-name "Best Compliments" blocks on mobile, and blunt cash-grab wording.

## Top Sections Ranked by Importance

| Rank     | Section                                                                     | Tier                    | Key Requirement                                                                                        |
| -------- | --------------------------------------------------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------ |
| **1**    | **Hero / Cover & Summary**                                                  | Must-Have               | Fast LCP, couple names, optional invocation, dates/city, muted-by-default audio toggle                 |
| **2**    | **Multi-Event Itinerary**                                                   | Must-Have               | Separate cards w/ time, optional exact _Muhurat_, Google Maps, dress code, `.ics`, etiquette note      |
| **3**    | **Per-Event Smart RSVP**                                                    | Must-Have               | Filtered to guest's invited events, adult/child count, Veg/Jain/Halal dietary flags, WhatsApp fallback |
| **4**    | **Travel, Stay & Logistics**                                                | High-Value (NRI/Dest.)  | Airport shuttles, room-block codes, weather, hospitality WhatsApp desk                                 |
| **5**    | **Family Intros & Blessings**                                               | High-Value              | Flexible host lines (parents, grandparents, single/divorced/deceased, or couple-led)                   |
| **6**    | **Practical FAQ & Cultural Guide**                                          | High-Value (Fusion/NRI) | 6–8 scannable Q&As explaining attire, rituals, kids, weather                                           |
| **7**    | **Gifting / "No Boxed Gifts"**                                              | Conditional             | Warm, understated opt-in note; never transactional                                                     |
| **8**    | **Live-Stream Link**                                                        | Conditional             | Timezone-aware broadcast card for elderly/overseas relatives                                           |
| **9–12** | **Countdown · Crisp Story (≤3 beats) · Curated Gallery · Optional Hashtag** | Optional                | All toggleable; hashtag off by default                                                                 |

## Schema & Inclusion Imperatives for T1 & T2

- **Symmetric data model:** Use `partnerA` / `partnerB` (never hardcoded `bride`/`groom` or `"Bride's Side / Groom's Side"`), optional surnames/honorifics, and zero caste/gotra fields—making LGBTQ+, gender-neutral, second-marriage (with children co-host slot), inter-faith, and civil/court weddings work natively.
- **Privacy by default:** `noindex, nofollow` meta, opaque tier tokens, and private link options for couples who need selective visibility.
- **Shared Demo Pack:** [demo-content.json](demo-content.json) + [demo-content.md](demo-content.md) provide a 100% fictional Maharashtrian–Punjabi Udaipur destination wedding (_Kavya Kulkarni & Siddharth Bhatia_ at fictional _Surya Vilas Haveli_) with 5 tiered events, 3 English tones, 2 Devanagari Hindi tones, guest tokens, logistics, livestream, and 8 FAQs ready for both T1 and T2.
