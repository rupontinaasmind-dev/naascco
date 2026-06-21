import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function DeliveryRiderForm() {
    const [activeTab, setActiveTab] = useState('Merchant');
    const [showPassword, setShowPassword] = useState(false);

    return (
        <section className="bg-delivery-rider py-[80px] bg-[#F9FAFB] relative overflow-hidden">
            {/* Main Card */}
            <div className="max-w-[790px] mx-auto py-[48px] bg-[#F2F4F7]/90 backdrop-blur-md rounded-[24px] border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.06)]">

                <div className='max-w-[550px] mx-auto'>

                    {/* Header */}
                    <div className="text-center mb-6 md:mb-8">
                        <h1 className="text-[28px] md:text-3xl font-bold text-[#2A2A2A] mb-2">Welcome back</h1>
                        <p className="text-[#848484] text-sm">Sign in to your SwiftCourier account</p>
                    </div>

                    {/* Tabs */}
                    <div className="flex bg-white rounded-full p-1.5 mb-8 shadow-sm">
                        {['Merchant', 'Admin', 'Rider'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`flex-1 py-2.5 text-[13px] md:text-sm font-medium rounded-full transition-all ${activeTab === tab
                                    ? 'bg-[#0047A6] text-white shadow-sm'
                                    : 'text-[#0047A6] hover:bg-blue-50/50'
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Form Container */}
                    <div className="bg-white rounded-[16px] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-gray-100">
                        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>

                            <div className="flex flex-col gap-2">
                                <label className="text-[13px] font-bold text-[#374151]">Email Address</label>
                                <input
                                    type="email"
                                    placeholder="you@gmail.com"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#0047A6] focus:ring-1 focus:ring-[#0047A6] transition-all text-sm text-[#4B5563]"
                                />
                            </div>

                            <div className="flex flex-col gap-2 relative">
                                <label className="text-[13px] font-bold text-[#374151]">Password</label>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="•••"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#0047A6] focus:ring-1 focus:ring-[#0047A6] transition-all text-sm text-[#4B5563]"
                                />
                                <button
                                    type="button"
                                    className="absolute right-4 top-[36px] text-gray-400 hover:text-gray-600 transition-colors"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                        {showPassword ? (
                                            <>
                                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                                <circle cx="12" cy="12" r="3"></circle>
                                            </>
                                        ) : (
                                            <>
                                                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                                                <line x1="1" y1="1" x2="23" y2="23"></line>
                                            </>
                                        )}
                                    </svg>
                                </button>
                            </div>

                            <div className="flex items-center justify-between pt-1">
                                <div className="flex items-center gap-2">
                                    <div className="flex items-center justify-center">
                                        <input type="checkbox" id="remember" className="w-4 h-4 rounded border-gray-300 text-[#0047A6] focus:ring-[#0047A6] bg-[#0047A6]" defaultChecked />
                                    </div>
                                    <label htmlFor="remember" className="text-[13px] text-[#6B7280]">
                                        Remember me
                                    </label>
                                </div>
                                <Link to="/forgot-password" className="text-[13px] text-[#0047A6] hover:underline">
                                    Forgot password?
                                </Link>
                            </div>

                            <div className="pt-2">
                                <button type="submit" className="w-full bg-[#0047A6] hover:bg-[#003B8A] text-white font-medium py-3 rounded-lg transition-colors text-sm">
                                    Sign in
                                </button>
                            </div>

                            <div className="flex items-center gap-4 py-3">
                                <div className="flex-1 h-px bg-gray-200"></div>
                                <span className="text-[13px] text-[#848484]">Or Continue with</span>
                                <div className="flex-1 h-px bg-gray-200"></div>
                            </div>

                            <div className="flex justify-center gap-4">
                                <button type="button" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
                                    {/* Google Icon */}
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                    </svg>
                                </button>
                                <button type="button" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
                                    {/* Facebook Icon */}
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 16.9913 5.65684 21.1283 10.4375 21.881V14.8906H7.89844V12H10.4375V9.79688C10.4375 7.29063 11.9305 5.90625 14.2146 5.90625C15.3088 5.90625 16.4531 6.10156 16.4531 6.10156V8.5625H15.1921C13.95 8.5625 13.5625 9.33334 13.5625 10.1242V12H16.3359L15.8926 14.8906H13.5625V21.881C18.3432 21.1283 22 16.9913 22 12Z" fill="#1877F2" />
                                    </svg>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

            </div>
        </section>
    )
}