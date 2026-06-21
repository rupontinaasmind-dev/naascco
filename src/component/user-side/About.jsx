import React from 'react';
// Using placeholders for the main image and icons. Replace with actual asset paths.
import mainImage from "../../assets/images/about.png"; // Placeholder
import icon1 from "../../assets/images/about-spic1.png"; // Placeholder
import icon2 from "../../assets/images/about-spic2.png"; // Placeholder
import icon3 from "../../assets/images/about-spic3.png"; // Placeholder
import icon4 from "../../assets/images/about-spic4.png"; // Placeholder

const stats = [
    {
        id: 1,
        icon: icon1, // replace with actual parcel icon
        value: "50,k+",
        label: "Parcels delivered",
        bgColor: "bg-orange-50"
    },
    {
        id: 2,
        icon: icon2, // replace with actual clock/timer icon
        value: "98.2%",
        label: "On-time rate",
        bgColor: "bg-pink-50"
    },
    {
        id: 3,
        icon: icon3, // replace with actual shop/merchant icon
        value: "1.5K+",
        label: "Active merchants",
        bgColor: "bg-blue-50"
    },
    {
        id: 4,
        icon: icon4, // replace with actual map icon
        value: "35",
        label: "Cities covered",
        bgColor: "bg-green-50"
    }
];

export default function About() {
    return (
        <section className="bg-[#F8FBFF] py-16 md:py-24">
            <div className="main-container">
                {/* Top Section: Text and Image */}
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8 mb-16">

                    {/* Left Content */}
                    <div className="w-full lg:w-1/2 flex flex-col items-start text-left">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-2 h-2 rounded-full bg-[#F59E0B]"></div>
                            <span className="text-[#F59E0B] font-semibold text-sm tracking-wider uppercase">About</span>
                        </div>

                        <h2 className="text-4xl md:text-5xl lg:text-[54px] font-bold text-[#1F2937] leading-[1.15] mb-6">
                            Smarter Deliveries <br className="hidden md:block" />
                            Stronger Connections
                        </h2>

                        <p className="text-gray-500 text-base md:text-lg">
                            NaasccoCourier Pro is Bangladesh's most intelligent and future-ready courier
                            platform, built to streamline modern logistics with speed, precision, and reliability.
                            Powered by real-time GPS tracking, advanced AI-driven route optimization, and
                            seamless WhatsApp notifications, it ensures every delivery is efficient,
                            transparent, and customer-focused.
                        </p>
                    </div>

                    {/* Right Image */}
                    <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
                        <div className="w-full max-w-lg relative">
                            {/* Assuming the image has a transparent background like the 3D illustration */}
                            <img
                                src={mainImage}
                                alt="Smarter Deliveries"
                                className="w-full h-auto object-contain drop-shadow-xl"
                                onError={(e) => {
                                    // Fallback if image path is incorrect
                                    e.target.src = 'https://placehold.co/600x400/png?text=Delivery+Illustration';
                                }}
                            />
                        </div>
                    </div>
                </div>

                {/* Bottom Section: Stats Card */}
                <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-50 p-8 md:p-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 divide-y md:divide-y-0 md:divide-x divide-gray-200">
                        {stats.map((stat, index) => (
                            <div
                                key={stat.id}
                                className={`flex items-center gap-4 ${index === 0 ? 'lg:pr-8 md:pb-0' :
                                    index === stats.length - 1 ? 'lg:pl-8 pt-8 md:pt-8 lg:pt-0' :
                                        'lg:px-8 pt-8 md:pt-0'
                                    }`}
                            >
                                <div className={`w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 ${stat.bgColor}`}>
                                    {/* Wrapping img with fallback in case svg fails */}
                                    <img
                                        src={stat.icon}
                                        alt={stat.label}
                                        className="w-7 h-7 object-contain opacity-80"
                                        onError={(e) => e.target.style.display = 'none'}
                                    />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-2xl font-bold text-[#1F2937] leading-tight mb-1">
                                        {stat.value}
                                    </span>
                                    <span className="text-sm font-medium text-gray-500">
                                        {stat.label}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}