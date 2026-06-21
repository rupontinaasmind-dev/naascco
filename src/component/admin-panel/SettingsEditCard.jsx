import React, { useState, useEffect } from 'react';

export default function SettingsEditCard({ fieldData, onBack }) {
    const [newValue, setNewValue] = useState('');

    useEffect(() => {
        setNewValue('');
    }, [fieldData]);

    if (!fieldData) return null;

    const { label, value } = fieldData;

    return (
        <div id="settings-edit-card"
            className="bg-white rounded-[20px] shadow-[0_4px_20px_rgba(0,0,0,0.05)] p-10 w-full max-w-[550px]">
            <div className="mb-10">
                <h2 id="edit-card-title" className="text-[28px] font-bold text-[#1E293B] mb-10">Change {label}
                </h2>

                <div className="space-y-8">
                    <div>
                        <label id="label-current"
                            className="block text-[13px] font-bold text-[#64748B] mb-3 uppercase tracking-wider">Current {label}</label>
                        <input type="text" id="input-current" readOnly
                            className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-5 py-4 text-[#1E293B] font-medium outline-none cursor-not-allowed"
                            value={value} />
                    </div>

                    <div>
                        <label id="label-new"
                            className="block text-[13px] font-bold text-[#64748B] mb-3 uppercase tracking-wider">New {label}</label>
                        <input type="text" id="input-new" placeholder={`Enter new ${label.toLowerCase()}`}
                            value={newValue}
                            onChange={(e) => setNewValue(e.target.value)}
                            className="w-full bg-white border border-[#E2E8F0] rounded-xl px-5 py-4 text-[#1E293B] font-medium outline-none focus:border-[#003EB7] focus:ring-4 focus:ring-blue-50 transition-all" />
                    </div>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 mt-10">
                <button id="btn-cancel"
                    className="w-full sm:flex-1 border-2 border-[#003EB7] text-[#003EB7] rounded-full py-4 font-bold hover:bg-blue-50 transition-all">View
                    Change History</button>
                <button id="btn-submit"
                    className="w-full sm:flex-1 bg-[#003EB7] text-white rounded-full py-4 font-bold hover:bg-[#002D87] transition-all shadow-lg shadow-blue-200">
                    {label === 'Primary Number' || label === 'Contact Number' ? 'Send OTP to current phone' : `Update ${label}`}
                </button>
            </div>

            <button id="btn-back" onClick={onBack}
                className="mt-8 text-sm font-semibold text-[#64748B] hover:text-[#003EB7] transition-all flex items-center gap-2 group">
                <i className="fas fa-arrow-left group-hover:-translate-x-1 transition-transform"></i> Back to
                Settings
            </button>
        </div>
    );
}