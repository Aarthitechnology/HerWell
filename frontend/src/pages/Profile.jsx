
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

import { auth, db } from '../services/firebase';
import './Profile.css';

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    gender: '',
    address: '',
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        navigate('/login', { replace: true });
        setLoading(false);
        return;
      }

      setUser(currentUser);

      try {
        const userRef = doc(db, 'users', currentUser.uid);
        const userSnapshot = await getDoc(userRef);
        const savedData = userSnapshot.exists()
          ? userSnapshot.data()
          : {};

        setFormData({
          fullName: savedData.fullName || currentUser.displayName || '',
          phone: savedData.phone || currentUser.phoneNumber || '',
          gender: savedData.gender || '',
          address: savedData.address || '',
        });
      } catch (err) {
        console.error('Profile loading error:', err);
        setError('Unable to load profile details.');
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!formData.fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }

    try {
      setSaving(true);

      await setDoc(
        doc(db, 'users', user.uid),
        {
          fullName: formData.fullName.trim(),
          phone: formData.phone.trim(),
          gender: formData.gender,
          address: formData.address.trim(),
        },
        { merge: true }
      );

      setMessage('Profile updated successfully!');
      setEditing(false);
    } catch (err) {
      console.error('Profile update error:', err);
      setError('Unable to update profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="profile-loading">Loading profile...</div>;
  }

  if (!user) return null;

  const displayName = formData.fullName || user.email;

  return (
    <div className="profile-page">
      <div className="profile-container">

        <div className="profile-header">
          <div>
            <p className="profile-subtitle">YOUR ACCOUNT</p>
            <h1>My Profile</h1>
            <p>Manage your personal information.</p>
          </div>

          <button
            type="button"
            className="profile-back-btn"
            onClick={() => navigate('/dashboard')}
          >
            ← Dashboard
          </button>
        </div>

        <section className="profile-card">

          <div className="profile-top">
            <div className="profile-avatar">
              {displayName?.charAt(0).toUpperCase()}
            </div>

            <div className="profile-user-info">
              <h2>{displayName}</h2>
              <p>{user.email}</p>
              <span>HerWell Member</span>
            </div>
          </div>

          <div className="profile-divider"></div>

          <div className="profile-section-heading">
            <div>
              <h2>Personal Information</h2>
              <p>Your basic account details.</p>
            </div>

            {!editing && (
              <button
                type="button"
                className="profile-edit-btn"
                onClick={() => {
                  setMessage('');
                  setError('');
                  setEditing(true);
                }}
              >
                ✎ Edit Profile
              </button>
            )}
          </div>

          {message && <p className="profile-success">{message}</p>}
          {error && <p className="profile-error">{error}</p>}

          <form onSubmit={handleSave}>

            <div className="profile-form-grid">

              <div className="profile-field">
                <label>Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  disabled={!editing}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="profile-field">
                <label>Email Address</label>
                <input
                  type="email"
                  value={user.email || ''}
                  disabled
                />
                <small>Email is managed by your login account.</small>
              </div>

              <div className="profile-field">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={!editing}
                  placeholder="Enter your phone number"
                />
              </div>

              <div className="profile-field">
                <label>Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  disabled={!editing}
                >
                  <option value="">Select gender</option>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </div>

              <div className="profile-field profile-address">
                <label>Address</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  disabled={!editing}
                  placeholder="Enter your address"
                  rows="3"
                />
              </div>

            </div>

            {editing && (
              <div className="profile-actions">
                <button
                  type="button"
                  className="profile-cancel-btn"
                  onClick={() => {
                    setFormData((previous) => ({
                      ...previous,
                      fullName: user.displayName || previous.fullName,
                    }));
                    setEditing(false);
                    setMessage('');
                    setError('');
                    window.location.reload();
                  }}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="profile-save-btn"
                  disabled={saving}
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            )}

          </form>
        </section>

        <footer className="profile-footer">
          Made with 💗 for your well-being | HerWell
        </footer>

      </div>
    </div>
  );
}

export default Profile;
