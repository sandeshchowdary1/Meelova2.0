import React from 'react';
import { Trophy, ArrowUpRight, Camera, Tag, MessageSquare, Plus } from 'lucide-react';

import '../../Styles/VendorDashboard/vdbperformance.css';
import "../../Styles/VendorDashboard/global.css";

const VDBPerformance = () => {
    const suggestions = [
        { title: 'Add Food Photos', desc: 'Items with photos get 2x more orders on average.', icon: <Camera />, btn: 'Upload Photos', primary: true },
        { title: 'Create a Flash Deal', desc: 'Boost traffic during slow hours with a limited-time offer.', icon: <Tag />, btn: 'Create Deal' },
        { title: 'Reply to Reviews', desc: '3 new reviews are waiting for your response.', icon: <MessageSquare />, btn: 'Reply Now', type: 'review' },
        { title: 'Create a Flash Deal', desc: 'Boost traffic during slow hours with a limited-time offer.', icon: <Tag />, btn: 'Create Deal' },
    ];

    return (
        <div className="performance-page">


            <div className="section-header">
                <h2 className="section-title">Boost performance</h2>
            </div>

            <div className="dark-card">
                <span className="score-badge">Excellent</span>
                <div className="score-main">
                    <span className="score-number">92</span>
                    <span className="score-total">/100</span>
                </div>
                <p style={{ fontSize: '14px', opacity: 0.8 }}>Vendor Score</p>

                <div className="progress-container">
                    <div className="progress-bar">
                        <div className="progress-fill"></div>
                    </div>
                    <div className="progress-labels">
                        <span>Top 15% of vendors</span>
                        <span>+4 pts this week</span>
                    </div>
                </div>

                <div className="trophy-icon">
                    <Trophy size={32} />
                </div>
            </div>

            <div className="perf-notif">
                <div className="perf-notif-icon">
                    <GraphIcon size={24} />
                </div>
                <div>
                    <h3 style={{ fontSize: '16px', fontWeight: 700 }}>Great Week!</h3>
                    <p style={{ fontSize: '14px', color: '#666' }}>Your profile views are up <span style={{ color: '#FF7043', fontWeight: 700 }}>12%</span>.</p>
                </div>
            </div>

            <div className="section-header">
                <h2 className="section-title" style={{ fontSize: '18px' }}>Suggestions for You</h2>
                <a href="#" className="view-link" style={{ fontSize: '13px' }}>View All</a>
            </div>

            <div className="suggestions-grid">
                {suggestions.map((s, idx) => (
                    <div key={idx} className="suggestion-card" style={{ boxShadow: 'none', border: '1px solid #F1F1F1' }}>
                        <div className="suggestion-icon" style={{ backgroundColor: s.type === 'review' ? '#E8F5E9' : '#FFF3E0', color: s.type === 'review' ? '#4CAF50' : '#FF7043' }}>
                            {s.icon}
                        </div>
                        <div className="suggestion-info">
                            <h3 style={{ fontSize: '15px' }}>{s.title}</h3>
                            <p style={{ fontSize: '12px' }}>{s.desc}</p>
                            <button
                                className={s.primary ? "stat-btn btn-warning" : "outline-btn"}
                                style={{ width: 'auto', padding: '8px 40px', marginTop: '8px' }}
                            >
                                {s.btn}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const GraphIcon = ({ size }) => {
    const { TrendingUp } = require('lucide-react');
    return <TrendingUp size={size} />;
};

export default VDBPerformance;
