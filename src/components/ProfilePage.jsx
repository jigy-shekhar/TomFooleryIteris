import { useState } from 'react';
import { FaUserCircle, FaCog, FaQuestionCircle, FaGlobe, FaMoon, FaSignOutAlt, FaChevronRight } from 'react-icons/fa';
import './ProfilePage.css';

function ProfilePage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const handleAuth = () => {
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return (
      <div className="profile-page auth-container">
        <div className="auth-content">
          <div className="auth-logo">
            <div className="logo-icon">Iteris</div>
            <h1>Welcome</h1>
            <p>Sign in to manage your trips and preferences</p>
          </div>
          
          <div className="auth-buttons">
            <button className="auth-btn primary" onClick={handleAuth}>
              Log In
            </button>
            <button className="auth-btn secondary" onClick={handleAuth}>
              Sign Up
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-info">
          <div className="avatar-large">
            <FaUserCircle />
          </div>
          <h2>John Doe</h2>
          <p>john.doe@example.com</p>
        </div>
      </div>

      <div className="profile-sections">
        <div className="section-title">Settings</div>
        
        <button className="menu-item">
          <div className="menu-icon"><FaGlobe /></div>
          <div className="menu-label">Language</div>
          <div className="menu-value">English</div>
          <FaChevronRight className="menu-arrow" />
        </button>

        <button className="menu-item" onClick={() => setDarkMode(!darkMode)}>
          <div className="menu-icon"><FaMoon /></div>
          <div className="menu-label">Dark Mode</div>
          <div className="toggle-switch">
            <div className={`switch ${darkMode ? 'on' : 'off'}`}></div>
          </div>
        </button>

        <div className="section-title">Support</div>

        <button className="menu-item">
          <div className="menu-icon"><FaQuestionCircle /></div>
          <div className="menu-label">Help & FAQ</div>
          <FaChevronRight className="menu-arrow" />
        </button>

        <button className="menu-item">
          <div className="menu-icon"><FaCog /></div>
          <div className="menu-label">App Settings</div>
          <FaChevronRight className="menu-arrow" />
        </button>

        <button className="menu-item logout" onClick={() => setIsLoggedIn(false)}>
          <div className="menu-icon"><FaSignOutAlt /></div>
          <div className="menu-label">Log Out</div>
        </button>
      </div>
    </div>
  );
}

export default ProfilePage;

