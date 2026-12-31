import { useState } from "react";
import {
  SAT_RW_MOCK_TESTS,
  SAT_MATH_MOCK_TESTS,
  SAT_MODULE_MINUTES,
  loadMockBest,
} from "../data/satMockTests.js";
import { satMockHref } from "../router.js";

// "Mock tests" block shown at the end of the SAT English and SAT Math boxes.
export default function SatMockTests({ subject }) {
  const isMath = subject === "math";
  const tests = isMath ? SAT_MATH_MOCK_TESTS : SAT_RW_MOCK_TESTS;
  const [bests] = useState(() => Object.fromEntries(tests.map((t) => [t.id, loadMockBest(t.id)])));

  return (
    <div className="sat-mock" aria-labelledby={`sat-mock-${subject}-heading`}>
      <h3 id={`sat-mock-${subject}-heading`} className="sat-mock__title">
        Mock tests
      </h3>
      <p className="sat-mock__lede">
        {isMath
          ? "Full-length Digital SAT Math mock tests are on the way."
          : `Full-length Digital SAT-style tests: 2 modules, 54 questions, ${SAT_MODULE_MINUTES * 2} minutes, with answer explanations afterwards.`}
      </p>
      <ul className="sat-mock__list">
        {tests.map((test) => {
          const best = bests[test.id];
          const inner = (
            <>
              <span className="sat-mock__num" aria-hidden="true">
                {test.number}
              </span>
              <span className="sat-mock__text">
                <span className="sat-mock__name">{test.title}</span>
                <span className="sat-mock__meta">
                  {test.comingSoon
                    ? "Coming soon"
                    : best
                      ? `Best score: ${best.correct}/${best.total}`
                      : `2 modules · 54 questions · ${SAT_MODULE_MINUTES * 2} min`}
                </span>
              </span>
              {!test.comingSoon && (
                <span className="sat-mock__arrow" aria-hidden="true">
                  →
                </span>
              )}
            </>
          );
          return (
            <li key={test.id}>
              {test.comingSoon ? (
                <div className="sat-mock__item is-disabled" aria-disabled="true">
                  {inner}
                </div>
              ) : (
                <a className="sat-mock__item" href={satMockHref(test.id)}>
                  {inner}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
