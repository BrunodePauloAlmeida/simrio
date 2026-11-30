import { test } from "node:test";
import assert from "node:assert/strict";
import { version } from "../src/version.ts";

test("the package has a version", () => {
  assert.equal(version, "0.1.0");
});
