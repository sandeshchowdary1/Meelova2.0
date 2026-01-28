import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

/* ================= PUBLIC PAGES ================= */
import LandingPage from "./Components/LandingPage/LandingPage";
import VendorLandingPage from "./Components/VendorLandingPage/VendorLandingPage";
import VendorRegistration from "./Components/VendorRegistrationForm/VendorRegistration";
import VendorSignUP from "./Components/VendorSignUp/VendorSignUp";
import VendorLogin from "./Components/VendorLogin/VendorLogin";

/* ================= PROTECTED DASHBOARD ================= */
import VendorProtectedLayout from "./Components/VendorProtectedLayout/VendorProtectedLayout";

/* ================= OTHER ================= */
import Vendor_DetailsPage from "./Components/VenueDetailsPage/Vendor_DetailsPage";
import FloatingCallButton from "./Components/ReUseComp/FloatingCallButton";

function App() {
  return (
    <Router>
      <Routes>
        {/* ===== PUBLIC ROUTES ===== */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/list-your-service" element={<VendorLandingPage />} />
        <Route path="/vendor-registration" element={<VendorRegistration />} />
        <Route path="/vendor-signup" element={<VendorSignUP />} />
        <Route path="/vendor-signin" element={<VendorLogin />} />

        {/* ===== PROTECTED VENDOR DASHBOARD ===== */}
        <Route
          path="/vendor-dashboard/*"
          element={<VendorProtectedLayout />}
        />

        {/* ===== DYNAMIC ROUTES ===== */}
        <Route
          path="/vendor-details/:serviceId"
          element={<Vendor_DetailsPage />}
        />
      </Routes>

      <FloatingCallButton />
    </Router>
  );
}

export default App;
