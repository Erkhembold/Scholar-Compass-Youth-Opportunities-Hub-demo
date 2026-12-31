import { lazy, Suspense, useEffect } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import HomePage from "./pages/HomePage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import OnboardingPage from "./pages/OnboardingPage.jsx";
import CategoryPage from "./pages/CategoryPage.jsx";
import OpportunityDetailPage from "./pages/OpportunityDetailPage.jsx";
import OpportunityCompletePage from "./pages/OpportunityCompletePage.jsx";
import AdminReviewPage from "./pages/AdminReviewPage.jsx";
import IeltsTestPage from "./pages/IeltsTestPage.jsx";
import WritingHistoryPage from "./pages/WritingHistoryPage.jsx";
import WritingAssessmentPage from "./pages/WritingAssessmentPage.jsx";
import WritingTaskPage from "./pages/WritingTaskPage.jsx";
import ReadDetailPage from "./pages/ReadDetailPage.jsx";
import SignInPage from "./pages/SignInPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import ProfileStatsPage from "./pages/ProfileStatsPage.jsx";
import PublicProfilePage from "./pages/PublicProfilePage.jsx";
import StudyPlannerPage from "./pages/StudyPlannerPage.jsx";
import StudyPlanSetupPage from "./pages/StudyPlanSetupPage.jsx";
import LeaderboardPage from "./pages/LeaderboardPage.jsx";
import LeaguesPage from "./pages/LeaguesPage.jsx";
import LeagueCreatePage from "./pages/LeagueCreatePage.jsx";
import LeagueDetailPage from "./pages/LeagueDetailPage.jsx";
import ArchivePage from "./pages/ArchivePage.jsx";
import NewsPage from "./pages/NewsPage.jsx";
import NewsArticlePage from "./pages/NewsArticlePage.jsx";
import IeltsPracticePage from "./pages/IeltsPracticePage.jsx";
import IeltsExercisesPage from "./pages/IeltsExercisesPage.jsx";
import IeltsChallengePage from "./pages/IeltsChallengePage.jsx";
import SatPracticePage from "./pages/SatPracticePage.jsx";
import SatMockTestPage from "./pages/SatMockTestPage.jsx";
import SatChallengePage from "./pages/SatChallengePage.jsx";
import SatBeginnerGuidePage from "./pages/SatBeginnerGuidePage.jsx";
import IeltsBeginnerGuidePage from "./pages/IeltsBeginnerGuidePage.jsx";
import SatReadingLesson01Page from "./pages/SatReadingLesson01Page.jsx";
import SatWritingLesson01Page from "./pages/SatWritingLesson01Page.jsx";
import SatWritingLesson02Page from "./pages/SatWritingLesson02Page.jsx";
import { useRoute } from "./router.js";
import PitchCompetitionPage from "./pages/PitchCompetitionPage.jsx";
import { hasPitchResume, PITCH_HASH } from "./utils/pitchCompetition.js";
import { useAuth } from "./context/AuthContext.jsx";

// Loaded on demand: these pull in KaTeX (math rendering), which the rest of the
// site doesn't need, so it stays out of the main bundle.
const SatMathExercisesPage = lazy(() => import("./pages/SatMathExercisesPage.jsx"));
const SatMathChallengePage = lazy(() => import("./pages/SatMathChallengePage.jsx"));

