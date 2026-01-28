import React, { useState } from "react";
import "../../Styles/VendorRegistrationForm/VendorRegistration.css";
import { FaUser, FaFileAlt, FaImage, FaRupeeSign } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../supabaseClient";

/* ================= STEPS ================= */
const steps = [
  { id: 1, label: "Profile", icon: <FaUser /> },
  { id: 2, label: "Documents", icon: <FaFileAlt /> },
  { id: 3, label: "Portfolio", icon: <FaImage /> },
  { id: 4, label: "Pricing", icon: <FaRupeeSign /> },
];

export default function VendorRegistration() {
  const navigate = useNavigate();

  const [activeStep, setActiveStep] = useState(1);
  const [vendorId, setVendorId] = useState(null);

  /* ================= STEP STATES ================= */
  const [profile, setProfile] = useState({
    business_name: "",
    email: "",
    phone: "",
    address: "",
    description: "",
  });

  const [documents, setDocuments] = useState({
    pan: null,
    aadhaar: null,
    gst: null,
    license: null,
    bank: null,
  });

  const [portfolio, setPortfolio] = useState({
    images: [],
    certificates: [],
    work_history: "",
    instagram: "",
    facebook: "",
    website: "",
  });

  const [pricing, setPricing] = useState({
    title: "",
    base_price: "",
    capacity: "",
    description: "",
  });

  /* ================= HANDLERS ================= */
  const handleProfileChange = (e) =>
    setProfile({ ...profile, [e.target.name]: e.target.value });

  const handleDocumentChange = (e) =>
    setDocuments({ ...documents, [e.target.name]: e.target.files[0] });

  const handlePortfolioFiles = (e) =>
    setPortfolio({
      ...portfolio,
      [e.target.name]: Array.from(e.target.files),
    });

  const handlePortfolioText = (e) =>
    setPortfolio({ ...portfolio, [e.target.name]: e.target.value });

  const handlePricingChange = (e) =>
    setPricing({ ...pricing, [e.target.name]: e.target.value });

  /* =====================================================
     STEP 1 : SAVE / REUSE VENDOR (IMPORTANT FIX)
  ====================================================== */
  const saveProfile = async () => {
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) return navigate("/vendor-signup");

    /* ⭐ 1. CHECK IF users ROW EXISTS */
    const { data: existingUser } = await supabase
      .from("users")
      .select("id")
      .eq("id", user.id)
      .maybeSingle();

    if (!existingUser) {
      await supabase.from("users").insert({
        id: user.id,
        full_name:
          user.user_metadata?.full_name ||
          user.user_metadata?.name ||
          "Vendor",
        email: user.email,
        role: "vendor",
      });
    }

    /* ⭐ 2. CHECK IF vendor ALREADY EXISTS */
    const { data: existingVendor } = await supabase
      .from("vendors")
      .select("id")
      .eq("user_id", user.id)
      .maybeSingle();

    let vendorIdToUse = existingVendor?.id;

    /* ⭐ 3. INSERT ONLY IF NOT EXISTS */
    if (!vendorIdToUse) {
      const { data: newVendor, error } = await supabase
        .from("vendors")
        .insert({
          user_id: user.id,
          business_name: profile.business_name,
          email: profile.email,
          phone: profile.phone,
          description: profile.description,
          address: profile.address,
        })
        .select()
        .single();

      if (error) {
        alert(error.message);
        return;
      }

      vendorIdToUse = newVendor.id;
    }

    setVendorId(vendorIdToUse);
    setActiveStep(2);
  };

  /* =====================================================
     STEP 2 : SAVE DOCUMENTS
  ====================================================== */
  const saveDocuments = async () => {
    const uploadDoc = async (file, type) => {
      if (!file) return;

      const ext = file.name.split(".").pop();
      const path = `${vendorId}/${type}.${ext}`;

      await supabase.storage
        .from("vendor-documents")
        .upload(path, file, { upsert: true });

      await supabase.from("vendor_documents").insert({
        vendor_id: vendorId,
        document_type: type,
        file_path: path,
      });
    };

    await uploadDoc(documents.pan, "pan");
    await uploadDoc(documents.aadhaar, "aadhaar");
    await uploadDoc(documents.gst, "gst");
    await uploadDoc(documents.license, "license");
    await uploadDoc(documents.bank, "bank");

    setActiveStep(3);
  };

  /* =====================================================
     STEP 3 : SAVE PORTFOLIO
  ====================================================== */
  const savePortfolio = async () => {
    const uploadPublicFiles = async (files, folder) => {
      const urls = [];

      for (const file of files) {
        const path = `${vendorId}/${folder}/${Date.now()}-${file.name}`;
        await supabase.storage.from("vendor-portfolio").upload(path, file);

        const { data } = supabase.storage
          .from("vendor-portfolio")
          .getPublicUrl(path);

        urls.push(data.publicUrl);
      }

      return urls;
    };

    const images = await uploadPublicFiles(portfolio.images, "images");
    const certificates = await uploadPublicFiles(
      portfolio.certificates,
      "certificates"
    );

    const { error } = await supabase.from("vendor_portfolio").insert({
      vendor_id: vendorId,
      images,
      certificates,
      work_history: portfolio.work_history,
      social_links: {
        instagram: portfolio.instagram,
        facebook: portfolio.facebook,
        website: portfolio.website,
      },
    });

    if (error) {
      alert("Failed to save portfolio: " + error.message);
      return;
    }

    setActiveStep(4);
  };

  /* =====================================================
     STEP 4 : SAVE PRICING
  ====================================================== */
  const savePricing = async () => {
  const { error } = await supabase.from("vendor_services").insert({
    vendor_id: vendorId,
    title: pricing.title,
    base_price: pricing.base_price,
    capacity: pricing.capacity,
    description: pricing.description,
  });

  if (error) {
    alert(error.message);
    return;
  }

  // ✅ small delay to allow DB consistency
  setTimeout(() => {
    navigate("/vendor-dashboard", { replace: true });
  }, 300);
};


  /* ================== UI ================== */
  return (
    <div className="vendor-wrapper">
      <h2>Vendor Registration</h2>

      {/* Timeline */}
      <div className="timeline-container">
        {steps.map((s) => (
          <div key={s.id} className="timeline-step">
            <div className={`timeline-icon ${activeStep >= s.id ? "active" : ""}`}>
              {s.icon}
            </div>
            <div className="timeline-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Step Forms */}
      <div className="form-container">
        {/* Step 1 */}
        {activeStep === 1 && (
          <>
            <h3>Step 1: Profile</h3>
            <form className="vendor-form">
              <div className="form-group">
                <label>Business Name *</label>
                <input name="business_name" onChange={handleProfileChange} />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input name="email" onChange={handleProfileChange} />
              </div>
              <div className="form-group">
                <label>Phone *</label>
                <input name="phone" onChange={handleProfileChange} />
              </div>
              <div className="form-group">
                <label>Business Address *</label>
                <textarea name="address" onChange={handleProfileChange} />
              </div>
              <div className="form-group">
                <label>Business Description *</label>
                <textarea name="description" onChange={handleProfileChange} />
              </div>
            </form>
          </>
        )}

        {/* Step 2 */}
        {activeStep === 2 && (
          <>
            <h3>Step 2: Documents</h3>
            <form className="vendor-form">
              <div className="form-group">
                <label>PAN Card *</label>
                <input type="file" name="pan" onChange={handleDocumentChange} />
              </div>
              <div className="form-group">
                <label>Aadhaar Card *</label>
                <input type="file" name="aadhaar" onChange={handleDocumentChange} />
              </div>
              <div className="form-group">
                <label>GST Certificate</label>
                <input type="file" name="gst" onChange={handleDocumentChange} />
              </div>
              <div className="form-group">
                <label>Business License</label>
                <input
                  type="file"
                  name="license"
                  onChange={handleDocumentChange}
                />
              </div>
              <div className="form-group">
                <label>Bank Proof *</label>
                <input type="file" name="bank" onChange={handleDocumentChange} />
              </div>
            </form>
          </>
        )}

        {/* Step 3 */}
        {activeStep === 3 && (
          <>
            <h3>Step 3: Portfolio</h3>
            <form className="vendor-form">
              <div className="form-group">
                <label>Work Images *</label>
                <input
                  type="file"
                  multiple
                  name="images"
                  onChange={handlePortfolioFiles}
                />
              </div>
              <div className="form-group">
                <label>Certificates / Awards</label>
                <input
                  type="file"
                  multiple
                  name="certificates"
                  onChange={handlePortfolioFiles}
                />
              </div>
              <div className="form-group">
                <label>Work History</label>
                <textarea name="work_history" onChange={handlePortfolioText} />
              </div>
              <div className="form-group">
                <label>Instagram</label>
                <input name="instagram" onChange={handlePortfolioText} />
              </div>
              <div className="form-group">
                <label>Facebook</label>
                <input name="facebook" onChange={handlePortfolioText} />
              </div>
              <div className="form-group">
                <label>Website</label>
                <input name="website" onChange={handlePortfolioText} />
              </div>
            </form>
          </>
        )}

        {/* Step 4 */}
        {activeStep === 4 && (
          <>
            <h3>Step 4: Pricing</h3>
            <form className="vendor-form">
              <div className="form-group">
                <label>Service Name *</label>
                <input name="title" onChange={handlePricingChange} />
              </div>
              <div className="form-group">
                <label>Base Price (₹)</label>
                <input name="base_price" onChange={handlePricingChange} />
              </div>
              <div className="form-group">
                <label>Capacity</label>
                <input name="capacity" onChange={handlePricingChange} />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea name="description" onChange={handlePricingChange} />
              </div>
            </form>
          </>
        )}

        {/* Navigation */}
        <div className="form-navigation">
          <button
            disabled={activeStep === 1}
            onClick={() => setActiveStep(activeStep - 1)}
          >
            Previous
          </button>

          <button
            onClick={() => {
              if (activeStep === 1) saveProfile();
              else if (activeStep === 2) saveDocuments();
              else if (activeStep === 3) savePortfolio();
              else savePricing();
            }}
          >
            {activeStep === 4 ? "Go to Dashboard" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}
