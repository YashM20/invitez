export interface HeroPreloadSpec {
  /** Primary above-the-fold display font (latin subset WOFF2). */
  fontHref: string;
  /** Canonical manifest `src` key of the Section 1 hero image (used to tag `fetchPriority="high"`). */
  heroImageSrc: string;
  /** Responsive `imagesrcset` matching `<picture><source type="image/avif">` in `media.tsx`. */
  heroImageSrcSet: string;
}

export const HERO_PRELOADS: Readonly<Record<string, HeroPreloadSpec>> = {
  ayodhya: {
    fontHref:
      "/t/ayodhya/fonts/fonts_gstatic_com__cormorantinfant_v22_HhyCU44g9vKiM1sORYSiWeAsLN99xfs9KOOc_agJPrgvYNWUjjg.woff2",
    heroImageSrc: "/t/ayodhya/images/tXna2Dh4YtGJ9FfDGqaTr9FknA.webp",
    heroImageSrcSet:
      "/t/ayodhya/images/tXna2Dh4YtGJ9FfDGqaTr9FknA-754w.avif 754w, /t/ayodhya/images/tXna2Dh4YtGJ9FfDGqaTr9FknA.avif 1500w",
  },
  beach: {
    fontHref:
      "/t/beach/fonts/fonts_gstatic_com__cormorantinfant_v22_HhyCU44g9vKiM1sORYSiWeAsLN99xfs9KOOc_agJPrgvYNWUjjg.woff2",
    heroImageSrc: "/t/beach/images/QxCj6eoHIK02vQBQC80q9Ed7HsI.webp",
    heroImageSrcSet: "/t/beach/images/QxCj6eoHIK02vQBQC80q9Ed7HsI.avif 693w",
  },
  city: {
    fontHref:
      "/t/city/fonts/fonts_gstatic_com__cormorantinfant_v22_HhyCU44g9vKiM1sORYSiWeAsLN99xfs9KOOc_agJPrgvYNWUjjg.woff2",
    heroImageSrc: "/t/city/images/zB6koVKqO70HPnGHzeeNgMHgrUw.webp",
    heroImageSrcSet:
      "/t/city/images/zB6koVKqO70HPnGHzeeNgMHgrUw-798w.avif 798w, /t/city/images/zB6koVKqO70HPnGHzeeNgMHgrUw.avif 1386w",
  },
  "city-2": {
    fontHref:
      "/t/city-2/fonts/fonts_gstatic_com__cormorantinfant_v22_HhyCU44g9vKiM1sORYSiWeAsLN99xfs9KOOc_agJPrgvYNWUjjg.woff2",
    heroImageSrc: "/t/city-2/images/0VfGPTieZBqRnGtOTVKFd5d6t0.webp",
    heroImageSrcSet:
      "/t/city-2/images/0VfGPTieZBqRnGtOTVKFd5d6t0-512w.webp 512w, /t/city-2/images/0VfGPTieZBqRnGtOTVKFd5d6t0-1024w.avif 1024w, /t/city-2/images/0VfGPTieZBqRnGtOTVKFd5d6t0-2048w.avif 2048w, /t/city-2/images/0VfGPTieZBqRnGtOTVKFd5d6t0.avif 2059w",
  },
  "city-3": {
    fontHref:
      "/t/city-3/fonts/fonts_gstatic_com__cormorantinfant_v22_HhyCU44g9vKiM1sORYSiWeAsLN99xfs9KOOc_agJPrgvYNWUjjg.woff2",
    heroImageSrc: "/t/city-3/images/BGhiW7ukYAmosRooefPOMhxFF8.webp",
    heroImageSrcSet:
      "/t/city-3/images/BGhiW7ukYAmosRooefPOMhxFF8-520w.avif 520w, /t/city-3/images/BGhiW7ukYAmosRooefPOMhxFF8-1040w.avif 1040w, /t/city-3/images/BGhiW7ukYAmosRooefPOMhxFF8.webp 2063w",
  },
  laavan: {
    fontHref:
      "/t/laavan/fonts/fonts_gstatic_com__cormorantinfant_v22_HhyCU44g9vKiM1sORYSiWeAsLN99xfs9KOOc_agJPrgvYNWUjjg.woff2",
    heroImageSrc: "/t/laavan/images/Sc3RrKld8zd9RW0wpyXcomYA.webp",
    heroImageSrcSet: "/t/laavan/images/Sc3RrKld8zd9RW0wpyXcomYA.avif 693w",
  },
  meenaya: {
    fontHref:
      "/t/meenaya/fonts/cormorantinfant_v22_HhyCU44g9vKiM1sORYSiWeAsLN99xfs9KOOc_agJPrgvYNWUjjg.woff2",
    heroImageSrc: "/t/meenaya/images/cyIPT3IPm257uiP1lpxhaxTt8E.webp",
    heroImageSrcSet:
      "/t/meenaya/images/cyIPT3IPm257uiP1lpxhaxTt8E-988w.avif 988w, /t/meenaya/images/cyIPT3IPm257uiP1lpxhaxTt8E.avif 1386w",
  },
  "meenaya-2": {
    fontHref:
      "/t/meenaya-2/fonts/cormorantinfant_v22_HhyCU44g9vKiM1sORYSiWeAsLN99xfs9KOOc_agJPrgvYNWUjjg.woff2",
    heroImageSrc: "/t/meenaya-2/images/BGhiW7ukYAmosRooefPOMhxFF8.webp",
    heroImageSrcSet:
      "/t/meenaya-2/images/BGhiW7ukYAmosRooefPOMhxFF8-520w.avif 520w, /t/meenaya-2/images/BGhiW7ukYAmosRooefPOMhxFF8-1040w.avif 1040w, /t/meenaya-2/images/BGhiW7ukYAmosRooefPOMhxFF8.webp 2063w",
  },
  mountain: {
    fontHref:
      "/t/mountain/fonts/fonts_gstatic_com__cormorantinfant_v22_HhyCU44g9vKiM1sORYSiWeAsLN99xfs9KOOc_agJPrgvYNWUjjg.woff2",
    heroImageSrc: "/t/mountain/images/liVQAaRjDSdoeY00NcyalGC1JA.webp",
    heroImageSrcSet:
      "/t/mountain/images/liVQAaRjDSdoeY00NcyalGC1JA-512w.avif 512w, /t/mountain/images/liVQAaRjDSdoeY00NcyalGC1JA-1024w.avif 1024w, /t/mountain/images/liVQAaRjDSdoeY00NcyalGC1JA.avif 1350w",
  },
  raabta: {
    fontHref:
      "/t/raabta/fonts/cormorantinfant_v22_HhyCU44g9vKiM1sORYSiWeAsLN99xfs9KOOc_agJPrgvYNWUjjg.woff2",
    heroImageSrc: "/t/raabta/images/uBiouh876wupNLU2FX6v6If8tHQ.webp",
    heroImageSrcSet:
      "/t/raabta/images/uBiouh876wupNLU2FX6v6If8tHQ-988w.avif 988w, /t/raabta/images/uBiouh876wupNLU2FX6v6If8tHQ.avif 1386w",
  },
  "raabta-2": {
    fontHref:
      "/t/raabta-2/fonts/cormorantinfant_v22_HhyCU44g9vKiM1sORYSiWeAsLN99xfs9KOOc_agJPrgvYNWUjjg.woff2",
    heroImageSrc: "/t/raabta-2/images/BGhiW7ukYAmosRooefPOMhxFF8.webp",
    heroImageSrcSet:
      "/t/raabta-2/images/BGhiW7ukYAmosRooefPOMhxFF8-520w.avif 520w, /t/raabta-2/images/BGhiW7ukYAmosRooefPOMhxFF8-1040w.avif 1040w, /t/raabta-2/images/BGhiW7ukYAmosRooefPOMhxFF8.webp 2063w",
  },
  "savethedate-city2": {
    fontHref:
      "/t/savethedate-city2/fonts/fonts_gstatic_com__aboreto_v2_5DCXAKLhwDDQ4N8bpKPUAg.woff2",
    heroImageSrc: "/t/savethedate-city2/images/0VfGPTieZBqRnGtOTVKFd5d6t0.webp",
    heroImageSrcSet:
      "/t/savethedate-city2/images/0VfGPTieZBqRnGtOTVKFd5d6t0-512w.webp 512w, /t/savethedate-city2/images/0VfGPTieZBqRnGtOTVKFd5d6t0-1024w.avif 1024w, /t/savethedate-city2/images/0VfGPTieZBqRnGtOTVKFd5d6t0-2048w.avif 2048w, /t/savethedate-city2/images/0VfGPTieZBqRnGtOTVKFd5d6t0.avif 2059w",
  },
  thalassa: {
    fontHref: "/t/thalassa/fonts/cormorantupright_v19_VuJrdM3I2Y35poFONtLdafkUCHw1y1vShDU.woff2",
    heroImageSrc: "/t/thalassa/images/QxCj6eoHIK02vQBQC80q9Ed7HsI.webp",
    heroImageSrcSet: "/t/thalassa/images/QxCj6eoHIK02vQBQC80q9Ed7HsI.avif 693w",
  },
  whimsical: {
    fontHref: "/t/whimsical/fonts/cormorant_v24_H4cjBXOCl9bbnla_nHIq6qu_oqM.woff2",
    heroImageSrc: "/t/whimsical/images/liVQAaRjDSdoeY00NcyalGC1JA.webp",
    heroImageSrcSet:
      "/t/whimsical/images/liVQAaRjDSdoeY00NcyalGC1JA-512w.avif 512w, /t/whimsical/images/liVQAaRjDSdoeY00NcyalGC1JA-1024w.avif 1024w, /t/whimsical/images/liVQAaRjDSdoeY00NcyalGC1JA.avif 1350w",
  },
};

