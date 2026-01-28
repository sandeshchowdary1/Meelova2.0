import React from 'react';
import "../../Styles/VendorLandingPage/VLPfooter.css";
import { FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { FiPhone, FiMail } from 'react-icons/fi';
// --- Global Constants ---
const SOCIAL_ICON_COLOR = '#9CA3AF';
// const ICON_COLOR = '#FF7F41';

// --- SVG ICON LIBRARY (Required for Footer) ---

// Footer Icons
const LinkedInIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path fill={SOCIAL_ICON_COLOR} d="M416 32H32C14.3 32 0 46.3 0 64v384c0 17.7 14.3 32 32 32h384c17.7 0 32-14.3 32-32V64c0-17.7-14.3-32-32-32zM136 400c0 8.8-7.2 16-16 16H80c-8.8 0-16-7.2-16-16V192c0-8.8 7.2-16 16-16h40c8.8 0 16 7.2 16 16v208zm-20-208c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32zM384 400c0 8.8-7.2 16-16 16h-40c-8.8 0-16-7.2-16-16V280c0-17.7-14.3-32-32-32s-32 14.3-32 32v120c0 8.8-7.2 16-16 16h-40c-8.8 0-16-7.2-16-16V192c0-8.8 7.2-16 16-16h40c8.8 0 16 7.2 16 16v24c16.9-10.4 36.5-16 57.8-16 58.7 0 106.2 47.5 106.2 106.2V400z" /></svg>);
const InstagramIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path fill={SOCIAL_ICON_COLOR} d="M224.1 128.1c-43.2 0-82.7 17.4-110.1 44.8-27.4 27.4-44.8 66.8-44.8 110.1s17.4 82.7 44.8 110.1c27.4 27.4 66.8 44.8 110.1 44.8s82.7-17.4 110.1-44.8c27.4-27.4 44.8-66.8 44.8-110.1s-17.4-82.7-44.8-110.1c-27.4-27.4-66.8-44.8-110.1-44.8zm0 255.4c-80 0-145.4-65.4-145.4-145.4S144.1 103.7 224.1 103.7s145.4 65.4 145.4 145.4-65.4 145.4-145.4 145.4zM400 32H48C21.5 32 0 53.5 0 80v352c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V80c0-26.5-21.5-48-48-48zM368 144c-13.3 0-24-10.7-24-24s10.7-24 24-24 24 10.7 24 24-10.7 24-24 24z" /></svg>);
const TwitterIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill={SOCIAL_ICON_COLOR} d="M459.4 151.7c.3 4.5.3 9.1.3 13.6 0 139.1-105.7 299.7-299.7 299.7-59.5 0-114.7-17.3-161.2-47.2 8.3 1 16.7 1.4 25.1 1.4 49.3 0 94.6-16.5 130.3-44.8-46-1.5-85.3-31.2-98.8-73.4 6.4 1.1 12.9 1.6 19.5 1.6 19.8 0 39.1-2.6 57.3-7.9-50.6-10.3-89.4-54.7-89.4-109.1v-1.4c15 8.3 32.4 13.3 50.8 13.9-30.8-20.5-51.2-55.9-51.2-93.8 0-20.6 5.6-40.1 15.2-57 55.4 68.4 138 113.6 230.1 118.4-1.7-8.3-2.6-16.9-2.6-25.7 0-62.2 50.4-112.6 112.6-112.6 32.4 0 61.8 13.6 82.4 35.5 25.7-4.8 50.2-14.5 72.3-27.7-8.6 26.8-25.7 49.3-48.4 63.8 22.8-2.6 44.7-8.9 65.2-17.9-15.1 21.8-33.9 40.7-54.7 56.1z" /></svg>);
const CheckMarkIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
    <path fill="#10B981" d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0L143 273c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l41 41 95-95c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z" />
  </svg>
);
const EnvelopeIcon = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill={SOCIAL_ICON_COLOR} d="M48 64C21.5 64 0 85.5 0 112v288c0 26.5 21.5 48 48 48h416c26.5 0 48-21.5 48-48V112c0-26.5-21.5-48-48-48H48zM416 160h-64v-32c0-17.7-14.3-32-32-32H192c-17.7 0-32 14.3-32 32v32H96V112h320v48z" /></svg>
);
const PhoneIcon = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill={SOCIAL_ICON_COLOR} d="M497.5 450.7l-94-94c-33-33-85.1-33-118.1 0L247 375.4c-8.9 8.9-23.3 8.9-32.2 0L171 306.9c-33-33-33-85.1 0-118.1l94-94c33-33 85.1-33 118.1 0l48.6 48.6c8.9 8.9 8.9 23.3 0 32.2l-32.2 32.2c-8.9 8.9-23.3 8.9-32.2 0l-16-16c-8.9-8.9-23.3-8.9-32.2 0l-32.2 32.2c-8.9 8.9-23.3 8.9-32.2 0L128 351.9c-33 33-33 85.1 0 118.1l94 94c33 33 85.1 33 118.1 0l94-94c8.9-8.9 8.9-23.3 0-32.2l-32.2-32.2c-8.9-8.9-23.3-8.9-32.2 0zM400 320c-33 33-85.1 33-118.1 0l-32.2-32.2c-8.9-8.9-23.3-8.9-32.2 0l-16 16c-8.9 8.9-23.3 8.9-32.2 0l-32.2-32.2c-8.9-8.9-23.3-8.9-32.2 0L144 288c-33 33-85.1 33-118.1 0L8 194.2c-12.5-12.5-12.5-32.8 0-45.3L153.9 8c12.5-12.5 32.8-12.5 45.3 0l94 94c12.5 12.5 12.5 32.8 0 45.3l-94 94c-12.5 12.5-32.8 12.5-45.3 0l-16-16c-12.5-12.5-32.8-12.5-45.3 0z" /></svg>
);

