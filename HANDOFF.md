# ScholarCompass — Developer Handoff

Read this first. It's kept up to date so a new session (AI or human) can
pick up the project without re-discovering the architecture from scratch.

## What this is
A student opportunity hub for Mongolian high-school/university students:
scholarships, competitions, volunteering, internships, IELTS reading
practice, SAT English practice, AI-graded IELTS Writing Task 2 essays
(`evaluate-essay` edge function, `writing_attempts`), SAT and IELTS 1v1
challenges, a weekly XP leaderboard, daily streaks, and user accounts. React + Vite, deployed on Vercel, backed by Supabase.

## Live URLs
- Site: https://scholar-compass-youth-opportunities.vercel.app
- GitHub: https://github.com/Erkhembold/Scholar-Compass-Youth-Opportunities-Hub-demo
- Supabase project ref: `ahcoccmcyumnvmakmlve`
  - SQL Editor: https://supabase.com/dashboard/project/ahcoccmcyumnvmakmlve/sql/new
  - Table Editor: https://supabase.com/dashboard/project/ahcoccmcyumnvmakmlve/editor

## CRITICAL: the workflow constraint
**An AI assistant working on this repo generally cannot reach Supabase's
network directly** (sandboxed dev environments typically only allowlist
GitHub/npm/PyPI-type domains, not `*.supabase.co`). Assume this is true
unless you've just verified otherwise for your own environment.

The established workflow is therefore:
1. AI writes/edits app code, builds it, commits, and pushes to GitHub
   directly (needs a GitHub PAT with `repo` scope from the user — these
   expire, ask for a fresh one when a push fails with an auth error).
2. Vercel auto-deploys on push to `main`.
3. Any database change (tables, RLS, columns) is written as a `.sql`
   file under `/supabase/` and handed to the user as a labeled,
   copy-pasteable block. **The user runs it manually** in the Supabase
   SQL Editor and reports back success/errors. Do not assume a
   migration has been run just because the file exists in the repo —
   always ask for confirmation, ideally by having them check the Table
   Editor.
4. The user is non-technical with Supabase specifically. Give exact
   URLs, tell them exactly what button to click, and expect to
   troubleshoot copy-paste mistakes (e.g. including a shell command or
   "Output" line by accident when pasting SQL).

## Environment variables (Vercel)
`VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set in the Vercel
project's Environment Variables (type: **Config**, not Secret — Vercel
rejects `VITE_`-prefixed vars marked Secret since they're bundled into
client JS anyway). `src/lib/supabaseClient.js` exports `null` if these
are missing, and every consumer checks for that before using it.

**Profile page (mobile)** — `src/pages/ProfilePage.jsx` renders four
stacked blocks (basic info, League & Achievements, IELTS Reading
history, Saved Opportunities). The last two collapse into an accordion
on mobile only via `CollapsibleSection.jsx` + `useIsMobile.js` (720px
breakpoint, matches CSS). **Layout gotcha already hit once**: the outer
wrapper classes (`.signin`, `.signin__inner`) are shared with
`SignInPage.jsx` and were originally written assuming exactly one
child card, using `display:flex` in row direction with
centering tricks (`justify-content`/`align-items`) that only work for
a single item. Adding more sibling blocks under those same classes
made them lay out horizontally/overlap instead of stacking — fixed by
(1) making `.signin__inner` `flex-direction: column` with
`align-items: center` instead of row + `justify-content: center`, and
(2) making sure ProfilePage only ever nests ONE direct child under
the `.signin`-classed `<section>` (merge any new sections into the
existing `.signin__inner` div rather than adding a sibling
`.section__inner`). If you add a fifth block to this page, put it
inside the same `signin__inner` div, not a new top-level sibling — the
same class is used by two things that fought each other before.

## Key systems and where they live

**Auth & profiles** — `src/context/AuthContext.jsx` wraps the app,
exposes `user`/`profile`/`signUp`/`signIn`/`signOut`/`updateProfile`.
Profile row lives in `public.profiles` (see `supabase/profiles_schema.sql`
+ `leaderboard_schema.sql` for later added columns: `current_league`,
`weekly_xp`, `lifetime_xp`, `last_processed_week`, `badges`).

**Leaderboard / leagues** — `src/utils/leaderboard.js` (week-clock math,
ranking, promotion/relegation rules), `src/hooks/useLeagueBoard.js`
(fetches real players only), `src/pages/LeaderboardPage.jsx` (no league
selector by design — a user only ever sees their own league, enforced by
RLS on `public.leaderboard_entries`, see `supabase/leaderboard_secure.sql`
— **this must be the latest leaderboard SQL run; earlier
`leaderboard_public_view.sql` is superseded/insecure, do not re-run it**).
No fake/filler users in the live board — empty seats render as
`EmptyLeaderboardSlot`, not synthetic people.

**XP** — `src/utils/xp.js` is the single source of truth for point
values (`XP_REWARDS`). Currently wired: IELTS mock test completion
(`ieltsPractice`, flat), SAT practice (`satQuestion`, small amount per
question, first-correct-only — deliberately NOT a lump sum per test,
per explicit user preference).

**IELTS practice** — `src/data/ieltsTests.js`. **All 10 mock tests are
fully built** (verified: `grep -c "comingSoon: true"` returns 0, `grep -c
"id: \"reading-mock"` returns 10) — an earlier handoff note here claimed
tests 3–10 were still unfinished; that was stale, corrected now. Entry
point is `IeltsPracticePicker.jsx` → skill chooser → `/ielts/practice/:skill`.
Note: another session added a *second*, possibly overlapping IELTS entry
point (`IeltsExercisesPicker.jsx` / `ieltsReadingExercises.js` /
`IeltsExercisesPage.jsx`) — reconcile or clarify with the user which one
is meant to be canonical before adding more IELTS content, to avoid two
parallel systems. (This one is still genuinely unresolved, unlike the
mock-test note above.)

**Beginner Lessons** — `src/components/lessons/` (10 reusable atomic
components: `LessonLayout`, `LessonHeader`, `ConceptCard`, `ExampleCard`,
`QuestionCard`, `AnswerChoice`, `AnswerExplanation`, `TakeawayCard`,
`LessonProgress`, `LessonNavigation`, `Breadcrumb`, plus the
`useActiveSection` scroll-spy hook). 5 pages built on top of this
library, each its own file under `src/pages/` (not a generic
JSON-driven renderer — the section layouts vary too much lesson to
lesson for that to be worth building yet):
- `/sat/lessons/beginner-guide`
- `/ielts/lessons/beginner-guide`
- `/sat/lessons/reading/evidence-based-inference`
- `/sat/lessons/writing/complete-sentences`
- `/sat/lessons/writing/transitions`

All content in these 5 pages was supplied verbatim by the user, not
generated. `.lesson-grid`/`.lesson-mini-card`/`.lesson-flow`/
`.lesson-timeline`/`.lesson-elimination`/`.lesson-callout` are shared
utility CSS classes added alongside these pages for patterns the
original component library didn't cover (N-up card grids, compact
stat cards, etc.) — reuse these before adding new ones-off classes for
a 6th lesson. The SAT Reading lesson's "worked example" section needed
richer post-answer content (per-option elimination cards) than
QuestionCard's single explanation-string prop supports, so that one
block is custom-built directly from `AnswerChoice`/`AnswerExplanation`
with local state, same interaction contract as QuestionCard otherwise
— see `SatReadingLesson01Page.jsx` if a future lesson needs the same
pattern. Not yet linked from any nav menu or category page — reachable
only by direct URL for now; ask the user before adding nav entries, in
case that's intentionally being staged separately.

**SAT practice** — `src/data/satQuestions.js` (180 original questions: 80
base `CS01`-style ids + the 100-question `SC-SAT-RW-###` bank), `SatCategoryOverview.jsx` (progress per
domain), `SatPracticePage.jsx` (question workspace, difficulty/skill filters;
the base 80 have no metadata and only show under "All"). The 100-question bank
is generated: edit `data/sat_rw_bank_v1.csv` then run
`node scripts/gen-sat-rw-bank.mjs` -> `src/data/satRwBank.js` (a test fails if
they drift). Not official College Board material. No SQL needed (ids are text).
6 "Command of Evidence — Quantitative" rows (SC-SAT-RW-021..026) refer to a
chart/table that is not in the spreadsheet; imported verbatim, flagged to owner. Progress persisted
per-question in `public.sat_progress` (`supabase/sat_progress_schema.sql`).

**Opportunities** — `src/data/opportunities.js`, static array, images in
`src/assets/opportunities/`. Save/bookmark via `useSavedOpportunities.js`
+ `public.saved_opportunities`. Deadline urgency indicator was added by
another session — verify it's still working after any opportunity-data
changes.

**i18n** — `src/context/LanguageContext.jsx` + `src/data/translations.js`.
`t("English string")` looks up a dictionary; falls back to the English
string if no translation exists (safe no-op, never crashes). Only UI
chrome is translated — actual opportunity/article/test content stays in
English by design.

## SAT 1v1 Challenge (built — SQL confirmed run)
Full create/join/lobby/play/results flow (`SatChallengePage.jsx`,
`useSatMatch.js`). `supabase/sat_matches_schema.sql` and
`sat_matches_play_schema.sql` were both confirmed run by the user (checked
Table Editor, saw `sat_matches`). `ielts_matches_schema.sql` and
`sat_math_1v1_schema.sql` (same pattern, for the IELTS and SAT Math 1v1
modes) were handed to the user but not explicitly reconfirmed since —
all three schema files are idempotent, so re-running any of them is safe
if unsure.

## Opportunity archive (expired listings)
Opportunities are a **static array** in `src/data/opportunities.js` (not in
Supabase), so "archived" is derived from the deadline, never stored as a flag
and never deleted. All logic is in `src/utils/deadline.js`:
`isDeadlinePassed` / `isOpportunityArchived` / `partitionOpportunities` /
`getActiveOpportunities`. Rules: deadlines are read in **Ulaanbaatar time
(UTC+8)** regardless of the viewer's timezone; a date with no time means end
of that day; missing/label-only/malformed deadlines are **never** archived
(wrongly hiding a live listing is worse than showing a stale one). Label-only
event listings (e.g. "Event day — Sep 26, 2026") carry an optional
`deadline.archiveDate` (last event day) used only for archiving — it adds no
countdown indicator. **When adding a label-only event opportunity, add an
`archiveDate` or it will never leave the active board.**
Active-only: homepage `OpportunityBoard`, `CategoryPage`. Archived: `#/archive`
(`ArchivePage.jsx`, linked from the board, category pages, and footer).
Detail pages and Saved Opportunities still show archived items (old links and
bookmarks keep working; detail shows an "Archived" notice). This also fixed a
bug where a passed deadline showed "Deadline today" for up to 24h.
Known gap: "World Cleanup Day" has only "Rolling until event day" — no date in
the data, so it can't archive until an `archiveDate` is added.

## Daily streaks + IELTS exercise history (built — SQL must be run)
Part of the "personalized student dashboard" project (see the four-stage plan
the user gave: streaks -> progress tracker -> weak-area diagnosis -> roadmap,
plus onboarding for NEW users only and an edit-goals screen for existing ones).
**Only streaks + exercise history are built so far.** Weak-area diagnosis is
deliberately deferred until the SAT Math exercises existed; they now do (see
"SAT Math (Exercises + 1v1)" below), so weak-area diagnosis is unblocked.

**Manual step (not yet confirmed run):** `supabase/streaks_and_exercise_history.sql`
in the SQL Editor. Until it runs, the UI degrades gracefully: StreakCard shows
"streaks aren't switched on yet", `recordActivity` silently returns null, and
IELTS exercises save nothing. Nothing else breaks. It's idempotent.

- **Day convention:** a day is a calendar day in **Ulaanbaatar time
  (UTC+8)**, same as opportunity deadlines. The DATABASE decides "today"
  (`public.ub_today()`), never the browser. `src/utils/streak.js` mirrors it
  for display only (`todayInUB`, `weekDates` Monday-first, `streakStatus`).
