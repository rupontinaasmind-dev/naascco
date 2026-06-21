import bgImage from "../../assets/images/banner-tracking.jpg";
import Header from "./common/Header";

export default function BannerTracking() {
    return (
        <section className="px-[12px] md:px-[24px] pt-[24px] pb-[40px]">
            <div
                className="w-full h-[560px] rounded-[30px] md:rounded-[40px] overflow-hidden relative bg-center bg-cover bg-no-repeat shadow-[0_4px_20px_rgba(0,0,0,0.05)]"
                style={{ backgroundImage: `url(${bgImage})` }}>

                {/* Dark overlay for better text readability */}
                <div className="absolute inset-0 bg-black/50"></div>

                {/* Header with dark theme to show white text/logo */}
                <div className="relative z-20">
                    <Header theme="dark" />
                </div>

                <div className="main-container relative z-10 pt-[60px] pb-[100px] md:pt-[100px] md:pb-[140px]">
                    <div className="text-center">
                        <h1 className="text-[44px] md:text-[56px] leading-[1.2] font-semibold text-white mb-4 tracking-tight">
                            Track Your Parcel
                        </h1>
                        <p className="text-white/90 text-[15px] md:text-[16px] leading-relaxed mx-auto max-w-[600px]">
                            Enter your tracking ID for real-time delivery updates
                        </p>
                        <div className="mt-8 bg-white p-2 rounded-[16px] flex items-center shadow-lg w-full max-w-[600px] mx-auto">
                            <input
                                type="text"
                                className="h-[56px] px-4 w-full outline-none text-gray-700 bg-transparent text-[15px] md:text-[16px]"
                                placeholder="Enter tracking ID — eg. SC-2026-124891"
                            />
                            <button className="h-[56px] w-[64px] shrink-0 bg-[#003EB7] text-white rounded-[12px] flex items-center justify-center transition-colors hover:bg-[#002D87]">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    )
}