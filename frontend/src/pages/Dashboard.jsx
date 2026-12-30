
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../services/firebase';
import logo from '../assets/logo.png';
import './Dashboard.css';
import { Link } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        navigate('/login', { replace: true });
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login', { replace: true });
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (loading) {
    return <div className="dashboard-loading">Loading HerWell...</div>;
  }

  if (!user) {
    return null;
  }

  const firstName = user.displayName
    ? user.displayName.split(' ')[0]
    : user.email?.split('@')[0];

  const wellnessCards = [
    {
      title: 'Menstrual Health',
      value: 'Not recorded',
      description: 'Track your cycle',
      icon: '🌸',
      color: 'pink',
    },
    {
      title: 'Hydration',
      value: '0 / 2 L',
      description: 'Daily water intake',
      icon: '💧',
      color: 'blue',
    },
    {
      title: 'Activity',
      value: '0 steps',
      description: 'Daily movement',
      icon: '👟',
      color: 'purple',
    },
    {
      title: 'Sleep',
      value: 'Not recorded',
      description: 'Track your rest',
      icon: '🌙',
      color: 'lavender',
    },
    {
      title: 'Nutrition',
      value: 'Not recorded',
      description: 'Daily food tracking',
      icon: '🥗',
      color: 'green',
    },
    {
      title: 'Mood & Wellness',
      value: 'Not recorded',
      description: 'How are you feeling?',
      icon: '💗',
      color: 'peach',
    },
  ];

  
const menuItems = [
  { label: 'Overview', icon: '▦' },
  { label: 'Details', icon: '📋' },
  { label: 'Menstrual Health', icon: '🌸' },
  { label: 'Activity', icon: '👟' },
  { label: 'Hydration', icon: '💧' },
  { label: 'Nutrition', icon: '🥗' },
  { label: 'Sleep', icon: '🌙' },
  { label: 'Mood & Wellness', icon: '💗' },
  { label: 'Profile', icon: '👤' },
];


  return (
    <div className="dashboard-layout">

      {/* Sidebar */}
      <aside className="dashboard-sidebar">

        <div className="dashboard-brand">
          <img src={logo} alt="HerWell Logo" />
        </div>

        <p className="sidebar-heading">MENU</p>

        
<nav className="sidebar-navigation">
  {menuItems.map((item, index) => (
    <button
      key={item.label}
      type="button"
      className={`sidebar-item ${index === 0 ? 'active' : ''}`}
      onClick={() => {
  if (item.label === 'Profile') {
    navigate('/profile');
  } else if (item.label === 'Details') {
    navigate('/details');
  } else if (item.label === 'Menstrual Health') {
    navigate('/menstrual-health');
  } else if (item.label === 'Activity') {
    navigate('/activity');
  } 
  else if (item.label === 'Hydration') {
    navigate('/hydration');
  }
  else if (item.label === 'Nutrition') {
    navigate('/nutrition');
  }
  else if (item.label !== 'Overview') {
    alert(`${item.label} feature will be developed next.`);
  }
}}
    >
      <span>{item.icon}</span>
      {item.label}
    </button>
  ))}
</nav>


        <button
          type="button"
          className="sidebar-logout"
          onClick={handleLogout}
        >
          <span>↪</span>
          Logout
        </button>

      </aside>

      {/* Main content */}
      <main className="dashboard-main">

        <header className="dashboard-header">
          <div>
            <p className="dashboard-date">
              YOUR PERSONAL WELLNESS SPACE
            </p>
          </div>

          <div className="dashboard-user">
            <div className="user-avatar">
              {firstName?.charAt(0).toUpperCase()}
            </div>
            <div>
              <strong>{firstName}</strong>
              <p>HerWell Member</p>
            </div>
          </div>
        </header>

        {/* Welcome section */}
        <section className="welcome-banner">
          <div>
            <p>WELCOME TO HERWELL</p>
            <h2>Hello, {firstName}! 💗</h2>
            <span>
              Take a moment for yourself. Your wellness journey
              starts with small steps.
            </span>
          </div>

          <div className="welcome-decoration">🌷</div>
        </section>

        {/* Wellness overview */}
        <section className="wellness-section">
          <div className="section-title">
            <div>
              <h2>Your Wellness Overview</h2>
              <p>Keep track of your everyday health habits.</p>
            </div>
          </div>

          <div className="wellness-grid">
            {wellnessCards.map((card) => (
              <div
                className={`wellness-card ${card.color}`}
                key={card.title}
              >
                <div className="wellness-card-icon">
                  {card.icon}
                </div>

                <h3>{card.title}</h3>
                <h4>{card.value}</h4>
                <p>{card.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Activity section */}
        <section className="activity-section">
          <div>
            <h2>Your Wellness Journey</h2>
            <p>
              Your daily health information will appear here
              as you start tracking your activities.
            </p>
          </div>

          <div className="activity-empty">
            <span>🌼</span>
            <h3>Your journey starts today!</h3>
            <p>
              Start recording your daily wellness activities
              to see your progress here.
            </p>
          </div>
        </section>

        <footer className="dashboard-footer">
          Made with 💗 for your well-being | HerWell
        </footer>

      </main>
    </div>
  );
}

export default Dashboard;
