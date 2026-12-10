
import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  onAuthStateChanged,
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
  sendEmailVerification,
  reload,
  signOut,
} from 'firebase/auth';

import {
  doc,
  getDoc,
  setDoc,
  deleteDoc,
  serverTimestamp,
} from 'firebase/firestore';

import { auth, db } from '../services/firebase';
import './Profile.css';

const EMPTY_PROFILE = {
  fullName: '',
  phone: '',
  gender: '',
  address: '',
};

const EMPTY_PASSWORD = {
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
};

const MAX_FILE_SIZE = 2 * 1024 * 1024;
const MAX_PHOTO_SIZE = 100 * 1024;
const MAX_IMAGE_DIMENSION = 256;

async function compressProfilePhoto(file) {
  const allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/webp',
  ];

  if (!allowedTypes.includes(file.type)) {
    throw new Error('Please select a JPG, PNG or WebP image.');
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error('Image size must be less than 2 MB.');
  }

  const objectUrl = URL.createObjectURL(file);

  try {
    const image = new Image();

    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = () => reject(
        new Error('Unable to read the selected image.')
      );
      image.src = objectUrl;
    });

    const scale = Math.min(
      MAX_IMAGE_DIMENSION / image.width,
      MAX_IMAGE_DIMENSION / image.height,
      1
    );

    const canvas = document.createElement('canvas');

    canvas.width = Math.max(
      1,
      Math.round(image.width * scale)
    );

    canvas.height = Math.max(
      1,
      Math.round(image.height * scale)
    );

    const context = canvas.getContext('2d');

    if (!context) {
      throw new Error('Image compression is unavailable.');
    }

    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, canvas.width, canvas.height);

    context.drawImage(
      image,
      0,
      0,
      canvas.width,
      canvas.height
    );

    let quality = 0.9;
    let photoData = canvas.toDataURL('image/jpeg', quality);

    while (
      photoData.length > MAX_PHOTO_SIZE &&
      quality > 0.2
    ) {
      quality -= 0.1;
      photoData = canvas.toDataURL('image/jpeg', quality);
    }

    if (photoData.length > MAX_PHOTO_SIZE) {
      throw new Error('Unable to compress this image. Try another photo.');
    }

    return photoData;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

