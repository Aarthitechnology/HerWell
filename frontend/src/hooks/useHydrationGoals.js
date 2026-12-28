import { useEffect, useRef, useState } from "react";
import { collection, doc, onSnapshot, runTransaction, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../services/firebase";
import { readReminderSettings, validSchedule } from "../services/hydrationReminder";
import { ALGORITHM_VERSION, SAFETY_VERSION } from "../services/hydrationRecommendation";
import { localDateKey, profileKey, profileFingerprint, prepareGoal, goalSnapshot, pendingGoal } from "../services/hydrationGoalPersistence";

export default function useHydrationGoals({ uid, session, date, profile, verified, sessionCurrent }) {
  const scope = uid ? uid + ":" + session : null;
  const [state, setState] = useState(null);
  const [hash, setHash] = useState(null);
  const [initError, setInitError] = useState(null);
  const initializing = useRef(null);
  const key = profileKey(uid, profile);

  const current = () => Boolean(uid && auth.currentUser?.uid === uid &&
    sessionCurrent() && navigator.onLine && localDateKey() === date);

  useEffect(() => {
    if (!uid || auth.currentUser?.uid !== uid) return;
    let active = true;
    const update = (name, value) => {
      if (!active || auth.currentUser?.uid !== uid) return;
      setState(old => ({ ...(old?.scope === scope ? old : { scope }), [name]: value }));
    };
    const listen = (name, ref, many) => onSnapshot(ref, { includeMetadataChanges: true }, snap => {
      const data = many ? Object.fromEntries(snap.docs.map(d => [d.id, d.data()])) :
        snap.exists() ? snap.data() : null;
      update(name, { data, verified: !snap.metadata.fromCache && !snap.metadata.hasPendingWrites });
    }, () => update(name, { data: null, verified: false, error: true }));
    const a = listen("prefs", doc(db, "users", uid, "wellnessPreferences", "hydration"), false);
    const b = listen("days", collection(db, "users", uid, "hydrationDailyGoals"), true);
    return () => { active = false; a(); b(); };
  }, [scope, uid]);

  useEffect(() => {
    let active = true;
    if (key) profileFingerprint(key).then(value => {
      if (active) setHash({ key, value });
    }).catch(() => {
      if (active) setHash({ key, value: null });
    });
    return () => { active = false; };
  }, [key]);

  const fingerprint = key && hash?.key === key ? hash.value : null;
  const data = state?.scope === scope ? state : null;
  const settings = data?.prefs?.data ?? null;
  const records = data?.days?.data ?? {};
  const recordsVerified = Boolean(data?.days?.verified && auth.currentUser?.uid === uid);
  const ready = Boolean(verified && fingerprint && data?.prefs?.verified && recordsVerified && current());
  const exists = Boolean(records[date]);
  const attempt = scope + ":" + date;
  const error = data?.prefs?.error || data?.days?.error ||
    (key && hash?.key === key && !hash.value) || initError === attempt;

  // Initialize only today's document. A transaction prevents duplicate or overwritten goals.
  useEffect(() => {
    if (!ready || exists || initializing.current === attempt) return;
    initializing.current = attempt;
    const ref = doc(db, "users", uid, "hydrationDailyGoals", date);
    runTransaction(db, async tx => {
      const snap = await tx.get(ref);
      if (!current()) throw Error("Session or date changed.");
      if (!snap.exists()) tx.set(ref, {
        ...pendingGoal(date), createdAt: serverTimestamp(), updatedAt: serverTimestamp(),
      });
    }).then(() => {
      if (current()) setInitError(null);
    }).catch(() => {
      if (current()) setInitError(attempt);
    }).finally(() => {
      if (initializing.current === attempt) initializing.current = null;
    });
  }, [ready, exists, attempt, uid, date]);

  async function write(form, pause = false) {
    if (!ready || !current()) throw Error("Wait for online, verified health and goal information.");
    const result = pause ? null : prepareGoal(profile, date, form);
    const revision = globalThis.crypto.randomUUID();
    const prefs = doc(db, "users", uid, "wellnessPreferences", "hydration");
    const day = doc(db, "users", uid, "hydrationDailyGoals", date);
    await runTransaction(db, async tx => {
      const [p, s, d] = await Promise.all([tx.get(doc(db, "users", uid)), tx.get(prefs), tx.get(day)]);
      if (!current() || profileKey(uid, p.data()) !== key ||
          (s.data()?.revision ?? null) !== form.revision) {
        throw Error("Health information, date or goal settings changed. Close and reopen Goal Settings.");
      }
      const timestamps = { updatedAt: serverTimestamp(), ...(!s.exists() ? { createdAt: serverTimestamp() } : {}) };
      tx.set(prefs, pause ? {
        revision, reviewDate: null, reviewedAt: null, ...timestamps,
      } : {
        revision, mode: form.mode, customGoalMl: result.customGoalMl,
        answers: form.answers, reviewDate: date, profileFingerprint: fingerprint,
        algorithmVersion: ALGORITHM_VERSION, safetyVersion: SAFETY_VERSION,
        reviewedAt: serverTimestamp(), ...timestamps,
      }, { merge: true });
      tx.set(day, {
        ...(pause ? pendingGoal(date, revision) : goalSnapshot(date, revision, result.goal)),
        updatedAt: serverTimestamp(), ...(!d.exists() ? { createdAt: serverTimestamp() } : {}),
      }, { merge: true });
    });
    setInitError(null);
    return { revision, goal: result?.goal };
  }

  const preferencesReady = Boolean(data?.prefs?.verified && current());

  async function saveReminders(form) {
    if (!preferencesReady || !current()) throw Error("Wait for online, synchronized preferences.");
    if (!validSchedule(form)) throw Error("Select a valid interval and an end time later than the start.");
    const ref = doc(db, "users", uid, "wellnessPreferences", "hydration");
    const reminders = {
      enabled: form.enabled, interval: form.interval,
      startTime: form.startTime, endTime: form.endTime,
      revision: globalThis.crypto.randomUUID(),
    };
    await runTransaction(db, async tx => {
      const snap = await tx.get(ref);
      if (!current() || readReminderSettings(snap.data()?.reminders).revision !== form.revision) {
        throw Error("Reminder settings or the date changed. Close and reopen Reminder Settings.");
      }
      tx.set(ref, {
        reminders, updatedAt: serverTimestamp(), ...(!snap.exists() ? { createdAt: serverTimestamp() } : {}),
      }, { merge: true });
    });
  }

  return {
    settings, records, fingerprint, ready, recordsVerified, error, preferencesReady, saveReminders,
    saveGoal: form => write(form),
    pauseGoal: form => write(form, true),
  };
}
