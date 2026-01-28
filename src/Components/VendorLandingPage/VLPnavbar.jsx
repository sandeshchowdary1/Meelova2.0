import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import "../../Styles/VendorLandingPage/VLPnavbar.css";
import { FaBars, FaTimes } from 'react-icons/fa';
import { useNavigate } from "react-router-dom";
// import { FaLanguage, FaMoon } from 'react-icons/fa';
import meelovaLogo from "../../Images/VLP/meelovalogonobg.png";
import languagetranslator from "../../Images/languagetranslator.png";

const VLPNavbar = () => {
    const navigate = useNavigate(); 
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="vlp-navbar">
      {/* --- Left Section: Logo --- */}
      <div className="vlp-navbar-left">
        <Link to="/" className="vlp-navbar-logo-link">
  <img src={meelovaLogo} alt="Meelova Logo" className="vlp-navbar-logo" />
  <span className="logo-text">Meelova</span>
</Link>
      </div>

      {/* --- Mobile Menu Icon --- */}
      <div className="vlp-navbar-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
        {isMenuOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* --- Right Section: Items --- */}
      <div className={`vlp-navbar-right ${isMenuOpen ? 'active' : ''}`}>
        <img src={languagetranslator} alt="Language Translator" className="vlp-navbar-icon" />
        {/* <FaMoon className="vlp-navbar-icon" /> */}
        <span className="vlp-navbar-text">Already a Partner?</span>
        <button
              type="button"
              className="vlp-navbar-btn"
              onClick={() => navigate("/Vendor-Signin")}
            > 
             Sign in
            </button>
      </div>
    </nav>
  );
};

export default VLPNavbar;
