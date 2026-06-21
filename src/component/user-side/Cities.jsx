import React from 'react';

const dropdownData = [
    {
        id: 'area',
        label: 'Area',
        defaultOption: 'Enter your area',
        options: [
            { value: 'gulshan', label: 'Gulshan' },
            { value: 'banani', label: 'Banani' },
            { value: 'dhanmondi', label: 'Dhanmondi' }
        ]
    },
    {
        id: 'city',
        label: 'City',
        defaultOption: 'Enter your city',
        options: [
            { value: 'dhaka', label: 'Dhaka' },
            { value: 'chittagong', label: 'Chittagong' },
            { value: 'sylhet', label: 'Sylhet' }
        ]
    }
];

export default function Cities() {
    return (
        <section className="bg-[#F9FAFB] pt-16 md:pt-24 pb-12">
            <div className="main-container max-w-[800px] mx-auto text-center px-4">
                <h2 className="text-[32px] md:text-[42px] font-bold text-[#2A2A2A] mb-4">
                    Delivering across 35 cities
                </h2>
                <p className="text-[15px] md:text-[16px] text-[#848484] mb-12">
                    From Teknaf to Tetulia - if you can sell there, we can deliver there. Express same-day inside Dhaka
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-[600px] mx-auto">
                    {dropdownData.map((item) => (
                        <div key={item.id} className="w-full sm:w-1/2 flex flex-col items-start gap-2 relative">
                            <label className="text-[14px] font-bold text-[#2A2A2A]">{item.label}</label>
                            <select className="w-full px-4 py-3.5 rounded-lg border border-gray-200 focus:outline-none focus:border-[#0047A6] focus:ring-1 focus:ring-[#0047A6] transition-all text-sm text-[#848484] appearance-none bg-white shadow-sm">
                                <option value="">{item.defaultOption}</option>
                                {item.options.map((opt) => (
                                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                                ))}
                            </select>
                            <svg className="w-4 h-4 absolute right-4 top-[42px] text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                            </svg>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}