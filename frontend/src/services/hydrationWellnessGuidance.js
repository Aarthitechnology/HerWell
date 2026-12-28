// Read-only context. Never modifies a goal, preferences, reminders or health records.
const FLOW = ["Spotting", "Light", "Medium", "Heavy"];
const PAIN = ["No pain", "Mild", "Moderate", "Severe"];
const CATEGORY = ["Yoga", "Exercise"];

function validDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value + "T00:00:00Z");
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export function summarizeActivity(health, date) {
  if (!validDate(date)) return null;
  const counts = { Yoga: 0, Exercise: 0 };
  const seen = new Set();
  for (const log of Array.isArray(health?.activityLogs) ? health.activityLogs : []) {
    const identity = log?.activityId;
    if (log?.date !== date || log?.completed !== true ||
        !CATEGORY.includes(log.category) || typeof identity !== "string" ||
        !identity.trim() || seen.has(identity) ||
        !Number.isSafeInteger(log.minutes) || log.minutes < 1 || log.minutes > 180) continue;
    seen.add(identity);
    counts[log.category] += log.minutes;
  }
  const routine = health?.routine?.date === date ? health.routine : null;
  return {
    yogaMinutes: counts.Yoga,
    exerciseMinutes: counts.Exercise,
    totalMinutes: counts.Yoga + counts.Exercise,
    recovery: health?.activityPreferences?.hasDiscomfort === true ||
      routine?.recoveryDay === true || routine?.pausedForToday === true ||
      routine?.feedback === "discomfort" || routine?.recoveryFeedback === "discomfort",
  };
}

export function summarizeMenstrual(health, date) {
  if (!validDate(date)) return null;
  const periods = (Array.isArray(health?.periods) ? health.periods : [])
    .filter(p => p && validDate(p.startDate) && p.startDate <= date &&
      (p.endDate === "" || (validDate(p.endDate) && p.endDate >= p.startDate)))
    .sort((a, b) => b.startDate.localeCompare(a.startDate));
  // An estimated end date is not a confirmed period. Only recorded dates count.
  const periodToday = periods.some(p => p.startDate === date ||
    (p.endDate !== "" && p.startDate <= date && p.endDate >= date));
  const endUnknown = !periodToday && periods[0]?.endDate === "";
  const log = health?.menstrualDailyLog?.date === date ? health.menstrualDailyLog : null;
  return {
    periodToday,
    endUnknown,
    flow: FLOW.includes(log?.flow) ? log.flow : null,
    pain: PAIN.includes(log?.pain) ? log.pain : null,
  };
}

export function buildHydrationGuidance({ health, date, online, goal, goalAchieved }) {
  const eligible = online === true && goal?.goalStatus === "active" &&
    goal.goalType === "wellnessTarget" && goal.safetyStatus === "eligible";
  const activity = online === true && health?.activityVerified === true
    ? summarizeActivity(health, date) : null;
  const menstrual = online === true && health?.menstrualVerified === true
    ? summarizeMenstrual(health, date) : null;

  const activitySummary = !activity ? "Waiting for verified activity records." :
    activity.recovery ? "Recovery / activity paused today." :
    activity.totalMinutes ? "Completed activity recorded today." : "No completed activity recorded today.";
  const menstrualSummary = !menstrual ? "Waiting for verified menstrual records." :
    menstrual.periodToday ? "Recorded period overlaps today." :
    menstrual.endUnknown ? "Period end not recorded; current status uncertain." :
    menstrual.flow || menstrual.pain ? "Today's symptom entry is recorded." : "No period or symptom entry recorded for today.";
  const caution = "Goal-based tips are paused. Follow your healthcare guidance; drink logging remains available.";
  const reached = "Today's recorded goal is reached. No additional target is assigned.";
  const activityTip = !eligible ? caution : !activity ? "Activity-based tips will appear when records are verified." :
    activity.recovery ? "Your Activity module indicates recovery. Follow the recovery guidance there; no extra hydration target is assigned." :
    goalAchieved === true ? reached :
    activity.totalMinutes ? "Your activity is recorded. Review your drinking habits around activity, with attention to thirst and sweating." :
    "Log completed yoga or exercise in Activity to see your activity context here.";
  const symptomReview = menstrual && (menstrual.flow === "Heavy" || menstrual.pain === "Severe");
  const menstrualTip = !eligible ? caution : !menstrual ? "Cycle-related tips will appear when records are verified." :
    goalAchieved === true ? reached :
    menstrual.periodToday || menstrual.flow || menstrual.pain
      ? "Review your usual drinking habits during your recorded period or symptoms. No extra target is assigned."
      : "You can record your period and symptoms in Menstrual Health.";
  return {
    eligible,
    activity: { summary: activitySummary, records: activity, tip: activityTip },
    menstrual: { summary: menstrualSummary, records: menstrual, tip: menstrualTip,
      note: !symptomReview ? null : menstrual.pain === "Severe"
        ? "Severe pain recorded. Seek prompt advice from a healthcare professional. Hydration tracking is not treatment."
        : "Heavy flow recorded. Review this symptom with a healthcare professional. Hydration tracking is not treatment." },
  };
}
