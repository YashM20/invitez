export interface TemplateMeta {
  slug: string;
  name: string;
  category: "Hindu" | "Save the date" | "Sikh" | "South-Indian" | "Muslim" | "Christian";
  family: string;
  implemented: boolean;
}

export const TEMPLATES: readonly TemplateMeta[] = [
  { slug: "city", name: "City", category: "Hindu", family: "City", implemented: false },
  { slug: "city-2", name: "City 2", category: "Hindu", family: "City", implemented: false },
  { slug: "city-3", name: "City 3", category: "Hindu", family: "City", implemented: false },
  {
    slug: "savethedate-city2",
    name: "Save the Date — City 2",
    category: "Save the date",
    family: "City",
    implemented: false,
  },
  { slug: "ayodhya", name: "Ayodhya", category: "Hindu", family: "Standalone", implemented: false },
  {
    slug: "mountain",
    name: "Mountain",
    category: "Hindu",
    family: "Standalone",
    implemented: false,
  },
  { slug: "beach", name: "Beach", category: "Hindu", family: "Beach", implemented: false },
  { slug: "laavan", name: "Laavan", category: "Sikh", family: "Beach", implemented: false },
  {
    slug: "meenaya",
    name: "Meenaya",
    category: "South-Indian",
    family: "City engine",
    implemented: false,
  },
  {
    slug: "meenaya-2",
    name: "Meenaya 2",
    category: "South-Indian",
    family: "Raabta-2",
    implemented: false,
  },
  { slug: "raabta", name: "Raabta", category: "Muslim", family: "City engine", implemented: false },
  {
    slug: "raabta-2",
    name: "Raabta 2",
    category: "Muslim",
    family: "Raabta-2",
    implemented: false,
  },
  {
    slug: "whimsical",
    name: "Whimsical",
    category: "Christian",
    family: "Standalone",
    implemented: false,
  },
  {
    slug: "thalassa",
    name: "Thalassa",
    category: "Christian",
    family: "Beach",
    implemented: false,
  },
] as const;

export function findTemplate(slug: string): TemplateMeta | undefined {
  return TEMPLATES.find((t) => t.slug === slug);
}
