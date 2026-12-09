import { useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { supabase } from "../lib/supabaseClient.js";
import { WRITING_TASKS } from "../data/writingTasks.js";
import { WRITING_DAILY_LIMIT } from "../data/config.js";
import { recordActivity } from "../utils/streak.js";
import { submitEssay, fetchMyAssessments, countRecentEvaluations } from "../utils/writingAssessments.js";
import { writingAssessmentHref, writingAssessmentsHref } from "../router.js";
import WritingLivePanel from "../components/WritingLivePanel.jsx";
import WritingAssessmentView from "../components/WritingAssessmentView.jsx";
import WritingVisual from "../components/WritingVisual.jsx";

const MIN_TO_SUBMIT = 50;

function wordCount(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

// Drafts are kept in this browser only (never sent anywhere until submitted).
const draftKey = (userId, taskId) => `sc-writing-draft:${userId}:${taskId}`;
function loadDraft(key) {
  try {
    return window.localStorage.getItem(key) || "";
  } catch {
    return "";
  }
}
function saveDraft(key, text) {
  try {
    if (text) window.localStorage.setItem(key, text);
    else window.localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

function fmtClock(sec) {
  const neg = sec < 0;
  const a = Math.abs(sec);
  return `${neg ? "−" : ""}${Math.floor(a / 60)}:${String(a % 60).padStart(2, "0")}`;
}

export default function WritingTaskPage({ id }) {
  const { t } = useLanguage();
  const { user, loading: authLoading } = useAuth();
  const task = useMemo(() => WRITING_TASKS.find((x) => x.id === id), [id]);

  const [essay, setEssay] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [assessment, setAssessment] = useState(null);
  const [used, setUsed] = useState(null);
  const [past, setPast] = useState([]);

  // Optional timer: counts down from the suggested time and keeps counting
  // (negative) past zero. It never blocks writing or submitting.
  const [timerOn, setTimerOn] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    if (!timerOn) return undefined;
    const iv = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(iv);
  }, [timerOn]);

  // One request id per distinct essay: retrying the same text is safe (the
  // server returns the stored result instead of paying for a second AI call).
  const requestRef = useRef({ essay: null, id: null });

  // Draft autosave: restore once per task, then save shortly after typing stops.
  const [draftState, setDraftState] = useState("idle"); // idle | saved | unavailable
  const draftLoaded = useRef(null);
  const dKey = user && task ? draftKey(user.id, task.id) : null;
  useEffect(() => {
    if (!dKey || draftLoaded.current === dKey) return;
    draftLoaded.current = dKey;
    const d = loadDraft(dKey);
    if (d) {
      setEssay(d);
      setDraftState("saved");
    }
  }, [dKey]);
  useEffect(() => {
    if (!dKey || draftLoaded.current !== dKey || assessment) return undefined;
    const tm = setTimeout(() => setDraftState(saveDraft(dKey, essay) ? (essay ? "saved" : "idle") : "unavailable"), 800);
    return () => clearTimeout(tm);
  }, [essay, dKey, assessment]);

  useEffect(() => {
    let cancelled = false;
    if (!user || !supabase || !task) return undefined;
    countRecentEvaluations(user.id).then((n) => !cancelled && setUsed(n)).catch(() => {});
    fetchMyAssessments(user.id, { taskId: task.id, limit: 10 }).then((r) => !cancelled && setPast(r)).catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [user, task]);

  if (!task) {
    return (
      <section className="section">
        <div className="section__inner">
          <h1 className="section__title">{t("Task not found")}</h1>
          <p className="section__lede">
            <a href="#/category/ielts">{t("Back to IELTS")}</a>
          </p>
        </div>
      </section>
    );
  }

  const words = wordCount(essay);
  const underLimit = words > 0 && words < task.minWords;
  const left = used === null ? null : Math.max(0, WRITING_DAILY_LIMIT - used);
  const canSubmit = !!user && !submitting && words >= MIN_TO_SUBMIT && (left === null || left > 0);
  const secondsLeft = task.suggestedMinutes * 60 - elapsed;
  const progress = Math.min(100, Math.round((words / task.minWords) * 100));

  async function handleSubmit() {
    setError(null);
    setSubmitting(true);
    if (requestRef.current.essay !== essay) {
      requestRef.current = { essay, id: crypto.randomUUID() };
    }
    try {
      const a = await submitEssay({
        task,
        essayText: essay,
        requestId: requestRef.current.id,
        durationSeconds: timerOn ? elapsed : undefined,
      });
      setAssessment(a);
      if (dKey) saveDraft(dKey, "");
      setTimerOn(false);
      recordActivity("ielts_writing", task.id);
      setUsed((u) => (u === null ? u : u + 1));
      fetchMyAssessments(user.id, { taskId: task.id, limit: 10 }).then(setPast).catch(() => {});
    } catch (err) {
      setError({ message: err.message || "Something went wrong. Try again.", detail: err.detail || "" });
    } finally {
      setSubmitting(false);
    }
  }

  function reset() {
    setAssessment(null);
    setEssay("");
    setElapsed(0);
    setTimerOn(false);
    setError(null);
  }

  return (
    <section className="section">
      <div className="section__inner wr-page wr-page--wide">
        <a href="#/category/ielts" className="detail__back">
          ← {t("Back to IELTS")}
        </a>
        <p className="wr-page__kicker">
          {task.type === "task1" ? "Academic Task 1" : "Academic Task 2"} · {task.minWords}+ {t("words")} · ~{task.suggestedMinutes} {t("min")}
        </p>
        <h1 className="section__title">{task.title}</h1>
        <p className="section__lede wr-page__prompt">{task.prompt}</p>

        <WritingVisual visual={task.visual} />

        {task.dataTable && (
          <div className="wr-table-wrap">
            <table className="wr-table">
              <caption>{task.dataTable.caption}</caption>
              <thead>
                <tr>{task.dataTable.columns.map((c) => <th key={c}>{c}</th>)}</tr>
              </thead>
              <tbody>
                {task.dataTable.rows.map((r) => (
                  <tr key={r[0]}>{r.map((cell, i) => (i === 0 ? <th key={i} scope="row">{cell}</th> : <td key={i}>{cell}</td>))}</tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {authLoading ? null : !user ? (
          <p className="leaderboard-page__signin-note">
            <a href="#/signin">{t("Sign in")}</a> {t("to write an essay and get an AI assessment.")}
          </p>
        ) : left === 0 ? (
          <p className="leaderboard-page__signin-note">
            {t("You have used all of your AI assessments for the last 24 hours. Try again later.")}
          </p>
        ) : null}

        <div className="wr-split">
          <div className="wr-editor">
            <div className="wr-editor__bar">
              <button type="button" className="btn btn--ghost" onClick={() => setTimerOn((v) => !v)} disabled={!!assessment}>
                {timerOn ? t("Pause timer") : elapsed > 0 ? t("Resume timer") : t("Start timer")}
              </button>
              {(timerOn || elapsed > 0) && (
                <span className={`wr-timer ${secondsLeft < 0 ? "wr-timer--over" : ""}`} aria-live="off">
                  {fmtClock(secondsLeft)}
                </span>
              )}
            </div>

            <textarea
              className="wr-editor__text"
              value={essay}
              onChange={(e) => setEssay(e.target.value)}
              disabled={!user || submitting || !!assessment}
              rows={20}
              maxLength={6500}
              placeholder={t("Write your essay here…")}
              aria-label={t("Essay")}
            />
            <div className="wr-progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label={t("Word count progress")}>
              <span style={{ width: `${progress}%` }} className={progress >= 100 ? "wr-progress--done" : ""} />
            </div>
            <p className={`wr-editor__count ${underLimit ? "wr-editor__count--warn" : ""}`}>
              {words} {t("words")} ({t("minimum")} {task.minWords}
              {words > 0 && words < MIN_TO_SUBMIT ? `, ${t("at least")} ${MIN_TO_SUBMIT} ${t("to submit")}` : ""})
              {left !== null && user ? ` · ${left} ${t("AI assessments left (24 h)")}` : ""}
              {draftState === "saved" ? ` · ${t("Draft saved on this device")}` : ""}
              {draftState === "unavailable" ? ` · ${t("Draft cannot be saved in this browser")}` : ""}
            </p>

            {!assessment ? (
              <button type="button" className="btn btn--accent" disabled={!canSubmit} onClick={handleSubmit}>
                {submitting ? t("Assessing…") : t("Submit for assessment")}
              </button>
            ) : (
              <button type="button" className="btn btn--ghost" onClick={reset}>
                {t("Write another attempt")}
              </button>
            )}
          </div>

          <WritingLivePanel
            status={assessment ? "done" : submitting ? "working" : error ? "error" : "idle"}
            result={assessment?.result}
            taskType={task.type}
            error={error}
          />
        </div>

        {assessment && (
          <div style={{ marginTop: 28 }}>
            <h2 className="wr-group-title">{t("Detailed feedback")}</h2>
            <WritingAssessmentView
              result={assessment.result}
              taskType={task.type}
              wordCount={assessment.wordCount}
              essayText={essay}
            />
          </div>
        )}

        {user && past.length > 0 && (
          <section className="wr-past">
            <h2>{t("Your previous attempts on this task")}</h2>
            <ul>
              {past.map((a) => (
                <li key={a.id}>
                  <a href={writingAssessmentHref(a.id)}>
                    {new Date(a.created_at).toLocaleDateString()} · {a.word_count} {t("words")} · <strong>{Number(a.overall_band).toFixed(1)}</strong>
                  </a>
                </li>
              ))}
            </ul>
            <p><a href={writingAssessmentsHref()}>{t("All my writing assessments")} →</a></p>
          </section>
        )}
      </div>
    </section>
  );
}
