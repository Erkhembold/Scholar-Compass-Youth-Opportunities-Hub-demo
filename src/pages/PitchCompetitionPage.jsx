import { useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { useCompetitionSettings, usePitchSubmission } from "../hooks/usePitchCompetition.js";
import PitchCountdown from "../components/PitchCountdown.jsx";
import {
  GRADE_OPTIONS, MAX_WORDS, MAX_CHARS, MAX_LOGIC_WORDS, MAX_LOGIC_CHARS, TERMS_ITEMS, TERMS_VERSION,
  PITCH_PROMPT, LOGIC_PROMPT, PRIZES, PRIZE_EXTRAS,
  allTermsAccepted, clearDraft, clearPitchResume, countWords, deadlineStatus, emptyTerms,
  loadDraft, loadLogicDraft, markPitchResume, missingProfileFields, normalizeEmail, normalizePhone,
  saveDraft, saveLogicDraft,
} from "../utils/pitchCompetition.js";

function formatWhen(iso) {
  try {
    return new Date(iso).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
  } catch (e) {
    return iso || "";
  }
}

export default function PitchCompetitionPage() {
  const { t } = useLanguage();
  const { user, profile, loading: authLoading, profileLoading, isConfigured, updateProfile } = useAuth();
  const { loading: settingsLoading, deadline } = useCompetitionSettings();
  const { loading: subLoading, submission, save } = usePitchSubmission();

  const [now, setNow] = useState(() => Date.now());
  const [pitch, setPitch] = useState(() => loadDraft());
  const [logic, setLogic] = useState(() => loadLogicDraft());
  const [terms, setTerms] = useState(emptyTerms);
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const formRef = useRef(null);

  // We are back from sign-in (or never left): the "resume" marker has done its job.
  useEffect(() => {
    clearPitchResume();
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const status = settingsLoading ? "loading" : deadlineStatus(deadline, now);
  const open = status === "open";
  const missing = useMemo(() => (user ? missingProfileFields(profile, user) : []), [user, profile]);
  const words = countWords(pitch);
  const termsOk = allTermsAccepted(terms);
  const logicWords = countWords(logic);
  const canSend =
    open && words >= 1 && words <= MAX_WORDS && pitch.length <= MAX_CHARS &&
    logicWords >= 1 && logicWords <= MAX_LOGIC_WORDS && logic.length <= MAX_LOGIC_CHARS &&
    termsOk && !busy;

  function onPitchChange(value) {
    setPitch(value);
    saveDraft(value);
    setError("");
  }

  function onLogicChange(value) {
    setLogic(value);
    saveLogicDraft(value);
    setError("");
  }

  // The Submit button in the countdown block.
  function handleSubmitClick() {
    saveDraft(pitch);
    saveLogicDraft(logic);
    if (!user) {
      markPitchResume();
      window.location.hash = "#/signin";
      return;
    }
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function handleSend(e) {
    e.preventDefault();
    if (!canSend) return;
    setBusy(true);
    setError("");
    const { error: saveError } = await save(pitch.trim(), logic.trim(), terms);
    setBusy(false);
    if (saveError) {
      setError(saveError);
      return;
    }
    clearDraft();
    setEditing(false);
    setTerms(emptyTerms());
  }

  function startEdit() {
    setPitch(submission.pitch_text);
    setLogic(submission.logic_check || "");
    setTerms(emptyTerms());
    setEditing(true);
    setError("");
  }

  let body;
  if (!isConfigured) {
    body = <p className="pitch-note">{t("Submissions need an account, and sign-in isn't configured on this deployment yet.")}</p>;
  } else if (authLoading || (user && (profileLoading || subLoading)) || settingsLoading) {
    body = <p className="pitch-note">{t("Loading…")}</p>;
  } else if (!user) {
    body = (
      <div className="pitch-card" ref={formRef}>
        <h3 className="pitch-card__title">{t("Sign in to submit your pitch")}</h3>
        <p>{t("You need a ScholarCompass account to enter. Press Submit above to sign in or create one — you will come straight back here.")}</p>
      </div>
    );
  } else if (submission && !editing) {
    body = (
      <div className="pitch-card pitch-card--receipt" ref={formRef} data-testid="pitch-receipt">
        <h3 className="pitch-card__title">{t("Your pitch is submitted")}</h3>
        <p className="pitch-receipt__lede">{t("Thank you! Keep this receipt for your records.")}</p>
        <blockquote className="pitch-receipt__pitch">{submission.pitch_text}</blockquote>
        {submission.logic_check && (
          <>
            <p className="pitch-receipt__label">{t("Logic check")}</p>
            <blockquote className="pitch-receipt__pitch">{submission.logic_check}</blockquote>
          </>
        )}
        <dl className="pitch-receipt__list">
          <div><dt>{t("Words")}</dt><dd>{submission.word_count} / {MAX_WORDS}</dd></div>
          <div><dt>{t("Name")}</dt><dd>{submission.full_name}</dd></div>
          <div><dt>{t("School")}</dt><dd>{submission.school_name}</dd></div>
          <div><dt>{t("Grade")}</dt><dd>{submission.grade_level}</dd></div>
          <div><dt>{t("Email")}</dt><dd>{submission.email_normalized}</dd></div>
          <div><dt>{t("Phone")}</dt><dd>{submission.phone_normalized}</dd></div>
          <div><dt>{t("Terms accepted")}</dt><dd>{formatWhen(submission.terms_accepted_at)} ({submission.terms_version || TERMS_VERSION})</dd></div>
          <div><dt>{t("Last saved")}</dt><dd>{formatWhen(submission.updated_at)}</dd></div>
        </dl>
        {open ? (
          <button type="button" className="btn btn--accent" onClick={startEdit}>{t("Edit my pitch")}</button>
        ) : (
          <p className="pitch-note">{t("Submissions are closed, so this entry can no longer be edited.")}</p>
        )}
      </div>
    );
  } else if (status === "not_open") {
    body = (
      <div className="pitch-card" ref={formRef}>
        <h3 className="pitch-card__title">{t("Submissions open soon")}</h3>
        <p>{t("The deadline has not been announced yet. Check back soon.")}</p>
      </div>
    );
  } else if (!open) {
    body = (
      <div className="pitch-card" ref={formRef}>
        <h3 className="pitch-card__title">{t("Submissions are closed")}</h3>
        <p>{t("The deadline has passed, so new pitches can no longer be submitted.")}</p>
      </div>
    );
  } else if (missing.length > 0) {
    body = (
      <div ref={formRef}>
        <ProfileStep user={user} profile={profile} missing={missing} updateProfile={updateProfile} />
      </div>
    );
  } else {
    body = (
      <form className="pitch-card pitch-form" ref={formRef} onSubmit={handleSend} noValidate>
        <h3 className="pitch-card__title">{editing ? t("Edit your pitch") : t("Write your pitch")}</h3>
        <label className="pitch-form__label" htmlFor="pitch-text">
          {t("Your pitch (100 words or fewer)")}
        </label>
        <textarea
          id="pitch-text"
          className="pitch-form__textarea"
          rows={8}
          value={pitch}
          onChange={(e) => onPitchChange(e.target.value)}
          maxLength={MAX_CHARS}
          aria-describedby="pitch-count"
        />
        <p id="pitch-count" className={`pitch-form__count ${words > MAX_WORDS ? "pitch-form__count--over" : ""}`}>
          {words} / {MAX_WORDS} {t("words")}
        </p>

        <label className="pitch-form__label" htmlFor="pitch-logic">
          {t("Logic check (30 words or fewer)")}
        </label>
        <p className="pitch-form__hint">{LOGIC_PROMPT}</p>
        <textarea
          id="pitch-logic"
          className="pitch-form__textarea pitch-form__textarea--short"
          rows={3}
          value={logic}
          onChange={(e) => onLogicChange(e.target.value)}
          maxLength={MAX_LOGIC_CHARS}
          aria-describedby="logic-count"
        />
        <p id="logic-count" className={`pitch-form__count ${logicWords > MAX_LOGIC_WORDS ? "pitch-form__count--over" : ""}`}>
          {logicWords} / {MAX_LOGIC_WORDS} {t("words")}
        </p>

        <fieldset className="pitch-terms">
          <legend>{t("Before you submit, please confirm")}</legend>
          {TERMS_ITEMS.map((item) => (
            <label className="pitch-terms__item" key={item.key}>
              <input
                type="checkbox"
                checked={terms[item.key]}
                onChange={(e) => setTerms((prev) => ({ ...prev, [item.key]: e.target.checked }))}
              />
              <span>{t(item.text)}</span>
            </label>
          ))}
        </fieldset>

        {error && <p className="pitch-error" role="alert">{error}</p>}
        <div className="pitch-form__actions">
          <button type="submit" className="btn btn--accent" disabled={!canSend}>
            {busy ? t("Saving…") : editing ? t("Save changes") : t("Submit my pitch")}
          </button>
          {editing && (
            <button type="button" className="btn" onClick={() => { setEditing(false); setError(""); }}>
              {t("Cancel")}
            </button>
          )}
        </div>
      </form>
    );
  }

  return (
    <>
      <PitchCountdown
        deadline={deadline}
        loading={settingsLoading || authLoading}
        onSubmit={handleSubmitClick}
        submitDisabled={!!submission && !editing}
      />
      <section className="section pitch-flow">
        <div className="section__inner pitch-flow__inner">
          <PitchBrief />
          {body}
        </div>
      </section>
    </>
  );
}

// The question, the logic check, the prizes and the "register first" note.
function PitchBrief() {
  const { t } = useLanguage();
  return (
    <div className="pitch-brief" data-testid="pitch-brief">
      <p className="pitch-brief__eyebrow">{t("The prompt")}</p>
      <p className="pitch-brief__prompt">{PITCH_PROMPT}</p>
      <p className="pitch-brief__eyebrow">{t("Logic check (30 words or fewer)")}</p>
      <p className="pitch-brief__logic">{LOGIC_PROMPT}</p>
      <ul className="pitch-prizes" aria-label={t("Prizes")}>
        {PRIZES.map((p) => (
          <li key={p.place}>
            <span className="pitch-prizes__place">{t(p.place)}</span>
            <span className="pitch-prizes__amount">{p.amount}</span>
          </li>
        ))}
      </ul>
      <p className="pitch-brief__extras">{t(PRIZE_EXTRAS)}</p>
      <p className="pitch-brief__rule">
        {t("To enter, register or sign in to ScholarCompass and complete your profile (name, school, grade, email and phone) before submitting.")}
      </p>
    </div>
  );
}

// "Complete your ScholarCompass profile first": saves straight to the profile.
function ProfileStep({ user, profile, missing, updateProfile }) {
  const { t } = useLanguage();
  const [name, setName] = useState(profile?.name || "");
  const [school, setSchool] = useState(profile?.school || "");
  const [grade, setGrade] = useState(profile?.grade || "");
  const [phone, setPhone] = useState(profile?.phone || "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const email = normalizeEmail(profile?.email || user?.email) || "";

  async function handleSave(e) {
    e.preventDefault();
    setError("");
    if (!name.trim() || !school.trim() || !grade.trim()) {
      setError(t("Please fill in your name, school and grade."));
      return;
    }
    const phoneNorm = normalizePhone(phone);
    if (!phoneNorm) {
      setError(t("Please enter a valid phone number, for example +976 8811 2233."));
      return;
    }
    setBusy(true);
    const { error: saveError } = await updateProfile({
      name: name.trim(),
      school: school.trim(),
      grade: grade.trim(),
      email,
      phone: phoneNorm,
    });
    setBusy(false);
    if (saveError) setError(saveError);
  }

  return (
    <form className="pitch-card pitch-form" onSubmit={handleSave} noValidate data-testid="pitch-profile-step">
      <h3 className="pitch-card__title">{t("Complete your ScholarCompass profile first")}</h3>
      <p>{t("We need these details to judge and contact entrants. They are saved to your profile.")}</p>
      <p className="pitch-note">{t("Still needed")}: {missing.map((m) => t(
        { full_name: "full name", school_name: "school", grade_level: "grade", email: "email", phone: "phone" }[m] || m
      )).join(", ")}</p>

      <label className="pitch-form__label" htmlFor="pf-name">{t("Full name")}</label>
      <input id="pf-name" className="pitch-form__input" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />

      <label className="pitch-form__label" htmlFor="pf-school">{t("School name")}</label>
      <input id="pf-school" className="pitch-form__input" value={school} onChange={(e) => setSchool(e.target.value)} autoComplete="organization" />

      <label className="pitch-form__label" htmlFor="pf-grade">{t("Grade level")}</label>
      <select id="pf-grade" className="pitch-form__input" value={grade} onChange={(e) => setGrade(e.target.value)}>
        <option value="">{t("Select…")}</option>
        {GRADE_OPTIONS.map((g) => <option key={g} value={g}>{t(g)}</option>)}
      </select>

      <label className="pitch-form__label" htmlFor="pf-email">{t("Email")}</label>
      <input id="pf-email" className="pitch-form__input" value={email} readOnly />

      <label className="pitch-form__label" htmlFor="pf-phone">{t("Phone")}</label>
      <input id="pf-phone" className="pitch-form__input" type="tel" inputMode="tel" placeholder="+976 8811 2233"
        value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" />

      {error && <p className="pitch-error" role="alert">{error}</p>}
      <div className="pitch-form__actions">
        <button type="submit" className="btn btn--accent" disabled={busy}>
          {busy ? t("Saving…") : t("Save and continue")}
        </button>
      </div>
    </form>
  );
}
