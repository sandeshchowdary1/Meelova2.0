import React, { useState } from 'react';
import '../styles/LPNavbar.css';
import logo1 from '../images/logo.png';
import languagetraslater from '../images/languagetraslater.png';

const LPNavbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="lp-navbar-nav">
      <div className="lp-navbar-div-container">
        <div className="lp-navbar-div-logo">
          <a href="/" className="lp-navbar-a-logo-link">
            <img src={logo1} alt="Meelova Logo" className="lp-navbar-img-logo" />
            <span className="lp-navbar-span-logo-text">Meelova</span>
          </a>
        </div>

        <div className={`lp-navbar-div-actions ${menuOpen ? 'active' : ''}`}>
          <a href="/list-service" className="lp-navbar-a-list-service">List your Service</a>
          <a href="/login" className="lp-navbar-a-login-register">Login/Register</a>
          <a href="/language-support" className="lp-navbar-a-language-support">
            <img src={languagetraslater} alt="languagetraslater icon" className="lp-navbar-languagetraslater-icon" />
          </a>
        </div>

        <div className="lp-navbar-div-hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <i className={menuOpen ? 'fas fa-times' : 'fas fa-bars'}></i>
        </div>
      </div>
    </nav>
  );
};

export default LPNavbar;