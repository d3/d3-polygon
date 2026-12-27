import assert from "node:assert";
import {it} from "vitest";
import {polygonContains} from "../src/index.js";

it("polygonContains(polygon, point) returns the expected value for closed counterclockwise polygons", () => {
  assert.strictEqual(polygonContains([[0, 0], [0, 1], [1, 1], [1, 0], [0, 0]], [0.5, 0.5]), true);
  assert.strictEqual(polygonContains([[0, 0], [0, 1], [1, 1], [1, 0], [0, 0]], [1.5, 0.5]), false);
  assert.strictEqual(polygonContains([[0, 0], [0, 1], [1, 1], [1, 0], [0, 0]], [-0.5, 0.5]), false);
  assert.strictEqual(polygonContains([[0, 0], [0, 1], [1, 1], [1, 0], [0, 0]], [0.5, 1.5]), false);
  assert.strictEqual(polygonContains([[0, 0], [0, 1], [1, 1], [1, 0], [0, 0]], [0.5, -0.5]), false);
});

it("polygonContains(polygon, point) returns the expected value for closed clockwise polygons", () => {
  assert.strictEqual(polygonContains([[0, 0], [1, 0], [1, 1], [0, 1], [0, 0]], [0.5, 0.5]), true);
  assert.strictEqual(polygonContains([[1, 1], [3, 2], [2, 3], [1, 1]], [1.5, 1.5]), true);
});

it("polygonContains(polygon, point) returns the expected value for open counterclockwise polygons", () => {
  assert.strictEqual(polygonContains([[0, 0], [0, 1], [1, 1], [1, 0]], [0.5, 0.5]), true);
});

it("polygonContains handles very small and very large triangles", () => {
  for (const k of [1e-200, 6e-163, 1e200]) {
    const triangle = [[0, 0], [4 * k, 0], [0, 4 * k]];
    assert.strictEqual(polygonContains(triangle, [k, k]), true);
    assert.strictEqual(polygonContains(triangle, [3 * k, 2 * k]), false);
  }
  const m = Number.MIN_VALUE;
  assert.strictEqual(polygonContains([[32, 8], [0, 0], [0, 8]], [m, m]), true);
});

it("polygonContains(polygon, point) returns the expected value for open clockwise polygons", () => {
  assert.strictEqual(polygonContains([[0, 0], [1, 0], [1, 1], [0, 1]], [0.5, 0.5]), true);
  assert.strictEqual(polygonContains([[1, 1], [3, 2], [2, 3]], [1.5, 1.5]), true);
});
