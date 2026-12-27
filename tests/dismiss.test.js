import assert from "node:assert/strict";
import test from "node:test";
import { shouldDismiss } from "../src/lib/dismiss.js";

test("closes past a quarter of the sheet's height", () => {
  assert.equal(shouldDismiss({ y: 201, velocity: 0, height: 800 }), true);
  assert.equal(shouldDismiss({ y: 199, velocity: 0, height: 800 }), false);
});

test("a quick flick decides, whatever the distance", () => {
  assert.equal(shouldDismiss({ y: 20, velocity: 600, height: 800 }), true);
  assert.equal(shouldDismiss({ y: 300, velocity: -600, height: 800 }), false);
});
