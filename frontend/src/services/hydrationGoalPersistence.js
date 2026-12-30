import { ALGORITHM_VERSION, SAFETY_VERSION, validateCustomGoal } from "./hydrationRecommendation.js";
import { SAFETY_QUESTIONS, emptySafetyAnswers, validSafetyAnswers, makeSafetyReviewKey } from "./hydrationGoalSession.js";
import { getPersonalizedGoal } from "./hydrationCustomGoal.js";

export function localDateKey(now = new Date()) {
  return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
}

export function profileKey(uid, profile) {
  if (!uid || !profile) return null;
  const raw = makeSafetyReviewKey({ uid, session: "saved", date: "profile", profile });
  const sort = v => Array.isArray(v) ? v.map(sort) : v && typeof v === "object" ?
    Object.fromEntries(Object.keys(v).sort().map(k => [k, sort(v[k])])) : v;
  return JSON.stringify(sort(JSON.parse(raw)));
}

export async function profileFingerprint(key) {
  if (!key) return null;
  const digest = await globalThis.crypto.subtle.digest("SHA-256", new TextEncoder().encode(key));
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
}

export function savedForm(settings) {
  return {
    answers: validSafetyAnswers(settings?.answers)
      ? Object.fromEntries(SAFETY_QUESTIONS.map(({ key }) => [key, settings.answers[key]]))
      : emptySafetyAnswers(),
    mode: settings?.mode === "custom" ? "custom" : "automatic",
    amount: settings?.customGoalMl == null ? "" : String(settings.customGoalMl),
    revision: settings?.revision ?? null,
  };
}

function evaluate(profile, date, form, verified, reviewed) {
  return getPersonalizedGoal({
    profile, date, dataVerified: verified,
    reviewKey: "confirmed",
    review: reviewed ? {
      key: "confirmed", reviewedAt: date, answers: form.answers,
      mode: form.mode, customGoalMl: form.amount,
    } : null,
  });
}

export function prepareGoal(profile, date, form) {
  if (!validSafetyAnswers(form.answers) || !["automatic", "custom"].includes(form.mode)) {
    throw Error("Select valid safety answers and a goal mode.");
  }
  const automatic = evaluate(profile, date, { ...form, mode: "automatic" }, true, true);
  let customGoalMl = null;
  if (automatic.goalStatus === "active" && form.mode === "custom") {
    const result = validateCustomGoal(form.amount, automatic.suggestedGoalMl);
    if (!result.valid) throw Error(result.error);
    customGoalMl = result.amountMl;
  }
  // If safety screening blocks the goal, preserve the selected mode but no custom target.
  const goal = evaluate(profile, date, { ...form, amount: customGoalMl }, true, true);
  return { goal, customGoalMl };
}

export function goalSnapshot(date, revision, goal) {
  return {
    date, revision, goalMl: goal.goalMl,
    suggestedGoalMl: goal.suggestedGoalMl,
    goalMode: goal.goalMode,
    goalStatus: goal.goalStatus,
    goalType: goal.goalType,
    goalBasis: goal.goalBasis,
    safetyStatus: goal.safetyStatus,
    algorithmVersion: ALGORITHM_VERSION,
    safetyVersion: SAFETY_VERSION,
  };
}

export function pendingGoal(date, revision = null) {
  return {
    date, revision, goalMl: null, suggestedGoalMl: null,
    goalMode: null, goalStatus: "reviewRequired", goalType: "none",
    goalBasis: "allBeverages", safetyStatus: "guidanceRequired",
    algorithmVersion: ALGORITHM_VERSION, safetyVersion: SAFETY_VERSION,
  };
}

export function restoreGoal({ profile, date, fingerprint, settings, snapshot, verified, paused }) {
  const form = savedForm(settings);
  const current = Boolean(verified && !paused && fingerprint &&
    settings?.reviewDate === date && settings.profileFingerprint === fingerprint &&
    settings.reviewedAt && settings.revision && validSafetyAnswers(settings.answers) &&
    settings.algorithmVersion === ALGORITHM_VERSION && settings.safetyVersion === SAFETY_VERSION &&
    snapshot?.date === date && snapshot.revision === settings.revision);
  if (current) {
    const goal = evaluate(profile, date, form, true, true);
    const expected = goalSnapshot(date, settings.revision, goal);
    if (Object.keys(expected).every(k => expected[k] === snapshot[k])) return goal;
  }
  return evaluate(profile, date, form, verified === true, false);
}

export function historicalGoals(records, today) {
  function validDate(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const parsed = new Date(value + "T00:00:00Z");
    return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
  }
  if (!records || typeof records !== "object" || !validDate(today)) return {};
  return Object.fromEntries(Object.entries(records).filter(([date, g]) =>
    validDate(date) && date < today && g?.date === date &&
    g.goalStatus === "active" && g.goalType === "wellnessTarget" &&
    g.goalBasis === "allBeverages" && g.safetyStatus === "eligible" &&
    Number.isSafeInteger(g.goalMl) && g.goalMl > 0
  ).map(([date, g]) => [date, g.goalMl]));
}
