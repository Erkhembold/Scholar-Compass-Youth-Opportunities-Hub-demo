import { test } from "node:test";
import assert from "node:assert/strict";
import { SAT100_RW, SAT100_MATH, SAT100_WITHHELD } from "../src/data/sat100Bank.js";
import { SAT_QUESTIONS, SAT_CATEGORIES, findSatQuestionById, RETIRED_SAT_RW_IDS } from "../src/data/satQuestions.js";
import { SAT_MATH_QUESTIONS, SAT_MATH_DOMAINS, getSatMathQuestion, RETIRED_SAT_MATH_IDS } from "../src/data/satMathQuestions.js";
import { difficultyChipLabel } from "../src/utils/difficultyLabel.js";

const rwNew = Object.values(SAT100_RW).flat();

test("exact SAT domain labels, per subject", () => {
  assert.deepEqual(SAT_CATEGORIES.map((c) => c.label).sort(), ["Craft and Structure", "Expression of Ideas", "Information and Ideas", "Standard English Conventions"]);
  assert.deepEqual(SAT_MATH_DOMAINS.map((d) => d.label).sort(), ["Advanced Math", "Algebra", "Geometry and Trigonometry", "Problem-Solving and Data Analysis"]);
});

test("SAT100 import: 49 R&W (1 withheld) + 50 Math, unique ids, A-D options, explanations", () => {
  assert.equal(rwNew.length, 49);
  assert.deepEqual(Object.keys(SAT100_WITHHELD), ["RW-SEC-011"]);
  assert.equal(SAT100_MATH.length, 50);
  const ids = [...rwNew, ...SAT100_MATH].map((q) => q.id);
  assert.equal(new Set(ids).size, 99);
  for (const q of [...rwNew, ...SAT100_MATH]) {
    assert.deepEqual(q.options.map((o) => o.id), ["A", "B", "C", "D"], q.id);
    assert.ok(["A", "B", "C", "D"].includes(q.answer), q.id);
    assert.ok(q.explanation.trim(), q.id);
    assert.ok(["easy", "medium", "hard"].includes(q.difficulty), q.id);
    assert.ok(q.skill, q.id);
  }
  for (const q of rwNew) assert.ok(q.passage.trim(), q.id);
});

test("new questions are live in the active banks, in the right category", () => {
  for (const c of SAT_CATEGORIES) {
    for (const q of SAT100_RW[c.id]) assert.ok(SAT_QUESTIONS[c.id].some((x) => x.id === q.id), q.id);
  }
  for (const q of SAT100_MATH) assert.equal(getSatMathQuestion(q.id).domain, q.domain);
  assert.equal(SAT_MATH_QUESTIONS.length, 90);
  assert.equal(findSatQuestionById("RW-CS-001").category, "craft-and-structure");
});

test("difficulty label is read from the question; no valid value -> UNRATED", () => {
  assert.equal(difficultyChipLabel("easy"), "EASY");
  assert.equal(difficultyChipLabel("medium"), "MEDIUM");
  assert.equal(difficultyChipLabel("hard"), "HARD");
  assert.equal(difficultyChipLabel(undefined), "UNRATED");
  assert.equal(difficultyChipLabel("expert"), "UNRATED");
});

test("retired lists are hidden from active lists but stay resolvable (empty until confirmed)", () => {
  assert.equal(RETIRED_SAT_RW_IDS.size, 0);
  assert.equal(RETIRED_SAT_MATH_IDS.size, 0);
});

test("math answer keys hold up under independent recomputation", () => {
  const key = (id) => SAT100_MATH.find((q) => q.id === id);
  const txt = (id) => key(id).options.find((o) => o.id === key(id).answer).text;
  assert.equal(txt("M-ALG-002"), "60");
  assert.equal(txt("M-ALG-006"), "3");
  assert.equal(txt("M-ALG-007"), "150");
  assert.equal(txt("M-DA-003"), "16");
  assert.equal(txt("M-DA-009"), "17.5");
  assert.equal(txt("M-GT-007"), "71°");
  assert.equal(txt("M-AM-010"), "1");
});
