// Full-length SAT mock tests shown in the "Mock tests" section of the SAT page.
// A test with `load` is playable; `comingSoon` ones render as disabled cards.
// To publish a new Reading & Writing test, drop its JSON in src/data/sat/ and
// point `load` at it (remove `comingSoon`).
export const SAT_MODULE_MINUTES = 32;
export const SAT_MODULE_QUESTIONS = 27;

export const SAT_RW_MOCK_TESTS = [
  { id: "rw-1", number: 1, title: "Reading & Writing Mock Test 1", comingSoon: true },
  { id: "rw-2", number: 2, title: "Reading & Writing Mock Test 2", load: () => import("./sat/rw_test2.json") },
  { id: "rw-3", number: 3, title: "Reading & Writing Mock Test 3", load: () => import("./sat/rw_test3.json") },
];

export const SAT_MATH_MOCK_TESTS = [
  { id: "math-1", number: 1, title: "Math Mock Test 1", comingSoon: true },
  { id: "math-2", number: 2, title: "Math Mock Test 2", comingSoon: true },
];

export function findSatMock(id) {
  return [...SAT_RW_MOCK_TESTS, ...SAT_MATH_MOCK_TESTS].find((t) => t.id === id) || null;
}

const storageKey = (id) => `scholarcompass-sat-mock-${id}`;

// Best score is kept on this device only.
export function loadMockBest(id) {
  try {
    const raw = window.localStorage.getItem(storageKey(id));
    if (!raw) return null;
    const v = JSON.parse(raw);
    return Number.isFinite(v?.correct) && Number.isFinite(v?.total) ? v : null;
  } catch (e) {
    return null;
  }
}

export function saveMockResult(id, { correct, total }) {
  try {
    const best = loadMockBest(id);
    if (best && best.correct >= correct) return;
    window.localStorage.setItem(
      storageKey(id),
      JSON.stringify({ correct, total, date: new Date().toISOString() }),
    );
  } catch (e) {
    // storage unavailable: skip silently
  }
}
