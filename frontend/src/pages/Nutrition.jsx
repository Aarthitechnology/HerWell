import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { auth, db } from "../services/firebase";
import { ageFromDob, localDate, profileKey, nutritionStatus, foodExamples, educationalFoods, catalogueAllergyMode, groupedFoodSources, nutrientReference, NUTRIENTS, QUESTIONS, REFERENCE_URL, FOOD_GUIDE_URL } from "../services/nutritionReference.js";
import { healthGuidance, localAlternatives } from "../services/nutritionGuidance.js";
import "./Nutrition.css";

export default function Nutrition() {
  const navigate = useNavigate();
  const [account, setAccount] = useState({ pending: true, uid: null, error: false });
  const [record, setRecord] = useState(null);
  const [nutrientFilter, setNutrientFilter] = useState("all");
  const [review, setReview] = useState({ key: "", answers: {}, confirmedKey: "" });
  const [clock, setClock] = useState(() => ({ date: localDate(), online: navigator.onLine }));
  useEffect(() => onAuthStateChanged(auth, user => {
    setAccount({ pending: false, uid: user?.uid ?? null, error: false });
    setRecord(previous => previous?.uid === user?.uid ? previous : null);
    setReview({ key: "", answers: {}, confirmedKey: "" });
    if (!user) navigate("/login", { replace: true });
  }, () => setAccount({ pending: false, uid: null, error: true })), [navigate]);
  useEffect(() => {
    if (!account.uid) return;
    const uid = account.uid;
    let current = true;
    const update = value => {
      if (current && auth.currentUser?.uid === uid) setRecord({ uid, ...value });
    };
    const unsubscribe = onSnapshot(doc(db, "users", uid), { includeMetadataChanges: true }, snap => {
      update({ profile: snap.exists() ? snap.data() : null, verified: !snap.metadata.fromCache && !snap.metadata.hasPendingWrites, error: false });
    }, () => update({ profile: null, verified: false, error: true }));
    return () => { current = false; unsubscribe(); };
  }, [account.uid]);
  useEffect(() => {
    const refresh = () => setClock({ date: localDate(), online: navigator.onLine });
    const interval = window.setInterval(refresh, 1000 * 15);
    window.addEventListener("focus", refresh);
    window.addEventListener("online", refresh);
    window.addEventListener("offline", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("focus", refresh);
      window.removeEventListener("online", refresh);
      window.removeEventListener("offline", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  const profile = account.uid && record?.uid === account.uid && auth.currentUser?.uid === account.uid ? record.profile : null;
  const verified = Boolean(profile && record.verified && clock.online && clock.date === localDate());
  const key = verified ? JSON.stringify([account.uid, clock.date, profileKey(profile)]) : "";
  useEffect(() => {
    setReview({ key, answers: {}, confirmedKey: "" });
  }, [key]);
  const answers = review.key === key ? review.answers : {};
  const status = nutritionStatus({ profile, verified, answers, confirmedKey: review.confirmedKey, key });
  const age = ageFromDob(profile?.dateOfBirth);
  const reference = nutrientReference({profile, verified});
  const foods = answers.allergy === "yes" ? [] : status.code === "ready" ? foodExamples(profile) : educationalFoods(profile, verified);
  const allergyMode = catalogueAllergyMode(profile);
  const guidance = healthGuidance(profile, verified, answers);
  const alternatives = localAlternatives(foods);
  const sourceGroups = groupedFoodSources(foods).filter(n => nutrientFilter === "all" || n.key === nutrientFilter);
  const allergyLabels = Array.isArray(profile?.foodAllergies) ? profile.foodAllergies.filter(name => typeof name === "string") : [];
  if (typeof profile?.otherFoodAllergy === "string" && profile.otherFoodAllergy.trim()) allergyLabels.push(profile.otherFoodAllergy.trim());

  const canConfirm = Boolean(key && QUESTIONS.every(q => answers[q.key] === "no"));
  const eligibleReview = ["review", "ready"].includes(status.code) || (verified && review.key === key && QUESTIONS.some(q => answers[q.key] === "yes"));
  function changeAnswer(question, value) {
    setReview({ key, answers: { ...answers, [question]: value }, confirmedKey: "" });
  }

  return (
    <main className="nu-page">
      <div className="nu-shell">
        <header className="nu-header">
          <div>
            <h1>Nutrition</h1>
            <p>Understand daily nutrient references and find practical food choices.</p>
          </div>
          <button className="nu-secondary" onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
        </header>

        <section className="nu-panel" aria-labelledby="nu-profile">
          <div className="nu-section-head">
            <div>
              <h2 id="nu-profile">Your health profile</h2>
              <p>{account.error || record?.error ? "Unable to verify your profile. Check your connection and sign-in." : account.pending || (account.uid && !record) ? "Loading your profile..." : verified ? "Personal Details connected." : "Online verification required."}</p>
            </div>
            <button className="nu-secondary" onClick={() => navigate("/details")}>Open Personal Details</button>
          </div>
          {verified && <div className="nu-profile-grid">
            <div><span>Age</span><strong>{age === null ? "Not available" : age + " years"}</strong></div>
            <div><span>Food preference</span><strong>{profile.dietaryPreference || "Not recorded"}</strong></div>
            <div><span>Food allergies</span><strong>{allergyLabels.length ? allergyLabels.join(", ") : "Not reviewed"}</strong></div>
          </div>}
        </section>

        <section className="nu-panel" aria-labelledby="nu-daily">
          <h2 id="nu-daily">Daily nutrient references</h2>
          {reference ? <>
            <div className="nu-reference-heading">
              <div><span>Reference group selected from your age</span><strong>{reference.label}</strong></div>
              <div><span>Your recorded age</span><strong>{reference.age} years</strong></div>
            </div>
            <div className={"nu-notice " + (status.code === "ready" ? "nu-ready" : "")} role="status">
              {status.code === "ready"
                ? "Current safety review is complete. These are still population reference values, not a personalized prescription."
                : "General age-group reference only. Personal applicability has not been confirmed. " + status.reason}
            </div>
            <div className="nu-table-wrap">
              <table className="nu-table" aria-label={"Daily nutrient references for " + reference.label}>
                <colgroup><col className="nu-col-name"/><col className="nu-col-amount"/><col className="nu-col-role"/></colgroup>
                <thead><tr><th scope="col">Nutrient</th><th scope="col">Daily reference</th><th scope="col">Role in the body</th></tr></thead>
                <tbody>{reference.rows.map(n => <tr key={n.key}>
                  <th scope="row">{n.name}</th>
                  <td><strong>{typeof n.amount === "number" ? n.amount.toLocaleString("en-IN") : n.amount} {n.unit}</strong><span className="nu-reference-kind">{n.kind}</span></td>
                  <td>{n.note}</td>
                </tr>)}</tbody>
              </table>
            </div>
            <p className="nu-reference-note">RDA = Recommended Dietary Allowance. AI = Adequate Intake. The adult fibre range covers different work categories. Protein uses the publication's reference population, not a calculation from your weight. The standard adult row is not a pregnancy, lactation or menopause recommendation. Medical needs may require different advice.</p>
          </> : <div className="nu-notice" role="status">{status.reason} A verified age-specific reference is not available for this profile in the current version.</div>}
          <p className="nu-reference-note"><strong>Reference source:</strong> ICMR-NIN, Nutrient Requirements for Indians (2020), revised summary published by FSSAI on 2 August 2021, Annexure IA, page 2.</p>
          <a className="nu-source" href={REFERENCE_URL} target="_blank" rel="noreferrer">View the original daily nutrient reference table (PDF)</a>
        </section>

        {eligibleReview && <section className="nu-panel" aria-labelledby="nu-safety">
          <h2 id="nu-safety">Nutrition safety review</h2>
          <p>Confirm your current circumstances before viewing profile-matched food ideas. Answers are not saved and must be reviewed again after refreshing or profile changes.</p>
          <div className="nu-questions">
            {QUESTIONS.map(q => <label key={q.key}>
              <span>{q.label}</span>
              <select value={answers[q.key] || "unknown"} onChange={e => changeAnswer(q.key, e.target.value)}>
                <option value="unknown">Not sure / prefer not to answer</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </label>)}
          </div>
          <button className="nu-primary" disabled={!canConfirm} onClick={() => setReview({ key, answers, confirmedKey: key })}>Confirm current nutrition information</button>
        </section>}

        <section className="nu-panel" aria-labelledby="nu-food">
          <div className="nu-section-head">
            <div>
              <h2 id="nu-food">Easy ways to get these nutrients</h2>
              <p>Explore familiar Indian ingredients by nutrient and food group.</p>
            </div>
            <label className="nu-filter-label">Filter by nutrient
              <select value={nutrientFilter} onChange={e => setNutrientFilter(e.target.value)}>
                <option value="all">All nutrients</option>
                {NUTRIENTS.map(n => <option key={n.key} value={n.key}>{n.name}</option>)}
              </select>
            </label>
          </div>
          <div className={"nu-notice " + (status.code === "ready" ? "nu-ready" : "")}>
            {status.code === "ready"
              ? "Examples filtered by your recorded dietary preference and listed allergies."
              : "Educational food-source catalogue, not personally recommended foods. Personal suggestions remain paused. Known dietary preferences and listed allergies are used to filter examples when available."}
            {" Check every ingredient, label and preparation for allergies and cross-contact. These examples are not a complete daily meal plan."}
          </div>
          {verified && allergyMode === "fruit-excluded" && <div className="nu-notice" role="status">
            Your custom berry allergy is still recorded. This educational catalogue omits the fruit category and variable-ingredient fortified products as a precaution. Remaining examples are not confirmed allergy-safe. Confirm suitable foods with your healthcare professional; personal suggestions remain paused.
          </div>}
          {foods.length === 0 ? <p>{!verified ? "Wait for a verified profile before browsing food sources." : answers.allergy === "yes" ? "Food examples are paused because you reported an unlisted allergy or intolerance. Review Personal Details." : "No examples are displayed because your allergy details cannot be safely matched to this catalogue. Review Personal Details or consult a healthcare professional."}</p> :
            <div className="nu-source-grid">
              {sourceGroups.map(n => <article key={n.key} className="nu-food-source-card">
                <h3>{n.name}</h3>
                {n.groups.length ? <dl className="nu-food-groups">
                  {n.groups.map(g => <div key={g.name}>
                    <dt>{g.name}</dt>
                    <dd>{g.items.map(item => <span className="nu-ingredient" key={item}>{item}</span>)}</dd>
                  </div>)}
                </dl> : <p>No matching example in the current catalogue. Ask a qualified dietitian about suitable options.</p>}
                <a className="nu-source" href={n.source} target="_blank" rel="noreferrer">Food source reference</a>
              </article>)}
            </div>
          }
          <div className="nu-notice">Ordinary plant foods do not naturally provide vitamin B12. Vitamin D food sources are limited. Fortified products vary: check the nutrient, ingredients and vegan suitability on the label. Do not add extra salt to obtain iodine. Consult a dietitian if you need help meeting your needs.</div>
          <a className="nu-source" href={FOOD_GUIDE_URL} target="_blank" rel="noreferrer">Primary food guide: ICMR-NIN Dietary Guidelines for Indians (2024)</a>
        </section>
        <section className="nu-panel" aria-labelledby="nu-health">
          <h2 id="nu-health">Health-condition-aware guidance</h2>
          <p>Educational information based on recorded health details, not a change to your nutrient references or a medical diet.</p>
          {!verified ? <p>Wait for a verified profile.</p> : guidance.length ? <div className="nu-final-grid">
            {guidance.map(card => <article className="nu-final-card" key={card.key}>
              <h3>{card.title}</h3>
              <p>{card.note}</p>
              {card.source && <a className="nu-source" href={card.source} target="_blank" rel="noreferrer">{card.sourceName}</a>}
            </article>)}
          </div> : <p>No condition-specific guidance is selected from your current details. Update Personal Details if needed.</p>}
          {verified && status.code !== "ready" && <div className="nu-notice">Individual advice remains paused. Follow your existing healthcare guidance.</div>}
        </section>

        <section className="nu-panel" aria-labelledby="nu-local">
          <h2 id="nu-local">Affordable and local food alternatives</h2>
          <p>Compare common Indian pantry and market ingredients that provide the same nutrient. Choose only foods appropriate for you.</p>
          <div className="nu-notice">Prices and availability depend on the market and season. Options differ in nutrient content and are not equal-portion replacements. {status.code !== "ready" ? "Educational examples only; personal suggestions remain paused." : "Ingredient filters do not guarantee allergy safety."}</div>
          {alternatives.length ? <div className="nu-final-grid">
            {alternatives.map(group => <article className="nu-final-card" key={group.key}>
              <h3>{group.title}</h3>
              <div className="nu-local-options">{group.options.map(name => <span key={name} className="nu-ingredient">{name}</span>)}</div>
              <a className="nu-source" href={group.source} target="_blank" rel="noreferrer">Food source reference</a>
            </article>)}
          </div> : <p>No alternatives are available under the current food filters.</p>}
          <p className="nu-reference-note">Compare unit prices of familiar staples and seasonal produce at your local shop or market. No live price or stock information is used.</p>
        </section>
        <footer className="nu-footer">HerWell offers general wellness education, not medical diagnosis, treatment, or individual dietary prescriptions.</footer>
      </div>
    </main>
  );
}
