import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../supabaseClient";
import { motion } from 'framer-motion';

import "../../Styles/VendorSignUp/VendorSignUP.css";

const icons = [
  { id: 1, label: 'Wedding', icon: '💍' },
  { id: 2, label: 'College fest', icon: '🎓' },
  { id: 3, label: 'Photography', icon: '📷' },
  { id: 4, label: 'Decoration', icon: '✨' },
  { id: 5, label: 'DJ & Dance', icon: '🎧' },
  { id: 6, label: 'Catering', icon: '🍴' },
];

const VendorSignUp = () => {
  const [positions, setPositions] = useState([]);
  const radius = 220;
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const newPositions = icons.map((_, i) => {
      const angle = (i / icons.length) * 2 * Math.PI;
      return {
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
      };
    });
    setPositions(newPositions);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const { fullName, email, phone, password } = formData;

    try {
      const { error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName, phone, role: "vendor" },
        },
      });
      if (authError) throw authError;
      navigate("/vendor-registration");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/vendor-dashboard` },
    });
  };

  return (
    <div className="signup-container">
      {/* LEFT: Animation Section */}
      <div className="animation-section">
        <div className="center-logo">Meelova</div>
        {positions.map((pos, i) => (
          <motion.div
            key={icons[i].id}
            className="floating-item"
            initial={{ x: 0, y: 0, opacity: 0 }}
            animate={{ x: pos.x, y: pos.y, opacity: 1 }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
          >
            <motion.div
              animate={{ y: [0, -12, 0], x: [0, 8, 0] }}
              transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="icon-wrapper">{icons[i].icon}</span>
              <span className="icon-label">{icons[i].label}</span>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* RIGHT: Form Section */}
      <div className="form-section">
        <div className="form-card">
          {/* <h3 className="brand-title">🧡 Meelova</h3> */}
          <h2 className="login-header">Get Started with Meelova</h2>

          <form onSubmit={handleSignup}>
            <div className="input-group">
              <label className="input-label">Full Name</label>
              <input
                className="email-input"
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <label className="input-label">Personal Email</label>
              <input
                className="email-input"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <label className="input-label">Phone Number</label>
              <input
                className="email-input"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label className="input-label">Password</label>
              <input
                className="email-input"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            {error && <p className="error-text">{error}</p>}

            <button className="btn-primary" disabled={loading}>
              {loading ? "Creating Account..." : "Sign Up"}
            </button>

            <div className="divider"><span>OR</span></div>

            <button type="button" className="btn-secondary" onClick={handleGoogleSignup}>
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" alt="google" width="18" />
              Continue with Google
            </button>

            <p className="terms">
              By creating an account, you agree to Meelova’s 
              <span className="orange-link"> Terms of Service</span> and <span className="orange-link">Privacy Policy</span>.
            </p>

            <p className="login-text">
              Already have an account? <span className="orange-link" onClick={() => navigate("/Vendor-Signin")}>Log in</span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default VendorSignUp;