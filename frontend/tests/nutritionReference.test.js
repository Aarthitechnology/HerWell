import test from "node:test";
import assert from "node:assert/strict";
import { ageFromDob, profileKey, nutritionStatus, foodExamples, educationalFoods, groupedFoodSources, nutrientReference, NUTRIENTS, REFERENCE_URL } from "../src/services/nutritionReference.js";
const now = new Date(2026,11,30,12);
const p = {dateOfBirth:"2005-10-08", dietaryPreference:"Vegetarian", healthConditions:["None"], otherCondition:"", medications:[], foodAllergies:["None"], otherFoodAllergy:"", medicalHistory:"", previousSurgeries:""};
const answers = { lifeStage:"no", medical:"no", allergy:"no" };
const status = (profile=p, overrides={}) => nutritionStatus({ profile, verified:true, answers, key:"current", confirmedKey:"current", now, ...overrides }).code;
test("Recalculate age from DOB, not stored age", () => { assert.equal(ageFromDob(p.dateOfBirth,now),21); assert.equal(ageFromDob("2005-12-31",now),20); assert.equal(ageFromDob("2026-02-30",now),null); assert.equal(ageFromDob("2027-01-01",now),null); });
test("Eligible adult profile requires confirmed safety", () => { assert.equal(status(),"ready"); assert.equal(status(p,{confirmedKey:""}),"review"); assert.equal(status(p,{answers:{...answers,lifeStage:"unknown"}}),"review"); });
test("Unverified profile cannot select a reference or food catalogue", () => {assert.equal(status(p,{verified:false}),"unverified"); assert.equal(nutrientReference({profile:p,verified:false,now}),null); assert.deepEqual(educationalFoods(p,false),[]);});
test("Age groups out of scope have no personalized food clearance", () => { assert.equal(status({...p,dateOfBirth:"2009-01-01"}),"age"); assert.equal(status({...p,dateOfBirth:"1970-01-01"}),"age"); });
test("Medical conditions, medications and history pause suggestions", () => { assert.equal(status({...p,healthConditions:["Anemia"]}),"professional"); assert.equal(status({...p,medications:[{name:"medicine"}]}),"professional"); assert.equal(status({...p,medicalHistory:"Needs follow-up"}),"professional"); });
test("All positive current safety answers block suggestions", () => { for(const k of Object.keys(answers)) assert.equal(status(p,{answers:{...answers,[k]:"yes"}}),"professional"); });
test("Missing or ambiguous allergy details require review", () => { assert.equal(status({...p,foodAllergies:[]}),"details"); assert.equal(status({...p,foodAllergies:["Milk","None"]}),"details"); assert.equal(status({...p,otherFoodAllergy:"sesame"}),"details"); });
test("Dietary preference and allergy filtering", () => { assert.ok(foodExamples(p).some(x=>x.name==="Milk or plain curd")); assert.ok(foodExamples({...p,dietaryPreference:"Vegan"}).every(x=>x.type==="plant")); assert.ok(foodExamples({...p,foodAllergies:["Milk"]}).every(x=>x.type!=="dairy")); assert.ok(foodExamples({...p,dietaryPreference:"Eggetarian",foodAllergies:["Eggs"]}).every(x=>x.type!=="egg")); assert.ok(foodExamples({...p,dietaryPreference:"Non-Vegetarian",foodAllergies:["Seafood"]}).every(x=>x.type!=="fish")); });
test("Other allergy suppresses food examples", () => assert.deepEqual(foodExamples({...p,otherFoodAllergy:"sesame"}),[]));
test("Profile changes alter confirmation key; stored age and BMI do not", () => { assert.notEqual(profileKey(p),profileKey({...p,dietaryPreference:"Vegan"})); assert.equal(profileKey(p),profileKey({...p,age:99,bmi:0})); });
const row = (profile,key) => nutrientReference({profile,verified:true,now})?.rows.find(n=>n.key===key);
test("Revised adult reference values and units match FSSAI Annexure IA", () => { assert.equal(row(p,"protein").amount,46); assert.equal(row(p,"iron").amount,29); assert.equal(row(p,"vitD").unit,"IU"); assert.equal(row(p,"folate").unit,"mcg"); assert.equal(row(p,"fiber").amount,"25-40"); assert.equal(row(p,"fiber").kind,"AI"); assert.equal(row(p,"zinc").amount,13.2); assert.match(REFERENCE_URL,/fssai\.gov\.in.*#page=2/); });
test("Missing allergy selection does not hide the educational reference table", () => { const profile={...p,foodAllergies:[]}; assert.equal(status(profile),"details"); assert.equal(row(profile,"calcium").amount,1000); assert.deepEqual(foodExamples(profile),[]); assert.ok(educationalFoods(profile,true).length>0); });
test("Age-specific row selection uses actual DOB", () => { assert.equal(row({...p,dateOfBirth:"2015-01-01"},"calcium").amount,850); assert.equal(row({...p,dateOfBirth:"2012-01-01"},"protein").amount,43); assert.equal(row({...p,dateOfBirth:"2009-01-01"},"iron").amount,32); assert.equal(row({...p,dateOfBirth:"2009-12-31"},"calcium").amount,1050); });
test("Unsupported ages or invalid dates are not assigned numerical references", () => { for(const dob of ["1970-01-01","2020-01-01","2026-02-30"]) assert.equal(nutrientReference({profile:{...p,dateOfBirth:dob},verified:true,now}),null); });
test("Adults with medical conditions see only general age reference, not food clearance", () => { const profile={...p,healthConditions:["Anemia"]}; assert.equal(status(profile),"professional"); assert.equal(row(profile,"iron").amount,29); });
test("Educational examples respect recorded diet even with missing allergy review", () => { const vegan=educationalFoods({...p,dietaryPreference:"Vegan",foodAllergies:[]},true); assert.ok(vegan.length); assert.ok(vegan.every(f=>f.type==="plant")); });
test("Recognized food allergens are excluded in educational catalogue", () => { const data=educationalFoods({...p,dietaryPreference:"Non-Vegetarian",foodAllergies:["Milk","Wheat","Gluten","Peanuts","Tree nuts","Soy","Eggs","Seafood"]},true); assert.ok(data.length); assert.ok(data.every(f=>!f.tags.some(t=>["Milk","Wheat","Gluten","Peanuts","Tree nuts","Soy","Eggs","Seafood"].includes(t))&&!f.variable)); });
test("Unmapped or custom allergies suppress the food catalogue", () => { assert.deepEqual(educationalFoods({...p,otherFoodAllergy:"sesame"},true),[]); assert.deepEqual(educationalFoods({...p,foodAllergies:["Other"]},true),[]); });
test("All twelve nutrient groups have reference links and grouped ingredients", () => { const groups=groupedFoodSources(educationalFoods(p,true)); assert.equal(groups.length,NUTRIENTS.length); assert.equal(groups.length,12); assert.ok(groups.every(g=>g.source.startsWith("https://")&&g.groups.length)); const calcium=groups.find(g=>g.key==="calcium"); assert.ok(calcium.groups.find(g=>g.name==="Cereals and millets").items.some(i=>i.includes("Ragi"))); });
test("Finite reference amounts and correct row count for each supported age", () => { for(const dob of ["2015-01-01","2012-01-01","2009-01-01","2005-10-08"]){ const r=nutrientReference({profile:{...p,dateOfBirth:dob},verified:true,now}); assert.equal(r.rows.length,12); assert.ok(r.rows.every(n=>typeof n.amount==="number" ? Number.isFinite(n.amount)&&n.amount>0 : n.amount==="25-40")); } });

import { catalogueAllergyMode } from "../src/services/nutritionReference.js";
import { healthGuidance, localAlternatives } from "../src/services/nutritionGuidance.js";
test("Berry allergy permits only cautiously filtered education, not personal food clearance", () => {
  const profile={...p,foodAllergies:["Milk"],otherFoodAllergy:" All Berries "};
  const foods=educationalFoods(profile,true);
  assert.equal(catalogueAllergyMode(profile),"fruit-excluded");
  assert.ok(foods.length);
  assert.ok(foods.every(f=>f.group!=="Fruits"&&!f.variable&&f.type!=="dairy"));
  assert.ok(foods.some(f=>f.name.includes("Potato")&&f.nutrients.includes("vitC")));
  assert.deepEqual(foodExamples(profile),[]);
  assert.equal(status(profile),"details");
});
test("Additional unsupported allergy still suppresses both catalogues", () => {
  const profile={...p,foodAllergies:["Other"],otherFoodAllergy:"All berries"};
  assert.equal(catalogueAllergyMode(profile),"unmapped");
  assert.deepEqual(educationalFoods(profile,true),[]);
  assert.deepEqual(foodExamples(profile),[]);
});
test("Berry allergy handling never bypasses online verification", () => {
  assert.deepEqual(educationalFoods({...p,otherFoodAllergy:"All berries"},false),[]);
});
test("All supported conditions have a distinct or shared evidence-linked card", () => {
  for(const name of ["PCOS","PCOD","Diabetes","Thyroid disorder","High blood pressure","Low blood pressure","Anemia"]) {
    const profile={...p,healthConditions:[name]};
    const cards=healthGuidance(profile,true);
    assert.equal(cards.length,1);
    assert.match(cards[0].source,/^https:/);
    assert.equal(status(profile),"professional");
  }
});
test("Multiple conditions retain guidance without duplicating PCOS and PCOD", () => {
  const profile={...p,healthConditions:["PCOS","PCOD","Diabetes","Anemia"]};
  assert.equal(healthGuidance(profile,true).length,3);
});
test("Incomplete details, medication and life stage get cautious guidance", () => {
  const profile={...p,healthConditions:[],medications:[{name:"test"}]};
  assert.deepEqual(healthGuidance(profile,true,{lifeStage:"yes"}).map(c=>c.key),["medical-review","medications","life-stage"]);
  assert.deepEqual(healthGuidance(profile,false),[]);
  assert.deepEqual(healthGuidance(p,true),[]);
});
test("Affordable alternatives only use catalogue entries with matching nutrients", () => {
  const foods=educationalFoods({...p,dietaryPreference:"Vegan",foodAllergies:["Wheat","Gluten"],otherFoodAllergy:"All berries"},true);
  const alternatives=localAlternatives(foods);
  assert.ok(alternatives.length);
  for(const group of alternatives) {
    assert.ok(group.options.length>=2);
    for(const name of group.options) assert.ok(foods.some(f=>f.name===name&&f.nutrients.includes(group.key)));
  }
  assert.deepEqual(localAlternatives([]),[]);
});
