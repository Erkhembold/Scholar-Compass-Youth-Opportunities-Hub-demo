import { useAuth } from "../context/AuthContext.jsx";
import { useCompetitionSettings } from "../hooks/usePitchCompetition.js";
import { markPitchResume, PITCH_HASH } from "../utils/pitchCompetition.js";
import PitchCountdown from "./PitchCountdown.jsx";

// The competition block shown on the home page and the signed-in dashboard.
// Submit: signed out -> remember to come back, open Sign In. Signed in -> go
// to the pitch page, which checks the profile and the terms.
export default function PitchCompetitionSection() {
  const { user, loading: authLoading } = useAuth();
  const { loading, deadline } = useCompetitionSettings();

  function handleSubmit() {
    if (!user) {
      markPitchResume();
      window.location.hash = "#/signin";
      return;
    }
    window.location.hash = PITCH_HASH;
  }

  return (
    <PitchCountdown
      deadline={deadline}
      loading={loading || authLoading}
      onSubmit={handleSubmit}
    />
  );
}
