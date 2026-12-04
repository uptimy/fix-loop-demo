import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { build } from "../build.mjs";

test("the storefront lists every product", () => {
  const out = mkdtempSync(join(tmpdir(), "store-"));
  build(out);
  const html = readFileSync(join(out, "index.html"), "utf8");
  for (const name of ["Espresso beans", "Filter roast", "Hand grinder"]) {
    assert.match(html, new RegExp(name));
  }
});

test("the prices API is served at /api/prices.json and /api/v1/prices.json", () => {
  const out = mkdtempSync(join(tmpdir(), "store-"));
  build(out);
  const legacy = readFileSync(join(out, "api/prices.json"), "utf8");
  const v1 = readFileSync(join(out, "api/v1/prices.json"), "utf8");
  assert.equal(legacy, v1);
  assert.equal(JSON.parse(legacy).length, 3);
});