/**
 * Injects `<link rel="preload">` hints for the active template's hero font and
 * Section 1 hero image while the lazy template JS chunk is still downloading.
 * Returns a cleanup callback that removes the injected link nodes.
 */
export function attachHeroPreloads(slug: string): () => void {
  if (typeof document === "undefined") return () => {};
  const spec = HERO_PRELOADS[slug];
  if (!spec) return () => {};

  const created: HTMLLinkElement[] = [];

  const fontLink = document.createElement("link");
  fontLink.rel = "preload";
  fontLink.as = "font";
  fontLink.type = "font/woff2";
  fontLink.crossOrigin = "anonymous";
  fontLink.href = spec.fontHref;
  fontLink.dataset.invitezHeroPreload = slug;
  document.head.appendChild(fontLink);
  created.push(fontLink);

  const imgLink = document.createElement("link");
  imgLink.rel = "preload";
  imgLink.as = "image";
  imgLink.imageSrcset = spec.heroImageSrcSet;
  imgLink.imageSizes = "100vw";
  imgLink.setAttribute("fetchpriority", "high");
  imgLink.dataset.invitezHeroPreload = slug;
  document.head.appendChild(imgLink);
  created.push(imgLink);

  return () => {
    for (const el of created) {
      el.remove();
    }
  };
}
