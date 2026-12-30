export const DEFAULT_REMINDERS = Object.freeze({
  enabled: false, interval: 120, startTime: "07:00", endTime: "21:00", revision: null,
});
const INTERVALS = [30, 60, 90, 120, 180];
const CLOCK = /^([01]\d|2[0-3]):[0-5]\d$/;
const minutes = time => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));

export function validSchedule(value) {
  return typeof value?.enabled === "boolean" &&
    INTERVALS.includes(value.interval) && typeof value.startTime === "string" &&
    typeof value.endTime === "string" && CLOCK.test(value.startTime) &&
    CLOCK.test(value.endTime) && value.startTime < value.endTime;
}

export function readReminderSettings(value) {
  if (!validSchedule(value) || typeof value.revision !== "string" || !value.revision) {
    return { ...DEFAULT_REMINDERS };
  }
  return {
    enabled: value.enabled, interval: value.interval,
    startTime: value.startTime, endTime: value.endTime, revision: value.revision,
  };
}

// Start-inclusive, end-exclusive. Only the current slot's two-minute grace
// window is eligible; missed reminders are never replayed.
export function dueReminderSlot(schedule, now = new Date()) {
  if (!validSchedule(schedule) || !schedule.enabled || !(now instanceof Date) || !Number.isFinite(now.getTime())) return null;
  const minute = now.getHours() * 60 + now.getMinutes();
  const start = minutes(schedule.startTime), end = minutes(schedule.endTime);
  if (minute < start || minute >= end) return null;
  const slot = start + Math.floor((minute - start) / schedule.interval) * schedule.interval;
  return minute - slot < 2 ? slot : null;
}

export function canClaimReminder(lastSlot, slot) {
  return Number.isInteger(slot) && slot >= 0 && slot < 1440 &&
    (lastSlot == null || (Number.isInteger(lastSlot) && slot - lastSlot >= 5));
}

export function reminderIntake(logs) {
  if (!Array.isArray(logs) ||
      logs.some(log => !Number.isSafeInteger(log?.amountMl) || log.amountMl <= 0 || log.amountMl > 5000)) return null;
  const total = logs.reduce((sum, log) => sum + log.amountMl, 0);
  return Number.isSafeInteger(total) ? total : null;
}

export function reminderEligible(goal, total, verified) {
  return verified === true && goal?.goalStatus === "active" &&
    goal.goalType === "wellnessTarget" && goal.safetyStatus === "eligible" &&
    Number.isSafeInteger(goal.goalMl) && goal.goalMl > 0 &&
    Number.isSafeInteger(total) && total >= 0 && total < goal.goalMl;
}
