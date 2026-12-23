import { useEffect, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { useCompetitionSettings, usePitchSubmission } from "../hooks/usePitchCompetition.js";
import { hasPitchResume, clearPitchResume } from "../utils/pitchCompetition.js";
import PitchCountdown from "./PitchCountdown.jsx";
import PitchWorkspace from "./PitchWorkspace.jsx";

// The whole competition on one page: countdown header on top and, right below
// it, the entry workspace. On the home page / dashboard the workspace expands
// smoothly when "Start Entry" is pressed; on #/pitch it is always open.
export default function PitchCompetitionSection({ alwaysOpen = false }) {
  const { t } = useLanguage();
  const { user, loading: authLoading } = useAuth();
  const settings = useCompetitionSettings();
  const sub = usePitchSubmission();
  const [expanded, setExpanded] = useState(alwaysOpen);
  const wrapRef = useRef(null);
  const open = alwaysOpen || expanded;

  function reveal() {
    setExpanded(true);
    window.setTimeout(() => {
      wrapRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  }

  // Back from Google sign-in (or email confirmation): open the entry again.
  useEffect(() => {
    if (user && !authLoading && hasPitchResume()) {
      clearPitchResume();
      reveal();
    }
  }, [user, authLoading]);

  const hasEntry = !!sub.submission;

  return (
    <>
      <PitchCountdown
        deadline={settings.deadline}
        loading={settings.loading || authLoading}
        onSubmit={reveal}
        submitLabel={hasEntry ? t("View Entry") : t("Start Entry")}
      />
      <div className="pitch-collapse" data-open={open ? "true" : "false"} ref={wrapRef}>
        <div className="pitch-collapse__inner">
          <section className="section pitch-flow" aria-label="Pitch entry">
            <div className="section__inner pitch-flow__inner">
              <PitchWorkspace
                deadline={settings.deadline}
                settingsLoading={settings.loading}
                submission={sub.submission}
                submissionLoading={sub.loading}
                save={sub.save}
              />
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
