import test from "node:test";
import assert from "node:assert/strict";
import { buildHydrationAnalytics, buildRecordedHabitInsights } from "../src/services/hydrationAnalytics.js";

const beverages = [{ id: "water", name: "Water", icon: "W" }, { id: "milk", name: "Milk", icon: "M" }, { id: "tea", name: "Tea", icon: "T" }];
const today = "2026-12-28";
const d = offset => new Date(Date.parse(today + "T00:00:00Z") + offset * 86400000).toISOString().slice(0, 10);
let id = 0;
const drink = (offset, amountMl, beverageType = "water", time = "09:00") =>
  ({ id: String(++id), date: d(offset), amountMl, beverageType, time });
const build = (logs = [], goals = {}, overrides = {}) => buildHydrationAnalytics({
  logs, goals, beverages, today, period: 7, recordsVerified: true, goalsVerified: true, ...overrides,
});

test("7-day chart includes today and excludes older data", () => {
  const a = build([drink(-7, 100), drink(-6, 200), drink(0, 300)]);
  assert.equal(a.days.length, 7);
  assert.equal(a.days[0].date, d(-6));
  assert.equal(a.days[6].date, today);
  assert.equal(a.total, 500);
});
test("30-day chart includes exactly 30 calendar dates", () => {
  const a = build([drink(-29, 100), drink(-30, 200)], {}, { period: 30 });
  assert.equal(a.days.length, 30);
  assert.equal(a.total, 100);
});
test("Calendar date rollover crosses leap February correctly", () => {
  const a = build([], {}, { today: "2028-03-02" });
  assert.deepEqual(a.days.slice(-4).map(day => day.date), ["2028-02-28", "2028-02-29", "2028-03-01", "2028-03-02"]);
});
test("All valid beverages count, with separate water and other totals", () => {
  const a = build([drink(-2, 250), drink(0, 200, "milk"), drink(0, 150, "tea")]);
  assert.deepEqual([a.total, a.water, a.other], [600, 250, 350]);
  assert.deepEqual(a.breakdown.map(x => x.amount), [250, 200, 150]);
});
test("Average uses recorded days, not every calendar day", () => {
  const a = build([drink(-2, 100), drink(-2, 200), drink(0, 500)]);
  assert.equal(a.recordedDays, 2);
  assert.equal(a.average, 400);
});
test("No records is unknown average and rate, not a measured zero", () => {
  const a = build([], { [d(-1)]: 2000 });
  assert.equal(a.average, null);
  assert.equal(a.achievementRate, null);
  assert.equal(a.streak, null);
  assert.equal(a.recordedDays, 0);
});
test("Each day uses its own goal, missing goals are not invented", () => {
  const a = build([drink(-3, 1800), drink(-2, 1800), drink(-1, 1800)], { [d(-3)]: 1800, [d(-2)]: 2000 });
  assert.equal(a.goalDays, 2);
  assert.equal(a.achievedDays, 1);
  assert.equal(a.achievementRate, 50);
  assert.equal(a.days[5].goal, null);
});
test("Missing logs do not enter achievement rate and today is excluded", () => {
  const a = build([drink(-2, 1000), drink(0, 2200)], { [d(-2)]: 1000, [d(-1)]: 1000, [today]: 2200 });
  assert.equal(a.goalDays, 1);
  assert.equal(a.achievedDays, 1);
  assert.equal(a.days[6].achieved, true);
});
test("Current streak includes today when reached", () => {
  const a = build([drink(-2, 2000), drink(-1, 2000), drink(0, 2000)], { [d(-2)]: 2000, [d(-1)]: 2000, [today]: 2000 });
  assert.deepEqual(a.streak, { current: 3, longest: 3, through: today });
});
test("Unfinished today preserves streak through yesterday", () => {
  const a = build([drink(-2, 2000), drink(-1, 2000), drink(0, 100)], { [d(-2)]: 2000, [d(-1)]: 2000, [today]: 2000 });
  assert.deepEqual(a.streak, { current: 2, longest: 2, through: d(-1) });
});
test("A missing past day breaks the streak, including missing goals", () => {
  const a = build([drink(-3, 2000), drink(-2, 2000), drink(-1, 2000)], { [d(-3)]: 2000, [d(-1)]: 2000 });
  assert.deepEqual(a.streak, { current: 1, longest: 1, through: d(-1) });
});
test("A past goal without drink records breaks the streak", () => {
  const a = build([drink(-3, 2000), drink(-2, 2000), drink(0, 2000)], { [d(-3)]: 2000, [d(-2)]: 2000, [d(-1)]: 2000, [today]: 2000 });
  assert.deepEqual(a.streak, { current: 1, longest: 2, through: today });
});
test("Longest streak covers all saved history outside selected chart", () => {
  const logs = [-36, -35, -34, -33, -1].map(n => drink(n, 2000));
  const goals = Object.fromEntries(logs.map(log => [log.date, 2000]));
  assert.deepEqual(build(logs, goals).streak, { current: 1, longest: 4, through: d(-1) });
});
test("Historical streak can end without erasing longest streak", () => {
  const a = build([drink(-4, 1000), drink(-3, 1000)], { [d(-4)]: 1000, [d(-3)]: 1000 });
  assert.deepEqual(a.streak, { current: 0, longest: 2, through: null });
});
test("Unverified drink data does not produce analytics", () => {
  assert.equal(build([drink(0, 1000)], {}, { recordsVerified: false }), null);
  assert.match(buildRecordedHabitInsights(null)[0].text, /verified drink records/);
});
test("Unverified goals hide comparisons and streak without hiding verified drink totals", () => {
  const a = build([drink(-1, 2000)], { [d(-1)]: 2000 }, { goalsVerified: false });
  assert.equal(a.total, 2000);
  assert.equal(a.achievementRate, null);
  assert.equal(a.streak, null);
  assert.equal(a.days[5].goal, null);
});
test("Trend uses two equal windows excluding the current partial day", () => {
  const logs = [-7,-6,-5,-4].map(n => drink(n, 1000))
    .concat([-14,-13,-12,-11].map(n => drink(n, 800)), drink(0, 5000));
  const { trend } = build(logs);
  assert.equal(trend.comparable, true);
  assert.equal(trend.current.to, d(-1));
  assert.equal(trend.current.from, d(-7));
  assert.equal(trend.previous.to, d(-8));
  assert.equal(trend.current.average, 1000);
  assert.equal(trend.previous.average, 800);
  assert.equal(trend.differenceMl, 200);
});
test("Sparse data does not produce a trend", () => {
  const { trend } = build([drink(-1, 500), drink(-8, 750)]);
  assert.equal(trend.comparable, false);
  assert.equal(trend.differenceMl, null);
});
test("Time band totals count midnight and exact boundaries correctly", () => {
  const a = build([drink(0, 100, "water", "00:00"), drink(0, 200, "milk", "06:00"),
    drink(0, 300, "water", "12:00"), drink(0, 400, "tea", "18:00"), drink(0, 500, "tea", "23:59")]);
  assert.deepEqual(a.timeBands.map(b => [b.amount, b.count]), [[100,1],[200,1],[300,1],[900,2]]);
  assert.deepEqual(a.mostLoggedBands, ["6 PM - 12 AM"]);
});
test("Time band ties are reported rather than choosing a false winner", () => {
  const a = build([drink(0, 200, "water", "06:00"), drink(0, 200, "milk", "12:00")]);
  assert.equal(a.mostLoggedBands.length, 2);
  assert.match(buildRecordedHabitInsights(a).find(x => x.title.includes("time")).text, /tied/);
});
test("Out-of-range, malformed and unsupported records are excluded", () => {
  const a = build([drink(0, 100), drink(0, -2), drink(0, 5001), drink(0, 1.5),
    drink(0, 200, "unknown"), drink(0, 200, "water", "25:00"), drink(1, 200),
    { ...drink(0, 200), date: "2026-02-30" }]);
  assert.equal(a.total, 100);
  assert.equal(a.invalidRecords, 7);
  assert.equal(a.average, null);
  assert.equal(a.days[6].invalid, true);
});
test("A day containing an invalid record is not assessed for goal rate", () => {
  const a = build([drink(-1, 2000), drink(-1, -20)], { [d(-1)]: 2000 });
  assert.equal(a.achievementRate, null);
  assert.equal(a.streak, null);
});
test("Repeated ID is not double-counted, distinct equal drinks count", () => {
  const entry = drink(0, 200);
  const a = build([entry, entry, drink(0, 200)]);
  assert.equal(a.total, 400);
  assert.equal(a.invalidRecords, 1);
});
test("Editing and deleting logs recomputes analytics without changing goals", () => {
  const entry = drink(-1, 2000);
  const goals = Object.freeze({ [d(-1)]: 2000 });
  assert.equal(build([entry], goals).achievementRate, 100);
  assert.equal(build([{ ...entry, amountMl: 1800 }], goals).achievementRate, 0);
  assert.equal(build([], goals).achievementRate, null);
  assert.equal(goals[d(-1)], 2000);
});
test("Insights describe records without assigning a higher target", () => {
  const a = build([drink(-1, 200, "milk"), drink(0, 100)]);
  const messages = buildRecordedHabitInsights(a);
  assert.equal(messages.length, 3);
  assert.match(messages[0].text, /2 of the last 7 days/);
  assert.match(messages[1].text, /Milk/);
  assert.match(messages[2].text, /not a recommended drinking schedule/);
});
test("Invalid current dates and unsupported periods are blocked", () => {
  assert.equal(build([], {}, { today: "2026-02-30" }), null);
  assert.equal(build([], {}, { period: 14 }), null);
});
