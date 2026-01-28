import React, { useEffect, useState } from "react";
import {
  RefreshCw,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

import { supabase } from "../../supabaseClient";
import { useVendor } from "../Context/VendorContext";

import "../../Styles/VendorDashboard/vdbcalendar.css";
import "../../Styles/VendorDashboard/global.css";

const STATUS_CLASS = {
  available: "cal-available",
  booked: "cal-booked",
  hold: "cal-hold",
  na: "cal-na",
};

const VDBCalendar = () => {
  const { vendor } = useVendor();

  const [currentDate, setCurrentDate] = useState(new Date());
  const [calendarData, setCalendarData] = useState({});
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState("available");
  const [selectedPrice, setSelectedPrice] = useState("");

  const months = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  /* ================= LOAD CALENDAR ================= */

  const loadCalendar = async () => {
    if (!vendor?.id) return;

    setLoading(true);

    const startDate = `${year}-${String(month + 1).padStart(2, "0")}-01`;
    const endDate = `${year}-${String(month + 1).padStart(2, "0")}-31`;

    const { data, error } = await supabase
      .from("vendor_calendar")
      .select("*")
      .eq("vendor_id", vendor.id)
      .gte("date", startDate)
      .lte("date", endDate);

    if (!error && data) {
      const map = {};
      data.forEach((d) => {
        map[d.date] = d;
      });
      setCalendarData(map);
    }

    setLoading(false);
  };

  useEffect(() => {
    loadCalendar();
  }, [vendor, month, year]);

  /* ================= DATE HELPERS ================= */

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const firstDayAdjusted = firstDay === 0 ? 6 : firstDay - 1;

  const days = [];
  for (let i = 0; i < firstDayAdjusted; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  const todayStr = new Date().toISOString().split("T")[0];

  const getDateStr = (day) =>
    `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  /* ================= CLICK DATE ================= */

  const handleDateClick = (day) => {
    if (!day) return;

    const dateStr = getDateStr(day);
    const existing = calendarData[dateStr];

    setSelectedDay(dateStr);
    setSelectedStatus(existing?.status || "available");
    setSelectedPrice(existing?.price || "");
    setShowModal(true);
  };

  /* ================= SAVE DATE ================= */

  const saveDate = async () => {
    await supabase.from("vendor_calendar").upsert({
      vendor_id: vendor.id,
      date: selectedDay,
      status: selectedStatus,
      price: selectedPrice || null,
    });

    setShowModal(false);
    loadCalendar();
  };

  /* ================= UI ================= */

  return (
    <div className="rates-container">
      <div className="rates-header">
        <h1>Rates & Availability</h1>

        <div className="header-buttons">
          <button className="icon-btn" onClick={loadCalendar}>
            <div className="icon-bg">
              <RefreshCw size={22} />
            </div>
            <span>Sync Calendar</span>
          </button>

          <button className="icon-btn">
            <div className="icon-bg">
              <CalendarIcon size={22} />
            </div>
            <span>Change Week Prices</span>
          </button>
        </div>

        <div className="legend">
          <div className="legend-item"><div className="legend-dot bg-success" /> Available</div>
          <div className="legend-item"><div className="legend-dot bg-danger" /> Booked</div>
          <div className="legend-item"><div className="legend-dot bg-warning" /> Hold</div>
          <div className="legend-item"><div className="legend-dot bg-secondary" /> N/A</div>
        </div>
      </div>

      <div className="calendar-box">
        <div className="calendar-month-header">
          <ChevronLeft onClick={() => setCurrentDate(new Date(year, month - 1))} />
          <h2>{months[month]} {year}</h2>
          <ChevronRight onClick={() => setCurrentDate(new Date(year, month + 1))} />
        </div>

        <div className="calendar-grid">
          {["Mo","Tu","We","Th","Fr","Sa","Su"].map(d => (
            <div key={d} className="cal-day-label">{d}</div>
          ))}

          {days.map((day, i) => {
            if (!day) return <div key={i} className="cal-date empty" />;

            const dateStr = getDateStr(day);
            const entry = calendarData[dateStr];
            const statusClass = STATUS_CLASS[entry?.status || "available"];
            const isToday = dateStr === todayStr;

            return (
              <div
                key={i}
                className={`cal-date ${statusClass} ${isToday ? "today" : ""}`}
                onClick={() => handleDateClick(day)}
              >
                {day}
              </div>
            );
          })}
        </div>
      </div>

      {/* ================= MODAL ================= */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="modal-close" onClick={() => setShowModal(false)}>
              <X size={16} />
            </button>

            <h3 className="modal-title">{selectedDay}</h3>

            <div className="form-group">
              <label>Status</label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="text-input"
              >
                <option value="available">Available</option>
                <option value="booked">Booked</option>
                <option value="hold">Hold</option>
                <option value="na">Not Available</option>
              </select>
            </div>

            <div className="form-group">
              <label>Price</label>
              <input
                type="number"
                className="text-input"
                value={selectedPrice}
                onChange={(e) => setSelectedPrice(e.target.value)}
              />
            </div>

            <button className="save-btn" onClick={saveDate}>
              Save changes
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VDBCalendar;
