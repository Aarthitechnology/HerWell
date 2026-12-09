
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

import { auth, db } from '../services/firebase';
import logo from '../assets/logo.png';
import './SignUp.css';

function SignUp() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [firebaseError, setFirebaseError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: '',
    }));

    setFirebaseError('');
    setSuccessMessage('');
  };

  const validateForm = () => {
    const newErrors = {};

    const name = formData.fullName.trim();
    const email = formData.email.trim();

    const emailPattern =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

    if (!name) {
      newErrors.fullName = 'Full name is required.';
    } else if (name.length < 2) {
      newErrors.fullName = 'Full name must contain at least 2 characters.';
    }

    if (!email) {
      newErrors.email = 'Email address is required.';
    } else if (!emailPattern.test(email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required.';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must contain at least 8 characters.';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password.';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match.';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setFirebaseError('');
    setSuccessMessage('');

    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      setLoading(true);

      // Create Firebase Authentication account.
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email.trim(),
        formData.password
      );

      const user = userCredential.user;

      // Save user's full name in Firebase Authentication.
      await updateProfile(user, {
        displayName: formData.fullName.trim(),
      });

      // Create the user's profile in Cloud Firestore.
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        fullName: formData.fullName.trim(),
        email: user.email,
        createdAt: serverTimestamp(),
      });

      setSuccessMessage('Your HerWell account has been created successfully!');

      // Redirect to Login page.
      setTimeout(() => {
        navigate('/login');
      }, 1500);

    } catch (error) {
      console.error('Registration error:', error);

      switch (error.code) {
        case 'auth/email-already-in-use':
          setFirebaseError('This email is already registered. Please log in.');
          break;

        case 'auth/invalid-email':
          setFirebaseError('Please enter a valid email address.');
          break;

        case 'auth/weak-password':
          setFirebaseError('Please choose a stronger password.');
          break;

        case 'auth/network-request-failed':
          setFirebaseError('Network error. Please check your internet connection.');
          break;

        case 'permission-denied':
        case 'firestore/permission-denied':
          setFirebaseError(
            'Unable to save your profile. Please check Firestore security rules.'
          );
          break;

        default:
          setFirebaseError('Registration failed. Please try again.');
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-card">

        <Link to="/" className="signup-logo">
          <img src={logo} alt="HerWell Logo" />
        </Link>

        <h1>Create Your Account</h1>

        <p className="signup-subtitle">
          Begin your journey towards better wellness.
        </p>

        <form onSubmit={handleSubmit} noValidate>

          <div className="signup-form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              id="fullName"
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              aria-invalid={Boolean(errors.fullName)}
            />
            {errors.fullName && (
              <p className="signup-error">{errors.fullName}</p>
            )}
          </div>

          <div className="signup-form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && (
              <p className="signup-error">{errors.email}</p>
            )}
          </div>

          <div className="signup-form-group">
            <label htmlFor="password">Password</label>

            <div className="signup-password-field">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                aria-invalid={Boolean(errors.password)}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>

            {errors.password && (
              <p className="signup-error">{errors.password}</p>
            )}
          </div>

          <div className="signup-form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>

            <div className="signup-password-field">
              <input
                id="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                aria-invalid={Boolean(errors.confirmPassword)}
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
              >
                {showConfirmPassword ? 'Hide' : 'Show'}
              </button>
            </div>

            {errors.confirmPassword && (
              <p className="signup-error">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          {firebaseError && (
            <p className="signup-error">{firebaseError}</p>
          )}

          {successMessage && (
            <p className="signup-success">{successMessage}</p>
          )}

          <button
            type="submit"
            className="signup-submit"
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>

        </form>

        <p className="signup-login-text">
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>

        <Link to="/" className="signup-back-home">
          ← Back to Home
        </Link>

      </div>
    </div>
  );
}

export default SignUp;
