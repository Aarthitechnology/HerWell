// Condition-specific education, not a diagnosis, treatment or food prescription.
import {FOOD_GUIDE_URL, FOOD_SOURCES, NUTRIENTS} from "./nutritionReference.js";

const PCOS_SOURCE = "https://pmc.ncbi.nlm.nih.gov/articles/PMC11548354/";
const CONDITION_GUIDANCE = {
  "PCOS": {
    title: "PCOS / PCOD",
    note: "No single special diet is established as best for PCOS. Discuss a flexible and sustainable eating pattern that fits your needs and preferences with your healthcare team.",
    source: PCOS_SOURCE, sourceName: "2023 international PCOS guideline overview"
  },
  "Thyroid disorder": {
    title: "Thyroid health",
    note: "Nutrition advice depends on the thyroid disorder and treatment. Excess iodine can worsen some thyroid conditions; ask your clinician before using iodine supplements or changing your diet.",
    source: "https://www.niddk.nih.gov/health-information/endocrine-diseases/hypothyroidism", sourceName: "NIDDK: hypothyroidism and nutrition"
  },
  "Diabetes": {
    title: "Diabetes",
    note: "Carbohydrates affect blood glucose. Meal composition and timing should be planned with your diabetes care team, taking your medication and individual circumstances into account.",
    source: "https://www.niddk.nih.gov/health-information/diabetes/overview/healthy-living-with-diabetes", sourceName: "NIDDK: healthy living with diabetes"
  },
  "High blood pressure": {
    title: "High blood pressure",
    note: "A high-salt diet is a risk factor for high blood pressure. Discuss suitable sodium guidance with your clinician rather than changing salt intake or medication based on this page.",
    source: "https://www.nhs.uk/conditions/high-blood-pressure/", sourceName: "NHS: high blood pressure"
  },
  "Low blood pressure": {
    title: "Low blood pressure",
    note: "Low blood pressure can have different causes, including medicines and other conditions. Ask your clinician for guidance suited to the cause; this app does not assign extra salt or fluid.",
    source: "https://www.nhs.uk/conditions/low-blood-pressure-hypotension/", sourceName: "NHS: low blood pressure"
  },
  "Anemia": {
    title: "Anemia",
    note: "Anemia has several possible causes and is not necessarily iron deficiency. A clinician can establish the cause and recommend appropriate care. Do not start supplements based on these reference values.",
    source: "https://www.nhlbi.nih.gov/health/anemia/causes", sourceName: "NHLBI: causes of anemia"
  }
};
export function healthGuidance(profile, verified, answers = {}) {
  if (!verified || !profile) return [];
  const conditions = Array.isArray(profile.healthConditions) ? profile.healthConditions : [];
  const keys = [...new Set(conditions.map(c => c === "PCOD" ? "PCOS" : c))];
  const cards = keys.filter(c => Object.hasOwn(CONDITION_GUIDANCE,c)).map(c => ({key:c,...CONDITION_GUIDANCE[c]}));
  if (!conditions.length || (conditions.includes("None") && conditions.length !== 1) ||
      keys.some(c => c !== "None" && !Object.hasOwn(CONDITION_GUIDANCE,c)) ||
      typeof profile.otherCondition !== "string" || profile.otherCondition.trim() ||
      profile.medicalHistory || profile.previousSurgeries || answers.medical === "yes") {
    cards.push({key:"medical-review", title:"Additional health considerations", note:"Your health information may need individual review. Ask a qualified dietitian or healthcare professional about nutrition needs for your specific circumstances."});
  }
  if (Array.isArray(profile.medications) && profile.medications.length > 0) {
    cards.push({key:"medications", title:"Medication review", note:"Ask your pharmacist or healthcare professional about food and medicine interactions. Do not change your medication or timing based on this page."});
  }
  if (answers.lifeStage === "yes") cards.push({key:"life-stage",title:"Life-stage nutrition",note:"Your current life stage may require different reference values and individualized support. The standard age-group table is not a life-stage prescription."});
  return cards;
}
// Options appear only if present in the already-filtered catalogue.
// No price estimates, equal-portion swaps or promises of nutritional equivalence.
const LOCAL_GROUPS = [
  {key:"protein",title:"Everyday protein sources", choices:["Thoor dal","Green gram","Chickpeas","Cowpeas"]},
  {key:"calcium",title:"Calcium-containing staples",choices:["Ragi","Amaranth leaves","Sesame seeds","Milk or plain curd"]},
  {key:"iron",title:"Plant sources of iron",choices:["Thoor dal","Chickpeas","Amaranth leaves","Spinach"]},
  {key:"fiber",title:"Fibre-containing staples",choices:["Ragi","Brown rice","Whole wheat","Cowpeas"]},
  {key:"vitA",title:"Vitamin A sources",choices:["Carrot","Sweet potato","Amaranth leaves","Spinach"]},
  {key:"vitC",title:"Vitamin C sources",choices:["Guava","Amla","Orange or lemon","Potato","Broccoli"]}
];
export function localAlternatives(foods) {
  const available = new Map(foods.map(food => [food.name,food]));
  return LOCAL_GROUPS.map(group => ({
    key:group.key, title:group.title,
    nutrient:NUTRIENTS.find(n => n.key === group.key).name,
    options:group.choices.filter(name => available.get(name)?.nutrients.includes(group.key)),
    source:FOOD_SOURCES[group.key] || FOOD_GUIDE_URL
  })).filter(group => group.options.length >= 2);
}
