// Educational reference values, not individualized prescriptions.
// Revised FSSAI Annexure IA, 2 August 2021, ICMR-NIN 2020 reference values.
export const REFERENCE_URL = "https://www.fssai.gov.in/upload/advisories/2021/08/6109077a384adDirection_RDA_02_08_2021.pdf#page=2";
export const FOOD_GUIDE_URL = "https://nin.res.in/dietaryguidelines/pdfjs/locale/DGI_2024.pdf";
export const DIETS = ["Vegetarian", "Non-Vegetarian", "Eggetarian", "Vegan"];
const ALLERGIES = ["Milk", "Peanuts", "Tree nuts", "Soy", "Wheat", "Gluten", "Eggs", "Seafood"];
export const QUESTIONS = [
  { key: "lifeStage", label: "Are you pregnant, breastfeeding, planning pregnancy, or experiencing perimenopause or menopause?" },
  { key: "medical", label: "Do you have a special diet, an eating-related health concern, or a condition or medication that affects nutrition?" },
  { key: "allergy", label: "Do you have any food allergies or intolerances not listed in your Personal Details?" },
];
// Values from FSSAI's revised ICMR-NIN 2020 Annexure IA (2 August 2021), page 2.
// For adults the fiber range is the AI across work categories, not an individual goal.
export const NUTRIENTS = [
  { key: "protein", name: "Protein", unit: "g", note: "Growth, tissue maintenance and repair" },
  { key: "fiber", name: "Dietary fibre", unit: "g", note: "Digestive health", kind: "AI" },
  { key: "calcium", name: "Calcium", unit: "mg", note: "Bones and teeth" },
  { key: "iron", name: "Iron", unit: "mg", note: "Red blood cell function" },
  { key: "magnesium", name: "Magnesium", unit: "mg", note: "Muscle and nerve function" },
  { key: "zinc", name: "Zinc", unit: "mg", note: "Immune function and growth" },
  { key: "iodine", name: "Iodine", unit: "mcg", note: "Thyroid hormone production" },
  { key: "folate", name: "Folate", unit: "mcg", note: "Cell growth and division" },
  { key: "vitA", name: "Vitamin A", unit: "mcg", note: "Vision and immune function" },
  { key: "vitC", name: "Vitamin C", unit: "mg", note: "Helps absorb iron from plant foods" },
  { key: "vitB12", name: "Vitamin B12", unit: "mcg", note: "Blood and nerve health" },
  { key: "vitD", name: "Vitamin D", unit: "IU", note: "Bone health" },
];
const REFERENCE_GROUPS = [
  { min: 10, max: 12, label: "Girls aged 10-12", weight: 36.4, values: [33,30,850,28,250,8.5,100,225,790,50,2.2,600] },
  { min: 13, max: 15, label: "Girls aged 13-15", weight: 49.6, values: [43,36,1000,30,340,12.8,140,245,890,65,2.2,600] },
  { min: 16, max: 18, label: "Girls aged 16-18", weight: 55.7, values: [46,38,1050,32,380,14.2,140,270,860,70,2.2,600] },
  { min: 19, max: 49, label: "Adult women (standard reference)", weight: 55, values: [46,"25-40",1000,29,370,13.2,140,220,840,65,2.2,600] },
];
export function nutrientReference({profile, verified, now = new Date()} = {}) {
  if (!verified || !profile) return null;
  const age = ageFromDob(profile.dateOfBirth, now);
  const group = age === null ? null : REFERENCE_GROUPS.find(g => age >= g.min && age <= g.max);
  if (!group) return null;
  return {age, label: group.label, weight: group.weight, rows: NUTRIENTS.map((n,i) => ({...n, kind:n.kind || "RDA", amount:group.values[i]}))};
}
// Examples of food sources, not serving prescriptions or complete recipes.
// Food group/nutrient relationships: ICMR-NIN DGI 2024 and NIH ODS fact sheets.
export const FOOD_SOURCES = {
  protein: FOOD_GUIDE_URL,
  fiber: FOOD_GUIDE_URL,
  calcium: FOOD_GUIDE_URL,
  iron: FOOD_GUIDE_URL,
  magnesium: "https://ods.od.nih.gov/factsheets/Magnesium-Consumer/",
  zinc: "https://ods.od.nih.gov/factsheets/Zinc-Consumer/",
  iodine: "https://ods.od.nih.gov/factsheets/Iodine-Consumer/",
  folate: FOOD_GUIDE_URL,
  vitA: "https://ods.od.nih.gov/factsheets/VitaminA-Consumer/",
  vitC: "https://ods.od.nih.gov/factsheets/VitaminC-HealthProfessional/",
  vitB12: "https://ods.od.nih.gov/factsheets/VitaminB12-Consumer/",
  vitD: "https://ods.od.nih.gov/factsheets/VitaminD-Consumer/",
};
const FOOD = [
  {name:"Thoor dal",group:"Pulses and legumes",type:"plant",tags:[],nutrients:["protein","fiber","iron","folate","magnesium","zinc"]},
  {name:"Green gram",group:"Pulses and legumes",type:"plant",tags:[],nutrients:["protein","fiber","iron","folate","magnesium","zinc"]},
  {name:"Chickpeas",group:"Pulses and legumes",type:"plant",tags:[],nutrients:["protein","fiber","iron","folate","magnesium","zinc"]},
  {name:"Kidney beans",group:"Pulses and legumes",type:"plant",tags:[],nutrients:["protein","fiber","iron","folate","magnesium","zinc"]},
  {name:"Cowpeas",group:"Pulses and legumes",type:"plant",tags:[],nutrients:["protein","fiber","iron","folate"]},
  {name:"Soybeans",group:"Pulses and legumes",type:"plant",tags:["Soy"],nutrients:["protein","fiber","iron","folate","magnesium","zinc"]},
  {name:"Ragi",group:"Cereals and millets",type:"plant",tags:[],nutrients:["calcium","fiber"]},
  {name:"Whole wheat",group:"Cereals and millets",type:"plant",tags:["Wheat","Gluten"],nutrients:["fiber","magnesium","zinc"]},
  {name:"Brown rice",group:"Cereals and millets",type:"plant",tags:[],nutrients:["fiber","magnesium"]},
  {name:"Oats",group:"Cereals and millets",type:"plant",tags:["Gluten"],nutrients:["fiber","magnesium"]},
  {name:"Amaranth leaves",group:"Vegetables and greens",type:"plant",tags:[],nutrients:["calcium","iron","folate","vitA"]},
  {name:"Spinach",group:"Vegetables and greens",type:"plant",tags:[],nutrients:["iron","folate","magnesium","vitA"]},
  {name:"Carrot",group:"Vegetables and greens",type:"plant",tags:[],nutrients:["vitA"]},
  {name:"Sweet potato",group:"Vegetables and greens",type:"plant",tags:[],nutrients:["vitA","fiber"]},
  {name:"Potato",group:"Vegetables and greens",type:"plant",tags:[],nutrients:["vitC"]},
  {name:"Broccoli",group:"Vegetables and greens",type:"plant",tags:[],nutrients:["vitC"]},
  {name:"Guava",group:"Fruits",type:"plant",tags:[],nutrients:["vitC","fiber"]},
  {name:"Amla",group:"Fruits",type:"plant",tags:[],nutrients:["vitC"]},
  {name:"Orange or lemon",group:"Fruits",type:"plant",tags:[],nutrients:["vitC"]},
  {name:"Sesame seeds",group:"Nuts and seeds",type:"plant",tags:["Sesame"],nutrients:["calcium","magnesium"]},
  {name:"Peanuts",group:"Nuts and seeds",type:"plant",tags:["Peanuts"],nutrients:["protein","fiber","magnesium","folate","zinc"]},
  {name:"Almonds",group:"Nuts and seeds",type:"plant",tags:["Tree nuts"],nutrients:["magnesium","fiber","zinc"]},
  {name:"Milk or plain curd",group:"Dairy",type:"dairy",tags:["Milk"],nutrients:["protein","calcium","vitB12","iodine","zinc"]},
  {name:"Cooked eggs",group:"Eggs",type:"egg",tags:["Eggs"],nutrients:["protein","vitB12","vitD","iodine","zinc"]},
  {name:"Cooked oily fish (e.g. sardines)",group:"Fish and meat",type:"fish",tags:["Seafood"],nutrients:["protein","vitB12","vitD","iodine"]},
  {name:"Cooked chicken",group:"Fish and meat",type:"meat",tags:[],nutrients:["protein","vitB12","zinc"]},
  {name:"Iodized salt (not extra salt)",group:"Other food sources",type:"plant",tags:[],nutrients:["iodine"]},
  {name:"Plant-based B12-fortified product (check label)",group:"Fortified foods",type:"plant",tags:[],variable:true,nutrients:["vitB12"]},
  {name:"Plant-based vitamin D-fortified product (check label)",group:"Fortified foods",type:"plant",tags:[],variable:true,nutrients:["vitD"]},
];
export function localDate(date = new Date()) {
  return [date.getFullYear(), String(date.getMonth()+1).padStart(2,"0"), String(date.getDate()).padStart(2,"0")].join("-");
}
export function ageFromDob(dob, now = new Date()) {
  if (typeof dob !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(dob) || !(now instanceof Date) || !Number.isFinite(now.getTime())) return null;
  const [y,m,d] = dob.split("-").map(Number);
  const birth = new Date(y,m-1,d,12);
  if (localDate(birth) !== dob || dob > localDate(now)) return null;
  const age = now.getFullYear()-y - (now.getMonth()+1 < m || (now.getMonth()+1 === m && now.getDate() < d) ? 1 : 0);
  return age >= 0 && age <= 120 ? age : null;
}
export function profileKey(profile) {
  if (!profile) return "";
  return JSON.stringify([profile.dateOfBirth, profile.dietaryPreference, profile.healthConditions, profile.otherCondition,
    profile.medications, profile.foodAllergies, profile.otherFoodAllergy, profile.medicalHistory, profile.previousSurgeries]);
}
function knownAllergies(profile) {
  const list = profile?.foodAllergies;
  if (!Array.isArray(list) || !list.length || typeof profile.otherFoodAllergy !== "string" || profile.otherFoodAllergy.trim()) return null;
  if (list.length === 1 && list[0] === "None") return [];
  if (list.every(item => ALLERGIES.includes(item))) return list;
  return null;
}
export function nutritionStatus({ profile, verified, answers, confirmedKey, key, now = new Date() }) {
  if (!verified || !profile) return { code: "unverified", reason: "Wait for an online, verified Personal Details profile." };
  const age = ageFromDob(profile.dateOfBirth, now);
  if (age === null) return { code: "details", reason: "Complete your date of birth in Personal Details." };
  if (age < 19 || age > 49) return { code: "age", reason: "Individualized food guidance is not enabled for your age group. Use the age-group reference only as education where available." };
  if (!DIETS.includes(profile.dietaryPreference) || knownAllergies(profile) === null ||
      !Array.isArray(profile.healthConditions) || !profile.healthConditions.length ||
      !Array.isArray(profile.medications) ||
      ["otherCondition", "medicalHistory", "previousSurgeries"].some(f => typeof profile[f] !== "string")) {
    return { code: "details", reason: "Complete or clarify health conditions, medications, dietary preference and allergies in Personal Details." };
  }
  if (profile.healthConditions.length !== 1 || profile.healthConditions[0] !== "None" ||
      profile.otherCondition.trim() || profile.medicalHistory.trim() || profile.previousSurgeries.trim() ||
      profile.medications.length !== 0) {
    return { code: "professional", reason: "Your saved medical information needs individualized review. Follow your healthcare professional or registered dietitian." };
  }
  if (QUESTIONS.some(q => answers?.[q.key] === "yes")) return { code: "professional", reason: "Your current answers indicate that individualized nutrition advice or allergy review is needed." };
  if (!key || key !== confirmedKey || QUESTIONS.some(q => answers?.[q.key] !== "no")) {
    return { code: "review", reason: "Review and confirm current nutrition safety information." };
  }
  return { code: "ready", reason: "Current safety review is complete. The table remains a population reference, not a personal prescription." };
}
const DIET_TYPES = {
  "Vegan":["plant"],
  "Vegetarian":["plant","dairy"],
  "Eggetarian":["plant","dairy","egg"],
  "Non-Vegetarian":["plant","dairy","egg","fish","meat"]
};
function filterFoods(types, allergies) {
  return FOOD.filter(food => types.includes(food.type) &&
    !food.tags.some(tag => allergies.includes(tag)) &&
    !(food.variable && allergies.length > 0));
}
// Strict personalized example eligibility: call only after successful safety review.
export function foodExamples(profile) {
  if (!DIETS.includes(profile?.dietaryPreference)) return [];
  const allergies = knownAllergies(profile);
  if (allergies === null) return [];
  return filterFoods(DIET_TYPES[profile.dietaryPreference], allergies);
}
// The public educational catalogue does not depend on medical clearance.
// Apply recorded diet and recognized allergy exclusions where available, but
// never label this as allergen-safe or individually recommended.
// A broad fruit exclusion is an educational catalogue rule, NOT a medical
// classification of berries or a guarantee that remaining ingredients are safe.
export function catalogueAllergyMode(profile) {
  const raw = typeof profile?.otherFoodAllergy === "string" ? profile.otherFoodAllergy.trim() : "";
  const list = Array.isArray(profile?.foodAllergies) ? profile.foodAllergies : [];
  const unmapped = [...list.filter(a => a !== "None" && !ALLERGIES.includes(a)), ...(raw ? [raw] : [])];
  if (!unmapped.length) return "standard";
  if (unmapped.every(a => typeof a === "string" && ["all berries","berries","berry allergy"].includes(a.trim().toLowerCase()))) return "fruit-excluded";
  return "unmapped";
}
export function educationalFoods(profile, verified) {
  if (!verified || !profile) return [];
  const types = DIETS.includes(profile.dietaryPreference) ? DIET_TYPES[profile.dietaryPreference] : ["plant"];
  const allergies = Array.isArray(profile.foodAllergies) ? profile.foodAllergies.filter(a => ALLERGIES.includes(a)) : [];
  const mode = catalogueAllergyMode(profile);
  if (mode === "unmapped") return [];
  return filterFoods(types, allergies).filter(food =>
    mode !== "fruit-excluded" || (food.group !== "Fruits" && !food.variable));
}
export function groupedFoodSources(foods) {
  return NUTRIENTS.map(n => {
    const groups = new Map();
    for (const food of foods) {
      if (!food.nutrients.includes(n.key)) continue;
      if (!groups.has(food.group)) groups.set(food.group,[]);
      groups.get(food.group).push(food.name);
    }
    return {...n, groups:[...groups].map(([name, items])=>({name,items})), source:FOOD_SOURCES[n.key]};
  });
}
