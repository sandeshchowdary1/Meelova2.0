import React from 'react';
import { Phone, MoreVertical, Download, Paperclip, ImageIcon, Smile, Send, Bot } from 'lucide-react';
import '../../Styles/VendorDashboard/vdbmessages.css';
import "../../Styles/VendorDashboard/global.css";

const VDBMessages = () => {
    const contacts = [
        { id: 1, name: 'Marcus Johnson', sub: 'Wedding Reception - June 15th', time: '2m', active: true, unread: true },
        { id: 2, name: "Sarah's Catering Co.", sub: 'Contract revision needed...', time: '1h', unread: false },
        { id: 3, name: 'David Chen', sub: 'Corporate Event - July 20th', time: '3h', status: 'confirmed' },
        { id: 4, name: 'Elite Sound Systems', sub: 'Stage plot approved', time: '1d' },
    ];

    return (
        <div className="inbox-container">
            <div className="inbox-left">
                <div className="search-box">
                    <div style={{ color: '#FF5C35', fontWeight: 800, fontSize: '18px', marginBottom: '16px' }}>Meelova</div>
                    <input type="text" className="search-input" placeholder="Search conversations..." />
                </div>

                <div style={{ display: 'flex', borderBottom: '1px solid #eee' }}>
                    <div style={{ flex: 1, textAlign: 'center', padding: '12px', color: '#FF5C35', fontWeight: 700, borderBottom: '2px solid #FF5C35' }}>All</div>
                    <div style={{ flex: 1, textAlign: 'center', padding: '12px', color: '#999' }}>Clients</div>
                </div>

                <div style={{ flex: 1, overflowY: 'auto' }}>
                    {contacts.map((c) => (
                        <div key={c.id} style={{ padding: '16px', display: 'flex', gap: 12, borderBottom: '1px solid #f9f9f9', background: c.active ? '#FFF5F1' : 'white', cursor: 'pointer', position: 'relative' }}>
                            <div style={{ width: 44, height: 44, borderRadius: '50%', background: '#ccc' }}></div>
                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                                    <span style={{ fontWeight: 700, fontSize: '14px' }}>{c.name}</span>
                                    <span style={{ fontSize: '12px', color: '#999' }}>{c.time}</span>
                                </div>
                                <div style={{ fontSize: '12px', color: '#666', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.sub}</div>
                            </div>
                            {c.active && <div style={{ position: 'absolute', right: 16, bottom: 16, width: 8, height: 8, background: '#4CAF50', borderRadius: '50%' }}></div>}
                        </div>
                    ))}
                </div>

                <button style={{ margin: '16px', background: '#FF5C35', color: 'white', border: 'none', padding: '12px', borderRadius: '12px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                    <Bot size={18} />
                    AI Assistant
                </button>
            </div>

            <div className="inbox-right">
                <div className="chat-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#ccc' }}></div>
                        <div>
                            <div style={{ fontWeight: 700 }}>Marcus Johnson</div>
                            <div style={{ fontSize: '12px', color: '#4CAF50' }}>Online <span style={{ color: '#999' }}>• Wedding Reception</span></div>
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: 20, color: '#666' }}>
                        <Phone size={20} />
                        <MoreVertical size={20} />
                    </div>
                </div>

                <div className="chat-messages">
                    <div style={{ textAlign: 'center', margin: '20px 0' }}>
                        <span style={{ fontSize: '12px', color: '#999', background: '#eee', padding: '4px 12px', borderRadius: '20px' }}>Today</span>
                    </div>

                    <div className="msg-bubble msg-left">
                        Hi I'm looking to book your venue for my wedding reception on June 15th. We're expecting about 150 guests. Could you send me your package details and availability?
                    </div>

                    <div className="msg-bubble msg-right">
                        Hello Marcus! Congratulations on your upcoming wedding! 🎉 June 15th is available. I'll send you our premium wedding package details right now.
                    </div>

                    <div style={{ background: 'white', padding: '12px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: 12, maxWidth: '300px', margin: '16px 0', border: '1px solid #eee' }}>
                        <div style={{ padding: '8px', background: '#FFE0E0', borderRadius: '8px', color: '#F44336' }}>📄</div>
                        <div style={{ flex: 1 }}>
                            <div style={{ fontSize: '13px', fontWeight: 700 }}>Wedding Package Details.pdf</div>
                            <div style={{ fontSize: '11px', color: '#999' }}>2.4 MB • Contract & Pricing</div>
                        </div>
                        <Download size={16} color="#FF5C35" />
                    </div>

                    <div style={{ background: '#F0F4FF', padding: '16px', borderRadius: '12px', border: '1px solid #D0E0FF', margin: '20px 0' }}>
                        <div style={{ display: 'flex', gap: 8, color: '#3F51B5', marginBottom: 8, alignItems: 'center', fontSize: '13px' }}>
                            <Bot size={16} /> AI Assistant <span style={{ background: '#fff', padding: '2px 6px', borderRadius: '4px', fontSize: '10px' }}>Suggestion</span>
                        </div>
                        <div style={{ fontSize: '13px', color: '#333' }}>
                            I noticed this is a wedding booking. Here are some recommended contract clauses for wedding events:
                            <ul style={{ paddingLeft: '20px', marginTop: '8px' }}>
                                <li>Weather contingency plan for outdoor ceremonies</li>
                                <li>Final guest count deadline (72 hours prior)</li>
                                <li>Vendor coordination timeline</li>
                            </ul>
                            <a href="#" style={{ color: '#3F51B5', fontSize: '12px', display: 'block', marginTop: '8px' }}>Add these clauses to contract →</a>
                        </div>
                    </div>
                </div>

                <div className="chat-input-area">
                    <div style={{ display: 'flex', gap: 12, marginBottom: '12px' }}>
                        <span style={{ fontSize: '11px', background: '#E0EEFF', color: '#2196F3', padding: '4px 12px', borderRadius: '12px' }}>Send Invoice</span>
                        <span style={{ fontSize: '11px', background: '#E8F5E9', color: '#4CAF50', padding: '4px 12px', borderRadius: '12px' }}>Request Deposit</span>
                        <span style={{ fontSize: '11px', background: '#F3E5F5', color: '#9C27B0', padding: '4px 12px', borderRadius: '12px' }}>Send Contract</span>
                        <span style={{ fontSize: '11px', background: '#FFF3E0', color: '#FF9800', padding: '4px 12px', borderRadius: '12px' }}>Schedule Meeting</span>
                    </div>
                    <div className="chat-input-row">
                        <input type="text" style={{ flex: 1, border: 'none', background: 'transparent', outline: 'none' }} placeholder="Type your message..." />
                        <div style={{ display: 'flex', gap: 12, color: '#999' }}>
                            <Paperclip size={18} />
                            <ImageIcon size={18} />
                            <Smile size={18} />
                        </div>
                        <button style={{ background: '#FF5C35', color: 'white', border: 'none', width: 40, height: 40, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Send size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VDBMessages;
