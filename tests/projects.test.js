import assert from "node:assert/strict";
import { statSync } from "node:fs";
import test from "node:test";
import { projects } from "../src/data/portfolio.js";

const size = (path) =>
  statSync(new URL(`../public${path}`, import.meta.url)).size;
const byId = (id) => projects.find((p) => p.id === id);

test("projects are in the chosen order", () => {
  assert.deepEqual(
    projects.map((p) => p.id),
    ["tindaflow", "diamond-hitters", "arachnex", "lys", "charrette", "tala-banga"],
  );
});

test("every screenshot exists", () => {
  for (const p of projects)
    for (const path of [p.image, p.imageMobile].filter(Boolean))
      assert.ok(size(path) > 0, path);
});

test("the new screenshots are under 100 KB", () => {
  for (const id of ["tindaflow", "diamond-hitters", "lys"])
    for (const kind of ["image", "imageMobile"])
      assert.ok(size(byId(id)[kind]) < 100 * 1024);
});

test("Diamond Hitters links to its demo and says the data is a sample", () => {
  const p = byId("diamond-hitters");
  assert.equal(p.imageNote, "Sample data shown");
  assert.equal(p.accent, "#0047AB");
  assert.equal(p.github, "https://github.com/vskib/diahitters");
  assert.equal(p.demo, "https://diahittersofficial.vercel.app/demo");
});

test("Loaf keeps its old id and links to the address that works", () => {
  const p = byId("lys");
  assert.equal(p.name, "Loaf");
  assert.equal(p.accent, "#A03E00");
  assert.equal(p.github, "https://github.com/vskib/dailyloaf");
  assert.equal(p.demo, "https://vskib.github.io/dailyloaf/");
});
