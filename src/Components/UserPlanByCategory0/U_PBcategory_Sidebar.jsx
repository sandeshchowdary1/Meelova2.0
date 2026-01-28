import React from 'react';
// Import the single, merged CSS file
import "../../Styles/UserPlanByCategory/U_PBcategory_Sidebar.css";
// Import a close icon
import { FaTimes } from 'react-icons/fa';

// Accept props to control the mobile state
const U_PBcategory_Sidebar = ({ isSidebarOpen, closeSidebar }) => {
  return (
    // Add the 'u-pb-category-sidebar-mobile-open' class when 'isSidebarOpen' is true
    <div
      className={`u-pb-category-sidebar-container ${
        isSidebarOpen ? 'u-pb-category-sidebar-mobile-open' : ''
      }`}
    >
      {/* This close button is only visible in the mobile slide-in view */}
      <button
        className="u-pb-category-sidebar-close-btn"
        onClick={closeSidebar}
      >
        <FaTimes />
      </button>

      {/* Search and Date/Time Header */}
      <div className="u-pb-category-sidebar-header">
        <button className="u-pb-category-search-location-btn">Search Location</button>
        <button className="u-pb-category-date-time-btn">Date & Time</button>
      </div>

      <h2>FILTER BY</h2>

      {/* Event Type Filter */}
      <div className="u-pb-category-filter-section">
        <h3>Event Type</h3>
        <div className="u-pb-category-checkbox-group">
          <label><input type="radio" name="event-type" value="wedding" /> Wedding</label>
          <label><input type="radio" name="event-type" value="reception" /> Reception</label>
          <label><input type="radio" name="event-type" value="birthday" /> Birthday Party</label>
          <label><input type="radio" name="event-type" value="ceremonies" /> Ceremonies</label>
          <label><input type="radio" name="event-type" value="anniversaries" /> Anniversaries</label>
          <label><input type="radio" name="event-type" value="private-parties" /> Private Parties</label>
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="u-pb-category-filter-section">
        <h3>PRICE RANGE</h3>
        <div className="u-pb-category-price-slider-area">
          <input type="range" min="1000" max="10000" step="10" defaultValue="4000" className="u-pb-category-price-range-slider" />
          <div className="u-pb-category-price-labels">
            <span>10,000+</span>
            <span>10,00000</span>
          </div>
          <div className="u-pb-category-price-inputs">
            <input type="number" placeholder="Min" defaultValue="10000" className="u-pb-category-price-min-input" />
            <input type="number" placeholder="Max" defaultValue="1000000" className="u-pb-category-price-max-input" />
          </div>
        </div>
      </div>

      {/* Amenities & Features Filter */}
      <div className="u-pb-category-filter-section">
        <h3>Amenities & Features</h3>
        <div className="u-pb-category-checkbox-group">
          <label><input type="checkbox" defaultChecked /> Customer support</label>
          <label><input type="checkbox" defaultChecked /> 24/7 Available</label>
          <label><input type="checkbox" defaultChecked /> AI chatbot Available</label>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="u-pb-category-sidebar-actions">
        <button className="u-pb-category-clear-all-btn">Clear All</button>
        <button className="u-pb-category-apply-filters-btn">Apply filters</button>
      </div>
    </div>
  );
};

export default U_PBcategory_Sidebar;