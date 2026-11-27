# Rann placeholder images

Every file in this folder is a **stand-in, to be replaced by generated art** (agy/Gemini, see
`originals/plan/00-plan.md` §5). The code reads only `src/originals/rann/assets.json`, so the swap
changes files, not code (see `src/originals/rann/README.md`).

Pipeline: `src/originals/rann/tools/prep.py` (download, key, crop) → `tools/encode.ts` (sharp, AVIF +
WebP, each ≤ 250 KB, long edge ≤ 2000 px). Downloaded originals are not committed.

## Our own shoot-out art (agy/Gemini, `originals/research/assets/shootout/agy-plus/`)

| files                                      | source image              | processing                                       |
| ------------------------------------------ | ------------------------- | ------------------------------------------------ |
| `moon-*`                                   | `01-full-moon.jpg`        | magenta (bg + cloth patch) keyed by hue          |
| `hero-far-*`, `hero-near-*`                | `02-rann-panorama.jpg`    | sky keyed above the horizon (huts kept), split   |
| `toran-*`                                  | `03-toran.jpg`            | magenta keyed; 26 mirror sockets measured        |
| `roundel-a-*`, `roundel-b-*`, `gallery-portrait-*` | `04-couple-portrait.jpg` | circular crops                             |
| `garba-ring-*`                             | `05-garba-ring.jpg`       | magenta keyed                                    |
| `gallery-rooftop-*`                        | `06-rooftop-couple.jpg`   | resized                                          |
| `vignette-varmala-*`, `gallery-varmala-*`  | `07-couple-varmala.jpg`   | magenta keyed / square crop                      |
| `grain-256.*`                              | generated woven noise     | made in `prep.py`                                |

All to be replaced by generated art.

## Public sources (Wikimedia Commons)

| files                         | source                                                                                                                                       | author                     | licence             |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- | ------------------- |
| `curtain-*`                   | [Shawl from India, Rabari culture, Honolulu Museum of Art 6794.1.JPG](https://commons.wikimedia.org/wiki/File:Shawl_from_India,_Rabari_culture,_Honolulu_Museum_of_Art_6794.1.JPG) | Hiart                      | CC0 1.0             |
| `patch-1-*`, `patch-3-*`      | [Baby carriers from India, Sindh or Kutch, Honolulu Museum of Art 5449.jpg](https://commons.wikimedia.org/wiki/File:Baby_carriers_from_India,_Sindh_or_Kutch,_Honolulu_Museum_of_Art_5449.jpg) | Hiart                      | CC0 1.0             |
| `patch-2-*`                   | [Embroidered hanging, Kutch (western India.jpg](https://commons.wikimedia.org/wiki/File:Embroidered_hanging,_Kutch_(western_India.jpg)        | unknown author             | CC0 1.0             |
| `quilt-*`                     | [Sindhi Pakistani Quilt.jpg](https://commons.wikimedia.org/wiki/File:Sindhi_Pakistani_Quilt.jpg)                                              | Khalid Mahmood             | CC BY 3.0           |
| `vignette-yoke-*`, `vignette-medallion-*` | [Woman's shirt from Kutch, Gujarat, India, IMA 55114.jpg](https://commons.wikimedia.org/wiki/File:Woman%27s_shirt_from_Kutch,_Gujarat,_India,_IMA_55114.jpg) | Indianapolis Museum of Art | Copyrighted free use |
| `gallery-garba-*`             | [Navratri Garba Dancers.jpg](https://commons.wikimedia.org/wiki/File:Navratri_Garba_Dancers.jpg)                                              | Saurabh sirohiya           | CC BY-SA 4.0        |
| `gallery-whitedesert-*`       | [White salt desert at Rann of Kutch.jpg](https://commons.wikimedia.org/wiki/File:White_salt_desert_at_Rann_of_Kutch.jpg)                      | Prof Ranga Sai             | CC BY-SA 4.0        |
| `gallery-saltdesert-*`        | [Salt desert, Great Rann of Kutch (16494913578).jpg](https://commons.wikimedia.org/wiki/File:Salt_desert,_Great_Rann_of_Kutch_(16494913578).jpg) | Nagarjun Kandukuru         | CC BY 2.0           |

All to be replaced by generated art. CC BY / CC BY-SA files are cropped and re-encoded; the credit
above is the attribution while they stay in use.