- **Storage:** `profiles.current_streak / longest_streak / last_activity_date`
  + `public.activity_log` (unique per user+type+ref+day, so duplicate events
  are ignored). Only `public.record_activity(p_type, p_ref)` (SECURITY DEFINER)
  moves a streak; a trigger reverts direct client edits of those 3 columns
  (SQL Editor edits are allowed — no JWT). Clients cannot insert into
  `activity_log`; they can read only their own rows.
- **Rules:** first activity -> 1; same day again -> unchanged; yesterday ->
  +1; anything older -> reset to 1 (longest kept). A stored streak whose last
  activity is older than yesterday is DISPLAYED as 0 immediately ("broken")
  even though the column isn't rewritten until the next activity.
- **What counts** (`recordActivity(type, ref)` from `utils/streak.js`, types
  allow-listed in SQL): `sat_question` (any submitted answer, solo AND SAT 1v1 —
  both go through `useSatProgress.recordAnswer`), `ielts_exercise`,
  `ielts_mock` (only if >=1 question answered), `ielts_writing` (after the
  essay is saved), `ielts_1v1` (on finish), `lesson`. Opening the site or
  refreshing counts for nothing. XP is untouched.
- **Lessons** had no completion signal, so `components/LessonCompleteButton.jsx`
  ("Mark lesson complete") sits at the end of all 5 lesson pages; state is read
  back from `activity_log` (type `lesson`, ref = lesson id). **A 6th lesson
  page must add `<LessonCompleteButton lessonId="..."/>` too.**
- **UI:** `components/StreakCard.jsx` + `hooks/useStreak.js`, currently on the
  Profile page (inside the same `signin__inner`, per the layout gotcha above).
  When the authenticated dashboard homepage is built it should move there.
  `recordActivity` dispatches a `sc:activity` window event; AuthContext reloads
  the profile on it and `useStreak` refetches the week.
- **IELTS exercise history:** every submitted answer in
  `IeltsExercisesPage` is saved to `public.ielts_exercise_attempts`
  (`utils/ieltsExerciseHistory.js`): exercise id/type, `skill` (READING_SKILL_TAGS
  tag — mc items carry their own, others map from type), difficulty, correct,
  items_correct/items_total (tfng has several statements), raw answer. Repeats
  are kept as history. Shown on Profile under "IELTS Reading history" ->
  "Reading exercises". Signed-out users can still practise; nothing is saved.
  This table is the intended feed for the future weak-area engine.
- **Verified:** SQL rules run against a local Postgres 16 with the real file
  (first/consecutive/same-day/duplicate/missed-day/tamper/RLS/anon/isolation);
  UI driven in headless Chrome with a mocked Supabase (light+dark, desktop 1280
  + mobile 390, browser TZ deliberately not Ulaanbaatar, UB midnight boundary
  via a fake clock). Not verified against the live Supabase project.
- **Honest limit:** answers are graded in the browser and the question banks
  ship in the JS bundle, so a determined user could call `record_activity` by
  hand. The design stops accidental/trivial gaming and cross-user access, not
  a deliberate attacker; real protection needs server-side grading.
- **Still-open pre-existing weakness:** `profiles` update RLS has no column
  limit, so users can edit their own `weekly_xp`/`lifetime_xp` (and
  `awardXp` is a client-side read-modify-write). Not changed here.

## Public student profiles + profile pictures (built — SQL must be run)
Other students can now see a limited public card for any student:
name, avatar photo, daily streak (current + longest), SAT target score,
IELTS target score. **Nothing else** — no email, school, grade, intended
major, XP, league, saved opportunities, or practice history.

**Manual step (not yet confirmed run):** `supabase/public_profiles_and_avatars.sql`
in the SQL Editor. Run it after `streaks_and_exercise_history.sql` (it calls
`public.ub_today()`) — though it's written defensively so either order is
safe, including running it before `leaderboard_secure.sql` even exists yet.
Idempotent.

- **Why not just open `profiles` to other users:** RLS filters ROWS, not
  COLUMNS — a same-visibility policy on `profiles` would let anyone fetch
  private columns (email, school, grade...) via a raw REST call, same
  reasoning as the existing `leaderboard_entries` design. Instead the only
  door is `public.get_public_profile(p_id)` (SECURITY DEFINER), which
  returns exactly the 6 allowed fields for ONE profile at a time (no
  "list everyone"), only to signed-in callers.
