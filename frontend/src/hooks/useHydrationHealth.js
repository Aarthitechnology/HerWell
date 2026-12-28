import { useEffect, useState } from "react";
import { collection, doc, onSnapshot, query, where } from "firebase/firestore";
import { auth, db } from "../services/firebase";

const KEYS = ["profile", "activityLogs", "routine", "activityPreferences", "periods", "menstrualDailyLog"];
export default function useHydrationHealth(uid, date, session) {
  const [state, setState] = useState(null);
  useEffect(() => {
    if (!uid || auth.currentUser?.uid !== uid) return;
    let active = true;
    const unsubscribers = [];
    const current = () => active && auth.currentUser?.uid === uid;
    setState({ uid, date, session, sources: {} });
    function update(key, value) {
      if (!current()) return;
      setState(previous => {
        if (!previous || previous.uid !== uid || previous.date !== date || previous.session !== session) return previous;
        return { ...previous, sources: { ...previous.sources, [key]: value } };
      });
    }
    function listen(key, ref, isCollection = false) {
      try {
        unsubscribers.push(onSnapshot(ref, { includeMetadataChanges: true }, snapshot => {
          let data = isCollection ? snapshot.docs.map(item => ({ ...item.data(), id: item.id })) : snapshot.exists() ? snapshot.data() : null;
          // Keep only the fields needed for today's guidance, not personal notes.
          if (key === "menstrualDailyLog" && data) {
            data = { date: data.date, flow: data.flow, pain: data.pain };
          }
          update(key, { data, verified: !snapshot.metadata.fromCache && !snapshot.metadata.hasPendingWrites, error: false });
        }, () => update(key, { data: null, verified: false, error: true })));
      } catch {
        update(key, { data: null, verified: false, error: true });
      }
    }
    listen("profile", doc(db, "users", uid));
    listen("activityLogs", query(collection(db, "users", uid, "wellnessActivityLogs"), where("date", "==", date)), true);
    listen("routine", doc(db, "users", uid, "wellnessDailyRoutines", date));
    listen("activityPreferences", doc(db, "users", uid, "wellnessPreferences", "activity"));
    listen("periods", collection(db, "users", uid, "menstrualPeriods"), true);
    listen("menstrualDailyLog", doc(db, "users", uid, "menstrualDailyLogs", date));
    return () => { active = false; unsubscribers.forEach(unsubscribe => unsubscribe()); };
  }, [uid, date, session]);
  const sources = uid && state?.uid === uid && state.date === date && state.session === session && auth.currentUser?.uid === uid ? state.sources : {};
  const verified = key => sources[key]?.verified === true && !sources[key]?.error;
  return {
    profile: sources.profile?.data ?? null,
    activityLogs: sources.activityLogs?.data ?? [],
    routine: sources.routine?.data ?? null,
    activityPreferences: sources.activityPreferences?.data ?? null,
    periods: sources.periods?.data ?? [],
    menstrualDailyLog: sources.menstrualDailyLog?.data ?? null,
    activityVerified: ["activityLogs", "routine", "activityPreferences"].every(verified),
    menstrualVerified: ["periods", "menstrualDailyLog"].every(verified),
    profileVerified: verified("profile") && !!sources.profile?.data,
    contextVerified: KEYS.slice(1).every(verified),
    loading: KEYS.some(key => !sources[key]),
    error: KEYS.some(key => sources[key]?.error),
    synchronized: KEYS.every(verified),
  };
}
