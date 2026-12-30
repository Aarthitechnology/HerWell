import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../services/firebase";

import {
  collection,
  doc,
  onSnapshot,
  setDoc,
  updateDoc,
  deleteDoc,
  Timestamp,
  serverTimestamp,
} from "firebase/firestore";

import "./Hydration.css";
import useHydrationHealth from "../hooks/useHydrationHealth";
import useHydrationReviewPause from "../hooks/useHydrationReviewPause";
import useHydrationDialog from "../hooks/useHydrationDialog";
import { setHydrationReviewPaused } from "../services/hydrationReviewPause";
import { calculateAge, calculateHydrationProgress } from "../services/hydrationRecommendation";
import { buildHydrationGuidance } from "../services/hydrationWellnessGuidance";
import { buildHydrationAnalytics, buildRecordedHabitInsights } from "../services/hydrationAnalytics";
import {
  SAFETY_QUESTIONS,
  emptySafetyAnswers,
  makeSafetyReviewKey,
  getAutomaticGoal,
} from "../services/hydrationGoalSession";

import { getCustomGoalRange } from "../services/hydrationRecommendation";

import useHydrationGoals from "../hooks/useHydrationGoals";
import { DEFAULT_REMINDERS, readReminderSettings, validSchedule } from "../services/hydrationReminder";
import { savedForm, restoreGoal, historicalGoals } from "../services/hydrationGoalPersistence";

// ========================================
// BEVERAGE TYPES
// ========================================

const BEVERAGES = [
  { id: "water", name: "Water", icon: "💧" },
  { id: "milk", name: "Milk", icon: "🥛" },
  { id: "buttermilk", name: "Buttermilk", icon: "🥛" },
  { id: "coconutWater", name: "Coconut Water", icon: "🥥" },
  { id: "tea", name: "Tea", icon: "🍵" },
  { id: "coffee", name: "Coffee", icon: "☕" },
  { id: "fruitJuice", name: "Fruit Juice", icon: "🧃" },
  { id: "infusedWater", name: "Infused Water", icon: "🌿" },
  { id: "smoothie", name: "Smoothie", icon: "🥤" },
  { id: "other", name: "Other Non-Alcoholic Drink", icon: "🥤" },
];

const QUICK_AMOUNTS = [150, 250, 500, 750];

const MIN_DRINK_AMOUNT = 1;
const MAX_DRINK_AMOUNT = 5000;
const MAX_NOTES_LENGTH = 300;


// ========================================
// HELPER FUNCTIONS
// ========================================

function getDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getCurrentTime(date = new Date()) {
  return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
}

function formatDate(date) {
  return new Date(`${date}T12:00:00`).toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );
}

function formatTime(time) {
  const [hours, minutes] = time.split(":").map(Number);

  const period = hours >= 12 ? "PM" : "AM";
  const displayHours = hours % 12 || 12;

  return `${displayHours}:${String(minutes).padStart(
    2,
    "0"
  )} ${period}`;
}

function getBeverage(type) {
  return (
    BEVERAGES.find((item) => item.id === type) ||
    BEVERAGES[BEVERAGES.length - 1]
  );
}

function createEmptyForm() {
  const now = new Date();
  return {
    beverageType: "water",
    amountMl: "",
    date: getDateKey(now),
    time: getCurrentTime(now),
    notes: "",
  };
}

// ========================================
// DRINK INPUT VALIDATION
// ========================================

function validateDrinkInput(input) {
  const beverage = BEVERAGES.find((item) => item.id === input.beverageType);
  if (!beverage) {
    return { valid: false, error: "Select a valid beverage." };
  }
  const rawAmount = String(input.amountMl ?? "").trim();
  if (!/^\d+$/.test(rawAmount)) {
    return { valid: false, error: "Enter a valid positive whole number in ml." };
  }
  const amount = Number(rawAmount);
  if (!Number.isSafeInteger(amount) || amount < MIN_DRINK_AMOUNT || amount > MAX_DRINK_AMOUNT) {
    return { valid: false, error: "Enter a quantity between 1 and 5,000 ml." };
  }
  if (typeof input.date !== "string" || typeof input.time !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(input.date) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(input.time)) {
    return { valid: false, error: "Select a valid date and time." };
  }
  const consumedAt = new Date(`${input.date}T${input.time}:00`);
  if (Number.isNaN(consumedAt.getTime()) || getDateKey(consumedAt) !== input.date || getCurrentTime(consumedAt) !== input.time) {
    return { valid: false, error: "Select a valid consumption date and time." };
  }
  if (consumedAt.getTime() > Date.now()) {
    return { valid: false, error: "Consumption date and time cannot be in the future." };
  }
  if (typeof input.notes !== "string" || input.notes.length > MAX_NOTES_LENGTH) {
    return { valid: false, error: "Notes cannot exceed 300 characters." };
  }
  return { valid: true, beverage, amount, consumedAt, notes: input.notes.trim() };
}

// ========================================
// MAIN COMPONENT
// ========================================

