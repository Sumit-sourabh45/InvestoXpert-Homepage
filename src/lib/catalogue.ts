export type Project = {
  id: string;
  name: string;
  location: string;
  priceLabel: string;
  configLabel: string;
  possessionLabel: string;
  roiScore: number;
  tagLabel: string | null;
  image: string;
  builder: { id: string; name: string; logo: string };
  reraRegistered: boolean;
  type: string;
  status: string;
  citySlug: string;
};
export type City = {
  name: string;
  slug: string;
  avgPricePerSqft: number;
  image: string;
  projectCount: number;
};
export type Listings = {
  data: Project[];
  meta: {
    page: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
  };
};
export type Suggestion = {
  id: string;
  label: string;
  sublabel: string;
  type: string;
  params: { q?: string; city?: string; id?: string };
};

const photos: Record<string, string> = {
  "project-samsara.jpg": "project0",
  "project-ace.png": "project1",
  "project-m3m.jpg": "project2",
  "project-emaar.jpg": "project3",
};
export function projectPhoto(url: string) {
  return photos[url.split("/").pop()!] ?? "project0";
}
const logos: Record<string, string> = {
  adani: "builder0",
  ace: "builder1",
  m3m: "builder2",
  "palm-olympia": "palm",
};
export function builderLogo(id: string) {
  return logos[id] ?? id;
}
