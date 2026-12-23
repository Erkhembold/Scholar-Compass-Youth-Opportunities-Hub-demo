import { useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import PitchAuthSheet from "./PitchAuthSheet.jsx";
import {
  GRADE_OPTIONS, MAX_WORDS, MAX_CHARS, MAX_LOGIC_WORDS, MAX_LOGIC_CHARS, TERMS_ITEMS, TERMS_VERSION,
  PITCH_PROMPT, LOGIC_PROMPT, PRIZES, PRIZE_EXTRAS, RESEARCH_CONSENT_TEXT,
  allTermsAccepted, clearDraft, clearPitchResume, countWords, deadlineStatus, emptyTerms,
  hasPitchResume, loadDraft, loadLogicDraft, loadPitchUi, markPitchResume, savePitchUi, missingProfileFields, normalizeEmail, normalizePhone,
  saveDraft, saveLogicDraft,
} from "../utils/pitchCompetition.js";

function formatWhen(iso) {
  try {
    return new Date(iso).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
  } catch (e) {
    return iso || "";
  }
}

// One cohesive panel: prompt, pitch, logic check, terms, research consent and
// the final Submit, all on the same page. Sign-in opens as a sheet and the
// profile check is a card inside the panel, so nobody leaves the page.
export default function PitchWorkspace({ deadline, settingsLoading, submission, submissionLoading, save }) {
  const { t } = useLanguage();
  const { user, profile, loading: authLoading, profileLoading, isConfigured, updateProfile } = useAuth();

  const [now, setNow] = useState(() => Date.now());
  const [pitch, setPitch] = useState(() => loadDraft());
  const [logic, setLogic] = useState(() => loadLogicDraft());
  // Coming back after sign-in: restore the ticked boxes (read at first render,
  // before the section clears the resume marker).
  const [restored] = useState(() => (hasPitchResume() ? loadPitchUi() : null));
  const [terms, setTerms] = useState(() => restored?.terms || emptyTerms());
  const [research, setResearch] = useState(() => !!restored?.research);
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sheet, setSheet] = useState(false);
  const [signedInNote, setSignedInNote] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const status = settingsLoading ? "loading" : deadlineStatus(deadline, now);
  const open = status === "open";
  const missing = useMemo(() => (user ? missingProfileFields(profile, user) : []), [user, profile]);
  const profileReady = !!user && !profileLoading && missing.length === 0;

  const words = countWords(pitch);
  const logicWords = countWords(logic);
  const termsOk = allTermsAccepted(terms);
  const pitchOk = words >= 1 && words <= MAX_WORDS && pitch.length <= MAX_CHARS;
  const logicOk = logicWords >= 1 && logicWords <= MAX_LOGIC_WORDS && logic.length <= MAX_LOGIC_CHARS;
  const formOk = open && pitchOk && logicOk && termsOk && !busy;

  function onPitchChange(v) {
    setPitch(v);
    saveDraft(v);
    setError("");
  }
  function onLogicChange(v) {
    setLogic(v);
    saveLogicDraft(v);
    setError("");
  }

  function handleSubmitClick() {
    setError("");
    if (!formOk) return;
    saveDraft(pitch);
    saveLogicDraft(logic);
    if (!user) {
      markPitchResume();
      savePitchUi(terms, research);
      setSheet(true);
      return;
    }
    if (!profileReady) {
      setError(t("Please complete your profile below first."));
      profileRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    send();
  }

  async function send() {
    setBusy(true);
    const { error: saveError } = await save(pitch.trim(), logic.trim(), terms, research);
    setBusy(false);
    if (saveError) {
      setError(saveError);
      return;
    }
    clearDraft();
    clearPitchResume();
    setEditing(false);
    setTerms(emptyTerms());
    setPitch("");
    setLogic("");
  }

  function startEdit() {
    setPitch(submission.pitch_text);
    setLogic(submission.logic_check || "");
    setResearch(!!submission.research_consent);
    setTerms(emptyTerms());
    setEditing(true);
    setError("");
  }

  const showReceipt = !!submission && !editing;
  let blocked = null;
  if (!showReceipt) {
    if (status === "not_open") {
      blocked = { title: t("Submissions open soon"), text: t("The deadline has not been announced yet. Check back soon.") };
    } else if (status === "closed") {
      blocked = { title: t("Submissions are closed"), text: t("The deadline has passed, so new pitches can no longer be submitted.") };
    }
  }

  return (
    <div className="pitch-panel" id="pitch-entry" data-testid="pitch-workspace">
      <header className="pitch-panel__head">
        <p className="pitch-brief__eyebrow">{t("The prompt")}</p>
        <p className="pitch-brief__prompt">{PITCH_PROMPT}</p>
        <ul className="pitch-prizes" aria-label={t("Prizes")}>
          {PRIZES.map((p) => (
            <li key={p.place}>
              <span className="pitch-prizes__place">{t(p.place)}</span>
              <span className="pitch-prizes__amount">{p.amount}</span>
            </li>
          ))}
        </ul>
        <p className="pitch-brief__extras">{t(PRIZE_EXTRAS)}</p>
      </header>

      {!isConfigured ? (
        <p className="pitch-note">{t("Submissions need an account, and sign-in isn't configured on this deployment yet.")}</p>
      ) : showReceipt ? (
        <Receipt submission={submission} open={open} onEdit={startEdit} t={t} />
      ) : blocked ? (
        <div className="pitch-panel__blocked">
          <h3 className="pitch-card__title">{blocked.title}</h3>
          <p>{blocked.text}</p>
        </div>
      ) : (
        <div className="pitch-panel__body">
          <h3 className="pitch-card__title">{editing ? t("Edit your pitch") : t("Write your pitch")}</h3>

          <label className="pitch-form__label" htmlFor="pitch-text">{t("Your pitch (100 words or fewer)")}</label>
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
            {!editing && pitch ? ` · ${t("Draft saved on this device")}` : ""}
          </p>

          <label className="pitch-form__label" htmlFor="pitch-logic">{t("Logic check (30 words or fewer)")}</label>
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
            <label className="pitch-terms__item pitch-terms__item--optional">
              <input type="checkbox" checked={research} onChange={(e) => setResearch(e.target.checked)} />
              <span>
                <em className="pitch-terms__tag">{t("Optional")}</em> {t(RESEARCH_CONSENT_TEXT)}
              </span>
            </label>
          </fieldset>

          {user && !profileLoading && missing.length > 0 && (
            <div ref={profileRef}>
              <ProfileCard user={user} profile={profile} missing={missing} updateProfile={updateProfile} />
            </div>
          )}
          {signedInNote && user && profileReady && (
            <p className="pitch-note" role="status">{t("You are signed in. Review your entry and press Submit.")}</p>
          )}

          {error && <p className="pitch-error" role="alert">{error}</p>}
          <div className="pitch-form__actions">
            <button type="button" className="btn btn--accent" disabled={!formOk || authLoading} onClick={handleSubmitClick}>
              {busy ? t("Saving…") : editing ? t("Save changes") : t("Submit my pitch")}
            </button>
            {editing && (
              <button type="button" className="btn" onClick={() => { setEditing(false); setError(""); setPitch(loadDraft()); setLogic(loadLogicDraft()); }}>
                {t("Cancel")}
              </button>
            )}
          </div>
          <p className="pitch-brief__rule">
            {t("To enter, register or sign in to ScholarCompass and complete your profile (name, school, grade, email and phone) before submitting.")}
          </p>
        </div>
      )}

      {sheet && (
        <PitchAuthSheet
          onClose={() => setSheet(false)}
          onDone={() => { setSheet(false); setSignedInNote(true); }}
        />
      )}
      {submissionLoading ? <span className="visually-hidden">{t("Loading…")}</span> : null}
    </div>
  );
}

function Receipt({ submission, open, onEdit, t }) {
  return (
    <div className="pitch-panel__body pitch-card--receipt" data-testid="pitch-receipt">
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
        <div><dt>{t("Research use")}</dt><dd>{submission.research_consent ? t("Yes") : t("No")}</dd></div>
        <div><dt>{t("Terms accepted")}</dt><dd>{formatWhen(submission.terms_accepted_at)} ({submission.terms_version || TERMS_VERSION})</dd></div>
        <div><dt>{t("Last saved")}</dt><dd>{formatWhen(submission.updated_at)}</dd></div>
      </dl>
      {open ? (
        <button type="button" className="btn btn--accent" onClick={onEdit}>{t("Edit my pitch")}</button>
      ) : (
        <p className="pitch-note">{t("Submissions are closed, so this entry can no longer be edited.")}</p>
      )}
    </div>
  );
}

// Inline "complete your profile": saves straight to the profile, inside the panel.
function ProfileCard({ user, profile, missing, updateProfile }) {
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
      name: name.trim(), school: school.trim(), grade: grade.trim(), email, phone: phoneNorm,
    });
    setBusy(false);
    if (saveError) setError(saveError);
  }

  return (
    <form className="pitch-profile" onSubmit={handleSave} noValidate data-testid="pitch-profile-step">
      <h4 className="pitch-profile__title">{t("Complete your ScholarCompass profile first")}</h4>
      <p className="pitch-note">{t("We need these details to judge and contact entrants. They are saved to your profile.")}</p>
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
        <button type="submit" className="btn" disabled={busy}>{busy ? t("Saving…") : t("Save profile")}</button>
      </div>
    </form>
  );
}
