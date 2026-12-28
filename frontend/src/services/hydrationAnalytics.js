// Read-only analytics for recorded beverages. No target calculation or Firebase writes.
const DAY_MS = 86400000;
const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;
const TIME_BANDS = [
  "12 AM - 6 AM", "6 AM - 12 PM", "12 PM - 6 PM", "6 PM - 12 AM",
];

function dayNumber(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const parsed = new Date(value + "T00:00:00Z");
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value
    ? parsed.getTime() / DAY_MS : null;
}

function dateKey(number) {
  return new Date(number * DAY_MS).toISOString().slice(0, 10);
}

function goalFor(goals, key) {
  const value = Object.hasOwn(goals, key) ? goals[key] : null;
  return Number.isSafeInteger(value) && value > 0 ? value : null;
}

function currentAndLongestStreak(daily, goals, todayNumber) {
  const reached = [];
  let comparable = 0;
  for (const [number, day] of daily) {
    const goal = goalFor(goals, dateKey(number));
    if (goal === null || day.count === 0 || day.invalid) continue;
    if (number < todayNumber || day.total >= goal) comparable++;
    if (day.total >= goal) reached.push(number);
  }
  if (comparable === 0) return null;
  reached.sort((a, b) => a - b);
  let run = 0, longest = 0, last = null;
  for (const number of reached) {
    run = last !== null && number === last + 1 ? run + 1 : 1;
    longest = Math.max(longest, run);
    last = number;
  }
  const current = last !== null && last >= todayNumber - 1 ? run : 0;
  return { current, longest, through: current > 0 ? dateKey(last) : null };
}

function summarizeWindow(daily, from, to) {
  let total = 0, recordedDays = 0;
  for (let n = from; n <= to; n++) {
    const day = daily.get(n);
    if (!day?.count || day.invalid) continue;
    total += day.total;
    recordedDays++;
  }
  return {
    from: dateKey(from), to: dateKey(to), recordedDays,
    average: recordedDays ? Math.round(total / recordedDays) : null,
  };
}

