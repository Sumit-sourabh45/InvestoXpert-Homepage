import { test } from "node:test";
import assert from "node:assert/strict";
import { projects } from "../src/data.ts";
import { matchesSearch, parseSearch } from "../src/search.ts";
function results(q, options = {}) {
  return projects
    .filter((p) =>
      matchesSearch(p, {
        q,
        mode: "Buy",
        type: "Residential",
        filter: "Newest",
        ...options,
      }),
    )
    .map((p) => p.builder);
}
test("matches the location, builder and project name", () => {
  assert.deepEqual(results("Noida"), ["Ace"]);
  assert.deepEqual(results("M3M"), ["M3M"]);
  assert.deepEqual(results("Urban Oasis"), ["Emaar"]);
});
test("recognizes city aliases and bedroom counts", () => {
  assert.deepEqual(results("Show me a 3BHK in gurugram", { mode: "AI" }), [
    "Adani",
    "Emaar",
  ]);
  assert.deepEqual(results("1 bhk in Gurgaon"), []);
});
test("filters combine with the search", () => {
  assert.deepEqual(results("gurgaon", { filter: "Highest ROI" }), ["Emaar"]);
  assert.deepEqual(results("Noida", { filter: "Luxury" }), []);
});
test("unavailable inventory gives an empty result", () => {
  for (const options of [
    { mode: "Rent" },
    { type: "Commercial" },
    { filter: "Ready To Move" },
  ])
    assert.deepEqual(results("", options), []);
});

test("only supported query parameters reach the search form and results", () => {
  assert.deepEqual(
    parseSearch({
      q: " Noida ",
      mode: "Buy",
      type: "Residential",
      filter: "Luxury",
      extra: "ignored",
    }),
    { q: "Noida", mode: "Buy", type: "Residential", filter: "Luxury" },
  );
  assert.deepEqual(
    parseSearch({
      q: ["a", "b"],
      mode: "unsupported",
      type: "invalid",
      filter: "unknown",
    }),
    parseSearch({}),
  );
});
