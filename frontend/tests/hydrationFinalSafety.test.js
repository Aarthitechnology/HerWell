import test from "node:test";
import assert from "node:assert/strict";
import { createReviewPauseStore } from "../src/services/hydrationReviewPause.js";
import { historicalGoals } from "../src/services/hydrationGoalPersistence.js";
import { DEFAULT_REMINDERS, validSchedule, dueReminderSlot, reminderIntake } from "../src/services/hydrationReminder.js";

const date = "2026-12-30";
const tomorrow = "2026-12-31";
const memoryStorage = () => {
  const data = new Map();
  return {
    getItem: key => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
    removeItem: key => data.delete(key),
  };
};

test("Safety hold survives a new store instance and browser refresh", () => {
  const storage = memoryStorage();
  assert.equal(createReviewPauseStore(() => storage).setPaused("a", date, true), true);
  assert.equal(createReviewPauseStore(() => storage).isPaused("a", date), true);
});
test("Safety holds are isolated by account and date", () => {
  const s = createReviewPauseStore(memoryStorage);
  // Use a stable storage instance.
  const storage = memoryStorage();
  const store = createReviewPauseStore(() => storage);
  assert.equal(s.isPaused("a", date), false);
  store.setPaused("a", date, true);
  assert.equal(store.isPaused("b", date), false);
  assert.equal(store.isPaused("a", tomorrow), false);
});
test("Only the exact account-day marker is cleared", () => {
  const storage = memoryStorage();
  const store = createReviewPauseStore(() => storage);
  store.setPaused("a", date, true);
  store.setPaused("b", date, true);
  store.setPaused("a", tomorrow, true);
  store.setPaused("a", date, false);
  assert.equal(store.isPaused("a", date), false);
  assert.equal(store.isPaused("a", tomorrow), true);
  assert.equal(store.isPaused("b", date), true);
});
test("Two stores in the same browser observe persisted pause and clear", () => {
  const storage = memoryStorage();
  const first = createReviewPauseStore(() => storage);
  const second = createReviewPauseStore(() => storage);
  first.setPaused("a", date, true);
  assert.equal(second.isPaused("a", date), true);
  second.setPaused("a", date, false);
  assert.equal(first.isPaused("a", date), false);
});
test("Blocked storage fails safely in the current tab", () => {
  const store = createReviewPauseStore(() => { throw new Error("Disabled"); });
  assert.equal(store.setPaused("a", date, true), false);
  assert.equal(store.isPaused("a", date), true);
  assert.equal(store.isPaused("b", date), false);
  store.setPaused("a", date, false);
  assert.equal(store.isPaused("a", date), false);
});
test("A failed storage write still holds in current tab", () => {
  const store = createReviewPauseStore(() => ({
    getItem: () => null, setItem: () => { throw new Error("Quota"); }, removeItem: () => {},
  }));
  assert.equal(store.setPaused("a", date, true), false);
  assert.equal(store.isPaused("a", date), true);
});
test("Invalid pause identities cannot create markers", () => {
  const store = createReviewPauseStore(() => memoryStorage());
  assert.equal(store.setPaused(null, date, true), false);
  assert.equal(store.setPaused("a", "", true), false);
  assert.equal(store.setPaused("a", date, "true"), false);
});
test("Reminder rejects malformed and out-of-range stored amounts", () => {
  assert.equal(reminderIntake([null]), null);
  assert.equal(reminderIntake([{ amountMl: 5001 }]), null);
  assert.equal(reminderIntake([{ amountMl: 5000 }]), 5000);
});
test("Reminder schedule rejects non-string times and invalid clocks", () => {
  const schedule = { ...DEFAULT_REMINDERS, enabled: true };
  assert.equal(validSchedule({ ...schedule, startTime: null }), false);
  assert.equal(validSchedule({ ...schedule, startTime: { toString: () => "07:00" } }), false);
  assert.equal(dueReminderSlot(schedule, null), null);
});
test("Historical goals ignore malformed, restricted and invalid-date snapshots", () => {
  const goal = { date: "2026-12-29", goalStatus: "active", goalType: "wellnessTarget",
    goalBasis: "allBeverages", safetyStatus: "eligible", goalMl: 2000 };
  assert.deepEqual(historicalGoals({
    "2026-12-29": goal,
    "2026-12-28": null,
    "2026-12-27": { ...goal, date: "2026-12-27", safetyStatus: "restricted" },
    "2026-02-30": { ...goal, date: "2026-02-30" },
  }, date), { "2026-12-29": 2000 });
});
test("Unavailable historical collection returns an empty map", () => {
  assert.deepEqual(historicalGoals(null, date), {});
});
