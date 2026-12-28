import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { collection, doc, onSnapshot, query, where, runTransaction, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../services/firebase";
import { localDateKey, profileKey, profileFingerprint, restoreGoal } from "../services/hydrationGoalPersistence";
import { readReminderSettings, dueReminderSlot, canClaimReminder, reminderIntake, reminderEligible } from "../services/hydrationReminder";
import "./HydrationReminderHost.css";

export default function HydrationReminderHost() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const routeAllowed = !["/", "/login", "/signup"].includes(pathname);
  const [account, setAccount] = useState({ uid: null, version: 0 });
  const [clock, setClock] = useState(Date.now);
  const [state, setState] = useState(null);
  const [hash, setHash] = useState(null);
  const [notice, setNotice] = useState(null);
  const [hold, setHold] = useState(null);
  const attempted = useRef(null);
  const mounted = useRef(false);
  const live = useRef(null);
  const uid = account.uid;
  const date = localDateKey(new Date(clock));
  const scope = uid && routeAllowed ? uid + ":" + account.version + ":" + date : null;

  useEffect(() => {
    mounted.current = true;
    const stop = onAuthStateChanged(auth, user => {
      setAccount(old => old.uid === (user?.uid ?? null) ? old :
        { uid: user?.uid ?? null, version: old.version + 1 });
    }, () => setAccount(old => ({ uid: null, version: old.version + 1 })));
    const tick = () => setClock(Date.now());
    const timer = window.setInterval(tick, 5000);
    const safety = e => {
      const value = e.detail;
      if (value?.uid === auth.currentUser?.uid) {
        // Suspend locally during safety edits, even before the saved review is invalidated.
        setHold(value.pending ? { uid: value.uid, date: value.date } : null);
        if (value.pending) setNotice(null);
      }
    };
    window.addEventListener("focus", tick);
    window.addEventListener("online", tick);
    window.addEventListener("offline", tick);
    document.addEventListener("visibilitychange", tick);
    window.addEventListener("herwell:hydration-safety", safety);
    return () => {
      mounted.current = false; stop(); window.clearInterval(timer);
      window.removeEventListener("focus", tick);
      window.removeEventListener("online", tick);
      window.removeEventListener("offline", tick);
      document.removeEventListener("visibilitychange", tick);
      window.removeEventListener("herwell:hydration-safety", safety);
    };
  }, []);

  useEffect(() => {
    if (!scope || auth.currentUser?.uid !== uid) {
      setState(null);
      return;
    }
    let active = true;
    const update = (name, value) => {
      if (active && auth.currentUser?.uid === uid) {
        setState(old => ({ ...(old?.scope === scope ? old : { scope }), [name]: value }));
      }
    };
    const listen = (name, ref, many = false) => onSnapshot(ref, { includeMetadataChanges: true }, snap => {
      update(name, {
        data: many ? snap.docs.map(d => d.data()) : snap.exists() ? snap.data() : null,
        verified: !snap.metadata.fromCache && !snap.metadata.hasPendingWrites,
      });
    }, () => update(name, { data: null, verified: false }));
    const stops = [
      listen("profile", doc(db, "users", uid)),
      listen("prefs", doc(db, "users", uid, "wellnessPreferences", "hydration")),
      listen("goal", doc(db, "users", uid, "hydrationDailyGoals", date)),
      listen("logs", query(collection(db, "users", uid, "hydrationLogs"), where("date", "==", date)), true),
    ];
    return () => { active = false; stops.forEach(stop => stop()); };
  }, [uid, scope, date]);

  const data = scope && state?.scope === scope ? state : null;
  const profile = data?.profile?.data;
  const settings = data?.prefs?.data;
  const key = profileKey(uid, profile);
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
  const schedule = readReminderSettings(settings?.reminders);
  const visible = document.visibilityState === "visible";
  const paused = hold?.uid === uid && hold?.date === date;
  const verified = Boolean(scope && fingerprint && ["profile", "prefs", "goal", "logs"].every(k => data?.[k]?.verified)
    && navigator.onLine && auth.currentUser?.uid === uid && visible && !paused && date === localDateKey());
  const goal = restoreGoal({ profile, date, fingerprint, settings, snapshot: data?.goal?.data, verified, paused });
  const total = reminderIntake(data?.logs?.data);
  const eligible = reminderEligible(goal, total, verified) && schedule.enabled && !!schedule.revision;
  const slot = eligible ? dueReminderSlot(schedule, new Date(clock)) : null;
  const revision = settings?.revision ?? null;
  const scheduleRevision = schedule.revision;

  useEffect(() => {
    live.current = { scope, date, uid, key, fingerprint, eligible, slot, revision, scheduleRevision, total };
  }, [scope, date, uid, key, fingerprint, eligible, slot, revision, scheduleRevision, total]);

  useEffect(() => {
    if (!eligible || slot === null || !scope) return;
    const attempt = scope + ":" + slot;
    if (attempted.current === attempt) return;
    attempted.current = attempt;
    const current = () => {
      const x = live.current;
      return mounted.current && x?.scope === scope && x.eligible && x.slot === slot &&
        x.revision === revision && x.scheduleRevision === scheduleRevision &&
        localDateKey() === date && auth.currentUser?.uid === uid &&
        navigator.onLine && document.visibilityState === "visible";
    };
    const claim = doc(db, "users", uid, "hydrationReminderState", date);
    runTransaction(db, async tx => {
      const [p, s, g, c] = await Promise.all([
        tx.get(doc(db, "users", uid)),
        tx.get(doc(db, "users", uid, "wellnessPreferences", "hydration")),
        tx.get(doc(db, "users", uid, "hydrationDailyGoals", date)),
        tx.get(claim),
      ]);
      if (!current()) return false;
      const x = live.current;
      const saved = s.data();
      const savedSchedule = readReminderSettings(saved?.reminders);
      if (profileKey(uid, p.data()) !== x.key || saved?.revision !== revision ||
          savedSchedule.revision !== scheduleRevision || dueReminderSlot(savedSchedule) !== slot) return false;
      const confirmed = restoreGoal({
        profile: p.data(), date, fingerprint: x.fingerprint, settings: saved, snapshot: g.data(), verified: true,
      });
      if (!reminderEligible(confirmed, x.total, true) || !canClaimReminder(c.data()?.lastSlot, slot)) return false;
      tx.set(claim, { date, lastSlot: slot, lastClaimedAt: serverTimestamp() }, { merge: true });
      return true;
    }).then(won => {
      if (won && current()) setNotice({ scope, revision, scheduleRevision, until: Date.now() + 60000 });
    }).catch(() => {
      // Do not replay a reminder if delivery could not be verified.
    });
  }, [eligible, slot, scope, date, uid, revision, scheduleRevision]);

  useEffect(() => {
    if (!eligible) setNotice(null);
  }, [eligible]);

  if (!notice || !eligible || notice.scope !== scope || notice.revision !== revision ||
      notice.scheduleRevision !== scheduleRevision || clock >= notice.until) return null;

  return (
    <aside className="herwell-reminder-toast" role="status" aria-live="polite">
      <div className="herwell-reminder-toast-content">
        <strong>Hydration check-in</strong>
        <p>Review your recorded drinks and follow your own fluid needs and healthcare guidance.</p>
        <button type="button" onClick={() => { setNotice(null); navigate("/hydration"); }}>Open Hydration</button>
      </div>
      <button className="herwell-reminder-close" type="button" aria-label="Dismiss hydration reminder" onClick={() => setNotice(null)}>x</button>
    </aside>
  );
}
