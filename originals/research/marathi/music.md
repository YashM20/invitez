# Music for a Marathi template

2026-11-27. Builds on [`../assets/licensed-sources.md` §2](../assets/licensed-sources.md) (licence policy; FMA,
Incompetech, Pixabay caveats; Stable Audio; MusicGen rejected). Sources: [sources.md](sources.md).

**The honest finding:** there is **no clean, free, authentic sanai-chaughada or Natya-sangeet recording** on the
open catalogues. The Incompetech catalogue (1,443 tracks, queried as JSON) has nothing Maharashtrian; its Indian
pieces are North-Indian-flavoured: _Vadodora_ (sitar, bansuri), _Dhaka_ (sarod, dilruba), _Hidden Wonders_ (santur,
tanpura) [S46]. Freesound's CC0 filter returned one shehnai item, a field recording [S45]. Pixabay's search could
not be read (blocked to scripts). So the plan is **commission first, generate second**.

## What the template needs

| Cue                     | Length            | Character                                                                                    |
| ----------------------- | ----------------- | -------------------------------------------------------------------------------------------- |
| **Cover tap**           | 1.5–3 s           | A **tutari** call (brass horn), the Maharashtrian arrival fanfare [S52]                      |
| **Bed** (after the tap) | 60–90 s, seamless | **Sanai-chaughada** ("va-jantri", the muhurat sound [S51]), soft, or a bansuri + tanpura bed |
| **Signature**           | 4–6 s             | A short swell + cymbal/ghanta at "सावधान" as the antarpat drops                              |
| Optional                | 60 s              | A Natya-sangeet-style instrumental (harmonium/organ + tabla) for the story section           |

All behind the tap-to-start gate, `preload="none"`, with a mute control (tech decision 16).

## Options, ranked

| #   | Option                                                                                                                                                                                                                                                                                                                                                                                                              | Licence / cost                                                                                                                       | Authenticity                          | Risk                                                                                                         | Verdict                           |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------- | ------------------------------------------------------------------------------------------------------------ | --------------------------------- |
| 1   | **Commission a Pune/Mumbai sanai-chaughada troupe + a tutari player** (wedding-band vendors are easy to find [S53]) to record a 90 s _mangal-dhun_ in their own (traditional or original) tune, plus a tutari call and a "सावधान" swell                                                                                                                                                                             | One-off buyout, est. ₹3,000–8,000 (precedent in licensed-sources.md); **written assignment** of the recording and performers' rights | **Highest**                           | Needs a signed release from every performer; record clean (no crowd)                                         | **Recommended**                   |
| 2   | **Natya-sangeet tune, new recording.** Classic compositions from _Sangeet Shakuntal_ (1880), _Saubhadra_ (1882), _Manapaman_ (1911) [S49] by Annasaheb Kirloskar (d. 1885), Govindrao Tembe (d. 1955) and K. P. Khadilkar (d. 1948) are likely **public domain in India** (life + 60 years) _(verify per song and per territory)_. A harmonium/organ + tabla instrumental recorded by a session player is then ours | Session fee, est. ₹2,000–5,000; we own the recording                                                                                 | High (Marathi-specific)               | Old film recordings of these songs are **not** PD; record fresh. US/EU terms differ: check publication dates | **Strong second / story section** |
| 3   | **AI generation**: ElevenLabs Music (paid plans include commercial use; free plan excluded; film/TV/games need Enterprise; check the attribution rule per tier) [S47], or Stable Audio (commercial under US$1 M revenue) [S48]                                                                                                                                                                                      | Subscription                                                                                                                         | Medium (sanai timbre is hit-and-miss) | Ask for "original melody"; keep the prompt and the output log; not copyrightable to us                       | **Fallback bed**                  |
| 4   | **Freesound CC0** "Hindu_Wedding_Ceremony_Music" by bobv2 (shehnai field recording) [S45]                                                                                                                                                                                                                                                                                                                           | CC0 from the recordist                                                                                                               | Medium                                | The **performers' rights** in a live field recording are not the recordist's to waive; crowd noise           | Texture only, or skip             |
| 5   | **Incompetech** _Dhaka_, _Hidden Wonders_, _Vadodora_ [S46]                                                                                                                                                                                                                                                                                                                                                         | CC BY 4.0 (credit in the footer)                                                                                                     | Low (not Marathi)                     | Reads North-Indian                                                                                           | Emergency placeholder only        |
| ✗   | Popular Marathi film songs, "Mangalashtak" recordings from YouTube, Pixabay tracks without a saved certificate, MusicGen                                                                                                                                                                                                                                                                                            | —                                                                                                                                    | —                                     | Copyright / Content ID / non-commercial weights                                                              | **Rejected**                      |

## Mangalashtak audio (special case)

The Mangalashtak text is traditional (the closing "तदेव लग्नं सुदिनं तदेव…" verse is centuries old [S4]), but
**every popular recording is copyrighted**. Two clean paths:

- **Recommended:** no singing in the template. The Mangalashtak appears as text, and the instrumental swell marks
  "सावधान".
- **Premium:** record a family member singing their own stanza. It is the couple's content, so the licence stays
  with the couple.

## Provenance

Log every track in `assets/PROVENANCE.md` with the signed release or the PD reasoning (composer, death year, the
recording date and who recorded it). For AI audio, log the service, plan, date, prompt and terms URL. The build
fails on a missing entry (tech decision 12).
