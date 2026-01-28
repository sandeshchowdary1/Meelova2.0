import React from 'react';
import { ChevronDown, TrendingUp, Sun, Briefcase } from 'lucide-react';

import '../../Styles/VendorDashboard/vdbanalytics.css';
import "../../Styles/VendorDashboard/global.css";

const VDBAnalytics = () => {
    return (
        <div>


            <div className="section-header">
                <h2 className="section-title">Analytics</h2>
                <div style={{ background: '#F4F4F4', padding: '6px 12px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: 8, fontSize: '13px', cursor: 'pointer' }}>
                    This Month <ChevronDown size={14} />
                </div>
            </div>

            <div className="analytics-grid">
                <div className="analytics-card">
                    <p style={{ color: 'var(--text-light)', marginBottom: '8px' }}>Total Earnings</p>
                    <h2 style={{ fontSize: '36px', fontWeight: 800, marginBottom: '16px' }}>$14,250</h2>
                    <div style={{ color: '#4CAF50', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, fontWeight: 700 }}>
                        <TrendingUp size={16} /> 12.5%
                    </div>
                </div>
                <div className="analytics-card">
                    <p style={{ color: 'var(--text-light)', marginBottom: '8px' }}>Total Bookings</p>
                    <h2 style={{ fontSize: '36px', fontWeight: 800, marginBottom: '16px' }}>56</h2>
                    <div style={{ color: '#4CAF50', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, fontWeight: 700 }}>
                        <TrendingUp size={16} /> 8.2%
                    </div>
                </div>
            </div>

            <div className="chart-section">
                <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '32px' }}>Monthly Revenue</h3>
                <div className="revenue-chart">
                    <div className="chart-bar" style={{ height: '40%' }}></div>
                    <div className="chart-bar" style={{ height: '60%' }}></div>
                    <div className="chart-bar" style={{ height: '30%' }}></div>
                    <div className="chart-bar" style={{ height: '90%' }}></div>
                    <div className="chart-bar" style={{ height: '50%' }}></div>
                    <div className="chart-bar" style={{ height: '70%', background: '#FF7043' }}></div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', color: 'var(--text-light)', fontSize: '14px' }}>
                    <span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span style={{ color: '#FF7043', fontWeight: 700 }}>Dec</span>
                </div>
            </div>

            <div className="section-header">
                <h2 className="section-title" style={{ fontSize: '18px' }}>AI Insights</h2>
            </div>

            <div className="suggestions-grid">
                <div className="suggestion-card" style={{ border: 'none', boxShadow: 'none', background: '#FFF5F1' }}>
                    <div className="suggestion-icon" style={{ background: '#FFE0D3' }}>
                        <Sun size={24} />
                    </div>
                    <div>
                        <h4 style={{ fontSize: '15px', fontWeight: 700 }}>Seasonality Alert</h4>
                        <p style={{ fontSize: '13px', color: 'var(--text-gray)' }}>You get more bookings in December</p>
                    </div>
                </div>
                <div className="suggestion-card" style={{ border: 'none', boxShadow: 'none', background: '#F5F5F5' }}>
                    <div className="suggestion-icon" style={{ background: '#E0E0E0' }}>
                        <Briefcase size={24} />
                    </div>
                    <div>
                        <h4 style={{ fontSize: '15px', fontWeight: 700 }}>Top Performer</h4>
                        <p style={{ fontSize: '13px', color: 'var(--text-gray)' }}>Clients like DJ package most</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VDBAnalytics;
