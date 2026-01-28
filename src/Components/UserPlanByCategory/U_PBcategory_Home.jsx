// src/components/UserPlanByCategory/U_PBcategory_Home.jsx
import React, { useEffect, useState } from 'react';
import styles from '../../Styles/UserPlanByCategory/U_PBcategory_Home.module.css';
import Sidebar from './U_PBcategory_Sidebar';
import Card from './U_PBcategory_Card';
import { FaBars } from 'react-icons/fa';

const API_BASE_URL = 'http://localhost:5000';

const placeholderVenueData = {
  name: 'NN Banquet Hall',
  rating: 4.7,
  location: 'Gachibowli',
  details: 'Perfect for small parties',
  type: 'Venue',
  path: '/VenueDetailsPage',
};

const U_PBcategory_Home = ({ categoryId, categoryName, filters }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // 🔹 subcategories from backend
  const [subcategories, setSubcategories] = useState([]);
  const [vendorServices, setVendorServices] = useState({});
  const [loadingSubs, setLoadingSubs] = useState(true);
  const [subsError, setSubsError] = useState(null);

  const closeSidebar = () => setIsSidebarOpen(false);

  useEffect(() => {
    if (!categoryId) return;

    const fetchSubcategories = async () => {
      try {
        setLoadingSubs(true);
        const res = await fetch(
          `${API_BASE_URL}/api/subcategories?categoryId=${categoryId}`
        );
        const json = await res.json();

        if (!json.success) {
          throw new Error(json.message || 'Failed to fetch subcategories');
        }

        setSubcategories(json.data || []);
        setSubsError(null);
      } catch (err) {
        console.error('Error fetching subcategories:', err);
        setSubsError(err.message);
      } finally {
        setLoadingSubs(false);
      }
    };

    fetchSubcategories();
  }, [categoryId]);

  useEffect(() => {
  if (subcategories.length === 0) return;

  const fetchVendorData = async () => {
    let temp = {};

    for (const sub of subcategories) {
      const params = new URLSearchParams({
        categoryId,
        subcategoryId: sub.id,
        city: filters?.location || "",
        eventDate: filters?.eventDate || "",
        minCapacity: filters?.minCapacity || ""
      });

      const res = await fetch(`${API_BASE_URL}/api/vendor-services?${params}`);

      const json = await res.json();
      temp[sub.id] = json.data || [];
    }

    setVendorServices(temp);
  };

  fetchVendorData();
}, [subcategories, filters]);


  // Choose Card image type based on the category
  const getImageTypeForCategory = () => {
    const name = (categoryName || '').toLowerCase();
    if (name.includes('venue')) return 'venue';
    if (name.includes('cater')) return 'catering';
    return 'decoration'; // fallback
  };

  const imageType = getImageTypeForCategory();

  return (
    <div className={styles['upbc-page-container']}>
      {/* TOP BAR */}
      <div className={styles['upbc-top-bar']}>
        <button
          className={styles['upbc-menu-toggle']}
          onClick={() => setIsSidebarOpen(true)}
        >
          <FaBars /> Filters
        </button>
        <button className={styles['upbc-top-button']}>Search Location</button>
        <button className={styles['upbc-top-button']}>Date & Time</button>
      </div>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div className={styles['upbc-overlay']} onClick={closeSidebar} />
      )}

      <div className={styles['upbc-content-row']}>
        {/* Sidebar */}
        <Sidebar
          isSidebarOpen={isSidebarOpen}
          closeSidebar={closeSidebar}
        />

        {/* Main Content */}
        <div className={styles['upbc-main-content']}>
          {/* Heading for the selected category */}
          <h1 className={styles['upbc-main-heading']}>
            {categoryName} Vendors
          </h1>

          {loadingSubs && (
            <p className={styles['upbc-status-text']}>Loading options...</p>
          )}

          {subsError && (
            <p className={styles['upbc-status-error']}>
              Failed to load subcategories: {subsError}
            </p>
          )}

          {!loadingSubs && !subsError && subcategories.length === 0 && (
            <p className={styles['upbc-status-text']}>
              No subcategories found for this category yet.
            </p>
          )}

          {/* Render each subcategory as its own section */}
          {!loadingSubs &&
            !subsError &&
            subcategories.map((sub) => (
              <div key={sub.id}>
                <h2 className={styles['upbc-section-header']}>{sub.name}</h2>
                <div className={styles['upbc-card-row']}>
                  {/* For now, placeholder cards.
                      Later we will fetch actual vendor_services filtered
                      by category + subcategory + event/date.
                   */}
                  {/* <Card data={placeholderVenueData} imageType={imageType} />
                  <Card data={placeholderVenueData} imageType={imageType} />
                  <Card data={placeholderVenueData} imageType={imageType} /> */}
{vendorServices[sub.id]?.length > 0 ? (
  vendorServices[sub.id].map((service) => (
    <Card
      key={service.id}
      data={{
        name: service.vendors?.business_name,                      // 👈 from vendor_services.title
        // name: service.title,                      // 👈 from vendor_services.title
        rating: service.reviews?.rating,           // 👈 from vendor_services.rating
        // location: service.vendors?.business_name || "Unknown",  from joined vendors
        location: (service.locations?.area && service.locations?.city) 
                  ? `${service.locations.area}, ${service.locations.city}` 
                  : service.locations?.area || service.locations?.city,
        details: service.description,            // 👈 from vendor_services.description
        path: `/VendorDetails/${service.id}`,
      }}
      imageType={imageType}
    />
  ))
) : (
  <p className={styles['upbc-status-text']}>No vendors available.</p>
)}


                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default U_PBcategory_Home;
