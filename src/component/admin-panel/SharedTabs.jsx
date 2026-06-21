import React from 'react';

export default function SharedTabs({ tabs, activeTab, onChange }) {
    return (
        <div className="bg-white rounded-xl md:rounded-2xl p-2 mb-8 flex gap-2 border border-[#F1F5F9] shadow-sm overflow-x-auto hide-scrollbar">
            {tabs.map(tab => (
                <button
                    key={tab.id}
                    onClick={() => onChange(tab.id)}
                    className={`flex-shrink-0 flex-1 min-w-[130px] text-center py-3.5 px-6 rounded-xl font-bold text-sm transition-all whitespace-nowrap ${activeTab === tab.id
                            ? "bg-[#003EB7] text-white shadow-md shadow-blue-100"
                            : "text-[#64748B] hover:bg-slate-50"
                        }`}
                >
                    {tab.label}
                </button>
            ))}
        </div>
    );
}
