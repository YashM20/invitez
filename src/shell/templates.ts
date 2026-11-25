export type TemplateCategory =
  | "Hindu"
  | "Sikh"
  | "South-Indian"
  | "Muslim"
  | "Christian"
  | "Save the date";

export const TEMPLATE_CATEGORIES = [
  "All",
  "Hindu",
  "Sikh",
  "South-Indian",
  "Muslim",
  "Christian",
  "Save the date",
] as const;

export type GalleryFilter = (typeof TEMPLATE_CATEGORIES)[number];

export interface TemplateMeta {
  slug: string;
  name: string;
  category: TemplateCategory;
  family: string;
  implemented: boolean;
}

export const COVER_DIMENSIONS = {
  width: 960,
  height: 624,
} as const;

export interface CoverSources {
  avifSrcSet: string;
  webpSrcSet: string;
  fallbackSrc: string;
}

export function getCoverSources(slug: string): CoverSources {
  return {
    avifSrcSet: `/shell/covers/${slug}-480.avif 480w, /shell/covers/${slug}-960.avif 960w`,
    webpSrcSet: `/shell/covers/${slug}-480.webp 480w, /shell/covers/${slug}-960.webp 960w`,
    fallbackSrc: `/shell/covers/${slug}-960.webp`,
  };
}

export const TEMPLATES: readonly TemplateMeta[] = [
  { slug: "ayodhya", name: "Ayodhya", category: "Hindu", family: "Standalone", implemented: true },
  { slug: "beach", name: "Beach", category: "Hindu", family: "Beach", implemented: true },
  { slug: "city", name: "City", category: "Hindu", family: "City", implemented: true },
  { slug: "city-2", name: "City 2", category: "Hindu", family: "City", implemented: true },
  { slug: "city-3", name: "City 3", category: "Hindu", family: "City", implemented: true },
  { slug: "laavan", name: "Laavan", category: "Sikh", family: "Beach", implemented: true },
  {
    slug: "meenaya",
    name: "Meenaya",
    category: "South-Indian",
    family: "City engine",
    implemented: true,
  },
  {
    slug: "meenaya-2",
    name: "Meenaya 2",
    category: "South-Indian",
    family: "Raabta-2",
    implemented: true,
  },
  {
    slug: "mountain",
    name: "Mountain",
    category: "Hindu",
    family: "Standalone",
    implemented: true,
  },
  { slug: "raabta", name: "Raabta", category: "Muslim", family: "City engine", implemented: true },
  {
    slug: "raabta-2",
    name: "Raabta 2",
    category: "Muslim",
    family: "Raabta-2",
    implemented: true,
  },
  {
    slug: "savethedate-city2",
    name: "Save the Date — City 2",
    category: "Save the date",
    family: "City",
    implemented: true,
  },
  {
    slug: "thalassa",
    name: "Thalassa",
    category: "Christian",
    family: "Beach",
    implemented: true,
  },
  {
    slug: "whimsical",
    name: "Whimsical",
    category: "Christian",
    family: "Standalone",
    implemented: true,
  },
] as const;

export function findTemplate(slug: string): TemplateMeta | undefined {
  return TEMPLATES.find((t) => t.slug === slug);
}
