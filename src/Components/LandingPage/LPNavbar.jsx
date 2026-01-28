import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../../Styles/LandingPage/LPNavbar.css';
import logo1 from '../../Images/meelovalogonobg.png';
import languagetraslater from '../../Images/languagetranslator.png';
import { FaBars, FaTimes } from 'react-icons/fa';

const LPNavbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="lp-navbar-nav">
      <div className="lp-navbar-div-container">
        <div className="lp-navbar-div-logo">
          <a href="/" className="lp-navbar-a-logo-link">
            <Link to="/" className="lp-navbar-img-logo-link">
  <img src={logo1} alt="Meelova Logo" className="lp-navbar-img-logo" />
</Link>
            {/* <span className="lp-navbar-span-logo-text">Meelova</span> */}
          </a>
        </div>

        <div className={`lp-navbar-div-actions ${menuOpen ? 'active' : ''}`}>

<Link to="/list-your-service" className="lp-navbar-a-list-service">
  List your Service
</Link>

          <a href="/login" className="lp-navbar-a-login-register">Login/Register</a>
          <a href="/language-support" className="lp-navbar-a-language-support">
            <img src={languagetraslater} alt="languagetraslater icon" className="lp-navbar-languagetraslater-icon" />
          </a>
        </div>

        <div className="lp-navbar-div-hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          {/* <i className={menuOpen ? 'fas fa-times' : 'fas fa-bars'}></i> */}
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>
    </nav>
  );
};

export default LPNavbar;

