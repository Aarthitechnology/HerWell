import test from "node:test";
import assert from "node:assert/strict";
import {
  getAutomaticGoal,
  makeSafetyReviewKey,
  emptySafetyAnswers,
  validSafetyAnswers
} from "../src/services/hydrationGoalSession.js";
import {
  calculateHydrationProgress
} from "../src/services/hydrationRecommendation.js";

const date = "2026-12-27";

const profile = {
  dateOfBirth: "2005-10-08",
  healthConditions: ["None"],
  medications: []
};

const noAnswers = Object.fromEntries(
  Object.keys(emptySafetyAnswers()).map(k => [k, "no"])
);

function key(p = profile, overrides = {}) {
  return makeSafetyReviewKey({
    uid: "test-user",
    session: 1,
    date,
    profile: p,
    ...overrides
  });
}

function reviewed({
  p = profile,
  answers = {},
  verified = true,
  reviewKey = key(p),
  overrides = {}
} = {}) {
  return getAutomaticGoal({
    profile: p,
    date,
    dataVerified: verified,
    reviewKey,
    review: {
      key: reviewKey,
      answers: { ...noAnswers, ...answers },
      reviewedAt: "2026-12-27T08:00:00Z"
    },
    ...overrides
  });
}

function blocked(goal) {
  assert.equal(goal.goalMl, null);
  assert.notEqual(goal.goalStatus, "active");
  assert.equal(
    calculateHydrationProgress(500, goal).progressPercent,
    null
  );
}

test("Unreviewed goal blocked", () =>
  blocked(reviewed({overrides:{review:null}})));

test("Valid adult automatic goal", () => {
  const goal = reviewed();
  assert.equal(goal.goalMl, 2200);
  assert.equal(goal.goalType, "wellnessTarget");
  assert.equal(goal.goalBasis, "allBeverages");
});

test("Pregnancy reference", () =>
  assert.equal(reviewed({answers:{pregnancyStatus:"yes"}}).goalMl,2300));

test("Breastfeeding reference", () =>
  assert.equal(reviewed({answers:{breastfeedingStatus:"yes"}}).goalMl,3100));

test("Conflicting life-stage answers blocked", () =>
  blocked(reviewed({answers:{pregnancyStatus:"yes",breastfeedingStatus:"yes"}})));

test("Unknown fluid restriction blocked", () =>
  blocked(reviewed({answers:{fluidRestrictionStatus:"unknown"}})));

test("Prescribed restriction blocked", () => {
  const goal = reviewed({
    answers:{
      fluidRestrictionStatus:"yes",
      clinicianGoalMl:1500,
      clinicianGoalScope:"beveragesOnly"
    }
  });
  blocked(goal);
  assert.equal(goal.safetyStatus,"restricted");
});

test("Medical condition blocks goal", () =>
  blocked(reviewed({answers:{fluidRelatedMedicalStatus:"yes"}})));

test("Unknown medical status blocked", () =>
  blocked(reviewed({answers:{fluidRelatedMedicalStatus:"unknown"}})));

test("Unknown pregnancy status blocked", () =>
  blocked(reviewed({answers:{pregnancyStatus:"unknown"}})));

test("Unknown breastfeeding status blocked", () =>
  blocked(reviewed({answers:{breastfeedingStatus:"unknown"}})));

test("Missing date of birth blocked", () =>
  blocked(reviewed({p:{...profile,dateOfBirth:""}})));

test("Invalid date of birth blocked", () =>
  blocked(reviewed({p:{...profile,dateOfBirth:"2005-02-30"}})));

test("Missing health conditions blocked", () =>
  blocked(reviewed({p:{...profile,healthConditions:[]}})));

test("Medical risk condition blocked", () =>
  blocked(reviewed({p:{...profile,healthConditions:["Kidney disease"]}})));

test("Unknown health condition blocked", () =>
  blocked(reviewed({p:{...profile,healthConditions:["Other condition"]}})));

test("Age under 10 blocked", () =>
  blocked(reviewed({p:{...profile,dateOfBirth:"2018-12-27"}})));

test("Young teen educational reference", () => {
  const goal = reviewed({
    p:{...profile,dateOfBirth:"2014-12-27"}
  });
  blocked(goal);
  assert.equal(goal.suggestedGoalMl,1600);
});

test("Older teen educational reference", () => {
  const goal = reviewed({
    p:{...profile,dateOfBirth:"2010-12-27"}
  });
  blocked(goal);
  assert.equal(goal.suggestedGoalMl,1800);
});

test("18-year-old eligibility", () =>
  assert.equal(reviewed({p:{...profile,dateOfBirth:"2008-12-27"}}).goalMl,1800));

test("Unverified information blocked", () =>
  blocked(reviewed({verified:false})));

test("Verified information restores eligibility", () =>
  assert.equal(reviewed({verified:true}).goalMl,2200));

test("Account switch invalidates review", () =>
  blocked(reviewed({overrides:{reviewKey:key(profile,{uid:"other"})}})));

test("Session switch invalidates review", () =>
  blocked(reviewed({overrides:{reviewKey:key(profile,{session:2})}})));

test("New date invalidates review", () =>
  blocked(reviewed({
    overrides:{
      reviewKey:key(profile,{date:"2026-12-28"}),
      date:"2026-12-28"
    }
  })));

test("Health profile change invalidates review", () => {
  const changed = {
    ...profile,
    medications:[
      {name:"example",dosage:"",frequency:""}
    ]
  };
  blocked(reviewed({
    overrides:{
      profile:changed,
      reviewKey:key(changed)
    }
  }));
});

test("Display name change does not invalidate review", () => {
  assert.equal(
    key({...profile,name:"Example",photoURL:"example"}),
    key()
  );
});

test("Invalid safety answers blocked", () => {
  assert.equal(
    validSafetyAnswers({...noAnswers,pregnancyStatus:"maybe"}),
    false
  );
  blocked(reviewed({answers:{pregnancyStatus:"maybe"}}));
});

test("Custom mode cannot override automatic goal", () =>
  assert.equal(
    reviewed({
      answers:{goalMode:"custom",customGoalMl:5000}
    }).goalMl,
    2200
  ));

test("Hydration progress calculation", () => {
  const result = calculateHydrationProgress(500,reviewed());
  assert.equal(result.remainingMl,1700);
  assert.equal(Math.floor(result.progressPercent),22);
  assert.equal(result.goalAchieved,false);
});

test("Goal achievement and maximum glass fill", () => {
  const goal = reviewed();
  assert.equal(calculateHydrationProgress(2199,goal).goalAchieved,false);
  assert.equal(calculateHydrationProgress(2200,goal).goalAchieved,true);
  const over = calculateHydrationProgress(2500,goal);
  assert.equal(over.remainingMl,0);
  assert.equal(over.fillPercent,100);
});
