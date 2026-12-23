import type { projects } from "./data";
type Project = (typeof projects)[number];
export type Search = { q: string; mode: string; type: string; filter: string };
export const filters = [
  "Newest",
  "Highest ROI",
  "Luxury",
  "Ready To Move",
  "Under construction",
];

export type Params = Record<string, string | string[] | undefined>;
export function parseSearch({ q, mode, type, filter }: Params): Search {
  return {
    q: typeof q === "string" ? q.trim() : "",
    mode: mode === "Buy" || mode === "Rent" || mode === "AI" ? mode : "",
    type: type === "Residential" || type === "Commercial" ? type : "",
    filter: filters.find((item) => item === filter) ?? filters[0],
  };
}
const ignore = new Set([
  "show",
  "me",
  "a",
  "in",
  "find",
  "for",
  "buy",
  "the",
  "i",
  "want",
  "to",
  "properties",
  "property",
]);
function normalize(text: string) {
  return text
    .toLowerCase()
    .replaceAll("gurugram", "gurgaon")
    .replace(/(\d)\s*bhk/g, "$1 bhk");
}
// The exported catalogue contains only residential projects under construction for sale.
export function matchesSearch(
  project: Project,
  { q, mode, type, filter }: Search,
) {
  if (mode === "Rent" || type === "Commercial" || filter === "Ready To Move")
    return false;
  if (filter === "Luxury" && project.tag !== "Luxury") return false;
  if (filter === "Highest ROI" && project.tag !== "High ROI") return false;
  const words = normalize(
    [
      project.area,
      project.name,
      project.builder,
      project.tag,
      project.rooms,
    ].join(" "),
  );
  const query = normalize(q);
  const bedrooms = query.match(/\b(\d+) bhk\b/)?.[1];
  if (bedrooms && !project.rooms.split(/\D+/).includes(bedrooms)) return false;
  const terms = query
    .replace(/\b\d+ bhk\b/, " ")
    .split(/[^a-z0-9]+/)
    .filter((term) => term && !ignore.has(term));
  return terms.every((term) =>
    /^\d+$/.test(term)
      ? words.split(/\D+/).includes(term)
      : words.includes(term),
  );
}
