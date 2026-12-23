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
