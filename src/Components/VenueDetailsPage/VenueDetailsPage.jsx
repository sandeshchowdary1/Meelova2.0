import React from "react";
import {
  FaWifi, FaParking, FaMicrophone, FaVideo, FaUtensils, FaWheelchair,
  FaSnowflake, FaLightbulb, FaRestroom, FaMapMarkerAlt, FaUsers,
  FaPhoneAlt, FaEnvelope, FaStar, FaCheckCircle, FaClock, FaVolumeUp,
  FaBan, FaShieldAlt, FaTruck, FaListUl,
} from "react-icons/fa";
// Make sure this path is correct for your project structure
import "../../Styles/VenueDetailsPage/VenueDetailsPage.css";
import { Link } from "react-router-dom";

function VenueDetailsPage() {
  // This data is unchanged
  const amenities = [
    { icon: <FaWifi />, label: "Free WiFi" },
    { icon: <FaParking />, label: "Valet Parking" },
    { icon: <FaMicrophone />, label: "Sound System" },
    { icon: <FaVideo />, label: "A/V Equipment" },
    { icon: <FaUtensils />, label: "Catering Kitchen" },
    { icon: <FaWheelchair />, label: "Accessible" },
    { icon: <FaSnowflake />, label: "Climate Control" },
    { icon: <FaLightbulb />, label: "LED Lighting" },
    { icon: <FaRestroom />, label: "Private Restrooms" },
  ];

  const reviews = [
    {
      name: "Anjali Verma",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      rating: 5,
      time: "2 weeks ago",
      comment: "Beautiful venue with excellent staff and service. Highly recommended!",
    },
    {
      name: "Rohit Sharma",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      rating: 5,
      time: "1 month ago",
      comment: "Spacious and elegant! Perfect for big celebrations. Excellent A/V setup.",
    },
    {
      name: "Priya Nair",
      image: "https://randomuser.me/api/portraits/women/65.jpg",
      rating: 4,
      time: "2 months ago",
      comment: "Great experience. Parking got crowded during peak hours but staff handled it well.",
    },
  ];

  // The JSX is unchanged, except for removing the `ref` props
  return (
    <div className="vd-root">
      {/* Banner */}
      <div className="vd-banner">
        <img
          src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1600&auto=format&fit=crop"
          alt="Venue banner"
          className="vd-banner-img"
        />
        <button className="vd-view-photos">📷 View all photos</button>
      </div>

      {/* Main Content */}
      <div className="vd-main">
        {/* Left column */}
        <div className="vd-left">
          {/* Title Card */}
          <div className="card vd-title-card">
            <h1 className="vd-title">Grand Royal Banquet Hall</h1>
            <div className="vd-tags">
              <span className="tag tag-blue">Wedding Venue</span>
              <span className="tag tag-green">Corporate Events</span>
              <span className="tag tag-purple">Conferences</span>
            </div>
            <div className="vd-meta">
              <div className="meta-line">
                <FaMapMarkerAlt className="meta-icon" />
                <span>123 Event Plaza, Downtown, Hyderabad</span>
              </div>
              <div className="meta-line rating-line">
                <div className="stars">
                  <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
                </div>
                <strong className="rating-number">4.8</strong>
                <span className="muted">(124 reviews)</span>
                <span className="dot" />
                <FaUsers className="meta-icon" />
                <span className="muted">Up to 500 guests</span>
              </div>
            </div>
            <p className="vd-description">
              Experience elegance and sophistication at our premier event venue.
              Our grand ballroom features beautiful architecture, modern A/V, and
              full-service catering options — perfect for weddings, receptions,
              corporate gatherings and private parties.
            </p>
          </div>

          {/* Info & Prices */}
          <div className="card vd-info-card">
            <h2 className="card-title">Info & Prices</h2>
            <div className="info-grid">
              <div className="info-left">
                <div className="info-row">
                  <span className="info-label">Capacity</span>
                  <span>50–500 guests</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Space Size</span>
                  <span>8,000 sq ft</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Ceiling Height</span>
                  <span>20 ft</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Setup Time</span>
                  <span>4 hours included</span>
                </div>
              </div>

              <div className="info-right">
                <div className="price-card">
                  <div className="price-title">Weekday Rate</div>
                  <div className="price-value">₹2,50,000</div>
                  <div className="price-sub">Mon–Thu</div>
                </div>
                <div className="price-card">
                  <div className="price-title">Weekend Rate</div>
                  <div className="price-value blue">₹3,50,000</div>
                  <div className="price-sub">Fri–Sun</div>
                </div>
                <div className="price-note muted">
                  * Prices include basic setup (tables, chairs, lights)
                </div>
              </div>
            </div>
          </div>

          {/* Facilities & Amenities */}
          <div className="card vd-facilities-card">
            <h2 className="card-title">Facilities & Amenities</h2>
            <div className="amenities-grid">
              {amenities.map((a, i) => (
                <div className="amenity-item" key={i}>
                  <div className="amenity-icon">{a.icon}</div>
                  <div>{a.label}</div>
                </div>
              ))}
            </div>

            <h3 className="subhead">Additional Services</h3>
            <div className="services-row">
              <button className="service-card">
                <div className="service-title">Event Coordination</div>
                <div className="service-desc muted">
                  Full-day coordination & planning
                </div>
                <div className="service-price">+ ₹5,000</div>
              </button>
              <button className="service-card">
                <div className="service-title">Floral & Decor</div>
                <div className="service-desc muted">
                  Custom floral & theming
                </div>
                <div className="service-price">+ ₹8,000</div>
              </button>
            </div>
          </div>

          {/* Rules & Regulations */}
          <div className="card vd-rules-card">
            <h2 className="card-title">Rules & Regulations</h2>
            <h4 className="subhead">Booking & Payment</h4>
            <ul className="rules-list">
              <li>
                <FaCheckCircle className="rule-ok" /> 50% deposit required to
                secure booking
              </li>
              <li>
                <FaCheckCircle className="rule-ok" /> Final payment due 30 days
                before event
              </li>
              <li>
                <FaCheckCircle className="rule-ok" /> Cancellation policy: 90
                days for full refund
              </li>
            </ul>

            <h4 className="subhead">Event Guidelines</h4>
            <ul className="rules-list">
              <li>
                <FaClock className="rule-icon" /> Events must end by 11:00 PM
                (weekdays) / 12:00 AM (weekends)
              </li>
              <li>
                <FaVolumeUp className="rule-icon" /> Music must comply with
                local noise rules
              </li>
              <li>
                <FaBan className="rule-no" /> No smoking inside the venue
              </li>
              <li>
                <FaShieldAlt className="rule-icon" /> Security deposit of ₹10,000
                required
              </li>
            </ul>

            <h4 className="subhead">Vendor Requirements</h4>
            <ul className="rules-list">
              <li>
                <FaCheckCircle className="rule-ok" /> Vendors must provide
                insurance
              </li>
              <li>
                <FaListUl className="rule-icon" /> Preferred vendor list
                available
              </li>
              <li>
                <FaTruck className="rule-icon" /> Loading dock access during
                setup
              </li>
            </ul>
          </div>

          {/* Reviews & Ratings */}
          <div className="card vd-reviews-card">
            <h2 className="card-title">Reviews & Ratings</h2>
            <div className="rating-summary">
              <div className="rating-left">
                <div className="big-rating">4.8</div>
                <div className="rating-stars">
                  <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
                </div>
                <div className="muted">Based on 124 reviews</div>
              </div>
              <div className="rating-bars">
                {[
                  { stars: 5, width: "75%", count: 93 },
                  { stars: 4, width: "20%", count: 25 },
                  { stars: 3, width: "5%", count: 5 },
                  { stars: 2, width: "1%", count: 1 },
                  { stars: 1, width: "0%", count: 0 },
                ].map((bar, i) => (
                  <div key={i} className="rating-bar-row">
                    <div className="bar-left">{bar.stars} star</div>
                    <div className="bar-track">
                      <div
                        className="bar-fill"
                        style={{ width: bar.width }}
                      ></div>
                    </div>
                    <div className="bar-count">{bar.count}</div>
                  </div>
                ))}
              </div>
            </div>

            <button className="btn write-review">Write a review</button>

            {reviews.map((r, i) => (
              <div key={i} className="review-item">
                <img src={r.image} alt={r.name} className="review-avatar" />
                <div className="review-body">
                  <div className="review-head">
                    <strong>{r.name}</strong>
                    <span className="muted"> • {r.time}</span>
                  </div>
                  <div className="muted">{"⭐".repeat(r.rating)}</div>
                  <p className="review-text">{r.comment}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div className="vd-right">
          <div className="vd-right-inner">
            {/* Booking Card - NO ref */}
            <div className="card booking-card">
              <div className="booking-price">
                <div className="amount">₹2,50,000</div>
                <div className="per">/ event</div>
              </div>
              <label className="label">Event Type</label>
              <select className="input">
                <option>Wedding</option>
                <option>Corporate Event</option>
                <option>Conference</option>
              </select>
              <label className="label">Event Date</label>
              <input className="input" type="date" />
              <label className="label">Guest Count</label>
              <input className="input" placeholder="Number of guests" />
              <button className="btn primary">Check availability</button>
              <button className="btn outline">Request quote</button>
            </div>

            {/* Contact Card - NO ref */}
            <div className="card contact-card">
              <h3 className="card-title">Contact Information</h3>
              <p className="contact-line">
                <FaPhoneAlt className="meta-icon" /> (040) 1234-5678
              </p>
              <p className="contact-line">
                <FaEnvelope className="meta-icon" /> info@grandroyal.com
              </p>
              <p className="contact-line">
                <FaMapMarkerAlt className="meta-icon" /> 123 Event Plaza,
                Downtown, Hyderabad
              </p>
              <h4 className="subhead">Business Hours</h4>
              <div className="hours">
                <div className="hour-row">
                  <div>Mon - Fri</div>
                  <div>9:00 AM - 6:00 PM</div>
                </div>
                <div className="hour-row">
                  <div>Saturday</div>
                  <div>10:00 AM - 4:00 PM</div>
                </div>
                <div className="hour-row">
                  <div>Sunday</div>
                  <div>By Appointment</div>
                </div>
              </div>
            </div>

            {/* Buttons below contact card */}
            <div className="below-contact-buttons">
                <Link to="/UserConfirmDetails" className="lp-hero-search-link">
              <button className="btn primary">Send Request</button>
              </Link>
              <button className="btn outline">Add to Wish List</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VenueDetailsPage;