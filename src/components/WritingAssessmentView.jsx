import { bandTier } from "../utils/bandColor.js";
import { useLanguage } from "../context/LanguageContext.jsx";

const LABELS = {
  task1: { taskResponse: "Task Achievement" },
  task2: { taskResponse: "Task Response" },
};
const CORRECTION_LABEL = {
  grammar: "Grammar error",
  unnatural: "Unnatural wording",
  vocabulary: "Vocabulary",
  style: "Style",
};
const COMMON = {
  coherenceCohesion: "Coherence and Cohesion",
  lexicalResource: "Lexical Resource",
  grammar: "Grammatical Range and Accuracy",
};

// Shows a stored assessment. Pure display: opening an old assessment never
// triggers an AI call.
export default function WritingAssessmentView({ result, taskType, wordCount, essayText }) {
  const { t } = useLanguage();
  if (!result) return null;
  const labels = { ...COMMON, ...(LABELS[taskType] || LABELS.task2) };
  const order = ["taskResponse", "coherenceCohesion", "lexicalResource", "grammar"];

  return (
    <div className="wr-result">
      <div className="wr-result__banner">
        <p className="wr-result__eyebrow">{t("AI-estimated band")}</p>
        <p className={`wr-result__band wr-tier--${bandTier(result.overallBand)}`}>{result.overallBand.toFixed(1)}</p>
        <p className="wr-result__meta">
          {wordCount ? `${wordCount} ${t("words")} · ` : ""}
          {t("AI estimate — not an official IELTS result")}
        </p>
      </div>

      {result.relevance === "off_topic" && (
        <p className="wr-result__warn">{t("This essay does not answer the question that was asked.")}</p>
      )}

      <p className="wr-result__summary">{result.summary}</p>

      {(result.confidence === "low" || (result.limitations && result.limitations.length > 0)) && (
        <div className="wr-result__limits">
          <strong>
            {result.confidence === "low" ? t("Low confidence estimate") : t("Limits of this estimate")}
          </strong>
          {result.limitations?.length > 0 && <ul>{result.limitations.map((l, i) => <li key={i}>{l}</li>)}</ul>}
        </div>
      )}

      <div className="wr-criteria">
        {order.map((key) => {
          const c = result.criteria[key];
          return (
            <section key={key} className="wr-criterion">
              <header>
                <strong>{labels[key]}</strong>
                <span className={`wr-criterion__band wr-tier--${bandTier(c.band)}`}>{c.band.toFixed(1)}</span>
              </header>
              {c.strengths.length > 0 && (
                <>
                  <h4>{t("Strengths")}</h4>
                  <ul>{c.strengths.map((s, i) => <li key={i}>{s}</li>)}</ul>
                </>
              )}
              {c.weaknesses.length > 0 && (
                <>
                  <h4>{t("To improve")}</h4>
                  <ul>{c.weaknesses.map((s, i) => <li key={i}>{s}</li>)}</ul>
                </>
              )}
              {c.evidence.length > 0 && (
                <>
                  <h4>{t("From your essay")}</h4>
                  {c.evidence.map((e, i) => (
                    <blockquote key={i} className="wr-evidence">
                      <q>{e.quote}</q>
                      <span>{e.comment}</span>
                    </blockquote>
                  ))}
                </>
              )}
            </section>
          );
        })}
      </div>

      {result.corrections.length > 0 && (
        <section className="wr-corrections">
          <h3>{t("Sentence corrections")}</h3>
          {result.corrections.map((c, i) => (
            <div key={i} className="wr-correction">
              {c.type && <span className={`wr-correction__type wr-correction__type--${c.type}`}>{t(CORRECTION_LABEL[c.type] || "Suggestion")}</span>}
              <p className="wr-correction__old">{c.original}</p>
              <p className="wr-correction__new">{c.improved}</p>
              <p className="wr-correction__why">{c.explanation}</p>
            </div>
          ))}
        </section>
      )}

      {result.improvedParagraph && (
        <section className="wr-example">
          <h3>{t("Example: one paragraph improved")}</h3>
          <p className="wr-correction__old">{result.improvedParagraph.original}</p>
          <p className="wr-correction__new">{result.improvedParagraph.improved}</p>
          <p className="wr-correction__why">{result.improvedParagraph.explanation}</p>
          <p className="wr-example__note">{t("This is only an example. Your own essay is unchanged.")}</p>
        </section>
      )}

      <section className="wr-recs">
        <h3>{t("What to do next")}</h3>
        <ol>{result.recommendations.map((r, i) => <li key={i}>{r}</li>)}</ol>
      </section>

      {essayText && (
        <details className="wr-essay">
          <summary>{t("Your essay")}</summary>
          <p>{essayText}</p>
        </details>
      )}
    </div>
  );
}
