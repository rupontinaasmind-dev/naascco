import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const trackingSteps = [
    { label: 'Created', status: 'completed' },
    { label: 'Picked up', status: 'completed' },
    { label: 'At branch', status: 'completed' },
    { label: 'Delivering', status: 'active' },
    { label: 'Delivered', status: 'pending' }
];

export default function TrackingIdView() {
    return (
        <section className="tiv-section">
            <div className="main-container">
                <div className="tiv-card">
                    {/* Header */}
                    <div className="tiv-header">
                        <span className="tiv-label">Tracking ID</span>
                        <div className="tiv-id-row">
                            <h3 className="tiv-id-text">SC-2026-124891</h3>
                            <span className="tiv-badge-orange">Out for Delivery</span>
                        </div>
                    </div>

                    {/* Stepper */}
                    <div className="tiv-stepper">
                        {trackingSteps.map((step, index) => (
                            <div key={index} className={`tiv-step tiv-step-${step.status}`}>
                                <div className="tiv-step-circle">{index + 1}</div>
                                <span className="tiv-step-label">{step.label}</span>
                            </div>
                        ))}
                    </div>

                    {/* Sender & Recipient */}
                    <div className="tiv-info-row">
                        <div className="tiv-info-col">
                            <span className="tiv-label">Sender</span>
                            <h4 className="tiv-name">TrendyBD Fashion House</h4>
                            <span className="tiv-address">Bashundhara City , Dhaka</span>
                        </div>
                        <div className="tiv-info-col tiv-info-right">
                            <span className="tiv-label">Recipient</span>
                            <h4 className="tiv-name">Nusrat j.</h4>
                            <span className="tiv-address">Sector 3 Uttara, Dhaka</span>
                        </div>
                    </div>

                    {/* AI Estimate */}
                    <div className="tiv-ai-box">
                        <div className="tiv-ai-col">
                            <span className="tiv-ai-label">AI Estimated Arrival</span>
                            <span className="tiv-ai-value">Today, 3:30 - 5:00 PM</span>
                        </div>
                        <div className="tiv-ai-col tiv-ai-right">
                            <span className="tiv-ai-label">Delivery Rider</span>
                            <span className="tiv-ai-value">
                                Sohel Islam - 4.5 
                                <svg className="tiv-star" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                                </svg>
                            </span>
                        </div>
                    </div>

                    {/* Map */}
                    <div className="tiv-map-container">
                        <MapContainer center={[19.42938885, -99.16275725]} zoom={14} scrollWheelZoom={false} zoomControl={false} attributionControl={false} style={{ height: '100%', width: '100%', zIndex: 1 }}>
                            <TileLayer
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />
                            <Marker position={[19.42938885, -99.16275725]}>
                                <Popup>
                                    Live Rider Location
                                </Popup>
                            </Marker>
                        </MapContainer>
                        <div className="tiv-map-overlay" style={{ zIndex: 1000 }}>
                            Live Rider Location
                        </div>
                    </div>

                    {/* Notification */}
                    <div className="tiv-notify-section">
                        <h4 className="tiv-notify-title">Get notified on delivery</h4>
                        <div className="tiv-notify-form">
                            <input 
                                type="text" 
                                className="tiv-notify-input" 
                                placeholder="Your phone or email" 
                            />
                            <div className="tiv-notify-select-wrap">
                                <select className="tiv-notify-select">
                                    <option>WhatsApp</option>
                                    <option>Email</option>
                                    <option>SMS</option>
                                </select>
                                <span className="tiv-notify-chevron">&#8964;</span>
                            </div>
                            <button className="tiv-notify-btn">Notify me</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}