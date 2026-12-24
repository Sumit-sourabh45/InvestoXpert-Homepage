export const filters = [
  "Newest",
  "Highest ROI",
  "Luxury",
  "Ready To Move",
  "Under construction",
];
export type Params = Record<string, string | string[] | undefined>;
function text(value: Params[string]) {
  return typeof value === "string" ? value.trim() : "";
}
export function parseSearch(params: Params) {
  const { mode, type, filter } = params;
  const page = Number(text(params.page));
  return {
    q: text(params.q),
    city: text(params.city).toLowerCase(),
    id: text(params.id),
    mode: mode === "Buy" || mode === "Rent" || mode === "AI" ? mode : "",
    type:
      type === "Residential" || type === "Commercial" || type === "Plot"
        ? type
        : "",
    filter: filters.find((f) => f === filter) ?? filters[0],
    page: Number.isSafeInteger(page) && page > 0 ? page : 1,
    all: params.all === "1",
  };
}
export type Search = ReturnType<typeof parseSearch>;

export function projectQuery({ city, q, type, filter, page, all }: Search) {
  const query = new URLSearchParams({ limit: "4", page: String(page) });
  const bedrooms = q.match(/\b(\d+)\s*bhk\b/i);
  if (bedrooms) query.set("bhk", bedrooms[1]);
  const keyword = q
    .replace(/gurugram/gi, "Gurgaon")
    .replace(/\b\d+\s*bhk\b/i, "")
    .replace(/^(show me\s+|find\s+)?(a\s+)?(in\s+)?/i, "")
    .trim();
  if (keyword) query.set("q", keyword);
  if (city) query.set("city", city);
  if (type) query.set("type", type.toLowerCase());
  if (filter === "Highest ROI") query.set("sort", "roi");
  if (filter === "Luxury") query.set("tag", "luxury");
  if (filter === "Ready To Move") query.set("status", "ready_to_move");
  if (filter === "Under construction")
    query.set("status", "under_construction");
  if (!all && !city && !q && !type && filter === "Newest")
    query.set("featured", "true");
  return query;
}

export function resultsUrl(values: Partial<Search>) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(values)) {
    if (value) params.set(key, value === true ? "1" : String(value));
  }
  return "/?" + params.toString() + "#projects";
}
