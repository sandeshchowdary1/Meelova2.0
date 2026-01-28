import React, { useState } from "react";
import "../../Styles/UserConfirmDetails/ConfirmDetails.css";
import { useNavigate, useLocation } from "react-router-dom";

const API_BASE_URL = "http://localhost:5000";

export default function ConfirmDetails() {
  const navigate = useNavigate();
  const location = useLocation();

  const params = new URLSearchParams(location.search);
  const serviceId = params.get("serviceId");
  const vendorId = params.get("vendorId");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/api/leads`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    vendor_service_id: serviceId,
    package_id: null,
    name: formData.name,
    phone: formData.phone,
    email: formData.email,
    event_date: null,
    guest_count: null,
    message: null
  }),
});


      const json = await res.json();
      if (!json.success) {
        alert("Failed: " + json.message);
        return;
      }

      navigate("/RequestSuccessfully");

    } catch (err) {
      alert("Error sending request: " + err.message);
    }

    setLoading(false);
  };

  return (
    <div className="confirmDetails-container">
      <form className="confirmDetails-card" onSubmit={handleSubmit}>
        <h2 className="confirmDetails-title">Confirm Details</h2>
        <div className="confirmDetails-underline"></div>

        <label>Name</label>
        <input
          className="confirmDetails-input"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Mobile No</label>
        <input
          className="confirmDetails-input"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          className="confirmDetails-input"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        <button className="confirmDetails-submit-btn" disabled={loading}>
          {loading ? "Sending..." : "Send Request"}
        </button>
      </form>
    </div>
  );
}
