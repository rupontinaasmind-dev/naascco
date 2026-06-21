const stepsData = [
    {
        id: 1,
        step: "STEP 1",
        title: "Book Online or via API",
        description: "Create shipments from our merchant portal, mobile app, or API. AI auto-corrects customer addresses before dispatch.",
        icon: (
            <svg width="56" height="56" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="22" y="12" width="24" height="40" rx="3" fill="#475569" />
                <rect x="24" y="15" width="20" height="30" fill="#E2E8F0" />
                <circle cx="34" cy="50" r="1.5" fill="#94A3B8" />
                <path d="M26 24L42 24" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
                <path d="M26 30L38 30" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
                <rect x="14" y="32" width="18" height="18" rx="2" fill="#FBBF24" />
                <path d="M14 41H32" stroke="#D97706" strokeWidth="2" />
                <path d="M23 32V50" stroke="#D97706" strokeWidth="2" />
                <path d="M38 20L48 14L44 28L38 24Z" fill="#38BDF8" />
            </svg>
        )
    },
    {
        id: 2,
        step: "STEP 2",
        title: "AI Route Optimization",
        description: "Our rider arrives at your door. AI assigns the nearest available rider by location, workload and live traffic usually within 60 minutes.",
        icon: (
            <svg width="56" height="56" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 44C16 44 26 24 38 34C50 44 48 20 48 20" stroke="#475569" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M16 44C16 44 26 24 38 34C50 44 48 20 48 20" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 4" />
                {/* Pin 1 */}
                <path d="M16 48C16 48 10 40 16 34C22 40 16 48 16 48Z" fill="#38BDF8" />
                <circle cx="16" cy="38" r="2.5" fill="#FFFFFF" />
                {/* Pin 2 */}
                <path d="M48 24C48 24 42 16 48 10C54 16 48 24 48 24Z" fill="#EF4444" />
                <circle cx="48" cy="14" r="2.5" fill="#FFFFFF" />
            </svg>
        )
    },
    {
        id: 3,
        step: "STEP 3",
        title: "Fast, Tracked Delivery",
        description: "Customer tracks via WhatsApp, SMS, or tracking link. COD credited to your balance within 24 hours of delivery.",
        icon: (
            <svg width="56" height="56" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Signals */}
                <path d="M12 18C16 14 24 14 28 18" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
                <path d="M16 22C18 20 22 20 24 22" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
                <circle cx="20" cy="26" r="2" fill="#38BDF8" />
                {/* Truck */}
                <rect x="8" y="28" width="28" height="16" rx="2" fill="#334155" />
                <path d="M36 28H44L48 34V44H36V28Z" fill="#475569" />
                <rect x="38" y="30" width="6" height="6" fill="#94A3B8" />
                <circle cx="16" cy="46" r="4" fill="#E2E8F0" stroke="#1E293B" strokeWidth="2" />
                <circle cx="40" cy="46" r="4" fill="#E2E8F0" stroke="#1E293B" strokeWidth="2" />
                <path d="M14 36H24" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
            </svg>
        )
    }
];

export default function Steps() {
    return (
        <section className="py-16 md:py-24 bg-white">
            <div className='main-container max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8'>
                {/* Header Section */}
                <div className="text-center mb-16 md:mb-20">
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#FF9D28]"></div>
                        <span className="text-[#FF9D28] font-bold text-sm tracking-widest uppercase">STEPS</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-[#2A2A2A] tracking-tight mb-5">
                        Efficient Ways to Ship Your Products
                    </h2>
                    <p className="text-[#848484] text-[15px] md:text-base max-w-2xl mx-auto font-normal leading-relaxed">
                        From booking to delivery, it only takes three simple and efficient steps making your shipping experience fast, smooth, and hassle-free.
                    </p>
                </div>

                {/* Steps Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-0">
                    {stepsData.map((item, index) => (
                        <div key={item.id} className={`flex flex-col items-start max-[991px]:items-center max-[991px]:text-center md:px-10 ${index !== stepsData.length - 1 ? 'md:border-r border-gray-200' : ''}`}>
                            <div className="w-[84px] h-[84px] rounded-full bg-[#F4F9FF] flex items-center justify-center mb-8 relative border border-[#E7E8E9]">
                                {item.icon}
                            </div>
                            <div className="mb-5 flex flex-col items-start max-[991px]:items-center gap-3">
                                <span className="text-[#FF9D28] font-bold text-sm uppercase tracking-wider block">{item.step}</span>
                                <div className="w-2.5 h-2.5 rounded-full bg-[#FF9D28]"></div>
                            </div>
                            <h3 className="text-xl md:text-[22px] font-bold text-[#2A2A2A] mb-4 leading-tight">{item.title}</h3>
                            <p className="text-[#848484] text-sm md:text-[15px] leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}