// src/components/LandingPage/LPCategories.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../../Styles/LandingPage/LPCategories.css';
import { BsHeart } from 'react-icons/bs';

// === Image Imports ===
import planbyevent_birthdayparty from '../../Images/LandingPage/planbyevent_birthdayparty.png';
import planbyevent_housewarming from '../../Images/LandingPage/planbyevent_housewarming.png';
import planbyevent_reception from '../../Images/LandingPage/planbyevent_reception.png';
import planbyevent_wedding from '../../Images/LandingPage/planbyevent_wedding.png';

import topcategory_catering from '../../Images/LandingPage/topcategory_catering.png';
import topcategory_decoration from '../../Images/LandingPage/topcategory_decoration.png';
import topcategory_makeup from '../../Images/LandingPage/topcategory_makeup.png';
import topcategory_photography from '../../Images/LandingPage/topcategory_photography.png';
import topcategory_venue from '../../Images/LandingPage/topcategory_venue.png';

import featuredvendors_nagparadise from '../../Images/LandingPage/featuredvendors_nagparadise.png';
import featuredvendors_nngardens from '../../Images/LandingPage/featuredvendors_nngardens.png';
import featuredvendors_ranidecors from '../../Images/LandingPage/featuredvendors_ranidecors.jpg';
import featuredvendors_svnfunctionhall from '../../Images/LandingPage/featuredvendors_svnfunctionhall.jpg';

// 👉 adjust if you have env variable later
const API_BASE_URL = 'http://localhost:5000';

// --- Top Category Image Map (by name from DB) ---
const categoryImageMap = {
  Venue: topcategory_venue,
  Catering: topcategory_catering,
  Photography: topcategory_photography,
  'Decoration': topcategory_decoration,
  'Make up & Artist': topcategory_makeup,
  'Music & DJs': topcategory_decoration, // placeholder
};

// --- Plan by Event Data  ---
export const events = [
  {
    name: "Wedding",
    path: "/U-PBY-Event?event=Wedding",
    image: planbyevent_wedding,
  },
  {
    name: "Birthday Party",
    path: "/U-PBY-Event?event=Birthday%20Party",
    image: planbyevent_birthdayparty,
  },
  {
    name: "Reception",
    path: "/U-PBY-Event?event=Reception",
    image: planbyevent_reception,
  },
  {
    name: "House Warming",
    path: "/U-PBY-Event?event=House%20Warming",
    image: planbyevent_housewarming,
  },
];

// --- Featured Vendors Data  ---
export const vendors = [
  {
    name: 'NAG PARADISE',
    details: 'DEST. WEDDING',
    path: '/VenueDetailsPage',
    image: featuredvendors_nagparadise,
  },
  {
    name: 'NN GARDENS',
    details: 'CONVENTION HALL',
    path: '/VenueDetailsPage',
    image: featuredvendors_nngardens,
  },
  {
    name: 'SVN FUNCTION HALL',
    details: 'MINI AC / NON AC',
    path: '/VenueDetailsPage',
    image: featuredvendors_svnfunctionhall,
  },
  {
    name: 'RANI DECORS',
    details: 'DECORATIONS',
    path: '/VenueDetailsPage',
    image: featuredvendors_ranidecors,
  },
];

const LPCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [categoriesError, setCategoriesError] = useState(null);
  const [featured, setFeatured] = useState([]);
  const [loadingFeatured, setLoadingFeatured] = useState(true);

  // Fetch categories from backend
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoadingCategories(true);
        const res = await fetch(`${API_BASE_URL}/api/categories`);
        const json = await res.json();

        if (!json.success) {
          throw new Error(json.message || 'Failed to fetch categories');
        }

//         const uniqueCategories = [];
// const seenNames = new Set();

