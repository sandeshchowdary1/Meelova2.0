import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../../Styles/VenueDetailsPage/VenueDetailsPage.css";

const API_BASE_URL = "http://localhost:5000";

const VendorDetails = () => {
  const { serviceId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      const res = await fetch(`${API_BASE_URL}/api/vendor-details/${serviceId}`);
      const json = await res.json();
      setData(json.data);
      setLoading(false);
    };

    fetchDetails();
  }, [serviceId]);

  if (loading) return <p>Loading vendor details...</p>;
  if (!data) return <p>Error loading vendor details</p>;

  const { service, packages, reviews, availability } = data;

  return (
    <div className="vd-root">
      <h1>{service.title}</h1>
      <p>{service.description}</p>

      <h2>Vendor: {service.vendors.business_name}</h2>
      <p>
        {service.vendors.locations.area}, {service.vendors.locations.city}
      </p>

      <h2>Packages</h2>
      {packages.map((p) => (
        <div key={p.id}>
          <strong>{p.name}</strong> - ₹{p.weekday_price}
        </div>
      ))}

      <h2>Reviews</h2>
      {reviews.map((r) => (
        <div key={r.id}>
          ⭐ {r.rating} — {r.users.full_name}
          <p>{r.review_text}</p>
        </div>
      ))}

      <h2>Availability</h2>
      {availability.map((a) => (
        <div key={a.id}>
          {a.date}: {a.is_available ? "Available" : "Not Available"}
        </div>
      ))}
    </div>
  );
};

export default VendorDetails;
