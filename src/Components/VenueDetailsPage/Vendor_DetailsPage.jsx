import React, { useEffect, useState, useMemo } from "react";
import {
  FaWifi, FaParking, FaMicrophone, FaVideo, FaUtensils, FaWheelchair,
  FaSnowflake, FaLightbulb, FaRestroom, FaMapMarkerAlt, FaUsers,
  FaPhoneAlt, FaEnvelope, FaStar, FaCheckCircle, FaClock, FaVolumeUp,
  FaBan, FaShieldAlt, FaTruck, FaListUl,
} from "react-icons/fa";
import { Link, useParams } from "react-router-dom";
import "../../Styles/VenueDetailsPage/VenueDetailsPage.css";
import vendor_profile_icon from "../../Images/UProfilePage/vendor_profile_icon.jpeg"
const API_BASE_URL = "http://localhost:5000";

export default function Vendor_DetailsPage() {
  const { serviceId } = useParams();

  // ------------ STATE ------------
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ------------ FETCH ------------
  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);

        const res = await fetch(`${API_BASE_URL}/api/vendor-details/${serviceId}`);
        const json = await res.json();

        if (!json.success) throw new Error(json.message);

        setDetails(json.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [serviceId]);

  // Always define data-safe fallbacks
  const service = details?.service || {};
  const vendor = service?.vendors || {};
  const packages = details?.packages || [];
  const reviews = details?.reviews || [];
  const availability = details?.availability || [];
  const locationObj = vendor?.locations || {};

  // ------------ MEMO COMPUTATIONS ------------

  const locationText = useMemo(() => {
    const parts = [locationObj.area, locationObj.city, locationObj.state].filter(Boolean);
    return parts.length > 0 ? parts.join(", ") : vendor.address || "Location not specified";
  }, [locationObj, vendor.address]);

  const primaryPackage = packages[0] || null;

  const weekdayPrice =
    primaryPackage?.weekday_price || service.base_price || null;

  const weekendPrice =
    primaryPackage?.weekend_price ||
    (service.base_price ? Math.round(service.base_price * 1.2) : null);

  const capacityText = service.capacity
    ? `Up to ${service.capacity} guests`
    : "Guest capacity not specified";

  const totalReviews = reviews.length;

  const avgRating = useMemo(() => {
    if (totalReviews === 0) return service.rating || 0;
    const sum = reviews.reduce((acc, r) => acc + (r.rating || 0), 0);
    return (sum / totalReviews).toFixed(1);
  }, [reviews, totalReviews, service.rating]);

  const ratingBars = useMemo(() => {
    const bars = [5, 4, 3, 2, 1].map((star) => ({
      star,
      count: reviews.filter((r) => r.rating === star).length,
    }));
    return bars.map((b) => ({
      ...b,
      width: `${(b.count / totalReviews) * 100 || 0}%`,
    }));
  }, [reviews, totalReviews]);

  const uiReviews = useMemo(
    () =>
      reviews.map((r) => ({
        id: r.id,
        user: r.users?.full_name || "Anonymous",
        comment: r.review_text,
        rating: r.rating,
        time: new Date(r.created_at).toLocaleDateString("en-IN"),
      })),
    [reviews]
  );

  // ------------ LOADING STATES ------------

  if (loading)
    return (
      <div className="vd-root">
        <p className="loading-text">Loading vendor details...</p>
      </div>
    );

  if (error)
    return (
      <div className="vd-root">
        <p className="error-text">Failed to load vendor details: {error}</p>
      </div>
    );

  // ------------ UI RENDER ------------

  return (
    <div className="vd-root">

      {/* Banner */}
      <Banner image={service.images?.[0]} name={vendor.business_name || service.title} />

      <div className="vd-main">

        {/* LEFT SECTION */}
        <div className="vd-left">

          <TitleCard
            // image={vendor_profile_icon}
            vendorName={vendor.business_name || service.title}
            location={locationText}
            avgRating={avgRating}
            totalReviews={totalReviews}
            capacity={capacityText}
            description={service.description}
          />

          <InfoPricesCard
            capacity={capacityText}
            space={service.space_size}
            weekdayPrice={weekdayPrice}
            weekendPrice={weekendPrice}
            basePrice={service.base_price}
            priceUnit={service.price_unit}
          />

          <AmenitiesCard />

          <RulesCard />

          <ReviewsCard avgRating={avgRating} totalReviews={totalReviews} ratingBars={ratingBars} reviews={uiReviews} />
        </div>

        {/* RIGHT SECTION */}
        <RightSidebar
          weekdayPrice={weekdayPrice}
          priceUnit={service.price_unit}
          vendor={vendor}
          locationText={locationText}
          serviceId={service.id}
        />
      </div>
    </div>
  );
}

function Banner({ image, name }) {
  return (
    <div className="vd-banner">
      <img
        src={
          image ||
          "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1600"
        }
        alt={name}
        className="vd-banner-img"
      />
      <button className="vd-view-photos">📷 View all photos</button>
    </div>
  );
}

