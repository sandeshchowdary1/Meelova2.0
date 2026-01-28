import React from "react";
import { FaPhoneAlt } from "react-icons/fa";
import "./FloatingCallButton.css"; // We will create this CSS next

const FloatingCallButton = () => {
  // Replace with your actual business number
  const phoneNumber = "+919876543210"; 

  return (
    <a 
      href={`tel:${phoneNumber}`} 
      className="floating-call-btn"
      aria-label="Call Us"
    >
      <FaPhoneAlt className="call-icon" />
    </a>
  );
};

export default FloatingCallButton;