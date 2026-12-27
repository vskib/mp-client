import assert from "node:assert/strict";
import test from "node:test";
import { readProject, withProject } from "../src/lib/projectUrl.js";

test("reads a known project and ignores anything else", () => {
  assert.equal(readProject("?project=lys", ["lys"]), "lys");
  assert.equal(readProject("?project=nope", ["lys"]), null);
  assert.equal(readProject("", ["lys"]), null);
});

test("changes only the project part of the address", () => {
  assert.equal(
    withProject("https://x.app/?a=1#projects", "lys"),
    "/?a=1&project=lys#projects",
  );
  assert.equal(
    withProject("https://x.app/?project=lys&fbclid=x#projects", null),
    "/?fbclid=x#projects",
  );
  assert.equal(withProject("https://x.app/?project=lys", null), "/");
});
