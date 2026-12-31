import { useEffect, useState } from "react";

// Only hashes starting with "/" are treated as routes (e.g. "#/category/sat",
// "#/opportunity/some-id"). Plain in-page anchors like "#notify" or
// "#opportunities" are left alone so native browser scroll-to-id keeps working.
function parseHash(hash) {
  const clean = hash.replace(/^#/, "");
  if (!clean.startsWith("/")) return { name: "home" };

  const parts = clean.split("/").filter(Boolean);

  if (parts[0] === "pitch") {
    return { name: "pitch" };
  }
  if (parts[0] === "category" && parts[1]) {
    return { name: "category", category: parts[1] };
  }
  if (parts[0] === "opportunity" && parts[1] && parts[2] === "complete") {
    return { name: "opportunity-complete", id: decodeURIComponent(parts[1]) };
  }
  if (parts[0] === "admin" && parts[1] === "reviews") {
    return { name: "admin-reviews" };
  }
  if (parts[0] === "opportunity" && parts[1]) {
    return { name: "opportunity", id: decodeURIComponent(parts[1]) };
  }
  if (parts[0] === "ielts" && parts[1] === "test" && parts[2]) {
    return { name: "ielts-test", id: decodeURIComponent(parts[2]) };
  }
  if (parts[0] === "ielts" && parts[1] === "writing-assessments" && parts[2]) {
    return { name: "ielts-writing-assessment", id: decodeURIComponent(parts[2]) };
  }
  if (parts[0] === "ielts" && parts[1] === "writing-assessments") {
    return { name: "ielts-writing-assessments" };
  }
  if (parts[0] === "ielts" && parts[1] === "writing" && parts[2]) {
    return { name: "ielts-writing", id: decodeURIComponent(parts[2]) };
  }
  if (parts[0] === "reads" && parts[1]) {
    return { name: "read", id: decodeURIComponent(parts[1]) };
  }
  if (parts[0] === "signin") {
    return { name: "signin" };
  }
  if (parts[0] === "profile" && parts[1] === "progress") {
    return { name: "profile-stats" };
  }
  if (parts[0] === "settings") {
    return { name: "settings" };
  }
  if (parts[0] === "profile") {
    return { name: "profile" };
  }
  if (parts[0] === "sat" && parts[1] === "mock" && parts[2]) {
    return { name: "sat-mock", id: decodeURIComponent(parts[2]) };
  }
  if (parts[0] === "sat" && parts[1] === "math" && parts[2] === "challenge" && parts[3]) {
    return { name: "sat-math-challenge", matchId: decodeURIComponent(parts[3]) };
  }
  if (parts[0] === "sat" && parts[1] === "math" && parts[2] === "challenge") {
    return { name: "sat-math-challenge" };
  }
  if (parts[0] === "sat" && parts[1] === "math" && parts[2]) {
    return { name: "sat-math-exercises", domain: decodeURIComponent(parts[2]) };
  }
  if (parts[0] === "sat" && parts[1] === "math") {
    return { name: "sat-math-exercises" };
  }
  if (parts[0] === "ielts" && parts[1] === "challenge" && parts[2]) {
    return { name: "ielts-challenge", matchId: decodeURIComponent(parts[2]) };
  }
  if (parts[0] === "ielts" && parts[1] === "challenge") {
    return { name: "ielts-challenge" };
  }
  if (parts[0] === "ielts" && parts[1] === "practice" && parts[2]) {
    return { name: "ielts-practice", skill: decodeURIComponent(parts[2]) };
  }
  if (parts[0] === "ielts" && parts[1] === "exercises" && parts[2]) {
    return { name: "ielts-exercises", skill: decodeURIComponent(parts[2]) };
  }
  if (parts[0] === "sat" && parts[1] === "practice" && parts[2]) {
    return { name: "sat-practice", categoryId: decodeURIComponent(parts[2]) };
  }
  if (parts[0] === "sat" && parts[1] === "challenge" && parts[2]) {
    return { name: "sat-challenge", matchId: decodeURIComponent(parts[2]) };
  }
  if (parts[0] === "sat" && parts[1] === "challenge") {
    return { name: "sat-challenge" };
  }
  if (parts[0] === "sat" && parts[1] === "lessons" && parts[2] === "beginner-guide") {
    return { name: "sat-lessons-beginner-guide" };
  }
  if (parts[0] === "ielts" && parts[1] === "lessons" && parts[2] === "beginner-guide") {
    return { name: "ielts-lessons-beginner-guide" };
  }
  if (parts[0] === "sat" && parts[1] === "lessons" && parts[2] === "reading" && parts[3] === "evidence-based-inference") {
    return { name: "sat-lessons-reading-evidence" };
  }
  if (parts[0] === "sat" && parts[1] === "lessons" && parts[2] === "writing" && parts[3] === "complete-sentences") {
    return { name: "sat-lessons-writing-sentences" };
  }
  if (parts[0] === "sat" && parts[1] === "lessons" && parts[2] === "writing" && parts[3] === "transitions") {
    return { name: "sat-lessons-writing-transitions" };
  }
  if (parts[0] === "archive") {
    return { name: "archive" };
  }
  if (parts[0] === "news" && parts[1]) {
    return { name: "news-article", id: decodeURIComponent(parts[1]) };
  }
  if (parts[0] === "news") {
    return { name: "news" };
  }
  if (parts[0] === "planner" && parts[1] === "setup") {
    return { name: "planner-setup" };
  }
  if (parts[0] === "planner") {
    return { name: "planner" };
  }
  if (parts[0] === "leaderboard") {
    return { name: "leaderboard" };
  }
  if (parts[0] === "leagues" && parts[1] === "new") {
    return { name: "league-new" };
  }
  if (parts[0] === "leagues" && parts[1]) {
    return { name: "league", id: decodeURIComponent(parts[1]) };
  }
  if (parts[0] === "leagues") {
    return { name: "leagues" };
  }
  if (parts[0] === "u" && parts[1]) {
    return { name: "public-profile", id: decodeURIComponent(parts[1]) };
  }
  return { name: "home" };
}

export function useRoute() {
  const [route, setRoute] = useState(() => parseHash(window.location.hash));

  useEffect(() => {
    function onHashChange() {
      setRoute(parseHash(window.location.hash));
    }
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return route;
}

export function categoryHref(category) {
  return `#/category/${category}`;
}

export function opportunityHref(id) {
  return `#/opportunity/${encodeURIComponent(id)}`;
}

export function completeHref(id) {
  return `#/opportunity/${encodeURIComponent(id)}/complete`;
}

export function adminReviewsHref() {
  return "#/admin/reviews";
}

export function ieltsTestHref(id) {
  return `#/ielts/test/${encodeURIComponent(id)}`;
}

export function writingTaskHref(id) {
  return `#/ielts/writing/${encodeURIComponent(id)}`;
}

export function writingAssessmentsHref() {
  return "#/ielts/writing-assessments";
}

export function writingAssessmentHref(id) {
  return `#/ielts/writing-assessments/${encodeURIComponent(id)}`;
}

export function readHref(id) {
  return `#/reads/${encodeURIComponent(id)}`;
}

export function signInHref() {
  return "#/signin";
}

export function profileHref() {
  return "#/profile";
}

export function settingsHref() {
  return "#/settings";
}

export function profileStatsHref() {
  return "#/profile/progress";
}

export function ieltsPracticeHref(skill) {
  return `#/ielts/practice/${encodeURIComponent(skill)}`;
}

export function ieltsExercisesHref(skill) {
  return `#/ielts/exercises/${encodeURIComponent(skill)}`;
}

export function satPracticeHref(categoryId) {
  return `#/sat/practice/${encodeURIComponent(categoryId)}`;
}

export function satMockHref(id) {
  return `#/sat/mock/${encodeURIComponent(id)}`;
}

export function satChallengeHref() {
  return "#/sat/challenge";
}

export function satChallengeMatchHref(matchId) {
  return `#/sat/challenge/${encodeURIComponent(matchId)}`;
}

export function plannerHref() {
  return "#/planner";
}

export function plannerSetupHref() {
  return "#/planner/setup";
}

export function leaderboardHref() {
  return "#/leaderboard";
}

export function satBeginnerGuideHref() {
  return "#/sat/lessons/beginner-guide";
}

export function ieltsBeginnerGuideHref() {
  return "#/ielts/lessons/beginner-guide";
}

export function ieltsChallengeHref() {
  return "#/ielts/challenge";
}

export function satReadingEvidenceHref() {
  return "#/sat/lessons/reading/evidence-based-inference";
}

export function satWritingSentencesHref() {
  return "#/sat/lessons/writing/complete-sentences";
}

export function satWritingTransitionsHref() {
  return "#/sat/lessons/writing/transitions";
}

export function newsArticleHref(id) {
  return `#/news/${encodeURIComponent(id)}`;
}

export function newsHref() {
  return "#/news";
}

export function archiveHref() {
  return "#/archive";
}

export function satMathExercisesHref(domain) {
  return domain ? `#/sat/math/${encodeURIComponent(domain)}` : "#/sat/math";
}

export function satMathChallengeHref() {
  return "#/sat/math/challenge";
}

export function publicProfileHref(id) {
  return `#/u/${encodeURIComponent(id)}`;
}
