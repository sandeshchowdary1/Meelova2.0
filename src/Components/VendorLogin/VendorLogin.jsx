import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../supabaseClient";
import "../../Styles/VendorLogin/VendorLogin.css";

const VendorLogin = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /* ================= EMAIL / PASSWORD LOGIN ================= */
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    // ✅ Let VendorProtectedLayout decide next step
    navigate("/vendor-dashboard", { replace: true });
  };

  /* ================= GOOGLE LOGIN ================= */
  const handleGoogleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/vendor-dashboard`,
      },
    });
  };

  return (
    <div className="login-page">
      <div className="login-container">
        {/* LEFT SIDE */}
        <div className="login-left">
          <h1 className="logo">Meelova</h1>
          <p className="tagline">
  Run your event business smarter.<br />
  Bookings, payments, clients & growth — all from one dashboard.
</p>
        </div>

        {/* RIGHT SIDE */}
        <div className="login-right">
          <h2>Log in to your account</h2>

          <form className="login-form" onSubmit={handleLogin}>
            <label>Email address</label>
            <input
              type="email"
              placeholder="john@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="form-options">
              <label className="remember-me">
                <input type="checkbox" />
                Remember me
              </label>
              <span className="forgot">Forgot password?</span>
            </div>

            {error && <p className="error-text">{error}</p>}

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? "Logging in..." : "Log In"}
            </button>

            <div className="divider">
              <span>OR</span>
            </div>

            <button
              type="button"
              className="google-btn"
              onClick={handleGoogleLogin}
            >
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg"
                alt="Google"
              />
              Continue with Google
            </button>

            <p className="signup-text">
              Don’t have an account?{" "}
              <span onClick={() => navigate("/vendor-signup")}>
                Sign up
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default VendorLogin;
