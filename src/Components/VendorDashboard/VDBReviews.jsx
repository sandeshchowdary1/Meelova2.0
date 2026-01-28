import React from 'react';
import { Star, MessageSquare } from 'lucide-react';

import '../../Styles/VendorDashboard/vdbreviews.css';
import "../../Styles/VendorDashboard/global.css";

const VDBReviews = () => {
    const reviews = [
        { id: 1, name: 'Sarah Miller', date: '2 days ago', rating: 5, text: 'The DJ was absolutely amazing! Kept the energy high all night. Highly recommend for any wedding.' },
        { id: 2, name: 'James Kim', date: '1 week ago', rating: 4, text: 'Great photography service. Photos came out clear and beautiful. Just wished the turnaround was a bit faster.' },
        { id: 3, name: 'Elena Rodriguez', date: '2 weeks ago', rating: 5, text: 'Absolutely stunning decor! Transformed our venue completely. Thank you Meelova team!' },
        { id: 4, name: 'Elena Rodriguez', date: '2 weeks ago', rating: 5, text: 'Absolutely stunning decor! Transformed our venue completely. Thank you Meelova team!' },
        { id: 5, name: 'Elena Rodriguez', date: '2 weeks ago', rating: 5, text: 'Absolutely stunning decor! Transformed our venue completely. Thank you Meelova team!' },
        { id: 6, name: 'Elena Rodriguez', date: '2 weeks ago', rating: 5, text: 'Absolutely stunning decor! Transformed our venue completely. Thank you Meelova team!' },
    ];

    return (
        <div>


            <div className="review-score-box">
                <h2 style={{ fontSize: '24px', fontWeight: 700 }}>Reviews</h2>
                <div className="review-score-main">4.8</div>
                <div className="stars">
                    {[...Array(5)].map((_, i) => (
                        <Star key={i} size={24} fill={i < 4 ? "#FFD700" : "none"} stroke="#FFD700" />
                    ))}
                </div>
                <p style={{ color: 'var(--text-gray)', fontSize: '14px' }}>Based on 124 reviews</p>
            </div>

            <div className="reviews-grid">
                {reviews.map((rev) => (
                    <div key={rev.id} className="review-card">
                        <div className="review-author">
                            <div className="author-img"></div>
                            <div>
                                <h4 style={{ fontSize: '14px' }}>{rev.name}</h4>
                                <p style={{ fontSize: '12px', color: 'var(--text-light)' }}>{rev.date}</p>
                            </div>
                            <div style={{ marginLeft: 'auto', display: 'flex' }}>
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={12} fill={i < rev.rating ? "#FFD700" : "none"} stroke="#FFD700" />
                                ))}
                            </div>
                        </div>
                        <p style={{ fontSize: '13px', color: 'var(--text-gray)', lineHeight: '1.5' }}>{rev.text}</p>
                        <button className="reply-btn">
                            <MessageSquare size={14} />
                            Reply
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default VDBReviews;
