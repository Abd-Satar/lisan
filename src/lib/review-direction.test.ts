import { test } from "node:test";
import assert from "node:assert/strict";
import { directionsFor, resolveReviewDirection } from "./review-direction";

test("the URL parameter wins over the remembered choice, which wins over the default", () => {
  assert.equal(resolveReviewDirection("ar-en", "mixed"), "ar-en");
  assert.equal(resolveReviewDirection(undefined, "ar-en"), "ar-en");
  assert.equal(resolveReviewDirection("sideways", "nonsense"), "en-ar");
  assert.equal(resolveReviewDirection(undefined, undefined), "en-ar");
});

test("each choice draws on its own stored direction; mixed draws on both", () => {
  assert.deepEqual(directionsFor("en-ar"), ["EN_AR"]);
  assert.deepEqual(directionsFor("ar-en"), ["AR_EN"]);
  assert.deepEqual(directionsFor("mixed"), ["EN_AR", "AR_EN"]);
});
