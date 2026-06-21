import { useEffect } from "react";

export default function ModeratorRegistration({ onBack }) {
    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "";
        };
    }, []);

    const handleBackdropClick = (e) => {
        if (e.target.id === "register-modal") {
            onBack();
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Moderator registered successfully!');
        onBack();
    };

    return (
        <>
            {/* <!-- Registration Modal --> */}
            <div id="register-modal" className="modal-backdrop active" style={{ display: 'flex' }} onClick={handleBackdropClick}>
                <div className="modal-container max-w-[540px]">
                    <div className="modal-header border-none pb-0 flex justify-between items-center">
                        <h2 className="text-[28px] font-bold text-[#111827]">Add Moderators</h2>
                        <button onClick={onBack} type="button" className="text-[#64748B] hover:text-[#EF4444] transition-colors">
                            <i className="fas fa-times text-xl"></i>
                        </button>
                    </div>

                    <form id="moderator-register-form" className="mt-8" onSubmit={handleSubmit}>
                        <div className="modal-form-group mb-6">
                            <label className="text-[#111827] font-bold text-sm mb-3 block">Name</label>
                            <input type="text" placeholder="Type email here"
                                className="pricing-input w-full border-[#E2E8F0] rounded-xl px-5 py-4 outline-none focus:border-[#003EB7] transition-all text-sm" />
                        </div>

                        <div className="modal-form-group mb-6">
                            <label className="text-[#111827] font-bold text-sm mb-3 block">Email</label>
                            <input type="text" placeholder="Type email"
                                className="pricing-input w-full border-[#E2E8F0] rounded-xl px-5 py-4 outline-none focus:border-[#003EB7] transition-all text-sm" />
                        </div>

                        <div className="modal-form-group mb-6">
                            <label className="text-[#111827] font-bold text-sm mb-3 block">Phone</label>
                            <input type="text" placeholder="Add phone number"
                                className="pricing-input w-full border-[#E2E8F0] rounded-xl px-5 py-4 outline-none focus:border-[#003EB7] transition-all text-sm" />
                        </div>

                        <div className="modal-form-group mb-8">
                            <label className="text-[#111827] font-bold text-sm mb-3 block">Address</label>
                            <input type="text" placeholder="Type address here"
                                className="pricing-input w-full border-[#E2E8F0] rounded-xl px-5 py-4 outline-none focus:border-[#003EB7] transition-all text-sm" />
                        </div>

                        <div className="flex items-center gap-4">
                            <button type="submit"
                                className="bg-[#003EB7] text-white px-10 py-4 rounded-full font-bold text-sm hover:bg-[#002D87] transition-all flex-1 shadow-lg shadow-blue-100">
                                Save
                            </button>
                            {/* <!-- <button type="button" id="close-register-modal"
                        class="border border-[#003EB7] text-[#003EB7] px-10 py-4 rounded-full font-bold text-sm hover:bg-blue-50 transition-all flex-1">
                        Send Request
                    </button> --> */}
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}