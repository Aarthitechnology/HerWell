
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";

import {
  collection,
  doc,
  onSnapshot,
  setDoc,
  deleteDoc,
  runTransaction,
  serverTimestamp,
} from "firebase/firestore";

import { auth, db } from "../services/firebase";

import {
  getDateKey,
  getPreviousDate,
  generateDailyRecommendation,
  getRoutineActivities,
  calculateDailyPerformance,
  canProgressToIntermediate,
} from "../services/activityRecommendation";

import "./Activity.css";

// ==========================================
// HELPER FUNCTIONS
// ==========================================

const DEFAULT_PREFERENCES = {
  allowIntermediate: false,
  hasDiscomfort: false,
  excludedActivityIds: [],
};

const FEEDBACK_OPTIONS = [
  {
    value: "easy",
    emoji: "😊",
    label: "Easy",
    description: "The activities felt easy.",
  },
  {
    value: "comfortable",
    emoji: "🙂",
    label: "Comfortable",
    description: "The activities felt manageable.",
  },
  {
    value: "difficult",
    emoji: "😓",
    label: "Difficult",
    description: "The activities felt challenging.",
  },
  {
    value: "discomfort",
    emoji: "😣",
    label: "Pain or discomfort",
    description: "I experienced pain or discomfort.",
  },
];

function safeUrl(value) {
  try {
    const url = new URL(value);

    return url.protocol === "https:"
      ? url.href
      : null;
  } catch {
    return null;
  }
}

function sumMinutes(logs) {
  return logs.reduce(
    (total, log) =>
      total + (Number(log.minutes) || 0),
    0
  );
}

