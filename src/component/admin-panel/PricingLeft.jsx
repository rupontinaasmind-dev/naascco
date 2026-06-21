export default function PricingLeft() {
    return (
        <>
            {/* Left Side: Calculator */}
            <div className="pricing-calculator-card">
                <form id="pricing-form">
                    <div className="pricing-form-group">
                        <label>From</label>
                        <div className="pricing-select-wrapper">
                            <select className="pricing-select">
                                <option>Dhaka City</option>
                                <option>Chittagong</option>
                                <option>Sylhet</option>
                            </select>
                        </div>
                    </div>
                    <div className="pricing-form-group">
                        <label>Destination</label>
                        <div className="pricing-select-wrapper">
                            <select className="pricing-select">
                                <option>Dhaka City</option>
                                <option>Chittagong</option>
                                <option>Sylhet</option>
                            </select>
                        </div>
                    </div>
                    <div className="pricing-form-group">
                        <label>Parcel Category</label>
                        <div className="pricing-select-wrapper">
                            <select className="pricing-select">
                                <option>Regular</option>
                                <option>Fragile</option>
                                <option>Liquid</option>
                            </select>
                        </div>
                    </div>
                    <div className="pricing-form-group">
                        <label>Delivery Type</label>
                        <div className="pricing-select-wrapper">
                            <select className="pricing-select">
                                <option>Regular</option>
                                <option>Express</option>
                            </select>
                        </div>
                    </div>
                    <div className="pricing-form-group">
                        <label>Weight (KG)</label>
                        <input type="number" className="pricing-input" defaultValue={15} />
                    </div>
                    <button type="button" className="pricing-result-btn">
                        450 BDT
                    </button>
                </form>
            </div>
        </>
    );
}
