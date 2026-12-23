import { useEffect } from "react";
import PitchCompetitionSection from "../components/PitchCompetitionSection.jsx";
import { clearPitchResume } from "../utils/pitchCompetition.js";

// #/pitch is just a deep link to the same section, always expanded.
export default function PitchCompetitionPage() {
  useEffect(() => {
    clearPitchResume();
  }, []);
  return <PitchCompetitionSection alwaysOpen />;
}
