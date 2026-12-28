import {
  DEFAULT_HYDRATION_PREFERENCES,
  recommendHydration,
} from "./hydrationRecommendation.js";

export const SAFETY_QUESTIONS = Object.freeze([
  {
    key: "fluidRestrictionStatus",
    label: "Has a healthcare professional prescribed a fluid restriction?",
  },
  {
    key: "fluidRelatedMedicalStatus",
    label: "Do you have a condition or take medication that affects your fluid needs?",
  },
  {
    key: "pregnancyStatus",
    label: "Are you currently pregnant?",
  },
  {
    key: "breastfeedingStatus",
    label: "Are you currently breastfeeding?",
  },
]);

export function emptySafetyAnswers() {
  return Object.fromEntries(
    SAFETY_QUESTIONS.map(({ key }) => [key, "unknown"])
  );
}

export function validSafetyAnswers(answers) {
  return SAFETY_QUESTIONS.every(({ key }) =>
    ["yes", "no", "unknown"].includes(answers?.[key])
  );
}

export function makeSafetyReviewKey({
  uid,
  session,
  date,
  profile,
}) {
  if (!uid || !date || !profile) return null;

  return JSON.stringify([
    uid,
    session,
    date,
    profile.dateOfBirth ?? null,
    profile.healthConditions ?? null,
    profile.otherCondition ?? null,
    profile.medications ?? null,
    profile.previousSurgeries ?? null,
    profile.medicalHistory ?? null,
  ]);
}

export function getAutomaticGoal({
  profile,
  review,
  reviewKey,
  date,
  dataVerified,
}) {
  const current = Boolean(
    reviewKey &&
    review?.key === reviewKey &&
    validSafetyAnswers(review.answers) &&
    review.reviewedAt
  );

  const answers = current
    ? Object.fromEntries(
        SAFETY_QUESTIONS.map(({ key }) => [
          key,
          review.answers[key],
        ])
      )
    : emptySafetyAnswers();

  return recommendHydration({
    profile,
    preferences: {
      ...DEFAULT_HYDRATION_PREFERENCES,
      ...answers,
      goalMode: "automatic",
      safetyReviewedAt: current
        ? review.reviewedAt
        : null,
    },
    today: new Date(date + "T12:00:00"),
    dataVerified: dataVerified === true,
    safetyReviewCurrent: current,
  });
}
