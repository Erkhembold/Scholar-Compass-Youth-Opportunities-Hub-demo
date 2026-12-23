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
const OWN_COLUMNS =
  "id, pitch_text, logic_check, research_consent, word_count, full_name, school_name, grade_level, email_normalized, " +
  "phone_normalized, terms_accepted_at, terms_version, created_at, updated_at";

export function usePitchSubmission() {
  const { user } = useAuth();
  const userId = user?.id || null;
  const [state, setState] = useState({ loading: !!userId, submission: null });

  const load = useCallback(async () => {
    if (!supabase || !userId) {
      setState({ loading: false, submission: null });
      return;
    }
    const { data } = await supabase
      .from("competition_submissions")
      .select(OWN_COLUMNS)
      .eq("user_id", userId)
      .maybeSingle();
    setState({ loading: false, submission: data || null });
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
      const { error } = existing
        ? await supabase.from("competition_submissions").update(payload).eq("user_id", userId)
        : await supabase.from("competition_submissions").insert({ user_id: userId, ...payload });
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
