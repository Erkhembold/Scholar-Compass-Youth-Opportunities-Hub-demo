import { test } from "node:test";
import assert from "node:assert/strict";
import {
  normalizeEmail, normalizePhone, countWords, missingProfileFields, deadlineStatus,
  countdownParts, allTermsAccepted, emptyTerms, TERMS_ITEMS, friendlyError, pad2,
  TERMS_VERSION,
} from "../src/utils/pitchCompetition.js";

test("phone normalization matches the database function", () => {
  assert.equal(normalizePhone("+976 8811-2233"), "+97688112233");
  assert.equal(normalizePhone("88112233"), "+97688112233");
  assert.equal(normalizePhone("0097688112233"), "+97688112233");
  assert.equal(normalizePhone("976 88112233"), "+97688112233");
  assert.equal(normalizePhone("+1 (415) 555-2671"), "+14155552671");
  assert.equal(normalizePhone("12"), null);
  assert.equal(normalizePhone(""), null);
  assert.equal(normalizePhone(null), null);
  assert.equal(normalizePhone("+1234567890123456"), null);
});

test("email normalization lowercases and trims", () => {
  assert.equal(normalizeEmail("  Student@Gmail.COM "), "student@gmail.com");
  assert.equal(normalizeEmail("   "), null);
});

test("word counting", () => {
  assert.equal(countWords(""), 0);
  assert.equal(countWords("  one   two\nthree "), 3);
  assert.equal(countWords("word ".repeat(100)), 100);
  assert.equal(countWords("word ".repeat(101)), 101);
});

test("profile gate lists exactly the missing required fields", () => {
  const user = { email: "a@b.mn" };
  assert.deepEqual(missingProfileFields(null, user), ["full_name", "school_name", "grade_level", "phone"]);
  const full = { name: "A B", school: "S", grade: "11", email: "", phone: "88112233" };
  assert.deepEqual(missingProfileFields(full, user), []);
  assert.deepEqual(missingProfileFields({ ...full, phone: "123" }, user), ["phone"]);
  assert.deepEqual(missingProfileFields({ ...full, school: "  " }, user), ["school_name"]);
  assert.deepEqual(missingProfileFields(full, null), ["email"]);
});

test("deadline status and countdown", () => {
  const now = Date.parse("2027-01-01T00:00:00Z");
  assert.equal(deadlineStatus(null, now), "not_open");
  assert.equal(deadlineStatus("2027-01-02T00:00:00Z", now), "open");
  assert.equal(deadlineStatus("2027-01-01T00:00:00Z", now), "closed");
  assert.deepEqual(countdownParts("2027-01-02T01:02:03Z", now), { days: 1, hours: 1, minutes: 2, seconds: 3 });
  assert.deepEqual(countdownParts("2026-12-01T00:00:00Z", now), { days: 0, hours: 0, minutes: 0, seconds: 0 });
  assert.equal(countdownParts(null, now), null);
  assert.equal(pad2(5), "05");
});

test("all four terms are required", () => {
  assert.equal(TERMS_ITEMS.length, 4);
  assert.equal(TERMS_VERSION, "winter-26-v1");
  const t = emptyTerms();
  assert.equal(allTermsAccepted(t), false);
  for (const i of TERMS_ITEMS) t[i.key] = true;
  assert.equal(allTermsAccepted(t), true);
  t.privacy = false;
  assert.equal(allTermsAccepted(t), false);
});

test("database error codes map to friendly text", () => {
  assert.match(friendlyError("competition_closed"), /closed/i);
  assert.match(friendlyError("profile_incomplete"), /profile/i);
  assert.match(friendlyError('duplicate key value violates unique constraint "competition_submissions_user_id_key"'), /already/i);
  assert.match(friendlyError("???"), /try again/i);
});

import {
  COMPETITION_DEADLINE_ISO, COMPETITION_TITLE, PITCH_PROMPT, LOGIC_PROMPT, PRIZES, MAX_LOGIC_WORDS,
  saveLogicDraft, loadLogicDraft, RESEARCH_CONSENT_TEXT,
} from "../src/utils/pitchCompetition.js";
import { readFileSync } from "node:fs";

