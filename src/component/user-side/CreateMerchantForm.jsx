import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import createMerchantImg from '../../assets/images/Create-merchant.jpg';

const formFields = [
    { id: 'businessName', label: 'Business Name', type: 'text', placeholder: 'fgjh', fullWidth: false },
    { id: 'businessCategory', label: 'Business Category', type: 'select', options: ['Fashion & Clothing', 'Electronics', 'Groceries', 'Other'], fullWidth: false },
    { id: 'contactPhone', label: 'Contact Phone', type: 'tel', placeholder: 'ghjgh', fullWidth: false },
    { id: 'whatsappNumber', label: 'WhatsApp Number', type: 'tel', placeholder: 'fgj', hasChevron: true, fullWidth: false },
    { id: 'businessAddress', label: 'Business Address', type: 'text', placeholder: 'gh', fullWidth: true },
    { id: 'emailAddress', label: 'Email Address', type: 'email', placeholder: 'fjgh', fullWidth: true },
];

export default function CreateMerchantForm() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    return (
        <section className="py-12 md:py-20 bg-[#F9FAFB] min-h-screen flex flex-col justify-center">
            <div className="main-container">

                <h2 className="text-3xl md:text-[38px] font-bold text-[#2A2A2A] text-center mb-10 md:mb-14">
                    Create Your Merchant Account
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">

                    {/* Form Column */}
                    <div className="bg-white rounded-[20px] p-6 sm:p-8 md:p-10 shadow-[0px_4px_24px_rgba(0,0,0,0.03)] border border-gray-100 flex flex-col justify-center">
                        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                                {formFields.map((field) => (
                                    <div key={field.id} className={`flex flex-col gap-2 relative ${field.fullWidth ? 'sm:col-span-2' : ''}`}>
                                        <label className="text-[13px] font-bold text-[#374151]">{field.label}</label>

                                        {field.type === 'select' ? (
                                            <>
                                                <select className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#0047A6] focus:ring-1 focus:ring-[#0047A6] transition-all text-sm text-[#848484] appearance-none bg-white">
                                                    {field.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                                </select>
                                                <svg className="w-4 h-4 absolute right-4 top-[40px] text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                                                </svg>
                                            </>
                                        ) : (
                                            <>
                                                <input type={field.type} placeholder={field.placeholder} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#0047A6] focus:ring-1 focus:ring-[#0047A6] transition-all text-sm text-[#4B5563]" />
                                                {field.hasChevron && (
                                                    <svg className="w-4 h-4 absolute right-4 top-[40px] text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                                                    </svg>
                                                )}
                                            </>
                                        )}
                                    </div>
                                ))}

                                {/* Password Fields */}
                                {[
                                    { id: 'password', label: 'Password', show: showPassword, toggle: () => setShowPassword(!showPassword) },
                                    { id: 'confirmPassword', label: 'Confirm Password', show: showConfirmPassword, toggle: () => setShowConfirmPassword(!showConfirmPassword) }
                                ].map((pwdField) => (
                                    <div key={pwdField.id} className="flex flex-col gap-2 relative">
                                        <label className="text-[13px] font-bold text-[#374151]">{pwdField.label}</label>
                                        <input type={pwdField.show ? "text" : "password"} placeholder="•••" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#0047A6] focus:ring-1 focus:ring-[#0047A6] transition-all text-sm text-[#4B5563]" />
                                        <button type="button" className="absolute right-4 top-[36px] text-gray-400 hover:text-gray-600 transition-colors" onClick={pwdField.toggle}>
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                                {pwdField.show ? (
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
                                ))}

                            </div>

                            <div className="flex items-center gap-2 pt-1">
                                <div className="flex items-center justify-center">
                                    <input type="checkbox" id="terms" className="w-4 h-4 rounded border-gray-300 text-[#0047A6] focus:ring-[#0047A6] bg-[#0047A6]" defaultChecked />
                                </div>
                                <label htmlFor="terms" className="text-[13px] text-[#6B7280]">
                                    I agree to the terms of Service and Privacy Policy
                                </label>
                            </div>

                            <div className="pt-2">
                                <button type="submit" className="w-full bg-[#0047A6] hover:bg-[#003B8A] text-white font-medium py-3 rounded-lg transition-colors text-sm">
                                    Continue to Account Setup
                                </button>
                            </div>

                            <p className="text-center text-[13px] text-[#6B7280] pt-1">
                                Already have an account? <Link to="/login" className="text-[#0047A6] font-bold hover:underline">Login here</Link>
                            </p>

                        </form>
                    </div>

                    {/* Image Column */}
                    <div className="block mt-6 lg:mt-0">
                        <img src={createMerchantImg} alt="Merchant Account" className="w-full rounded-[20px] shadow-[0px_4px_24px_rgba(0,0,0,0.05)]" />
                    </div>

                </div>
            </div>
        </section>
    )
}