// json.data.forEach(category => {
//   if (!seenNames.has(category.name)) {
//     seenNames.add(category.name);
//     uniqueCategories.push(category);
//   }
// });

        // setCategories(uniqueCategories || []);
        setCategories(json.data || []);
        setCategoriesError(null);
      } catch (err) {
        console.error('Error fetching categories:', err);
        setCategoriesError(err.message);
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);
  useEffect(() => {
  const fetchFeatured = async () => {
    try {
      setLoadingFeatured(true);
      const res = await fetch(`${API_BASE_URL}/api/events/featured-vendors`);
      const json = await res.json();

      if (!json.success) throw new Error(json.message);

      setFeatured(json.data || []);
    } catch (err) {
      console.error("Error fetching featured vendors:", err);
    } finally {
      setLoadingFeatured(false);
    }
  };

  fetchFeatured();
}, []);

  const handleLikeClick = (e, vendorName) => {
    e.preventDefault();
    e.stopPropagation();
    console.log(`Liked ${vendorName}`);
    // TODO: later integrate with backend / wishlist
  };

  return (
    <>
      {/* --- TOP CATEGORIES SECTION --- */}
      <section className="lp-categories-section">
        <h2 className="lp-categories-title">TOP CATEGORIES</h2>

        {loadingCategories && <p className="lp-categories-info">Loading categories...</p>}
        {categoriesError && (
          <p className="lp-categories-error">Failed to load categories: {categoriesError}</p>
        )}

        {!loadingCategories && !categoriesError && (
          <div className="lp-categories-container lp-categories-grid-mobile">
            {categories.map((category) => {
              const img = categoryImageMap[category.name] || topcategory_decoration;
              return (
                <Link
                  to="/PlanbyCategory"
                  // 👉 pass categoryId & name to PlanbyCategory
                  state={{
                    categoryId: category.id,
                    categoryName: category.name,
                  }}
                  key={category.id}
                  className="lp-categories-card"
                >
                  <img
                    src={img}
                    alt={category.name}
                    className="lp-categories-image"
                  />
                  <div className="lp-categories-button">{category.name}</div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* --- PLAN BY EVENT SECTION --- */}
<section className="lp-categories-section">
  <h2 className="lp-categories-title">PLAN BY EVENT</h2>
  <div className="lp-categories-container lp-categories-grid-mobile-2x2">
    {events.map((event) => (
      <Link to={event.path} key={event.name} className="lp-categories-card">
        <img
          src={event.image}
          alt={event.name}
          className="lp-categories-image"
        />
        <div className="lp-categories-button">{event.name}</div>
      </Link>
    ))}
  </div>
</section>

      {/* <section className="lp-categories-section">
        <h2 className="lp-categories-title">PLAN BY EVENT</h2>
        <div className="lp-categories-container lp-categories-grid-mobile-2x2">
          {events.map((event) => (
            <Link to={event.path} key={event.name} className="lp-categories-card">
              <img
                src={event.image}
                alt={event.name}
                className="lp-categories-image"
              />
              <div className="lp-categories-button">{event.name}</div>
            </Link>
          ))}
        </div>
      </section> */}

      {/* --- FEATURED VENDORS SECTION --- */}
      <section className="lp-categories-section">
        <h2 className="lp-categories-title">FEATURED VENDORS</h2>
        <div className="lp-categories-vendor-container lp-categories-grid-mobile-2x2">
          {loadingFeatured && <p>Loading featured vendors...</p>}

{!loadingFeatured && featured.length === 0 && (
  <p>No featured vendors available.</p>
)}

{featured.map((v) => {
  // Choose image
  const image =
    v.images && v.images.length > 0
      ? v.images[0]
      : featuredvendors_nagparadise; // fallback placeholder

  return (
    <Link
      to={`/VendorDetails/${v.id}`}
      key={v.id}
      className="lp-categories-vendor-card"
    >
      <div className="lp-categories-vendor-image-wrapper">
        <img
          src={image}
          alt={v.vendors?.business_name || v.title}
          className="lp-categories-vendor-image"
        />
      </div>

      <div className="lp-categories-vendor-content">
        <div className="lp-categories-vendor-info">
          <span className="lp-categories-vendor-name">
            {v.vendors?.business_name || v.title}
          </span>

          <span className="lp-categories-vendor-details">
            {v.description?.slice(0, 25) || "Featured Vendor"}...
          </span>
        </div>

        <button
          className="lp-categories-vendor-like-btn"
          onClick={(e) => handleLikeClick(e, v.vendors?.business_name)}
        >
          <BsHeart />
        </button>
      </div>
    </Link>
  );
})}

          {/* {vendors.map((vendor) => (
            <Link to={vendor.path} key={vendor.name} className="lp-categories-vendor-card">
              <div className="lp-categories-vendor-image-wrapper">
                <img
                  src={vendor.image}
                  alt={vendor.name}
                  className="lp-categories-vendor-image"
                />
              </div>
              <div className="lp-categories-vendor-content">
                <div className="lp-categories-vendor-info">
                  <span className="lp-categories-vendor-name">{vendor.name}</span>
                  <span className="lp-categories-vendor-details">{vendor.details}</span>
                </div>
                <button
                  className="lp-categories-vendor-like-btn"
                  onClick={(e) => handleLikeClick(e, vendor.name)}
                >
                  <BsHeart />
                </button>
              </div>
            </Link>
          ))} */}
        </div>
      </section>
    </>
  );
};

export default LPCategories;
