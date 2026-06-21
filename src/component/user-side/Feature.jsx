import React from 'react';
import business1 from '../../assets/images/business1.png';
import business2 from '../../assets/images/business2.png';
import business3 from '../../assets/images/business3.png';
import business4 from '../../assets/images/business4.png';
import business5 from '../../assets/images/business5.png';
import business6 from '../../assets/images/business6.png';

export default function Feature() {
    const features = [
        {
            id: 1,
            icon: business1,
            title: "Live GPS Tracking",
            text: "Real-time order tracking with updates every 5-10 seconds."
        },
        {
            id: 2,
            icon: business2,
            title: "COD Management",
            text: "COD collection, real-time tracking, and 24-hour withdrawals."
        },
        {
            id: 3,
            icon: business3,
            title: "WhatsApp + SMS Alerts",
            text: "Real-time updates via WhatsApp, SMS & email for every status change."
        },
        {
            id: 4,
            icon: business4,
            title: "AI Route Optimization",
            text: "AI optimizes routes per rider, cutting delivery time by up to 30%."
        },
        {
            id: 5,
            icon: business5,
            title: "Bulk Import",
            text: "Bulk upload orders via CSV/Excel with error-free validation."
        },
        {
            id: 6,
            icon: business6,
            title: "35 Cities Coverage",
            text: "Deliver across 35+ cities. Same-day in Dhaka."
        }
    ];

    return (
        <section className="bg-[#F8FAFC] py-20 md:py-24">
            <div className="main-container">
                {/* Header Section */}
                <div className="text-center mb-16">
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#FF9D28]"></div>
                        <span className="text-[#FF9D28] font-bold text-sm tracking-wider uppercase">FEATURES</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl lg:text-[44px] font-bold text-[#2A2A2A] tracking-tight mb-5">
                        Everything your business needs
                    </h2>
                    <p className="text-[#64748B] text-[15px] md:text-base max-w-3xl mx-auto font-medium leading-relaxed">
                        Streamline your online business with tools tailored for Bangladesh's logistics, payments, and customer behavior.
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {features.map((feature) => (
                        <div
                            key={feature.id}
                            className="bg-white rounded-[28px] p-8 md:p-10 text-center border border-gray-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300"
                        >
                            <div className="w-[84px] h-[84px] mx-auto rounded-full bg-[#F4F9FF] flex items-center justify-center mb-6 border border-[#E7E8E9]">
                                <img
                                    src={feature.icon}
                                    alt={feature.title}
                                    className="w-11 h-11 object-contain"
                                />
                            </div>
                            <h3 className="text-[20px] font-bold text-[#2A2A2A] mb-3">
                                {feature.title}
                            </h3>
                            <p className="text-[#64748B] text-[15px] leading-relaxed font-medium px-2">
                                {feature.text}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}