test("winter 26 deadline is Jan 17 2027 23:59 UBT and drives open/closed", () => {
  assert.equal(COMPETITION_DEADLINE_ISO, "2027-01-17T23:59:00+08:00");
  assert.equal(new Date(COMPETITION_DEADLINE_ISO).toISOString(), "2027-01-17T15:59:00.000Z");
  const d = COMPETITION_DEADLINE_ISO;
  assert.equal(deadlineStatus(d, Date.parse("2027-01-17T23:58:59+08:00")), "open");
  assert.equal(deadlineStatus(d, Date.parse("2027-01-17T23:59:00+08:00")), "closed");
  assert.equal(deadlineStatus(d, Date.parse("2027-01-18T00:00:00+08:00")), "closed");
  const p = countdownParts(d, Date.parse("2026-12-28T23:59:00+08:00"));
  assert.deepEqual(p, { days: 20, hours: 0, minutes: 0, seconds: 0 });
  assert.equal(TERMS_VERSION, "winter-26-v1");
});

test("prompt, logic check and prize copy", () => {
  assert.equal(
    PITCH_PROMPT,
    "In 100 words or fewer, what is one simple, free way to help Mongolian students\u2014whether in Ulaanbaatar or the aimags\u2014find out about scholarships earlier and actually apply?"
  );
  assert.equal(LOGIC_PROMPT, "In one sentence, what could go wrong with your idea?");
  assert.equal(MAX_LOGIC_WORDS, 30);
  assert.deepEqual(PRIZES.map((p) => p.amount), ["60,000\u20ae", "35,000\u20ae", "25,000\u20ae"]);
  assert.match(COMPETITION_TITLE, /Winter \u201926 100-Word Pitch Competition/);
});

test("logic check errors are friendly and the migration keeps the existing gates", () => {
  assert.match(friendlyError("logic_check_empty"), /logic check/i);
  assert.match(friendlyError("logic_check_too_long"), /30 words/);
  assert.match(friendlyError('column "logic_check" does not exist'), /try again/i);
  const sql = readFileSync(new URL("../supabase/winter_pitch_logic_check.sql", import.meta.url), "utf8");
  assert.match(sql, /2027-01-17 23:59:00\+08/);
  const code = sql.split("\n").filter((l) => !l.trim().startsWith("--")).join("\n");
  assert.doesNotMatch(code, /drop (policy|table)|unique|review_flags|terms_version/i);
  assert.match(sql, /> 30/);
});

test("one page: section hosts countdown + workspace; page is just a deep link; gates kept", () => {
  const rd = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
  const ws = rd("../src/components/PitchWorkspace.jsx");
  for (const needle of ["saveDraft", "saveLogicDraft", "markPitchResume", "missingProfileFields", "allTermsAccepted",
    "pitch-receipt", "Edit my pitch", "PitchAuthSheet", "ProfileCard", "research", "PITCH_PROMPT", "LOGIC_PROMPT", "MAX_LOGIC_WORDS"]) {
    assert.ok(ws.includes(needle), needle);
  }
  assert.ok(!/window\.location\.hash/.test(ws), "workspace must not navigate");
  const sheet = rd("../src/components/PitchAuthSheet.jsx");
  assert.ok(!/window\.location\.hash/.test(sheet) && sheet.includes("signInWithGoogle") && sheet.includes("signUp"));
  const sec = rd("../src/components/PitchCompetitionSection.jsx");
  assert.ok(sec.includes("PitchCountdown") && sec.includes("PitchWorkspace") && sec.includes("Start Entry"));
  const page = rd("../src/pages/PitchCompetitionPage.jsx");
  assert.ok(page.includes("PitchCompetitionSection") && page.includes("alwaysOpen"));
  const hook = rd("../src/hooks/usePitchCompetition.js");
  assert.ok(hook.includes("logic_check") && hook.includes("research_consent") && hook.includes("TERMS_VERSION"));
  assert.ok(!/review_flags,/.test(hook.split("OWN_COLUMNS")[1].slice(0, 300)));
  assert.equal(TERMS_ITEMS.length, 4);
  assert.match(RESEARCH_CONSENT_TEXT, /research/i);
});

test("migration adds the optional research_consent flag without requiring it", () => {
  const sql = readFileSync(new URL("../supabase/winter_pitch_logic_check.sql", import.meta.url), "utf8");
  assert.match(sql, /research_consent boolean not null default false/);
  const code = sql.split("\n").filter((l) => !l.trim().startsWith("--")).join("\n");
  assert.doesNotMatch(code, /raise exception 'research/);
});
