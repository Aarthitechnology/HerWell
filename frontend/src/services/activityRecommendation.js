
import { wellnessActivities } from "../data/wellnessActivities";

// ==========================================
// RECOMMENDATION SETTINGS
// ==========================================

const SETTINGS = {
  historyDays: 7,
  avoidRepeatDays: 3,
  defaultYogaCount: 3,
  defaultExerciseCount: 3,
  progressionDays: 7,
  goodCompletionRate: 80,
  moderateCompletionRate: 50,
};

// ==========================================
// DATE UTILITIES
// ==========================================

export function getDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function getPreviousDate(date, days) {
  const result = new Date(`${date}T12:00:00`);
  result.setDate(result.getDate() - days);

  return getDateKey(result);
}

// ==========================================
// DAILY PERFORMANCE
// ==========================================

export function calculateDailyPerformance(
  routine,
  logs = []
) {
  const recommendedIds = [
    ...new Set(routine?.activityIds || []),
  ];

  const completedLogs = logs.filter(
    (log) =>
      log.date === routine?.date &&
      recommendedIds.includes(log.activityId)
  );

  const completedIds = [
    ...new Set(
      completedLogs.map((log) => log.activityId)
    ),
  ];

  const total = recommendedIds.length;
  const completed = completedIds.length;

  const totalMinutes = completedLogs.reduce(
    (sum, log) => sum + (Number(log.minutes) || 0),
    0
  );

  const completionRate =
    total > 0
      ? Math.round((completed / total) * 100)
      : 0;

  return {
    total,
    completed,
    incomplete: total - completed,
    totalMinutes,
    completionRate,
  };
}

// ==========================================
// ANALYSE PREVIOUS PERFORMANCE
// ==========================================

export function analysePerformance(
  routines = [],
  logs = [],
  today = getDateKey()
) {
  const startDate = getPreviousDate(
    today,
    SETTINGS.historyDays
  );

  const recentRoutines = routines
    .filter(
      (routine) =>
        routine.date >= startDate &&
        routine.date < today
    )
    .sort((a, b) => b.date.localeCompare(a.date));

  const dailyPerformance = recentRoutines.map(
  (routine) => ({
    date: routine.date,
    level: routine.level || "Beginner",
    feedback: routine.feedback || null,
    recoveryDay: routine.recoveryDay || false,
    recoveryFeedback: routine.recoveryFeedback || null,
    pausedForToday: routine.pausedForToday || false,
    ...calculateDailyPerformance(routine, logs),
  })
);

  const plannedDays = dailyPerformance.filter(
    (day) => day.total > 0
  );

  const totalRecommended = plannedDays.reduce(
    (sum, day) => sum + day.total,
    0
  );

  const totalCompleted = plannedDays.reduce(
    (sum, day) => sum + day.completed,
    0
  );

  const averageCompletionRate =
    totalRecommended > 0
      ? Math.round(
          (totalCompleted / totalRecommended) * 100
        )
      : 0;

  const activeDays = plannedDays.filter(
    (day) => day.completed > 0
  ).length;

  const comfortableDays = plannedDays.filter(
  (day) =>
    day.completionRate >= 80 &&
    !day.recoveryDay &&
    !day.pausedForToday &&
    !day.recoveryFeedback &&
    ["easy", "comfortable"].includes(day.feedback)
).length;

  const difficultDays = plannedDays.filter(
    (day) => day.feedback === "difficult"
  ).length;

  const yesterday = getPreviousDate(today, 1);

  const yesterdayPerformance =
    dailyPerformance.find(
      (day) => day.date === yesterday
    ) || null;

  const latestPerformance =
    dailyPerformance[0] || null;

  return {
    totalRecommended,
    totalCompleted,
    averageCompletionRate,
    activeDays,
    comfortableDays,
    difficultDays,
    yesterdayPerformance,
    latestPerformance,
    dailyPerformance,
    isNewUser: !routines.some(
      (routine) => routine.date < today
    ),
  };
}

// ==========================================
// DETERMINE USER'S NEXT ROUTINE
// ==========================================

