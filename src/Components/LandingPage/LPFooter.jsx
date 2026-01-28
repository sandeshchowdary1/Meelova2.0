import React from 'react';
import { Link } from 'react-router-dom';
import '../../Styles/LandingPage/LPFooter.css';

// Importing icons from react-icons
import { FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { FiPhone, FiMail } from 'react-icons/fi';

const LPFooter = () => {
  return (
    <footer className="lp-footer-section">
      <div className="lp-footer-container">
        
        {/* Column 1: Brand and Socials */}
        <div className="lp-footer-column lp-footer-brand">
          <Link to="/" className="lp-footer-brand-name">Meelova</Link>
          <p className="lp-footer-tagline">Your Event, Perfected</p>
          <div className="lp-footer-social-icons">
            <a href="https://www.instagram.com/meelova_events?igsh=MWY3dGM1dDRxcnZicw==" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="lp-footer-column lp-footer-links">
          <h3 className="lp-footer-title">Quick Links</h3>
          <Link to="/about-us">About Us</Link>
          <Link to="/list-your-service">List Your Services</Link>
          <Link to="/faq">FAQs</Link>
          <Link to="/contact-us">Contact Us</Link>
        </div>

        {/* Column 3: Get In Touch */}
        <div className="lp-footer-column lp-footer-contact">
          <h3 className="lp-footer-title">Get In Touch</h3>
          <a href="tel:+91 9849957728" className="lp-footer-contact-item">
            <FiPhone />
            <span>+91 9849957728</span>
          </a>
          <a href="mailto:info@meelova.in" className="lp-footer-contact-item"
            target="_blank" rel="noopener noreferrer">
            <FiMail />
            <span>info@meelova.in</span>
          </a>

          <Link to="/search" className="lp-footer-cta-button">
            FIND YOUR SERVICE
          </Link>
        </div>

      </div>

      {/* Bottom Copyright Bar */}
      <div className="lp-footer-copyright-bar">
        <p>@2025 Copyrights Reserved</p>
      </div>
    </footer>
  );
};

export default LPFooter;