function formatDate(date) {
  return new Date(
    `${date}T12:00:00`
  ).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// ==========================================
// ACTIVITY MEDIA
// ==========================================

function ActivityMedia({ activity }) {
  const [failed, setFailed] = useState(false);

  const image = safeUrl(activity.imageUrl);

  if (image && !failed) {
    return (
      <img
        className="hw-media"
        src={image}
        alt={activity.name}
        loading="lazy"
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <div className="hw-media hw-placeholder">
      {activity.category === "Yoga"
        ? "🧘‍♀️"
        : "🤸‍♀️"}
    </div>
  );
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function Activity() {
  const navigate = useNavigate();

  const [uid, setUid] = useState(null);

  const [today, setToday] = useState(
    getDateKey()
  );

  const [logs, setLogs] = useState([]);
  const [routines, setRoutines] = useState([]);

  const [preferences, setPreferences] =
    useState(DEFAULT_PREFERENCES);

  const [logsReady, setLogsReady] =
    useState(false);

  const [routinesReady, setRoutinesReady] =
    useState(false);

  const [preferencesReady, setPreferencesReady] =
    useState(false);

  const [tab, setTab] = useState("Today");

  const [selected, setSelected] = useState(null);

  const [minutes, setMinutes] = useState("");

  const [feedback, setFeedback] = useState("");

  const [period, setPeriod] = useState(7);

  const [busy, setBusy] = useState(false);

  const [generating, setGenerating] =
    useState(false);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  const [generationAttempt, setGenerationAttempt] =
    useState(0);

  const [generationFailed, setGenerationFailed] =
    useState(false);

  const ready =
    logsReady &&
    routinesReady &&
    preferencesReady;

  // ==========================================
  // AUTHENTICATION
  // ==========================================

  useEffect(() => {
    return onAuthStateChanged(auth, (user) => {
      setUid(user?.uid || null);

      setLogs([]);
      setRoutines([]);

      setPreferences(DEFAULT_PREFERENCES);

      setLogsReady(false);
      setRoutinesReady(false);
      setPreferencesReady(false);

      setSelected(null);
      setFeedback("");
      setError("");
      setSuccess("");
      setGenerationFailed(false);

      if (!user) {
        navigate("/login", {
          replace: true,
        });
      }
    });
  }, [navigate]);

  // ==========================================
  // LOAD FIREBASE ACTIVITY LOGS
  // ==========================================

  useEffect(() => {
    if (!uid) return;

    return onSnapshot(
      collection(
        db,
        "users",
        uid,
        "wellnessActivityLogs"
      ),
      (snapshot) => {
        setLogs(
          snapshot.docs.map((item) => ({
            ...item.data(),
            id: item.id,
          }))
        );

        setLogsReady(true);
      },
      () => {
        setLogsReady(false);
        setError(
          "Unable to load activity records."
        );
      }
    );
  }, [uid]);

  // ==========================================
  // LOAD SAVED DAILY ROUTINES
  // ==========================================

  useEffect(() => {
    if (!uid) return;

    return onSnapshot(
      collection(
        db,
        "users",
        uid,
        "wellnessDailyRoutines"
      ),
      (snapshot) => {
        setRoutines(
          snapshot.docs.map((item) => ({
            ...item.data(),
            id: item.id,
          }))
        );

        setRoutinesReady(true);
      },
      () => {
        setRoutinesReady(false);
        setError(
          "Unable to load daily routines."
        );
      }
    );
  }, [uid]);

  // ==========================================
  // LOAD USER PREFERENCES
  // ==========================================

  useEffect(() => {
    if (!uid) return;

    return onSnapshot(
      doc(
        db,
        "users",
        uid,
        "wellnessPreferences",
        "activity"
      ),
      (snapshot) => {
        setPreferences({
          ...DEFAULT_PREFERENCES,
          ...(snapshot.exists()
            ? snapshot.data()
            : {}),
        });

        setPreferencesReady(true);
      },
      () => {
        setPreferencesReady(false);
        setError(
          "Unable to load activity preferences."
        );
      }
    );
  }, [uid]);

  // ==========================================
  // DETECT NEW DAY
  // ==========================================

  useEffect(() => {
    const timer = setInterval(() => {
      setToday(getDateKey());
    }, 30000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setSelected(null);
    setFeedback("");
    setSuccess("");
    setGenerationFailed(false);
  }, [today]);

  // ==========================================
  // TODAY'S SAVED ROUTINE
  // ==========================================

  const todayRoutine = useMemo(() => {
    return (
      routines.find(
        (routine) => routine.date === today
      ) || null
    );
  }, [routines, today]);

  // ==========================================
  // GENERATE AND SAVE DAILY RECOMMENDATIONS
  // ==========================================

  useEffect(() => {
    if (
      !uid ||
      !ready ||
      todayRoutine ||
      generationFailed
    ) {
      return;
    }

    let cancelled = false;

    async function createRoutine() {
      setGenerating(true);

      try {
        const recommendation =
          generateDailyRecommendation({
            userId: uid,
            routines,
            logs,
            preferences,
            today,
          });

        const routineRef = doc(
          db,
          "users",
          uid,
          "wellnessDailyRoutines",
          today
        );

        await runTransaction(
          db,
          async (transaction) => {
            const existing =
              await transaction.get(routineRef);

            if (!existing.exists()) {
              transaction.set(routineRef, {
                ...recommendation,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
              });
            }
          }
        );
      } catch (err) {
        console.error(err);

        if (!cancelled) {
          setGenerationFailed(true);
          setError(
            "Unable to generate today's routine. Please check your connection and try again."
          );
        }
      } finally {
        if (!cancelled) {
          setGenerating(false);
        }
      }
    }

    createRoutine();

    return () => {
      cancelled = true;
    };
  }, [
    uid,
    ready,
    today,
    todayRoutine,
    routines,
    logs,
    preferences,
    generationAttempt,
    generationFailed,
  ]);

  // ==========================================
  // GET TODAY'S ACTIVITIES
  // ==========================================

  const activities = useMemo(() => {
    return getRoutineActivities(todayRoutine);
  }, [todayRoutine]);

  const todayLogs = useMemo(() => {
    return logs.filter(
      (log) => log.date === today
    );
  }, [logs, today]);

  const performance = useMemo(() => {
    return calculateDailyPerformance(
      todayRoutine,
      logs
    );
  }, [todayRoutine, logs]);

  const intermediateEligible = useMemo(() => {
    return canProgressToIntermediate(
      routines,
      logs,
      today
    );
  }, [routines, logs, today]);

  useEffect(() => {
    setFeedback(todayRoutine?.feedback || "");
  }, [todayRoutine?.date, todayRoutine?.feedback]);

  // ==========================================
  // OPEN ACTIVITY DETAILS
  // ==========================================

  function openActivity(activity) {
    const completed = todayLogs.find(
      (log) => log.activityId === activity.id
    );

    setSelected(activity);

    setMinutes(
      completed
        ? String(completed.minutes)
        : ""
    );

    setError("");
    setSuccess("");
  }

  // ==========================================
  // SAVE COMPLETED ACTIVITY
  // ==========================================

  async function saveActivity() {
    if (
      !uid ||
      !ready ||
      !selected ||
      !todayRoutine ||
      busy ||
activityPaused
    ) {
      return;
    }

    if (
      !todayRoutine.activityIds.includes(
        selected.id
      )
    ) {
      setError(
        "This activity is not part of today's routine."
      );
      return;
    }

    const actualMinutes = Number(minutes);

    if (
      !Number.isInteger(actualMinutes) ||
      actualMinutes < 1 ||
      actualMinutes > 180
    ) {
      setError(
        "Enter actual minutes between 1 and 180."
      );
      return;
    }

    setBusy(true);
    setError("");

    try {
      await setDoc(
        doc(
          db,
          "users",
          uid,
          "wellnessActivityLogs",
          `${today}_${selected.id}`
        ),
        {
          activityId: selected.id,
          name: selected.name,
          category: selected.category,
          difficulty: selected.difficulty,
          date: today,
          minutes: actualMinutes,
          completed: true,
          updatedAt: serverTimestamp(),
        }
      );

      setSuccess(
        "Activity completed successfully!"
      );

      setSelected(null);
    } catch (err) {
      console.error(err);

      setError(
        "Unable to save completed activity."
      );
    } finally {
      setBusy(false);
    }
  }

  // ==========================================
  // REMOVE COMPLETED ACTIVITY
  // ==========================================

  async function removeActivity(log) {
    if (!uid || busy || !ready) return;

    const confirmed = window.confirm(
      `Remove the completion record for ${log.name}?`
    );

    if (!confirmed) return;

    setBusy(true);
    setError("");

    try {
      await deleteDoc(
        doc(
          db,
          "users",
          uid,
          "wellnessActivityLogs",
          log.id
        )
      );

      setSuccess(
        "Activity completion removed."
      );
    } catch (err) {
      console.error(err);

      setError(
        "Unable to remove activity."
      );
    } finally {
      setBusy(false);
    }
  }

  // ==========================================
  // SAVE DAILY FEEDBACK
  // ==========================================

  async function saveFeedback() {
    if (
      !uid ||
      !todayRoutine ||
      !feedback ||
      busy
    ) {
      return;
    }

    if (
      feedback !== "discomfort" &&
      performance.completed === 0
    ) {
      setError(
        "Complete an activity before submitting activity feedback."
      );
      return;
    }

    setBusy(true);
    setError("");

    try {
      await runTransaction(
        db,
        async (transaction) => {
          const routineRef = doc(
            db,
            "users",
            uid,
            "wellnessDailyRoutines",
            today
          );

          const preferenceRef = doc(
            db,
            "users",
            uid,
            "wellnessPreferences",
            "activity"
          );

          const routineSnapshot =
            await transaction.get(routineRef);

          if (!routineSnapshot.exists()) {
            throw new Error(
              "Daily routine not found."
            );
          }

          transaction.update(routineRef, {
            feedback,
            feedbackUpdatedAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });

          if (feedback === "discomfort") {
            transaction.set(
              preferenceRef,
              {
                hasDiscomfort: true,
                updatedAt: serverTimestamp(),
              },
              { merge: true }
            );
          }
        }
      );

      setSuccess(
        feedback === "discomfort"
          ? "Feedback saved. Stop activities and rest until you feel comfortable."
          : "Feedback saved. Tomorrow's routine will use your performance and feedback."
      );
    } catch (err) {
      console.error(err);

      setError(
        "Unable to save your feedback."
      );
    } finally {
      setBusy(false);
    }
  }
async function saveRecoveryFeedback(status) {
  if (
    !uid ||
    !ready ||
    !todayRoutine ||
    busy ||
    !["feelingBetter", "discomfort"].includes(status)
  ) {
    return;
  }

  setBusy(true);
  setError("");
  setSuccess("");

  try {
    await runTransaction(db, async (transaction) => {
      const routineRef = doc(
        db,
        "users",
        uid,
        "wellnessDailyRoutines",
        today
      );

      const preferenceRef = doc(
        db,
        "users",
        uid,
        "wellnessPreferences",
        "activity"
      );

      const routineSnapshot =
        await transaction.get(routineRef);

      if (!routineSnapshot.exists()) {
        throw new Error("Daily routine not found.");
      }

      transaction.update(routineRef, {
        recoveryFeedback: status,
        recoveryFeedbackUpdatedAt: serverTimestamp(),
        pausedForToday: true,
        updatedAt: serverTimestamp(),
      });

      transaction.set(
        preferenceRef,
        {
          hasDiscomfort: status === "discomfort",
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    });

    setSelected(null);

    setSuccess(
      status === "discomfort"
        ? "Recovery feedback saved. Continue resting and seek medical guidance if discomfort persists."
        : "Recovery feedback saved. Your updated preference will be considered for future routines."
    );
  } catch (err) {
    console.error(err);
    setError("Unable to save recovery feedback.");
  } finally {
    setBusy(false);
  }
}
  // ==========================================
  // UPDATE USER PREFERENCES
  // ==========================================

  async function updatePreference(changes) {
    if (!uid || busy || !ready) return;

    setBusy(true);
    setError("");

    try {
      await setDoc(
        doc(
          db,
          "users",
          uid,
          "wellnessPreferences",
          "activity"
        ),
        {
          ...changes,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );

      setSuccess(
        "Preferences saved for future routines."
      );
    } catch (err) {
      console.error(err);

      setError(
        "Unable to save your preferences."
      );
    } finally {
      setBusy(false);
    }
  }

  // ==========================================
  // PROGRESS ANALYTICS
  // ==========================================

  const progressDays = useMemo(() => {
    return Array.from(
      { length: period },
      (_, index) => {
        const date = getPreviousDate(
          today,
          period - 1 - index
        );

        const dailyLogs = logs.filter(
          (log) => log.date === date
        );

        const routine = routines.find(
          (item) => item.date === date
        );

        const dailyPerformance =
          calculateDailyPerformance(
            routine,
            logs
          );

        return {
          date,
          label: new Date(
            `${date}T12:00:00`
          ).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
          }),
          minutes: sumMinutes(dailyLogs),
          completed: dailyLogs.length,
          recommended: dailyPerformance.total,
          completedRecommended:
            dailyPerformance.completed,
          completionRate:
            dailyPerformance.completionRate,
          hasRoutine: Boolean(routine),
        };
      }
    );
  }, [logs, routines, today, period]);

  const rangeStart = getPreviousDate(
    today,
    period - 1
  );

  const rangeLogs = logs.filter(
    (log) =>
      log.date >= rangeStart &&
      log.date <= today
  );

  const totalMinutes = sumMinutes(rangeLogs);

  const yogaMinutes = sumMinutes(
    rangeLogs.filter(
      (log) => log.category === "Yoga"
    )
  );

  const exerciseMinutes = sumMinutes(
    rangeLogs.filter(
      (log) => log.category === "Exercise"
    )
  );

  const activeDays = new Set(
    rangeLogs.map((log) => log.date)
  ).size;

  const totalRecommended = progressDays.reduce(
    (sum, day) => sum + day.recommended,
    0
  );

  const totalCompletedRecommended =
    progressDays.reduce(
      (sum, day) =>
        sum + day.completedRecommended,
      0
    );

  const averageCompletion =
    totalRecommended > 0
      ? Math.round(
          (totalCompletedRecommended /
            totalRecommended) *
            100
        )
      : 0;

  const maxMinutes = Math.max(
    1,
    ...progressDays.map((day) => day.minutes)
  );

  const activityPaused =
  preferences.hasDiscomfort ||
  todayRoutine?.recoveryDay === true ||
  todayRoutine?.pausedForToday === true ||
  todayRoutine?.feedback === "discomfort";

  // ==========================================
  // ACTIVITY CARDS
  // ==========================================

  function renderActivityCards(items) {
    if (!items.length) {
      return (
        <p>No suitable activities for today.</p>
      );
    }

    return (
      <div className="hw-grid">
        {items.map((activity) => {
          const completed = todayLogs.find(
            (log) =>
              log.activityId === activity.id
          );

          return (
            <article
              className={`hw-card ${
                completed ? "hw-completed-card" : ""
              }`}
              key={activity.id}
            >
              <ActivityMedia activity={activity} />

              <div className="hw-card-body">
                <div className="hw-tags">
                  <span>
                    {activity.difficulty}
                  </span>

                  <span>
                    {activity.intensity} intensity
                  </span>
                </div>

                <h3>{activity.name}</h3>

                {activity.sanskritName && (
                  <p className="hw-sanskrit">
                    {activity.sanskritName}
                  </p>
                )}

                <p>
                  {activity.duration} min suggested
                </p>

                <p>
                  {(activity.benefits || [])[0]}
                </p>

                <button
                  className="hw-outline"
                  onClick={() =>
                    openActivity(activity)
                  }
                >
                  View benefits & instructions
                </button>

                <label className="hw-check">
                  <input
                    type="checkbox"
                    checked={Boolean(completed)}
                    disabled={
                      !ready ||
                      busy ||
                      (activityPaused && !completed)
                    }
                    onChange={() =>
                      completed
                        ? removeActivity(completed)
                        : openActivity(activity)
                    }
                  />

                  {completed
                    ? `Completed · ${completed.minutes} min`
                    : "Mark completed"}
                </label>
              </div>
            </article>
          );
        })}
      </div>
    );
  }

  // ==========================================
  // MAIN USER INTERFACE
  // ==========================================

  return (
    <div className="hw-activity">
      <main className="hw-main">

        {/* PAGE HEADER */}

        <header className="hw-header">
          <div>
            <p className="hw-eyebrow">
              HERWELL / WOMEN'S WELLNESS
            </p>

            <h1>Activity & Movement</h1>

            <p className="hw-description">
              Your personalized daily yoga and
              exercise routine for a healthier
              lifestyle.
            </p>
          </div>

          <button
            className="hw-back-btn"
            onClick={() => navigate("/dashboard")}
          >
            ← Back to Dashboard
          </button>
        </header>

        {/* MESSAGES */}

        {error && (
          <div className="hw-error" role="alert">
            {error}
          </div>
        )}

        {success && (
          <div
            className="hw-success"
            role="status"
          >
            {success}
          </div>
        )}

        {!ready && (
          <div className="hw-section-card">
            <p>Loading your wellness records...</p>
          </div>
        )}

        {ready && !todayRoutine && (
          <div className="hw-section-card">
            <p>
              {generationFailed
                ? "Today's routine could not be generated."
                : "Preparing your personalized daily routine..."}
            </p>

            {generationFailed && (
              <button
                className="hw-primary"
                onClick={() => {
                  setError("");
                  setGenerationFailed(false);
                  setGenerationAttempt(
                    (value) => value + 1
                  );
                }}
              >
                Try again
              </button>
            )}
          </div>
        )}

        {ready && todayRoutine && (
          <>
            {/* OVERVIEW */}

            <div className="hw-section-heading">
              <h2>Your Activity Overview</h2>
              <p>{formatDate(today)}</p>
            </div>

            <section className="hw-stats">
              <div>
                <div className="hw-summary-icon">
                  🌱
                </div>

                <p>Current level</p>

                <strong>
                  {todayRoutine.recoveryDay ||
                  activityPaused
                    ? "Recovery"
                    : todayRoutine.level}
                </strong>

                <small>
                  Personalized recommendation level
                </small>
              </div>

              <div>
                <div className="hw-summary-icon">
                  ✓
                </div>

                <p>Today's progress</p>

                <strong>
                  {performance.completed} /{" "}
                  {performance.total}
                </strong>

                <small>
                  Recommended activities completed
                </small>
              </div>

              <div>
                <div className="hw-summary-icon">
                  ⏱
                </div>

                <p>Time spent today</p>

                <strong>
                  {sumMinutes(todayLogs)} min
                </strong>

                <small>
                  Actual recorded activity time
                </small>
              </div>
            </section>

            {/* NAVIGATION TABS */}

            <nav
              className="hw-tabs"
              aria-label="Activity sections"
            >
              {["Today", "Progress", "History"].map(
                (item) => (
                  <button
                    key={item}
                    className={
                      tab === item ? "active" : ""
                    }
                    onClick={() => setTab(item)}
                  >
                    {item}
                  </button>
                )
              )}
            </nav>

            {/* TODAY TAB */}

            {tab === "Today" && (
              <>
                {/* DAILY PROGRESS */}

                <section className="hw-section-card">
                  <div className="hw-progress-heading">
                    <h2>Today's Progress</h2>

                    <strong>
                      {performance.total > 0
                        ? `${performance.completionRate}%`
                        : "Recovery"}
                    </strong>
                  </div>

                  <div className="hw-daily-progress">
                    <div
                      className="hw-daily-progress-fill"
                      style={{
                        width: `${performance.completionRate}%`,
                      }}
                    />
                  </div>

                  <p>
                    {performance.completed} of{" "}
                    {performance.total} recommended
                    activities completed.
                  </p>
                </section>

                {/* RECOMMENDATION REASON */}

                <section className="hw-section-card">
                  <h2>Your Personalized Routine</h2>

                  <div className="hw-recommendation-note">
                    <span>✨</span>

                    <div>
                      <strong>
                        Recommended for you
                      </strong>

                      <p>{todayRoutine.reason}</p>
                    </div>
                  </div>

                  {!todayRoutine.recoveryDay && (
                    <p>
                      Suggested routine time:{" "}
                      <strong>
                        {todayRoutine.suggestedMinutes} min
                      </strong>
                    </p>
                  )}

                  <p>
                    You can complete activities at
                    your own comfortable pace.
                  </p>
                </section>

                {/* RECOVERY MESSAGE */}

                {/* RECOVERY MESSAGE */}

{(todayRoutine.recoveryDay || activityPaused) && (
  <section className="hw-section-card hw-recovery-card">

    <div className="hw-recovery-icon">
      🌿
    </div>

    <h2>Time to Recover</h2>

    <p>
      Give your body time to rest.
      Resume activities only when
      you feel comfortable.
    </p>

    <p>
      If pain or discomfort persists or worsens,
      seek advice from a qualified
      healthcare professional.
    </p>

    <h3>How Are You Feeling Today?</h3>

    <div className="hw-feedback-grid">

      <button
        type="button"
        className={`hw-feedback-option ${
          todayRoutine.recoveryFeedback === "feelingBetter"
            ? "selected"
            : ""
        }`}
        aria-pressed={
          todayRoutine.recoveryFeedback === "feelingBetter"
        }
        disabled={busy}
        onClick={() =>
          saveRecoveryFeedback("feelingBetter")
        }
      >
        <span className="hw-feedback-emoji">
          😊
        </span>

        <strong>Feeling Better</strong>

        <small>
          I feel better and would like
          future gentle routines.
        </small>
      </button>

      <button
        type="button"
        className={`hw-feedback-option ${
          todayRoutine.recoveryFeedback === "discomfort"
            ? "selected"
            : ""
        }`}
        aria-pressed={
          todayRoutine.recoveryFeedback === "discomfort"
        }
        disabled={busy}
        onClick={() =>
          saveRecoveryFeedback("discomfort")
        }
      >
        <span className="hw-feedback-emoji">
          😣
        </span>

        <strong>Still Uncomfortable</strong>

        <small>
          I need more time to rest
          and recover.
        </small>
      </button>

    </div>

    {todayRoutine.recoveryFeedback && (
      <p className="hw-feedback-saved">
        ✓ Recovery feedback saved:{" "}
        {todayRoutine.recoveryFeedback === "feelingBetter"
          ? "Feeling better"
          : "Still uncomfortable"}
      </p>
    )}

    <p className="hw-footnote">
      Today's recovery restrictions remain
      in place. Your feedback will be
      considered for future routines.
    </p>

  </section>
)}

                {/* TODAY'S YOGA */}

                {!todayRoutine.recoveryDay &&
                  !activityPaused && (
                    <>
                      <section className="hw-section-card">
                        <div className="hw-activity-heading">
                          <div>
                            <h2>Today's Yoga</h2>

                            <p>
                              Gentle movement,
                              flexibility and relaxation.
                            </p>
                          </div>

                          <span className="hw-count">
                            {activities.yoga.length} poses
                          </span>
                        </div>

                        {renderActivityCards(
                          activities.yoga
                        )}
                      </section>

                      {/* TODAY'S EXERCISES */}

                      <section className="hw-section-card">
                        <div className="hw-activity-heading">
                          <div>
                            <h2>Today's Exercises</h2>

                            <p>
                              Build strength and
                              everyday movement habits.
                            </p>
                          </div>

                          <span className="hw-count">
                            {activities.exercises.length} exercises
                          </span>
                        </div>

                        {renderActivityCards(
                          activities.exercises
                        )}
                      </section>
                    </>
                  )}

                {/* DAILY FEEDBACK */}

                {!todayRoutine.recoveryDay && !activityPaused && (
                  <section className="hw-section-card">
                    <h2>How Did You Feel Today?</h2>

                    <p>
                      Your feedback helps HerWell
                      personalize tomorrow's routine.
                    </p>

                    <div className="hw-feedback-grid">
                      {FEEDBACK_OPTIONS.map(
                        (option) => (
                          <button
                            key={option.value}
                            type="button"
                            disabled={
                              busy ||
                              todayRoutine.feedback ===
                                "discomfort"
                            }
                            aria-pressed={
                              feedback === option.value
                            }
                            className={`hw-feedback-option ${
                              feedback === option.value
                                ? "selected"
                                : ""
                            }`}
                            onClick={() =>
                              setFeedback(option.value)
                            }
                          >
                            <span className="hw-feedback-emoji">
                              {option.emoji}
                            </span>

                            <strong>
                              {option.label}
                            </strong>

                            <small>
                              {option.description}
                            </small>
                          </button>
                        )
                      )}
                    </div>

                    <button
                      className="hw-primary"
                      disabled={
                        !feedback ||
                        busy ||
                        todayRoutine.feedback ===
                          "discomfort"
                      }
                      onClick={saveFeedback}
                    >
                      {busy
                        ? "Saving..."
                        : "Save Feedback"}
                    </button>

                    {todayRoutine.feedback && (
                      <p className="hw-feedback-saved">
                        ✓ Today's feedback has been saved.
                      </p>
                    )}
                  </section>
                )}

                {/* DIFFICULTY PREFERENCES */}

                <section className="hw-section-card">
                  <h2>Activity Preferences</h2>

                  <p>
                    HerWell gradually adapts your
                    routine based on your consistency
                    and comfort.
                  </p>

                  <label className="hw-check">
                    <input
                      type="checkbox"
                      checked={
                        preferences.allowIntermediate
                      }
                      disabled={
                        busy ||
                        (!intermediateEligible &&
                          !preferences.allowIntermediate)
                      }
                      onChange={(event) =>
                        updatePreference({
                          allowIntermediate:
                            event.target.checked,
                        })
                      }
                    />

                    Allow intermediate activities
                    in future routines
                  </label>

                  {!intermediateEligible && (
                    <p className="hw-footnote">
                      Intermediate recommendations
                      become available after seven
                      days of consistent and
                      comfortable activity.
                    </p>
                  )}

                  <p className="hw-footnote">
                    Preference changes will apply
                    to future recommendations,
                    not today's saved routine.
                  </p>
                </section>
              </>
            )}

            {/* PROGRESS TAB */}

            {tab === "Progress" && (
              <>
                <section className="hw-section-card">
                  <div className="hw-activity-heading">
                    <div>
                      <h2>Activity Progress</h2>

                      <p>
                        Understand your activity
                        consistency over time.
                      </p>
                    </div>

                    <select
                      className="hw-period-select"
                      value={period}
                      onChange={(event) =>
                        setPeriod(
                          Number(event.target.value)
                        )
                      }
                    >
                      <option value={7}>
                        Last 7 days
                      </option>

                      <option value={30}>
                        Last 30 days
                      </option>
                    </select>
                  </div>

                  <div className="hw-stats hw-progress-stats">
                    {[
                      [
                        "Total activity time",
                        `${totalMinutes} min`,
                      ],
                      [
                        "Completed activities",
                        rangeLogs.length,
                      ],
                      [
                        "Active days",
                        `${activeDays} / ${period}`,
                      ],
                      [
                        "Routine completion",
                        totalRecommended > 0
                          ? `${averageCompletion}%`
                          : "—",
                      ],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <p>{label}</p>
                        <strong>{value}</strong>
                      </div>
                    ))}
                  </div>
                </section>

                {/* DAILY MINUTES CHART */}

                <section className="hw-section-card">
                  <h2>Daily Activity Time</h2>

                  <p>
                    Actual minutes recorded each day.
                  </p>

                  <div className="hw-chart">
                    {progressDays.map((day) => (
                      <div
                        className="hw-bar-row"
                        key={day.date}
                      >
                        <span>{day.label}</span>

                        <div className="hw-track">
                          <div
                            style={{
                              width: `${
                                (day.minutes /
                                  maxMinutes) *
                                100
                              }%`,
                            }}
                          />
                        </div>

                        <span>{day.minutes} min</span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* COMPLETION CHART */}

                <section className="hw-section-card">
                  <h2>Daily Completion Rate</h2>

                  <p>
                    Percentage of recommended
                    activities completed.
                  </p>

                  <div className="hw-chart">
                    {progressDays.map((day) => (
                      <div
                        className="hw-bar-row"
                        key={day.date}
                      >
                        <span>{day.label}</span>

                        <div className="hw-track">
                          <div
                            style={{
                              width: `${day.completionRate}%`,
                            }}
                          />
                        </div>

                        <span>
                          {day.recommended > 0
                            ? `${day.completionRate}%`
                            : "—"}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* CATEGORY BREAKDOWN */}

                <section className="hw-section-card">
                  <h2>Activity Breakdown</h2>

                  <div className="hw-breakdown-grid">
                    <div className="hw-breakdown-card">
                      <span>🧘‍♀️</span>

                      <h3>Yoga</h3>

                      <strong>
                        {yogaMinutes} min
                      </strong>

                      <p>
                        {
                          rangeLogs.filter(
                            (log) =>
                              log.category === "Yoga"
                          ).length
                        }{" "}
                        completed activities
                      </p>
                    </div>

                    <div className="hw-breakdown-card">
                      <span>🤸‍♀️</span>

                      <h3>Exercise</h3>

                      <strong>
                        {exerciseMinutes} min
                      </strong>

                      <p>
                        {
                          rangeLogs.filter(
                            (log) =>
                              log.category ===
                              "Exercise"
                          ).length
                        }{" "}
                        completed activities
                      </p>
                    </div>
                  </div>
                </section>
              </>
            )}

            {/* HISTORY TAB */}

            {tab === "History" && (
              <>
                <section className="hw-section-card">
                  <h2>Daily Routine History</h2>

                  <p>
                    Review your previous routines
                    and daily feedback.
                  </p>

                  {routines.length === 0 && (
                    <p>No routine history yet.</p>
                  )}

                  {[...routines]
                    .sort((a, b) =>
                      b.date.localeCompare(a.date)
                    )
                    .map((routine) => {
                      const result =
                        calculateDailyPerformance(
                          routine,
                          logs
                        );

                      return (
                        <div
                          className="hw-routine-history"
                          key={routine.date}
                        >
                          <div className="hw-history-heading">
                            <div>
                              <strong>
                                {formatDate(
                                  routine.date
                                )}
                              </strong>

                              <p>
                                {routine.recoveryDay
                                  ? "Recovery day"
                                  : routine.level}
                              </p>
                            </div>

                            <span className="hw-count">
                              {routine.recoveryDay
                                ? "Recovery"
                                : `${result.completionRate}%`}
                            </span>
                          </div>

                          <p>
                            {result.completed} /{" "}
                            {result.total} activities
                            completed
                          </p>

                          <p>
                            Time spent:{" "}
                            {result.totalMinutes} min
                          </p>

                          <p>
                            Feedback:{" "}
                            {FEEDBACK_OPTIONS.find(
                              (item) =>
                                item.value ===
                                routine.feedback
                            )?.label ||
                              "Not submitted"}
                          </p>
                          {routine.recoveryFeedback && (
  <p>
    Recovery feedback:{" "}
    {routine.recoveryFeedback === "feelingBetter"
      ? "Feeling better"
      : "Still uncomfortable"}
  </p>
)}
                        </div>
                      );
                    })}
                </section>

                <section className="hw-section-card">
                  <h2>Completed Activities</h2>

                  {logs.length === 0 && (
                    <p>
                      No completed activities yet.
                    </p>
                  )}

                  {[...logs]
                    .sort(
                      (a, b) =>
                        b.date.localeCompare(
                          a.date
                        ) ||
                        a.name.localeCompare(
                          b.name
                        )
                    )
                    .map((log) => (
                      <div
                        className="hw-history"
                        key={log.id}
                      >
                        <div>
                          <strong>{log.name}</strong>

                          <p>
                            {formatDate(log.date)}
                          </p>

                          <p>
                            {log.category} ·{" "}
                            {log.difficulty} ·{" "}
                            {log.minutes} min
                          </p>
                        </div>

                        <button
                          className="hw-outline"
                          disabled={busy}
                          onClick={() =>
                            removeActivity(log)
                          }
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                </section>
              </>
            )}
          </>
        )}

        <p className="hw-footnote">
          HerWell provides general wellness
          recommendations, not medical advice.
          Move within your comfort level and stop
          if you experience pain, dizziness or
          unusual breathlessness.
        </p>
      </main>

      {/* ACTIVITY DETAILS MODAL */}

      {selected && (
        <div
          className="hw-overlay"
          onClick={() =>
            !busy && setSelected(null)
          }
        >
          <section
            className="hw-modal"
            role="dialog"
            aria-modal="true"
            aria-label={selected.name}
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <button
              className="hw-close"
              aria-label="Close"
              disabled={busy}
              onClick={() => setSelected(null)}
            >
              ×
            </button>

            <h2>{selected.name}</h2>

            <p>
              {selected.sanskritName ||
                selected.category}
              {" · "}
              {selected.difficulty}
            </p>

            <ActivityMedia
              key={selected.id}
              activity={selected}
            />

            {/* VIDEO DEMONSTRATION */}

            {selected.videoType === "mp4" &&
            safeUrl(selected.videoUrl) ? (
              <video
                className="hw-video"
                controls
                preload="none"
                src={safeUrl(selected.videoUrl)}
              />
            ) : (
              safeUrl(
                selected.videoUrl ||
                  selected.videoSearchUrl
              ) && (
                <a
                  className="hw-outline hw-link"
                  href={safeUrl(
                    selected.videoUrl ||
                      selected.videoSearchUrl
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {selected.videoUrl
                    ? "Watch Demonstration"
                    : "Find Instructional Videos"}
                </a>
              )
            )}

            <p className="hw-footnote">
              External demonstrations may be
              unavailable or unverified.
            </p>

            {/* BENEFITS */}

            <h3>Benefits</h3>

            <ul>
              {(selected.benefits || []).map(
                (benefit, index) => (
                  <li key={index}>{benefit}</li>
                )
              )}
            </ul>

            {/* INSTRUCTIONS */}

            <h3>How to Perform</h3>

            <ol>
              {(selected.instructions || []).map(
                (instruction, index) => (
                  <li key={index}>
                    {instruction}
                  </li>
                )
              )}
            </ol>

            {/* EQUIPMENT */}

            <h3>Equipment</h3>

            <p>
              {(selected.equipment || []).join(
                ", "
              ) || "None listed"}
            </p>

            {/* PRECAUTIONS */}

            <h3>Precautions</h3>

            <ul>
              {(selected.precautions || []).map(
                (precaution, index) => (
                  <li key={index}>
                    {precaution}
                  </li>
                )
              )}
            </ul>

            {/* COMPLETION FORM */}

            <form
              onSubmit={(event) => {
                event.preventDefault();
                saveActivity();
              }}
            >
              <label>
                Actual minutes completed

                <input
                  type="number"
                  min="1"
                  max="180"
                  step="1"
                  placeholder="Enter actual minutes"
                  value={minutes}
                  required
                  onChange={(event) =>
                    setMinutes(event.target.value)
                  }
                />
              </label>

              <p>
                Suggested session time:{" "}
                {selected.duration} min.
                This is not a continuous pose
                holding time.
              </p>

              {error && (
                <p className="hw-error" role="alert">
                  {error}
                </p>
              )}

              <button
                className="hw-primary"
                type="submit"
                disabled={
                  busy ||
                  !ready ||
                  activityPaused
                }
              >
                {busy
                  ? "Saving..."
                  : "Save Completed Activity"}
              </button>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
