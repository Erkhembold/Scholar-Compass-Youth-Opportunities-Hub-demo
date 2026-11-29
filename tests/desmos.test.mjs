import test from "node:test";
import assert from "node:assert/strict";
import { desmosScriptUrl, DESMOS_DEMO_KEY, DESMOS_OPTIONS } from "../src/utils/desmos.js";

test("desmos script url uses the key and the v1.11 API", () => {
  assert.match(desmosScriptUrl("abc"), /^https:\/\/www\.desmos\.com\/api\/v1\.11\/calculator\.js\?apiKey=abc$/);
  assert.ok(desmosScriptUrl("").includes(DESMOS_DEMO_KEY));
});
test("desmos options keep the SAT-style keypad and expression list", () => {
  assert.equal(DESMOS_OPTIONS.keypad, true);
  assert.equal(DESMOS_OPTIONS.expressions, true);
  assert.equal(DESMOS_OPTIONS.links, false);
});