export function buildHydrationAnalytics({
  logs, goals, beverages, today, period, recordsVerified, goalsVerified,
}) {
  const todayNumber = dayNumber(today);
  if (recordsVerified !== true || todayNumber === null || ![7, 30].includes(period)) return null;
  const goalMap = goalsVerified === true && goals && typeof goals === "object" ? goals : {};
  const catalog = Array.isArray(beverages) ? beverages : [];
  const supported = new Set(catalog.map(item => item.id));
  const first = todayNumber - period + 1;
  const daily = new Map();
  const amounts = new Map();
  const timeBands = TIME_BANDS.map(label => ({ label, amount: 0, count: 0 }));
  const seen = new Set();
  let invalidRecords = 0, periodRecordCount = 0;
  for (const log of Array.isArray(logs) ? logs : []) {
    const n = dayNumber(log?.date);
    if (n === null) { invalidRecords++; continue; }
    if (n > todayNumber) { invalidRecords++; continue; }
    if (!daily.has(n)) daily.set(n, { total: 0, water: 0, count: 0, invalid: false });
    const day = daily.get(n);
    if (!supported.has(log.beverageType) || !Number.isSafeInteger(log.amountMl) ||
        log.amountMl < 1 || log.amountMl > 5000 ||
        typeof log.time !== "string" || !TIME_PATTERN.test(log.time)) {
      invalidRecords++;
      day.invalid = true;
      continue;
    }
    if (typeof log.id === "string" && log.id) {
      if (seen.has(log.id)) { invalidRecords++; day.invalid = true; continue; }
      seen.add(log.id);
    }
    day.total += log.amountMl;
    day.count++;
    if (log.beverageType === "water") day.water += log.amountMl;
    if (n < first) continue;
    periodRecordCount++;
    amounts.set(log.beverageType, (amounts.get(log.beverageType) || 0) + log.amountMl);
    const band = timeBands[Math.floor(Number(log.time.slice(0, 2)) / 6)];
    band.amount += log.amountMl;
    band.count++;
  }

  const days = Array.from({ length: period }, (_, i) => {
    const number = first + i;
    const date = dateKey(number);
    const entry = daily.get(number);
    const intake = entry?.total ?? 0;
    const water = entry?.water ?? 0;
    const hasRecords = (entry?.count ?? 0) > 0;
    const completeRecords = hasRecords && !entry.invalid;
    const goal = goalFor(goalMap, date);
    // The comparison rate considers only past days with usable records and saved goals.
    const assessed = number < todayNumber && completeRecords && goal !== null;
    const achieved = completeRecords && goal !== null && intake >= goal;
    return { date, intake, water, other: intake - water, goal, hasRecords,
      invalid: entry?.invalid === true, assessed, achieved };
  });
  const total = days.reduce((sum, day) => sum + day.intake, 0);
  const water = days.reduce((sum, day) => sum + day.water, 0);
  const recordedDays = days.filter(day => day.hasRecords).length;
  const completeDays = days.filter(day => day.hasRecords && !day.invalid);
  const goalDays = days.filter(day => day.assessed).length;
  const achievedDays = days.filter(day => day.assessed && day.achieved).length;
  const average = completeDays.length
    ? Math.round(completeDays.reduce((sum, day) => sum + day.intake, 0) / completeDays.length) : null;
  const breakdown = catalog.map(item => ({ ...item, amount: amounts.get(item.id) ?? 0 }))
    .filter(item => item.amount > 0).sort((a, b) => b.amount - a.amount);
  const chartMaximum = Math.max(1, ...days.map(day => Math.max(day.intake, day.goal ?? 0)));
  const currentWindow = summarizeWindow(daily, todayNumber - period, todayNumber - 1);
  const previousWindow = summarizeWindow(daily, todayNumber - period * 2, todayNumber - period - 1);
  const minimumDays = Math.ceil(period / 2);
  const comparable = currentWindow.recordedDays >= minimumDays && previousWindow.recordedDays >= minimumDays;
  const trend = {
    current: currentWindow, previous: previousWindow, minimumDays, comparable,
    differenceMl: comparable ? currentWindow.average - previousWindow.average : null,
  };
  const maxCount = Math.max(...timeBands.map(band => band.count));
  const mostLoggedBands = maxCount > 0 ? timeBands.filter(band => band.count === maxCount).map(band => band.label) : [];
  return {
    days, total, water, other: total - water, average, recordedDays, averageDays: completeDays.length,
    goalDays, achievedDays, achievementRate: goalDays ? Math.round(achievedDays / goalDays * 100) : null,
    breakdown, chartMaximum, timeBands, mostLoggedBands, periodRecordCount,
    goalsVerified: goalsVerified === true,
    streak: goalsVerified === true ? currentAndLongestStreak(daily, goalMap, todayNumber) : null,
    trend, invalidRecords,
    period,
  };
}

export function buildRecordedHabitInsights(analytics) {
  if (!analytics) return [{ icon: "\u2139", title: "Records unavailable", text: "Waiting for verified drink records. Insights will update after synchronization." }];
  if (analytics.recordedDays === 0) return [{ icon: "\u2139", title: "Start tracking", text: "No valid drinks are recorded in the last " + analytics.period + " days." }];
  const insights = [{
    icon: "\u2139", title: "Recording pattern",
    text: "Drinks were recorded on " + analytics.recordedDays + " of the last " + analytics.period + " days." +
      (analytics.average !== null ? " Average on usable recorded days: " + analytics.average.toLocaleString("en-IN") + " ml." : "") +
      " Unlogged drinks are not measured.",
  }];
  if (analytics.breakdown.length) {
    const maximum = analytics.breakdown[0].amount;
    const leaders = analytics.breakdown.filter(item => item.amount === maximum);
    insights.push({
      icon: leaders[0].icon, title: "Most recorded by volume",
      text: leaders.map(item => item.name).join(" and ") + " (" + maximum.toLocaleString("en-IN") +
        " ml" + (leaders.length > 1 ? " each" : "") + ") in the last " + analytics.period + " days.",
    });
  }
  if (analytics.periodRecordCount > 0 && analytics.mostLoggedBands.length > 0) {
    insights.push({
      icon: "\u2139", title: "Most frequently logged time",
      text: analytics.mostLoggedBands.join(", ") + (analytics.mostLoggedBands.length > 1 ? " (tied)." : ".") +
        " Based on the recorded times, not a recommended drinking schedule.",
    });
  }
  return insights;
}
