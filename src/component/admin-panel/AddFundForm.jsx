export default function AddFundForm() {
    return (
        <>
            {/* Add Fund */}
            <div className="dashboard-container">
                <div className="dashboard-header flex justify-between items-end mb-8">
                    <div className="header-left-content">
                        <h1 className="text-[32px] font-bold mb-2 text-[#111827]">Add Fund</h1>
                    </div>
                </div>
                {/* add moderator  */}
                <div className="bg-white rounded-[24px] p-8 md:p-10 border border-[#F1F5F9] max-w-[540px]">
                    <form id="add-moderator-form">
                        <div className="modal-form-group mb-8">
                            <label className="text-[#111827] text-[16px] font-bold mb-3">Choose Amount</label>
                            <input type="number" min="0" onKeyDown={(e) => { if (e.key === '-' || e.key === 'e') e.preventDefault(); }} placeholder="Enter the amount" className="pricing-input w-full border-[#E2E8F0] rounded-xl px-5 py-3.5 outline-none focus:border-[#003EB7] transition-all" />
                        </div>
                        <button type="submit" className="bg-[#003EB7] text-white w-full md:w-auto px-10 py-3.5 rounded-full font-bold text-sm hover:bg-[#002D87] transition-all shadow-lg shadow-blue-100">
                            Submit
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
}