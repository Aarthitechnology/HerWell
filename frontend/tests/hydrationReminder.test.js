import test from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_REMINDERS, validSchedule, readReminderSettings, dueReminderSlot, canClaimReminder, reminderIntake, reminderEligible } from "../src/services/hydrationReminder.js";
const schedule = { enabled: true, interval: 30, startTime: "08:00", endTime: "10:00", revision: "r1" };
const at = (h,m) => new Date(2026,11,28,h,m,0);
const goal = { goalStatus: "active", goalType: "wellnessTarget", safetyStatus: "eligible", goalMl: 2000 };
test("valid schedule restored from preferences", () => assert.deepEqual(readReminderSettings(schedule), schedule));
test("invalid or missing preferences default to disabled", () => assert.deepEqual(readReminderSettings(null), DEFAULT_REMINDERS));
test("invalid interval rejected", () => assert.equal(validSchedule({...schedule,interval:1}),false));
test("overnight or equal window rejected", () => {
  assert.equal(validSchedule({...schedule,endTime:"07:00"}),false);
  assert.equal(validSchedule({...schedule,endTime:"08:00"}),false);
});
test("malformed times rejected", () => assert.equal(validSchedule({...schedule,startTime:"8:00"}),false));
test("before start no reminder", () => assert.equal(dueReminderSlot(schedule,at(7,59)),null));
test("start is first scheduled slot", () => assert.equal(dueReminderSlot(schedule,at(8,0)),480));
test("next interval begins a new slot", () => assert.equal(dueReminderSlot(schedule,at(8,30)),510));
test("grace is limited to two minutes", () => {
  assert.equal(dueReminderSlot(schedule,at(8,31)),510);
  assert.equal(dueReminderSlot(schedule,at(8,32)),null);
});
test("missed reminders never replay", () => assert.equal(dueReminderSlot(schedule,at(9,17)),null));
test("end is exclusive", () => assert.equal(dueReminderSlot(schedule,at(10,0)),null));
test("disabled reminders never have a due slot", () => assert.equal(dueReminderSlot({...schedule,enabled:false},at(8,0)),null));
test("first slot can be claimed", () => assert.equal(canClaimReminder(null,480),true));
test("same, older or too-close slots cannot be claimed", () => {
  assert.equal(canClaimReminder(480,480),false);
  assert.equal(canClaimReminder(480,450),false);
  assert.equal(canClaimReminder(480,481),false);
});
test("next regular slot can be claimed", () => assert.equal(canClaimReminder(480,510),true));
test("all recorded beverages are included", () => assert.equal(reminderIntake([{amountMl:250},{amountMl:150}]),400));
test("invalid intake fails closed", () => assert.equal(reminderIntake([{amountMl:"250"}]),null));
test("eligible verified goal permits reminders below goal", () => assert.equal(reminderEligible(goal,500,true),true));
test("goal reached or exceeded pauses reminders", () => {
  assert.equal(reminderEligible(goal,2000,true),false);
  assert.equal(reminderEligible(goal,2500,true),false);
});
test("unknown, restricted or unverified goals pause reminders", () => {
  assert.equal(reminderEligible(null,500,true),false);
  assert.equal(reminderEligible({...goal,safetyStatus:"restricted"},500,true),false);
  assert.equal(reminderEligible(goal,500,false),false);
  assert.equal(reminderEligible(goal,null,true),false);
});
