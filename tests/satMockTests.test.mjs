import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { SAT_RW_MOCK_TESTS, SAT_MATH_MOCK_TESTS } from "../src/data/satMockTests.js";

const DOMAINS = {
  "Craft and Structure": 7,
  "Information and Ideas": 7,
  "Standard English Conventions": 7,
  "Expression of Ideas": 6,
};

test("every playable mock test has a data file with 2 x 27 well-formed questions", () => {
  for (const t of SAT_RW_MOCK_TESTS.filter((x) => !x.comingSoon)) {
    const file = `../src/data/sat/rw_test${t.number}.json`;
    const qs = JSON.parse(readFileSync(new URL(file, import.meta.url), "utf8"));
    assert.equal(qs.length, 54, t.id);
    assert.equal(new Set(qs.map((q) => q.id)).size, 54, `${t.id} unique ids`);
    for (const m of [1, 2]) {
      const mod = qs.filter((q) => q.module === m);
      assert.equal(mod.length, 27, `${t.id} module ${m}`);
      for (const [d, n] of Object.entries(DOMAINS)) {
        assert.equal(mod.filter((q) => q.domain === d).length, n, `${t.id} m${m} ${d}`);
      }
    }
    for (const q of qs) {
      assert.deepEqual(Object.keys(q.options), ["A", "B", "C", "D"], q.id);
      assert.ok(q.options[q.correct_answer], `${q.id} correct answer exists`);
      assert.equal(new Set(Object.values(q.options)).size, 4, `${q.id} distinct options`);
      const words = q.passage.trim().split(/\s+/).length;
      assert.ok(words >= 25 && words <= 120, `${q.id} passage length ${words}`);
      assert.ok(q.explanation && q.question, q.id);
    }
  }
});

test("mock test ids are unique and math has no playable test yet", () => {
  const ids = [...SAT_RW_MOCK_TESTS, ...SAT_MATH_MOCK_TESTS].map((t) => t.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(SAT_MATH_MOCK_TESTS.every((t) => t.comingSoon));
});
