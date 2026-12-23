import { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext.jsx";
import {
  COMPETITION_TITLE, countdownParts, deadlineStatus, pad2,
} from "../utils/pitchCompetition.js";

// The wireframe: thin blue bar, centered title, four-column live countdown,
// "until deadline", and a centered Submit button.
export default function PitchCountdown({ deadline, loading, onSubmit, submitLabel, submitDisabled }) {
  const { t } = useLanguage();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const status = loading ? "loading" : deadlineStatus(deadline, now);
  const parts = countdownParts(deadline, now);
  const cells = [
    ["days", parts ? String(parts.days) : "–"],
    ["hours", parts ? pad2(parts.hours) : "–"],
    ["minutes", parts ? pad2(parts.minutes) : "–"],
    ["seconds", parts ? pad2(parts.seconds) : "–"],
  ];

  let caption = t("until deadline");
  if (status === "not_open") caption = t("Deadline to be announced");
  if (status === "closed") caption = t("Submissions are closed");

  // Closed still opens the panel so an entrant can read their receipt.
  const disabled = status === "loading" || status === "not_open" || submitDisabled;

  return (
    <section className="pitch-hero" aria-labelledby="pitch-title" data-testid="pitch-countdown">
      <div className="pitch-hero__bar" aria-hidden="true" />
      <div className="section__inner pitch-hero__inner">
        <h2 id="pitch-title" className="pitch-hero__title">{COMPETITION_TITLE}</h2>
        <div className="pitch-count" role="timer" aria-live="off">
          {cells.map(([label, value]) => (
            <div className="pitch-count__cell" key={label}>
              <span className="pitch-count__num">{value}</span>
              <span className="pitch-count__label">{t(label)}</span>
            </div>
          ))}
        </div>
        <p className="pitch-hero__caption">{caption}</p>
        <button
          type="button"
          className="pitch-hero__submit"
          onClick={onSubmit}
          disabled={disabled}
        >
          {submitLabel || t("Start Entry")}
        </button>
        <p className="pitch-hero__note">
          {t("Register or sign in to ScholarCompass and complete your profile before submitting.")}
        </p>
      </div>
    </section>
  );
}
