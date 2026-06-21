import { useState } from "react";
import calculatorImg from "../../assets/images/calculator.jpg";

const originCities = ["Dhaka", "Chittagong", "Sylhet", "Rajshahi", "Khulna", "Barisal"];
const destinations = [
    "Uttara, Dhaka (Inside City)",
    "Mirpur, Dhaka (Inside City)",
    "Dhanmondi, Dhaka (Inside City)",
    "Chittagong City",
    "Sylhet City",
    "Outside Dhaka",
];
const parcelTypes = ["Package", "Document", "Fragile", "Electronics"];
const deliveryTypes = [
    { label: "Standard (3-5 days)", baseCharge: 80 },
    { label: "Express (1-2 days)", baseCharge: 120 },
    { label: "Same Day", baseCharge: 200 },
];

export default function DeliveryChargeCalculator() {
    const [from, setFrom] = useState("Dhaka");
    const [parcelType, setParcelType] = useState("Package");
    const [destination, setDestination] = useState("Uttara, Dhaka (Inside City)");
    const [weight, setWeight] = useState("1.2");
    const [deliveryTypeIdx, setDeliveryTypeIdx] = useState(0);
    const [cod, setCod] = useState("1500");

    const baseCharge = deliveryTypes[deliveryTypeIdx].baseCharge;
    const codAmount = parseFloat(cod) || 0;
    const codFee = codAmount > 0 ? Math.round(codAmount * 0.01) : 0;
    const totalCharge = baseCharge + codFee;

    return (
        <section className="dcc-section">
            <div className="main-container">
                {/* Header */}
                <div className="dcc-header">
                    <h2 className="dcc-title">Delivery charge calculator</h2>
                    <p className="dcc-subtitle">Estimate your exact shipping cost before signing up</p>
                </div>

                {/* Main Card */}
                <div className="dcc-card">

                    {/* LEFT: Form */}
                    <div className="dcc-form-col">

                        {/* From (Origin City) */}
                        <div className="dcc-field-group">
                            <label className="dcc-label">From (Origin City)</label>
                            <div className="dcc-select-wrap">
                                <select className="dcc-select" value={from} onChange={e => setFrom(e.target.value)}>
                                    {originCities.map(c => <option key={c}>{c}</option>)}
                                </select>
                                <span className="dcc-chevron">&#8964;</span>
                            </div>
                        </div>

                        {/* Parcel type + To Destination */}
                        <div className="dcc-two-col">
                            <div className="dcc-field-group">
                                <label className="dcc-label">Parcel type</label>
                                <div className="dcc-select-wrap">
                                    <select className="dcc-select" value={parcelType} onChange={e => setParcelType(e.target.value)}>
                                        {parcelTypes.map(t => <option key={t}>{t}</option>)}
                                    </select>
                                    <span className="dcc-chevron">&#8964;</span>
                                </div>
                            </div>
                            <div className="dcc-field-group">
                                <label className="dcc-label">To (Destination)</label>
                                <div className="dcc-select-wrap">
                                    <select className="dcc-select" value={destination} onChange={e => setDestination(e.target.value)}>
                                        {destinations.map(d => <option key={d}>{d}</option>)}
                                    </select>
                                    <span className="dcc-chevron">&#8964;</span>
                                </div>
                            </div>
                        </div>

                        {/* Package Weight */}
                        <div className="dcc-field-group">
                            <label className="dcc-label">Package Weight (kg)</label>
                            <input
                                type="number"
                                className="dcc-input"
                                value={weight}
                                min="0.1"
                                step="0.1"
                                onChange={e => setWeight(e.target.value)}
                            />
                        </div>

                        {/* Delivery Type + COD */}
                        <div className="dcc-two-col">
                            <div className="dcc-field-group">
                                <label className="dcc-label">Delivery Type</label>
                                <div className="dcc-select-wrap">
                                    <select className="dcc-select" value={deliveryTypeIdx} onChange={e => setDeliveryTypeIdx(Number(e.target.value))}>
                                        {deliveryTypes.map((dt, i) => <option key={i} value={i}>{dt.label}</option>)}
                                    </select>
                                    <span className="dcc-chevron">&#8964;</span>
                                </div>
                            </div>
                            <div className="dcc-field-group">
                                <label className="dcc-label">COD Amount ($) - optional</label>
                                <input
                                    type="number"
                                    className="dcc-input"
                                    placeholder="1500"
                                    value={cod}
                                    onChange={e => setCod(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Estimated Charge */}
                        <div className="dcc-estimate">
                            <div className="dcc-estimate-info">
                                <span className="dcc-estimate-label">Estimated Charge</span>
                                <span className="dcc-estimate-breakdown">
                                    Delivery ${baseCharge} + COD charge + ${codFee} (1%)
                                </span>
                            </div>
                            <span className="dcc-estimate-total">${totalCharge}</span>
                        </div>

                    </div>

                    {/* RIGHT: Image */}
                    <div className="dcc-img-col">
                        <img src={calculatorImg} alt="Delivery charge calculator" className="dcc-img" />
                    </div>

                </div>
            </div>
        </section>
    );
}