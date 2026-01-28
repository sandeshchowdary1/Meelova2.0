import React from 'react';
import styles from '../../Styles/UserPlanByCategory/U_PBcategory_Home.module.css';
import { FaTimes } from 'react-icons/fa'; // Import close icon

// Accept props to control the mobile state
const U_PBcategory_Sidebar = ({ isSidebarOpen, closeSidebar }) => {
  return (
    // Add the 'upbc-sidebar-mobile-open' class when 'isSidebarOpen' is true
    <div
      className={`${styles['upbc-sidebar']} ${
        isSidebarOpen ? styles['upbc-sidebar-mobile-open'] : ''
      }`}
    >
      {/* This close button is only visible in the mobile 
        slide-in view (see CSS)
      */}
      <button
        className={styles['upbc-sidebar-close-btn']}
        onClick={closeSidebar}
      >
        <FaTimes />
      </button>

      <h3 className={styles['upbc-filter-title']}>FILTER BY</h3>

      {/* --- Event Type Filter --- */}
      <div className={styles['upbc-filter-group']}>
        <h4 className={styles['upbc-filter-header']}>Event Type</h4>
        <label className={styles['upbc-radio-label']}>
          <input type="radio" name="eventType" value="Wedding" defaultChecked />{' '}
          <span className={styles['upbc-label-text']}>Wedding</span>
        </label>
        <label className={styles['upbc-radio-label']}>
          <input type="radio" name="eventType" value="Reception" />{' '}
          <span className={styles['upbc-label-text']}>Reception</span>
        </label>
        <label className={styles['upbc-radio-label']}>
          <input type="radio" name="eventType" value="Private Parties" />{' '}
          <span className={styles['upbc-label-text']}>Birthday Party</span>
        </label>
        <label className={styles['upbc-radio-label']}>
          <input type="radio" name="eventType" value="Ceremonies" />{' '}
          <span className={styles['upbc-label-text']}>Ceremonies</span>
        </label>
        <label className={styles['upbc-radio-label']}>
          <input type="radio" name="eventType" value="Anniversaries" />{' '}
          <span className={styles['upbc-label-text']}>Anniversaries</span>
        </label>
        <label className={styles['upbc-radio-label']}>
          <input type="radio" name="eventType" value="Private Parties" />{' '}
          <span className={styles['upbc-label-text']}>Private Parties</span>
        </label>
      </div>

      {/* --- Venue Type Filter (Buttons) --- */}
      {/* <div className={styles['upbc-filter-group']}>
        <h4 className={styles['upbc-filter-header']}>Venue Type</h4>
        <div className={styles['upbc-button-group']}>
          <button className={styles['upbc-button-selected']}>
            Banquet Hall
          </button>
          <button className={styles['upbc-button-unselected']}>
            Convention Hall
          </button>
        </div>
      </div> */}

      {/* --- Catering Type Filter (Buttons) --- */}
      {/* <div className={styles['upbc-filter-group']}>
        <h4 className={styles['upbc-filter-header']}>Catering Type</h4>
        <div className={styles['upbc-button-group']}>
          <button className={styles['upbc-button-unselected']}>Veg</button>
          <button className={styles['upbc-button-selected']}>Non Veg</button>
        </div>
      </div> */}

      {/* --- Price Range Filter --- */}
      <div className={styles['upbc-filter-group']}>
        <h4 className={styles['upbc-filter-header']}>PRICE RANGE</h4>
        <div className={styles['upbc-price-range-slider']}>
          {/* Placeholder for a range slider */}
          <input
            type="range"
            min="10000"
            max="1500000"
            defaultValue="10000"
            className={styles['upbc-slider']}
          />
          <div className={styles['upbc-price-labels']}>
            <span>10,000</span>
            <span>15,00,000</span>
          </div>
        </div>
        <div className={styles['upbc-min-max-inputs']}>
          <input
            type="text"
            placeholder="Min"
            className={styles['upbc-min-max-input']}
          />
          <input
            type="text"
            placeholder="Max"
            className={styles['upbc-min-max-input']}
          />
        </div>
      </div>

      {/* --- Amenities & Features Filter (Checkboxes) --- */}
      <div className={styles['upbc-filter-group']}>
        <h4 className="upbc-body-filterHeader">Amenities & Features</h4>
        <label className={styles['upbc-checkbox-label']}>
          <input type="checkbox" defaultChecked />{' '}
          <span className={styles['upbc-label-text']}>Customer support</span>
        </label>
        <label className={styles['upbc-checkbox-label']}>
          <input type="checkbox" defaultChecked />{' '}
          <span className={styles['upbc-label-text']}>24/7 Available</span>
        </label>
        <label className={styles['upbc-checkbox-label']}>
          <input type="checkbox" defaultChecked />{' '}
          <span className={styles['upbc-label-text']}>AI chatbot Available</span>
        </label>
      </div>

      {/* --- Action Buttons --- */}
      <div className={styles['upbc-action-buttons']}>
        <button className={styles['upbc-clear-button']}>Clear All</button>
        <button className={styles['upbc-apply-button']}>Apply filters</button>
      </div>
    </div>
  );
};

export default U_PBcategory_Sidebar;