// --- Component: Footer ---
const VLPFooter = () => (
  <footer className="VLP-body-footer">

    <div className="VLP-body-footer-content">
      {/* Column 1: Meelova Info & Socials */}
      <div className="VLP-body-footer-meelova-col">
        <h3 className="VLP-body-footer-title">Meelova</h3>
        <p className="VLP-body-footer-description">
          India's largest event and entertainment management platform connecting vendors with
          clients. Build your business with verified leads and secure payments.
        </p>
        <div className="lp-footer-social-icons">
                    <a href="https://www.instagram.com/meelova_events/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                      <FaInstagram />
                    </a>
                    <a href="https://www.linkedin.com/in/meelova/?originalSubdomain=in" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                      <FaLinkedinIn />
                    </a>
                  </div>
        <div className="VLP-body-social-links">
          
          {/* <a href="#" className="VLP-body-social-link"><LinkedInIcon className="VLP-body-icon-size-social" /></a>
          <a href="#" className="VLP-body-social-link"><InstagramIcon className="VLP-body-icon-size-social" /></a>
          <a href="#" className="VLP-body-social-link"><TwitterIcon className="VLP-body-icon-size-social" /></a> */}
        </div>
      </div>

      {/* Column 2: Useful Links & Contact Us */}
      <div className="VLP-body-footer-center-col">
        <h3 className="VLP-body-footer-title">Useful links</h3>
        <div className="VLP-body-footer-links">
          <a href="#">Payment Process</a>
          <a href="#">Cancellation</a>
          <a href="#">Terms & conditions</a>
        </div>

        <h3 className="VLP-body-footer-title VLP-body-contact-title">Contact us</h3>
        <a href="tel:+91 9849957728" className="lp-footer-contact-item">
                    <FiPhone />
                    <span>+91 9849957728</span>
                  </a>
                  <a href="mailto:info@meelova.in" className="lp-footer-contact-item"
                    target="_blank" rel="noopener noreferrer">
                    <FiMail />
                    <span>info@meelova.in</span>
                  </a>
        {/* <p className="VLP-body-contact-detail">
          <EnvelopeIcon className="VLP-body-icon-size-contact" />
          info@meelova.in
        </p>
        <p className="VLP-body-contact-detail">
          <PhoneIcon className="VLP-body-icon-size-contact" />
          9837827284
        </p> */}
      </div>

      {/* Column 3: Register for Free Card */}
      <div className="VLP-body-footer-register-col">
        <div className="VLP-body-register-card">
          <h4 className="VLP-body-register-title">Register for free</h4>
          <div className="VLP-body-register-benefit">
            <CheckMarkIcon className="VLP-body-icon-size-checkmark" />
            Genuine leads and booking
          </div>
          <div className="VLP-body-register-benefit">
            <CheckMarkIcon className="VLP-body-icon-size-checkmark" />
            Secure and fast payments
          </div>
          <div className="VLP-body-register-benefit">
            <CheckMarkIcon className="VLP-body-icon-size-checkmark" />
            24/7 Customer service
          </div>
          <button className="VLP-body-register-btn">Register now</button>
        </div>
      </div>
    </div>

    {/* Line above Copyright */}
    <div className="VLP-body-footer-separator"></div>

    {/* Copyright Line */}
    <div className="VLP-body-copyright">
      &copy; copy rights. All rights are reserved to Meelova.in 2025
    </div>
  </footer>
);

export default VLPFooter;
