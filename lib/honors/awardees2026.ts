/**
 * NSI Honours 2026: the final list of ten awardees.
 *
 * Kept in code, not the database, so the announcement ships with the site and doesn't depend on the
 * edition's admin state. Text follows the official list word for word. Portraits are cropped from the
 * official awardee posters in /public/honors/2026/posters.
 */

export const HONOURS_TITLE = "NSI Honours 2026";

/**
 * Leads the home page with the Honours announcement (portraits beside the page h1), with the index reading
 * below it. Set to false to restore the index-first home page, with the Honours band lower down.
 */
export const SHOW_HONOURS_HERO = true;

/** The group announcement poster: all ten awardees on one 1280×1600 graphic. */
export const ANNOUNCEMENT_POSTER = {
  src: "/honors/2026/nsi-honours-2026-awardees.jpg",
  width: 1280,
  height: 1600,
  alt: "NSI Honours 2026 announcement poster showing portraits of the ten awardees with their award categories.",
} as const;

export type Awardee = {
  /** 1–10, the order of the official list. */
  number: number;
  /** Matches the seeded HonorsCategory slug, so /honors/<slug> resolves. */
  categorySlug: string;
  /** Category name without the year. */
  category: string;
  /** The awardee: a person, or the organisation or programme honoured. */
  name: string;
  /** The project or programme honoured, when the award names one. */
  project?: string;
  /** For individual awardees: their position. */
  role?: string;
  /** For organisations: who receives the award on their behalf. */
  representative?: { name: string; title: string };
  /** Cropped 4:5 portrait, 800×1000. */
  portrait: string;
  /** The awardee's official 1280×1600 poster. */
  poster: string;
  /** Describes the person in the portrait. */
  alt: string;
};

const asset = (n: number, slug: string) => {
  const name = `${String(n).padStart(2, "0")}-${slug}`;
  return { portrait: `/honors/2026/portraits/${name}.webp`, poster: `/honors/2026/posters/${name}.jpg` };
};

export const AWARDEES_2026: Awardee[] = [
  {
    number: 1,
    categorySlug: "public-service-leadership",
    category: "Public Service Leadership",
    name: "Dr. Adebowale Adedokun",
    role: "Director-General, Bureau of Public Procurement (BPP)",
    ...asset(1, "public-service-leadership"),
    alt: "Dr. Adebowale Adedokun",
  },
  {
    number: 2,
    categorySlug: "education-impact",
    category: "Education Impact",
    name: "Aisha Garba",
    role: "Executive Secretary, Universal Basic Education Commission (UBEC)",
    ...asset(2, "education-impact"),
    alt: "Aisha Garba",
  },
  {
    number: 3,
    categorySlug: "healthcare-impact",
    category: "Healthcare Impact",
    name: "Prof. Muhammad Ali Pate",
    role: "Coordinating Minister of Health and Social Welfare",
    ...asset(3, "healthcare-impact"),
    alt: "Prof. Muhammad Ali Pate",
  },
  {
    number: 4,
    categorySlug: "community-development",
    category: "Community Development",
    name: "Otto Orondaam",
    role: "Founder, Slum2School Africa",
    ...asset(4, "community-development"),
    alt: "Otto Orondaam",
  },
  {
    number: 5,
    categorySlug: "agricultural-impact",
    category: "Agricultural Impact",
    name: "Babban Gona",
    representative: { name: "Kola Masha", title: "Founder and Managing Director" },
    ...asset(5, "agricultural-impact"),
    alt: "Kola Masha, Founder and Managing Director of Babban Gona",
  },
  {
    number: 6,
    categorySlug: "public-institution-excellence",
    category: "Public Institution Excellence",
    name: "Nigeria Customs Service (NCS)",
    representative: { name: "Bashir Adewale Adeniyi", title: "Comptroller-General" },
    ...asset(6, "public-institution-excellence"),
    alt: "Bashir Adewale Adeniyi, Comptroller-General of the Nigeria Customs Service",
  },
  {
    number: 7,
    categorySlug: "infrastructure-impact",
    category: "Infrastructure Impact",
    name: "NNPC Limited",
    project: "OB3 Gas Pipeline Project",
    representative: { name: "Engr. Bashir Bayo Ojulari", title: "Group Chief Executive Officer" },
    ...asset(7, "infrastructure-impact"),
    alt: "Engr. Bashir Bayo Ojulari, Group Chief Executive Officer of NNPC Limited",
  },
  {
    number: 8,
    categorySlug: "digital-innovation",
    category: "Digital Innovation",
    name: "Federal Ministry of Education",
    project: "Learner Identification Number (LIN) System",
    representative: { name: "Dr. Maruf Olatunji Alausa", title: "Honourable Minister of Education" },
    ...asset(8, "digital-innovation"),
    alt: "Dr. Maruf Olatunji Alausa, Honourable Minister of Education",
  },
  {
    number: 9,
    categorySlug: "security-impact",
    category: "Security Impact",
    name: "National Counter Terrorism Centre (NCTC)",
    representative: { name: "Maj. Gen. Adamu Garba Laka", title: "National Coordinator" },
    ...asset(9, "security-impact"),
    alt: "Maj. Gen. Adamu Garba Laka, National Coordinator of the National Counter Terrorism Centre",
  },
  {
    number: 10,
    categorySlug: "youth-development-impact",
    category: "Youth Development Impact",
    name: "Tony Elumelu Foundation (TEF)",
    representative: { name: "Somachi Chris-Asoluka", title: "Chief Executive Officer" },
    ...asset(10, "youth-development-impact"),
    alt: "Somachi Chris-Asoluka, Chief Executive Officer of the Tony Elumelu Foundation",
  },
];

export function awardeeForCategory(slug: string): Awardee | undefined {
  return AWARDEES_2026.find((a) => a.categorySlug === slug);
}
