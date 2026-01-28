import React from "react";
import { useLocation, Routes, Route } from "react-router-dom";
import VDBSidebar from "./VDBSidebar";
import VDBNavbar from "./VDBNavbar";

/* ================= DASHBOARD PAGES ================= */
import VDBDashboard from "./VDBDashboard";
import VDBCalendar from "./VDBCalendar";
import VDBDiscounts from "./VDBDiscounts";
import VDBPerformance from "./VDBPerformance";
import VDBMessages from "./VDBMessages";
import VDBMyServices from "./VDBMyServices";
import VDBReviews from "./VDBReviews";
import VDBAnalytics from "./VDBAnalytics";

import "../../Styles/VendorDashboard/dashboardlayout.css";
import "../../Styles/VendorDashboard/global.css";

const DashboardLayout = () => {
  const location = useLocation();

  /* ================= ROUTE META ================= */
  const routeConfig = {
    "/": {
      title: "Hi Alex, welcome back 👋",
      subtitle: "Here is what's happening today.",
    },
    "/rates": {
      title: "Rates & Availability",
      subtitle: "Manage your availability and pricing.",
    },
    "/discounts": {
      title: "Discounts",
      subtitle: "Create and manage special offers.",
    },
    "/performance": {
      title: "Boost Performance",
      subtitle: "Insights on how to improve.",
    },
    "/inbox": {
      title: "Inbox",
      subtitle: "View and reply to messages.",
    },
    "/services": {
      title: "Edit Services",
      subtitle: "Manage your service listings.",
    },
    "/reviews": {
      title: "Customer Reviews",
      subtitle: "See what your customers are saying.",
    },
    "/analytics": {
      title: "Analytics",
      subtitle: "Performance metrics and reports.",
    },
  };

  /* ================= PATH NORMALIZATION ================= */
  const subPath =
    location.pathname.replace("/vendor-dashboard", "") || "/";

  const currentMeta = routeConfig[subPath] || {
    title: "Vendor Dashboard",
    subtitle: "",
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <VDBSidebar />

      {/* Main Content */}
      <div className="content-wrapper">
        <VDBNavbar
          title={currentMeta.title}
          subtitle={currentMeta.subtitle}
        />

        <main className="main-content">
          <Routes>
            <Route index element={<VDBDashboard />} />
            <Route path="rates" element={<VDBCalendar />} />
            <Route path="discounts" element={<VDBDiscounts />} />
            <Route path="performance" element={<VDBPerformance />} />
            <Route path="inbox" element={<VDBMessages />} />
            <Route path="services" element={<VDBMyServices />} />
            <Route path="reviews" element={<VDBReviews />} />
            <Route path="analytics" element={<VDBAnalytics />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