export default function App() {
  const route = useRoute();
  const { user, profile, loading, profileLoading } = useAuth();

  // Pitch competition: someone pressed Submit while signed out. Once they are
  // signed in (email, Google, or after confirming their email) send them back.
  useEffect(() => {
    // Home and dashboard host the competition section, which reopens the entry
    // itself; only other pages are sent to the deep link.
    // A brand-new account on home would be shown onboarding instead, so it is
    // sent to the deep link, which hosts the same section.
    const homeShowsOnboarding = !profileLoading && !!profile && profile.onboarding_completed === false;
    if (
      user && hasPitchResume() && route.name !== "pitch" &&
      (route.name !== "home" || homeShowsOnboarding)
    ) {
      window.location.hash = PITCH_HASH;
    }
  }, [user, route.name, profile, profileLoading]);

  // Scroll to top on every route change, except when the URL still carries
  // an in-page anchor (e.g. "#notify") meant for the homepage — that case
  // is handled by the effect below instead.
  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    const isInPageAnchor = hash && !hash.startsWith("/");
    if (!isInPageAnchor) {
      window.scrollTo({ top: 0 });
    }
  }, [route.name, route.category, route.id]);

  // Plain anchors like "#notify" or "#opportunities" aren't routes (see
  // router.js), so when they fire while a different page is mounted, scroll
  // to the target manually once the homepage has re-rendered.
  useEffect(() => {
    if (route.name !== "home") return;
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash || hash.startsWith("/")) return;
    const el = document.getElementById(hash);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [route]);

  let page;
  if (route.name === "pitch") {
    page = <PitchCompetitionPage />;
  } else if (route.name === "category") {
    page = <CategoryPage category={route.category} />;
  } else if (route.name === "opportunity") {
    page = <OpportunityDetailPage id={route.id} />;
  } else if (route.name === "opportunity-complete") {
    page = <OpportunityCompletePage id={route.id} />;
  } else if (route.name === "admin-reviews") {
    page = <AdminReviewPage />;
  } else if (route.name === "ielts-test") {
    page = <IeltsTestPage id={route.id} />;
  } else if (route.name === "ielts-writing-assessments") {
    page = <WritingHistoryPage />;
  } else if (route.name === "ielts-writing-assessment") {
    page = <WritingAssessmentPage id={route.id} />;
  } else if (route.name === "ielts-writing") {
    page = <WritingTaskPage id={route.id} />;
  } else if (route.name === "read") {
    page = <ReadDetailPage id={route.id} />;
  } else if (route.name === "news-article") {
    page = <NewsArticlePage id={route.id} />;
  } else if (route.name === "news") {
    page = <NewsPage />;
  } else if (route.name === "archive") {
    page = <ArchivePage />;
  } else if (route.name === "signin") {
    page = <SignInPage />;
  } else if (route.name === "profile") {
    page = <ProfilePage />;
  } else if (route.name === "settings") {
    page = <SettingsPage />;
  } else if (route.name === "profile-stats") {
    page = <ProfileStatsPage />;
  } else if (route.name === "ielts-practice") {
    page = <IeltsPracticePage skill={route.skill} />;
  } else if (route.name === "ielts-exercises") {
    page = <IeltsExercisesPage skill={route.skill} />;
  } else if (route.name === "ielts-challenge") {
    page = <IeltsChallengePage matchId={route.matchId} />;
  } else if (route.name === "sat-practice") {
    page = <SatPracticePage categoryId={route.categoryId} />;
  } else if (route.name === "sat-mock") {
    page = <SatMockTestPage id={route.id} />;
  } else if (route.name === "sat-challenge") {
    page = <SatChallengePage matchId={route.matchId} />;
  } else if (route.name === "sat-math-exercises") {
    page = <SatMathExercisesPage initialDomain={route.domain} />;
  } else if (route.name === "sat-math-challenge") {
    page = <SatMathChallengePage matchId={route.matchId} />;
  } else if (route.name === "sat-lessons-beginner-guide") {
    page = <SatBeginnerGuidePage />;
  } else if (route.name === "ielts-lessons-beginner-guide") {
    page = <IeltsBeginnerGuidePage />;
  } else if (route.name === "sat-lessons-reading-evidence") {
    page = <SatReadingLesson01Page />;
  } else if (route.name === "sat-lessons-writing-sentences") {
    page = <SatWritingLesson01Page />;
  } else if (route.name === "sat-lessons-writing-transitions") {
    page = <SatWritingLesson02Page />;
  } else if (route.name === "planner") {
    page = <StudyPlannerPage />;
  } else if (route.name === "planner-setup") {
    page = <StudyPlanSetupPage />;
  } else if (route.name === "leaderboard") {
    page = <LeaderboardPage />;
  } else if (route.name === "leagues") {
    page = <LeaguesPage />;
  } else if (route.name === "league-new") {
    page = <LeagueCreatePage />;
  } else if (route.name === "league") {
    page = <LeagueDetailPage id={route.id} />;
  } else if (route.name === "public-profile") {
    page = <PublicProfilePage id={route.id} />;
  } else if (!user) {
    page = <HomePage />;
  } else if (loading || (profileLoading && !profile)) {
    // (A profile refresh while we already hold a profile keeps the current page
    // mounted, so e.g. a half-filled competition entry is not thrown away.)
    // Signed in, but we don't yet know whether this is a brand-new
    // account (-> onboarding) or a returning one (-> dashboard). Shown
    // only for the brief window before the profile fetch resolves, so
    // neither page flashes incorrectly first.
    page = (
      <section className="section">
        <div className="section__inner">
          <p className="section__lede">Loading…</p>
        </div>
      </section>
    );
  } else if (profile && profile.onboarding_completed === false) {
    page = <OnboardingPage />;
  } else {
    // Covers onboarding_completed === true, and also a missing/undefined
    // value (e.g. supabase/onboarding.sql hasn't been run yet, or the
    // profile row is unexpectedly missing) — nobody is ever forced into
    // onboarding by a column that doesn't exist or a fetch that failed.
    page = <DashboardPage />;
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Suspense
          fallback={
            <section className="section">
              <div className="section__inner">
                <p className="section__lede">Loading…</p>
              </div>
            </section>
          }
        >
          <ErrorBoundary key={`${route.name}:${route.id || route.category || ""}`}>{page}</ErrorBoundary>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
