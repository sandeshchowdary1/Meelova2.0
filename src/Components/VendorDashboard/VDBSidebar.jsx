import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Home,
  Calendar,
  Tag,
  BarChart2,
  Mail,
  Grid,
  Star,
  PieChart,
  ChevronDown,
} from "lucide-react";
import "../../Styles/VendorDashboard/vdbsidebar.css";
import "../../Styles/VendorDashboard/global.css";

const VDBSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const basePath = "/vendor-dashboard";

  const navItems = [
    { id: "home", label: "Home", icon: <Home />, path: "" },
    { id: "rates", label: "Rates & Availability", icon: <Calendar />, path: "rates" },
    { id: "discounts", label: "Discounts", icon: <Tag />, path: "discounts" },
    { id: "performance", label: "Boost Performance", icon: <BarChart2 />, path: "performance" },
    { id: "inbox", label: "Inbox", icon: <Mail />, path: "inbox", badge: 4 },
    { id: "services", label: "Edit Services", icon: <Grid />, path: "services" },
    { id: "reviews", label: "Customer Reviews", icon: <Star />, path: "reviews" },
    { id: "analytics", label: "Analytics", icon: <PieChart />, path: "analytics" },
  ];

  const isActive = (path) => {
    const fullPath = path ? `${basePath}/${path}` : basePath;
    return location.pathname === fullPath;
  };

  const handleNavigate = (path) => {
    const fullPath = path ? `${basePath}/${path}` : basePath;
    navigate(fullPath);
  };

  return (
    <div className="sidebar">
      {/* LOGO */}
      <div className="sidebar-logo">
        <img src="/Logo.jpg" alt="Meelova Logo" className="logo-icon" />
        <div className="logo-text-wrapper">
          <span className="logo-main">Meelova</span>
          <span className="logo-sub">Vendor Dashboard</span>
        </div>
      </div>

      {/* NAVIGATION */}
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <div
            key={item.id}
            className={`nav-item ${isActive(item.path) ? "active" : ""}`}
            onClick={() => handleNavigate(item.path)}
          >
            {item.icon}
            <span>{item.label}</span>
            {item.badge && <span className="nav-badge">{item.badge}</span>}
          </div>
        ))}
      </nav>

      {/* FOOTER */}
      <div className="sidebar-footer">
        <div className="user-profile">
          <img
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e"
            alt="User"
            className="user-avatar"
          />
          <div className="user-info">
            <h4>Alex Johnson</h4>
            <p>Premium Vendor</p>
          </div>
          <ChevronDown className="chevron-down" size={16} />
        </div>
      </div>
    </div>
  );
};

export default VDBSidebar;