- **Opt-out:** `profiles.profile_visible` (default true). When false,
  `get_public_profile` returns null for everyone except the owner — same
  response as a nonexistent id, on purpose (doesn't reveal *why*).
- **Streak shown is corrected for missed days** (same "broken -> 0, longest
  kept" rule as the owner's own streak card), computed inside the function
  using `ub_today()`, so viewers never see raw `last_activity_date`.
- **Target scores:** new `profiles.sat_target_score` (400-1600) and
  `ielts_target_score` (1-9, half-point steps) with CHECK constraints.
  Editable on the Profile page's existing edit form.
- **Avatars:** public Storage bucket `avatars` (2 MB limit, jpg/png/webp
  only). Client can only write to `<own user id>/avatar.<ext>` — enforced
  both by storage policies AND a `profiles.avatar_path` CHECK constraint
  (`avatar_path like id || '/%'`) so the column can't be pointed at someone
  else's file or an outside URL. One fixed filename per user (re-upload
  overwrites) — accept up to ~1h of CDN cache staleness after changing
  photo (bucket `cacheControl: 3600`), not solved here.
  `components/Avatar.jsx` (photo-or-initial, used everywhere), `AvatarUpload.jsx`
  (owner-only, on Profile page), `utils/avatar.js`.
- **New route:** `#/u/:id` -> `pages/PublicProfilePage.jsx`. Visiting your
  own link points to your real Profile page instead. Leaderboard rows for
  real users (not demo seats, not yourself) now link here and show avatars;
  `leaderboard_entries` gained a mirrored `avatar_path` column + trigger
  update (guarded to no-op if that table doesn't exist yet).
- **Verified:** SQL exercised against local Postgres 16 — field-limited
  return value, visibility opt-out (self still sees own hidden profile),
  raw-table access still owner-only, unknown id, CHECK constraints (target
  score ranges, avatar own-folder), streak/name un-editable by other users,
  anon + signed-out both blocked, storage policies (own-folder insert/
  update/delete allowed, other-folder/no-folder/wrong-bucket blocked),
  and the leaderboard avatar-sync trigger in both file-application orders.
  UI verified in headless Chrome with a mocked backend: upload flow (incl.
  oversized-file client-side rejection), visibility toggle, visible/hidden/
  unknown/self/signed-out states of `/u/:id`, and the leaderboard link +
  avatar render. Not yet verified against the live Supabase project.

## SAT/IELTS progress tracker + weak-area diagnosis (built — SQL must be run)
Priorities 2 and 3 of the personalized-dashboard plan (see the streaks
section above for the full plan). Built together since both are pure
derivations of the same practice data.

**Manual step (not yet confirmed run):** `supabase/sat_math_progress.sql`
in the SQL Editor. Independent of the other migrations — order doesn't
matter. Idempotent. Fixes a real gap: `SatMathExercisesPage` saved
**nothing** before this — every answer lived only in React state and
vanished on navigation.

- **Also fixed:** `sat_math_match_answers` (the SAT Math 1v1 answer log)
  deliberately has no SELECT policy at all — not even the two players in a
  match could read it. Added `public.get_my_sat_math_answers()` (SECURITY
  DEFINER, filters by `auth.uid()` internally) as the one safe read path:
  a student's own answers, and only their own, regardless of which
  `match_id` existing data has. Domain/topic per question stay in
  `src/data/satMathQuestions.js` only (not duplicated into SQL) — the
  frontend merges the two so the taxonomy has one source of truth, same
  reasoning as the existing `gen:sat-math-key` script.
- **SAT Math exercises + 1v1 now report streak activity too** (`sat_question`,
  same type SAT R&W already used) — this was a real gap, not by design;
  neither hooked into `recordActivity` before this.
- **`utils/progress.js` + `utils/weakAreas.js`**: pure functions, no
  network calls, so the derivation logic is directly unit-testable (was
  run against ~25 hand-written cases during development covering merge
  behavior, threshold behavior, and the "no data" vs "not enough data"
  distinction — not committed as a test file, since this repo has no test
  runner wired up for plain Node scripts; `npm test` here is the SAT-Math
  answer-key sync/lint check).
- **`hooks/useProgressData.js`** fetches every raw row once (SAT R&W, SAT
  Math exercises, SAT Math 1v1 via the new function, IELTS mocks, IELTS
  Reading exercises) and feeds both derivations from the same fetch.
  Refetches on the `sc:activity` event streaks already dispatch.
- **Why SAT Reading & Writing is reported as "mastery," not "accuracy"**:
  `sat_progress` is a sticky one-row-per-question table (has this question
  EVER been gotten right), not a per-attempt log — that's true of the
  existing schema, not something changed here. Relabeling it as a false
  "accuracy %" would overstate what the data actually shows, so R&W
  progress reads "Mastered 8/10 questions tried" instead. SAT Math and
  IELTS Reading exercises ARE real per-attempt logs, so those get a true
  accuracy percentage.
- **SAT score vs. practice performance, and IELTS score vs. practice**, are
  kept visibly distinct per the spec: SAT shows a target score plus real
  practice stats with an explicit note that there's no official diagnostic
  test; IELTS shows a real band from the most recent mock test (not
  invented from exercise accuracy) separately from Reading-exercise
  accuracy.
- **Weak-area diagnosis**: `MIN_SAMPLE = 5` (spec's "1 wrong out of 1 ≠
  weak area" rule) across three subjects — SAT R&W (by the 4 official
  domains), SAT Math (by the 4 official domains — sub-topic tags exist in
  the data but aren't enough sample per-topic yet for most students, so
  diagnosis is domain-level for now), IELTS Reading (by skill tag from
  `ielts_exercise_attempts`, not the coarser mock `by_type` — the two use
  different granularities and weren't merged). Below the threshold shows
  "not enough data" (some attempts) vs. "No practice yet" (zero attempts)
  as genuinely different states, never a fabricated weak area. Each
  flagged area links straight to that subject's practice page.
- **UI**: `components/ProgressTracker.jsx` + `WeakAreaCard.jsx`, on the
  Profile page for now (same "belongs on the future dashboard homepage"
  caveat as StreakCard above — Stage 7 still pending).
- **Also fixed a real CSS bug found while testing this**: an unclosed
  `.profile-subhead` rule (from the streaks session) had silently
  swallowed every SAT Math style rule that came after it into one broken
  selector — `SatMathExercisesPage` had never actually loaded its intended
  CSS. Confirmed fixed with a real render (screenshot), not just a build
  check, since a build can succeed with broken CSS.
- **Verified:** SQL exercised against local Postgres 16 (own-answers-only
  isolation via the new function even though the underlying table has zero
  policies, direct-table-read still fully blocked, insert restricted to
  own user_id, anon/signed-out blocked). UI driven in headless Chrome with
  a mocked backend: brand-new user (everything honestly empty, no
  fabricated numbers), a realistic mixed-data user (correct merge of
  exercises + 1v1 into SAT Math accuracy, correct mastery math for R&W,
  real IELTS band surfaced, weak areas correctly flagged only once over
  threshold), practice-this links, signed-out gating, and the SAT Math
  submit flow persisting an attempt + firing streak activity. All earlier
  sessions' test suites (36 checks) re-run clean on top of this. Not yet
  verified against the live Supabase project.

## Leaderboard hotfix: only the signed-in user was visible (fixed)
`fetchLeaguePlayers()` started selecting `avatar_path` unconditionally
when public profiles were added. That column only exists once
`supabase/public_profiles_and_avatars.sql` has been run — until then the
select failed outright, the function's existing "return `[]` on any
error" fallback silently swallowed it, and every real player vanished
except the client's own synthesized `meEntry` row. Fixed by retrying the
same query without `avatar_path` on error, so the leaderboard itself
never breaks just because that separate, newer migration hasn't been
applied yet — same graceful-degrade pattern used everywhere else in this
project (StreakCard, ProgressTracker, etc. all show a "not switched on
yet" notice instead of breaking core functionality; this file should have
followed that pattern from the start and didn't). Verified by reproducing
the exact failure (a mocked backend that errors on any request naming
`avatar_path`) before and after the fix.

## Real weekly league promotion / relegation (built — SQL must be run)
Leagues previously never really moved anyone. `processWeeklyReset()` (the
function this replaces) ran per-user, client-side, only when that user's
own Profile or Leaderboard page happened to load, and to decide whether
THEY were promoted it built a one-off board of ~39 deterministically-
seeded FAKE players and ranked the user against those — never against the
real students actually shown on the Leaderboard page. So a user's league
had no real relationship to how they did against real competitors.

**Manual step (not yet confirmed run):** `supabase/league_promotion.sql`
in the SQL Editor. Independent of the other migrations. Idempotent.

- **`public.run_weekly_league_rollover()`** (SECURITY DEFINER) computes
  every real user's rank from real `weekly_xp` in `leaderboard_entries`,
  resolves promotion/stay/relegation for every league in one pass (so no
  league's outcome depends on another league's outcome from the same
  rollover — all computed from a single snapshot via window functions,
  then applied together), and updates every real profile at once: new
  `current_league`, `weekly_xp` reset to 0, and a Gold/Silver/Bronze badge
  appended (not overwritten) for each league's top 3. Same thresholds as
  before (rank <= 15 promotes, bottom 5 relegates, `totalPlayers` is the
  REAL per-league count, not the 40-seat capacity) — `zoneForRank` /
  `resolveOutcome` stay in `leaderboard.js` too, now display-only (used
  for the Leaderboard page's zone labels), while the SQL function is the
  only thing that actually moves anyone.
- **Idempotent per week**, not per user: a singleton
  `league_rollover_state` row tracks the last processed week (same
  Monday-anchored week as `getWeekInfo()`'s EPOCH/WEEK_MS), locked with
  `for update` before the check so concurrent triggers from different
  students can't double-process. Seeded to the CURRENT week on first run
  (not replayed backward) — see the file's own comment for why an exact
  historical replay isn't recoverable (no per-week XP snapshot table
  exists, same limitation the old client-side version had).
  `src/utils/leaderboard.js` still exports a client-side
  `triggerWeeklyRollover(supabase, profile)` that calls this RPC then
  re-reads the caller's own profile row, called opportunistically from
  both the Leaderboard and Profile pages on load (unchanged call sites,
  just swapped which function they call) — so a rollover still happens
  promptly even with nobody running a server-side cron.
- **Best-effort `pg_cron` scheduling** is included (guarded in a
  `DO`/`EXCEPTION` block so it never fails the rest of the file if that
  extension isn't available on this Supabase project/plan) to also run it
  automatically right at the week boundary. Not verified against the live
  project — only confirmed the guard doesn't break anything when pg_cron
  is absent, which is the case in this sandbox.
- **Deleted** the demo-player generator (`generateDemoPlayers`,
  `buildLeaderboard`, and their seeded-RNG helpers) along with
  `processWeeklyReset` — confirmed nothing else in the app imported them
  before removing.
- **Verified:** SQL exercised against local Postgres 16 with a realistic
  multi-league seed (20 real Bronze players, 10 Silver, 5 in the top
  league) — correct top-15 promotion and bottom-5-stays-in-Bronze floor
  math, a small league (10/10) where everyone promotes because there
  aren't enough real competitors to fill a relegation zone, the top
  league's promotion-zone players correctly staying (no league above),
  badges assigned to the real top 3 by rank and accumulating (not
  overwriting) across weeks, same-week idempotency (second call is a
  no-op, nothing double-applied), and anon/signed-out both blocked. UI
  driven in headless Chrome with a mocked RPC: real promotion reflected
  on both the Leaderboard and Profile pages without a reload, and RPC
  failure (SQL not yet run) degrading gracefully with no crash. Full
  regression: 59 checks across every earlier suite in this project still
  pass. Not yet verified against the live Supabase project.


## Personalized roadmap (Priority 4 — built)
The last of the four dashboard-plan priorities (streaks → progress
tracker → weak-area diagnosis → roadmap). No SQL step — purely a
derivation of data the earlier three priorities already collect.

- **`utils/roadmap.js`**: pure, network-free step generators, same style
  as `utils/progress.js` / `weakAreas.js` (unit-tested against 24 cases
  during development — merge/threshold behavior, not committed as a test
  file, see the same note under the progress-tracker section above for
  why). `buildSatRoadmap` / `buildIeltsRoadmap` each produce an ordered
  list of `{id, title, done}` steps from real progress + weak-area data;
  `withStatus` marks the first not-done step `"current"` (the one
  actionable thing to do next), everything before it `"done"`, everything
  after `"upcoming"`. A step's `done` state is recomputed from live data
  every render — nothing is stored, so it can never drift from reality.
- **No fabricated journey for a new user**: if a subject has neither a
  target score/band nor any practice at all, its roadmap is a single
  "Set a target to get your personalized roadmap" prompt — not a fake
  5-step script with nothing behind it. Once there's a real goal or real
  practice, the full adaptive sequence appears: set target → first
  practice → (more data needed, if diagnosis isn't confident yet) →
  practice the real weakest area → keep practicing (trailing, never
  marked done). A weak area's step is marked done once its accuracy/
  mastery clears 70% (`MASTERY_BAR` in `roadmap.js`) — a deliberately
  higher bar than `MIN_SAMPLE`'s "confident enough to name it" threshold,
  so a step doesn't flip to done the moment a weak area is barely
  identified.
- **UI**: `components/RoadmapCard.jsx`, on the Profile page (same
  temporary-home caveat as every other dashboard piece — Stage 7 still
  pending). Each step links to the right practice page (SAT Math weak
  area → SAT Math exercises, IELTS weak area → IELTS Reading exercises,
  target-setting → Profile's own edit form, etc.) except done/trailing
  steps, which aren't links.
- **Verified**: 24 unit-test cases (brand-new user gets the single prompt
  not a fake journey, target/practice steps flip done at the right time,
  a mastered area doesn't keep nagging, a genuinely weak area does, the
  trailing step never completes, `withStatus` ordering, and a full
  composed roadmap end to end). UI driven in headless Chrome: empty
  state, a realistic mixed-mastery student (confirmed the *current*
  highlighted step is the real weak domain, not the already-mastered
  one), current-step links resolving to the correct practice page, and
  signed-out gating. Full regression: all 65 checks from every earlier
  suite in this project still pass on top of this. Not yet verified
  against the live Supabase project (nothing here needs it — no new
  tables or RPCs).


## New-user onboarding + real dashboard homepage (built — SQL must be run)
Stages 5–8 of the dashboard plan: a short onboarding flow for brand-new
users, and the authenticated homepage the streak/progress/weak-area/
roadmap cards were always meant to live on (they'd been sitting on the
Profile page as a stand-in since the streak session — that caveat is
resolved now).

**Manual step (not yet confirmed run):** `supabase/onboarding.sql` in the
SQL Editor. Independent of the other migrations. Idempotent.

- **Existing users are never forced through onboarding — enforced at the
  database level, not just by frontend logic.** `onboarding_completed` is
  added with `default true`, which Postgres backfills into every row that
  already exists the moment the column is added — no separate UPDATE
  needed, and nothing here can touch a user who already finished
  onboarding. Genuinely new sign-ups need the opposite, so
  `public.handle_new_user()` (the trigger that fires exactly once per
  brand-new `auth.users` row) was updated to explicitly insert
  `onboarding_completed = false` — this covers Google sign-ups too, since
  those create their account through the same trigger, no separate
  handling needed.
- **New profile columns**: `intended_countries text[]`, `preparing_for_sat
  boolean`, `preparing_for_ielts boolean`, `sat_target_date date`,
  `ielts_target_date date`. Reused existing columns for the rest (`grade`,
  `intended_major`, `sat_target_score`, `ielts_target_score`) rather than
  duplicating them, per the spec's own instruction to check the schema
  first.
- **`pages/OnboardingPage.jsx`**: every field skippable (no field blocks
  reaching the dashboard — both "Start using ScholarCompass" and "Skip for
  now" save whatever was filled in, if anything, and mark onboarding
  complete either way). Uses a new shared `components/ToggleGroup.jsx`
  (tappable chips, single or multi-select) — also used by the Profile
  page's goal-editing form now, so the two stay consistent.
- **`pages/DashboardPage.jsx`**: the real authenticated homepage. Greeting
  + the 4 cards (`StreakCard`, `ProgressTracker`, `WeakAreaCard`,
  `RoadmapCard` — moved here from Profile) + the exact same
  `OpportunityBoard` every visitor sees, unmodified, so nothing is lost by
  no longer landing on the public homepage. Deliberately skips the public
  homepage's Hero/Notification/SuggestedReads/About sections — those are
  for visitors deciding whether to sign up, not a returning student.
- **The routing gate lives in `App.jsx`'s "home" route** (also the catch-
  all for any unrecognized URL, matching the old behavior's fallback):
  signed-out → public `HomePage` (unchanged); signed-in but the profile
  fetch hasn't resolved yet → a brief loading state (see `AuthContext`'s
  new `profileLoading`, distinct from `loading`, which flips false right
  after the *session* resolves, before the profile row fetch does — without
  this a race could flash the wrong page); signed-in with
  `onboarding_completed === false` → `OnboardingPage`; everything else
  (`true`, or the column missing entirely because the SQL hasn't run,
  or even an unexpectedly-null profile) → `DashboardPage`, never
  onboarding. All three post-auth redirects (email/password sign-up,
  sign-in, Google OAuth) now land on `#/` instead of `#/profile`, so this
  one gate decides where a person actually ends up either way.
- **Profile page is now settings-only**: the 4 cards moved out to the
  dashboard; a "View my dashboard" link was added; the edit form gained
  the new goal fields (countries as multi-select chips, SAT/IELTS prep as
  Yes/No/Not-sure chips, target dates) alongside the existing ones, and
  the read-only view shows all of them. This is Stage 8 (existing users
  can edit their goals any time) — done by extending the form that
  already existed rather than building a separate screen.
- **Verified**: SQL exercised against local Postgres 16 — seeded a user
  BEFORE running the migration and confirmed they land on
  `onboarding_completed = true` (never forced through onboarding), then
  inserted a new `auth.users` row AFTER and confirmed the trigger gives
  them `false`. UI driven in headless Chrome: a brand-new user sees
  onboarding not the dashboard; filling it in and finishing saves every
  field and flips to the dashboard; "Skip for now" completes onboarding
  with nothing forced; an existing user goes straight to the dashboard
  every time; a profile with the `onboarding_completed` column missing
  entirely (migration not run) still reaches the dashboard, never traps
  the user in onboarding; a signed-out visitor still gets the normal
  public homepage; the Profile page shows the saved goal fields, links to
  the dashboard, and no longer shows the 4 cards. Full regression: all 65
  checks from every earlier suite in this project still pass (several
  needed their navigation target updated from `#/profile` to `#/`, since
  that's genuinely where the cards live now — not a regression, an
  intentional part of this move). Not yet verified against the live
  Supabase project.


## Homepage (`#/`) simplified, per the user's own sketch
Following a rough reference image the user drew (greeting + streak pill
top-right, "Level progress" and "Your progress" centered side by side,
nothing else above the Opportunity board), `DashboardPage.jsx` was pared
back down:
- **Removed from `#/`**: the full `StreakCard` (week row, longest-streak
  stat, milestone messaging), `WeakAreaCard`, and `RoadmapCard`. All
  three still exist and render in full on `/profile` (now the "everything"
  view; `#/` is the lean daily check-in) — nothing was deleted, just
  un-rendered from the homepage specifically.
- **New `components/DashboardStreakPill.jsx`**: a compact "🔥 X Day
  Streak" readout for the header only — no week row, no longest-streak
  stat, no milestone text. Links to `/profile/stats`. Renders nothing at
  all (not even "0 Day Streak") while `isSetUp` is false, so a
  not-yet-migrated database never shows a misleading zero.
- **`dashboard__header`**: greeting and the streak pill in one flex row,
  pill right-aligned, matching the sketch's "Hello, user! ... X Day
  Streak" layout. Wraps to stack cleanly on mobile.
- **`dashboard__cards` now centers exactly two cards** (`LevelCard` +
  `ProgressTracker`) instead of the previous 4-card auto-fit grid.
- **Test files updated, not just the app**: several of this session's own
  Playwright suites (`ui_test.py`, parts of `ui_test2/4/6.py`) had
  hard-coded assumptions that the full StreakCard/WeakAreaCard/RoadmapCard
  lived on `#/` — because at the time they were written, they did. Updated
  those specific assertions to check `/profile` instead, where that
  content now actually lives; the ProgressTracker-specific assertions in
  the same files correctly stayed on `#/`, since that card IS still there.
  This is the same category of fix as the earlier `#/profile` → `#/`
  updates from when the cards first moved the other direction — tests
  tracking where the UI genuinely is, not a sign of app regressions.
- **Verified**: 14 new checks (greeting, streak pill content and its
  absence pre-migration, Level/Progress presence, confirmed absence of
  the three removed sections, Opportunity board still present, light/dark/
  mobile) plus the full existing suite (96 prior checks) all passing
  after retargeting. Build, CSS-brace check, contrast check, and this
  repo's own `npm test` all clean.

## Fixed: Google sign-in completed but never actually logged anyone in
The real bug behind "Google sign-in doesn't work" — not a Supabase
dashboard config issue, a code bug. `lib/supabaseClient.js`'s
`createClient()` had no `flowType` set, so it used the library's default
**implicit flow**, which returns the session as a URL **hash fragment**
(`#access_token=...`). This app's own router is also hash-based, and
`signInWithGoogle()`'s `redirectTo` ended in `#/` — so the final return
URL had two `#` characters
(`.../#/#access_token=xyz&refresh_token=abc...`). Per URL spec, only the
first `#` starts a fragment; everything after is swallowed into one
string. The router tried to parse the combined mess as a route, the auth
token was never where Supabase's client looks for it, and the session
was silently dropped — Google approved the sign-in, a session was
issued, and the browser threw it away. Matches the reported symptom
exactly: looked like nothing happened, no error, no profile.

Fixed two ways together (either alone would have broken the other case):
- `supabaseClient.js` now passes `{ auth: { flowType: "pkce" } }` to
  `createClient()`, so the return trip uses a `?code=` query parameter
  instead of a hash fragment — the router never touches it.
- `AuthContext.jsx`'s `redirectTo` dropped its trailing `#/` entirely.
  Even with PKCE, a trailing hash would still break things: an OAuth
  provider appends its own params to the END of whatever URL you give
  it, and anything after an existing `#` is always part of the fragment,
  never a real query parameter — so `?code=...` would have landed in
  `location.hash` instead of `location.search` regardless of flow type.
  The router already treats a bare origin+path (no hash at all) as
  `"home"` (see `parseHash` in `router.js`), so no routing logic needed
  to change.

No SQL and no Supabase dashboard change needed for this specific fix —
confirmed by inspecting the actual compiled production bundle (not just
source) for both `flowType:"pkce"` and the corrected `redirectTo`
construction. Full regression (110 checks) and this repo's own
`npm test`/CSS-brace check all clean on top of it. The only thing this
couldn't verify without live Google OAuth credentials is the real
end-to-end round trip — see the four diagnostic SQL queries given to the
user (query `auth.users` for `provider = 'google'` rows, join against
`profiles`, and check the `on_auth_user_created` trigger is attached) for
confirming that on the live project.

## Fixed a landmine between onboarding.sql and the Google sign-in migration
`supabase/onboarding.sql` and `supabase/google_oauth_profile_name_fallback.sql`
(the latter from a concurrent session, see below) both used `create or
replace function public.handle_new_user()` — which replaces the ENTIRE
function body, not just the part each file cared about. The Google file
predated `onboarding_completed` and didn't set it, so running it *after*
`onboarding.sql` would have silently reverted every future sign-up
(Google or email/password) to not getting `onboarding_completed = false`,
quietly breaking "new users see onboarding" with no error of any kind.
Fixed by merging both fixes into each file (so either one, run in either
order, or alone, produces the same correct result), and adding a
cross-reference comment in each so a future edit to one doesn't
reintroduce the drift. Verified against local Postgres in both run
orders, confirmed idempotent (re-running either file doesn't reset an
existing user back into onboarding), and confirmed normal email/password
sign-ups are unaffected.
**Not yet confirmed which order was actually run on the live project** —
if you're unsure, just re-run both files now (in either order); the fix
makes that safe.

## Merge note: onboarding/dashboard session vs. the concurrent Profile redesign
Two sessions touched the same ground at the same time: this session built
the onboarding flow + a separate `DashboardPage` (originally making
Profile settings-only, cards moved OUT), while a concurrent session
independently rebuilt Profile itself into a visual ring-based dashboard
(`2f02d3b`, later extended with Level/Questions/Streak-milestones in
`0224725`/`f7bb4a4`/`1ebcfb5`). Per the user's explicit instruction not to
revert or fight the other session's work, the merge keeps BOTH: Profile
is now its own rich dashboard-style page (streak ring, progress rings,
weak areas, roadmap, league, account details all in one `dashboard-grid`)
**and** a separate `#/` `DashboardPage` exists too (greeting + the same
4 cards + the Opportunity board), reached via the onboarding gate. A
little redundant — both pages show the same 4 cards — but not broken,
and not something this session unilaterally decided to "clean up" on
someone else's work. A future session may want to make a deliberate call
on whether Profile should go back to settings-only now that `DashboardPage`
exists, but that's a product decision, not a merge-conflict fix.

**A real bug was introduced resolving that merge's conflict, found and
fixed in the same session**: the conflict resolution's import block
dropped `StreakCard`/`ProgressTracker`/`WeakAreaCard`/`RoadmapCard`
imports entirely, even though the kept (upstream) JSX still rendered all
four — `ReferenceError: StreakCard is not defined` on every load of
`/profile`, crashing the whole page (React never mounted `<main>`, which
is also why several of this session's own Playwright tests mysteriously
timed out waiting for that element — not flakiness, a real crash). Fixed
by re-adding all four imports. Caught by instrumenting a timing-out test
with `pageerror` logging rather than assuming it was test flakiness —
worth remembering: an inexplicable `main`-not-found timeout in this app's
test setup is worth checking for a pageerror before assuming the test
itself is at fault.

A second rebase onto further concurrent commits (the Level/Questions/
Streak-milestones page + that session's own reconciliation of the same
Profile redesign) applied with zero conflicts, confirming no duplicate
fix was needed.

## Two new opportunities
Added via the normal `data/opportunities.js` + `assets/opportunities/`
pattern, images sourced from the organizers' own Instagram posts (same
convention as other entries using real promotional graphics):
- **ARC EDU "Teen Researcher"** (2nd intake) — paid career-exploration +
  university-prep + research program, 10th/11th graders, Oct 31–Nov 15 2026.
- **Mongolian Art Gallery painting course** — ongoing/rolling enrollment.

Both categorized `"events"` (existing category for structured programs
that aren't scholarships/competitions/volunteering/internships — already
used elsewhere in this file, just not one of the four filter tabs).

## Three more opportunities (Oct 5, 2026)
Appended to `data/opportunities.js` in this order (thumbnails match 1:1, files in
`assets/opportunities/`): (1) **Sean Academy** volunteer English teaching
(`volunteering`, label-only deadline + `archiveDate: 2026-12-20`), (2) **ILSPSD
Erasmus Mundus Joint Master**, Sept 2027 intake (`scholarships`, label-only
deadline, no date published so it never auto-archives), (3) **TEEN ХУРАЛДАЙ 2026**
(`events`, deadline 2026-10-14 23:45 UB time). The Sean registration link is
`https://hurteemj.github.io/.mn` exactly as written in the post (registration
steps were in a 2nd image we don't have) - verify it resolves. No SQL involved.

## Friends + richer public profiles (built — SQL must be run)
**Manual step (NOT yet confirmed run):** `supabase/friends.sql` in the SQL Editor.
Run it AFTER `public_profiles_and_avatars.sql` (it replaces `get_public_profile()`
and uses `ub_today()`). Idempotent. Until it runs the UI degrades gracefully:
the Friends card and the friend button show "Friends aren't switched on yet" and
the public profile simply omits league/rank/badges.

- **Public profiles** reuse the existing route `#/u/:id` (`PublicProfilePage`);
  leaderboard names/avatars already link there, and so does every friend row.
  `get_public_profile()` now also returns `current_league`, `league_rank`/
  `league_size` (rank by weekly XP among that league) and `badges`. Still NO
  email/school/grade/major/XP/history, and still null for hidden profiles.
  Your own `#/u/<your id>` points to the real Profile page (edit controls).
- **Table `public.friendships`**: one row per PAIR (unique index on
  least/greatest of the two ids, so duplicates and crossed requests can't
  exist), `status` pending|accepted, self-friending blocked by CHECK. RLS: select
  only for the two people; clients have NO insert/update/delete rights.
- **All changes go through SECURITY DEFINER RPCs**: `send_friend_request`
  (if they already asked you, it accepts instead), `respond_friend_request`
  (recipient only; decline deletes the row so either side can re-request),
  `remove_friendship` (cancel your own pending request, or unfriend; recipients
  use decline), `get_my_friendships` (names/avatars; league + streak hidden for
  people with `profile_visible = false`). Hidden profiles can't be requested.
- **UI**: `hooks/useFriendships.js` (shared via a `sc:friends` window event),
  `components/FriendButton.jsx` (public profile: Add friend / Request sent +
  Cancel / Accept + Decline / Friends + Unfriend-with-confirm),
  `components/FriendsSection.jsx` (Profile page: requests, sent requests,
  friends). Profile page: Account details + Friends sit side by side in
  `.profile-split` (stacks under 900px; both are accordions on mobile).
  There is no user search yet: people are found via the leaderboard.
- **Verified**: SQL against local Postgres 16 with stubbed auth/roles (self,
  hidden, unknown, duplicate, crossed, non-party accept/read/unfriend, sender
  self-accept, direct table writes blocked, anon blocked, decline/cancel/unfriend,
  public profile fields + rank, hidden-profile masking, idempotent re-run). UI in
  headless Chrome with a mocked backend: 58 checks over 390/1280 x light/dark,
  no horizontal overflow, no page errors. Not verified against live Supabase.

## Header profile menu + profile photos (Oct 6, 2026)
- **Profile dropdown** (`Header.jsx`): used to stay open after clicking "View
  profile" because the header never remounts on hash navigation. It now closes
  on any link click, on route change, on Escape (focus returns to the button)
  and on outside click. Restyled: avatar + caret trigger (the "Profile" text
  hides under 1400px - the nav is tight there), a header with avatar/name/email,
  "View profile", "My dashboard", "Sign out".
- **Profile photos**: UI already existed (`AvatarUpload` on Profile). Uploads now
  use a unique name `<user id>/avatar-<timestamp>.<ext>` (fixes the up-to-1h CDN
  staleness noted earlier) and delete the replaced file best-effort.
  **Still needs `supabase/public_profiles_and_avatars.sql` run** (creates the
  `avatars` bucket + policies + `profiles.avatar_path`); status: handed to the
  user on Oct 6, NOT yet confirmed run. The same applies to `friends.sql`.

## Shareable student cards + per-field privacy (built — SQL must be run)
**Manual step (NOT yet confirmed run):** `supabase/share_cards.sql`. Run order matters:
`public_profiles_and_avatars.sql` -> `friends.sql` -> `share_cards.sql` (it replaces
`get_public_profile()` and `get_my_friendships()`, and needs the `friendships` table,
`profile_visible`, `avatar_path`). Idempotent. Until it runs, the Profile section says
"Shareable cards aren't switched on yet" and public profiles fall back to the old flat
response (`publicViewModel` understands both).

- **Privacy model** (`profiles.public_profile` jsonb: `show{field:bool}`, `cards[]`,
  `featured`). Fields: name, avatar, school, grade, sat, ielts, streak, league, xp,
  achievements. Unset = safe default: only name/avatar/streak/sat/ielts are public
  (what was public before); school, grade, league, xp, achievements start PRIVATE.
  `profile_visible=false` still hides the whole profile. A BEFORE trigger
  (`sanitize_public_profile`) drops unknown keys / non-booleans / unknown cards.
  Filtering is done in SQL: `_card_data(uid)` (internal, not callable by clients) builds
  everything; `get_public_profile` returns a field only if its flag is on (the owner gets
  the same filtered view, so preview == what visitors see); `get_my_card_data()` returns
  the owner's own unfiltered data + settings. Email/auth ids are never returned.
  Not covered: the leaderboard still shows name/avatar to league-mates (separate,
  older mirror table `leaderboard_entries`). There is no username field in this app, so
  "username" isn't a toggle - name is.
- **Cards**: Student, Streak, League, SAT, IELTS, Achievements (`utils/cardModel.js`, pure,
  unit-tested in `tests/cardModel.test.mjs`). Real numbers only - a card is null when its
  data is missing/private. SAT/IELTS cards show target + questions practiced / latest MOCK
  band and the note "not an official score" (no invented score).
- **Image export** (`utils/shareCard.js`): one canvas renderer for preview AND export,
  1080x1920 (9:16) PNG, Download + `navigator.share({files})` with download fallback.
  Fonts: Inter if loaded, else system. Avatar needs CORS on the avatars bucket (public
  bucket is fine); if it fails the initial is drawn.
- **Milestones** (owner-only, from real data): 7/14/30/60/100/180/365-day streak, league
  above Bronze, 100/500/1000 SAT or IELTS questions. NOT built: "first 1v1 win" (needs
  wins across three match tables).
- **UI**: Profile -> "Share your progress" (`StudentCardsSection`): cards on/off + featured
  star, 10 Public/Private switches, milestones. `#/u/:id` shows the featured card first
  plus chips for the others, and only public stats.
- **Found in the working tree, not written in the chat that built the rest**: an earlier
  uncommitted draft of `share_cards.sql`, `shareCard.js`, `ShareCardCanvas/Actions`,
  `useMyCardData` (design matched this task). It was reviewed, tested and adopted; the pure
  model was split out into `cardModel.js` for testing.
- **Verified**: SQL on local Postgres 16 (defaults, per-field on/off, no leaks of private
  values, sanitizer, hidden profile, own-data-only, `_card_data` not callable, anon blocked,
  friends list masking, re-run). UI in headless Chrome with a mocked backend: 108 checks over
  390/1280 x light/dark (privacy combos, featured ordering, 1080x1920 PNG download, native
  share + fallback, no overflow, no page errors). Not verified against live Supabase.

## Friend leagues / custom leagues (Oct 2026 — built, SQL UNCONFIRMED)
Private leagues any student can create. Separate from the global Bronze→Diamond leagues (nothing there is touched).
- SQL: `supabase/custom_leagues.sql` (**UNCONFIRMED — not yet run**; run AFTER `friends.sql`). Tables `custom_leagues`, `custom_league_members`, `custom_league_invites`, `custom_league_baselines`. RLS is select-only; every change is a SECURITY DEFINER RPC (`create_custom_league`, `invite_to_custom_league`, `respond_league_invite`, `cancel_league_invite`, `leave_custom_league`, `remove_league_member`, `update_custom_league`, `delete_custom_league`, `get_my_custom_leagues`, `get_my_league_invites`, `get_custom_league`).
- Rules: owner-only, friends-only invites; invite never adds anyone (accept required); no self/duplicate invites; 7-day cooldown after a decline; max 20 per league (pending invites count); max 5 owned / 10 joined per student; owner can't leave (delete instead). Soft-state rows (left/removed/declined/cancelled) so realtime UPDATEs are RLS-filtered.
- XP: `weekly` mode = `profiles.weekly_xp`; `ongoing` = `lifetime_xp − baseline at join`. No XP ledger exists. Known weakness: `profiles` UPDATE RLS has no column limit, so a student can edit their own XP.
- Frontend: routes `#/leagues`, `#/leagues/new`, `#/leagues/<id>`; `src/hooks/useCustomLeagues.js` (realtime + 30s poll); pages `LeaguesPage`, `LeagueCreatePage`, `LeagueDetailPage`; CSS prefix `.cleague-*`; header dropdown link "Friend leagues" with pending-invite count. Helpers/tests: `src/utils/customLeague.js`, `tests/customLeague.test.mjs`.
- Tested locally on Postgres 16 with stubbed auth (all actions + unauthorized cases) and Playwright with a mocked Supabase (desktop/mobile, light/dark).

## Not built yet (from the dashboard spec)
Nothing remains from the original four-priority dashboard plan.


## Theme system (light/dark) — audit in progress

Root causes of the SAT/IELTS-dashboard and league unreadable-text reports:
1. `--text-primary`, `--text-tertiary`, `--surface-alt`, `--navy-950` were
   used throughout the SAT/IELTS dashboards but **never defined** — their
   hardcoded CSS fallbacks (e.g. `#1a1a1a`) always applied, giving dark text
   on dark cards regardless of theme. Now defined for both themes in
   `src/styles/index.css` (`:root` and `[data-theme="dark"]`).
2. Each league tier had one pastel `soft` color as background with no
   theme-aware text color, and solid chips hardcoded white text (illegible
   on light tiers: Gold/Silver/Pearl/Diamond).

**New centralized league color system**: `src/utils/leagueTheme.js` derives
`--league-bg/fg/muted/border/accent/chip-bg/chip-fg` per tier per theme from
each tier's one identity color (`data/leagues.js`'s `primary`), injected as
`[data-league="<id>"]` CSS rules by `injectLeagueTokens()` (called once in
`main.jsx`). Components set `data-league={league.id}` instead of inline
`--league-color`/`--badge-color` vars — no component hardcodes a league hex.
`scripts/check-league-contrast.mjs` (`node scripts/check-league-contrast.mjs`)
asserts all 10 tiers hit WCAG AA in both themes; **run this after changing
any league color**. Currently passing for all 10 tiers, both themes.

Also fixed while auditing:
- Brand blue (`--blue-500` = `#0a84ff`) is fine as a *fill* but only
  3.5–3.65:1 as *text* or under white button-text — below AA. Added
  `--blue-text` / `--blue-solid` (`#0068d6`, `#4da3ff` in dark) for those
  uses; `--blue-500` itself is unchanged and still used for fills/dots.
- `.btn--ghost` was hardcoded white-on-transparent, invisible on light
  surfaces (e.g. Profile's "Edit details"). Now theme-aware by default;
  still white-on-navy on the always-navy hero/header/footer.
- Deadline-status and difficulty-badge text colors (`--status-*`) were the
  same value used for both the pale badge *fill* and the *text* on white
  cards — added `--status-*-text` variants with real AA contrast; the fills
  are unchanged.
- Two `<ThemeToggle>` instances (desktop bar + mobile menu) each held their
  own `useState`, so toggling one could leave the other stale until
  remount. `utils/theme.js` now has a single external store
  (`getTheme`/`subscribeTheme`/`applyTheme`); both toggles use
  `useSyncExternalStore` against it.
- SAT/IELTS 1v1 "Create match"/"Join" buttons had no button class (plain
  unstyled text in some states) — added `.btn.btn--accent`.

**Verification method**: an automated contrast auditor (Playwright, not
committed — lived in `/tmp/audit` in the session that did this work) walks
every route, computes each visible text node's effective color against its
actual resolved background (accounting for opacity/layered backgrounds),
and flags anything under WCAG AA (4.5:1 normal text, 3:1 large text),
excluding disabled controls and SVG `<text>` (fill-driven). Last full run:
**0 violations** across all main routes × light/dark × desktop/mobile, and
0 violations across all 10 leagues on Leaderboard + Profile. If you
continue this audit, rebuild that harness rather than eyeballing pages —
it caught things (e.g. the accent-button white-text contrast) that were
not visually obvious.

**Follow-up pass**: a grep for remaining hardcoded hex colors turned up
several that the route-crawl audit couldn't see because they only appear in
*interacted* states the crawler never triggers (answered SAT questions,
success/error banners). Checked each by hand and fixed the real failures,
computed against their actual composited background (see
`--chip-correct-bg`, `--chip-attempted-fg`/`--chip-attempted-border` in
`src/styles/index.css`):
- `.sat-question-chip--correct`: white text on `#1a9c5c` was 3.53:1 (needs
  4.5) — darkened to `--chip-correct-bg` (`#16854e`, 4.67:1). Self-contained
  solid fill, same in both themes.
- `.sat-question-chip--attempted`: text `#8a6a10` passed light (5.06) but
  failed dark (3.51); border `#d6a419` passed dark but failed light's 3:1
  (2.29) — both were static values on a background that flips with theme.
  Now `--chip-attempted-fg`/`--chip-attempted-border`, theme-aware, AA in
  both.
- `.sat-challenge__pin` text (`#c76b00`) failed against its own translucent
  background in both light (3.56) and dark (4.17) — replaced with the
  already-proven `--status-yellow-text` token.
- `.submit-opp__status--success`/`.review-item--correct` text (`#1a9c5c`,
  3.53:1 on white) and `.submit-opp__status--error`/`.review-item--incorrect`/
  `.profile-menu__signout` text (`#d64545`, 4.38/4.05:1, just under 4.5) —
  all switched to `--status-green-text`/`--status-red-text`.
- Verified by scripting real interactions (clicking through SAT
  Check-answer to actually produce correct/wrong/attempted chip states,
  not just the default page load) — 0 violations in both themes after.
- Re-ran the full route × theme × viewport sweep and all 10 leagues after
  these changes: still 0 violations.

**Still open / not done**:
- `border-color`-only hardcoded hex that are non-text and already clear
  the 3:1 non-text threshold in both themes (checked, not changed):
  `.sat-option--correct`/`--wrong` borders,
  `.leaderboard-legend__item--*` dots. Left alone — no contrast issue.
- `.category-action-card--*` background/border tints and `.tilt-frame`
  (decorative phone-mockup bezel) are intentionally static across themes;
  not text, not flagged, left as-is.
- Audit was run with mock/stub league membership + profile data (no live
  Supabase connection in this environment) — re-verify against real
  leaderboard/profile data once possible.
- No lint/typecheck run yet on this batch (build passes).

## SAT Math (Exercises + 1v1) — added this session
- `src/data/satMathQuestions.js`: 40 questions (10 per domain: Algebra,
  Advanced Math, Data Analysis, Geometry & Trig), each with
  difficulty/topic/explanation. Math is LaTeX (`$$...$$` display,
  `\(...\)` inline) rendered by `src/components/MathText.jsx` via
  KaTeX. **To add a question**: append one `mc(...)`/`spr(...)` call,
  then run `npm run gen:sat-math-key` (rewrites the answer-key block in
  `supabase/sat_math_1v1_schema.sql` from the JS file) and re-run that
  SQL in Supabase. `npm test` checks the two stay in sync, and checks
  every question is well-formed and every math delimiter is balanced.
  Two source-bank answers didn't work as given (A07's ticket totals had
  no integer solution; B07 had two positive y-values for "the positive
  value") — both are called out with a `NOTE:` comment at the question
  and adjusted so the printed answer is actually correct.
- `src/pages/SatMathExercisesPage.jsx`: practice page, topic + difficulty
  filters (reuses the existing `.filter-bar`/`.filter-chip` classes),
  check-answer/explanation reuses `.sat-question-card`/`.sat-option`
  styling from the existing SAT practice page.
- **SAT Math 1v1 is architecturally different from the SAT/IELTS 1v1**:
  those two trust the client to report its own score at the end. SAT
  Math 1v1 grades server-side instead — see "Known issues" for why and
  how (`supabase/sat_math_1v1_schema.sql`, `useSatMathMatch.js`,
  `SatMathChallengePage.jsx`). If you build a fourth 1v1 mode, consider
  whether it should follow the SAT Math pattern instead of the
  SAT/IELTS one.
- Tested against a real local Postgres + PostgREST (not just read over):
  34 scripted checks as two real signed-in users (create, join, third-
  player rejected, RLS blocks direct table writes/reads, duplicate/late/
  early answers rejected, disconnect/reconnect via heartbeat, refresh
  doesn't move the timer, expiry, leave/cancel). This sandbox has no
  network access to Vercel/Supabase, so the actual deployed app itself
  is unverified — ask the user to confirm the live flow once deployed
  and the SQL is run.

## Levels + streak milestones page — added this session
Clicking the streak anywhere (the homepage `HomeStreakBar`, or the
`StreakCard` on Profile — both are now real `<a>` links, not onClick
handlers) opens `#/profile/progress` (`ProfileStatsPage.jsx`): a page
styled after a reference screenshot the user supplied (a competing SAT
prep tool's stats dashboard), deliberately **excluding its leaderboard/
rank-history panel** per explicit instruction. Only three cards:

- **Level** (`LevelCard.jsx` + `utils/levels.js`): a level is purely a
  *read* of `profile.lifetime_xp` — already a real, permanently-
  accumulating column (see `utils/xp.js`, awarded for SAT questions and
  IELTS practice/mocks) — run through a quadratic curve,
  `xpForLevel(L) = 50*L*(L-1)`. **No new DB column or migration**; it
  works immediately. Uses the shared `ProgressRing` component (added by
  the Profile-redesign commit this was rebased onto) rather than a
  second hand-rolled ring.
- **Questions** (`QuestionsStatCard.jsx`): total answered + overall
  accuracy, via a new `buildOverallStats()` in `utils/progress.js` that
  combines the existing SAT R&W/Math + IELTS exercise aggregates. Mixes
  a sticky mastery flag (SAT R&W) with real per-attempt correctness (SAT
  Math, IELTS) into one headline pair — precise per-source numbers are
  still in `progress.sat`/`progress.ielts` for anyone who wants the
  breakdown.
- **Streak milestones** (`StreakMilestonesCard.jsx` +
  `utils/streakMilestones.js`): a fixed ladder (3/7/14/30/60/100/180/365
  days). "Achieved" = the **longest** streak on record ever reached it
  (stays achieved even after the streak later breaks). Not-yet-reached
  ones show days-to-go + a target calendar date, computed from the
  **current** streak, only while it's alive.

Verified: full route x theme x viewport contrast audit 0 violations,
including three synthetic states (no XP/no streak, mid-level/early
streak, max level/all-milestones-achieved) in both themes. All 10
leagues re-checked (unaffected — unrelated code path). No JS pageerrors.

Incidental fix while reconciling with the concurrent Profile-redesign
commit: that commit's "Account details" section had a duplicated `)}`
after the edit-form ternary, rendering a stray `}` next to the "Edit
details" button on every load. Fixed (one-line removal).

## Known issues / unfinished work (as of this handoff)
- IELTS Reading vs Writing exercise attempts share one table
  (`ielts_exercise_attempts`) with no column recording which section an
  attempt came from. This is handled client-side instead of by migration:
  Writing exercise ids are all `W-MC-xxx`, every Reading id starts `R-`, and
  `isIeltsWritingExerciseId()` in `utils/progress.js` is the single place that
  rule lives. `summarizeIeltsExercises()` returns `.reading` / `.writing`
  sub-summaries; the Profile's IELTS Reading card, `diagnoseIeltsReading()`
  (weak areas) and the roadmap's Reading steps all use Reading-only data
  (regression-tested in `tests/progress.test.mjs`). The "Total questions
  answered" headline intentionally still counts both. Don't reuse a `W-`
  prefix for anything Reading, and if you add another IELTS section
  (Listening/Speaking), give it its own prefix and extend that helper — or
  add a real `section` column at that point.
- **Why SAT Math 1v1 grades server-side instead of matching the SAT/
  IELTS 1v1 pattern**: the user's requirements for SAT Math 1v1 were
  explicit that "players cannot modify each other's scores" and to
  "handle timeout, refresh, disconnect, reconnect, duplicate
  submissions, expired challenges, and a third-player join attempt" —
  the existing SAT/IELTS 1v1 tables let either player UPDATE the whole
  match row (including `host_score`/`opponent_score`) once they're a
  participant, which technically lets a player overwrite the other
  player's score, and don't handle duplicate submissions, join-race
  timing, or expiry at all. Rather than touch the working SAT/IELTS
  tables (explicitly out of scope — "do NOT modify the IELTS 1v1
  behavior"), SAT Math 1v1 uses its own tables with **no client write
  access at all**: every action is a `SECURITY DEFINER` RPC
  (`create_sat_math_match`, `join_sat_math_match`,
  `start_sat_math_match`, `submit_sat_math_answer`,
  `leave_sat_math_match`, `get_sat_math_match`) that checks identity and
  match state server-side; the answer key lives in a table with no RLS
  policies at all (so it's readable by nobody but the functions); a
  `primary key (match_id, user_id, question_index)` on the answers table
  is what makes duplicate submissions a no-op instead of a race; and the
  timer is purely `started_at + index * seconds_per_question`, read
  fresh from the server on every poll, so refreshing can't move it. If
  the SAT/IELTS 1v1 ever need the same guarantees, they'd need a similar
  rework — noting it here rather than doing it as a drive-by change.
- IELTS reading tests 3–10: content was drafted in a prior session but
  it's unclear if it was ever merged — check `src/data/ieltsTests.js`
  for `comingSoon: true` entries before assuming this is done or
  redoing it.
- Two possibly-overlapping IELTS practice entry points exist (see
  above) — needs reconciliation.
- Main JS bundle is ~590KB minified for the main chunk (SAT Math's own
  chunk, with KaTeX, is lazy-loaded separately and doesn't add to this) —
  a further code-splitting pass would help but hasn't been prioritized.
- Mobile horizontal-overflow bug: fixed in this session by (1) adding
  `overflow-x: hidden` to `<html>` (it was only on `<body>`, which
  mobile Safari doesn't reliably honor alone), (2) removing the
  language/theme toggles from the mobile top bar (moved into the
  slide-down mobile menu instead) since they didn't fit alongside the
  hamburger + sign-in/profile button, (3) a broad `overflow-wrap:
  break-word` safety net on text elements. If overflow reappears after
  adding new header controls or wide fixed-width elements, check those
  two things first.
- Profile page mobile layout: the four blocks (basic info, League &
  Achievements, IELTS history, Saved Opportunities) were severely
  overlapping/garbled on mobile due to a shared-class flex layout bug
  (see "Key systems" above for the fix). Fixed and verified on both
  mobile (390px) and desktop (1280px) via a temporary local auth stub
  (never committed) since a real Supabase session isn't available in
  a sandboxed dev environment — screenshot-diff this page again with
  the same technique if you touch this layout. **Resolved**: the user
  confirmed the vertical stack is the intended final design — no
  horizontal/grid/swipe arrangement is wanted. Don't revisit this.

## House rules for continuing work
- Build (`npm run build`) before every commit — don't push unverified.
- Commit messages should explain *why*, not just *what* — this file and
  git history are the only continuity mechanism between sessions.
- Never assume a Supabase migration ran; ask for confirmation.
- Don't reintroduce synthetic/demo users into any user-facing list —
  this was explicitly removed as a trust/accuracy issue.
- Update this file when you finish a body of work, especially anything
  in "Known issues" above.

**Verified score badges** — `public.verified_scores` (`supabase/verified_scores.sql`,
UNCONFIRMED run; read-only for users, rows inserted by the owner in SQL; seeds Erkhem
Bileg IELTS 7.5 and Jake IELTS 8.0). `UserScoreBadge.jsx`, `useVerifiedScores.js`;
shown under leaderboard rows, on public profiles and on the own profile. Add more
people by inserting rows; nothing shows until the SQL is run.

**Scholar Compass News** — `src/data/news.js` (add an item to publish; currently the two Oct 11 IELTS student stories), `NewsSection.jsx`, full list at `#/news` (`NewsPage.jsx`, same grid/card look as the Opportunity Board); shown right of the hero (signed-out) and right of the dashboard cards (signed-in); stacks below at <=1200px / <=900px.

## Four more opportunities (Oct 12, 2026)
Added IRIM Student Researcher Program (internships, Oct 20 23:59), Japan Youth Summit 2027 (scholarships, Dec 20), ТӨСӨӨЛ-2026 / IMAGINE Art Festival (competitions, no date published, label-only), Youth Changemakers Summit 2026 (scholarships, deadline Oct 11 — already passed when added, so it shows as expired/archived). Thumbnails are in `src/assets/opportunities/`.

## Profile dashboard (Oct 17, 2026)
`#/profile` now opens a full-width dashboard (`src/components/ProfileDashboard.jsx`, CSS prefix `.pd-*`, helpers in `src/utils/profileDashboard.js` with tests). Header (avatar click = change photo, league, total points = `lifetime_xp`, day streak, Settings, Sign out), level bar (`utils/levels.js`), four progress cards, weakest areas (lowest SAT R&W / SAT Math / IELTS Reading topics with at least 5 attempts), compact friends list (league + streak only, as returned by `get_my_friendships`). Settings opens/scrolls to the existing Account details; "Manage" scrolls to Friends and requests. The old greeting header, StreakCard, ProgressTracker and WeakAreaCard are no longer on this page (components still exist). No new SQL. Emoji removed from the Profile page (league medals now show the placement number, star toggles read Feature/Featured). Emoji still exist on other pages.

## Settings page + collapsible profile sections (Oct 17, 2026)
New `#/settings` page (`src/pages/SettingsPage.jsx`) holding "Account details" (`src/components/AccountDetails.jsx`, moved out of ProfilePage) and "Share your progress" (StudentCardsSection), both "+" / "-" accordions on every screen size (`CollapsibleSection alwaysCollapsible`). The Settings button sits beside the avatar on the profile dashboard. On the profile page, IELTS Reading history and Saved Opportunities now use the same "+" accordions, followed by new "SAT Reading and Writing test history" and "SAT Math test history" (`src/components/SatHistory.jsx`, recent practice from `sat_progress` and `sat_math_exercise_attempts` until SAT mock tests exist). No new SQL.

## Split-pane exercise UI (Oct 17, 2026)
SAT Reading & Writing practice (`SatPracticePage`), SAT Math exercises (`SatMathExercisesPage`) and IELTS Reading/Writing exercises (`IeltsExercisesPage`) now use one shared Bluebook-style layout: `src/components/exercise/ExerciseShell.jsx` (+ `XsOption`, `XsCheck`), CSS prefix `.xs-*`. Top bar: Directions, Filters, timer (count-up, Hide, pause), Highlight, Notes. Left pane passage/stimulus, right pane question + choices; draggable divider (30-70%, double-click resets, arrow keys). Bottom: "Question X of Y" pill opens a map (answered / unanswered / marked for review / current), Back / Next. Highlights are stored as character ranges per question (`src/utils/highlights.js`, tested); notes, flags, highlights and timer live in the shell for the session (not saved to the database). Answers are kept per question when you go Back. Scoring, XP, streak and history saving are unchanged. NOT converted: IELTS mock tests (`IeltsTestPage`), writing essays, and the SAT / SAT Math / IELTS 1v1 challenge pages. On mobile (<=800px) panes stack and the bottom bar is sticky.

## Exercise XP (IELTS Reading + SAT Math)
- New `supabase/exercise_xp.sql` (UNCONFIRMED — user must run it in the SQL Editor). Needs
  `leaderboard_schema.sql`, `streaks_and_exercise_history.sql` and `sat_math_progress.sql` first; idempotent.
- DB triggers on `sat_math_exercise_attempts` (5 XP) and `ielts_exercise_attempts` (10 XP) add to
  `profiles.weekly_xp` / `lifetime_xp` on the FIRST correct answer per question/exercise per user.
  Wrong or repeat answers earn nothing. No front-end change; `XP_REWARDS` in `xp.js` is NOT used for these.
- Amounts are the `xp_amount` constants inside the two trigger functions.
- Optional commented backfill block at the bottom pays XP for old correct answers; run at most once.
- Tested on local Postgres 16 (first-correct only, repeat-run safe, helper not callable by clients).

## Onboarding save fix
- Bug: `OnboardingPage` saved all answers in one `profiles` update and ignored the result, so a single failing
  part (missing column, target score the CHECK rejects, no profile row) lost everything silently and Skip failed too.
- New `supabase/onboarding_save_fix.sql` (UNCONFIRMED — user must run it): ensures all onboarding columns exist,
  backfills missing profile rows, adds `complete_onboarding(...)` RPC (validates, upserts, marks done), re-creates
  `handle_new_user()` (same body as onboarding.sql + `on conflict do nothing` — keep all copies in sync).
- Client: page calls the RPC, falls back to a plain update if the RPC isn't installed, validates targets
  (`utils/onboarding.js`, tested), shows errors, keeps answers. Skip only saves the done flag.
  `updateProfile` now reports a save that matched no row; `AuthContext` exposes `refreshProfile`.

## Opportunity completion + admin review + 100 XP
- New `supabase/opportunity_completions.sql` (UNCONFIRMED — user must run it). Contains: `admins` table (no client
  access) + `is_admin()`; `opportunity_completions` (one row per student per opportunity, status pending/approved/
  rejected, stores opportunity id AND title so archived/removed listings keep history); `xp_transactions` ledger with a
  unique partial index (user, opportunity) for reason `opportunity_completion`; private storage bucket
  `opportunity-evidence` (5 MB, jpeg/png/webp, own-folder upload, owner-or-admin read, no update/delete);
  RPCs `submit_opportunity_completion`, `am_i_admin`, `admin_list_completions`, `admin_review_completion`.
- Tables have NO client insert/update/delete; only the SECURITY DEFINER RPCs write. Approval is one transaction
  (row lock -> status -> ledger insert -> `_add_xp` 100). Reward amount is the `reward` constant in the function.
- Admin is whoever is in `public.admins`; seed with the commented statement at the bottom of the SQL (replace email).
  An admin cannot review their own submission (use a second account to test).
- Front end: `CompleteAction` on every `OpportunityCard` + detail page; `#/opportunity/<id>/complete`
  (`OpportunityCompletePage`); `#/admin/reviews` (`AdminReviewPage`), "Review queue" link in the profile menu only for
  admins (`useIsAdmin`, UI hint only — the DB enforces). Upload uses XHR to Storage REST for progress
  (`utils/uploadEvidence.js`). `useCompletions` shares one fetch for all cards; event `sc:completions`.
- XP shows up through the existing `profiles.weekly_xp/lifetime_xp` (levels, leaderboard sync trigger unchanged).
- Known pre-existing hole (not part of this feature): `profiles` UPDATE RLS has no column limit, so a student can
  still edit their own XP directly. Fixing it needs `awardXp` moved server-side first.
- Not done: no email/notification to the student on review; orphaned evidence files from abandoned uploads are not
  cleaned up; opportunity ids/titles come from the client (admin sees and verifies them).

## White screen on Profile / Leaderboard (league ladder mismatch)
- Root cause: `supabase/league_promotion.sql` had its own `league_order` ladder (bronze, silver, gold, platinum, diamond,
  emerald, sapphire, ruby, obsidian, celestial) that did NOT match `src/data/leagues.js` (bronze, silver, gold, sapphire,
  ruby, emerald, amethyst, pearl, obsidian, diamond). The weekly rollover wrote `platinum` into `profiles.current_league`;
  `LEAGUE_BY_ID["platinum"]` is undefined, so `league.id` threw on the Profile and Leaderboard pages (blank tab).
- Fixed in code: `leagueFor(id)` (data/leagues.js) never returns undefined (loose match, falls back to Bronze) and is
  used by LeaderboardPage, ProfilePage, ProfileDashboard, LeagueBadge. `ErrorBoundary` wraps each page (keyed by route)
  and the whole app so a crash shows a message + Reload instead of a white tab. Also fixed: LeaderboardPage's rollover
  effect did not re-run when the profile first loaded without `last_processed_week`.
- Fixed in SQL: `league_promotion.sql` now uses the real ladder; new `supabase/league_ladder_fix.sql` (UNCONFIRMED — user
  must run it) rewrites `league_order`, repairs profiles/leaderboard_entries (platinum->sapphire, celestial->diamond,
  unknown->bronze) and adds CHECK constraints so an unknown league can't be saved again.
- Keep the ladder in ONE order everywhere: leagues.js, league_order, and the CHECK lists.

## UI/UX pass, calendar button, emoji cleanup (Oct 20)
No SQL needed. Front-end only.
- Emoji removed from all UI and data files; replaced with SVG icons in `src/components/icons.jsx`. Typographic glyphs (arrows, check marks) were kept on purpose.
- Dashboard news cards: cream surface with a thin border (dark-theme override included).
- Opportunity cards: bolder title, category is a quiet pill. Every card shows a deadline line ("Deadline in N days", hours/minutes in the last 24h, or "No fixed deadline").
- Detail page: "Add to Google Calendar" (`src/utils/calendar.js`, `createGoogleCalendarUrl` per spec, new tab). Only shown when the opportunity has a `YYYY-MM-DD` deadline and is not archived.
- Leaderboard: promotion (green), safe (amber, label renamed from "Stays"), relegation (red) rows have tinted background plus a coloured left edge. Note: leagues with fewer than 15 players put everyone in promotion (existing, intentional rule).
- `/#/category/ielts`: select replaced by action cards (Reading and Writing link; Listening and Speaking are "Coming soon").
- Profile weak areas: "Practice" button per row (`buildWeakestList` now returns `practice: {kind, id}`).
- Tests: 61 passing. Verified with Playwright at 1200 light and 390 dark.

## Design refactor (Oct 21)
Front-end only, no SQL. CSS in `src/styles/index.css`: tokens reset (slate neutrals, single blue accent, radii 6/10/12, soft shadows), no uppercase transforms, hover lifts and decorative gradients removed, rem root 92.5% for a compact scale, cards separated by shadow instead of outlines (controls such as inputs/chips keep a faint border), dense auto-fill opportunity grid, neutral league/news cards, slimmer header and heroes. A final "DESIGN REFACTOR LAYER" block at the end of the file holds the overrides; the original backup of the pre-refactor stylesheet is not committed (use git history).

## Hero video (Nov 6)
Front-end only, no SQL. Signed-out hero now shows `src/components/HeroVideo.jsx` (autoplay, muted, loop, playsInline; reduced-motion users get the poster with controls) instead of the 3D tilt image. Files: `public/media/scholarcompass-launch.mp4` (720p, 30fps, no audio, ~2.5 MB, re-encoded from the 1080p60 original) and `-poster.jpg`. The "Scholar Compass News" block was removed from the signed-out hero (still on the signed-in dashboard and `#/news`). `TiltImage.jsx` and `student-raising-hand.png` deleted. Ghost buttons on the dark hero fixed (were unreadable after the design refactor).

## Personal Study Planner + re-onboarding (Nov 6) -- UNCONFIRMED SQL: run supabase/study_planner.sql
Front end is deployed-ready; the planner shows "being set up" until the SQL is run.
- Audit finding: before this there was NO planner (no availability, plans, tasks or onboarding version). All existing accounts were auto-marked onboarding_completed=true by onboarding.sql. Live-data audit is `supabase/study_planner_audit.sql` (read-only; the sandbox cannot reach Supabase, so real counts are not known yet).
- `supabase/study_planner.sql` (additive, idempotent; undo with `study_planner_rollback.sql`): tables study_preferences (version, timestamps, current scores, availability, intensity, session length, weak areas, dismissal), study_plans (unique per user+week), study_tasks. RLS = select own rows only; direct writes revoked; writes via SECURITY DEFINER RPCs save_study_preferences, save_study_plan, set_study_task_done, dismiss_study_invite. Targets/exam dates/prep flags stay on `profiles` (written by save_study_preferences only for keys sent).
- Versioning: `onboarding_version` (current = 2 in planner_current_version() and PLANNER_VERSION in src/utils/studyPlan.js). Nobody is reset: no row = "not completed v2"; the app reads profile answers to show "new" vs "partial" (pre-filled).
- Client: src/utils/studyPlan.js (pure, tested), src/hooks/useStudyPlanner.js, StudyPlannerSection (homepage), StudyPlannerPage (#/planner), StudyPlanSetupPage (#/planner/setup). New accounts: OnboardingPage "Continue" -> #/planner/setup. The "Your progress" tracker was removed from the signed-in homepage only (component, data and Profile page stats untouched).
- Plan generation: weekly, from availability x workload factor (light .6 / balanced .8 / intensive 1), session length, weak areas (self-selected + from practice history), exam proximity. Created once per week (DB unique) after setup, or automatically for a new week; "Regenerate" replaces only unfinished tasks from today on. IELTS tasks link to the Reading/Writing exercise pages (no per-topic filter exists); Listening/Speaking have no exercises so get no tasks.

## IELTS Writing with AI assessment (Task 1 + Task 2) — built; needs SQL + function deploy + API key
- **Flow:** `WritingTaskPage` -> `utils/writingAssessments.js` -> edge function `supabase/functions/evaluate-essay/index.ts` (single self-contained file; pure logic is unit-tested in Node via `tests/writingEvaluator.test.mjs` with a fake AI + fake DB).
  The function authenticates the JWT, validates (50-800 words, <=6500 chars), blocks duplicates (unique `request_id`, one pending per user, identical-essay cache), rate-limits (default 3 per rolling 24 h, `WRITING_DAILY_LIMIT`), calls the AI, validates the JSON strictly (exact-quote check against the essay: fabricated quotes/corrections are dropped; bands must be 0-9 in 0.5 steps; feedback must be Mongolian Cyrillic; one retry on invalid output), computes the overall band itself (IELTS rounding), and stores it with the service role. Reopening an assessment never calls the AI.
- **Tables (`supabase/writing_assessments.sql`, UNCONFIRMED run):** `writing_assessments` (students can only SELECT their own; no client write policies), `ai_usage_log` (service role only: tokens, est. cost, latency, status).
- **Secrets:** `AI_PROVIDER` (anthropic default | openai), `AI_MODEL` (optional), `ANTHROPIC_API_KEY` or `OPENAI_API_KEY`, optional `WRITING_DAILY_LIMIT`, `AI_PRICE_IN_PER_M`, `AI_PRICE_OUT_PER_M`. Keep `WRITING_DAILY_LIMIT` in `src/data/config.js` in sync with the secret.
- **Content:** `src/data/writingTasks.js` — 5 Task 2 prompts (ids unchanged) + 4 original Task 1 prompts whose data is a table (the table text is also sent to the AI so it can check the student's numbers). Routes: `#/ielts/writing/:id`, `#/ielts/writing-assessments` (history + trend), `#/ielts/writing-assessments/:id` (stored result).
- **Legacy:** old `writing_attempts` table and the old English-only evaluator output are no longer used by the UI (old rows are kept, untouched).
- **Not verified live:** no AI key / Supabase access from the sandbox; the real model's scoring quality has NOT been tested. Calibrate against a few real essays before promoting it.

## IELTS Writing upgrade (wr-v2) - Dec 9

The feature already existed (evaluate-essay edge function, writing_assessments, ai_usage_log, Task 1/2 pages, history). This step filled gaps only.

Changed:
- `supabase/functions/evaluate-essay/index.ts`: PROMPT_VERSION `wr-v2`. New result fields (stored in the existing `result` jsonb, NO migration needed): `corrections[].type` (grammar|unnatural|vocabulary|style), `improvedParagraph` (must be a real paragraph of the essay), `confidence` (forced low for off-topic or under 120 words), `limitations[]`. `stripMarkers()` removes `<<<ESSAY` / `ESSAY>>>` look-alikes from the essay before it reaches the model. Prompt now tells the model to ignore embedded instructions and to report uncertainty.
- `src/data/writingTasks.js`: 6 more Task 2 prompts (ids writing-task-6..11; two-part, advantages/disadvantages, opinion, discussion, problem/solution) and 5 Task 1 visuals (line, bar, pie, process, map). `taskDataToText` turns every visual into text for the AI. Prompts are original practice material, never labelled official.
- `src/components/WritingVisual.jsx` (new, pure SVG), `WritingTaskPage.jsx` (visual, word-progress bar, local draft autosave per user+task, cleared on successful submit), `WritingAssessmentView.jsx` (correction type label, improved paragraph, confidence/limitations; old results without the new fields still render).
- Tests: `tests/writingV2.test.mjs` (10), `tests/writingTasks.test.mjs` updated.

MANUAL (not done by Claude): redeploy the `evaluate-essay` function so the new prompt/validation is live (production still runs wr-v1 until then). Old stored assessments are untouched.
Open production issues seen in ai_usage_log: Gemini timeouts and 503 (15 of 22 calls failed), 47-91 s latency on success, est_cost_usd empty because AI_PRICE_IN_PER_M / AI_PRICE_OUT_PER_M secrets are not set.

## Two more opportunities (Dec 13, 2026)
Appended to `data/opportunities.js`: (1) **Mongol Ecology Center Winter Internship 2027** (`internships`, deadline 2026-12-20 23:00 UB time, starts Jan 4, 2027, grades 9-12, in-person only), (2) **Oxford University Press Mongolia Project Competition 2027 - Voice for Gender Equality** (`competitions`, deadline date set to the 2027-03-05 progress-report date; final Mar 27). Thumbnails in `assets/opportunities/` (`mec-winter-internship-2027.png`, `oxford-project-competition-2027.png`). The Oxford poster image is low-resolution: the phone number cut off after 75776375 was omitted, and the 2027-03-05 line was read as "team project materials due" - verify against the original. No SQL.

YPG mentorship deadline extended from 2026-11-30 to 2026-12-14 23:59 (Dec 13, 2026, per user).

## Three more opportunities (Dec 16, 2026)
Appended to `data/opportunities.js`: (1) **Learning Planet Youth Design Challenge 2026-2027** (`events`, deadline 2027-01-07, ages 15-26, up to $1,000 funding), (2) **RISE Erdenet Ambassador** (`internships`, no deadline announced, Google Form link from the post), (3) **2027 TaiwanICDF Scholarship for Mongolian students** (`scholarships`, deadline 2027-03-15). The Taiwan post was only a screenshot: text was transcribed by Claude from the image and the Mongolian translation is Claude's; links point to the Taiwan in Mongolia page the user supplied (tracking parameter removed) and the TaiwanICDF homepage (icdf.org.tw, not opened by Claude; the roc-taiwan.org page could not be fetched from here, so the exact post was not verified). Thumbnails: `learning-planet-ydc-2026-2027.png`, `rise-erdenet-ambassador.png`, `taiwan-icdf-scholarship-2027.png`. The earlier request for a DB/repo stats comparison (Dec 14) was cancelled by the user and not run. No SQL.


## Winter '26 100-Word Pitch Competition
- Page `#/pitch` (`PitchCompetitionPage.jsx`); wireframe block `PitchCountdown.jsx` is shown on the signed-out home page (under the hero) and at the top of the signed-in dashboard via `PitchCompetitionSection.jsx`. Pure helpers + tests: `src/utils/pitchCompetition.js`, `tests/pitchCompetition.test.mjs`.
- Flow: Submit -> (signed out) sign-in then auto-return to `#/pitch` (localStorage marker `sc:pitch-resume:v1`, 24h) -> profile gate (name, school, grade, email, phone; saved to `profiles`, new `profiles.phone`) -> pitch (<=100 words) + 4 terms checkboxes -> receipt card; editable until the deadline.
- Database: `supabase/winter_pitch_competition.sql` (LIVE since 2026-12-23). `competition_settings.deadline` is the single source of truth and is NULL until set: while NULL nobody can submit and the page says "Deadline to be announced". Set it with
  `update public.competition_settings set deadline = '<date> 23:59:00+08' where competition = 'winter-26-pitch';`
- `competition_submissions`: UNIQUE(user_id), RLS auth.uid() = user_id, students can only write pitch_text + terms fields; a SECURITY DEFINER trigger fills name/school/grade/email/phone, `terms_accepted_at`, word count, `review_flags` and rejects late/incomplete/over-100-word entries. `review_flags` is column-hidden from students; admins read it through `admin_pitch_submissions()`. Flags: phone_shared, email_alias_match, new_account (<24h), name_school_match, similar_text (>=0.7 word overlap). Never an automatic ban, no IP use. Flags are computed on the NEWER submission only.

## Pitch competition: Apple-style restyle, new copy, logic check (Dec 23, 2026)
- Live DB checked (read-only) on Dec 23: `competition_settings.deadline` for `winter-26-pitch` was already `2026-12-28 15:59:00+00` (= Dec 28, 23:59 UBT); 0 submissions. The DB value drives the countdown and the closed state (the DB trigger enforces it); `COMPETITION_DEADLINE_ISO` in `src/utils/pitchCompetition.js` is only a fallback if the settings request fails.
- Restyle: only `.pitch-*` CSS (system SF/Inter stack, tight heading tracking, hairline borders, frosted cards, pill Submit); nav, other sections and footer untouched. `PitchBrief` (prompt, logic check, prizes 60,000/35,000/25,000 + certificates and perks, register-first rule) sits above the form on `#/pitch`; the countdown block also shows the register-first note.
- Logic check (<=30 words) is a NEW field: `supabase/winter_pitch_logic_check.sql` adds `competition_submissions.logic_check`, column grants and a small separate guard trigger (`logic_check_empty` / `logic_check_too_long`); existing guard, RLS, UNIQUE(user_id), review_flags and `winter-26-v1` untouched. MUST be run in the SQL editor BEFORE submissions work. Until then saving shows "Submissions are being updated" and the draft stays in localStorage. Status: see the end of this entry.
- Status at Dec 23 push: `logic_check` column and its grants were present in production, but the `competition_logic_check_guard` trigger was NOT yet present (checked via MCP, read-only). Re-run the SQL file (idempotent) and verify the trigger exists; without it the 30-word limit is only enforced in the browser.

## Pitch competition: one-page flow (Dec 23, 2026, later)
- `PitchCompetitionSection` = `PitchCountdown` + `PitchWorkspace` (one panel: prompt, pitch + 0/100 counter, logic check + 0/30 counter, 4 required terms `winter-26-v1`, OPTIONAL research-consent checkbox, Submit). On home/dashboard the panel expands inline on "Start Entry" ("View Entry" once submitted); `#/pitch` is the same section always open (deep link only). Section owns `usePitchSubmission` and passes it down.
- Logged-out Submit opens `PitchAuthSheet` (modal: email sign in / create account / Google, no route change; draft in localStorage, ticked boxes in sessionStorage, resume marker). Signed in but profile incomplete: inline `ProfileCard` inside the panel; final Submit is blocked until saved. Not auto-submitted after sign-in.
- App.jsx: resume redirect to `#/pitch` now only for non-home routes or a brand-new (not onboarded) account on home; and the "Loading..." placeholder no longer replaces the page when a profile is already loaded (so a profile refresh does not unmount a half-filled entry).
- DB: `supabase/winter_pitch_logic_check.sql` now also adds `research_consent boolean not null default false` (+ grants). Idempotent; run it once. Until `research_consent` exists, saving shows "Submissions are being updated" and nothing is lost (draft is local).
- Verified in a browser against a mocked Supabase (sign-in sheet, profile card, insert payload, receipt); NOT verified with a real signed-in user on production.

## Fixed: pitch submit always said "Submissions are being updated right now" (Dec 24, 2026)
- Root cause: production `competition_submissions` had `logic_check` but NOT `research_consent`. The one-page form sends `research_consent` on every insert/update, Postgres rejected it ("column ... does not exist"), and `friendlyError()` maps any missing `logic_check`/`research_consent` column to that message. Every submit failed, ticked or not.
- DB: `supabase/winter_pitch_logic_check.sql` applied to production Dec 24 (columns + grants + `competition_logic_check_guard` trigger + deadline re-assert). Verified: both columns exist, trigger exists, deadline = 2026-12-28 15:59 UTC, 0 submissions. PostgREST schema cache reloaded.
- Client (`src/hooks/usePitchCompetition.js`): `research_consent` is optional, so if the column is ever missing the write is retried without it and the read-back falls back to columns without it. `logic_check` is NOT retried without (it is required). Build + 133 tests pass.
- Not verified with a real signed-in user on production.
## Three more opportunities (Dec 25, 2026)
Appended to `data/opportunities.js`: (1) **LOT 2027 staff applications** (`volunteering`, deadline 2027-01-31; the poster says "Volunteer applications", the caption "staff"; 12 roles listed), (2) **MIT D-Lab Youth Co-Design Summit** (`events`, deadline 2026-12-28, programme Jan 11-15, 2027 at Impact Lab, link ublivinglab.com), (3) **Oyu Tolgoi x Startup Mongolia Mining Innovation Hackathon** (`competitions`, deadline 2027-01-08, event Jan 22-24, ages 18+, prize pool 45M MNT). Thumbnails in `assets/opportunities/` (`lot-2027-staff.png`, `mit-dlab-youth-co-design-summit.png`, `oyu-tolgoi-mining-innovation-hackathon.png`). Links were taken from the posts and not opened by Claude. Pitch competition SQL (`winter_pitch_logic_check.sql`) was still NOT confirmed as run on Dec 24.

## Four more opportunities (Dec 28, 2026)
Appended to `data/opportunities.js`: (1) **The Worldwide Readers Book Club 2027 volunteers** (`volunteering`, no deadline, apply by email to theworldwidereaders@gmail.com, Instagram link), (2) **Heritage internship for grade 10-11 "Мэдье. Ойлгоё. Өвлөе."** (`internships`, deadline 2026-12-30 23:59, Jan 2-30 2027, 250,000 MNT fee only if selected, 10 seats; registration link only in their Instagram bio, partner list read off logos on the poster), (3) **The Earth Prize 2027** (`competitions`, registration deadline 2027-01-10, submissions Jan 31; link https://www.theearthprize.org/2027 checked via web search), (4) **Notre Dame Leadership Seminars** (`events`, no deadline given, link enrollment.nd.edu/portal/appstart from the post). Thumbnails added in `assets/opportunities/`.

## Two more opportunities (Dec 28, 2026)
`data/opportunities.js`: **YRIS (Yale Review of International Studies) Essay Prize 2027** (`competitions`, essays due 2027-01-31, ceremony Feb 21; early-bird Dec 27 already ended, noted on the card; register link had utm tracking parameters removed) and **Yale EP Global Ambassador Program** (`internships`, no deadline, link highschoolessaycomp.org/ambassadors). Links not opened by Claude.

## Deadline extended (Dec 28, 2026)
- Pitch competition deadline moved from Dec 28 2026 23:59 UBT to Jan 7 2027, then extended again to **Jan 17 2027 23:59 UBT** (2027-01-17 15:59 UTC). Applied directly to production `competition_settings.deadline`; the countdown and the `competition_submissions_guard` trigger both read it, so it is live without a redeploy.
- Code fallback constant, `supabase/winter_pitch_logic_check.sql` and tests updated to match. The unrelated MIT D-Lab listing in `opportunities.js` still ends Dec 28 on purpose.

## SAT mock tests (Dec 31, 2026)
- New "Mock tests" block at the end of both the SAT English and SAT Math boxes (`src/components/SatMockTests.jsx`, rendered from `SatCategoryOverview.jsx` / `SatMathOverview.jsx`).
- English: Reading & Writing Mock Tests 2 and 3 are playable at `#/sat/mock/rw-2` and `#/sat/mock/rw-3` (`src/pages/SatMockTestPage.jsx`, data in `src/data/sat/rw_test2.json` / `rw_test3.json`). Two timed 32-minute modules of 27 questions, question navigator + flagging, auto-submit on timeout, results by module and domain, full answer review with explanations. Best score is kept in localStorage only (nothing is written to Supabase).
- Not adaptive: Module 2 is fixed, and the result is raw correct answers, not a scaled 200-800 score.
- Test list lives in `src/data/satMockTests.js`. Reading & Writing Test 1 and both Math tests are `comingSoon` placeholders; to publish one, add its JSON (same schema) and give it a `load`.
- `tests/satMockTests.test.mjs` validates the data files. A jsdom walkthrough of the full flow was run locally (not committed).