function TitleCard({ vendorName, location, avgRating, totalReviews, capacity, description }) {
  return (
    <div className="card vd-title-card">
        <div className="vd-logo-wrapper">
        <img 
          src={vendor_profile_icon} 
          alt={vendorName} 
          className="vd-logo-img"
        />
      </div>
      <h1 className="vd-title">{vendorName}</h1>

      <div className="vd-meta">
        <div className="meta-line">
          <FaMapMarkerAlt className="meta-icon" />
          <span>{location}</span>
        </div>

        <div className="meta-line rating-line">
          <div className="stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <FaStar
                key={i}
                className={i < Math.round(avgRating) ? "star-filled" : "star-empty"}
              />
            ))}
          </div>

          <strong className="rating-number">{avgRating}</strong>
          <span className="muted">({totalReviews} reviews)</span>
          <span className="dot" />
          <FaUsers className="meta-icon" />
          <span className="muted">{capacity}</span>
        </div>
      </div>

      <p className="vd-description">{description}</p>
    </div>
  );
}

function InfoPricesCard({
  capacity,
  space,
  weekdayPrice,
  weekendPrice,
  basePrice,
  priceUnit,
}) {
  return (
    <div className="card vd-info-card">
      <h2 className="card-title">Info & Prices</h2>

      <div className="info-grid">
        <div className="info-left">
          <div className="info-row"><span>Capacity</span> <span>{capacity}</span></div>
          <div className="info-row"><span>Space Size</span> <span>{space || "On request"}</span></div>
          <div className="info-row"><span>Base Price</span>
            <span>
              {basePrice ? `₹${basePrice.toLocaleString("en-IN")} ${priceUnit || ""}` : "On request"}
            </span>
          </div>
          <div className="info-row"><span>Setup Time</span> <span>4 hours included</span></div>
        </div>

        <div className="info-right">
          <PriceCard title="Weekday Rate" price={weekdayPrice} />
          <PriceCard title="Weekend Rate" price={weekendPrice} highlight />
        </div>
      </div>
    </div>
  );
}

function PriceCard({ title, price, highlight }) {
  return (
    <div className="price-card">
      <div className="price-title">{title}</div>
      <div className={`price-value ${highlight ? "blue" : ""}`}>
        {price ? `₹${price.toLocaleString("en-IN")}` : "On request"}
      </div>
    </div>
  );
}

function AmenitiesCard() {
  const amenities = [
    { icon: <FaWifi />, label: "Free WiFi" },
    { icon: <FaParking />, label: "Parking" },
    { icon: <FaMicrophone />, label: "Sound System" },
    { icon: <FaUtensils />, label: "Catering" },
    { icon: <FaWheelchair />, label: "Wheelchair Access" },
  ];

  return (
    <div className="card vd-facilities-card">
      <h2 className="card-title">Facilities & Amenities</h2>
      <div className="amenities-grid">
        {amenities.map((a, i) => (
          <div className="amenity-item" key={i}>
            <span className="amenity-icon">{a.icon}</span>
            <span>{a.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function RulesCard() {
  return (
    <div className="card vd-rules-card">
      <h2 className="card-title">Rules & Regulations</h2>

      <ul className="rules-list">
        <li><FaCheckCircle /> 50% advance required</li>
        <li><FaClock /> Events must end before 11:00 PM</li>
        <li><FaBan /> No smoking inside venue</li>
        <li><FaTruck /> Vendor loading allowed</li>
      </ul>
    </div>
  );
}

function ReviewsCard({ avgRating, totalReviews, ratingBars, reviews }) {
  return (
    <div className="card vd-reviews-card">
      <h2 className="card-title">Reviews & Ratings</h2>

      <div className="rating-summary">
        <div className="rating-left">
          <div className="big-rating">{avgRating}</div>
          <div className="rating-stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <FaStar key={i} className={i < Math.round(avgRating) ? "star-filled" : "star-empty"} />
            ))}
          </div>
          <div className="muted">Based on {totalReviews} reviews</div>
        </div>

        <div className="rating-bars">
          {ratingBars.map((bar) => (
            <div className="rating-bar-row" key={bar.star}>
              <div>{bar.star}★</div>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: bar.width }}></div>
              </div>
              <div>{bar.count}</div>
            </div>
          ))}
        </div>
      </div>

      {reviews.length === 0 && <p>No reviews yet.</p>}

      {reviews.map((r) => (
        <div className="review-item" key={r.id}>
          <div className="review-avatar-placeholder">{r.user.charAt(0)}</div>
          <div className="review-body">
            <strong>{r.user}</strong>
            <span className="muted"> • {r.time}</span>
            <p>{"⭐".repeat(r.rating)}</p>
            <p>{r.comment}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function RightSidebar({ weekdayPrice, priceUnit, vendor, locationText, serviceId }) {
  return (
    <div className="vd-right">
      <div className="vd-right-inner">

        <div className="card booking-card">
          <div className="booking-price">
            <div className="amount">
              {weekdayPrice ? `₹${weekdayPrice.toLocaleString("en-IN")}` : "Price on request"}
            </div>
            <div className="per">/{priceUnit || "event"}</div>
          </div>

          <label className="label">Event Date</label>
          <input className="input" type="date" />

          <label className="label">Guest Count</label>
          <input className="input" placeholder="Enter number" />

          <button className="btn primary">Check availability</button>
          <button className="btn outline">Request quote</button>
        </div>

        <div className="card contact-card">
          <h3>Contact Information</h3>
          <p><FaPhoneAlt /> {vendor.phone || "Not provided"}</p>
          <p><FaEnvelope /> {vendor.email || "Not provided"}</p>
          <p><FaMapMarkerAlt /> {locationText}</p>
          {/* <p>venue property check</p> */}
        </div>
      </div>
        <Link to={`/UserConfirmDetails?serviceId=${serviceId}&vendorId=${vendor.id}`}>
            <button className="btn primary">Send Request</button>
        </Link>

    </div>
  );
}

