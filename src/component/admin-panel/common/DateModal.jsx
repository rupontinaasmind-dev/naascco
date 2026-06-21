import React, { useState, useEffect } from 'react';

export default function DateModal({ isOpen, onClose, onApply }) {
    const [fromDate, setFromDate] = useState('');
    const [fromTime, setFromTime] = useState('');
    const [toDate, setToDate] = useState('');
    const [toTime, setToTime] = useState('');

    useEffect(() => {
        if (isOpen) {
            const now = new Date();
            const today = now.toISOString().split('T')[0];
            const startTime = "00:00";
            const endTime = now.toTimeString().split(' ')[0].substring(0, 5);

            setFromDate(today);
            setFromTime(startTime);
            setToDate(today);
            setToTime(endTime);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onApply({
            fromDateStr: fromDate,
            fromTimeStr: fromTime,
            toDateStr: toDate,
            toTimeStr: toTime,
        });
    };

    return (
        <div id="date-modal" className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/50 transition-opacity" onClick={(e) => {
            if (e.target.id === 'date-modal') onClose();
        }}>
            <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl relative z-10 animate-[fadeIn_0.3s_ease-out]">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-[#111827]">Pick Date & Time</h2>
                    <button id="close-date-modal" type="button" onClick={onClose} className="text-[#64748B] hover:text-[#0F172A] transition-colors">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>

                <form id="date-time-form" onSubmit={handleSubmit} className="space-y-6">
                    {/* From Section */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-[#64748B] uppercase tracking-wider">From</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-[#1E293B] mb-1">Date</label>
                                <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} required className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#003EB7] focus:border-transparent text-[#64748B]" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#1E293B] mb-1">Time</label>
                                <input type="time" value={fromTime} onChange={(e) => setFromTime(e.target.value)} required className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#003EB7] focus:border-transparent text-[#64748B]" />
                            </div>
                        </div>
                    </div>

                    {/* To Section */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-[#64748B] uppercase tracking-wider">To</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-[#1E293B] mb-1">Date</label>
                                <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} required className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#003EB7] focus:border-transparent text-[#64748B]" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#1E293B] mb-1">Time</label>
                                <input type="time" value={toTime} onChange={(e) => setToTime(e.target.value)} required className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#003EB7] focus:border-transparent text-[#64748B]" />
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-3 pt-4 border-t border-[#F1F5F9]">
                        <button type="button" id="cancel-date-modal" onClick={onClose} className="flex-1 px-4 py-2.5 border border-[#E2E8F0] text-[#64748B] font-medium rounded-lg hover:bg-[#F8FAFC] transition-colors">
                            Cancel
                        </button>
                        <button type="submit" className="flex-1 px-4 py-2.5 bg-[#003EB7] text-white font-medium rounded-lg hover:bg-[#002D87] transition-colors shadow-sm">
                            Apply Filter
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
