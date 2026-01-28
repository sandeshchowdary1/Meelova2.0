import React, { useState } from 'react';
// Import the sidebar
import U_PBcategory_Sidebar from './U_PBcategory_Sidebar';
// Import the single, merged CSS file
import "../../Styles/UserPlanByCategory/U_PBcategory_home.css";
// Import a menu icon
import { FaBars } from 'react-icons/fa';
import { Link } from 'react-router-dom';

// Mock data (unchanged)
const venues = [
  { id: 1, name: 'NN Banquet Hall', location: 'Gachibowli', rating: 4.7, image: 'venue-1.jpg', path: '/VenueDetailsPage' },
  { id: 2, name: 'NN Banquet Hall', location: 'Gachibowli', rating: 4.7, image: 'venue-2.jpg', path: '/VenueDetailsPage' },
  { id: 3, name: 'NN Banquet Hall', location: 'Gachibowli', rating: 4.7, image: 'venue-3.jpg', path: '/VenueDetailsPage' },
  { id: 4, name: 'The Grand View Resort', location: 'Jubilee Hills', rating: 4.9, image: 'venue-4.jpg',   path: '/VenueDetailsPage' },
  { id: 5, name: 'Skyline Convention Center', location: 'Kukatpally', rating: 4.5, image: 'venue-5.jpg', path: '/VenueDetailsPage'  },
  { id: 6, name: 'Royal Garden Palace', location: 'Banjara Hills', rating: 4.8, image: 'venue-6.jpg',  path: '/VenueDetailsPage' },
  // ... other venues
];

// VenueCard component (unchanged)
const VenueCard = ({ venue }) => {
  const getImageTag = (index) => {
    // A simple placeholder
    return <img src={`https://via.placeholder.com/300x180.png?text=Venue+${index}`} alt={venue.name} />;
  };

  return (
    <div className="u-pb-category-venue-card">
      <div className="u-pb-category-venue-image-wrapper">
        {getImageTag(venue.id)}
      </div>
      <div className="u-pb-category-venue-info">
        <div className="u-pb-category-venue-name-location">
          <Link to={venue.path} className="u-pb-category-venue-name-link">
          <p className="u-pb-category-venue-name">{venue.name}</p>
          </Link>
          <p className="u-pb-category-venue-rating-location">
            <span className="u-pb-category-venue-rating">
              {venue.rating} ★
            </span>
            <span className="u-pb-category-venue-location">
              {venue.location}
            </span>
          </p>
          <p className="u-pb-category-venue-tagline">Perfect for small parties</p>
        </div>
        <div className="u-pb-category-venue-actions">
          <button className="u-pb-category-view-details-btn">
            <Link to={venue.path} className="u-pb-category-view-details-link">
            View Details
            </Link></button>
          <button className="u-pb-category-request-service-btn">Request Service</button>
        </div>
      </div>
    </div>
  );
};


// Main component for the page
const U_PBcategory_Home = () => {
  // State to manage sidebar visibility on mobile
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Function to close the sidebar
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <>
      {/* Overlay: Dims the background and closes sidebar on click */}
      {isSidebarOpen && (
        <div className="u-pb-category-overlay" onClick={closeSidebar} />
      )}

      <div className="u-pb-category-page-container">
        {/* Pass state and close function to the sidebar */}
        <U_PBcategory_Sidebar
          isSidebarOpen={isSidebarOpen}
          closeSidebar={closeSidebar}
        />

        <main className="u-pb-category-venue-results-main">
          {/* This button is only visible on mobile (see CSS) */}
          <button
            className="u-pb-category-filter-toggle-btn"
            onClick={() => setIsSidebarOpen(true)}
          >
            <FaBars /> Filters
          </button>

          <h1>Discover your perfect venue</h1>
          <div className="u-pb-category-venue-grid">
            {venues.map((venue) => (
              <VenueCard key={venue.id} venue={venue} />
            ))}
          </div>
        </main>
      </div>
    </>
  );
};

export default U_PBcategory_Home;