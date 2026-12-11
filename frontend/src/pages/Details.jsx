
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';

import {
  doc,
  getDoc,
  setDoc,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore';

import { auth, db } from '../services/firebase';
import whoGirlsBmiData from '../data/whoGirlsBmiData';
import './Details.css';

// Health condition options
const healthConditionOptions = [
  'PCOS',
  'PCOD',
  'Thyroid disorder',
  'Diabetes',
  'High blood pressure',
  'Low blood pressure',
  'Anemia',
  'None',
];

// Food allergy options
const foodAllergyOptions = [
  'Milk',
  'Peanuts',
  'Tree nuts',
  'Soy',
  'Wheat',
  'Gluten',
  'Eggs',
  'Seafood',
  'None',
];

// Medicine allergy options
const medicineAllergyOptions = [
  'Penicillin',
  'Aspirin',
  'Sulfa drugs',
  'Other medicines',
  'None',
];

// Get today's date in local YYYY-MM-DD format
function getLocalDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

// Convert date of birth into a valid local date
function parseDateOfBirth(dateOfBirth) {
  if (!dateOfBirth || typeof dateOfBirth !== 'string') {
    return null;
  }

  const parts = dateOfBirth.split('-');

  if (parts.length !== 3) {
    return null;
  }

  const [year, month, day] = parts.map(Number);

  if (
    !Number.isInteger(year) ||
    !Number.isInteger(month) ||
    !Number.isInteger(day)
  ) {
    return null;
  }

  const birthDate = new Date(year, month - 1, day);

  if (
    birthDate.getFullYear() !== year ||
    birthDate.getMonth() !== month - 1 ||
    birthDate.getDate() !== day
  ) {
    return null;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (birthDate > today) {
    return null;
  }

  return birthDate;
}

// Calculate completed age in years
function calculateAge(dateOfBirth) {
  const birthDate = parseDateOfBirth(dateOfBirth);

  if (!birthDate) {
    return '';
  }

  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();

  if (
    today.getMonth() < birthDate.getMonth() ||
    (
      today.getMonth() === birthDate.getMonth() &&
      today.getDate() < birthDate.getDate()
    )
  ) {
    age--;
  }

  return age;
}

// Calculate completed age in months
function calculateAgeInMonths(dateOfBirth) {
  const birthDate = parseDateOfBirth(dateOfBirth);

  if (!birthDate) {
    return null;
  }

  const today = new Date();

  let months =
    (today.getFullYear() - birthDate.getFullYear()) * 12 +
    (today.getMonth() - birthDate.getMonth());

  if (today.getDate() < birthDate.getDate()) {
    months--;
  }

  return months;
}

// Calculate BMI using height in cm and weight in kg
function calculateBMI(height, weight) {
  if (
    height === '' ||
    weight === '' ||
    height === null ||
    weight === null
  ) {
    return null;
  }

  const heightInCm = Number(height);
  const weightInKg = Number(weight);

  if (
    !Number.isFinite(heightInCm) ||
    !Number.isFinite(weightInKg) ||
    heightInCm <= 0 ||
    weightInKg <= 0
  ) {
    return null;
  }

  const heightInMeters = heightInCm / 100;

  return weightInKg / (heightInMeters * heightInMeters);
}

// Calculate teen BMI-for-age Z-score using WHO LMS values
function calculateTeenBMIZScore(bmi, ageInMonths) {
  if (
    bmi === null ||
    !Number.isFinite(bmi) ||
    bmi <= 0 ||
    !Number.isInteger(ageInMonths)
  ) {
    return null;
  }

  const reference = whoGirlsBmiData[ageInMonths];

  if (!reference) {
    return null;
  }

  const { L, M, S } = reference;

  if (
    !Number.isFinite(L) ||
    !Number.isFinite(M) ||
    !Number.isFinite(S) ||
    M <= 0 ||
    S <= 0
  ) {
    return null;
  }

  // WHO LMS formula
  let zScore;

  if (L === 0) {
    zScore = Math.log(bmi / M) / S;
  } else {
    zScore =
      (Math.pow(bmi / M, L) - 1) /
      (L * S);
  }

  return Number.isFinite(zScore) ? zScore : null;
}

// Classify teen BMI using WHO BMI-for-age Z-score
function getTeenBMICategory(zScore) {
  if (zScore < -3) {
    return 'Severe thinness';
  }

  if (zScore < -2) {
    return 'Thinness';
  }

  if (zScore > 2) {
    return 'Obesity';
  }

  if (zScore > 1) {
    return 'Overweight';
  }

  return 'Normal range';
}

// Classify adult BMI using adult BMI categories
function getAdultBMICategory(bmi) {
  if (bmi < 18.5) {
    return 'Underweight';
  }

  if (bmi < 25) {
    return 'Normal weight';
  }

  if (bmi < 30) {
    return 'Overweight';
  }

  if (bmi < 35) {
    return 'Obesity Class I';
  }

  if (bmi < 40) {
    return 'Obesity Class II';
  }

  return 'Obesity Class III';
}

// Main age-based BMI assessment
function getBMIAssessment(bmi, age, ageInMonths) {
  const emptyAssessment = {
    category: '',
    ageGroup: '',
    zScore: null,
    message: '',
  };

  if (bmi === null || age === '') {
    return emptyAssessment;
  }

  if (age < 10) {
    return {
      ...emptyAssessment,
      message: 'HerWell supports users aged 10 and above.',
    };
  }

  // TEEN: 10 to 19 years
  if (age < 20) {
    // Available WHO data covers 120–228 completed months
    if (
      ageInMonths === null ||
      ageInMonths < 120 ||
      ageInMonths > 228
    ) {
      return {
        ...emptyAssessment,
        ageGroup: 'Teen',
        message:
          'WHO BMI-for-age reference data is unavailable for this age.',
      };
    }

    const zScore = calculateTeenBMIZScore(
      bmi,
      ageInMonths
    );

    if (zScore === null) {
      return {
        ...emptyAssessment,
        ageGroup: 'Teen',
        message: 'Unable to calculate the BMI assessment.',
      };
    }

    return {
      category: getTeenBMICategory(zScore),
      ageGroup: 'Teen',
      zScore: Number(zScore.toFixed(2)),
      message: '',
    };
  }

  // ADULT: 20 years and above
  return {
    category: getAdultBMICategory(bmi),
    ageGroup: 'Adult',
    zScore: null,
    message: '',
  };
}

function Details() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    fullName: '',
    dateOfBirth: '',
    height: '',
    weight: '',
    healthConditions: [],
    otherCondition: '',
    foodAllergies: [],
    otherFoodAllergy: '',
    medicineAllergies: [],
    otherMedicineAllergy: '',
    dietaryPreference: '',
    medications: [
      { name: '', dosage: '', frequency: '' },
    ],
    previousSurgeries: '',
    medicalHistory: '',
  });

  // Load authenticated user's saved health details
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      async (currentUser) => {
        if (!currentUser) {
          setUser(null);
          setLoading(false);
          navigate('/login', { replace: true });
          return;
        }

        setUser(currentUser);

        try {
          const userRef = doc(db, 'users', currentUser.uid);
          const snapshot = await getDoc(userRef);

          const savedData = snapshot.exists()
            ? snapshot.data()
            : {};

          setFormData({
            fullName:
              savedData.fullName ||
              currentUser.displayName ||
              '',

            dateOfBirth: savedData.dateOfBirth || '',
            height: savedData.height ?? '',
            weight: savedData.weight ?? '',

            healthConditions:
              savedData.healthConditions || [],

            otherCondition:
              savedData.otherCondition || '',

            foodAllergies:
              savedData.foodAllergies || [],

            otherFoodAllergy:
              savedData.otherFoodAllergy || '',

            medicineAllergies:
              savedData.medicineAllergies || [],

            otherMedicineAllergy:
              savedData.otherMedicineAllergy || '',

            dietaryPreference:
              savedData.dietaryPreference || '',

            medications:
              Array.isArray(savedData.medications) &&
              savedData.medications.length > 0
                ? savedData.medications
                : [{ name: '', dosage: '', frequency: '' }],

            previousSurgeries:
              savedData.previousSurgeries || '',

            medicalHistory:
              savedData.medicalHistory || '',
          });
        } catch (err) {
          console.error('Details loading error:', err);
          setError('Unable to load your health details.');
        } finally {
          setLoading(false);
        }
      }
    );

    return () => unsubscribe();
  }, [navigate]);
