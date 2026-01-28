import React, { useState } from 'react';
import { Plus, Edit2, Eye, X } from 'lucide-react';

import '../../Styles/VendorDashboard/vdbmyservices.css';
import "../../Styles/VendorDashboard/global.css";

const VDBMyServices = () => {
    const [showModal, setShowModal] = useState(false);
    const services = [
        { title: 'Wedding Party Package', category: 'DJ & Sound', price: '$1,200 / event', desc: 'Complete sound system setup, intelligent lighting, and 6 hours of professional DJ', views: '1.2k', status: 'Available' },
        { title: 'Full Day Coverage', category: 'Photography', price: '$2,500 / day', desc: 'Two professional photographers, 8 hours of coverage, online gallery, and edited high-res', views: '850', status: 'Unavailable' },
        { title: 'Premium Floral Setup', category: 'Decor', price: 'Starts at $800', desc: 'Custom floral arrangements for stage, centerpieces, and entrance arch. Includes...', views: '2.4k', status: 'Available' },
        { title: 'Wedding Party Package', category: 'DJ & Sound', price: '$1,200 / event', desc: 'Complete sound system setup, intelligent lighting, and 6 hours of professional DJ', views: '1.2k', status: 'Available' },
        { title: 'Wedding Party Package', category: 'DJ & Sound', price: '$1,200 / event', desc: 'Complete sound system setup, intelligent lighting, and 6 hours of professional DJ', views: '1.2k', status: 'Available' },
        { title: 'Wedding Party Package', category: 'DJ & Sound', price: '$1,200 / event', desc: 'Complete sound system setup, intelligent lighting, and 6 hours of professional DJ', views: '1.2k', status: 'Available' },
    ];

    return (
        <div>


            <div className="section-header">
                <h2 className="section-title">My Services</h2>
                <div className="add-btn-circle" onClick={() => setShowModal(true)}>
                    <Plus size={24} />
                </div>
            </div>

            <div className="services-grid">
                {services.map((srv, idx) => (
                    <div key={idx} className="service-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                            <span style={{ fontSize: '11px', color: 'var(--text-light)', fontWeight: 600 }}>{srv.category}</span>
                            <Edit2 size={14} style={{ cursor: 'pointer', color: 'var(--text-light)' }} onClick={() => setShowModal(true)} />
                        </div>
                        <h3 style={{ fontSize: '15px', fontWeight: 700, marginBottom: '4px' }}>{srv.title}</h3>
                        <p style={{ color: 'var(--primary-orange)', fontWeight: 700, fontSize: '14px', marginBottom: '12px' }}>{srv.price}</p>
                        <p style={{ fontSize: '12px', color: 'var(--text-gray)', marginBottom: '20px', lineHeight: '1.6' }}>{srv.desc}</p>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f1f1f1', paddingTop: '12px' }}>
                            <span style={{ fontSize: '10px', background: srv.status === 'Available' ? '#E8F5E9' : '#FFEBEE', color: srv.status === 'Available' ? '#4CAF50' : '#F44336', padding: '2px 8px', borderRadius: '4px' }}>
                                {srv.status}
                            </span>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-light)', fontSize: '11px' }}>
                                <Eye size={12} />
                                {srv.views} views
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <button className="modal-close" onClick={() => setShowModal(false)}>
                            <X size={16} />
                        </button>
                        <h3 className="modal-title">Edit Service</h3>

                        <div className="form-group">
                            <label>Service Name</label>
                            <input type="text" className="text-input" placeholder="Wedding Party Package" />
                        </div>
                        <div className="form-group">
                            <label>Price</label>
                            <input type="text" className="text-input" placeholder="$1,200" />
                        </div>
                        <div className="form-group">
                            <label>Description</label>
                            <textarea className="text-input" rows="4" style={{ resize: 'none' }} placeholder="Enter service description..."></textarea>
                        </div>
                        <div className="form-group">
                            <div className="toggle-row">
                                <div>
                                    <span style={{ display: 'block', fontSize: '14px', fontWeight: 600 }}>Available for booking</span>
                                    <span style={{ fontSize: '12px', color: 'var(--text-light)' }}>Client can see this service</span>
                                </div>
                                <div className="toggle-switch on">
                                    <div className="toggle-handle"></div>
                                </div>
                            </div>
                        </div>
                        <button className="save-btn" onClick={() => setShowModal(false)}>Save Changes</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default VDBMyServices;
