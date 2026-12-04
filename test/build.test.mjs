import { test } from "node:test";
import assert from "node:assert/strict";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { build } from "../build.mjs";

test("the storefront lists every product", () => {
  const out = mkdtempSync(join(tmpdir(), "store-"));
  build(out);
  const html = readFileSync(join(out, "index.html"), "utf8");
  for (const name of ["Espresso beans", "Filter roast", "Hand grinder"]) {
    assert.match(html, new RegExp(name));
  }
});

test("the prices API is served at /api/v1 and at the legacy /api path", () => {
  const out = mkdtempSync(join(tmpdir(), "store-"));
  build(out);
  const v1 = readFileSync(join(out, "api/v1/prices.json"), "utf8");
  const legacy = readFileSync(join(out, "api/prices.json"), "utf8");
  assert.equal(legacy, v1);
});

test("the CLI builds into dist/ root, which is what Pages serves", () => {
  const cwd = mkdtempSync(join(tmpdir(), "cli-"));
  mkdirSync(join(cwd, "src"));
  copyFileSync("src/products.json", join(cwd, "src/products.json"));
  execFileSync("node", [resolve("build.mjs")], { cwd });
  for (const f of ["index.html", "api/prices.json", "api/v1/prices.json"]) {
    assert.ok(existsSync(join(cwd, "dist", f)), `dist/${f} missing`);
  }
});
