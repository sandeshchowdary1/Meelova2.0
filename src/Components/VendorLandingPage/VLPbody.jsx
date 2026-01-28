import React, { useState, useMemo, useEffect } from 'react';
import "../../Styles/VendorLandingPage/VLPbody.css";
import checkCircleImage from "../../Images/VLP/checkCircleImage.png";
import Bolt from "../../Images/VLP/Bolt.png";
import Tachometer from "../../Images/VLP/Tachometer.png";
import ChartLine from "../../Images/VLP/ChartLine.png";
import CommentDots from "../../Images/VLP/CommentDots.png";
import UserPlus from "../../Images/VLP/UserPlus.png";
import Image from "../../Images/VLP/Image.png";
import RupeeSign from "../../Images/VLP/RupeeSign.png";
import ShieldAlt from "../../Images/VLP/ShieldAlt.png";
import CalendarCheck from "../../Images/VLP/CalendarCheck.png";
import MoneyBillAlt from "../../Images/VLP/MoneyBillAlt.png";
import FileInvoiceDollar from "../../Images/VLP/FileInvoiceDollar.png";
import Globe from "../../Images/VLP/Globe.png";
import MapMarkedAlt from "../../Images/VLP/MapMarkedAlt.png";
import ChartArea from "../../Images/VLP/ChartArea.png";



const ICON_COLOR = '#FF7F41';