export default function Hydration() {
  const navigate = useNavigate();

  const [today, setToday] = useState(getDateKey);

  // ======================================
  // STATE
  // ======================================

  // ======================================
// AUTHENTICATION STATE
// ======================================

const [uid, setUid] = useState(null);

const [authLoading, setAuthLoading] = useState(true);

const [authError, setAuthError] = useState("");

// ======================================
// HYDRATION STATE
// ======================================

const [activeTab, setActiveTab] = useState("today");

const [logs, setLogs] = useState([]);

// ======================================
// FIRESTORE STATE
// ======================================

const [logsLoading, setLogsLoading] = useState(true);

const [logsError, setLogsError] = useState("");

// ======================================
// DRINK SAVING STATE
// ======================================

const [operation, setOperation] = useState(null);
const savingDrink = operation !== null;
const drinkWriteLock = useRef(null);
const lastQuickAddAt = useRef(-Infinity);
const previousAuthUid = useRef(undefined);
const sessionVersion = useRef(0);
const [session, setSession] = useState(0);
const health = useHydrationHealth(uid, today, session);
const healthAge = health.profileVerified ? calculateAge(health.profile?.dateOfBirth, new Date(today + "T12:00:00")) : null;

const [online, setOnline] = useState(() => navigator.onLine);
const [sync, setSync] = useState({ fromCache: true, pending: false });
const [slowWrite, setSlowWrite] = useState(false);
const writesBlocked = savingDrink || !online || sync.pending || sync.fromCache;

useEffect(() => {
  const update = () => setOnline(navigator.onLine);
  window.addEventListener("online", update);
  window.addEventListener("offline", update);
  update();
  return () => {
    window.removeEventListener("online", update);
    window.removeEventListener("offline", update);
  };
}, []);

useEffect(() => {
  setSlowWrite(false);
  if (!operation) return;
  const timer = window.setTimeout(() => setSlowWrite(true), 8000);
  return () => window.clearTimeout(timer);
}, [operation]);

function invalidateSession() {
  lastQuickAddAt.current = -Infinity;
  sessionVersion.current += 1;
  setSession(sessionVersion.current);
  drinkWriteLock.current = null;
  setOperation(null);
  setSync({ fromCache: true, pending: false });
}

function beginWrite(kind, id = null) {
  if (drinkWriteLock.current || !uid || previousAuthUid.current !== uid ||
      auth.currentUser?.uid !== uid || authLoading || logsLoading || logsError) return null;
  if (!navigator.onLine || !online || sync.fromCache || sync.pending) {
    const message = "Wait for an online, synchronized connection before changing records.";
    if (modal === "drink") setFormError(message); else setError(message);
    return null;
  }
  const token = { kind, id, uid, session: sessionVersion.current };
  drinkWriteLock.current = token;
  setOperation(token);
  return token;
}

function isCurrentWrite(token) {
  return drinkWriteLock.current === token && token.session === sessionVersion.current &&
    previousAuthUid.current === token.uid && auth.currentUser?.uid === token.uid;
}

function finishWrite(token) {
  if (drinkWriteLock.current !== token) return;
  drinkWriteLock.current = null;
  setOperation(null);
}

function firebaseMessage(error, fallback) {
  switch (String(error?.code || "").replace(/^firestore\//, "")) {
    case "permission-denied": return "Access denied. Check your account permissions.";
    case "unauthenticated": return "Your session could not be verified. Please sign in again.";
    case "unavailable": return "Firebase is temporarily unavailable. Check your connection and records before retrying.";
    case "deadline-exceeded": return "The request timed out. Check your records before retrying.";
    case "resource-exhausted": return "Firebase usage limit reached. Try again later.";
    case "not-found": return "The record no longer exists. Refresh your records.";
    case "failed-precondition": return "The database is not ready for this operation. Refresh and check your records.";
    default: return fallback;
  }
}
  const reviewPaused = useHydrationReviewPause(uid, today);

  const [period, setPeriod] = useState(7);

  const [modal, setModal] = useState(null);

  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState(createEmptyForm);

  const [goalForm, setGoalForm] = useState(() => ({
    key: null,
    answers: emptySafetyAnswers(),
  }));

  const [reminderForm, setReminderForm] = useState({ ...DEFAULT_REMINDERS });

  const [historyDate, setHistoryDate] = useState("");

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  const [formError, setFormError] = useState("");
  const closeModal = useCallback(() => {
    if (drinkWriteLock.current) return;
    setModal(null);
    setEditingId(null);
    setFormError("");
  }, []);
  const { dialogRef, returnFocus } = useHydrationDialog(modal, drinkWriteLock, closeModal);
  function openModal(kind) {
    returnFocus.current = document.activeElement;
    setModal(kind);
  }

// ======================================
// FIREBASE AUTHENTICATION
// ======================================

useEffect(() => {
  const unsubscribe = onAuthStateChanged(
    auth,

    (user) => {
      const nextUid = user?.uid ?? null;
      if (nextUid !== null && previousAuthUid.current === nextUid) {
        setAuthLoading(false);
        return;
      }
      previousAuthUid.current = nextUid;
      invalidateSession();
      setPeriod(7);
      // Clear previous user's hydration records.
setLogs([]);
setLogsLoading(true);
setLogsError("");
      setModal(null);
      setEditingId(null);
      setForm(createEmptyForm());
      setHistoryDate("");
      setActiveTab("today");
      setError("");
      setSuccess("");
      setFormError("");
      setAuthError("");

      // Never carry safety answers from one authenticated account to another.
      setGoalForm({ key: null, answers: emptySafetyAnswers() });

      setReminderForm({ ...DEFAULT_REMINDERS });

      if (user) {
        setUid(user.uid);
        setAuthLoading(false);
      } else {
        setUid(null);
        setAuthLoading(false);

        navigate("/login", {
          replace: true,
        });
      }
    },

    (authError) => {
      previousAuthUid.current = undefined;
      invalidateSession();
      console.error(
        "Hydration authentication error:",
        authError
      );

      setUid(null);
      setLogs([]);
      setGoalForm({ key: null, answers: emptySafetyAnswers() });
      setModal(null);
      setEditingId(null);

      setAuthError(
        "Unable to verify your login. Please sign in again."
      );

      setAuthLoading(false);
    }
  );

  return () => {
    unsubscribe();
    // Invalidate callbacks after unmount (including Strict Mode cleanup).
    previousAuthUid.current = undefined;
    sessionVersion.current += 1;
    drinkWriteLock.current = null;
  };
}, [navigate]);

// ======================================
// FIRESTORE HYDRATION LOGS
// ======================================

useEffect(() => {
  if (!uid) return;

  let active = true;

  setLogs([]);
  setLogsLoading(true);
  setLogsError("");

  const hydrationLogsRef = collection(
    db,
    "users",
    uid,
    "hydrationLogs"
  );

  const unsubscribe = onSnapshot(
    hydrationLogsRef,
    { includeMetadataChanges: true },

    (snapshot) => {
      if (!active || sessionVersion.current !== session || previousAuthUid.current !== uid || auth.currentUser?.uid !== uid) return;

      const hydrationLogs = snapshot.docs.map(
        (document) => ({
          ...document.data(),
          id: document.id,
        })
      );

      setSync({ fromCache: snapshot.metadata.fromCache, pending: snapshot.metadata.hasPendingWrites });
      setLogs(hydrationLogs);
      setLogsLoading(false);
      setLogsError("");
    },

    (firestoreError) => {
      if (!active || sessionVersion.current !== session || previousAuthUid.current !== uid || auth.currentUser?.uid !== uid) return;

      console.error(
        "Hydration logs retrieval error:",
        firestoreError
      );

      setLogs([]);

      setLogsError(
        firebaseMessage(firestoreError, "Unable to load hydration records. Please try again.")
      );

      setLogsLoading(false);
    }
  );

  return () => {
    active = false;
    unsubscribe();
  };
}, [uid, session]);
// ======================================
// AUTOMATIC DATE ROLLOVER
// ======================================

useEffect(() => {
  function updateCurrentDate() {
    setToday(getDateKey());
  }

  // Check immediately.
  updateCurrentDate();

  // Check the current date every 30 seconds.
  const intervalId = window.setInterval(
    updateCurrentDate,
    30000
  );

  // Check when the user returns to the page.
  window.addEventListener(
    "focus",
    updateCurrentDate
  );

  document.addEventListener(
    "visibilitychange",
    updateCurrentDate
  );

  // Clean up when leaving the page.
  return () => {
    window.clearInterval(intervalId);

    window.removeEventListener(
      "focus",
      updateCurrentDate
    );

    document.removeEventListener(
      "visibilitychange",
      updateCurrentDate
    );
  };
}, []);
// ======================================
// AUTOMATIC PERSONALIZED GOAL (PHASE 6 STEP 7)
// ======================================

const reviewKey = makeSafetyReviewKey({ uid, session, date: today, profile: health.profile });
const goalDataVerified = Boolean(
  uid && !authLoading && !authError && previousAuthUid.current === uid &&
  auth.currentUser?.uid === uid && online && health.profileVerified && today === getDateKey()
);
const goalStore = useHydrationGoals({
  uid, session, date: today, profile: health.profile, verified: goalDataVerified,
  sessionCurrent: () => sessionVersion.current === session && previousAuthUid.current === uid,
});
const canReview = goalStore.ready && reviewKey !== null;
const recommendation = restoreGoal({
  profile: health.profile, date: today, fingerprint: goalStore.fingerprint,
  settings: goalStore.settings, snapshot: goalStore.records[today],
  verified: canReview, paused: reviewPaused,
});
const dailyGoal = recommendation.goalType === "wellnessTarget" &&
  recommendation.goalStatus === "active" ? recommendation.goalMl : null;
const dailyGoals = useMemo(() => {
  if (!online || sync.fromCache || sync.pending || !goalStore.recordsVerified) return {};
  const history = historicalGoals(goalStore.records, today);
  return dailyGoal === null ? history : { ...history, [today]: dailyGoal };
}, [online, sync.fromCache, sync.pending, goalStore.recordsVerified, goalStore.records, today, dailyGoal]);
const reminderEligible = dailyGoal !== null;
const reminders = readReminderSettings(goalStore.settings?.reminders);
const canConfigureReminders = goalStore.preferencesReady;
const draftAutomatic = getAutomaticGoal({
  profile: health.profile,
  review: { key: goalForm.key, answers: goalForm.answers, reviewedAt: "preview" },
  reviewKey, date: today, dataVerified: canReview,
});
const customRange = draftAutomatic.goalStatus === "active" ? getCustomGoalRange(draftAutomatic.suggestedGoalMl) : null;
  // ======================================
  // TODAY'S CALCULATIONS
  // ======================================

  const todayLogs = useMemo(() => {
    return logs
      .filter((log) => log.date === today)
      .sort((a, b) => b.time.localeCompare(a.time));
  }, [logs, today]);

  const waterIntake = todayLogs
    .filter((log) => log.beverageType === "water")
    .reduce((total, log) => total + log.amountMl, 0);

  const otherIntake = todayLogs
    .filter((log) => log.beverageType !== "water")
    .reduce((total, log) => total + log.amountMl, 0);

  const totalIntake = waterIntake + otherIntake;

  const hydrationProgress = calculateHydrationProgress(
    !online || sync.fromCache || sync.pending || logsLoading || logsError ? null : totalIntake, recommendation
  );
  const remainingIntake = hydrationProgress.remainingMl;
  const progress = hydrationProgress.progressPercent === null
    ? null : Math.floor(hydrationProgress.progressPercent);
  const fillPercentage = hydrationProgress.fillPercent ?? 0;
  const goalAchieved = hydrationProgress.goalAchieved === true && !sync.fromCache && !sync.pending;
  const guidance = buildHydrationGuidance({
    health, date: today, online, goal: recommendation, goalAchieved,
  });

  // ======================================
  // PROGRESS ANALYTICS
  // ======================================

  const recordsReady = Boolean(uid && !authLoading && !authError && !logsLoading &&
    !logsError && online && !sync.fromCache && !sync.pending &&
    previousAuthUid.current === uid && auth.currentUser?.uid === uid && today === getDateKey());
  const goalsReady = recordsReady && goalStore.recordsVerified;
  const analytics = useMemo(() => buildHydrationAnalytics({
    logs, goals: dailyGoals, beverages: BEVERAGES, today, period,
    recordsVerified: recordsReady, goalsVerified: goalsReady,
  }), [logs, dailyGoals, today, period, recordsReady, goalsReady]);
  const weeklyAnalytics = useMemo(() => period === 7 ? analytics : buildHydrationAnalytics({
    logs, goals: dailyGoals, beverages: BEVERAGES, today, period: 7,
    recordsVerified: recordsReady, goalsVerified: goalsReady,
  }), [analytics, logs, dailyGoals, today, period, recordsReady, goalsReady]);
  const streak = analytics?.streak ?? null;

  // ======================================
  // HISTORY
  // ======================================

  const historyGroups = useMemo(() => {
    const groups = {};

    logs
      .filter(
        (log) =>
          !historyDate || log.date === historyDate
      )
      .forEach((log) => {
        if (!groups[log.date]) {
          groups[log.date] = [];
        }

        groups[log.date].push(log);
      });

    return Object.entries(groups)
      .sort(([dateA], [dateB]) =>
        dateB.localeCompare(dateA)
      )
      .map(([date, entries]) => ({
        date,
        entries: entries.sort((a, b) =>
          b.time.localeCompare(a.time)
        ),
        total: entries.reduce(
          (sum, log) => sum + log.amountMl,
          0
        ),
        goal: dailyGoals[date] ?? null,
      }));
  }, [logs, historyDate, dailyGoals]);

  // ======================================
  // MESSAGES
  // ======================================

  function clearMessages() {
    setError("");
    setSuccess("");
    setFormError("");
  }

  // ======================================
  // QUICK ADD WATER
  // ======================================

  // ======================================
// QUICK ADD WATER - FIREBASE
// ======================================

async function quickAddWater(amount) {
  // Verify authentication and database readiness.
  if (
    !uid ||
    auth.currentUser?.uid !== uid ||
    authLoading ||
    logsLoading ||
    logsError ||
    drinkWriteLock.current
  ) {
    return;
  }

  clearMessages();

  // Validate quick-add quantity.
  if (!QUICK_AMOUNTS.includes(amount)) {
    setError("Select a valid water quantity.");
    return;
  }

  // Prevent accidental rapid submissions, even after a fast Firebase write.
  const clickTime = performance.now();
  if (clickTime - lastQuickAddAt.current < 2000) return;

  // Prevent repeated submissions while saving.
  const token = beginWrite("quick", amount);
  if (!token) return;
  lastQuickAddAt.current = clickTime;

  try {
    // Use one date object for consistent timestamps.
    const now = new Date();

    const date = getDateKey(now);

    const time = getCurrentTime(now);

    // Reference the user's hydration collection.
    const hydrationLogsRef = collection(
      db,
      "users",
      uid,
      "hydrationLogs"
    );

    // Generate a unique Firestore document ID.
    const drinkRef = doc(hydrationLogsRef);

    // Prepare the hydration record.
    const newLog = {
      beverageType: "water",
      beverageName: "Water",
      amountMl: amount,
      date: date,
      time: time,
      consumedAt: Timestamp.fromDate(now),
      notes: "",
      source: "quickAdd",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    // Save the record in Firebase.
    await setDoc(drinkRef, newLog);

    if (isCurrentWrite(token)) {
      setSuccess(`${amount} ml of water added.`);
    }
  } catch (firestoreError) {
    console.error(
      "Quick-add water error:",
      firestoreError
    );

    if (isCurrentWrite(token)) {
      setError(
        firebaseMessage(firestoreError, "Unable to save water intake. Please try again.")
      );
    }
  } finally {
    finishWrite(token);
  }
}

  // ======================================
  // ADD DRINK MODAL
  // ======================================

function openAddDrink() {
  if (
    !uid ||
    auth.currentUser?.uid !== uid ||
    logsLoading ||
    logsError ||
    drinkWriteLock.current
  ) {
    return;
  }

  clearMessages();

  setEditingId(null);
  setForm(createEmptyForm());
  openModal("drink");
}

// ======================================
// EDIT DRINK MODAL
// ======================================

function openEditDrink(log) {
  if (
    !uid ||
    auth.currentUser?.uid !== uid ||
    authLoading ||
    logsLoading ||
    logsError ||
    drinkWriteLock.current
  ) {
    return;
  }

  clearMessages();

  // Verify that the selected record exists.
  if (!log?.id || !logs.some(
    (item) => item.id === log.id
  )) {
    setError("Drink record could not be found.");
    return;
  }

  // Store the existing document ID.
  setEditingId(log.id);

  // Populate the form with existing values.
  setForm({
    beverageType: log.beverageType,
    amountMl: String(log.amountMl),
    date: log.date,
    time: log.time,
    notes: log.notes || "",
  });

  openModal("drink");
}

// ======================================
// SAVE CUSTOM DRINK - FIREBASE
// ======================================

async function saveDrink(event) {
  event.preventDefault();

  // Verify authentication and database readiness.
  if (
    !uid ||
    auth.currentUser?.uid !== uid ||
    authLoading ||
    logsLoading ||
    logsError ||
    drinkWriteLock.current
  ) {
    return;
  }

  clearMessages();
  // Validate all drink inputs.
  const validation = validateDrinkInput(form);
  if (!validation.valid) {
    setFormError(validation.error);
    return;
  }
  const { beverage, amount, consumedAt, notes } = validation;

  // Prevent overlapping submissions.
const token = beginWrite(editingId ? "update" : "add", editingId);
  if (!token) return;

try {
  const hydrationLogsRef = collection(
    db,
    "users",
    uid,
    "hydrationLogs"
  );

  // Common fields for adding and editing.
  const drinkData = {
    beverageType: beverage.id,
    beverageName: beverage.name,
    amountMl: amount,
    date: form.date,
    time: form.time,
    consumedAt: Timestamp.fromDate(consumedAt),
    notes: notes,
    updatedAt: serverTimestamp(),
  };

  if (editingId) {
    // Verify that the existing record is available.
    const existingLog = logs.find(
      (log) => log.id === editingId
    );

    if (!existingLog) {
      setFormError(
        "This drink record no longer exists."
      );
      return;
    }

    // Reference the existing Firebase document.
    const drinkRef = doc(
      hydrationLogsRef,
      editingId
    );

    // Update the existing document.
    if (existingLog.date === form.date && existingLog.time === form.time && existingLog.consumedAt) {
      drinkData.consumedAt = existingLog.consumedAt;
    }
    await updateDoc(drinkRef, drinkData);

    if (isCurrentWrite(token)) {
      setSuccess(
        "Drink record updated successfully."
      );
    }
  } else {
    // Generate a new document ID.
    const drinkRef = doc(hydrationLogsRef);

    // Save a new custom drink.
    await setDoc(drinkRef, {
      ...drinkData,
      source: "custom",
      createdAt: serverTimestamp(),
    });

    if (isCurrentWrite(token)) {
      setSuccess(
        `${amount} ml of ${beverage.name} added successfully.`
      );
    }
  }

  // Close the modal after a successful save.
  if (isCurrentWrite(token)) {
    setModal(null);
    setEditingId(null);
    setFormError("");
  }
} catch (firestoreError) {
  console.error(
    "Drink saving error:",
    firestoreError
  );

  if (isCurrentWrite(token)) {
    setFormError(
      firebaseMessage(firestoreError, editingId
        ? "Unable to update the drink. Please try again."
        : "Unable to save the drink. Please try again.")
    );
  }
} finally {
  finishWrite(token);
}
}
  // ======================================
  // DELETE DRINK
  // ======================================

// ======================================
// DELETE DRINK - FIREBASE
// ======================================

async function deleteDrink(id) {
  // Verify authentication and database readiness.
  if (
    !uid ||
    auth.currentUser?.uid !== uid ||
    authLoading ||
    logsLoading ||
    logsError ||
    drinkWriteLock.current
  ) {
    return;
  }

  clearMessages();

  // Verify that the selected record exists.
  const selectedLog = logs.find(
    (log) => log.id === id
  );

  if (!selectedLog) {
    setError("Drink record could not be found.");
    return;
  }

  // Ask for confirmation before deleting.
  const confirmed = window.confirm(
    `Are you sure you want to delete the ${selectedLog.amountMl} ml ${selectedLog.beverageName} record? This action cannot be undone.`
  );

  if (!confirmed) {
    return;
  }

  // Prevent overlapping submissions.
  const token = beginWrite("delete", id);
  if (!token) return;

  try {
    // Reference the existing Firebase document.
    const drinkRef = doc(
      db,
      "users",
      uid,
      "hydrationLogs",
      id
    );

    // Permanently delete the selected document.
    await deleteDoc(drinkRef);

    if (isCurrentWrite(token)) {
      setSuccess(
        "Drink record deleted successfully."
      );
    }
  } catch (firestoreError) {
    console.error(
      "Drink deletion error:",
      firestoreError
    );

    if (isCurrentWrite(token)) {
      setError(
        firebaseMessage(firestoreError, "Unable to delete the drink. Please try again.")
      );
    }
  } finally {
    finishWrite(token);
  }
}

  // ======================================
  // GOAL SETTINGS
  // ======================================

  function openGoalSettings() {
    if (drinkWriteLock.current || !canReview) return;
    clearMessages();
    setGoalForm({ key: reviewKey, ...savedForm(goalStore.settings) });
    openModal("goal");
  }

  async function changeSafetyAnswer(key, value) {
    if (drinkWriteLock.current || !canReview || goalForm.key !== reviewKey) return;
    if (goalForm.answers[key] === value) return;
    setGoalForm(previous => ({
      ...previous,
      answers: { ...previous.answers, [key]: value },
    }));
    const pausePersisted = setHydrationReviewPaused(uid, today, true);
    setFormError(pausePersisted ? "" :
      "Browser storage is unavailable. The goal is paused in this tab; confirm your answers before leaving or refreshing.");
    // Invalidate an already-confirmed review, even if the user later cancels.
    if (!dailyGoal) return;
    const token = beginWrite("goal");
    if (!token) {
      setFormError("Could not save the pause. Reconfirm your current safety answers when connected.");
      return;
    }
    try {
      const result = await goalStore.pauseGoal(goalForm);
      if (isCurrentWrite(token)) setGoalForm(previous => ({ ...previous, revision: result.revision }));
    } catch (error) {
      if (isCurrentWrite(token)) setFormError("Goal paused on this page, but the server pause failed. Reopen Goal Settings and confirm your current answers. " + error.message);
    } finally {
      finishWrite(token);
    }
  }

  async function saveGoal(event) {
    event.preventDefault();
    if (drinkWriteLock.current) return;
    setFormError("");
    if (!canReview || goalForm.key !== reviewKey || getDateKey() !== today) {
      setFormError("Health information or date changed. Close and reopen Goal Settings.");
      return;
    }
    const token = beginWrite("goal");
    if (!token) return;
    try {
      const result = await goalStore.saveGoal(goalForm);
      if (isCurrentWrite(token)) {
        setHydrationReviewPaused(uid, today, false);
        setSuccess(result.goal.goalStatus === "active"
          ? "Goal settings and today's goal saved successfully."
          : "Safety answers saved. No active wellness goal is assigned.");
        setModal(null);
      }
    } catch (error) {
      if (isCurrentWrite(token)) setFormError(error.code ? firebaseMessage(error, "Unable to save goal settings.") : error.message);
    } finally {
      finishWrite(token);
    }
  }

  // ======================================
  // REMINDER SETTINGS
  // ======================================

  function openReminderSettings() {
    if (drinkWriteLock.current || !canConfigureReminders) return;
    clearMessages();
    setReminderForm({ ...reminders });
    openModal("reminder");
  }

  async function saveReminderSettings(event) {
    event.preventDefault();
    if (drinkWriteLock.current) return;
    setFormError("");
    let values = { ...reminderForm, interval: Number(reminderForm.interval) };
    if (!validSchedule(values) && !values.enabled) {
      values = { ...reminders, enabled: false, revision: reminderForm.revision };
    }
    if (!validSchedule(values)) {
      setFormError("Select a valid interval and an end time later than the start time.");
      return;
    }
    const token = beginWrite("reminder");
    if (!token) return;
    try {
      await goalStore.saveReminders(values);
      if (isCurrentWrite(token)) {
        setSuccess("Reminder settings saved to Firebase.");
        setModal(null);
      }
    } catch (error) {
      if (isCurrentWrite(token)) setFormError(error.code ? firebaseMessage(error, "Unable to save reminders.") : error.message);
    } finally {
      finishWrite(token);
    }
  }

  // ======================================
  // HYDRATION INSIGHTS
  // ======================================

  const insights = useMemo(() => {
    if (!weeklyAnalytics) return buildRecordedHabitInsights(null);
    const messages = [];
    if (goalAchieved) {
      messages.push({
        icon: "\u2713",
        title: "Recorded goal reached",
        text: "Today's recorded beverage goal is reached. No additional target is assigned.",
      });
    } else if (progress !== null && totalIntake > 0) {
      messages.push({
        icon: "\u2139",
        title: "Today's progress",
        text: "You have recorded " + progress + "% of today's active goal.",
      });
    }
    if (totalIntake > 0) {
      messages.push({
        icon: "\uD83D\uDCA7",
        title: "Today's beverage balance",
        text: "You have recorded " + waterIntake + " ml of plain water and " + otherIntake + " ml of other beverages.",
      });
    }
    return [...messages, ...buildRecordedHabitInsights(weeklyAnalytics)];
  }, [weeklyAnalytics, totalIntake, goalAchieved, progress, waterIntake, otherIntake]);

  // ======================================
  // DRINK RECORD COMPONENT
  // ======================================

  function renderDrinkRecord(log) {
    const beverage = getBeverage(log.beverageType);

    return (
      <div className="hy-log-item" key={log.id}>
        <div className="hy-log-icon">
          {beverage.icon}
        </div>

        <div className="hy-log-info">
          <h4>{beverage.name}</h4>

          <p>{formatTime(log.time)}</p>

          {log.notes && (
            <p className="hy-log-notes">
              {log.notes}
            </p>
          )}
        </div>

        <strong className="hy-log-amount">
          {log.amountMl.toLocaleString()} ml
        </strong>

        <div className="hy-log-actions">
          <button
  type="button"
  className="hy-edit-btn"
  disabled={savingDrink}
  onClick={() => openEditDrink(log)}
  aria-label={`Edit ${beverage.name} record`}
>
  ✏️
</button>

          <button
  type="button"
  className="hy-delete-btn"
  disabled={writesBlocked}
  onClick={() => deleteDrink(log.id)}
  aria-label={`Delete ${beverage.name} record`}
>
  {operation?.kind === "delete" && operation.id === log.id ? "Deleting..." : "🗑️"}
</button>
        </div>
      </div>
    );
  }

  // ======================================
// AUTHENTICATION LOADING
// ======================================

if (authLoading) {
  return (
    <div className="hy-page">
      <main className="hy-main">
        <section className="hy-section-card">
          <div
            className="hy-empty-state"
            role="status"
          >
            <span>💧</span>

            <h3>Loading Hydration Tracker...</h3>

            <p>
              Please wait while we verify your account.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

// ======================================
// AUTHENTICATION ERROR
// ======================================

if (authError) {
  return (
    <div className="hy-page">
      <main className="hy-main">
        <section className="hy-section-card">
          <div className="hy-error" role="alert">
            {authError}
          </div>

          <button
            type="button"
            className="hy-primary-btn"
            onClick={() =>
              navigate("/login", {
                replace: true,
              })
            }
          >
            Back to Login
          </button>
        </section>
      </main>
    </div>
  );
}

// ======================================
// PROTECT HYDRATION PAGE
// ======================================

if (!uid || previousAuthUid.current !== uid || auth.currentUser?.uid !== uid) {
  return null;
}

// ======================================
// FIRESTORE LOADING
// ======================================

if (logsLoading) {
  return (
    <div className="hy-page">
      <main className="hy-main">
        <section className="hy-section-card">
          <div
            className="hy-empty-state"
            role="status"
          >
            <span>💧</span>

            <h3>Loading Hydration Records...</h3>

            <p>
              {online ? "Please wait while we retrieve your hydration records." : "You are offline. Reconnect to retrieve your hydration records."}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

// ======================================
// FIRESTORE ERROR
// ======================================

if (logsError) {
  return (
    <div className="hy-page">
      <main className="hy-main">
        <section className="hy-section-card">
          <div className="hy-error" role="alert">
            {logsError}
          </div>

          <div className="hy-modal-actions">
            <button
              type="button"
              className="hy-outline-btn"
              onClick={() => navigate("/dashboard")}
            >
              Back to Dashboard
            </button>

            <button
              type="button"
              className="hy-primary-btn"
              onClick={() => window.location.reload()}
            >
              Try Again
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

// ======================================
// MAIN USER INTERFACE
// ======================================

return (
    <div className="hy-page">
      <main className="hy-main" inert={Boolean(modal)}>

        {/* HEADER */}

        <header className="hy-header">
          <div>
            <span className="hy-eyebrow">
              HERWELL · DAILY WELLNESS
            </span>

            <h1>Hydration Tracker</h1>

            <p className="hy-description">
              Track your recorded beverages and build
              consistent hydration habits.
            </p>
          </div>

          <button
            type="button"
            className="hy-back-btn"
            disabled={savingDrink || sync.pending}
            onClick={() => navigate("/dashboard")}
          >
            ← Back to Dashboard
          </button>
        </header>

        <div className="hy-preview-notice">
          Drink records, goal preferences and daily goals are saved in Firebase.
          Confirm current safety answers each new day. Today's confirmed goal is restored
          after refreshing when health information still matches.
          {goalStore.error && <p role="alert">Goal data could not synchronize. Refresh when online.</p>}
        </div>
        {/* STATUS MESSAGES */}
        {(!online || sync.fromCache || sync.pending || savingDrink) && (
          <div className="hy-preview-notice" role="status" aria-live="polite">
            {!online ? "Offline. Records may be incomplete. New writes are paused. " :
              sync.fromCache ? "Waiting for server synchronization. Cached records may be incomplete. " : ""}
            {operation && ({ quick: "Adding water...", add: "Adding drink...", update: "Updating drink...", delete: "Deleting drink...", goal: "Saving goal settings...", reminder: "Saving reminders..." }[operation.kind])}
            {(sync.pending || slowWrite) && " Waiting for Firebase confirmation. Changes may appear before they are saved. Do not submit again or reload until confirmed."}
          </div>
        )}

        {error && (
          <div className="hy-error" role="alert">
            {error}
          </div>
        )}

        {success && (
          <div
            className="hy-success"
            role="status"
          >
            <span>{success}</span>

            <button
              type="button"
              onClick={() => setSuccess("")}
              aria-label="Dismiss message"
            >
              ×
            </button>
          </div>
        )}

        {/* SUMMARY CARDS */}

        <section className="hy-stats">
          <div className="hy-stat-card">
            <span className="hy-stat-icon">🎯</span>

            <div>
              <p>Daily Hydration Goal</p>

              <h2>
                {dailyGoal
                  ? `${dailyGoal.toLocaleString()} ml`
                  : "Not set"}
              </h2>
            </div>
          </div>

          <div className="hy-stat-card">
            <span className="hy-stat-icon">💧</span>

            <div>
              <p>Total Consumed</p>

              <h2>
                {totalIntake.toLocaleString()} ml
              </h2>
            </div>
          </div>

          <div className="hy-stat-card">
            <span className="hy-stat-icon">🥤</span>

            <div>
              <p>Remaining</p>

              <h2>
                {remainingIntake !== null
                  ? `${remainingIntake.toLocaleString()} ml`
                  : "—"}
              </h2>
            </div>
          </div>

          <div className="hy-stat-card">
            <span className="hy-stat-icon">📊</span>

            <div>
              <p>Goal Progress</p>

              <h2>
                {progress !== null
                  ? `${progress}%`
                  : "—"}
              </h2>
            </div>
          </div>
        </section>

        {/* TABS */}

        <nav
          className="hy-tabs"
          aria-label="Hydration sections"
        >
          {[
            ["today", "💧 Today"],
            ["progress", "📊 Progress"],
            ["history", "📅 History"],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={
                activeTab === id
                  ? "hy-tab active"
                  : "hy-tab"
              }
              aria-pressed={activeTab === id}
              onClick={() => setActiveTab(id)}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* ==================================
            TODAY TAB
        ================================== */}

        {activeTab === "today" && (
          <div className="hy-tab-content">

            {/* DAILY HYDRATION */}

            <section className="hy-section-card">
              <div className="hy-section-heading">
                <div>
                  <h2>Today's Hydration</h2>
                  <p>{formatDate(today)}</p>
                </div>

                <button
                  type="button"
                  className="hy-outline-btn"
                  disabled={savingDrink || !canReview}
                  onClick={openGoalSettings}
                >
                  ⚙️ Goal Settings
                </button>
              </div>

              <div className={dailyGoal === null ? "hy-warning" : "hy-preview-notice"} role="status">
                <strong>{dailyGoal !== null ? (recommendation.goalMode === "custom" ? "Custom wellness goal" : "Automatic wellness goal") : "No active goal"}</strong>
                <p>{recommendation.recommendationReason}</p>
                {recommendation.suggestedGoalMl !== null && dailyGoal === null && (
                  <p>Educational age-group reference: {recommendation.suggestedGoalMl.toLocaleString()} ml.
                    This is not an active target.</p>
                )}
                {dailyGoal === null && !canReview && (
                  <p>Check your Personal Details and wait for an online, verified profile.</p>
                )}
                {reviewPaused && (
                  <p>Safety review paused in this browser. Confirm your current answers in Goal Settings before restoring a goal.</p>
                )}
                {dailyGoal === null && canReview && (
                  <p>Review your safety answers in Goal Settings if needed. You can still record drinks without a goal.</p>
                )}
                {dailyGoal !== null && (
                  <p>Counts all recorded beverages. This wellness target is not a medical prescription.</p>
                )}
              </div>

              <div className="hy-hydration-overview">

                {/* ANIMATED WATER GLASS */}

                <div className="hy-glass-container">
                  <div
                    className="hy-glass"
                    role="img"
                    aria-label={
                      progress !== null
                        ? `${progress}% of daily goal recorded`
                        : "No daily goal set"
                    }
                  >
                    <div
                      className="hy-water-fill"
                      style={{
                        height: `${fillPercentage}%`,
                      }}
                    >
                      <div className="hy-wave hy-wave-one" />

                      <div className="hy-wave hy-wave-two" />
                    </div>

                    <div
                      className="hy-glass-markings"
                      aria-hidden="true"
                    >
                      <span>100%</span>
                      <span>75%</span>
                      <span>50%</span>
                      <span>25%</span>
                    </div>

                    <div className="hy-glass-label">
                      <strong>
                        {progress !== null
                          ? `${progress}%`
                          : "—"}
                      </strong>

                      <span>
                        {totalIntake.toLocaleString()} ml
                      </span>
                    </div>
                  </div>

                  <h3>
                    {totalIntake.toLocaleString()} /{" "}
                    {dailyGoal
                      ? dailyGoal.toLocaleString()
                      : "—"}{" "}
                    ml
                  </h3>

                  <p>
                    {goalAchieved
                      ? "Daily recorded goal reached!"
                      : remainingIntake !== null
                      ? `${remainingIntake.toLocaleString()} ml remaining`
                      : "No daily goal set"}
                  </p>
                </div>

                {/* WATER AND BEVERAGE BREAKDOWN */}

                <div className="hy-intake-breakdown">
                  <div className="hy-intake-card">
                    <span>💧</span>

                    <div>
                      <p>Plain Water</p>

                      <h3>
                        {waterIntake.toLocaleString()} ml
                      </h3>
                    </div>
                  </div>

                  <div className="hy-intake-card">
                    <span>🥛</span>

                    <div>
                      <p>Other Beverages</p>

                      <h3>
                        {otherIntake.toLocaleString()} ml
                      </h3>
                    </div>
                  </div>

                  <div className="hy-intake-card">
                    <span>🥤</span>

                    <div>
                      <p>Total Recorded Beverages</p>

                      <h3>
                        {totalIntake.toLocaleString()} ml
                      </h3>
                    </div>
                  </div>

                  <div className="hy-intake-card">
                    <span>🔥</span>

                    <div>
                      <p>Goal Achievement Streak</p>

                      <h3>{streak ? streak.current + (streak.current === 1 ? " day" : " days") : "--"}</h3>
                      <small>{streak?.through
                        ? "Through " + formatDate(streak.through)
                        : streak ? "No current consecutive recorded goal days." : "Available with verified goal and drink records."}</small>
                      {streak && <small>Longest recorded streak: {streak.longest} days</small>}
                    </div>
                  </div>
                </div>
              </div>

              {/* PROGRESS BAR */}

              <div className="hy-progress-track">
                <div
                  className="hy-progress-fill"
                  style={{
                    width: `${fillPercentage}%`,
                  }}
                />
              </div>

              {goalAchieved && (
                <div className="hy-goal-achieved">
                  🎉 You have reached today's recorded
                  beverage goal.
                </div>
              )}
            </section>

            {/* QUICK ADD WATER */}

            <section className="hy-section-card">
              <div className="hy-section-heading">
                <div>
                  <h2>Quick Add Water</h2>

                  <p>
                    Select the amount you have already
                    consumed.
                  </p>
                </div>
              </div>

              <div className="hy-quick-grid">
                {QUICK_AMOUNTS.map((amount) => (
                  <button
  key={amount}
  type="button"
  className="hy-quick-card"
  disabled={writesBlocked}
  aria-busy={operation?.kind === "quick" && operation.id === amount}
  onClick={() =>
    quickAddWater(amount)
  }
>
                    <span className="hy-quick-icon">
                      {amount <= 250 ? "🥛" : "💧"}
                    </span>

                    <strong>{amount} ml</strong>

                    <span>
  {operation?.kind === "quick" && operation.id === amount ? "Adding..." : "+ Add Water"}
</span>
                  </button>
                ))}
              </div>

              <button
  type="button"
  className="hy-primary-btn hy-full-btn"
  disabled={savingDrink}
  onClick={openAddDrink}
>
  + Add Custom Drink
</button>
            </section>

            {/* SUPPORTED BEVERAGES */}

            <section className="hy-section-card">
              <div className="hy-section-heading">
                <div>
                  <h2>Track Other Beverages</h2>

                  <p>
                    Record supported non-alcoholic
                    beverages.
                  </p>
                </div>
              </div>

              <div className="hy-beverage-grid">
                {BEVERAGES.filter(
                  (beverage) => beverage.id !== "water"
                ).map((beverage) => (
<button
  type="button"
  className="hy-beverage-card"
  key={beverage.id}
  disabled={savingDrink}
  onClick={() => {
    if (drinkWriteLock.current) return;

    clearMessages();

    setEditingId(null);

    setForm({
      ...createEmptyForm(),
      beverageType: beverage.id,
    });

    openModal("drink");
  }}
>
                    <span>{beverage.icon}</span>

                    <strong>{beverage.name}</strong>
                  </button>
                ))}
              </div>
            </section>

            {/* HYDRATION INSIGHTS */}

            <section className="hy-section-card">
              <div className="hy-section-heading">
                <div>
                  <h2>Hydration Insights</h2>

                  <p>
                    Understand your recorded drinking
                    habits.
                  </p>
                </div>
              </div>

              <div className="hy-insight-grid">
                {insights.map((insight) => (
                  <div
                    className="hy-insight-card"
                    key={insight.title}
                  >
                    <span>{insight.icon}</span>

                    <div>
                      <h3>{insight.title}</h3>
                      <p>{insight.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* PERSONALIZED GUIDANCE */}

            <section className="hy-section-card">
              <div className="hy-section-heading">
                <div>
                  <h2>Wellness Guidance</h2>
                  <p role="status">
                    {health.loading ? "Connecting health information..." :
                      health.error ? "Some health information could not be loaded." :
                      !health.synchronized || !online ? "Waiting for verified health information." :
                      !health.profileVerified ? "Personal Details document is missing." :
                      "Health information connected."}
                  </p>
                  {health.profileVerified && online && <p>{healthAge === null ? "Valid date of birth required." : "Age: " + healthAge + " years"}</p>}
                  <p>Today's activity and menstrual records inform tips, not goal increases.</p>
                </div>
              </div>
              <div className="hy-guidance-grid">
                <article className="hy-guidance-card">
                  <span aria-hidden="true">&#129496;</span>
                  <h3>Activity and Hydration</h3>
                  <p><strong>{guidance.activity.summary}</strong></p>
                  {guidance.activity.records && (
                    <small>
                      Yoga: {guidance.activity.records.yogaMinutes} min | Exercise: {guidance.activity.records.exerciseMinutes} min
                      <br />
                      Total completed: {guidance.activity.records.totalMinutes} min
                    </small>
                  )}
                  {guidance.eligible && <p>{guidance.activity.tip}</p>}
                  <button type="button" className="hy-outline-btn"
                    disabled={savingDrink || sync.pending}
                    onClick={() => navigate("/activity")}>
                    Open Activity
                  </button>
                </article>

                <article className="hy-guidance-card">
                  <span aria-hidden="true">&#127800;</span>
                  <h3>Menstrual Wellness</h3>
                  <p><strong>{guidance.menstrual.summary}</strong></p>
                  {guidance.menstrual.records && (
                    <small>
                      Flow: {guidance.menstrual.records.flow || "Not recorded"}
                      <br />
                      Pain: {guidance.menstrual.records.pain || "Not recorded"}
                    </small>
                  )}
                  {guidance.eligible && <p>{guidance.menstrual.tip}</p>}
                  {guidance.menstrual.note && (
                    <p role="status">{guidance.menstrual.note}</p>
                  )}
                  <button type="button" className="hy-outline-btn"
                    disabled={savingDrink || sync.pending}
                    onClick={() => navigate("/menstrual-health")}>
                    Open Menstrual Health
                  </button>
                </article>
              </div>
              {!guidance.eligible && (
                <div className="hy-warning">
                  Goal-based suggestions are paused until a current, eligible wellness goal is verified.
                  Follow existing fluid restrictions and healthcare guidance. Drink logging remains available.
                </div>
              )}
            </section>

            {/* REMINDER SETTINGS */}

            <section className="hy-section-card">
              <div className="hy-section-heading">
                <div>
                  <h2>Hydration Reminders</h2>

                  <p>
                    Customize your reminder preferences.
                  </p>
                </div>

                <button
                  type="button"
                  className="hy-outline-btn"
                  disabled={savingDrink || !canConfigureReminders}
                  onClick={openReminderSettings}
                >
                  ⚙️ Configure
                </button>
              </div>

              <div className="hy-reminder-summary">
                <span className="hy-reminder-icon">
                  🔔
                </span>

                <div>
                  <h3>
                    {!reminders.enabled ? "Reminders Disabled" :
                      !reminderEligible || goalAchieved || sync.fromCache || sync.pending ? "Reminders Paused" : "Reminders Enabled"}
                  </h3>
                  {reminders.enabled ? (
                    <p>Every {reminders.interval} minutes from {formatTime(reminders.startTime)} to {formatTime(reminders.endTime)}</p>
                  ) : <p>Configure your preferred reminder schedule.</p>}
                  <small>
                    {reminders.enabled && !reminderEligible
                      ? "Paused until today's wellness goal is verified."
                      : reminders.enabled && goalAchieved
                        ? "Paused because today's recorded goal is reached."
                        : "In-app reminders appear on signed-in pages while HerWell is visible."}
                  </small>
                </div>
              </div>
            </section>

            {/* TODAY'S HISTORY */}

            <section className="hy-section-card">
              <div className="hy-section-heading">
                <div>
                  <h2>Today's Intake History</h2>

                  <p>
                    {todayLogs.length} drink
                    {todayLogs.length === 1 ? "" : "s"}{" "}
                    recorded
                  </p>
                </div>
              </div>

              {todayLogs.length === 0 ? (
                <div className="hy-empty-state">
                  <span>💧</span>

                  <h3>No drinks recorded yet</h3>

                  <p>
                    Add your first drink using the
                    quick-add or custom drink options.
                  </p>
                </div>
              ) : (
                <div className="hy-log-list">
                  {todayLogs.map(renderDrinkRecord)}
                </div>
              )}
            </section>
          </div>
        )}

        {/* ==================================
            PROGRESS TAB
        ================================== */}

        {activeTab === "progress" && !analytics && (
          <div className="hy-tab-content">
            <section className="hy-section-card">
              <div className="hy-warning" role="status">
                Waiting for verified drink records. Analytics will update after synchronization.
              </div>
            </section>
          </div>
        )}
        {activeTab === "progress" && analytics && (
          <div className="hy-tab-content">
            <section className="hy-section-card">
              <div className="hy-section-heading">
                <div>
                  <h2>Hydration Analytics</h2>

                  <p>
                    Understand your hydration patterns.
                  </p>
                </div>

                <select
                  className="hy-period-select"
                  aria-label="Analytics period"
                  value={period}
                  onChange={(event) =>
                    setPeriod(Number(event.target.value))
                  }
                >
                  <option value={7}>Last 7 Days</option>
                  <option value={30}>Last 30 Days</option>
                </select>
              </div>

              {/* ANALYTICS SUMMARY */}

              <div className="hy-analytics-grid">
                <div className="hy-analytics-card">
                  <span>💧</span>
                  <p>Total Intake</p>

                  <h3>
                    {(analytics.total / 1000).toFixed(2)} L
                  </h3>
                </div>

                <div className="hy-analytics-card">
                  <span>📊</span>
                  <p>Average on Recorded Days</p>

                  <h3>
                    {analytics.average === null ? "--" : analytics.average.toLocaleString() + " ml"}
                  </h3>
                </div>

                <div className="hy-analytics-card">
                  <span>📅</span>
                  <p>Recorded Days</p>

                  <h3>
                    {analytics.recordedDays}/{period}
                  </h3>
                </div>

                <div className="hy-analytics-card">
                  <span>🎯</span>
                  <p>Past Recorded Goal Days Reached</p>

                  <h3>
                    {analytics.goalDays > 0
                      ? `${analytics.achievedDays}/${analytics.goalDays}`
                      : "—"}
                  </h3>
                </div>

                <div className="hy-analytics-card">
                  <span>📈</span>
                  <p>Past Goal Achievement Rate</p>

                  <h3>
                    {analytics.achievementRate !== null
                      ? `${analytics.achievementRate}%`
                      : "—"}
                  </h3>
                </div>

                <div className="hy-analytics-card">
                  <span>🔥</span>
                  <p>Current Streak (All History)</p>
                  <h3>{streak ? streak.current + (streak.current === 1 ? " day" : " days") : "--"}</h3>
                  {streak && <p>Longest: {streak.longest} days</p>}
                  {streak?.through && <p>Through {formatDate(streak.through)}</p>}
                </div>
              </div>
              <p className="hy-footnote">
                Intake totals include today when recorded. Goal rate compares past days with valid drink records and a confirmed goal.
                Today is not included in the rate. Streaks use consecutive calendar days across all saved history, including today if reached.
                An unrecorded day or a day without a confirmed goal breaks the recorded streak. Streaks do not measure health.
              </p>
              {!analytics.goalsVerified && <p className="hy-warning">Waiting for verified goals. Drink totals remain available.</p>}
              {analytics.invalidRecords > 0 && <p className="hy-warning">Some drink records are invalid and were excluded. Affected dates are not used for averages, goal comparisons or streaks.</p>}
            </section>

            {/* DAILY INTAKE CHART */}

            <section className="hy-section-card">
              <div className="hy-section-heading">
                <div>
                  <h2>Daily Intake vs Goal</h2>

                  <p>Last {period} days</p>
                </div>
              </div>

              <div className="hy-chart-legend">
                <span>
                  <i className="hy-legend-water" />
                  Recorded Intake
                </span>

                <span>
                  <i className="hy-legend-goal" />
                  Daily Goal
                </span>
              </div>

              <div className="hy-chart">
                {analytics.days.map((day) => (
                  <div
                    className="hy-chart-row"
                    key={day.date}
                  >
                    <span className="hy-chart-date">
                      {new Date(
                        `${day.date}T12:00:00`
                      ).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                      })}
                    </span>

                    <div className="hy-chart-bars">
                      <div className="hy-chart-track">
                        <div
                          className="hy-chart-intake"
                          style={{
                            width: `${
                              (day.intake /
                                analytics.chartMaximum) *
                              100
                            }%`,
                          }}
                        />
                      </div>

                      {day.goal !== null && (
                        <div className="hy-chart-track">
                          <div
                            className="hy-chart-goal"
                            style={{
                              width: `${
                                (day.goal /
                                  analytics.chartMaximum) *
                                100
                              }%`,
                            }}
                          />
                        </div>
                      )}
                    </div>

                    <div className="hy-chart-value hy-chart-detail">
                      <strong>{day.hasRecords ? day.intake.toLocaleString() + " ml" : "No logs"}</strong>
                      <small>{!analytics.goalsVerified ? "Goal syncing" : day.goal === null ? "No saved goal" : "Goal " + day.goal.toLocaleString() + " ml"}</small>
                      {day.invalid && <small>Incomplete records</small>}
                      {!day.invalid && day.achieved && <small>Reached</small>}
                    </div>
                  </div>
                ))}
              </div>

              <p className="hy-footnote">
                Days without records do not confirm that no fluids were consumed. Each comparison uses that day's saved active goal (not today's goal). Today's chart may be incomplete.
              </p>
            </section>

            {/* RECORDED DRINKING TIME PATTERNS */}
            <section className="hy-section-card">
              <div className="hy-section-heading">
                <div>
                  <h2>Recorded Drinking Times</h2>
                  <p>Last {period} days, grouped by recorded local time.</p>
                </div>
              </div>
              {analytics.periodRecordCount === 0 ? (
                <p className="hy-footnote">No valid drink records in this period.</p>
              ) : (
                <div className="hy-time-pattern">
                  {analytics.timeBands.map(band => (
                    <div key={band.label} className="hy-time-pattern-row">
                      <div className="hy-time-pattern-label">
                        <span>{band.label}</span>
                        <strong>{band.count} {band.count === 1 ? "record" : "records"} | {band.amount.toLocaleString()} ml</strong>
                      </div>
                      <div className="hy-progress-track" aria-hidden="true">
                        <div className="hy-progress-fill" style={{ width: (band.count / analytics.periodRecordCount * 100) + "%" }} />
                      </div>
                    </div>
                  ))}
                  <p className="hy-footnote">Bars show share of drink entries, not an ideal drinking schedule.</p>
                </div>
              )}
            </section>

            {/* RECORDED INTAKE TREND */}
            <section className="hy-section-card">
              <div className="hy-section-heading">
                <div>
                  <h2>Recorded Intake Trend</h2>
                  <p>Compares two {period}-day windows ending before today.</p>
                </div>
              </div>
              <div className="hy-breakdown-grid">
                {[
                  ["Recent completed days", analytics.trend.current],
                  ["Previous completed days", analytics.trend.previous],
                ].map(([label, windowData]) => (
                  <div className="hy-breakdown-card hy-trend-card" key={label}>
                    <h3>{label}</h3>
                    <p>{formatDate(windowData.from)} - {formatDate(windowData.to)}</p>
                    <strong>{windowData.average === null ? "--" : windowData.average.toLocaleString() + " ml"}</strong>
                    <p>Average on {windowData.recordedDays}/{period} usable recorded days</p>
                  </div>
                ))}
              </div>
              <p className="hy-footnote">
                {analytics.trend.comparable
                  ? analytics.trend.differenceMl === 0
                    ? "The rounded recorded daily averages are the same."
                    : "The recent recorded daily average is " + Math.abs(analytics.trend.differenceMl).toLocaleString() +
                      " ml " + (analytics.trend.differenceMl > 0 ? "higher" : "lower") + " than the previous window."
                  : "Not enough usable recorded days for a comparison. At least " + analytics.trend.minimumDays + " days in each window are required."}
                {" "}This is a description of recorded intake, not a hydration assessment or a reason to change your goal.
              </p>
            </section>

            {/* WATER VS OTHER BEVERAGES */}

            <section className="hy-section-card">
              <div className="hy-section-heading">
                <div>
                  <h2>Recorded Beverage Breakdown</h2>

                  <p>Last {period} days</p>
                </div>
              </div>

              <div className="hy-breakdown-grid">
                <div className="hy-breakdown-card">
                  <span>💧</span>
                  <h3>Plain Water</h3>

                  <strong>
                    {analytics.water.toLocaleString()} ml
                  </strong>

                  <p>
                    {analytics.total > 0
                      ? Math.round(
                          (analytics.water /
                            analytics.total) *
                            100
                        )
                      : 0}
                    % of recorded intake
                  </p>
                </div>

                <div className="hy-breakdown-card">
                  <span>🥛</span>
                  <h3>Other Beverages</h3>

                  <strong>
                    {analytics.other.toLocaleString()} ml
                  </strong>

                  <p>
                    {analytics.total > 0
                      ? Math.round(
                          (analytics.other /
                            analytics.total) *
                            100
                        )
                      : 0}
                    % of recorded intake
                  </p>
                </div>
              </div>
            </section>

            {/* BEVERAGE BREAKDOWN */}

            <section className="hy-section-card">
              <div className="hy-section-heading">
                <div>
                  <h2>Beverage Breakdown</h2>

                  <p>
                    See which drinks you have recorded.
                  </p>
                </div>
              </div>

              {analytics.breakdown.length === 0 ? (
                <div className="hy-empty-state">
                  <span>📊</span>
                  <h3>No beverage data available</h3>
                  <p>
                    Record drinks to view your beverage
                    breakdown.
                  </p>
                </div>
              ) : (
                <div className="hy-beverage-chart">
                  {analytics.breakdown.map((item) => {
                    const percentage =
                      analytics.total > 0
                        ? (item.amount /
                            analytics.total) *
                          100
                        : 0;

                    return (
                      <div
                        className="hy-beverage-chart-row"
                        key={item.id}
                      >
                        <div className="hy-beverage-chart-label">
                          <span>
                            {item.icon} {item.name}
                          </span>

                          <strong>
                            {item.amount.toLocaleString()} ml
                          </strong>
                        </div>

                        <div className="hy-progress-track">
                          <div
                            className="hy-progress-fill"
                            style={{
                              width: `${percentage}%`,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        )}

        {/* ==================================
            HISTORY TAB
        ================================== */}

        {activeTab === "history" && (
          <div className="hy-tab-content">
            <section className="hy-section-card">
              <div className="hy-section-heading">
                <div>
                  <h2>Hydration History</h2>

                  <p>
                    View and manage your drink records.
                  </p>
                </div>

                <button
  type="button"
  className="hy-primary-btn"
  disabled={savingDrink}
  onClick={openAddDrink}
>
  + Add Drink
</button>
              </div>

              <div className="hy-history-filter">
                <label htmlFor="hy-history-date">
                  Filter by Date
                </label>

                <input
                  id="hy-history-date"
                  type="date"
                  max={today}
                  value={historyDate}
                  onChange={(event) =>
                    setHistoryDate(event.target.value)
                  }
                />

                <button
                  type="button"
                  className="hy-outline-btn"
                  onClick={() => setHistoryDate("")}
                >
                  Show All
                </button>
              </div>

              {historyGroups.length === 0 ? (
                <div className="hy-empty-state">
                  <span>📅</span>

                  <h3>No hydration records found</h3>

                  <p>
                    Add a drink or select a different
                    date.
                  </p>
                </div>
              ) : (
                <div className="hy-history-list">
                  {historyGroups.map((group) => (
                    <article
                      className="hy-history-card"
                      key={group.date}
                    >
                      <div className="hy-history-heading">
                        <div>
                          <h3>
                            {formatDate(group.date)}
                          </h3>

                          <p>
                            {group.entries.length} drink
                            {group.entries.length === 1
                              ? ""
                              : "s"}
                          </p>
                        </div>

                        <strong>
                          {group.total.toLocaleString()} ml
                        </strong>
                      </div>

                      {group.goal !== null && (
                        <div className="hy-history-goal">
                          Saved daily goal:{" "}
                          {group.goal.toLocaleString()} ml
                          {" · "}
                          {Math.round(
                            (group.total / group.goal) *
                              100
                          )}
                          %
                        </div>
                      )}

                      <div className="hy-log-list">
                        {group.entries.map(
                          renderDrinkRecord
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        {/* HEALTH DISCLAIMER */}

        <footer className="hy-footer">
          <p>
            HerWell provides general wellness tracking,
            not medical diagnosis or treatment. Recorded
            beverage intake does not directly measure
            hydration status. Follow professional advice
            if you have prescribed fluid restrictions or
            special health requirements.
          </p>
        </footer>
      </main>

      {/* ====================================
          ADD / EDIT DRINK MODAL
      ==================================== */}

      {modal === "drink" && (
        <div
          className="hy-overlay"
          onClick={closeModal}
        >
          <section
            className="hy-modal"
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="hy-drink-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="hy-modal-heading">
              <h2 id="hy-drink-title">
                {editingId ? "Edit Drink" : "Add Drink"}
              </h2>

              <button
                type="button"
                className="hy-close-btn"
                disabled={savingDrink}
                onClick={closeModal}
                aria-label="Close dialog"
              >
                ×
              </button>
            </div>

            <form
              className="hy-form"
              onSubmit={saveDrink}
            >
              {(writesBlocked || savingDrink) && (
                <div className="hy-warning" role="status">
                  {savingDrink ? "Waiting for Firebase confirmation. Keep this page open." : "Saving is paused until the connection is synchronized."}
                </div>
              )}
              {formError && (
                <div className="hy-error" role="alert">
                  {formError}
                </div>
              )}

              <div className="hy-form-group">
                <label htmlFor="hy-beverage">
                  Beverage Type
                </label>

                <select
                  id="hy-beverage"
                  disabled={savingDrink}
                  value={form.beverageType}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      beverageType: event.target.value,
                    })
                  }
                  required
                >
                  {BEVERAGES.map((beverage) => (
                    <option
                      key={beverage.id}
                      value={beverage.id}
                    >
                      {beverage.icon} {beverage.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="hy-form-group">
                <label htmlFor="hy-amount">
                  Amount Consumed (ml)
                </label>

                <input
                  id="hy-amount"
                  disabled={savingDrink}
                  type="number"
                  min={MIN_DRINK_AMOUNT}
                  max={MAX_DRINK_AMOUNT}
                  step="1"
                  placeholder="Enter quantity in ml"
                  value={form.amountMl}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      amountMl: event.target.value,
                    })
                  }
                  required
                />
              </div>

<div className="hy-form-quick">
  {QUICK_AMOUNTS.map((amount) => (
    <button
      type="button"
      key={amount}
      disabled={savingDrink}
      className={
                      Number(form.amountMl) === amount
                        ? "hy-amount-btn selected"
                        : "hy-amount-btn"
                    }
                    onClick={() =>
                      setForm({
                        ...form,
                        amountMl: String(amount),
                      })
                    }
                  >
                    {amount} ml
                  </button>
                ))}
              </div>

              <div className="hy-form-row">
                <div className="hy-form-group">
                  <label htmlFor="hy-date">
                    Date
                  </label>

                  <input
                    id="hy-date"
                    disabled={savingDrink}
                    type="date"
                    max={today}
                    value={form.date}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        date: event.target.value,
                      })
                    }
                    required
                  />
                </div>

                <div className="hy-form-group">
                  <label htmlFor="hy-time">
                    Time
                  </label>

                  <input
                    id="hy-time"
                    disabled={savingDrink}
                    type="time"
                    value={form.time}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        time: event.target.value,
                      })
                    }
                    required
                  />
                </div>
              </div>

              <div className="hy-form-group">
                <label htmlFor="hy-notes">
                  Notes (Optional)
                </label>

                <textarea
                  id="hy-notes"
                  disabled={savingDrink}
                  rows="3"
                  maxLength={MAX_NOTES_LENGTH}
                  placeholder="Example: After breakfast"
                  value={form.notes}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      notes: event.target.value,
                    })
                  }
                />
              </div>

              <div className="hy-modal-actions">
                <button
                  type="button"
                  className="hy-outline-btn"
                  disabled={savingDrink}
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="hy-primary-btn"
                  disabled={writesBlocked}
                  aria-busy={savingDrink}
                >
                  {savingDrink ? (editingId ? "Updating..." : "Adding...") : editingId ? "Save Changes" : "Add Drink"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      {/* ====================================
          GOAL SETTINGS MODAL
      ==================================== */}

      {modal === "goal" && (
        <div
          className="hy-overlay"
          onClick={closeModal}
        >
          <section
            className="hy-modal"
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="hy-goal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="hy-modal-heading">
              <h2 id="hy-goal-title">
                Hydration Goal Settings
              </h2>

              <button
  type="button"
  className="hy-close-btn"
  disabled={savingDrink}
  onClick={closeModal}
  aria-label="Close dialog"
>
  ×
</button>
            </div>

            <form
              className="hy-form"
              onSubmit={saveGoal}
            >
              {formError && (
                <div className="hy-error" role="alert">
                  {formError}
                </div>
              )}

              <div className="hy-suggested-goal">
                <p>Personalized hydration goal</p>
                <small>
                  Review your safety answers,
                  then choose automatic or custom.
                </small>
              </div>

              {SAFETY_QUESTIONS.map(({ key, label }) => (
                <div className="hy-form-group" key={key}>
                  <label htmlFor={`hy-safety-${key}`}>{label}</label>
                  <select
                    id={`hy-safety-${key}`}
                    disabled={savingDrink || !canReview}
                    value={goalForm.answers[key]}
                    onChange={(event) => changeSafetyAnswer(key, event.target.value)}
                  >
                    <option value="unknown">Not sure / prefer not to answer</option>
                    <option value="no">No</option>
                    <option value="yes">Yes</option>
                  </select>
                </div>
              ))}

              <div className="hy-form-group">

                <label htmlFor="hy-goal-mode">
                  Daily Goal Mode
                </label>

                <select
                  id="hy-goal-mode"
                  disabled={savingDrink || !canReview}
                  value={
                    goalForm.mode || "automatic"
                  }
                  onChange={event => {
                    setGoalForm(previous => ({
                      ...previous,
                      mode: event.target.value,
                    }));

                    setFormError("");
                  }}
                >
                  <option value="automatic">
                    Automatic suggested goal
                  </option>

                  <option
                    value="custom"
                    disabled={!customRange}
                  >
                    Custom daily goal
                  </option>
                </select>

                {customRange ? (
                  <small>
                    Suggested goal:{" "}
                    {draftAutomatic.suggestedGoalMl
                      .toLocaleString()} ml
                  </small>
                ) : (
                  <small>
                    Custom goals require eligible,
                    verified health information
                    and current safety answers.
                  </small>
                )}

              </div>

              {goalForm.mode === "custom" && (
                <div className="hy-form-group">

                  <label htmlFor="hy-custom-goal">
                    Custom Daily Goal (ml)
                  </label>

                  <input
                    id="hy-custom-goal"
                    type="text"
                    inputMode="numeric"
                    disabled={!customRange || savingDrink || !canReview}
                    placeholder="Enter whole-number amount"
                    value={goalForm.amount || ""}
                    onChange={event => {
                      setGoalForm(previous => ({
                        ...previous,
                        amount: event.target.value,
                      }));

                      setFormError("");
                    }}
                  />

                  {customRange ? (
                    <small>
                      Application range:{" "}
                      {customRange.min}{" to "}{customRange.max} ml.
                      Not a medical safety range.
                    </small>
                  ) : (
                    <small>
                      No custom target can be
                      assigned with the current
                      safety answers.
                    </small>
                  )}

                </div>
              )}

              <div className="hy-warning">
                Answer truthfully. If information is uncertain or a fluid restriction applies,
                HerWell may not assign a goal. A change to any answer pauses the previous goal
                until you confirm again. Confirmed answers are saved privately in your account. Cancel discards unconfirmed answers.
              </div>

              {(!canReview || goalForm.key !== reviewKey) && (
                <p role="status">Health information or the date changed. Close and reopen Goal Settings after verification.</p>
              )}

              <div className="hy-modal-actions">
  <button
    type="button"
    className="hy-outline-btn"
    disabled={savingDrink}
    onClick={closeModal}
  >
    Cancel
  </button>

  <button
    type="submit"
    className="hy-primary-btn"
    disabled={savingDrink || !canReview || goalForm.key !== reviewKey}
    aria-busy={savingDrink}
  >
    {savingDrink ? "Saving..." : "Confirm & Save Goal"}
  </button>
</div>
            </form>
          </section>
        </div>
      )}

      {/* ====================================
          REMINDER SETTINGS MODAL
      ==================================== */}

      {modal === "reminder" && (
        <div
          className="hy-overlay"
          onClick={closeModal}
        >
          <section
            className="hy-modal"
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="hy-reminder-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="hy-modal-heading">
              <h2 id="hy-reminder-title">
                Reminder Settings
              </h2>

              <button
                type="button"
                className="hy-close-btn"
                disabled={savingDrink}
                onClick={closeModal}
                aria-label="Close dialog"
              >
                ×
              </button>
            </div>

            <form
              className="hy-form"
              onSubmit={saveReminderSettings}
            >
              {formError && (
                <div className="hy-error" role="alert">
                  {formError}
                </div>
              )}

              <label className="hy-checkbox-card">
                <input
                  type="checkbox"
                  checked={reminderForm.enabled}
                  disabled={savingDrink || !canConfigureReminders}
                  onChange={(event) =>
                    setReminderForm({
                      ...reminderForm,
                      enabled: event.target.checked,
                    })
                  }
                />

                <div>
                  <strong>Enable Hydration Reminders</strong>

                  <p>
                    Configure your preferred schedule.
                  </p>
                </div>
              </label>

              {reminderForm.enabled && (
                <>
                  <div className="hy-form-group">
                    <label htmlFor="hy-interval">
                      Reminder Interval
                    </label>

                    <select
                      id="hy-interval"
                      disabled={savingDrink}
                      value={reminderForm.interval}
                      onChange={(event) =>
                        setReminderForm({
                          ...reminderForm,
                          interval: Number(
                            event.target.value
                          ),
                        })
                      }
                    >
                      <option value={30}>
                        Every 30 Minutes
                      </option>

                      <option value={60}>
                        Every 1 Hour
                      </option>

                      <option value={90}>
                        Every 1.5 Hours
                      </option>

                      <option value={120}>
                        Every 2 Hours
                      </option>

                      <option value={180}>
                        Every 3 Hours
                      </option>
                    </select>
                  </div>

                  <div className="hy-form-row">
                    <div className="hy-form-group">
                      <label htmlFor="hy-start-time">
                        Start Time
                      </label>

                      <input
                        id="hy-start-time"
                        disabled={savingDrink}
                        type="time"
                        value={reminderForm.startTime}
                        onChange={(event) =>
                          setReminderForm({
                            ...reminderForm,
                            startTime: event.target.value,
                          })
                        }
                        required
                      />
                    </div>

                    <div className="hy-form-group">
                      <label htmlFor="hy-end-time">
                        End Time
                      </label>

                      <input
                        id="hy-end-time"
                        disabled={savingDrink}
                        type="time"
                        value={reminderForm.endTime}
                        onChange={(event) =>
                          setReminderForm({
                            ...reminderForm,
                            endTime: event.target.value,
                          })
                        }
                        required
                      />
                    </div>
                  </div>
                </>
              )}

              <div className="hy-warning">
                Your schedule is saved in Firebase. Alerts appear while HerWell is open and visible; they pause without a verified active goal or after the recorded goal is reached. Closed-tab notifications are not supported.
              </div>

              <div className="hy-modal-actions">
                <button
                  type="button"
                  className="hy-outline-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="hy-primary-btn"
                  disabled={savingDrink || !canConfigureReminders}
                >
                  {savingDrink ? "Saving..." : "Save Settings"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}

