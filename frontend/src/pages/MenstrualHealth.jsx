
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  collection,
  addDoc,
  onSnapshot,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  writeBatch,
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../services/firebase";
import "./MenstrualHealth.css";

// --------------------------------------
// DATE HELPERS
// --------------------------------------

const dateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const parseDate = (value) => {
  if (!value) return null;

  const [year, month, day] = value.split("-").map(Number);

  return new Date(year, month - 1, day);
};

const addDays = (dateString, days) => {
  const date = parseDate(dateString);

  if (!date) return "";

  date.setDate(date.getDate() + days);

  return dateKey(date);
};

const daysBetween = (first, second) => {
  const firstDate = parseDate(first);
  const secondDate = parseDate(second);

  if (!firstDate || !secondDate) return 0;

  return Math.round(
    (secondDate - firstDate) / 86400000
  );
};

const formatDate = (value) => {
  if (!value) return "Not available";

  return parseDate(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

// --------------------------------------
// MAIN COMPONENT
// --------------------------------------

function MenstrualHealth() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  const [periods, setPeriods] = useState([]);
  const [dailyLogs, setDailyLogs] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [currentMonth, setCurrentMonth] = useState(
    new Date(
      new Date().getFullYear(),
      new Date().getMonth(),
      1
    )
  );

  // Calendar popup
  const [selectedDate, setSelectedDate] = useState("");
  const [showDateModal, setShowDateModal] = useState(false);

  // Popup form
  const [periodMarker, setPeriodMarker] = useState("None");
  const [flow, setFlow] = useState("");
  const [pain, setPain] = useState("");
  const [notes, setNotes] = useState("");

  // --------------------------------------
  // AUTHENTICATION
  // --------------------------------------

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (currentUser) => {
        setUser(currentUser);

        if (!currentUser) {
          navigate("/login");
        }
      }
    );

    return unsubscribe;
  }, [navigate]);

  // --------------------------------------
  // LOAD FIREBASE RECORDS
  // --------------------------------------

  useEffect(() => {
    if (!user) return;

    setLoading(true);
    setError("");

    const periodsRef = collection(
      db,
      "users",
      user.uid,
      "menstrualPeriods"
    );

    const logsRef = collection(
      db,
      "users",
      user.uid,
      "menstrualDailyLogs"
    );

    const unsubscribePeriods = onSnapshot(
      periodsRef,
      (snapshot) => {
        const records = snapshot.docs.map((item) => ({
          id: item.id,
          ...item.data(),
        }));

        setPeriods(records);
        setLoading(false);
      },
      (err) => {
        console.error(err);
        setError(
          "Unable to load period records. Please check your Firebase rules."
        );
        setLoading(false);
      }
    );

    const unsubscribeLogs = onSnapshot(
      logsRef,
      (snapshot) => {
        const records = snapshot.docs.map((item) => ({
          id: item.id,
          ...item.data(),
        }));

        setDailyLogs(records);
      },
      (err) => {
        console.error(err);
        setError("Unable to load your daily health records.");
      }
    );

    return () => {
      unsubscribePeriods();
      unsubscribeLogs();
    };
  }, [user]);

  // --------------------------------------
  // SORT PERIOD RECORDS
  // --------------------------------------

  const sortedPeriods = useMemo(() => {
    return [...periods].sort((a, b) =>
      a.startDate.localeCompare(b.startDate)
    );
  }, [periods]);

  const lastPeriod = sortedPeriods.length
    ? sortedPeriods[sortedPeriods.length - 1]
    : null;

  // --------------------------------------
  // AUTOMATIC CYCLE CALCULATIONS
  // --------------------------------------

  const cycleLengths = [];

  for (let i = 1; i < sortedPeriods.length; i++) {
    const difference = daysBetween(
      sortedPeriods[i - 1].startDate,
      sortedPeriods[i].startDate
    );

    if (difference >= 15 && difference <= 60) {
      cycleLengths.push(difference);
    }
  }

  const averageCycle = cycleLengths.length
    ? Math.round(
        cycleLengths.reduce(
          (sum, value) => sum + value,
          0
        ) / cycleLengths.length
      )
    : null;

  // --------------------------------------
  // AUTOMATIC PERIOD DURATION
  // --------------------------------------

  const completedPeriods = sortedPeriods.filter(
    (period) => period.endDate
  );

  const durations = completedPeriods
    .map(
      (period) =>
        daysBetween(
          period.startDate,
          period.endDate
        ) + 1
    )
    .filter(
      (duration) =>
        duration >= 1 && duration <= 15
    );

  const averageDuration = durations.length
    ? Math.round(
        durations.reduce(
          (sum, value) => sum + value,
          0
        ) / durations.length
      )
    : null;

  // --------------------------------------
  // NEXT PERIOD PREDICTION
  // --------------------------------------

  const nextPeriod =
    lastPeriod && averageCycle
      ? addDays(lastPeriod.startDate, averageCycle)
      : null;

  // --------------------------------------
  // FIRST-TIME USER REMINDER
  // --------------------------------------

  const needsPeriodHistory = completedPeriods.length < 2;

  // --------------------------------------
  // FIND RECORDS FOR SELECTED DATE
  // --------------------------------------

  const selectedStartPeriod = periods.find(
    (period) => period.startDate === selectedDate
  );

  const selectedEndPeriod = periods.find(
    (period) => period.endDate === selectedDate
  );

  const selectedDailyLog = dailyLogs.find(
    (log) => log.date === selectedDate
  );

  // --------------------------------------
  // OPEN CALENDAR DATE POPUP
  // --------------------------------------

  const openDateModal = (date) => {
    if (!date) return;

    setSelectedDate(date);

    setError("");
    setSuccess("");

    const startPeriod = periods.find(
      (period) => period.startDate === date
    );

    const endPeriod = periods.find(
      (period) => period.endDate === date
    );

    const existingLog = dailyLogs.find(
      (log) => log.date === date
    );

    if (startPeriod) {
      setPeriodMarker("Period Start");
    } else if (endPeriod) {
      setPeriodMarker("Period End");
    } else {
      setPeriodMarker("None");
    }

    setFlow(existingLog?.flow || "");
    setPain(existingLog?.pain || "");
    setNotes(existingLog?.notes || "");

    setShowDateModal(true);
  };

  const closeDateModal = () => {
    if (saving) return;

    setShowDateModal(false);
    setSelectedDate("");
    setError("");
  };

  // --------------------------------------
  // SAVE CALENDAR ENTRY
  // --------------------------------------

  const saveCalendarEntry = async () => {
    if (!user || !selectedDate) {
      setError("Please select a calendar date.");
      return;
    }

    if (selectedDate > dateKey(new Date())) {
      setError("You cannot record information for a future date.");
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const batch = writeBatch(db);

      const periodsRef = collection(
        db,
        "users",
        user.uid,
        "menstrualPeriods"
      );

      const logsRef = collection(
        db,
        "users",
        user.uid,
        "menstrualDailyLogs"
      );

      const startPeriod = periods.find(
        (period) => period.startDate === selectedDate
      );

      const endPeriod = periods.find(
        (period) => period.endDate === selectedDate
      );

      // ----------------------------------
      // PERIOD MARKER: NONE
      // ----------------------------------

      if (periodMarker === "None") {
        if (startPeriod) {
          batch.delete(
            doc(
              db,
              "users",
              user.uid,
              "menstrualPeriods",
              startPeriod.id
            )
          );
        }

        if (endPeriod) {
          batch.update(
            doc(
              db,
              "users",
              user.uid,
              "menstrualPeriods",
              endPeriod.id
            ),
            {
              endDate: "",
              updatedAt: serverTimestamp(),
            }
          );
        }
      }

      // ----------------------------------
      // PERIOD MARKER: START
      // ----------------------------------

      if (periodMarker === "Period Start") {
        if (!startPeriod) {
          const duplicateStart = periods.some(
            (period) =>
              period.startDate === selectedDate
          );

          if (duplicateStart) {
            throw new Error(
              "A period already starts on this date."
            );
          }

          const previousPeriod = [...periods]
            .filter(
              (period) =>
                period.startDate < selectedDate
            )
            .sort((a, b) =>
              b.startDate.localeCompare(a.startDate)
            )[0];

          const nextRecordedPeriod = [...periods]
            .filter(
              (period) =>
                period.startDate > selectedDate
            )
            .sort((a, b) =>
              a.startDate.localeCompare(b.startDate)
            )[0];

          if (
            previousPeriod &&
            daysBetween(
              previousPeriod.startDate,
              selectedDate
            ) < 15
          ) {
            throw new Error(
              "This date is too close to another period start. Please check your selection."
            );
          }

          if (
            nextRecordedPeriod &&
            daysBetween(
              selectedDate,
              nextRecordedPeriod.startDate
            ) < 15
          ) {
            throw new Error(
              "This date is too close to another period start. Please check your selection."
            );
          }

          const unfinishedPreviousPeriod = periods.find(
            (period) =>
              period.startDate < selectedDate &&
              !period.endDate
          );

          if (unfinishedPreviousPeriod) {
            throw new Error(
              "Please mark the end date of your previous period before adding another period start."
            );
          }

          // If the selected date was an old end date,
          // remove that end marker before creating a start.
          if (endPeriod) {
            batch.update(
              doc(
                db,
                "users",
                user.uid,
                "menstrualPeriods",
                endPeriod.id
              ),
              {
                endDate: "",
                updatedAt: serverTimestamp(),
              }
            );
          }

          const newPeriodRef = doc(periodsRef);

          batch.set(newPeriodRef, {
            startDate: selectedDate,
            endDate: "",
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      }

      // ----------------------------------
      // PERIOD MARKER: END
      // ----------------------------------

      if (periodMarker === "Period End") {
        let targetPeriod = endPeriod;

        // If the selected date is already an end date,
        // allow the user to move that end marker.
        if (!targetPeriod) {
          targetPeriod = [...periods]
            .filter(
              (period) =>
                period.startDate <= selectedDate &&
                !period.endDate
            )
            .sort((a, b) =>
              b.startDate.localeCompare(a.startDate)
            )[0];
        }

        if (!targetPeriod) {
          throw new Error(
            "Please mark a period start date before marking its end date."
          );
        }

        if (selectedDate < targetPeriod.startDate) {
          throw new Error(
            "The period end date cannot be before its start date."
          );
        }

        const duration =
          daysBetween(
            targetPeriod.startDate,
            selectedDate
          ) + 1;

        if (duration > 15) {
          throw new Error(
            "The period duration is longer than 15 days. Please check the selected end date."
          );
        }

        // If this date was the end of a different period,
        // avoid assigning two periods to the same end date.
        const duplicateEnd = periods.find(
          (period) =>
            period.endDate === selectedDate &&
            period.id !== targetPeriod.id
        );

        if (duplicateEnd) {
          throw new Error(
            "Another period already has this end date."
          );
        }

        batch.update(
          doc(
            db,
            "users",
            user.uid,
            "menstrualPeriods",
            targetPeriod.id
          ),
          {
            endDate: selectedDate,
            updatedAt: serverTimestamp(),
          }
        );
      }

      // ----------------------------------
      // SAVE DAILY FLOW, PAIN AND NOTES
      // ----------------------------------

      const logRef = doc(
        db,
        "users",
        user.uid,
        "menstrualDailyLogs",
        selectedDate
      );

      const hasDailyInformation =
        flow !== "" ||
        pain !== "" ||
        notes.trim() !== "";

      if (hasDailyInformation) {
        batch.set(
          logRef,
          {
            date: selectedDate,
            flow,
            pain,
            notes: notes.trim(),
            updatedAt: serverTimestamp(),
          }
        );
      } else if (selectedDailyLog) {
        batch.delete(logRef);
      }

      // Save all changes together.
      await batch.commit();

      setSuccess("Your calendar entry has been saved.");
      setShowDateModal(false);
      setSelectedDate("");
    } catch (err) {
      console.error(err);

      setError(
        err.message ||
          "Could not save your calendar entry. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // --------------------------------------
  // CALENDAR DAYS
  // --------------------------------------

  const calendarDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const firstDay = new Date(
      year,
      month,
      1
    ).getDay();

    const totalDays = new Date(
      year,
      month + 1,
      0
    ).getDate();

    return [
      ...Array(firstDay).fill(null),
      ...Array.from(
        { length: totalDays },
        (_, index) => index + 1
      ),
    ];
  }, [currentMonth]);

  const calendarDate = (day) => {
    if (!day) return "";

    return dateKey(
      new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth(),
        day
      )
    );
  };

  // --------------------------------------
  // CALENDAR DAY STYLING
  // --------------------------------------

  
const getCalendarClass = (date) => {
  if (!date) return "";

  const isStart = periods.some(
    (period) => period.startDate === date
  );

  const isEnd = periods.some(
    (period) => period.endDate === date
  );

  const isActualPeriod = periods.some(
    (period) =>
      period.endDate &&
      date >= period.startDate &&
      date <= period.endDate
  );

  const isEstimatedPeriod = periods.some((period) => {
    if (period.endDate || !averageDuration) return false;

    const estimatedEndDate = addDays(
      period.startDate,
      averageDuration - 1
    );

    return (
      date > period.startDate &&
      date <= estimatedEndDate
    );
  });

  const hasDailyLog = dailyLogs.some(
    (log) => log.date === date
  );

  const isToday = date === dateKey(new Date());

  if (isStart) return "period-start-day";
  if (isEnd) return "period-end-day";
  if (isActualPeriod) return "actual-period-day";
  if (isEstimatedPeriod) return "estimated-period-day";
  if (hasDailyLog) return "logged-calendar-day";
  if (isToday) return "today-calendar-day";

  return "";
};


  const changeMonth = (amount) => {
    setCurrentMonth(
      new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth() + amount,
        1
      )
    );
  };

  // --------------------------------------
  // LOADING
  // --------------------------------------

  if (loading) {
    return (
      <div className="menstrual-page">
        <div className="menstrual-container">
          <p>Loading your menstrual health records...</p>
        </div>
      </div>
    );
  }

  // --------------------------------------
  // MAIN UI
  // --------------------------------------

  return (
    <div className="menstrual-page">
      <div className="menstrual-container">

        {/* HEADER */}

        <header className="menstrual-header">
          <div>
            <p className="menstrual-eyebrow">
              HERWELL / WOMEN'S WELLNESS
            </p>

            <h1>Menstrual Health</h1>

            <p className="menstrual-header-description">
              Understand your cycle and keep track of your
              menstrual health.
            </p>
          </div>

          <button
            className="menstrual-back-btn"
            onClick={() => navigate("/dashboard")}
          >
            ← Back to Dashboard
          </button>
        </header>

        {/* SUCCESS MESSAGE */}

        {success && (
          <div className="menstrual-success" role="status">
            {success}
            <button onClick={() => setSuccess("")}>
              ×
            </button>
          </div>
        )}

        {/* ERROR MESSAGE */}

        {error && !showDateModal && (
          <div className="menstrual-error" role="alert">
            {error}
            <button onClick={() => setError("")}>
              ×
            </button>
          </div>
        )}

        {/* FIRST-TIME REMINDER */}

        {needsPeriodHistory && (
          <div className="menstrual-reminder">
            <div className="reminder-icon">🌸</div>

            <div>
              <h3>Let's understand your cycle</h3>

              <p>
                Please mark the start date and end date of your
                last two periods on the calendar. This helps
                HerWell calculate your average cycle length,
                period duration and estimated next period.
              </p>

              <span>
                You can also record your daily flow, pain and notes
                by selecting any calendar date.
              </span>
            </div>
          </div>
        )}

        {/* OVERVIEW */}

        <section className="menstrual-section">
          <div className="menstrual-section-heading">
            <div>
              <h2>Your Cycle Overview</h2>
              <p>
                Your information is automatically calculated
                from your calendar records.
              </p>
            </div>
          </div>

          <div className="menstrual-summary-grid">

            <div className="menstrual-summary-card">
              <div className="menstrual-summary-icon">
                🌸
              </div>

              <p>Last Period Started</p>

              <h3>
                {lastPeriod
                  ? formatDate(lastPeriod.startDate)
                  : "Not added"}
              </h3>

              <span>Latest recorded start date</span>
            </div>

            <div className="menstrual-summary-card">
              <div className="menstrual-summary-icon">
                📅
              </div>

              <p>Average Cycle Length</p>

              <h3>
                {averageCycle
                  ? `${averageCycle} Days`
                  : "-- Days"}
              </h3>

              <span>
                {averageCycle
                  ? "Calculated from period start dates"
                  : "Need at least two valid period starts"}
              </span>
            </div>

            <div className="menstrual-summary-card">
              <div className="menstrual-summary-icon">
                💗
              </div>

              <p>Average Period Duration</p>

              <h3>
                {averageDuration
                  ? `${averageDuration} Days`
                  : "-- Days"}
              </h3>

              <span>
                {averageDuration
                  ? "Based on completed periods"
                  : "Mark period start and end dates"}
              </span>
            </div>

            <div className="menstrual-summary-card">
              <div className="menstrual-summary-icon">
                🌷
              </div>

              <p>Estimated Next Period</p>

              <h3>
                {nextPeriod
                  ? formatDate(nextPeriod)
                  : "Not available"}
              </h3>

              <span>
                Prediction based on your average cycle
              </span>
            </div>

          </div>
        </section>

        {/* CALENDAR */}

        <section className="menstrual-section menstrual-card">

          <div className="menstrual-section-heading">
            <div>
              <h2>Menstrual Calendar</h2>

              <p>
                Select any date to record your period,
                flow, pain and notes.
              </p>
            </div>
          </div>

          <div className="menstrual-calendar">

            <div className="menstrual-calendar-header">

              <button
                type="button"
                onClick={() => changeMonth(-1)}
                aria-label="Previous month"
              >
                ←
              </button>

              <h3>
                {currentMonth.toLocaleDateString("en-IN", {
                  month: "long",
                  year: "numeric",
                })}
              </h3>

              <button
                type="button"
                onClick={() => changeMonth(1)}
                aria-label="Next month"
              >
                →
              </button>

            </div>

            <div className="menstrual-calendar-grid">

              {[
                "Sun",
                "Mon",
                "Tue",
                "Wed",
                "Thu",
                "Fri",
                "Sat",
              ].map((day) => (
                <div
                  className="calendar-weekday"
                  key={day}
                >
                  {day}
                </div>
              ))}

              {calendarDays.map((day, index) => {
                const date = calendarDate(day);

                const isFuture =
                  date && date > dateKey(new Date());

                return (
                  <button
                    key={`${day}-${index}`}
                    type="button"
                    disabled={!day || isFuture}
                    className={`calendar-day ${getCalendarClass(date)}`}
                    onClick={() => openDateModal(date)}
                    title={
                      date
                        ? `Record information for ${formatDate(date)}`
                        : ""
                    }
                  >
                    {day || ""}

                    {date &&
                      dailyLogs.some(
                        (log) => log.date === date
                      ) && (
                        <span className="calendar-log-dot" />
                      )}
                  </button>
                );
              })}

            </div>

            {/* CALENDAR LEGEND */}

            <div className="menstrual-calendar-legend">
              <span>
                <i className="legend-start" />
                Period start
              </span>

              <span>
                <i className="legend-actual" />
                Period days
              </span>

              <span>
                <i className="legend-end" />
                Period end
              </span>

              <span>
                <i className="legend-logged" />
                Daily entry
              </span>

              <span>
                <i className="legend-today" />
                Today
              </span>
              <span>
  <i className="legend-estimated" />
  Estimated period
</span>
            </div>

          </div>

          <p className="menstrual-note">
            Only actual period dates are marked as period days.
            Future period dates are predictions and are not
            automatically added to your history.
          </p>

        </section>

        {/* PERIOD HISTORY */}

        <section className="menstrual-section menstrual-card">

          <div className="menstrual-section-heading">
            <div>
              <h2>Period History</h2>

              <p>
                Your period history is automatically collected
                from the calendar.
              </p>
            </div>
          </div>

          {sortedPeriods.length === 0 ? (
            <div className="menstrual-empty-state">

              <div className="menstrual-empty-icon">
                📋
              </div>

              <h3>No Period History Yet</h3>

              <p>
                Select a calendar date and mark your first
                period start date.
              </p>

            </div>
          ) : (
            <div className="menstrual-history-list">

              {[...sortedPeriods]
                .reverse()
                .map((period) => {
                  const duration = period.endDate
                    ? daysBetween(
                        period.startDate,
                        period.endDate
                      ) + 1
                    : null;

                  return (
                    <div
                      className="menstrual-history-row"
                      key={period.id}
                    >
                      <div className="history-date-icon">
                        🌷
                      </div>

                      <div className="menstrual-period-info">

                        <strong>
                          Period Started:{" "}
                          {formatDate(period.startDate)}
                        </strong>

                        <p>
                          Period Ended:{" "}
                          {period.endDate
                            ? formatDate(period.endDate)
                            : "Not recorded yet"}
                        </p>

                        <p>
                          Duration:{" "}
                          {duration
                            ? `${duration} days`
                            : "Waiting for end date"}
                        </p>

                      </div>

                      <span
                        className={`period-status ${
                          period.endDate
                            ? "period-completed"
                            : "period-pending"
                        }`}
                      >
                        {period.endDate
                          ? "Completed"
                          : "In progress"}
                      </span>

                    </div>
                  );
                })}

            </div>
          )}

        </section>

        {/* FOOTER */}

        <footer className="menstrual-footer">
          <p>
            HerWell | Your health, your cycle, your well-being.
          </p>

          <p>
            Period predictions are estimates and should not
            be used as a method of contraception or diagnosis.
          </p>
        </footer>

      </div>

      {/* --------------------------------
          CALENDAR DATE POPUP
      -------------------------------- */}

      {showDateModal && (
        <div
          className="menstrual-modal-overlay"
          onClick={closeDateModal}
        >
          <div
            className="menstrual-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="date-modal-title"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="menstrual-modal-header">

              <div>
                <p className="modal-eyebrow">
                  CALENDAR ENTRY
                </p>

                <h2 id="date-modal-title">
                  {formatDate(selectedDate)}
                </h2>

                <p>
                  Add or update your health information.
                </p>
              </div>

              <button
                type="button"
                className="modal-close-btn"
                onClick={closeDateModal}
                disabled={saving}
                aria-label="Close popup"
              >
                ×
              </button>

            </div>

            <div className="menstrual-modal-body">

              {/* PERIOD MARKER */}

              <div className="menstrual-field">
                <label htmlFor="period-marker">
                  Period Information
                </label>

                <select
                  id="period-marker"
                  value={periodMarker}
                  onChange={(event) =>
                    setPeriodMarker(event.target.value)
                  }
                >
                  <option value="None">
                    No period marker
                  </option>

                  <option value="Period Start">
                    Period Start
                  </option>

                  <option value="Period End">
                    Period End
                  </option>
                </select>

                <small>
                  Mark the first or last day of your period here.
                </small>
              </div>

              <div className="modal-divider" />

              {/* FLOW */}

              <div className="menstrual-field">
                <label htmlFor="flow">
                  Menstrual Flow
                </label>

                <select
                  id="flow"
                  value={flow}
                  onChange={(event) =>
                    setFlow(event.target.value)
                  }
                >
                  <option value="">Select flow</option>
                  <option value="Spotting">Spotting</option>
                  <option value="Light">Light</option>
                  <option value="Medium">Medium</option>
                  <option value="Heavy">Heavy</option>
                </select>
              </div>

              {/* PAIN */}

              <div className="menstrual-field">
                <label htmlFor="pain">
                  Pain Level
                </label>

                <select
                  id="pain"
                  value={pain}
                  onChange={(event) =>
                    setPain(event.target.value)
                  }
                >
                  <option value="">Select pain level</option>
                  <option value="No pain">No pain</option>
                  <option value="Mild">Mild</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Severe">Severe</option>
                </select>
              </div>

              {/* NOTES */}

              <div className="menstrual-field">
                <label htmlFor="calendar-notes">
                  Personal Notes
                </label>

                <textarea
                  id="calendar-notes"
                  rows="4"
                  placeholder="Write about your symptoms, mood, cramps or anything you want to remember..."
                  value={notes}
                  onChange={(event) =>
                    setNotes(event.target.value)
                  }
                />
              </div>

              {error && (
                <div
                  className="menstrual-modal-error"
                  role="alert"
                >
                  {error}
                </div>
              )}

            </div>

            {/* POPUP FOOTER */}

            <div className="menstrual-modal-footer">

              <button
                type="button"
                className="modal-cancel-btn"
                onClick={closeDateModal}
                disabled={saving}
              >
                Cancel
              </button>

              <button
                type="button"
                className="menstrual-save-btn"
                onClick={saveCalendarEntry}
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : "Save Changes"}
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default MenstrualHealth;
