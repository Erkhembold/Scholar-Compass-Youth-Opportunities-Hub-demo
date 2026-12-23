import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

// Inline sign-in / sign-up sheet for the pitch competition. It opens over the
// page (no route change). The caller has already saved the draft and set the
// resume marker, so Google's redirect round-trip also comes back to the entry.
export default function PitchAuthSheet({ onClose, onDone }) {
  const { t } = useLanguage();
  const { signIn, signUp, signInWithGoogle, isConfigured } = useAuth();
  const [mode, setMode] = useState("signin"); // signin | signup
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [busy, setBusy] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const firstRef = useRef(null);
  const sheetRef = useRef(null);

  useEffect(() => {
    const prev = document.activeElement;
    firstRef.current?.focus();
    function onKey(e) {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && sheetRef.current) {
        const els = sheetRef.current.querySelectorAll("button, input, a[href]");
        const list = [...els].filter((el) => !el.disabled);
        if (!list.length) return;
        const first = list[0];
        const last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      if (prev && prev.focus) prev.focus();
    };
  }, [onClose]);

  const update = (field) => (e) => setForm((p) => ({ ...p, [field]: e.target.value }));

  async function handleGoogle() {
    setError("");
    setGoogleBusy(true);
    const { error: oauthError } = await signInWithGoogle();
    if (oauthError) {
      setError(oauthError);
      setGoogleBusy(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setNotice("");
    if (mode === "signup" && !form.name.trim()) {
      setError(t("Please enter your full name."));
      return;
    }
    if (!form.email.trim() || form.password.length < 6) {
      setError(t("Enter your email and a password of at least 6 characters."));
      return;
    }
    setBusy(true);
    if (mode === "signup") {
      const { error: err, needsEmailConfirmation } = await signUp({
        name: form.name.trim(), email: form.email.trim(), password: form.password,
        school: "", grade: "", intendedMajor: "", targetTest: "",
      });
      setBusy(false);
      if (err) return setError(err);
      if (needsEmailConfirmation) {
        return setNotice(t("Almost there. Check your email to confirm your account, then sign in here to continue your entry. Your draft is saved."));
      }
      onDone();
      return;
    }
    const { error: err } = await signIn({ email: form.email.trim(), password: form.password });
    setBusy(false);
    if (err) return setError(err);
    onDone();
  }

  return (
    <div className="pitch-sheet" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="pitch-sheet__panel" role="dialog" aria-modal="true" aria-labelledby="pitch-sheet-title" ref={sheetRef}>
        <button type="button" className="pitch-sheet__close" onClick={onClose} aria-label={t("Close")}>×</button>
        <h3 id="pitch-sheet-title" className="pitch-card__title">
          {mode === "signin" ? t("Sign in to submit your pitch") : t("Create your ScholarCompass account")}
        </h3>
        <p className="pitch-note">{t("Your pitch and logic check are saved on this device. You will stay right here.")}</p>

        <div className="pitch-sheet__tabs" role="tablist">
          {["signin", "signup"].map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={mode === m}
              className={`pitch-sheet__tab ${mode === m ? "pitch-sheet__tab--on" : ""}`}
              onClick={() => { setMode(m); setError(""); setNotice(""); }}
            >
              {m === "signin" ? t("Sign In") : t("Create Account")}
            </button>
          ))}
        </div>

        {!isConfigured ? (
          <p className="pitch-error" role="alert">{t("Sign-in isn't configured on this deployment yet.")}</p>
        ) : (
          <>
            <button type="button" className="pitch-sheet__google" onClick={handleGoogle} disabled={googleBusy}>
              {googleBusy ? t("Redirecting to Google…") : mode === "signin" ? t("Continue with Google") : t("Sign up with Google")}
            </button>
            <p className="pitch-sheet__or"><span>{t("or")}</span></p>
            <form onSubmit={handleSubmit} noValidate>
              {mode === "signup" && (
                <>
                  <label className="pitch-form__label" htmlFor="ps-name">{t("Full name")}</label>
                  <input id="ps-name" ref={firstRef} className="pitch-form__input" autoComplete="name" value={form.name} onChange={update("name")} />
                </>
              )}
              <label className="pitch-form__label" htmlFor="ps-email">{t("Email")}</label>
              <input id="ps-email" ref={mode === "signin" ? firstRef : undefined} className="pitch-form__input" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={update("email")} />
              <label className="pitch-form__label" htmlFor="ps-pass">{t("Password")}</label>
              <input id="ps-pass" className="pitch-form__input" type="password" autoComplete={mode === "signin" ? "current-password" : "new-password"} value={form.password} onChange={update("password")} />
              {error && <p className="pitch-error" role="alert">{error}</p>}
              {notice && <p className="pitch-note" role="status">{notice}</p>}
              <div className="pitch-form__actions">
                <button type="submit" className="btn btn--accent" disabled={busy}>
                  {busy ? "…" : mode === "signin" ? t("Sign In") : t("Create Account")}
                </button>
                <button type="button" className="btn" onClick={onClose}>{t("Cancel")}</button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
