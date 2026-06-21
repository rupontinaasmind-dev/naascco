import { useState } from "react";
import ModeratorRegistration from "./ModeratorRegistration";

export default function AddNewModerator({ onBack }) {
    const [showRegisterModal, setShowRegisterModal] = useState(false);
    return (
        <>
            {/* Add moderator */}
            {
                showRegisterModal && (
                    <ModeratorRegistration onBack={() => setShowRegisterModal(false)} />
                )
            }
            <div className="dashboard-container" id="add-moderator">
                <div className="mb-6">
                    <button onClick={onBack} type="button" className="flex items-center gap-2 text-[#6B7280] hover:text-[#003EB7] transition-colors font-semibold text-sm">
                        <i className="fas fa-arrow-left" /> Back to Moderator List
                    </button>
                </div>
                <div className="dashboard-header flex justify-between items-end mb-8">
                    <div className="header-left-content">
                        <h1 className="text-[32px] font-bold mb-2 text-[#111827]">New Moderator</h1>
                        <p className="text-[15px] text-[#6B7280] font-medium">Moderator must be registered before adding
                            on your panel.</p>
                    </div>
                    <button type="button" onClick={() => setShowRegisterModal(true)} id="open-register-modal" className="flex items-center gap-2 export-btn bg-[#003EB7] text-white border-none px-8 py-3 rounded-full font-semibold text-sm cursor-pointer hover:bg-[#002D87] transition-all shadow-sm">Register
                        here</button>
                </div>
                {/* add moderator  */}
                <div className="bg-white rounded-[24px] p-8 md:p-10 border border-[#F1F5F9] max-w-[540px]">
                    <form id="add-moderator-form">
                        <div className="modal-form-group mb-8">
                            <label className="text-[#111827] font-bold text-sm mb-3 block">Email</label>
                            <input type="email" placeholder="Type email" className="pricing-input w-full border-[#E2E8F0] rounded-xl px-5 py-3.5 outline-none focus:border-[#003EB7] transition-all" />
                        </div>
                        <button type="submit" className="bg-[#003EB7] text-white w-full md:w-auto px-10 py-3.5 rounded-full font-bold text-sm hover:bg-[#002D87] transition-all shadow-lg shadow-blue-100">
                            Add
                        </button>
                    </form>
                </div>
            </div>

        </>
    );
}