const CheckCircleIcon = (props) => (
  <img src={checkCircleImage} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

const BoltIcon = (props) => (
  <img src={Bolt} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

const TachometerIcon = (props) => (
  <img src={Tachometer} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

const ChartLineIcon = (props) => (
  <img src={ChartLine} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

const CommentDotsIcon = (props) => (
  <img src={CommentDots} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

const UserPlusIcon = (props) => (
  <img src={UserPlus} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

const ImageIcon = (props) => (
  <img src={Image} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

const RupeeSignIcon = (props) => (
  <img src={RupeeSign} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

const ShieldAltIcon = (props) => (
  <img src={ShieldAlt} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

 const CalendarCheckIcon = (props) => (
  <img src={CalendarCheck} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

 const MoneyBillAltIcon = (props) => (
  <img src={MoneyBillAlt} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

 const FileInvoiceDollarIcon = (props) => (
  <img src={FileInvoiceDollar} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

const ChevronDownIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
    <path fill={ICON_COLOR} d="M224 416c-12.8 0-25.6-4.9-35.4-14.6L14.6 224c-19.5-19.5-19.5-51.2 0-70.7s51.2-19.5 70.7 0l138.7 138.7L362.7 153.3c19.5-19.5 51.2-19.5 70.7 0s19.5 51.2 0 70.7L259.4 401.4c-9.8 9.8-22.6 14.6-35.4 14.6z" />
  </svg>
);

const ChevronUpIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
    <path fill={ICON_COLOR} d="M224 96c12.8 0 25.6 4.9 35.4 14.6L433.4 288c19.5 19.5 19.5 51.2 0 70.7s-51.2 19.5-70.7 0L224 226.7 85.3 358.7c-19.5 19.5-51.2 19.5-70.7 0s-19.5-51.2 0-70.7L188.6 110.6c9.8-9.8 22.6-14.6 35.4-14.6z" />
  </svg>
);


 const GlobeIcon = (props) => (
  <img src={Globe} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

 const MapMarkedAltIcon = (props) => (
  <img src={MapMarkedAlt} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

 const ChartAreaIcon = (props) => (
  <img src={ChartArea} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

const ChevronLeftIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512">
    <path fill="#9CA3AF" d="M192 448c-8.188 0-16.38-3.125-22.62-9.375l-160-160c-12.5-12.5-12.5-32.75 0-45.25l160-160c12.5-12.5 32.75-12.5 45.25 0s12.5 32.75 0 45.25L77.25 256l137.4 137.4c12.5 12.5 12.5 32.75 0 45.25-6.25 6.25-14.44 9.375-22.69 9.375z" />
  </svg>
);

const ChevronRightIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512">
    <path fill="#9CA3AF" d="M64 448c8.188 0 16.38-3.125 22.62-9.375l160-160c12.5-12.5 12.5-32.75 0-45.25l-160-160c-12.5-12.5-32.75-12.5-45.25 0s-12.5 32.75 0 45.25L178.8 256 41.38 393.4c-12.5 12.5-12.5 32.75 0 45.25 6.25 6.25 14.44 9.375 22.69 9.375z" />
  </svg>
);

const StarIcon = (props) => (
  <svg {...props} viewBox="0 0 576 512" xmlns="http://www.w3.org/2000/svg">
    <path
      fill="#FF7F41"
      d="M316.7 17.8L371 150.2 516.5 171.5C543.7 175.5 554.6 209.2 534.6 228.9L429.4 331.4 454.2 476.7C458.8 503.8 430.3 524.1 406.2 511.3L288 448.8 169.8 511.3C145.7 524.1 117.2 503.8 121.8 476.7L146.6 331.4 41.4 228.9C21.4 209.2 32.3 175.5 59.5 171.5L205 150.2 259.3 17.8C270.4 -5.9 305.6 -5.9 316.7 17.8Z"
    />
  </svg>
);


// --- Sub-Component: FAQ Item (with Accordion Logic) ---
const VLPFAQItem = ({ question, answer, isOpen, toggleFAQ, index }) => {
  const Icon = isOpen ? ChevronUpIcon : ChevronDownIcon;
  return (
    <div className={`VLP-body-faq-item ${isOpen ? 'open' : ''}`} onClick={() => toggleFAQ(index)}>
      <div className="VLP-body-faq-header">
        <h3 className="VLP-body-faq-question">
          {question}
        </h3>
        <Icon className="VLP-body-faq-icon VLP-body-icon-size-small" />
      </div>
      {isOpen && (
        <div className="VLP-body-faq-answer">
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
};

// --- Main App Component ---
const App = () => {
const testimonials = useMemo(() => [
  {
    name: 'Emily Johnson',
    role: 'Owner, Gourmet Delights Catering',
    text: 'Before joining Meelova, managing leads and payments was extremely time-consuming. Now everything is centralized in one dashboard. I receive verified leads, instant confirmations, and timely payouts. My bookings have increased consistently, and I finally have time to focus on service quality instead of coordination.',
    rating: 5,
    imgSrc: 'https://placehold.co/40x40/FF7F41/ffffff?text=E',
  },
  {
    name: 'Michael Chen',
    role: 'Freelance Event Photographer',
    text: 'Meelova completely changed the way I get clients. Earlier, I depended on referrals and Instagram. Now I get serious clients who are ready to book. The transparent pricing, secure payments, and professional communication tools make this platform a must-have for freelancers.',
    rating: 5,
    imgSrc: 'https://placehold.co/40x40/FF7F41/ffffff?text=M',
  },
  {
    name: 'Sofia Patel',
    role: 'Event Decorator',
    text: 'What I love most about Meelova is the quality of clients. Every lead feels genuine. The verification process builds trust, and the platform showcases my work beautifully. I’ve seen noticeable growth in both revenue and brand value since joining.',
    rating: 5,
    imgSrc: 'https://placehold.co/40x40/FF7F41/ffffff?text=S',
  },
  {
    name: 'Rahul Verma',
    role: 'Wedding Planner',
    text: 'Handling weddings requires coordination with multiple vendors and clients. Meelova simplified everything for me — bookings, payments, and communication. The analytics also help me understand which services perform best. Highly recommended for serious professionals.',
    rating: 5,
    imgSrc: 'https://placehold.co/40x40/FF7F41/ffffff?text=R',
  },
  {
    name: 'Ananya Singh',
    role: 'Professional Makeup Artist',
    text: 'As a makeup artist, visibility is everything. Meelova helped me reach premium clients who value professionalism. I no longer worry about payment delays or fake inquiries. This platform feels built for people who want to scale.',
    rating: 5,
    imgSrc: 'https://placehold.co/40x40/FF7F41/ffffff?text=A',
  },
], []);


  // State for FAQ accordion
  const TESTIMONIAL_COUNT = testimonials.length;

const [activeIndex, setActiveIndex] = useState(1);

useEffect(() => {
  const interval = setInterval(() => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIAL_COUNT);
  }, 3000);

  return () => clearInterval(interval);
}, []);

  const [openFAQIndex, setOpenFAQIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenFAQIndex(openFAQIndex === index ? null : index);
  };

  // Static data for components (kept as is)
  const benefits = useMemo(() => [
    { icon: CheckCircleIcon, title: 'Verified leads', description: 'Get access to genuine, instant verified leads from real clients ready to book.' },
    { icon: BoltIcon, title: 'Instant payments', description: 'Instant payment transfers—no delays, no waiting.' },
    { icon: TachometerIcon, title: 'Smart Dashboard', description: 'All your leads, bookings, and payments in one smart dashboard.' },
    { icon: ChartLineIcon, title: 'Grow your Business', description: 'Grow your business and reach more clients with Meelova.' },
    { icon: CommentDotsIcon, title: 'Client chat', description: 'Direct communication with clients.' },
  ], []);

  const steps = useMemo(() => [
    { icon: UserPlusIcon, title: 'Create Account', description: 'Sign up with your business details and get verified quickly' },
    { icon: ImageIcon, title: 'Add Service Details', description: 'Upload high-quality photos and describe your services' },
    { icon: RupeeSignIcon, title: 'Set Pricing', description: 'Define your competitive rates and availability calendar' },
    { icon: ShieldAltIcon, title: 'Get Verified', description: 'Complete our quick verification process for trust' },
    { icon: CalendarCheckIcon, title: 'Start Receiving', description: 'Get bookings from verified clients immediately' },
  ], []);

  const paymentFeatures = useMemo(() => [
    { icon: BoltIcon, title: 'Instant payouts', description: 'Get paid immediately after service completion with our automated payment system.' },
    { icon: ChartLineIcon, title: 'Earning dashboard', description: 'Track your income, performance metrics, and growth analytics in real-time.' },
    { icon: MoneyBillAltIcon, title: 'Payments made easy', description: 'Smooth, fast and easy payments for all your services.' },
    { icon: FileInvoiceDollarIcon, title: 'Automated Invoicing', description: 'Professional invoices generated automatically with tax compliance.' },
  ], []);


  const faqs = useMemo(() => [
    {
      question: 'What are the commission rates?',
      answer: 'We charge a competitive 8-12% commission only on successful bookings. No hidden fees, no monthly charges, and no setup costs. You only pay when you earn.',
    },
    {
      question: 'How do I get started as a vendor?',
      answer: "Simply click 'Register' and follow our 5-step onboarding process. You'll be live and receiving bookings within 24 hours after verification. Our team will guide you through each step.",
    },
    {
      question: 'Can I cancel bookings if needed?',
      answer: 'Yes, we have flexible cancellation policies that protect both vendors and clients. However, frequent cancellations may affect your vendor rating and future bookings.',
    },
    {
      question: 'How quickly do I receive payments?',
      answer: 'Payments are processed within 24-48 hours after service completion and client confirmation. We offer the fastest payout system in the industry.',
    },
    {
      question: 'What kind of support do you provide?',
      answer: 'We provide 24/7 support through AI chat, phone, and email. Our dedicated vendor success team helps you optimize your listings and grow your business.',
    },
    {
      question: 'Can I add multiple services under one account?',
      answer: 'Yes, you can list multiple services (like catering + decoration) under a single vendor profile for better reach.',
    },
  ], []);

  return (
    <div className="VLP-body-page">

      {/* ---------------------------------------------------- */}
      {/* 1. Why partner with meelova */}
      {/* ---------------------------------------------------- */}
      <section className="VLP-body-section">
        <h2 className="VLP-body-heading">Why partner with Meelova</h2>
        <div className="VLP-body-benefits-grid">
          {benefits.map((benefit, index) => (
            <div key={index} className="VLP-body-card VLP-body-benefit-item">
              <div className="VLP-body-icon-wrapper">
                <benefit.icon className="VLP-body-icon-size-large" />
              </div>
              <h3 className="VLP-body-card-title">{benefit.title}</h3>
              <p className="VLP-body-card-description">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 2. How to Enroll Your service */}
      {/* ---------------------------------------------------- */}
      <section className="VLP-body-section">
        <h2 className="VLP-body-heading">How to Enroll Your Service</h2>
        <p className="VLP-body-subheading">Get started in just 5 simple steps</p>
        <div className="VLP-body-enrollment-steps">
          {steps.map((step, index) => (
            <React.Fragment key={index}>
              <div className="VLP-body-step">
                <div className="VLP-body-step-icon-container">
                  <step.icon className="VLP-body-icon-size-medium" />
                </div>
                <h4 className="VLP-body-step-title">{step.title}</h4>
                <p className="VLP-body-step-description">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <ChevronRightIcon className="VLP-body-arrow" />
              )}
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 3. Secure & Transparent Payments */}
      {/* ---------------------------------------------------- */}
      <section className="VLP-body-section">
        <h2 className="VLP-body-heading">Secure & Transparent Payments</h2>
        <p className="VLP-body-subheading">Experience hassle-free payments with industry-leading security and transparency</p>
        <div className="VLP-body-payment-features-grid">
          {paymentFeatures.map((feature, index) => (
            <div key={index} className="VLP-body-card1 VLP-body-payment-card">
              <feature.icon className="VLP-body-icon-size-medium VLP-body-feature-icon" />
              <div className="VLP-body-payment-card-content">
                <h4 className="VLP-body-feature-title">{feature.title}</h4>
                <p className="VLP-body-feature-description">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        <h3 className="VLP-body-supported-heading">Supported Payment Methods</h3>
<div className="VLP-body-supported-icons">

  <div className="VLP-body-payment-item">
    <div className="VLP-body-payment-circle">
      <svg viewBox="0 0 24 24" className="VLP-body-payment-icon">
        <path d="M3 7h18v10H3zM3 7l2-3h14l2 3" fill="none" stroke="currentColor" strokeWidth="2"/>
      </svg>
    </div>
    <p>Cashfree</p>
  </div>

  <div className="VLP-body-payment-item">
    <div className="VLP-body-payment-circle">
      <svg viewBox="0 0 24 24" className="VLP-body-payment-icon">
        <rect x="7" y="2" width="10" height="20" rx="2" fill="none" stroke="currentColor" strokeWidth="2"/>
        <circle cx="12" cy="18" r="1"/>
      </svg>
    </div>
    <p>UPI</p>
  </div>

  <div className="VLP-body-payment-item">
    <div className="VLP-body-payment-circle">
      <svg viewBox="0 0 24 24" className="VLP-body-payment-icon">
        <rect x="2" y="6" width="20" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2"/>
        <line x1="2" y1="10" x2="22" y2="10" stroke="currentColor" strokeWidth="2"/>
      </svg>
    </div>
    <p>Cards</p>
  </div>

</div>
      </section>

<section className="VLP-body-section VLP-body-section-white">
  <h2 className="VLP-body-heading">What Our Vendors Say</h2>

  <div className="VLP-body-testimonials-container">
    <div className="VLP-body-testimonials-grid">
      {testimonials.map((testimonial, index) => {
        const position =
          index === activeIndex
            ? "testimonial-active"
            : index === (activeIndex - 1 + testimonials.length) % testimonials.length
            ? "testimonial-left"
            : index === (activeIndex + 1) % testimonials.length
            ? "testimonial-right"
            : "testimonial-hidden";

        return (
          <div
            key={index}
            className={`VLP-body-card VLP-body-testimonial-card ${position}`}
          >
            <div className="VLP-body-vendor-info">
              <img src={testimonial.imgSrc} alt={testimonial.name} />
              <div>
                <h4 className="VLP-body-vendor-name">{testimonial.name}</h4>
                <p className="VLP-body-vendor-role">{testimonial.role}</p>
              </div>
            </div>

            <p className="VLP-body-testimonial-text">{testimonial.text}</p>

            <div className="VLP-body-rating">
              {[...Array(testimonial.rating)].map((_, i) => (
                <StarIcon key={i} className="VLP-body-icon-size-small VLP-body-star" />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  </div>
</section>

      {/* ---------------------------------------------------- */}
      {/* 5. Trusted Partners with Meelova */}
      {/* ---------------------------------------------------- */}
      <section className="VLP-body-section">
        <h2 className="VLP-body-heading">Trusted Partners with Meelova</h2>
        <div className="VLP-body-partner-logos">
          <h4 className="VLP-body-partner">Pista house</h4>
          <h4 className="VLP-body-partner">Exotica</h4>
          <h4 className="VLP-body-partner">Blue sea</h4>
          <h4 className="VLP-body-partner">ClapNClick</h4>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 6. Frequently Asked Questions (FAQ) */}
      {/* ---------------------------------------------------- */}
      <section className="VLP-body-section VLP-body-section-white">
        <h2 className="VLP-body-heading">Frequently Asked Questions</h2>
        <p className="VLP-body-subheading">Everything you need to know about getting started</p>
        <div className="VLP-body-faq-container VLP-body-card">
          <div className="VLP-body-faq-grid">
            {faqs.map((faq, index) => (
              <VLPFAQItem
                key={index}
                index={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openFAQIndex === index}
                toggleFAQ={toggleFAQ}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 7. Market size */}
      {/* ---------------------------------------------------- */}
      <section className="VLP-body-section">
        <h2 className="VLP-body-heading">Market size</h2>
        <div className="VLP-body-stats-grid">
          <div className="VLP-body-stat">
            <GlobeIcon className="VLP-body-icon-size-xl VLP-body-stat-icon" />
            <h3 className="VLP-body-stat-value">$5.8B+</h3>
            <p className="VLP-body-stat-description">Indian market value</p>
          </div>
          <div className="VLP-body-stat">
            <MapMarkedAltIcon className="VLP-body-icon-size-xl VLP-body-stat-icon" />
            <h3 className="VLP-body-stat-value">1 Lakh+</h3>
            <p className="VLP-body-stat-description">Events happening per day in India</p>
          </div>
          <div className="VLP-body-stat">
            <ChartAreaIcon className="VLP-body-icon-size-xl VLP-body-stat-icon" />
            <h3 className="VLP-body-stat-value">11.2%</h3>
            <p className="VLP-body-stat-description">Projected (2025–2028)</p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default App;
