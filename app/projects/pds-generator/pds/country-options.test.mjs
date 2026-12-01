import test from "node:test";
import assert from "node:assert/strict";
import countries from "world-countries";
import { getCountryOptions } from "./country-options.ts";

test("country options include every unique country in alphabetical order", () => {
  const options = getCountryOptions(countries);
  const names = options.map((country) => country.name);

  assert.equal(options.length, countries.length);
  assert.equal(new Set(names).size, names.length);
  assert.equal(new Set(options.map((country) => country.code)).size, options.length);
  assert.ok(names.includes("Philippines"));
  assert.deepEqual(names, [...names].sort((a, b) => a.localeCompare(b)));
});
