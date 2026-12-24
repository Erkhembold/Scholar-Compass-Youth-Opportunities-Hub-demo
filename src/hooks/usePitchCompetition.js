import { useCallback, useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient.js";
import { useAuth } from "../context/AuthContext.jsx";
import { COMPETITION_DEADLINE_ISO, COMPETITION_ID, TERMS_VERSION, friendlyError } from "../utils/pitchCompetition.js";

// The deadline lives in the database (competition_settings) so the countdown
// and the database's own "closed" check always use the same value.
export function useCompetitionSettings() {
  const [state, setState] = useState({ loading: true, deadline: null, failed: false });

  useEffect(() => {
    let cancelled = false;
    if (!supabase) {
      setState({ loading: false, deadline: COMPETITION_DEADLINE_ISO, failed: true });
      return undefined;
    }
    supabase
      .from("competition_settings")
      .select("deadline")
      .eq("competition", COMPETITION_ID)
      .maybeSingle()
      .then(({ data, error }) => {
        if (cancelled) return;
        // The database value wins. Only when the request itself failed do we fall back
        // to the published deadline, so the countdown still shows the right time.
        setState({
          loading: false,
          deadline: error ? COMPETITION_DEADLINE_ISO : data?.deadline || null,
          failed: !!error,
        });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}

// review_flags is deliberately not selected: students cannot read it.
const OWN_COLUMNS_BASE =
  "id, pitch_text, logic_check, word_count, full_name, school_name, grade_level, email_normalized, " +
  "phone_normalized, terms_accepted_at, terms_version, created_at, updated_at";
const OWN_COLUMNS = OWN_COLUMNS_BASE.replace("logic_check,", "logic_check, research_consent,");

// research_consent is OPTIONAL. If the database has not got that column yet
// (migration not applied / schema cache stale), it must never block an entry
// or hide one that was already saved.
function isMissingResearchColumn(error) {
  const m = String(error?.message || "");
  return m.includes("research_consent") && (m.includes("column") || m.includes("schema cache"));
}

export function usePitchSubmission() {
  const { user } = useAuth();
  const userId = user?.id || null;
  const [state, setState] = useState({ loading: !!userId, submission: null });

  const load = useCallback(async () => {
    if (!supabase || !userId) {
      setState({ loading: false, submission: null });
      return;
    }
    let res = await supabase
      .from("competition_submissions")
      .select(OWN_COLUMNS)
      .eq("user_id", userId)
      .maybeSingle();
    if (res.error && isMissingResearchColumn(res.error)) {
      res = await supabase
        .from("competition_submissions")
        .select(OWN_COLUMNS_BASE)
        .eq("user_id", userId)
        .maybeSingle();
    }
    setState({ loading: false, submission: res.data || null });
  }, [userId]);

  useEffect(() => {
    setState({ loading: !!userId, submission: null });
    load();
  }, [userId, load]);

  // Creates the pitch, or edits it while the deadline is still open.
  const save = useCallback(
    async (pitchText, logicCheck, terms, researchConsent = false) => {
      if (!supabase || !userId) return { error: "Please sign in first." };
      const payload = {
        pitch_text: pitchText,
        logic_check: logicCheck,
        research_consent: !!researchConsent,
        terms_accepted: true,
        terms_version: TERMS_VERSION,
        terms_items: terms,
      };
      const existing = state.submission;
      const write = (body) =>
        existing
          ? supabase.from("competition_submissions").update(body).eq("user_id", userId)
          : supabase.from("competition_submissions").insert({ user_id: userId, ...body });
      let { error } = await write(payload);
      if (error && isMissingResearchColumn(error)) {
        // Retry without the optional research flag so the entry still goes through.
        const { research_consent, ...withoutResearch } = payload;
        ({ error } = await write(withoutResearch));
      }
      if (error) {
        await load();
        return { error: friendlyError(error.message) };
      }
      await load();
      return { error: null };
    },
    [userId, state.submission, load]
  );

  return { ...state, save, reload: load };
}
