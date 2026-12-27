import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const files = [
  "index.html",
  "tailwind.config.js",
  ...readdirSync(new URL("src/", root), { recursive: true })
    .map((f) => `src/${f.replaceAll("\\", "/")}`)
    .filter((f) => /\.(jsx?|css)$/.test(f)),
];

test("the old fonts and italic accents are gone", () => {
  for (const file of files)
    assert.doesNotMatch(
      read(file),
      /Instrument Serif|Instrument\+Serif|\bInter\b|JetBrains|\bitalic\b|<em>/,
      file,
    );
});

test("the page loads both fonts", () => {
  const html = read("index.html");
  assert.match(html, /family=Anybody:wdth,wght@75\.\.150,700\.\.900/);
  assert.match(html, /family=Atkinson\+Hyperlegible\+Next:wght@400\.\.700/);
});
