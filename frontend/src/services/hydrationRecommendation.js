// HerWell: population reference values, not clinical prescriptions.
export const ALGORITHM_VERSION = 1;
export const SAFETY_VERSION = 1;
export const DEFAULT_HYDRATION_PREFERENCES = Object.freeze({
  goalMode: 'automatic', customGoalMl: null,
  fluidRestrictionStatus: 'unknown', fluidRelatedMedicalStatus: 'unknown',
  pregnancyStatus: 'unknown', breastfeedingStatus: 'unknown',
  clinicianGoalMl: null, clinicianGoalScope: 'unknown',
  safetyReviewedAt: null, safetyVersion: SAFETY_VERSION,
  activitySuggestionsEnabled: true, menstrualTipsEnabled: true,
  remindersEnabled: false, reminderIntervalMinutes: 120,
  reminderStartTime: '07:00', reminderEndTime: '21:00',
});

function parseDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [y,m,d] = value.split('-').map(Number);
  const date = new Date(y,m-1,d,12);
  return date.getFullYear() === y && date.getMonth() === m-1 && date.getDate() === d ? date : null;
}
export function calculateAge(dob, today = new Date()) {
  const birth = parseDate(dob);
  if (!birth || !(today instanceof Date) || !Number.isFinite(today.getTime()) || birth > new Date(today.getFullYear(),today.getMonth(),today.getDate(),12)) return null;
  let age = today.getFullYear()-birth.getFullYear();
  if (today.getMonth()<birth.getMonth() || (today.getMonth()===birth.getMonth() && today.getDate()<birth.getDate())) age--;
  return age >= 0 && age <= 120 ? age : null;
}
export function getReferenceMl(age, pregnancy, breastfeeding) {
  if (!Number.isInteger(age) || age<10 || age>120) return null;
  if (!['yes','no'].includes(pregnancy) || !['yes','no'].includes(breastfeeding)) return null;
  if (pregnancy==='yes' && breastfeeding==='yes') return null;
  if (pregnancy==='yes' || breastfeeding==='yes') {
    if (age<19 || age>50) return null;
    return pregnancy==='yes' ? 2300 : 3100;
  }
  return age<=13 ? 1600 : age<=18 ? 1800 : 2200;
}
export function getCustomGoalRange(reference) {
  return [1600,1800,2200,2300,3100].includes(reference) ? {min: Math.ceil(reference*0.8), max: Math.floor(reference*1.2)} : null;
}
function positiveInteger(value) {
  if (typeof value==='string' && /^\d+$/.test(value.trim())) value=Number(value.trim());
  return Number.isSafeInteger(value) && value>0 ? value : null;
}
export function validateCustomGoal(value, reference) {
  const amount=positiveInteger(value), range=getCustomGoalRange(reference);
  if (!amount || !range || amount<range.min || amount>range.max) return {valid:false, amountMl:null, error:'Enter a whole-number target within the application range.'};
  return {valid:true, amountMl:amount, error:''};
}
const RISK_PATTERN = /kidney|renal|dialysis|heart failure|cardiac failure|cirrhosis|ascites|hyponatremia|hyponatraemia|siadh|diabetes insipidus|uncontrolled diabetes|fluid restriction|fluid retention/i;
// Exact known benign labels are not a medical clearance. Unknown labels require review.
const KNOWN_LABELS = new Set(['none','pcos','pcod','thyroid','thyroid disorder','hypothyroidism','hyperthyroidism','anaemia','anemia','asthma','food allergies','food allergy']);
export function screenProfile(profile) {
  if (!profile || !Array.isArray(profile.healthConditions) || !profile.healthConditions.length || !profile.healthConditions.every(x=>typeof x==='string' && x.trim())) return 'healthInformationMissing';
  const labels=profile.healthConditions.map(x=>x.trim().toLowerCase());
  const extra=[profile.otherCondition,profile.medicalHistory,profile.previousSurgeries].filter(x=>typeof x==='string').join(' ');
  if (RISK_PATTERN.test([...labels,extra].join(' '))) return 'medicalConditionReview';
  if (labels.some(x=>!KNOWN_LABELS.has(x)) || (labels.includes('none') && labels.length>1)) return 'medicalConditionReview';
  if (typeof profile.otherCondition==='string' && profile.otherCondition.trim()) return 'medicalConditionReview';
  return null;
}
export function recommendHydration({profile, preferences, today=new Date(), dataVerified=false, safetyReviewCurrent=false}={}) {
  const p={...DEFAULT_HYDRATION_PREFERENCES,...preferences};
  const age=calculateAge(profile?.dateOfBirth,today);
  const reference=getReferenceMl(age,p.pregnancyStatus,p.breastfeedingStatus);
  const base={suggestedGoalMl:null,goalMl:null,goalMode:['automatic','custom','clinician'].includes(p.goalMode)?p.goalMode:'automatic',goalStatus:'guidanceRequired',goalType:'none',goalBasis:'allBeverages',safetyStatus:'guidanceRequired',safetyReasonCodes:[],recommendationReason:'',algorithmVersion:ALGORITHM_VERSION,safetyVersion:SAFETY_VERSION};
  const block=(code,message,extra={})=>({...base,safetyReasonCodes:[code],recommendationReason:message,...extra});
  if (!dataVerified) return block('unverifiedData','Wait for verified health and preference information.');
  if (age===null || age<10) return block('invalidAge','Complete valid age information.');
  if (!safetyReviewCurrent || p.safetyVersion!==SAFETY_VERSION || !p.safetyReviewedAt) return block('safetyReviewRequired','Confirm current health and safety information.');
  if (p.fluidRestrictionStatus==='yes') {
    const allowance=positiveInteger(p.clinicianGoalMl);
    if (p.clinicianGoalScope==='beveragesOnly' && allowance) return {...base,goalMode:'clinician',goalMl:allowance,goalStatus:'active',goalType:'clinicianAllowance',safetyStatus:'restricted',safetyReasonCodes:['fluidRestriction'],recommendationReason:'Track only the beverage-specific allowance provided by your healthcare professional.'};
    return block('fluidRestriction','Follow your healthcare professional’s fluid instructions. Beverage records alone cannot measure total fluid intake.',{safetyStatus:'restricted'});
  }
  if (p.fluidRestrictionStatus!=='no') return block('restrictionUnknown','Confirm whether you have a prescribed fluid restriction.');
  const profileIssue=screenProfile(profile);
  if (profileIssue) return block(profileIssue,'Health information requires clarification or professional guidance.');
  if (p.fluidRelatedMedicalStatus!=='no') return block('medicalStatusReview','Confirm whether a condition or medication affects your fluid needs.');
  if (reference===null) return block('lifeStageReview','Additional life-stage information or professional guidance is required.');
  if (age<18) return block('minor','General age-group reference only. Seek parent or healthcare professional guidance.',{suggestedGoalMl:reference});
  if (p.goalMode==='clinician') return block('clinicianModeReview','Review the current clinician instructions and goal preference.');
  if (!['automatic','custom'].includes(p.goalMode)) return block('invalidMode','Select a valid goal mode.');
  const custom=p.goalMode==='custom'?validateCustomGoal(p.customGoalMl,reference):null;
  if (custom && !custom.valid) return block('customGoalReview','Review your custom target for the current reference.',{suggestedGoalMl:reference});
  return {...base,suggestedGoalMl:reference,goalMl:custom?custom.amountMl:reference,goalStatus:'active',goalType:'wellnessTarget',safetyStatus:'eligible',recommendationReason:custom?'User-selected wellness target within application guardrails.':'Population beverage reference for age and life stage; individual needs vary.'};
}
export function calculateHydrationProgress(totalMl, goal) {
  const total=typeof totalMl==='number' && Number.isFinite(totalMl) && totalMl>=0?totalMl:null;
  const target=goal?.goalMl;
  const empty={totalMl:total,remainingMl:null,progressPercent:null,fillPercent:null,goalAchieved:null,allowanceExceeded:null};
  if (total===null || goal?.goalStatus!=='active' || !Number.isSafeInteger(target) || target<=0 || !['wellnessTarget','clinicianAllowance'].includes(goal.goalType)) return empty;
  const percent=total/target*100;
  return {...empty,remainingMl:Math.max(0,target-total),progressPercent:percent,fillPercent:Math.min(100,percent),goalAchieved:goal.goalType==='wellnessTarget'?total>=target:null,allowanceExceeded:goal.goalType==='clinicianAllowance'?total>target:null};
}
export function getWellnessGuidance({goal,activityLogs=[],routine={},activityPreferences={},periods=[],date,preferences={}}={}) {
  if (goal?.goalStatus!=='active' || goal?.goalType!=='wellnessTarget' || goal?.safetyStatus!=='eligible') return ['Follow appropriate healthcare guidance. Beverage logging remains available.'];
  const p={...DEFAULT_HYDRATION_PREFERENCES,...preferences};
  const messages=[];
  if (p.activitySuggestionsEnabled) {
    const recovery=routine?.recoveryDay===true || routine?.pausedForToday===true || routine?.feedback==='discomfort' || activityPreferences?.hasDiscomfort===true;
    const active=Array.isArray(activityLogs) && activityLogs.some(x=>x?.date===date && x.completed===true && Number.isFinite(x.minutes) && x.minutes>0);
    if (recovery) messages.push('Prioritize recovery and follow appropriate health advice.');
    else if (active) messages.push('Activity and sweating may affect fluid needs. No fixed extra amount is assigned.');
  }
  if (p.menstrualTipsEnabled && parseDate(date) && Array.isArray(periods) && periods.some(x=>parseDate(x?.startDate) && x.startDate<=date && ((parseDate(x.endDate) && x.endDate>=date) || (!x.endDate && x.startDate===date)))) messages.push('A recorded period overlaps today. Fluid needs vary; no extra amount is automatically assigned.');
  return messages;
}



