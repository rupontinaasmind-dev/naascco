import React from "react";
import Header from "./common/Header";
import bgImage from "../../assets/images/home-banner.jpg";
import { Link } from "react-router-dom";

export default function BannerHome() {
    return (
        <section className="px-[12px] md:px-[24px] pt-[24px] pb-[40px]">
            <div
                className="w-full rounded-[30px] md:rounded-[40px] overflow-hidden relative bg-center bg-cover bg-no-repeat shadow-[0_4px_20px_rgba(0,0,0,0.05)]"
                style={{ backgroundImage: `url(${bgImage})` }}>
                <Header noBorder={true} />

                <div className="main-container relative z-10 pt-[120px] pb-[48px]">
                    <div className="max-w-[700px]">
                        <h1 className="text-[44px] md:text-[68px] leading-[1.1] font-extrabold text-[#2a2a2a] mb-6 tracking-tight">
                            Deliver <br />
                            Faster. <br />
                            <span className="text-[#36b9e1]">Track</span> Smarter. <br />
                            Grow Bigger.
                        </h1>
                        <p className="text-[#2C2C2C] text-[15px] md:text-[17px] leading-relaxed mb-10 max-w-[500px]">
                            NaasccoCourier Pro is Bangladesh's most intelligent courier platform
                            with real-time GPS, AI route optimization, WhatsApp updates,
                            and same-day delivery.
                        </p>

                        <div className="flex flex-wrap items-center gap-4 mb-[10px]">
                            <Link to="/createmerchant" className="bg-[#36b9e1] hover:bg-[#2fa0c5] text-white px-8 py-3.5 rounded-full text-[15px] font-semibold transition-all shadow-md">
                                Get Started
                            </Link>
                            <Link to="/tracking" className="bg-transparent border-[1.5px] border-[#36b9e1] text-[#36b9e1] hover:bg-[#36b9e1] hover:text-white px-8 py-3.5 rounded-full text-[15px] font-semibold transition-all">
                                Track a Parcel
                            </Link>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl md:rounded-3xl p-5 md:p-6 shadow-[0_12px_40px_rgba(0,0,0,0.08)] flex flex-col md:flex-row items-center justify-between gap-6">

                        {/* Left Side: Icon and Text */}
                        <div className="flex items-center gap-5 w-full md:w-auto">
                            <div className="w-[64px] h-[64px] bg-[#f8fafc] rounded-[14px] flex items-center justify-center p-0 flex-shrink-0 relative overflow-hidden shadow-sm border border-gray-50">
                                <div className="relative">
                                    {/* Box icon */}
                                    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M12 2L2.5 7L12 12L21.5 7L12 2Z" fill="#FDE68A" />
                                        <path d="M2.5 7V17L12 22V12L2.5 7Z" fill="#F59E0B" />
                                        <path d="M21.5 7V17L12 22V12L21.5 7Z" fill="#D97706" />
                                    </svg>
                                    {/* Magnifying Glass icon */}
                                    <div className="absolute -bottom-1 -right-2 bg-[#f8fafc] rounded-full p-0.5">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M21 21L16.65 16.65" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-[18px] md:text-[20px] font-bold text-[#1f2937] mb-1">Track Your Parcel</h3>
                                <p className="text-[#6b7280] text-[14px]">Real-time updates, every step of the way.</p>
                            </div>
                        </div>

                        {/* Right Side: Input and Button */}
                        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                            <div className="relative w-full sm:w-[340px]">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                    </svg>
                                </div>
                                <input
                                    type="text"
                                    placeholder="Tracking ID: SC-2026-124891"
                                    className="w-full pl-11 pr-4 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:border-[#36b9e1] focus:ring-1 focus:ring-[#36b9e1] text-[14px] text-gray-700 bg-white placeholder-gray-400 transition-colors"
                                />
                            </div>
                            <button className="w-full sm:w-auto bg-[#0a3594] hover:bg-[#07246b] text-white px-7 py-3.5 rounded-xl text-[14px] font-semibold flex items-center justify-center gap-2 transition-colors shrink-0">
                                Track
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </button>
                        </div>

                    </div>
                </div>


                {/* Track Your Parcel Card */}
            </div>
        </section>
    );
}
