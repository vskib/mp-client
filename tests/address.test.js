import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

for (const path of ["index.html", "public/robots.txt", "public/sitemap.xml"])
  test(`${path} points at the live address`, () => {
    assert.ok(!read(path).includes("mp-client-vert"));
    assert.ok(read(path).includes("https://devkib.vercel.app"));
  });

test("the page may use the whole screen, so safe areas have a size", () => {
  assert.match(read("index.html"), /name="viewport"[^>]*viewport-fit=cover/);
});