function Profile() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    ...EMPTY_PROFILE,
  });

  const [savedProfile, setSavedProfile] = useState({
    ...EMPTY_PROFILE,
  });

  const [photoData, setPhotoData] = useState('');
  const [photoPreview, setPhotoPreview] = useState('');
  const [photoBusy, setPhotoBusy] = useState(false);

  const [emailVerified, setEmailVerified] = useState(false);
  const [verificationBusy, setVerificationBusy] = useState(false);

  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [passwordBusy, setPasswordBusy] = useState(false);
  const [showPasswords, setShowPasswords] = useState(false);

  const [passwordData, setPasswordData] = useState({
    ...EMPTY_PASSWORD,
  });

  const [passwordError, setPasswordError] = useState('');
  const [logoutBusy, setLogoutBusy] = useState(false);

  const busy =
    saving ||
    photoBusy ||
    verificationBusy ||
    passwordBusy ||
    logoutBusy;

  const hasPasswordProvider = user?.providerData.some(
    (provider) => provider.providerId === 'password'
  );

  function clearMessages() {
    setMessage('');
    setError('');
  }

  useEffect(() => {
    let active = true;

    const unsubscribe = onAuthStateChanged(
      auth,
      async (currentUser) => {
        if (!active) return;

        if (!currentUser) {
          navigate('/login', { replace: true });
          return;
        }

        setUser(currentUser);
        setEmailVerified(currentUser.emailVerified);
        setLoading(true);
        setLoadFailed(false);
        setEditing(false);
        setPhotoData('');
        setPhotoPreview('');

        try {
          const userRef = doc(
            db,
            'users',
            currentUser.uid
          );

          const photoRef = doc(
            db,
            'users',
            currentUser.uid,
            'profileMedia',
            'avatar'
          );

          const [userSnapshot, photoSnapshot] =
            await Promise.all([
              getDoc(userRef),
              getDoc(photoRef),
            ]);

          if (
            !active ||
            auth.currentUser?.uid !== currentUser.uid
          ) return;

          const savedData = userSnapshot.exists()
            ? userSnapshot.data()
            : {};

          const profile = {
            fullName:
              savedData.fullName ??
              currentUser.displayName ??
              '',

            phone:
              savedData.phone ??
              currentUser.phoneNumber ??
              '',

            gender: savedData.gender ?? '',
            address: savedData.address ?? '',
          };

          setFormData(profile);
          setSavedProfile(profile);

          if (photoSnapshot.exists()) {
            const storedPhoto =
              photoSnapshot.data().photoData;

            if (
              typeof storedPhoto === 'string' &&
              storedPhoto.startsWith(
                'data:image/jpeg;base64,'
              ) &&
              storedPhoto.length <= MAX_PHOTO_SIZE
            ) {
              setPhotoData(storedPhoto);
            }
          }
        } catch (err) {
          console.error('Profile loading error:', err);

          if (active) {
            setLoadFailed(true);
            setError(
              'Unable to load your profile. Please refresh and try again.'
            );
          }
        } finally {
          if (active) {
            setLoading(false);
          }
        }
      }
    );

    return () => {
      active = false;
      unsubscribe();
    };
  }, [navigate]);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleCancel() {
    setFormData({ ...savedProfile });
    setEditing(false);
    clearMessages();
  }

  async function handleSave(e) {
    e.preventDefault();

    if (!user || busy || loadFailed || !editing) return;

    clearMessages();

    const fullName = formData.fullName.trim();
    const phone = formData.phone.trim();
    const address = formData.address.trim();

    if (fullName.length < 2 || fullName.length > 100) {
      setError('Please enter a name between 2 and 100 characters.');
      return;
    }

    const normalizedPhone = phone.replace(/[\s()-]/g, '');

    if (
      phone &&
      !/^\+?[0-9]{7,15}$/.test(normalizedPhone)
    ) {
      setError('Please enter a valid phone number.');
      return;
    }

    if (address.length > 500) {
      setError('Address must not exceed 500 characters.');
      return;
    }

    const updatedProfile = {
      fullName,
      phone,
      gender: formData.gender,
      address,
    };

    try {
      setSaving(true);

      await setDoc(
        doc(db, 'users', user.uid),
        {
          ...updatedProfile,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );

      setFormData(updatedProfile);
      setSavedProfile(updatedProfile);
      setEditing(false);

      setMessage('Profile updated successfully!');
    } catch (err) {
      console.error('Profile update error:', err);
      setError('Unable to update profile. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  async function handlePhotoSelection(e) {
    const file = e.target.files?.[0];

    e.target.value = '';

    if (!file || busy || loadFailed) return;

    clearMessages();

    try {
      setPhotoBusy(true);

      const compressedPhoto =
        await compressProfilePhoto(file);

      setPhotoPreview(compressedPhoto);
    } catch (err) {
      setError(err.message || 'Unable to process image.');
    } finally {
      setPhotoBusy(false);
    }
  }

  async function handlePhotoUpload() {
    if (!user || !photoPreview || busy || loadFailed) return;

    clearMessages();

    try {
      setPhotoBusy(true);

      await setDoc(
        doc(
          db,
          'users',
          user.uid,
          'profileMedia',
          'avatar'
        ),
        {
          photoData: photoPreview,
          updatedAt: serverTimestamp(),
        }
      );

      setPhotoData(photoPreview);
      setPhotoPreview('');

      setMessage('Profile photo updated successfully!');
    } catch (err) {
      console.error('Photo upload error:', err);
      setError('Unable to save profile photo.');
    } finally {
      setPhotoBusy(false);
    }
  }

  async function handleRemovePhoto() {
    if (!user || busy || loadFailed) return;

    if (!window.confirm('Remove your profile photo?')) {
      return;
    }

    clearMessages();

    try {
      setPhotoBusy(true);

      await deleteDoc(
        doc(
          db,
          'users',
          user.uid,
          'profileMedia',
          'avatar'
        )
      );

      setPhotoData('');
      setPhotoPreview('');

      setMessage('Profile photo removed successfully.');
    } catch (err) {
      console.error('Photo removal error:', err);
      setError('Unable to remove profile photo.');
    } finally {
      setPhotoBusy(false);
    }
  }

  async function handleSendVerification() {
    const currentUser = auth.currentUser;

    if (!currentUser || busy) return;

    clearMessages();

    try {
      setVerificationBusy(true);

      await reload(currentUser);

      setEmailVerified(currentUser.emailVerified);

      if (currentUser.emailVerified) {
        setMessage('Your email is already verified.');
        return;
      }

      await sendEmailVerification(currentUser);

      setMessage(
        'Verification email sent. Please check your inbox or spam folder.'
      );
    } catch (err) {
      console.error('Email verification error:', err);

      if (err.code === 'auth/too-many-requests') {
        setError('Too many requests. Please try again later.');
      } else {
        setError('Unable to send verification email.');
      }
    } finally {
      setVerificationBusy(false);
    }
  }

  async function handleRefreshVerification() {
    const currentUser = auth.currentUser;

    if (!currentUser || busy) return;

    clearMessages();

    try {
      setVerificationBusy(true);

      await reload(currentUser);
      await currentUser.getIdToken(true);

      setEmailVerified(currentUser.emailVerified);

      if (currentUser.emailVerified) {
        setMessage('Your email has been verified successfully!');
      } else {
        setError(
          'Email is not verified yet. Please open the verification link first.'
        );
      }
    } catch (err) {
      console.error('Verification refresh error:', err);
      setError('Unable to check verification status.');
    } finally {
      setVerificationBusy(false);
    }
  }

  function handlePasswordChange(e) {
    const { name, value } = e.target;

    setPasswordData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setPasswordError('');
  }

  function closePasswordForm() {
    setShowPasswordForm(false);
    setShowPasswords(false);
    setPasswordData({ ...EMPTY_PASSWORD });
    setPasswordError('');
  }

  async function handleUpdatePassword(e) {
    e.preventDefault();

    const currentUser = auth.currentUser;

    if (
      !currentUser ||
      !currentUser.email ||
      !hasPasswordProvider ||
      busy
    ) return;

    clearMessages();
    setPasswordError('');

    const {
      currentPassword,
      newPassword,
      confirmPassword,
    } = passwordData;

    if (!currentPassword) {
      setPasswordError('Please enter your current password.');
      return;
    }

    if (newPassword.length < 8) {
      setPasswordError(
        'New password must contain at least 8 characters.'
      );
      return;
    }

    if (currentPassword === newPassword) {
      setPasswordError(
        'New password must be different from your current password.'
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError('New passwords do not match.');
      return;
    }

    try {
      setPasswordBusy(true);

      const credential = EmailAuthProvider.credential(
        currentUser.email,
        currentPassword
      );

      await reauthenticateWithCredential(
        currentUser,
        credential
      );

      await updatePassword(currentUser, newPassword);

      closePasswordForm();

      setMessage('Password changed successfully!');
    } catch (err) {
      console.error('Password update error:', err.code);

      switch (err.code) {
        case 'auth/wrong-password':
        case 'auth/invalid-credential':
          setPasswordError('Current password is incorrect.');
          break;

        case 'auth/weak-password':
        case 'auth/password-does-not-meet-requirements':
          setPasswordError(
            'Please choose a stronger password.'
          );
          break;

        case 'auth/too-many-requests':
          setPasswordError(
            'Too many attempts. Please try again later.'
          );
          break;

        case 'auth/requires-recent-login':
        case 'auth/user-token-expired':
          setPasswordError(
            'Please log in again before changing your password.'
          );
          break;

        default:
          setPasswordError(
            'Unable to change password. Please try again.'
          );
      }
    } finally {
      setPasswordBusy(false);
    }
  }

  async function handleLogout() {
    if (busy) return;

    const confirmationMessage =
      editing || photoPreview || showPasswordForm
        ? 'You have unsaved changes. Logout anyway?'
        : 'Are you sure you want to logout?';

    if (!window.confirm(confirmationMessage)) return;

    clearMessages();

    try {
      setLogoutBusy(true);

      await signOut(auth);

      navigate('/login', { replace: true });
    } catch (err) {
      console.error('Logout error:', err);
      setError('Unable to logout. Please try again.');
    } finally {
      setLogoutBusy(false);
    }
  }

  if (loading) {
    return (
      <div className="profile-loading">
        Loading profile...
      </div>
    );
  }

  if (!user) return null;

  const displayName =
    savedProfile.fullName ||
    user.displayName ||
    user.email ||
    'HerWell Member';

  const displayedPhoto = photoPreview || photoData;

  return (
    <div className="profile-page">
      <div className="profile-container">

        {/* PAGE HEADER */}

        <div className="profile-header">
          <div>
            <p className="profile-subtitle">
              YOUR ACCOUNT
            </p>

            <h1>My Profile</h1>

            <p>
              Manage your personal information and
              account security.
            </p>
          </div>

          <button
            type="button"
            className="profile-back-btn"
            disabled={busy}
            onClick={() => {
              if (
                (editing || photoPreview || showPasswordForm) &&
                !window.confirm('Discard unsaved changes?')
              ) return;

              navigate('/dashboard');
            }}
          >
            ← Dashboard
          </button>
        </div>

        {/* STATUS MESSAGES */}

        <div aria-live="polite">
          {message && (
            <p className="profile-success">
              {message}
            </p>
          )}

          {error && (
            <p className="profile-error" role="alert">
              {error}
            </p>
          )}
        </div>

        {/* PERSONAL INFORMATION CARD */}

        <section className="profile-card">

          <div className="profile-top">

            <div className="profile-avatar-wrapper">

              <div className="profile-avatar">
                {displayedPhoto ? (
                  <img
                    src={displayedPhoto}
                    alt="Profile"
                    className="profile-avatar-image"
                  />
                ) : (
                  displayName.charAt(0).toUpperCase()
                )}
              </div>

              <button
                type="button"
                className="profile-camera-btn"
                title="Change profile photo"
                aria-label="Change profile photo"
                disabled={busy || loadFailed}
                onClick={() =>
                  fileInputRef.current?.click()
                }
              >
                📷
              </button>

            </div>

            <div className="profile-user-info">

              <h2>{displayName}</h2>

              <p>{user.email}</p>

              <div className="profile-badges">

                <span>HerWell Member</span>

                <span
                  className={
                    emailVerified
                      ? 'profile-verified-badge'
                      : 'profile-unverified-badge'
                  }
                >
                  {emailVerified
                    ? '✓ Email Verified'
                    : 'Email Not Verified'}
                </span>

              </div>

            </div>

          </div>

          {/* PROFILE PHOTO CONTROLS */}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handlePhotoSelection}
            hidden
          />

          <div className="profile-photo-actions">

            <button
              type="button"
              className="profile-edit-btn"
              disabled={busy || loadFailed}
              onClick={() =>
                fileInputRef.current?.click()
              }
            >
              {photoBusy
                ? 'Processing...'
                : 'Change Photo'}
            </button>

            {photoData && !photoPreview && (
              <button
                type="button"
                className="profile-remove-btn"
                disabled={busy || loadFailed}
                onClick={handleRemovePhoto}
              >
                Remove Photo
              </button>
            )}

          </div>

          <p className="profile-photo-hint">
            JPG, PNG or WebP. Maximum size: 2 MB.
          </p>

          {photoPreview && (
            <div className="profile-photo-preview">

              <p>
                Preview your new profile photo before saving.
              </p>

              <div className="profile-photo-actions">

                <button
                  type="button"
                  className="profile-save-btn"
                  disabled={busy}
                  onClick={handlePhotoUpload}
                >
                  {photoBusy ? 'Saving...' : 'Save Photo'}
                </button>

                <button
                  type="button"
                  className="profile-cancel-btn"
                  disabled={busy}
                  onClick={() => setPhotoPreview('')}
                >
                  Cancel
                </button>

              </div>

            </div>
          )}

          <div className="profile-divider"></div>

          {/* PERSONAL DETAILS */}

          <div className="profile-section-heading">

            <div>
              <h2>Personal Information</h2>
              <p>Your basic account details.</p>
            </div>

            {!editing && (
              <button
                type="button"
                className="profile-edit-btn"
                disabled={busy || loadFailed}
                onClick={() => {
                  clearMessages();
                  setEditing(true);
                }}
              >
                ✎ Edit Profile
              </button>
            )}

          </div>

          <form onSubmit={handleSave}>

            <div className="profile-form-grid">

              <div className="profile-field">

                <label htmlFor="profile-name">
                  Full Name
                </label>

                <input
                  id="profile-name"
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  disabled={!editing || busy}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  maxLength={100}
                  required
                />

              </div>

              <div className="profile-field">

                <label htmlFor="profile-email">
                  Email Address
                </label>

                <input
                  id="profile-email"
                  type="email"
                  value={user.email || ''}
                  disabled
                />

                <small>
                  Email is managed by your login account.
                </small>

              </div>

              <div className="profile-field">

                <label htmlFor="profile-phone">
                  Phone Number
                </label>

                <input
                  id="profile-phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={!editing || busy}
                  placeholder="Enter your phone number"
                  autoComplete="tel"
                  maxLength={25}
                />

              </div>

              <div className="profile-field">

                <label htmlFor="profile-gender">
                  Gender
                </label>

                <select
                  id="profile-gender"
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  disabled={!editing || busy}
                >
                  <option value="">
                    Select gender
                  </option>

                  <option value="Female">
                    Female
                  </option>

                  <option value="Male">
                    Male
                  </option>

                  <option value="Other">
                    Other
                  </option>

                  <option value="Prefer not to say">
                    Prefer not to say
                  </option>
                </select>

              </div>

              <div className="profile-field profile-address">

                <label htmlFor="profile-address">
                  Address
                </label>

                <textarea
                  id="profile-address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  disabled={!editing || busy}
                  placeholder="Enter your address"
                  autoComplete="street-address"
                  maxLength={500}
                  rows="3"
                />

              </div>

            </div>

            {editing && (
              <div className="profile-actions">

                <button
                  type="button"
                  className="profile-cancel-btn"
                  disabled={busy}
                  onClick={handleCancel}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="profile-save-btn"
                  disabled={busy}
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>

              </div>
            )}

          </form>

        </section>

        {/* ACCOUNT AND SECURITY */}

        <section className="profile-card profile-security-card">

          <div className="profile-section-heading">

            <div>
              <h2>Account & Security</h2>
              <p>
                Manage your login and account protection.
              </p>
            </div>

          </div>

          {/* EMAIL VERIFICATION */}

          <div className="profile-security-row">

            <div className="profile-security-icon">
              ✉️
            </div>

            <div className="profile-security-info">

              <h3>Email Verification</h3>

              <p>
                {emailVerified
                  ? 'Your email address is verified.'
                  : 'Verify your registered email address.'}
              </p>

            </div>

            <div className="profile-security-actions">

              {emailVerified ? (
                <span className="profile-verified-badge">
                  ✓ Verified
                </span>
              ) : (
                <>
                  <button
                    type="button"
                    className="profile-edit-btn"
                    disabled={busy}
                    onClick={handleSendVerification}
                  >
                    Send Verification
                  </button>

                  <button
                    type="button"
                    className="profile-outline-btn"
                    disabled={busy}
                    onClick={handleRefreshVerification}
                  >
                    Refresh Status
                  </button>
                </>
              )}

            </div>

          </div>

          <div className="profile-security-divider"></div>

          {/* CHANGE PASSWORD */}

          <div className="profile-security-row">

            <div className="profile-security-icon">
              🔒
            </div>

            <div className="profile-security-info">

              <h3>Change Password</h3>

              <p>
                {hasPasswordProvider
                  ? 'Update your account password.'
                  : 'Your password is managed by your sign-in provider.'}
              </p>

            </div>

            <div className="profile-security-actions">

              {hasPasswordProvider ? (
                <button
                  type="button"
                  className="profile-edit-btn"
                  disabled={busy}
                  onClick={() => {
                    clearMessages();

                    if (showPasswordForm) {
                      closePasswordForm();
                    } else {
                      setShowPasswordForm(true);
                    }
                  }}
                >
                  {showPasswordForm
                    ? 'Close'
                    : 'Change Password'}
                </button>
              ) : (
                <span className="profile-provider-badge">
                  {user.providerData.some(
                    (provider) =>
                      provider.providerId === 'google.com'
                  )
                    ? 'Google Sign-In'
                    : 'External Sign-In'}
                </span>
              )}

            </div>

          </div>

          {showPasswordForm && hasPasswordProvider && (

            <form
              className="profile-password-form"
              onSubmit={handleUpdatePassword}
            >

              <h3>Update Password</h3>

              {passwordError && (
                <p
                  className="profile-error"
                  role="alert"
                >
                  {passwordError}
                </p>
              )}

              <div className="profile-field">

                <label htmlFor="current-password">
                  Current Password
                </label>

                <input
                  id="current-password"
                  type={showPasswords ? 'text' : 'password'}
                  name="currentPassword"
                  value={passwordData.currentPassword}
                  onChange={handlePasswordChange}
                  disabled={busy}
                  autoComplete="current-password"
                  placeholder="Enter current password"
                  required
                />

              </div>

              <div className="profile-field">

                <label htmlFor="new-password">
                  New Password
                </label>

                <input
                  id="new-password"
                  type={showPasswords ? 'text' : 'password'}
                  name="newPassword"
                  value={passwordData.newPassword}
                  onChange={handlePasswordChange}
                  disabled={busy}
                  autoComplete="new-password"
                  placeholder="Enter new password"
                  minLength={8}
                  required
                />

                <small>Minimum 8 characters.</small>

              </div>

              <div className="profile-field">

                <label htmlFor="confirm-password">
                  Confirm New Password
                </label>

                <input
                  id="confirm-password"
                  type={showPasswords ? 'text' : 'password'}
                  name="confirmPassword"
                  value={passwordData.confirmPassword}
                  onChange={handlePasswordChange}
                  disabled={busy}
                  autoComplete="new-password"
                  placeholder="Confirm new password"
                  required
                />

              </div>

              <label className="profile-password-toggle">

                <input
                  type="checkbox"
                  checked={showPasswords}
                  disabled={busy}
                  onChange={(e) =>
                    setShowPasswords(e.target.checked)
                  }
                />

                Show passwords

              </label>

              <div className="profile-actions">

                <button
                  type="button"
                  className="profile-cancel-btn"
                  disabled={busy}
                  onClick={closePasswordForm}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="profile-save-btn"
                  disabled={busy}
                >
                  {passwordBusy
                    ? 'Updating...'
                    : 'Update Password'}
                </button>

              </div>

            </form>
          )}

          <div className="profile-security-divider"></div>

          {/* LOGOUT */}

          <div className="profile-security-row">

            <div className="profile-security-icon profile-logout-icon">
              🚪
            </div>

            <div className="profile-security-info">

              <h3>Logout</h3>

              <p>
                Sign out of your HerWell account.
              </p>

            </div>

            <div className="profile-security-actions">

              <button
                type="button"
                className="profile-logout-btn"
                disabled={busy}
                onClick={handleLogout}
              >
                {logoutBusy ? 'Logging out...' : 'Logout'}
              </button>

            </div>

          </div>

        </section>

        <footer className="profile-footer">
          Made with 💗 for your well-being | HerWell
        </footer>

      </div>
    </div>
  );
}

export default Profile;
