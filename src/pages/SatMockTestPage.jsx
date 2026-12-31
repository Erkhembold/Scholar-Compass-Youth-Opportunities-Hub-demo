import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  findSatMock,
  saveMockResult,
  SAT_MODULE_MINUTES,
} from "../data/satMockTests.js";
import { XsOption } from "../components/exercise/ExerciseShell.jsx";

const MODULE_SECONDS = SAT_MODULE_MINUTES * 60;
const WARNING_SECONDS = 5 * 60;
const LETTERS = ["A", "B", "C", "D"];
const DOMAINS = [
  "Craft and Structure",
  "Information and Ideas",
  "Standard English Conventions",
  "Expression of Ideas",
];

function formatTime(total) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function NotFound({ message }) {
  return (
    <section className="section">
      <div className="section__inner">
        <h1 className="section__title">{message}</h1>
        <p className="section__lede">
          <a href="#/category/sat">Back to SAT.</a>
        </p>
      </div>
    </section>
  );
}

function QuestionBody({ q }) {
  return (
    <>
      <div className="exercise-runner__passage">{q.passage}</div>
      <p className="exercise-runner__prompt">{q.question}</p>
    </>
  );
}

export default function SatMockTestPage({ id }) {
  const test = findSatMock(id);
  const playable = !!test && !test.comingSoon && typeof test.load === "function";

  const [questions, setQuestions] = useState(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [phase, setPhase] = useState("intro"); // intro | module | between | results
  const [moduleNo, setModuleNo] = useState(1);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flags, setFlags] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(MODULE_SECONDS);
  const [confirming, setConfirming] = useState(false);
  const [reviewFilter, setReviewFilter] = useState("all");
  const endsAtRef = useRef(0);

  useEffect(() => {
    if (!playable) return undefined;
    let cancelled = false;
    test
      .load()
      .then((mod) => {
        if (!cancelled) setQuestions(mod.default || mod);
      })
      .catch(() => {
        if (!cancelled) setLoadFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [playable, test]);

  const moduleQuestions = useMemo(
    () => (questions ? questions.filter((q) => q.module === moduleNo) : []),
    [questions, moduleNo],
  );

  const finishModule = useCallback(() => {
    setConfirming(false);
    setPhase(moduleNo === 1 ? "between" : "results");
  }, [moduleNo]);

  // Countdown from a fixed end time so it cannot drift or be paused by re-renders.
  useEffect(() => {
    if (phase !== "module") return undefined;
    const tick = () => {
      const left = Math.max(0, Math.ceil((endsAtRef.current - Date.now()) / 1000));
      setSecondsLeft(left);
      if (left === 0) finishModule();
    };
    const timer = setInterval(tick, 500);
    return () => clearInterval(timer);
  }, [phase, finishModule]);

  // Leaving mid-module loses the attempt, so warn before a refresh or tab close.
  useEffect(() => {
    if (phase !== "module") return undefined;
    const warn = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [phase]);

  const result = useMemo(() => {
    if (phase !== "results" || !questions) return null;
    const byModule = { 1: { correct: 0, total: 0 }, 2: { correct: 0, total: 0 } };
    const byDomain = Object.fromEntries(DOMAINS.map((d) => [d, { correct: 0, total: 0 }]));
    let correct = 0;
    for (const q of questions) {
      const ok = answers[q.id] === q.correct_answer;
      byModule[q.module].total += 1;
      byDomain[q.domain].total += 1;
      if (ok) {
        correct += 1;
        byModule[q.module].correct += 1;
        byDomain[q.domain].correct += 1;
      }
    }
    return { correct, total: questions.length, byModule, byDomain };
  }, [phase, questions, answers]);

  useEffect(() => {
    if (result && test) saveMockResult(test.id, { correct: result.correct, total: result.total });
  }, [result, test]);

  function startModule(n) {
    setModuleNo(n);
    setIndex(0);
    setConfirming(false);
    setSecondsLeft(MODULE_SECONDS);
    endsAtRef.current = Date.now() + MODULE_SECONDS * 1000;
    setPhase("module");
  }

  function choose(q, letter) {
    setAnswers((a) => {
      const next = { ...a };
      if (next[q.id] === letter) delete next[q.id];
      else next[q.id] = letter;
      return next;
    });
  }

  function toggleFlag(q) {
    setFlags((f) => ({ ...f, [q.id]: !f[q.id] }));
  }

  if (!test) return <NotFound message="Mock test not found" />;
  if (!playable) return <NotFound message={`${test.title} is coming soon`} />;
  if (loadFailed) return <NotFound message="Couldn't load this test. Please try again." />;
  if (!questions) {
    return (
      <section className="section">
        <div className="section__inner">
          <p className="section__lede">Loading…</p>
        </div>
      </section>
    );
  }

  if (phase === "intro") {
    return (
      <section className="section test-intro">
        <div className="section__inner">
          <a className="detail__back" href="#/category/sat">
            ← Back to SAT
          </a>
          <h1 className="section__title">{test.title}</h1>
          <p className="section__lede">
            Two timed modules of 27 questions each, {SAT_MODULE_MINUTES} minutes per module. The
            timer starts as soon as you press Start.
          </p>
          <ul className="test-intro__facts">
            <li>Move freely within a module, flag questions to revisit, and submit when ready</li>
            <li>Once you submit Module 1 you can't go back to it</li>
            <li>
              Practice tests aren't adaptive like the real Digital SAT, so Module 2 is the same for
              everyone and your result is the number of correct answers, not a scaled 200–800 score
            </li>
            <li>Answers, explanations and a skill breakdown appear when you finish</li>
            <li>Your best score is saved on this device</li>
          </ul>
          <button type="button" className="btn btn--accent" onClick={() => startModule(1)}>
            Start Module 1
          </button>
        </div>
      </section>
    );
  }

  if (phase === "between") {
    const answered = questions.filter((q) => q.module === 1 && answers[q.id]).length;
    return (
      <section className="section test-intro">
        <div className="section__inner">
          <h1 className="section__title">Module 1 complete</h1>
          <p className="section__lede">
            You answered {answered} of 27 questions. Take a short breather. Module 2 has its own
            {" "}
            {SAT_MODULE_MINUTES}-minute timer, which starts when you press the button.
          </p>
          <button type="button" className="btn btn--accent" onClick={() => startModule(2)}>
            Start Module 2
          </button>
        </div>
      </section>
    );
  }

  if (phase === "module") {
    const q = moduleQuestions[index];
    const unanswered = moduleQuestions.filter((x) => !answers[x.id]).length;
    const warn = secondsLeft <= WARNING_SECONDS;
    return (
      <div className="test-runner">
        <div className={`test-timer ${warn ? "test-timer--warning" : ""}`}>
          <span className="test-timer__label">
            {test.title} · Module {moduleNo} of 2
          </span>
          <span className="test-timer__clock" role="timer" aria-label="Time left in this module">
            {formatTime(secondsLeft)}
          </span>
          <button type="button" className="btn btn--accent btn--small" onClick={() => setConfirming(true)}>
            Submit Module
          </button>
        </div>

        <div className="section test-runner__body">
          <div className="section__inner">
            {confirming && (
              <div className="sat-mock-confirm" role="alertdialog" aria-label="Submit module">
                <p>
                  {unanswered > 0
                    ? `You have ${unanswered} unanswered question${unanswered === 1 ? "" : "s"}. `
                    : "All questions answered. "}
                  Submit Module {moduleNo}? You can't return to it afterwards.
                </p>
                <div className="sat-mock-confirm__actions">
                  <button type="button" className="btn btn--ghost btn--small" onClick={() => setConfirming(false)}>
                    Keep working
                  </button>
                  <button type="button" className="btn btn--accent btn--small" onClick={finishModule}>
                    Submit Module {moduleNo}
                  </button>
                </div>
              </div>
            )}

            <div className="exercise-runner">
              <div className="exercise-runner__meta">
                <span>
                  Question {index + 1} of {moduleQuestions.length}
                </span>
                <button
                  type="button"
                  className={`sat-mock-flag${flags[q.id] ? " is-on" : ""}`}
                  aria-pressed={!!flags[q.id]}
                  onClick={() => toggleFlag(q)}
                >
                  {flags[q.id] ? "⚑ Marked for review" : "⚐ Mark for review"}
                </button>
              </div>

              <QuestionBody q={q} />
              <div className="xs-options" role="radiogroup" aria-label="Answer choices">
                {LETTERS.map((L) => (
                  <XsOption key={L} letter={L} selected={answers[q.id] === L} onClick={() => choose(q, L)}>
                    {q.options[L]}
                  </XsOption>
                ))}
              </div>

              <div className="exercise-runner__actions sat-mock-actions">
                <button
                  type="button"
                  className="btn btn--ghost btn--small"
                  disabled={index === 0}
                  onClick={() => setIndex((i) => Math.max(0, i - 1))}
                >
                  ← Back
                </button>
                <button
                  type="button"
                  className="btn btn--accent btn--small"
                  disabled={index === moduleQuestions.length - 1}
                  onClick={() => setIndex((i) => Math.min(moduleQuestions.length - 1, i + 1))}
                >
                  Next →
                </button>
              </div>

              <div className="sat-mock-grid" aria-label="Question navigator">
                {moduleQuestions.map((x, i) => (
                  <button
                    key={x.id}
                    type="button"
                    className={
                      "sat-mock-grid__btn" +
                      (i === index ? " is-current" : "") +
                      (answers[x.id] ? " is-answered" : "") +
                      (flags[x.id] ? " is-flagged" : "")
                    }
                    aria-label={`Question ${i + 1}${answers[x.id] ? ", answered" : ""}${flags[x.id] ? ", marked for review" : ""}`}
                    aria-current={i === index ? "true" : undefined}
                    onClick={() => setIndex(i)}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // results + review
  const pct = Math.round((result.correct / result.total) * 100);
  const reviewList = questions.filter(
    (q) => reviewFilter === "all" || answers[q.id] !== q.correct_answer,
  );
  return (
    <section className="section test-intro">
      <div className="section__inner">
        <a className="detail__back" href="#/category/sat">
          ← Back to SAT
        </a>
        <h1 className="section__title">{test.title}: results</h1>

        <div className="sat-mock-score">
          <span className="sat-mock-score__big">
            {result.correct}/{result.total}
          </span>
          <span className="sat-mock-score__sub">correct ({pct}%)</span>
        </div>
        <p className="section__lede">
          Module 1: {result.byModule[1].correct}/{result.byModule[1].total} · Module 2:{" "}
          {result.byModule[2].correct}/{result.byModule[2].total}. This is a practice result, not
          an official scaled SAT score.
        </p>

        <ul className="sat-overview__list sat-mock-domains">
          {DOMAINS.map((d) => {
            const r = result.byDomain[d];
            return (
              <li key={d} className="sat-overview__row">
                <div className="sat-overview__row-link">
                  <span className="sat-overview__row-label">{d}</span>
                  <span className="sat-overview__row-count">
                    {r.correct}/{r.total}
                  </span>
                  <div className="sat-overview__row-bar">
                    <div
                      className="sat-overview__row-bar-fill"
                      style={{ width: `${r.total ? (r.correct / r.total) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="sat-mock-review__head">
          <h2 className="detail__section-title">Review</h2>
          <div className="sat-mock-review__filters" role="group" aria-label="Filter review">
            <button
              type="button"
              className={`sat-mock-chip${reviewFilter === "all" ? " is-on" : ""}`}
              onClick={() => setReviewFilter("all")}
            >
              All questions
            </button>
            <button
              type="button"
              className={`sat-mock-chip${reviewFilter === "wrong" ? " is-on" : ""}`}
              onClick={() => setReviewFilter("wrong")}
            >
              Missed or skipped
            </button>
          </div>
        </div>

        {reviewList.length === 0 && <p className="section__lede">Nothing missed. Perfect score!</p>}

        {reviewList.map((q) => {
          const mine = answers[q.id];
          const ok = mine === q.correct_answer;
          const n = q.id.slice(-2);
          return (
            <article key={q.id} className="exercise-runner sat-mock-review__item">
              <div className="exercise-runner__meta">
                <span>
                  Module {q.module} · Question {Number(n)}
                </span>
                <span>{q.skill}</span>
                <span className={ok ? "sat-mock-verdict is-right" : "sat-mock-verdict is-wrong"}>
                  {ok ? "Correct" : mine ? "Incorrect" : "Skipped"}
                </span>
              </div>
              <QuestionBody q={q} />
              <div className="xs-options">
                {LETTERS.map((L) => (
                  <XsOption
                    key={L}
                    letter={L}
                    disabled
                    selected={mine === L}
                    correct={L === q.correct_answer}
                    wrong={mine === L && L !== q.correct_answer}
                  >
                    {q.options[L]}
                  </XsOption>
                ))}
              </div>
              <div className="exercise-runner__feedback exercise-runner__feedback--correct">
                <strong>Correct answer: {q.correct_answer}.</strong>
                <p>{q.explanation}</p>
              </div>
            </article>
          );
        })}

        <div className="sat-mock-results__actions">
          <a className="btn btn--accent" href="#/category/sat">
            Back to SAT
          </a>
        </div>
      </div>
    </section>
  );
}
