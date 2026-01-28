import React from 'react';
import '../../Styles/LandingPage/LPProcess.css';
import process_conform from '../../Images/LandingPage/process_conform.png';
import process_discover from '../../Images/LandingPage/process_discover.png';
import process_finally from '../../Images/LandingPage/process_finally.png';
import process_find from '../../Images/LandingPage/process_find.png';
import process_signup from '../../Images/LandingPage/process_signup.png';
import vendorscategory_catering from '../../Images/LandingPage/vendorscategory_catering.png';
import vendorscategory_dj_music from '../../Images/LandingPage/vendorscategory_dj_music.png';
import vendorscategory_makeup from '../../Images/LandingPage/vendorscategory_makeup.png';
import vendorscategorydecorator from '../../Images/LandingPage/vendorscategorydecorator.png';
import vendorscategoryphotgraphy from '../../Images/LandingPage/vendorscategoryphotgraphy.png';
import vendorscategory_venue from '../../Images/LandingPage/vendorscategory_venue.png';

// --- ICONS FOR "STEPS OF PROCESS" ---
const steps = [
  {
    icon: <img src={process_signup} alt="Sign Up" className="lp-process-icon-img" />,
    text: 'Sign Up or Log In to Get Started',
  },
  {
    icon: <img src={process_discover} alt="process_discover" className="lp-process-icon-img" />,
    text: 'Discover services for your event',
  },
  {
    icon: <img src={process_find} alt="process_find" className="lp-process-icon-img" />,
    text: 'Find the Right Service Provider and Send a Request',
  },
  {
    icon: <img src={process_conform} alt="process_conform" className="lp-process-icon-img" />,
    text: 'Confirm with provider, pay advance',
  },
  {
    icon: <img src={process_finally} alt="process_finally" className="lp-process-icon-img" />,
    text: 'Finally, enjoy your perfect event',
  },
];

// --- DATA FOR "NO. OF VENDORS" ---
const vendorCounts = [
  {icon: <img src={vendorscategory_venue} alt="vendorscategory_venue" className="lp-nvendors-icon-img" />, // Using a new class
   count: '190+', name: 'Venue' },
  { icon: <img src={vendorscategorydecorator} alt="vendorscategorydecorator" className="lp-nvendors-icon-img" />,
   count: '180+', name: 'Decorator' },
  { icon: <img src={vendorscategoryphotgraphy} alt="vendorscategoryphotgraphy" className="lp-nvendors-icon-img" />,
   count: '170+', name: 'Photography' },
  { icon: <img src={vendorscategory_dj_music} alt="vendorscategory_dj_music" className="lp-nvendors-icon-img" />,
   count: '160+', name: 'Entertainment' },
  { icon: <img src={vendorscategory_makeup} alt="vendorscategory_makeup" className="lp-nvendors-icon-img" />,
   count: '150+', name: 'Makeup' },
  { icon: <img src={vendorscategory_catering} alt="vendorscategory_catering" className="lp-nvendors-icon-img" />,
   count: '190+', name: 'Catering' }
];

// --- ICONS FOR "WHY MEELOVA?" ---
// Placeholder SVGs. Replace with your actual icons.
const WhyIcon1 = () => <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lp-why-feature-icon"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>;
const WhyIcon2 = () => <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lp-why-feature-icon"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>;
const WhyIcon3 = () => <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lp-why-feature-icon"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>;


const LPProcess = () => {
  return (
    // Wrap all sections in a React Fragment
    <>
      {/* --- SECTION 1: STEPS OF PROCESS (Existing) --- */}
      <section className="lp-process-section">
        <h2 className="lp-process-title">STEPS OF PROCESS</h2>
        <div className="lp-process-container">
          {steps.map((step, index) => (
            <React.Fragment key={index}>
              <div className="lp-process-step">
                <div className="lp-process-icon-frame">
                  {step.icon}
                </div>
                <p className="lp-process-text">{step.text}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="lp-process-arrow">
                  &rarr; {/* Right arrow HTML entity */}
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* --- SECTION 2: NO. OF VENDORS (Existing) --- */}
      <section className="lp-nvendors-section">
        <h2 className="lp-nvendors-title">NO. OF VENDORS PER CATEGORY</h2>
        <div className="lp-nvendors-container">
          {vendorCounts.map((item) => (
            <div className="lp-nvendors-item" key={item.name}>
              <div className="lp-nvendors-icon-frame"> {/* Added frame div */}
                {item.icon}
              </div>
              <p className="lp-nvendors-count">{item.count}</p>
              <p className="lp-nvendors-name">{item.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- SECTION 3: WHY MEELOVA? (New) --- */}
      <section className="lp-why-section">
        <div className="lp-why-testimonials">
          <div className="lp-why-testimonial-box">
            <span className="lp-why-quote-icon">“</span>
            <p className="lp-why-testimonial-text">
              Meelova made planning our dream wedding seamless!!
            </p>
          </div>
          <div className="lp-why-testimonial-box">
            <span className="lp-why-quote-icon">“</span>
            <p className="lp-why-testimonial-text">
              Found the best DJ for my birthday party in minutes!!
            </p>
          </div>
        </div>
        <div className="lp-why-features">
          <h2 className="lp-why-title">Why Meelova?</h2>
          <ul className="lp-why-features-list">
            <li className="lp-why-feature-item">
              <WhyIcon1 />
              <p>Meelova is your all in one event booking platform.</p>
            </li>
            <li className="lp-why-feature-item">
              <WhyIcon2 />
              <p>Discover, and book all verified vendors and services in one place</p>
            </li>
            <li className="lp-why-feature-item">
              <WhyIcon3 />
              <p>Stress-free, seamless, and memorable</p>
            </li>
          </ul>
          <button className="lp-why-cta-button">Get Started</button>
        </div>
      </section>
    </>
  );
};

export default LPProcess;

