import {
  DEFAULT_HYDRATION_PREFERENCES,
  recommendHydration,
} from "./hydrationRecommendation.js";

import {
  getAutomaticGoal,
  SAFETY_QUESTIONS,
} from "./hydrationGoalSession.js";

export function getPersonalizedGoal(input) {
  const automatic = getAutomaticGoal(input);

  if (
    automatic.goalStatus !== "active" ||
    input.review?.mode !== "custom"
  ) {
    return automatic;
  }

  const answers = Object.fromEntries(
    SAFETY_QUESTIONS.map(({ key }) => [
      key,
      input.review.answers[key],
    ])
  );

  return recommendHydration({
    profile: input.profile,

    preferences: {
      ...DEFAULT_HYDRATION_PREFERENCES,
      ...answers,
      goalMode: "custom",
      customGoalMl: input.review.customGoalMl,
      safetyReviewedAt: input.review.reviewedAt,
    },

    today: new Date(input.date + "T12:00:00"),

    dataVerified: input.dataVerified === true,

    safetyReviewCurrent: true,
  });
}