export function determineRoutine(
  performance,
  preferences = {}
) {
  const result = {
    level: "Beginner",
    yogaCount: SETTINGS.defaultYogaCount,
    exerciseCount: SETTINGS.defaultExerciseCount,
    intensity: ["Low"],
    recoveryDay: false,
    reason: "",
  };

  const {
    averageCompletionRate,
    comfortableDays,
    difficultDays,
    activeDays,
    yesterdayPerformance,
    latestPerformance,
    isNewUser,
  } = performance;

  // Pain or discomfort requires recovery.

  // Check the user's latest recovery status.

const unresolvedDiscomfort =
  latestPerformance?.recoveryFeedback === "discomfort" ||
  (
    latestPerformance?.feedback === "discomfort" &&
    latestPerformance?.recoveryFeedback !== "feelingBetter"
  );

// Continue recovery until discomfort is resolved.

if (
  preferences.hasDiscomfort === true ||
  unresolvedDiscomfort
) {
  return {
    ...result,
    yogaCount: 0,
    exerciseCount: 0,
    recoveryDay: true,
    reason:
      "Take a recovery day. Resume activities only when you feel comfortable. Seek professional guidance if symptoms persist or worsen.",
  };
}

// Restart gently after recovery confirmation.

if (
  latestPerformance?.recoveryFeedback === "feelingBetter"
) {
  return {
    ...result,
    level: "Beginner",
    yogaCount: 2,
    exerciseCount: 1,
    intensity: ["Low"],
    recoveryDay: false,
    reason:
      "You reported feeling better. Ease back into your wellness routine with gentle beginner activities.",
  };
}

  // First-time user.

  if (isNewUser) {
    return {
      ...result,
      reason:
        "Start your wellness journey with gentle beginner activities.",
    };
  }

  // Previous activities were difficult.

  if (
    yesterdayPerformance?.feedback === "difficult" ||
    difficultDays >= 2
  ) {
    return {
      ...result,
      yogaCount: 2,
      exerciseCount: 1,
      reason:
        "Today's routine is lighter based on your previous feedback.",
    };
  }

  // Returning after a break or recovery day.

  // Returning after a break or recovery day.

if (
  !yesterdayPerformance ||
  yesterdayPerformance.recoveryDay ||
  yesterdayPerformance.pausedForToday ||
  activeDays === 0
) {
    return {
      ...result,
      yogaCount: 2,
      exerciseCount: 1,
      reason:
        "Ease back into your wellness routine with gentle activities.",
    };
  }

  // Low completion yesterday.

  if (
    yesterdayPerformance.total > 0 &&
    yesterdayPerformance.completionRate < 50
  ) {
    return {
      ...result,
      yogaCount: 2,
      exerciseCount: 1,
      reason:
        "A shorter routine is suggested based on yesterday's activity.",
    };
  }

  // Low overall completion rate.

  if (
    averageCompletionRate <
    SETTINGS.moderateCompletionRate
  ) {
    return {
      ...result,
      yogaCount: 2,
      exerciseCount: 1,
      reason:
        "A shorter routine may help you build consistency.",
    };
  }

  // Moderate completion rate.

  if (
    averageCompletionRate <
    SETTINGS.goodCompletionRate
  ) {
    return {
      ...result,
      yogaCount: 2,
      exerciseCount: 2,
      reason:
        "Continue building your consistency at a comfortable pace.",
    };
  }

  // Progression requires consistency and consent.

  if (
    comfortableDays >= SETTINGS.progressionDays &&
    preferences.allowIntermediate === true
  ) {
    return {
      ...result,
      level: "Intermediate",
      intensity: ["Low", "Moderate"],
      reason:
        "Based on your consistent performance and comfortable feedback, you can try some intermediate activities.",
    };
  }

  // Maintain a comfortable beginner routine.

  return {
    ...result,
    reason:
      "Continue your wellness journey with a varied beginner routine.",
  };
}

// ==========================================
// RECENTLY RECOMMENDED ACTIVITIES
// ==========================================

function getRecentActivityIds(
  routines,
  today
) {
  const startDate = getPreviousDate(
    today,
    SETTINGS.avoidRepeatDays
  );

  return new Set(
    routines
      .filter(
        (routine) =>
          routine.date >= startDate &&
          routine.date < today
      )
      .flatMap(
        (routine) => routine.activityIds || []
      )
  );
}

// ==========================================
// DETERMINISTIC ACTIVITY ORDER
// ==========================================

function hashString(value) {
  let hash = 0;

  for (let i = 0; i < value.length; i++) {
    hash =
      (Math.imul(31, hash) +
        value.charCodeAt(i)) |
      0;
  }

  return hash >>> 0;
}

function sortActivities(
  activities,
  today,
  userId
) {
  return [...activities].sort((a, b) => {
    const first = hashString(
      `${userId}-${today}-${a.id}`
    );

    const second = hashString(
      `${userId}-${today}-${b.id}`
    );

    return (
      first - second ||
      a.id.localeCompare(b.id)
    );
  });
}

// ==========================================
// EQUIPMENT CHECK
// ==========================================

function isEquipmentFree(activity) {
  if (activity.requiresEquipment === true) {
    return false;
  }

  const allowedEquipment = [
    "none",
    "body weight",
    "bodyweight",
    "yoga mat",
    "mat",
    "no equipment",
  ];

  return (activity.equipment || []).every(
    (item) =>
      allowedEquipment.includes(
        String(item).toLowerCase().trim()
      )
  );
}

// ==========================================
// FILTER SUITABLE ACTIVITIES
// ==========================================

