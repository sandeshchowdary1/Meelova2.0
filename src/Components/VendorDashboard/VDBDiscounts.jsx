import React, { useState } from 'react';
import { Plus, Star } from 'lucide-react';
import '../../Styles/VendorDashboard/vdbdiscounts.css';
import "../../Styles/VendorDashboard/global.css";

const initialDiscounts = [
    { id: 1, title: 'Summer Special', value: '20% OFF', dates: 'Jun 1 - Jun 30', status: 'ACTIVE', color: 'active' },
    { id: 2, title: 'Weekend package', value: '10% OFF', dates: 'Jul 15 - Aug 15', status: 'SCHEDULED', color: 'scheduled' },
    { id: 3, title: 'Spring Fling', value: '15% OFF', dates: 'Mar 1 - Mar 31', status: 'EXPIRED', color: 'expired' },
    { id: 4, title: 'New User Promo', value: '$5.00 OFF', dates: 'Ongoing', status: 'ACTIVE', color: 'active' },
    { id: 5, title: 'New User Promo', value: '$5.00 OFF', dates: 'Ongoing', status: 'ACTIVE', color: 'active' },
    { id: 6, title: 'New User Promo', value: '$5.00 OFF', dates: 'Ongoing', status: 'ACTIVE', color: 'active' },
    { id: 7, title: 'New User Promo', value: '$5.00 OFF', dates: 'Ongoing', status: 'ACTIVE', color: 'active' },
    { id: 8, title: 'New User Promo', value: '$5.00 OFF', dates: 'Ongoing', status: 'ACTIVE', color: 'active' },
    { id: 9, title: 'New User Promo', value: '$5.00 OFF', dates: 'Ongoing', status: 'ACTIVE', color: 'active' },
    // additional placeholder items can be added here
];

const VDBDiscounts = () => {
    const [discounts, setDiscounts] = useState(initialDiscounts);

    const toggleStatus = (id) => {
        setDiscounts(prev =>
            prev.map(d =>
                d.id === id
                    ? { ...d, status: d.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE', color: d.status === 'ACTIVE' ? 'inactive' : 'active' }
                    : d
            )
        );
    };

    return (
        <div className="discounts-page">
            <div className="section-header">
                <h2 className="section-title">Discounts</h2>
                <button className="new-offer-btn">
                    <Plus size={18} />
                    New Offer
                </button>
            </div>

            <div className="ai-insight-box">
                <div className="insight-content">
                    <div className="insight-text">
                        <h4>
                            <Star size={14} fill="#FF7043" stroke="#FF7043" />
                            AI Insight
                        </h4>
                        <p>Adding a weekend discount of 15% could boost your bookings by up to 25% based on recent trends.</p>
                    </div>
                </div>
                <button className="apply-btn">Apply Recommendation</button>
            </div>

            <div className="discounts-grid">
                {discounts.map((dt, idx) => (
                    <div key={idx} className="discount-card">
                        <div className="discount-header">
                            <h3 style={{ fontSize: '15px' }}>{dt.title}</h3>
                            <span className={`tag-${dt.color.toLowerCase()}`}>{dt.status}</span>
                        </div>
                        <div className="discount-value">{dt.value}</div>
                        <div className="discount-dates">
                            <CalendarSmall size={14} />
                            {dt.dates}
                        </div>
                        <div className="discount-footer">
                            <div className={`toggle-switch ${dt.status === 'ACTIVE' ? 'on' : 'off'}`} style={{ transform: 'scale(0.8)' }} onClick={() => toggleStatus(dt.id)}>
                                <div className="toggle-handle"></div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const CalendarSmall = ({ size }) => {
    const { Calendar } = require('lucide-react');
    return <Calendar size={size} />;
};

export default VDBDiscounts;
