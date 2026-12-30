
import { Routes, Route, Link } from 'react-router-dom';
import './App.css';
import heroImage from './assets/hero.png';
import logo from './assets/logo.png';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Details from './pages/Details';
import MenstrualHealth from "./pages/MenstrualHealth";
import Activity from "./pages/Activity";
import Hydration from "./pages/Hydration";
import Nutrition from "./pages/Nutrition";
import HydrationReminderHost from "./components/HydrationReminderHost";
function Home() {
  return (
    <div className="website">

      {/* Navigation */}
      <header className="navbar">
        <a href="#home" className="logo-container">
          <img src={logo} alt="HerWell Logo" className="logo" />
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="nav-buttons">
          <Link
  to="/login"
  className="login-btn"
  style={{
    display: 'inline-block',
    position: 'relative',
    zIndex: 10,
    cursor: 'pointer',
    textDecoration: 'none'
  }}
>
  Login
</Link>
          <Link to="/signup" className="signup-btn">Sign Up</Link>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">YOUR WELLNESS, YOUR WAY</span>

            <h1>
              Take charge of your health.
              <span> Embrace your well-being.</span>
            </h1>

            <p>
              Your everyday companion for understanding your body,
              building healthy habits and living a healthier,
              happier life.
            </p>

            <div className="hero-buttons">
              <button className="primary-btn">Get Started →</button>
              <button className="secondary-btn">Explore Features</button>
            </div>

            <div className="hero-note">
              ♡ Small steps. Healthier days. A better you.
            </div>
          </div>

          <div className="hero-image">
            <img src={heroImage} alt="HerWell wellness illustration" />
          </div>
        </section>

        {/* Features Section */}
        <section className="features" id="features">
          <div className="section-heading">
            <span>WHAT HERWELL OFFERS</span>
            <h2>Your health, all in one place.</h2>
            <p>
              Simple tools to help you understand and improve
              your everyday wellness.
            </p>
          </div>

          <div className="feature-grid">
            <article className="feature-card">
              <div className="feature-icon">🌸</div>
              <h3>Menstrual Health</h3>
              <p>Understand your cycle and track your periods.</p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">💧</div>
              <h3>Hydration</h3>
              <p>Build healthy water-drinking habits every day.</p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">🏃‍♀️</div>
              <h3>Activity</h3>
              <p>Monitor your daily movement and exercise.</p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">🥗</div>
              <h3>Nutrition</h3>
              <p>Keep track of your food and nutrition habits.</p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">🌙</div>
              <h3>Sleep</h3>
              <p>Understand your sleep patterns and routines.</p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">💗</div>
              <h3>Mood & Wellness</h3>
              <p>Reflect on your mood and emotional well-being.</p>
            </article>
          </div>
        </section>

        {/* About Section */}
        <section className="about" id="about">
          <span>ABOUT HERWELL</span>
          <h2>Because your well-being matters.</h2>
          <p>
            HerWell brings your everyday wellness information
            together in one convenient platform. Track your
            habits, discover patterns and make informed
            choices about your health.
          </p>
        </section>

        {/* Call to Action */}
        <section className="cta" id="contact">
          <h2>Start your wellness journey today.</h2>
          <p>Every small step towards better health matters.</p>
          <button className="primary-btn">Join HerWell →</button>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <a href="#home" className="logo">Her<span>Well</span></a>
        <p>Care for yourself. Every day.</p>
        <small>© 2026 HerWell. All rights reserved.</small>
      </footer>

    </div>
  );
}

function App() {
  return (
    <>
    <HydrationReminderHost />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/details" element={<Details />}/>
      <Route path="/menstrual-health" element={<MenstrualHealth />} />
      <Route path="/activity" element={<Activity />} />
      <Route path="/hydration" element={<Hydration />} />
      <Route path="/nutrition" element={<Nutrition />} />
    </Routes>
    </>
  );
}

export default App;
