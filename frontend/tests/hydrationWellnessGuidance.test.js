import test from "node:test";
import assert from "node:assert/strict";
import { summarizeActivity, summarizeMenstrual, buildHydrationGuidance } from "../src/services/hydrationWellnessGuidance.js";

const date = "2026-12-28";
const yesterday = "2026-12-27";
const tomorrow = "2026-12-29";
const log = (activityId, category, minutes, fields = {}) => ({ activityId, category, minutes, completed: true, date, ...fields });
const goal = Object.freeze({ goalStatus: "active", goalType: "wellnessTarget", safetyStatus: "eligible", goalMl: 2200 });
const guidance = (health = {}, overrides = {}) => buildHydrationGuidance({
  health: { activityVerified: true, menstrualVerified: true, ...health }, date, online: true, goal, ...overrides,
});

test("Counts completed yoga and exercise separately", () => {
  assert.deepEqual(summarizeActivity({ activityLogs: [log("y", "Yoga", 15), log("e", "Exercise", 20)] }, date),
    { yogaMinutes: 15, exerciseMinutes: 20, totalMinutes: 35, recovery: false });
});
test("Rejects incomplete, wrong-date, bad-category and invalid-minute entries", () => {
  const activityLogs = [
    log("a", "Yoga", 15, { completed: false }), log("b", "Yoga", 15, { date: yesterday }),
    log("c", "Other", 15), log("d", "Exercise", 0), log("e", "Yoga", 181),
    log("f", "Yoga", 2.5), log("g", "Yoga", "15"), log("", "Yoga", 10), null,
  ];
  assert.equal(summarizeActivity({ activityLogs }, date).totalMinutes, 0);
});
test("Duplicate activity IDs are counted once", () => {
  assert.equal(summarizeActivity({ activityLogs: [log("y", "Yoga", 15), log("y", "Yoga", 15)] }, date).totalMinutes, 15);
});
test("No completed activities is a recorded-data statement, not a diagnosis", () => {
  assert.match(guidance().activity.summary, /No completed activity recorded/);
});
test("Today's recovery routine takes priority even when activities are logged", () => {
  const g = guidance({ routine: { date, recoveryDay: true }, activityLogs: [log("a", "Yoga", 5)] });
  assert.match(g.activity.summary, /Recovery/);
  assert.match(g.activity.tip, /recovery guidance/);
  assert.equal(g.activity.records.totalMinutes, 5);
});
test("Feeling better remains paused for that day", () => {
  assert.equal(summarizeActivity({ routine: { date, recoveryFeedback: "feelingBetter", pausedForToday: true } }, date).recovery, true);
});
test("Discomfort preference applies even without today's routine", () => {
  assert.equal(summarizeActivity({ activityPreferences: { hasDiscomfort: true } }, date).recovery, true);
});
test("Yesterday's recovery routine is not used", () => {
  assert.equal(summarizeActivity({ routine: { date: yesterday, recoveryDay: true } }, date).recovery, false);
});
test("Confirmed period interval includes start and end dates", () => {
  const health = { periods: [{ startDate: yesterday, endDate: date }] };
  assert.equal(summarizeMenstrual(health, yesterday).periodToday, true);
  assert.equal(summarizeMenstrual(health, date).periodToday, true);
  assert.equal(summarizeMenstrual(health, tomorrow).periodToday, false);
});
test("Recorded start today counts without an end", () => {
  assert.equal(summarizeMenstrual({ periods: [{ startDate: date, endDate: "" }] }, date).periodToday, true);
});
test("Past open period is uncertain, not automatically current", () => {
  const m = summarizeMenstrual({ periods: [{ startDate: yesterday, endDate: "" }] }, date);
  assert.equal(m.periodToday, false);
  assert.equal(m.endUnknown, true);
});
test("Future, malformed and reversed periods are ignored", () => {
  const m = summarizeMenstrual({ periods: [{ startDate: tomorrow, endDate: "" }, { startDate: "2026-02-30", endDate: date }, { startDate: date, endDate: yesterday }] }, date);
  assert.equal(m.periodToday, false);
  assert.equal(m.endUnknown, false);
});
test("Spotting alone is not a confirmed period", () => {
  const m = summarizeMenstrual({ menstrualDailyLog: { date, flow: "Spotting", pain: "Mild", notes: "private" } }, date);
  assert.deepEqual(m, { periodToday: false, endUnknown: false, flow: "Spotting", pain: "Mild" });
});
test("Yesterday's symptoms and unsupported values are ignored", () => {
  assert.equal(summarizeMenstrual({ menstrualDailyLog: { date: yesterday, flow: "Heavy" } }, date).flow, null);
  assert.equal(summarizeMenstrual({ menstrualDailyLog: { date, pain: "unknown" } }, date).pain, null);
});
test("Unverified sources are independently hidden", () => {
  const g = guidance({ activityVerified: false, activityLogs: [log("a", "Yoga", 10)], menstrualDailyLog: { date, flow: "Light" } });
  assert.equal(g.activity.records, null);
  assert.equal(g.menstrual.records.flow, "Light");
  assert.equal(guidance({ menstrualVerified: false }).menstrual.records, null);
});
test("Offline data is not presented as verified", () => {
  const g = guidance({}, { online: false });
  assert.equal(g.activity.records, null);
  assert.equal(g.menstrual.records, null);
  assert.equal(g.eligible, false);
});
test("Missing, restricted or unreviewed goals pause goal-based tips", () => {
  for (const blocked of [null, { ...goal, safetyStatus: "restricted" }, { ...goal, goalStatus: "reviewRequired" }, { ...goal, goalType: "clinicianAllowance" }]) {
    const g = guidance({ activityLogs: [log("a", "Yoga", 10)] }, { goal: blocked });
    assert.match(g.activity.tip, /paused/);
    assert.match(g.menstrual.tip, /paused/);
    assert.equal(g.activity.records.totalMinutes, 10);
  }
});
test("Achieved goal does not prompt extra intake", () => {
  const g = guidance({ activityLogs: [log("a", "Yoga", 10)], menstrualDailyLog: { date, flow: "Light" } }, { goalAchieved: true });
  assert.match(g.activity.tip, /No additional target/);
  assert.match(g.menstrual.tip, /No additional target/);
});
test("Heavy flow or severe pain prompts symptom review, not a higher goal", () => {
  for (const symptoms of [{ flow: "Heavy" }, { pain: "Severe" }]) {
    const g = guidance({ menstrualDailyLog: { date, ...symptoms } });
    assert.match(g.menstrual.note, /healthcare professional/);
    assert.equal(goal.goalMl, 2200);
  }
});
test("Invalid current date does not expose stale context", () => {
  const g = guidance({}, { date: "2026-02-30" });
  assert.equal(g.activity.records, null);
  assert.equal(g.menstrual.records, null);
});