function filterActivities(
  category,
  routine,
  preferences
) {
  const excludedIds = new Set(
    preferences.excludedActivityIds || []
  );

  return wellnessActivities.filter(
    (activity) => {
      if (activity.category !== category) {
        return false;
      }

      if (excludedIds.has(activity.id)) {
        return false;
      }

      if (activity.requiresSupervision) {
        return false;
      }

      if (!isEquipmentFree(activity)) {
        return false;
      }

      if (
        !routine.intensity.includes(
          activity.intensity
        )
      ) {
        return false;
      }

      if (activity.difficulty === "Advanced") {
        return false;
      }

      if (routine.level === "Beginner") {
        return activity.difficulty === "Beginner";
      }

      return [
        "Beginner",
        "Intermediate",
      ].includes(activity.difficulty);
    }
  );
}

// ==========================================
// SELECT DAILY ACTIVITIES
// ==========================================

function selectActivities({
  category,
  count,
  routine,
  recentIds,
  today,
  userId,
  preferences,
}) {
  if (count <= 0) return [];

  const eligible = filterActivities(
    category,
    routine,
    preferences
  );

  const fresh = eligible.filter(
    (activity) => !recentIds.has(activity.id)
  );

  const repeated = eligible.filter(
    (activity) => recentIds.has(activity.id)
  );

  const ordered = [
    ...sortActivities(fresh, today, userId),
    ...sortActivities(repeated, today, userId),
  ];

  const selected = [];
  const selectedIds = new Set();

  // Introduce at most one intermediate
  // activity per category.

  if (routine.level === "Intermediate") {
    const intermediate = ordered.find(
      (activity) =>
        activity.difficulty === "Intermediate"
    );

    if (intermediate) {
      selected.push(intermediate);
      selectedIds.add(intermediate.id);
    }
  }

  for (const activity of ordered) {
    if (selected.length >= count) break;

    if (selectedIds.has(activity.id)) continue;

    if (activity.difficulty !== "Beginner") {
      continue;
    }

    selected.push(activity);
    selectedIds.add(activity.id);
  }

  return selected;
}

// ==========================================
// GENERATE DAILY RECOMMENDATION
// ==========================================

export function generateDailyRecommendation({
  userId = "",
  routines = [],
  logs = [],
  preferences = {},
  today = getDateKey(),
} = {}) {
  // Preserve an existing daily routine.

  const existingRoutine = routines.find(
    (routine) => routine.date === today
  );

  if (existingRoutine) {
    return existingRoutine;
  }

  const performance = analysePerformance(
    routines,
    logs,
    today
  );

  const routine = determineRoutine(
    performance,
    preferences
  );

  const recentIds = getRecentActivityIds(
    routines,
    today
  );

  const yoga = selectActivities({
    category: "Yoga",
    count: routine.yogaCount,
    routine,
    recentIds,
    today,
    userId,
    preferences,
  });

  const exercises = selectActivities({
    category: "Exercise",
    count: routine.exerciseCount,
    routine,
    recentIds,
    today,
    userId,
    preferences,
  });

  const activities = [...yoga, ...exercises];

  const suggestedMinutes = activities.reduce(
    (sum, activity) =>
      sum + (Number(activity.duration) || 0),
    0
  );

  return {
    date: today,
    level: routine.level,
    activityIds: activities.map(
      (activity) => activity.id
    ),
    yogaIds: yoga.map(
      (activity) => activity.id
    ),
    exerciseIds: exercises.map(
      (activity) => activity.id
    ),
    totalActivities: activities.length,
    suggestedMinutes,
    recoveryDay: routine.recoveryDay,
    reason: routine.reason,
    feedback: null,
recoveryFeedback: null,
pausedForToday: false,
algorithmVersion: 2,
  };
}

// ==========================================
// GET ACTIVITIES FROM SAVED ROUTINE
// ==========================================

export function getRoutineActivities(routine) {
  if (!routine) {
    return {
      yoga: [],
      exercises: [],
      all: [],
    };
  }

  const activityMap = new Map(
    wellnessActivities.map(
      (activity) => [activity.id, activity]
    )
  );

  const yoga = (routine.yogaIds || [])
    .map((id) => activityMap.get(id))
    .filter(Boolean);

  const exercises = (routine.exerciseIds || [])
    .map((id) => activityMap.get(id))
    .filter(Boolean);

  return {
    yoga,
    exercises,
    all: [...yoga, ...exercises],
  };
}

// ==========================================
// CHECK INTERMEDIATE ELIGIBILITY
// ==========================================

export function canProgressToIntermediate(
  routines = [],
  logs = [],
  today = getDateKey()
) {
  const performance = analysePerformance(
    routines,
    logs,
    today
  );

  return (
    performance.comfortableDays >=
    SETTINGS.progressionDays
  );
}
