import React from "react";
import { Moon, Bell, Mail, LogOut, BadgeCheck } from "lucide-react";
import { supabase } from "../../supabaseClient";
import { useNavigate } from "react-router-dom";
import { useVendor } from "../Context/VendorContext";

import "../../Styles/VendorDashboard/vdbnavbar.css";
import "../../Styles/VendorDashboard/global.css";

const VDBNavbar = () => {
  const navigate = useNavigate();
  const { vendor, loading } = useVendor();

  /* ================= LOGOUT ================= */
  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/vendor-signup", { replace: true });
  };

  /* ================= LOADING ================= */
if (loading) {
  return (
    <div className="top-bar">
      <div className="welcome-section">
        <h1>Loading...</h1>
        <p>Please wait</p>
      </div>
    </div>
  );
}


  /* ================= REGISTRATION NOT COMPLETE ================= */
  if (!vendor) {
    navigate("/vendor-registration", { replace: true });
    return null;
  }

  return (
    <div className="top-bar">
      {/* LEFT */}
      <div className="welcome-section">
        <h1 className="vendor-greeting">
          Hi {vendor.business_name} 👋
          {vendor.is_verified && (
            <span
              className="verified-badge"
              title="Verified Vendor"
              aria-label="Verified Vendor"
            >
              <BadgeCheck size={18} />
            </span>
          )}
        </h1>

        <p className="vendor-status">
          {vendor.is_verified
            ? "Your account is verified"
            : "Verification pending"}
        </p>
      </div>

      {/* RIGHT */}
      <div className="top-actions">
        <div className="action-icon" title="Theme">
          <Moon size={20} />
        </div>

        <div className="action-icon" title="Notifications">
          <Bell size={20} />
          <span className="action-badge">7</span>
        </div>

        <div className="action-icon" title="Messages">
          <Mail size={20} />
          <span className="action-badge">4</span>
        </div>

        <div
          className="action-icon logout"
          onClick={handleLogout}
          title="Logout"
        >
          <LogOut size={20} />
        </div>
      </div>
    </div>
  );
};

export default VDBNavbar;