// Synchronize full name from the Profile page
useEffect(() => {
  if (!user?.uid || loading) return;

  const userRef = doc(db, 'users', user.uid);

  const unsubscribe = onSnapshot(
    userRef,
    (snapshot) => {
      const savedData = snapshot.exists()
        ? snapshot.data()
        : {};

      setFormData((previous) => ({
        ...previous,
        fullName:
          savedData.fullName ??
          user.displayName ??
          '',
      }));
    },
    (err) => {
      console.error('Name synchronization error:', err);
      setError('Unable to synchronize profile information.');
    }
  );

  return () => unsubscribe();
}, [user, loading]);
  // Calculate age and BMI automatically
  const age = calculateAge(formData.dateOfBirth);

  const ageInMonths = calculateAgeInMonths(
    formData.dateOfBirth
  );

  const bmi = calculateBMI(
    formData.height,
    formData.weight
  );

  const bmiAssessment = getBMIAssessment(
    bmi,
    age,
    ageInMonths
  );

  const bmiCategory = bmiAssessment.category;

  // Handle normal input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage('');
    setError('');
  };

  // Handle checkbox selections
  const handleMultiSelect = (field, value) => {
    setFormData((previous) => {
      const currentValues = previous[field];

      if (value === 'None') {
        return {
          ...previous,
          [field]: currentValues.includes('None')
            ? []
            : ['None'],
        };
      }

      const withoutNone = currentValues.filter(
        (item) => item !== 'None'
      );

      return {
        ...previous,
        [field]: withoutNone.includes(value)
          ? withoutNone.filter((item) => item !== value)
          : [...withoutNone, value],
      };
    });

    setMessage('');
    setError('');
  };

  // Handle medication input changes
  const handleMedicationChange = (index, field, value) => {
    setFormData((previous) => ({
      ...previous,
      medications: previous.medications.map(
        (medication, medicationIndex) =>
          medicationIndex === index
            ? { ...medication, [field]: value }
            : medication
      ),
    }));

    setMessage('');
    setError('');
  };

  // Add another medication
  const addMedication = () => {
    setFormData((previous) => ({
      ...previous,
      medications: [
        ...previous.medications,
        { name: '', dosage: '', frequency: '' },
      ],
    }));
  };

  // Remove medication
  const removeMedication = (index) => {
    setFormData((previous) => ({
      ...previous,
      medications: previous.medications.filter(
        (_, medicationIndex) => medicationIndex !== index
      ),
    }));

    setMessage('');
  };

  // Save health details to Firestore
  const handleSave = async (e) => {
    e.preventDefault();

    setMessage('');
    setError('');

    if (!user) {
      setError('Please log in again.');
      return;
    }

    if (!formData.dateOfBirth) {
      setError('Please enter your date of birth.');
      return;
    }

    if (age === '') {
      setError('Please enter a valid date of birth.');
      return;
    }

    if (age < 10) {
      setError('HerWell is designed for users aged 10 and above.');
      return;
    }

    if (
      formData.height !== '' &&
      (
        !Number.isFinite(Number(formData.height)) ||
        Number(formData.height) <= 0
      )
    ) {
      setError('Please enter a valid height greater than zero.');
      return;
    }

    if (
      formData.weight !== '' &&
      (
        !Number.isFinite(Number(formData.weight)) ||
        Number(formData.weight) <= 0
      )
    ) {
      setError('Please enter a valid weight greater than zero.');
      return;
    }

    if (
      bmi !== null &&
      !Number.isFinite(bmi)
    ) {
      setError('Unable to calculate BMI. Check your measurements.');
      return;
    }

    if (
      formData.height !== '' &&
      formData.weight !== '' &&
      !bmiAssessment.category
    ) {
      setError(
        bmiAssessment.message ||
        'Unable to calculate your BMI category.'
      );
      return;
    }

    try {
      setSaving(true);

      const cleanedMedications =
        formData.medications.filter(
          (medication) => medication.name.trim()
        );

      await setDoc(
        doc(db, 'users', user.uid),
        {
          dateOfBirth: formData.dateOfBirth,
          age,
          ageInMonths,

          height: formData.height !== ''
            ? Number(formData.height)
            : null,

          weight: formData.weight !== ''
            ? Number(formData.weight)
            : null,

          bmi: bmi !== null
            ? Number(bmi.toFixed(2))
            : null,

          bmiCategory: bmiCategory || '',
          bmiAgeGroup: bmiAssessment.ageGroup || '',
          bmiZScore: bmiAssessment.zScore,

          healthConditions: formData.healthConditions,
          otherCondition: formData.otherCondition.trim(),

          foodAllergies: formData.foodAllergies,
          otherFoodAllergy: formData.otherFoodAllergy.trim(),

          medicineAllergies: formData.medicineAllergies,
          otherMedicineAllergy:
            formData.otherMedicineAllergy.trim(),

          dietaryPreference: formData.dietaryPreference,

          medications: cleanedMedications.map((medication) => ({
            name: medication.name.trim(),
            dosage: medication.dosage.trim(),
            frequency: medication.frequency.trim(),
          })),

          previousSurgeries: formData.previousSurgeries.trim(),
          medicalHistory: formData.medicalHistory.trim(),

          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );

      setMessage(
        'Your health details have been saved successfully!'
      );
    } catch (err) {
      console.error('Details save error:', err);
      setError(
        'Unable to save your details. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="details-loading">
        Loading your details...
      </div>
    );
  }

  if (!user) {
    return null;
  }

  // Latest eligible date of birth (minimum age: 10)
  const minimumAgeDate = new Date();
  minimumAgeDate.setFullYear(
    minimumAgeDate.getFullYear() - 10
  );

  const maximumDateOfBirth =
    getLocalDateString(minimumAgeDate);

  return (
    <div className="details-page">
      <div className="details-container">

        {/* Page Header */}
        <header className="details-header">
          <div>
            <p className="details-eyebrow">
              YOUR PERSONAL HEALTH PROFILE
            </p>

            <h1>My Health Details</h1>

            <p>
              Keep your health information updated in one place.
            </p>
          </div>

          <button
            type="button"
            className="details-back-btn"
            onClick={() => navigate('/dashboard')}
          >
            ← Dashboard
          </button>
        </header>

        <form onSubmit={handleSave}>

          {/* 1. Personal Information */}
          <section className="details-card">
            <div className="details-section-heading">
              <span className="details-section-number">01</span>

              <div>
                <h2>Personal Information</h2>
                <p>Your basic personal details.</p>
              </div>
            </div>

            <div className="details-form-grid">
              <div className="details-field">
  <label>Full Name</label>

  <input
    type="text"
    name="fullName"
    value={formData.fullName}
    disabled
  />

  <small>
    To update your name, visit the{' '}
    <button
      type="button"
      className="details-profile-link"
      onClick={() => navigate('/profile')}
    >
      Profile page
    </button>.
  </small>
</div>

              <div className="details-field">
                <label>Email Address</label>

                <input
                  type="email"
                  value={user.email || ''}
                  disabled
                />
              </div>

              <div className="details-field">
                <label>Date of Birth</label>

                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  max={maximumDateOfBirth}
                  required
                />

                <small>
                  HerWell supports users aged 10 and above.
                </small>
              </div>

              <div className="details-field">
                <label>Age</label>

                <input
                  type="text"
                  value={
                    age === ''
                      ? 'Enter date of birth'
                      : `${age} years`
                  }
                  disabled
                />
              </div>
            </div>
          </section>

          {/* 2. Body Measurements */}
          <section className="details-card">
            <div className="details-section-heading">
              <span className="details-section-number">02</span>

              <div>
                <h2>Body Measurements</h2>
                <p>Enter your current height and weight.</p>
              </div>
            </div>

            <div className="details-form-grid">
              <div className="details-field">
                <label>Height (cm)</label>

                <input
                  type="number"
                  name="height"
                  value={formData.height}
                  onChange={handleChange}
                  placeholder="Example: 160"
                  min="1"
                  step="0.1"
                />
              </div>

              <div className="details-field">
                <label>Weight (kg)</label>

                <input
                  type="number"
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  placeholder="Example: 55"
                  min="1"
                  step="0.1"
                />
              </div>
            </div>

            {/* BMI Result */}
            <div className="bmi-result">
              <div>
                <p>Your Calculated BMI</p>

                <h3>
                  {bmi !== null
                    ? bmi.toFixed(1)
                    : '--'}
                </h3>

                <span>
                  {bmiCategory ||
                    bmiAssessment.message ||
                    'Enter height and weight to calculate BMI'}
                </span>

                {bmiAssessment.ageGroup && (
                  <small className="bmi-age-group">
                    Assessment: {bmiAssessment.ageGroup}
                    {bmiAssessment.ageGroup === 'Teen'
                      ? ' (WHO BMI-for-age)'
                      : ' (Adult BMI)'}
                  </small>
                )}

                {bmiAssessment.zScore !== null && (
                  <small className="bmi-age-group">
                    WHO Z-score: {bmiAssessment.zScore > 0 ? '+' : ''}
                    {bmiAssessment.zScore.toFixed(2)}
                  </small>
                )}
              </div>

              <div className="bmi-icon">
                ⚖️
              </div>
            </div>

            <p className="details-note">
              BMI is a screening measure, not a medical
              diagnosis. For users aged 10–19, the category
              is based on WHO BMI-for-age reference data.
              Adult BMI categories are used from age 20.
            </p>
          </section>

          {/* 3. Health Conditions */}
          <section className="details-card">
            <div className="details-section-heading">
              <span className="details-section-number">03</span>

              <div>
                <h2>Health Conditions</h2>
                <p>
                  Select any conditions that apply.
                  You can choose more than one.
                </p>
              </div>
            </div>

            <div className="details-checkbox-grid">
              {healthConditionOptions.map((condition) => (
                <label
                  className="details-checkbox"
                  key={condition}
                >
                  <input
                    type="checkbox"
                    checked={formData.healthConditions.includes(condition)}
                    onChange={() =>
                      handleMultiSelect('healthConditions', condition)
                    }
                  />

                  <span>{condition}</span>
                </label>
              ))}
            </div>

            <div className="details-field details-other-field">
              <label>Other health condition (optional)</label>

              <input
                type="text"
                name="otherCondition"
                value={formData.otherCondition}
                onChange={handleChange}
                placeholder="Enter another condition"
              />
            </div>
          </section>

          {/* 4. Allergies */}
          <section className="details-card">
            <div className="details-section-heading">
              <span className="details-section-number">04</span>

              <div>
                <h2>Allergies</h2>
                <p>
                  Tell us about allergies you have been
                  diagnosed with or experience.
                </p>
              </div>
            </div>

            <h3 className="details-subheading">Food Allergies</h3>

            <div className="details-checkbox-grid">
              {foodAllergyOptions.map((allergy) => (
                <label
                  className="details-checkbox"
                  key={allergy}
                >
                  <input
                    type="checkbox"
                    checked={formData.foodAllergies.includes(allergy)}
                    onChange={() =>
                      handleMultiSelect('foodAllergies', allergy)
                    }
                  />

                  <span>{allergy}</span>
                </label>
              ))}
            </div>

            <div className="details-field details-other-field">
              <label>Other food allergy (optional)</label>

              <input
                type="text"
                name="otherFoodAllergy"
                value={formData.otherFoodAllergy}
                onChange={handleChange}
                placeholder="Enter another food allergy"
              />
            </div>

            <h3 className="details-subheading">Medicine Allergies</h3>

            <div className="details-checkbox-grid">
              {medicineAllergyOptions.map((allergy) => (
                <label
                  className="details-checkbox"
                  key={allergy}
                >
                  <input
                    type="checkbox"
                    checked={formData.medicineAllergies.includes(allergy)}
                    onChange={() =>
                      handleMultiSelect('medicineAllergies', allergy)
                    }
                  />

                  <span>{allergy}</span>
                </label>
              ))}
            </div>

            <div className="details-field details-other-field">
              <label>Other medicine allergy (optional)</label>

              <input
                type="text"
                name="otherMedicineAllergy"
                value={formData.otherMedicineAllergy}
                onChange={handleChange}
                placeholder="Enter another medicine allergy"
              />
            </div>
          </section>

          {/* 5. Current Medications */}
          <section className="details-card">
            <div className="details-section-heading">
              <span className="details-section-number">05</span>

              <div>
                <h2>Current Medications</h2>
                <p>
                  List medicines you are currently taking,
                  if any.
                </p>
              </div>
            </div>

            {formData.medications.map((medication, index) => (
              <div className="medication-row" key={index}>
                <div className="details-field">
                  <label>Medication Name</label>

                  <input
                    type="text"
                    value={medication.name}
                    onChange={(e) =>
                      handleMedicationChange(
                        index,
                        'name',
                        e.target.value
                      )
                    }
                    placeholder="Medicine name"
                  />
                </div>

                <div className="details-field">
                  <label>Dosage</label>

                  <input
                    type="text"
                    value={medication.dosage}
                    onChange={(e) =>
                      handleMedicationChange(
                        index,
                        'dosage',
                        e.target.value
                      )
                    }
                    placeholder="As prescribed"
                  />
                </div>

                <div className="details-field">
                  <label>Frequency</label>

                  <input
                    type="text"
                    value={medication.frequency}
                    onChange={(e) =>
                      handleMedicationChange(
                        index,
                        'frequency',
                        e.target.value
                      )
                    }
                    placeholder="Example: Once daily"
                  />
                </div>

                {formData.medications.length > 1 && (
                  <button
                    type="button"
                    className="medication-remove-btn"
                    onClick={() => removeMedication(index)}
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}

            <button
              type="button"
              className="medication-add-btn"
              onClick={addMedication}
            >
              + Add another medication
            </button>
          </section>

          {/* 6. Dietary Preference */}
          <section className="details-card">
            <div className="details-section-heading">
              <span className="details-section-number">06</span>

              <div>
                <h2>Dietary Preference</h2>
                <p>
                  Choose the food preference that best
                  describes you.
                </p>
              </div>
            </div>

            <div className="details-radio-grid">
              {[
                'Vegetarian',
                'Non-Vegetarian',
                'Eggetarian',
                'Vegan',
              ].map((preference) => (
                <label
                  className="details-radio"
                  key={preference}
                >
                  <input
                    type="radio"
                    name="dietaryPreference"
                    value={preference}
                    checked={formData.dietaryPreference === preference}
                    onChange={handleChange}
                  />

                  <span>{preference}</span>
                </label>
              ))}
            </div>
          </section>

          {/* 7. Medical History */}
          <section className="details-card">
            <div className="details-section-heading">
              <span className="details-section-number">07</span>

              <div>
                <h2>Medical History</h2>
                <p>
                  Share any additional medical history
                  you want us to know.
                </p>
              </div>
            </div>

            <div className="details-form-grid">
              <div className="details-field">
                <label>Previous Surgeries (optional)</label>

                <textarea
                  name="previousSurgeries"
                  value={formData.previousSurgeries}
                  onChange={handleChange}
                  placeholder="Enter previous surgeries, if any"
                  rows="3"
                />
              </div>

              <div className="details-field">
                <label>
                  Additional Medical History (optional)
                </label>

                <textarea
                  name="medicalHistory"
                  value={formData.medicalHistory}
                  onChange={handleChange}
                  placeholder="Enter any additional information"
                  rows="3"
                />
              </div>
            </div>
          </section>

          {/* Success and error messages */}
          {message && (
            <p className="details-success">{message}</p>
          )}

          {error && (
            <p className="details-error">{error}</p>
          )}

          {/* Save Button */}
          <div className="details-submit-area">
            <button
              type="submit"
              className="details-save-btn"
              disabled={saving}
            >
              {saving ? 'Saving...' : 'Save Health Details'}
            </button>
          </div>

        </form>

        {/* Footer */}
        <footer className="details-footer">
          Made with 💗 for your well-being | HerWell
        </footer>

      </div>
    </div>
  );
}

export default Details;
