import { test } from "node:test";
import assert from "node:assert/strict";
import { parseSearch, projectQuery, resultsUrl } from "../src/search.ts";
const query = (params) => Object.fromEntries(projectQuery(parseSearch(params)));

test("homepage requests four featured listings and supports all pages", () => {
  assert.deepEqual(query({}), { limit: "4", page: "1", featured: "true" });
  assert.deepEqual(query({ all: "1", page: "2" }), { limit: "4", page: "2" });
});
test("combines location, property type and ROI ordering", () => {
  assert.deepEqual(
    query({ city: "Noida", type: "Commercial", filter: "Highest ROI" }),
    { limit: "4", page: "1", city: "noida", type: "commercial", sort: "roi" },
  );
});
test("maps status and tag labels", () => {
  assert.equal(query({ filter: "Ready To Move" }).status, "ready_to_move");
  assert.equal(
    query({ filter: "Under construction" }).status,
    "under_construction",
  );
  assert.equal(query({ filter: "Luxury" }).tag, "luxury");
});
test("parses bedroom requests without matching digits in builder names", () => {
  assert.equal(query({ q: "M3M" }).bhk, undefined);
  assert.deepEqual(query({ q: "Show me a 3BHK in gurugram" }), {
    q: "Gurgaon",
    bhk: "3",
    limit: "4",
    page: "1",
  });
});
test("encodes suggestions and ignores malformed or unknown parameters", () => {
  assert.equal(
    resultsUrl({ q: "A & B", city: "pune" }),
    "/?q=A+%26+B&city=pune#projects",
  );
  assert.deepEqual(
    parseSearch({
      q: ["x"],
      page: "0",
      mode: "X",
      filter: "invalid",
      fail: "1",
    }),
    parseSearch({}),
  );
});
