import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import "../../Styles/VendorLandingPage/VLPhero.css";
import VendorHeroBanner from "../../Images/VLP/VendorHeroBanner.png";

const SERVICES = [
  'All types of Services',
  'Catering',
  'Venue',
  'DJ Sound',
  'Photography',
  'Decorations',
  'Artists'
];
const INTERVAL_MS = 1500; // Rotate every 1.5s

const VLPhero = () => {
  const navigate = useNavigate(); // ✅ FIX: initialize navigate
  const [serviceIndex, setServiceIndex] = useState(0);
  const currentService = SERVICES[serviceIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setServiceIndex((prevIndex) => (prevIndex + 1) % SERVICES.length);
    }, INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  const CheckIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="vlp-hero-check-icon"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );

  return (
    <section 
      className="vlp-hero-container"
      style={{ backgroundImage: `url(${VendorHeroBanner})` }}
    >
      <div className="vlp-hero-content">

        {/* === LEFT TEXT SECTION === */}
        <div className="vlp-hero-text">
          <h1 className="vlp-hero-title">
            <span className="vlp-hero-title-prefix">List your</span>{' '}
          </h1>
          <h1>
            <span className="vlp-hero-dynamic">{currentService}</span>
          </h1>

          <h2 className="vlp-hero-subtitle">
            On <span className="vlp-hero-highlight">Meelova.in</span>
          </h2>

          <p className="vlp-hero-description">
            Meelova is India's premier event booking platform that connects clients for every occasion.
          </p>
        </div>

        {/* === RIGHT REGISTRATION SECTION === */}
        <div className="vlp-hero-register">
          <div className="vlp-hero-register-box">
            <h3 className="vlp-hero-register-title">Register for free</h3>

            <div className="vlp-hero-features">
              <div className="vlp-hero-feature-item">
                <CheckIcon />
                <span>Genuine leads and booking</span>
              </div>
              <div className="vlp-hero-feature-item">
                <CheckIcon />
                <span>Secure and fast payments</span>
              </div>
              <div className="vlp-hero-feature-item">
                <CheckIcon />
                <span>24/7 Customer service</span>
              </div>
            </div>
            <button
              type="button"
              className="vlp-hero-register-btn"
              onClick={() => navigate("/Vendor-SignUP")}
            > 
              Register now
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default VLPhero;
