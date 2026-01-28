import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle,
  Clock,
  Layers,
  MessageSquare,
  Image as ImageIcon,
  Tag,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { supabase } from "../../supabaseClient";
import { useVendor } from "../Context/VendorContext";
import useVendorDashboardData from "./hooks/useVendorDashboardData";

import "../../Styles/VendorDashboard/vdbdashboard.css";
import "../../Styles/VendorDashboard/global.css";

const VDBDashboard = () => {
  const navigate = useNavigate();

  const { vendor, loading: vendorLoading } = useVendor();
  const { stats, loading: statsLoading } = useVendorDashboardData();

  const [weekData, setWeekData] = useState(null);

  /* ================= SAFE FALLBACKS ================= */
  const {
    upcomingEvents = 0,
    completedEvents = 0,
    newBookings = 0,
    activeServices = 0,
    guestRequests = 0,
  } = stats || {};

  /* ======================================================
     Helpers: Monday → Sunday (REAL WORLD CALENDAR)
  =======================================================*/
  const getWeekDates = () => {
    const today = new Date();
    const day = today.getDay(); // Sun=0
    const monday = new Date(today);
    monday.setDate(today.getDate() - ((day + 6) % 7));

    return Array.from({ length: 7 }).map((_, i) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      return d;
    });
  };

  const formatISO = (date) => date.toISOString().slice(0, 10);

  /* ======================================================
     Load vendor availability for this week
  =======================================================*/
  useEffect(() => {
    if (!vendor?.id) return;

    const loadWeekData = async () => {
      const dates = getWeekDates();
      const start = formatISO(dates[0]);
      const end = formatISO(dates[6]);

      const { data, error } = await supabase
        .from("vendor_calendar")
        .select("date, status")
        .eq("vendor_id", vendor.id)
        .gte("date", start)
        .lte("date", end);

      if (error) {
        console.error("Calendar load error:", error);
        return;
      }

      const statusMap = {};
      data.forEach((row) => {
        statusMap[row.date] = row.status;
      });

      setWeekData({ dates, statusMap });
    };

    loadWeekData();
  }, [vendor]);

  /* ================= STATUS → COLOR MAP ================= */
  const statusColorMap = {
    available: "bg-success",
    booked: "bg-danger",
    hold: "bg-warning",
    na: "bg-secondary",
  };

  /* ================= STATS CARDS ================= */
  const dashboardStats = [
    {
      id: 1,
      value: upcomingEvents,
      label: "Upcoming Events",
      icon: <ArrowUpRight />,
      trend: "+",
      color: "success",
      btn: "View Details",
    },
    {
      id: 2,
      value: completedEvents,
      label: "Completed Events",
      icon: <CheckCircle size={20} />,
      trend: "+",
      color: "info",
      btn: "View Details",
    },
    {
      id: 3,
      value: newBookings,
      label: "New Bookings",
      icon: <Clock />,
      status: "Pending",
      color: "warning",
      btn: "Respond",
    },
    {
      id: 4,
      value: activeServices,
      label: "Current Services",
      icon: <Layers />,
      status: "Active",
      color: "purple",
      btn: "Update Status",
    },
    {
      id: 5,
      value: guestRequests,
      label: "Guest Requests",
      icon: <MessageSquare size={18} />,
      status: "Urgent",
      color: "pink",
      btn: "Respond",
    },
  ];

  if (vendorLoading || statsLoading || !weekData) {
    return <div style={{ padding: 24 }}>Loading dashboard…</div>;
  }

  return (
    <div>
      {/* ================= STATS GRID ================= */}
      <div className="stats-grid">
        {dashboardStats.map((stat) => (
          <div key={stat.id} className="stat-card">
            <div className="stat-header">
              <div className={`stat-icon icon-${stat.color}`}>
                {stat.icon}
              </div>
              <span className={`stat-tag tag-${stat.color}`}>
                {stat.trend || stat.status}
              </span>
            </div>

            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>

            <button className={`stat-btn btn-${stat.color}`}>
              {stat.btn}
            </button>
          </div>
        ))}
      </div>

      {/* ================= THIS WEEK ================= */}
      <div className="section-header">
        <h2 className="section-title">This Week</h2>
        <span
          className="view-link"
          style={{ cursor: "pointer" }}
          onClick={() => navigate("rates")}
        >
          View Calendar
        </span>
      </div>

      <div className="calendar-strip"> 
        {weekData.dates.map((dateObj, idx) => {
          const iso = formatISO(dateObj);
          const status = weekData.statusMap[iso] || "available";
          const isToday =
            new Date().toDateString() === dateObj.toDateString();

          return (
            <div key={idx} className="day-card">
              <span className="day-name">
                {dateObj.toLocaleDateString("en-US", { weekday: "short" })}
              </span>

              <div className={`day-num ${isToday ? "active" : ""}`}>
                {dateObj.getDate()}
              </div>

              <div className={`status-dot ${statusColorMap[status]}`} />
            </div>
          );
        })}
      </div>

      {/* ================= BANNER ================= */}
      <div className="info-banner">
        <div className="banner-content">
          <h2>Great Week!</h2>
          <p>Your bookings are up significantly compared to last week.</p>
        </div>
        <div className="banner-stats">
          <div className="stat-growth">+24%</div>
          <div className="stat-desc">Growth</div>
        </div>
      </div>

      {/* ================= SUGGESTIONS ================= */}
      <div className="section-header">
        <h2 className="section-title">Smart Suggestions</h2>
      </div>

      <div className="suggestions-grid">
        <div className="suggestion-card">
          <div className="suggestion-icon">
            <ImageIcon size={24} />
          </div>
          <div className="suggestion-info">
            <h3>Add Event Photos</h3>
            <p>Showcase your latest works</p>
            <button className="outline-btn">Upload Now</button>
          </div>
        </div>

        <div className="suggestion-card">
          <div className="suggestion-icon">
            <Tag size={24} />
          </div>
          <div className="suggestion-info">
            <h3>Create Deal</h3>
            <p>Fill your Tuesday slots with a special offer.</p>
            <button className="outline-btn">Create Deal</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VDBDashboard;
