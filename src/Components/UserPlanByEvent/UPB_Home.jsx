// src/Components/UserPlanByEvent/UPB_Home.jsx
import React, { useEffect, useState } from "react";
import Sidebar from "./U_PB_Sidebar";
import Card from "./U_PB_Card";
import { FaBars } from "react-icons/fa";
import styles from "../../Styles/UserPlanByEvent/U_PB_Home.module.css";

const API_BASE_URL = "http://localhost:5000";

export default function UPB_Home({ eventName, filters }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // --- fetch vendor services for this event ---
  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError(null);

        const params = new URLSearchParams({
          eventName,
          city: filters?.location || "",
          eventDate: filters?.eventDate || "",
          minCapacity: filters?.minCapacity || ""
        });

        const res = await fetch(`${API_BASE_URL}/api/events/vendor-services-by-event?${params}`);
        const json = await res.json();

        if (!json.success) {
          throw new Error(json.message || "Failed to fetch event vendors");
        }

        setVendors(json.data || []);
      } catch (err) {
        console.error("Error loading event vendors:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [eventName, filters]);

  // --- group by category name like PlanbyCategory does ---
  const grouped = {};
  vendors.forEach((v) => {
    const catName = v.categories?.name || "Others";
    if (!grouped[catName]) grouped[catName] = [];
    grouped[catName].push(v);
  });

  const closeSidebar = () => setIsSidebarOpen(false);

  const getImageTypeForCategory = (catName) => {
    const n = (catName || "").toLowerCase();
    if (n.includes("venue")) return "venue";
    if (n.includes("cater")) return "catering";
    if (n.includes("decor")) return "decoration";
    if (n.includes("photo")) return "photography";
    return "venue"; // fallback
  };

  return (
    <div className={styles["upb-page-container"]}>
      {/* TOP BAR */}
      <div className={styles["upb-top-bar"]}>
        <button
          className={styles["upb-menu-toggle"]}
          onClick={() => setIsSidebarOpen(true)}
        >
          <FaBars /> Filters
        </button>
        <button className={styles["upb-top-button"]}>Search Location</button>
        <button className={styles["upb-top-button"]}>Date & Time</button>
      </div>

      {/* Overlay for sidebar in mobile */}
      {isSidebarOpen && (
        <div className={styles["upb-overlay"]} onClick={closeSidebar} />
      )}

      <div className={styles["upb-content-row"]}>
        {/* SIDEBAR */}
        <Sidebar isSidebarOpen={isSidebarOpen} closeSidebar={closeSidebar} />

        {/* MAIN CONTENT */}
        <div className={styles["upb-main-content"]}>
          <h1 className={styles["upb-main-heading"]}>
            {eventName} – Vendors
          </h1>

          {loading && <p>Loading vendors...</p>}

          {error && (
            <p style={{ color: "red" }}>Failed to load vendors: {error}</p>
          )}

          {!loading && !error && vendors.length === 0 && (
            <p>No vendors available for this event yet.</p>
          )}

          {!loading &&
            !error &&
            Object.keys(grouped).map((cat) => (
              <div key={cat}>
                <h2 className={styles["upb-section-header"]}>{cat}</h2>
                <div className={styles["upb-card-row"]}>
                  {grouped[cat].map((service) => (
                    <Card
                      key={service.id}
                      data={{
                        name:
                          service.vendors?.business_name || service.title,
                        rating: service.rating || 4,
                        location:
                          (service.locations?.area &&
                            service.locations?.city &&
                            `${service.locations.area}, ${service.locations.city}`) ||
                          service.locations?.city ||
                          "Location not specified",
                        details: service.description,
                        path: `/VendorDetails/${service.id}`,
                      }}
                      imageType={getImageTypeForCategory(cat)}
                    />
                  ))}
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}




// import React, { useState } from 'react';
// import styles from '../../Styles/UserPlanByEvent/U_PB_Home.module.css';
// import Sidebar from './U_PB_Sidebar';
// import Card from './U_PB_Card';
// import { FaBars } from 'react-icons/fa'; // Import a menu icon

// const venueData = {
//   name: 'NN Banquet Hall',
//   rating: 4.7,
//   location: 'Gachibowli',
//   details: 'Perfect for small parties',
//   type: 'Venue',
//   path: '/VenueDetailsPage'
// };

// const UPB_Home = () => {
//   // State to manage sidebar visibility on mobile
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);

//   // Function to close the sidebar (can be passed to overlay and sidebar)
//   const closeSidebar = () => setIsSidebarOpen(false);

//   return (
//     <div className={styles['upb-page-container']}>

//       {/* 1. TOP BAR: Now includes the mobile menu toggle */}
//       <div className={styles['upb-top-bar']}>
//         {/* This button is only visible on mobile (see CSS) */}
//         <button
//           className={styles['upb-menu-toggle']}
//           onClick={() => setIsSidebarOpen(true)}
//         >
//           <FaBars /> Filters
//         </button>
//         <button className={styles['upb-top-button']}>Search Location</button>
//         <button className={styles['upb-top-button']}>Date & Time</button>
//       </div>

//       {/* Overlay: Dims the background and closes sidebar on click */}
//       {isSidebarOpen && (
//         <div className={styles['upb-overlay']} onClick={closeSidebar} />
//       )}

//       {/* 2. CONTENT ROW: Sidebar and Main Content */}
//       <div className={styles['upb-content-row']}>

//         {/* Sidebar for Filters.
//           It's always rendered, but its display (in-flow or overlay)
//           is controlled by CSS and the 'isSidebarOpen' prop.
//         */}
//         <Sidebar
//           isSidebarOpen={isSidebarOpen}
//           closeSidebar={closeSidebar}
//         />

//         {/* Main Content Area */}
//         <div className={styles['upb-main-content']}>

//           {/* --- Venue Section --- */}
//           <h2 className={styles['upb-section-header']}>Venue</h2>
//           <div className={styles['upb-card-row']}>
//             <Card data={venueData} imageType="venue" />
//             <Card data={venueData} imageType="venue" />
//             <Card data={venueData} imageType="venue" />
//           </div>

//           {/* --- Catering Section --- */}
//           <h2 className={styles['upb-section-header']}>Catering</h2>
//           <div className={styles['upb-card-row']}>
//             <Card data={venueData} imageType="catering" />
//             <Card data={venueData} imageType="catering" />
//             <Card data={venueData} imageType="catering" />
//           </div>

//           {/* --- Decorations Section --- */}
//           <h2 className={styles['upb-section-header']}>Decorations</h2>
//           <div className={styles['upb-card-row']}>
//             <Card data={venueData} imageType="decoration" />
//             <Card data={venueData} imageType="decoration" />
//             <Card data={venueData} imageType="decoration" />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UPB_Home;