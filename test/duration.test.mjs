import assert from "node:assert/strict";
import { test } from "node:test";
import { formatDuration, parseDuration } from "../src/duration.mjs";

test("single units", () => {
  assert.equal(parseDuration("90s"), 90_000);
  assert.equal(parseDuration("15m"), 900_000);
  assert.equal(parseDuration("2h"), 7_200_000);
  assert.equal(parseDuration("250ms"), 250);
});

test("combined units add up", () => {
  assert.equal(parseDuration("1h30m"), 5_400_000);
  assert.equal(parseDuration("1d2h"), 93_600_000);
  assert.equal(parseDuration("2m30s"), 150_000);
});

test("rejects what it cannot parse", () => {
  assert.throws(() => parseDuration(""), TypeError);
  assert.throws(() => parseDuration("soon"), SyntaxError);
  assert.throws(() => parseDuration("10x"), SyntaxError);
});

test("formats back to the shortest form", () => {
  assert.equal(formatDuration(5_400_000), "1h30m");
  assert.equal(formatDuration(0), "0s");
  assert.equal(parseDuration(formatDuration(93_600_250)), 93_600_250);
});
