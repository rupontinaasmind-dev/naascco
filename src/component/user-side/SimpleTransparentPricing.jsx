const plans = [
    {
        id: "starter",
        name: "Starter",
        price: "$500",
        period: "/per Month",
        tagline: "Ideal for growing transportation companies",
        btnLabel: "Choose Starter",
        btnClass: "stp-btn-outline",
        highlight: false,
        features: [
            "200 parcels",
            "Merchant mobile app",
            "WhatsApp alerts",
            "Basic reports",
            "Limited API",
        ],
    },
    {
        id: "professional",
        name: "Professional",
        price: "$2,000",
        period: "/per Month",
        tagline: "Ideal for growing transportation companies",
        btnLabel: "Go Pro Plan",
        btnClass: "stp-btn-primary",
        highlight: true,
        features: [
            "1,000 parcels",
            "Full API access",
            "Custom tracking page",
            "Webhooks",
            "Advanced reports",
            "Priority supports",
        ],
    },
    {
        id: "enterprise",
        name: "Enterprise",
        price: "$8,000",
        period: "/per Month",
        tagline: "Ideal for growing transportation companies",
        btnLabel: "Contact States",
        btnClass: "stp-btn-outline",
        highlight: false,
        features: [
            "Unlimited parcels",
            "Custom domain",
            "Dedicated manager",
            "SLA guarantee",
            "Volume discounts",
            "Custom integration",
        ],
    },
];

export default function SimpleTransparentPricing() {
    return (
        <section className="stp-section">
            <div className="main-container">
                <div className="stp-header">
                    <h2 className="stp-title">Simple, transparent pricing</h2>
                    <p className="stp-subtitle">
                        Choose the plan that fits your shipping volume. No hidden fees ever.
                    </p>
                </div>

                <div className="stp-grid">
                    {plans.map((plan) => (
                        <div
                            key={plan.id}
                            className={`stp-card ${plan.highlight ? "stp-card--highlight" : ""}`}
                        >
                            <p className="stp-plan-name">{plan.name}</p>

                            <div className="stp-price-row">
                                <span className={`stp-price ${plan.highlight ? "stp-price--blue" : ""}`}>
                                    {plan.price}
                                </span>
                                <span className="stp-period">{plan.period}</span>
                            </div>

                            <p className="stp-tagline">{plan.tagline}</p>

                            <button className={`stp-btn ${plan.btnClass}`}>
                                {plan.btnLabel}
                            </button>

                            <hr className="stp-divider" />

                            <ul className="stp-features">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="stp-feature-item">
                                        <span className="stp-check">✓</span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
