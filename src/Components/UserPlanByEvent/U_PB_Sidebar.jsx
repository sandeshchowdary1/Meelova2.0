import React from 'react';
import styles from '../../Styles/UserPlanByEvent/U_PB_Home.module.css';
import { FaTimes } from 'react-icons/fa'; // Import close icon

// Accept props to control the mobile state
const U_PB_Sidebar = ({ isSidebarOpen, closeSidebar }) => {
  return (
    // Add the 'upb-sidebar-mobile-open' class when 'isSidebarOpen' is true
    <div
      className={`${styles['upb-sidebar']} ${
        isSidebarOpen ? styles['upb-sidebar-mobile-open'] : ''
      }`}
    >
      {/* This close button is only visible in the mobile 
        slide-in view (see CSS)
      */}
      <button
        className={styles['upb-sidebar-close-btn']}
        onClick={closeSidebar}
      >
        <FaTimes />
      </button>

      <h3 className={styles['upb-filter-title']}>FILTER BY</h3>

      {/* --- Event Type Filter --- */}
      <div className={styles['upb-filter-group']}>
        <h4 className={styles['upb-filter-header']}>Event Type</h4>
        <label className={styles['upb-radio-label']}>
          <input type="radio" name="eventType" value="Venue" defaultChecked />{' '}
          <span className={styles['upb-label-text']}>Venue</span>
        </label>
        <label className={styles['upb-radio-label']}>
          <input type="radio" name="eventType" value="Catering" />{' '}
          <span className={styles['upb-label-text']}>Catering</span>
        </label>
        <label className={styles['upb-radio-label']}>
          <input type="radio" name="eventType" value="Decorations" />{' '}
          <span className={styles['upb-label-text']}>Decorations</span>
        </label>
        <label className={styles['upb-radio-label']}>
          <input type="radio" name="eventType" value="Haldi" />{' '}
          <span className={styles['upb-label-text']}>Haldi</span>
        </label>
        <label className={styles['upb-radio-label']}>
          <input type="radio" name="eventType" value="Sangeeth" />{' '}
          <span className={styles['upb-label-text']}>Sangeeth</span>
        </label>
      </div>

      {/* --- Venue Type Filter (Buttons) --- */}
      <div className={styles['upb-filter-group']}>
        <h4 className={styles['upb-filter-header']}>Venue Type</h4>
        <div className={styles['upb-button-group']}>
          <button className={styles['upb-button-selected']}>
            Banquet Hall
          </button>
          <button className={styles['upb-button-unselected']}>
            Convention Hall
          </button>
        </div>
      </div>

      {/* --- Catering Type Filter (Buttons) --- */}
      <div className={styles['upb-filter-group']}>
        <h4 className={styles['upb-filter-header']}>Catering Type</h4>
        <div className={styles['upb-button-group']}>
          <button className={styles['upb-button-unselected']}>Veg</button>
          <button className={styles['upb-button-selected']}>Non Veg</button>
        </div>
      </div>

      {/* --- Price Range Filter --- */}
      <div className={styles['upb-filter-group']}>
        <h4 className={styles['upb-filter-header']}>PRICE RANGE</h4>
        <div className={styles['upb-price-range-slider']}>
          {/* Placeholder for a range slider */}
          <input
            type="range"
            min="10000"
            max="1500000"
            defaultValue="10000"
            className={styles['upb-slider']}
          />
          <div className={styles['upb-price-labels']}>
            <span>10,000</span>
            <span>15,00,000</span>
          </div>
        </div>
        <div className={styles['upb-min-max-inputs']}>
          <input
            type="text"
            placeholder="Min"
            className={styles['upb-min-max-input']}
          />
          <input
            type="text"
            placeholder="Max"
            className={styles['upb-min-max-input']}
          />
        </div>
      </div>

      {/* --- Amenities & Features Filter (Checkboxes) --- */}
      <div className={styles['upb-filter-group']}>
        <h4 className="UPB-body-filterHeader">Amenities & Features</h4>
        <label className={styles['upb-checkbox-label']}>
          <input type="checkbox" defaultChecked />{' '}
          <span className={styles['upb-label-text']}>Customer support</span>
        </label>
        <label className={styles['upb-checkbox-label']}>
          <input type="checkbox" defaultChecked />{' '}
          <span className={styles['upb-label-text']}>24/7 Available</span>
        </label>
        <label className={styles['upb-checkbox-label']}>
          <input type="checkbox" defaultChecked />{' '}
          <span className={styles['upb-label-text']}>AI chatbot Available</span>
        </label>
      </div>

      {/* --- Action Buttons --- */}
      <div className={styles['upb-action-buttons']}>
        <button className={styles['upb-clear-button']}>Clear All</button>
        <button className={styles['upb-apply-button']}>Apply filters</button>
      </div>
    </div>
  );
};

export default U_PB_Sidebar;