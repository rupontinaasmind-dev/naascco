import React, { useState } from 'react';
import SharedTabs from './SharedTabs';


export default function TwoFactorTabs() {
    const [activeTab, setActiveTab] = useState('authenticator');
    const [authView, setAuthView] = useState('initial'); // 'initial' or 'setup'

    const tabs = [
        { id: 'authenticator', label: 'Authenticator App' },
        { id: 'passkeys', label: 'Passkeys' },
        { id: 'recovery', label: 'Recovery Codes' }
    ];

    return (
        <>
            <div className="mb-8">
                <h1 className="text-[28px] font-bold text-[#1E293B] tracking-tight">Two-Factor Authentication</h1>
            </div>
            {/* Tabs Container */}
            <SharedTabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

            {/* Authenticator Tab Content */}
            {activeTab === 'authenticator' && (
                <div className="tfa-tab-content animate-fadeIn">
                    {/* Authenticator Initial View */}
                    {authView === 'initial' && (
                        <div className="max-w-[580px] animate-fadeIn">
                            <div className="bg-white rounded-[32px] p-8 md:p-10 border border-[#F1F5F9] shadow-sm">
                                <div className="flex items-start gap-6 mb-8">
                                    <div className="w-14 h-14 rounded-2xl bg-[#EFF6FF] flex items-center justify-center shrink-0">
                                        <svg width={24} height={24} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <rect x={5} y={2} width={14} height={20} rx={3} stroke="#2563EB" strokeWidth={2} />
                                            <path d="M11 18H13" stroke="#2563EB" strokeWidth={2} strokeLinecap="round" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-[#1E293B] mb-2">Authenticator App</h3>
                                        <p className="text-[#64748B] text-[15px] leading-relaxed">Generate one-time codes
                                            with Google Authenticator, Authy, or similar apps.</p>
                                    </div>
                                </div>
                                {/* Status Alert Box */}
                                <div className="bg-[#F8FAFC] border border-[#F1F5F9] rounded-2xl p-5 mb-10 flex items-center gap-4">
                                    <div className="w-6 h-6 rounded-full border-2 border-[#94A3B8] flex items-center justify-center shrink-0">
                                        <span className="text-[#94A3B8] font-bold text-xs">!</span>
                                    </div>
                                    <p className="text-[#64748B] text-sm font-medium">Not set up yet. Use Google
                                        Authenticator, Authy, or any TOTP app.</p>
                                </div>
                                {/* Action Button */}
                                <button
                                    onClick={() => setAuthView('setup')}
                                    className="w-full py-5 rounded-3xl bg-[#003EB7] text-white font-bold text-base hover:bg-[#002D87] shadow-lg shadow-blue-100 transition-all active:scale-[0.98]"
                                >
                                    Set Up Authenticator App
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Authenticator Setup View */}
                    {authView === 'setup' && (
                        <div className="max-w-[580px] animate-fadeIn">
                            <div className="space-y-6">
                                {/* Step 1 Card */}
                                <div className="bg-white rounded-[24px] p-8 md:p-10 border border-[#F1F5F9] shadow-sm">
                                    <h3 className="text-base font-bold text-[#1E293B] mb-2">Step 1 – Scan this QR code</h3>
                                    <p className="text-[#64748B] text-sm mb-8">Open your authenticator app and scan the QR
                                        code below.</p>
                                    <div className="inline-block p-4 bg-white border border-[#E2E8F0] rounded-2xl">
                                        <div className="w-[160px] h-[160px] bg-slate-50 flex items-center justify-center overflow-hidden">
                                            <img src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=Naascco-2FA-Setup" alt="QR Code" className="w-full h-full" />
                                        </div>
                                    </div>
                                </div>
                                {/* Step 2 Card */}
                                <div className="bg-white rounded-[24px] p-8 md:p-10 border border-[#F1F5F9] shadow-sm">
                                    <h3 className="text-base font-bold text-[#1E293B] mb-2">Step 2 – Enter the 6-digit code
                                    </h3>
                                    <p className="text-[#64748B] text-sm mb-8">Enter the code shown in your authenticator
                                        app to confirm setup.</p>
                                    <div className="mb-8">
                                        <input type="text" placeholder="000000" maxLength={6} className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl py-4 px-6 text-center text-xl font-bold tracking-[0.5em] text-[#1E293B] outline-none focus:border-[#003EB7] transition-all placeholder:tracking-normal placeholder:font-normal" />
                                    </div>
                                    <button className="w-full py-4 rounded-full bg-[#003EB7] text-white font-bold text-sm hover:bg-[#002D87] shadow-lg shadow-blue-100 transition-all">
                                        Confirm &amp; Enable
                                    </button>
                                </div>
                                {/* Back to initial view */}
                                <button
                                    onClick={() => setAuthView('initial')}
                                    className="flex items-center gap-2 text-[#64748B] text-sm font-bold hover:text-[#003EB7] transition-all"
                                >
                                    <i className="fas fa-arrow-left" />
                                    Back to settings
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Passkeys Tab Content */}
            {activeTab === 'passkeys' && (
                <div className="tfa-tab-content animate-fadeIn">
                    <div className="max-w-[580px]">
                        <div className="bg-white rounded-[32px] p-8 md:p-10 border border-[#F1F5F9] shadow-sm">
                            <div className="flex items-start gap-6 mb-8">
                                <div className="w-14 h-14 rounded-2xl bg-[#EFF6FF] flex items-center justify-center shrink-0">
                                    <svg width={24} height={24} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#2563EB" strokeWidth={2} />
                                        <path d="M12 8V12" stroke="#2563EB" strokeWidth={2} strokeLinecap="round" />
                                        <circle cx={12} cy={15} r={1} fill="#2563EB" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-[#1E293B] mb-2">Passkeys</h3>
                                    <p className="text-[#64748B] text-[15px] leading-relaxed">Sign in with Face ID,
                                        fingerprint, or a hardware security key.</p>
                                </div>
                            </div>
                            {/* Status Info Box */}
                            <div className="bg-[#F8FAFC] border border-[#F1F5F9] rounded-2xl p-5 mb-10 flex items-center gap-4">
                                <div className="shrink-0 text-[#94A3B8]">
                                    <i className="fas fa-lock" />
                                </div>
                                <p className="text-[#64748B] text-sm font-medium">No passkeys registered yet.</p>
                            </div>
                            {/* Registration Form Box */}
                            <div className="bg-[#F8FAFC] border border-[#F1F5F9] rounded-[24px] p-6 md:p-8">
                                <h4 className="text-[15px] font-bold text-[#1E293B] mb-2">Register a new passkey</h4>
                                <p className="text-[#64748B] text-sm mb-6 leading-relaxed">Give it a name so you can
                                    identify it later (e.g. "My iPhone", "MacBook")</p>
                                <div className="flex flex-col sm:flex-row gap-3">
                                    <input type="text" placeholder="e.g. My iPhone" className="flex-1 bg-white border border-[#E2E8F0] rounded-xl px-5 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] transition-all" />
                                    <button className="bg-[#003EB7] text-white px-8 py-3.5 rounded-xl font-bold text-sm hover:bg-[#002D87] shadow-lg shadow-blue-100 transition-all whitespace-nowrap">
                                        Add Passkey
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Recovery Codes Tab Content */}
            {activeTab === 'recovery' && (
                <div className="tfa-tab-content animate-fadeIn">
                    <div className="max-w-[580px]">
                        <div className="bg-white rounded-[32px] p-8 md:p-10 border border-[#F1F5F9] shadow-sm">
                            <div className="flex items-start gap-6 mb-8">
                                <div className="w-14 h-14 rounded-2xl bg-[#EFF6FF] flex items-center justify-center shrink-0">
                                    <svg width={24} height={24} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#2563EB" strokeWidth={2} />
                                        <path d="M12 8L12 13" stroke="#2563EB" strokeWidth={2} strokeLinecap="round" />
                                        <circle cx={12} cy={16} r={1} fill="#2563EB" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-[#1E293B] mb-2">Recovery Codes</h3>
                                    <p className="text-[#64748B] text-[15px] leading-relaxed">Use these one-time codes
                                        if you lose access to your other MFA methods.</p>
                                </div>
                            </div>
                            {/* Status Info Box */}
                            <div className="bg-[#F8FAFC] border border-[#F1F5F9] rounded-2xl p-5 flex items-center gap-4">
                                <div className="w-6 h-6 rounded-full border-2 border-[#94A3B8] flex items-center justify-center shrink-0">
                                    <span className="text-[#94A3B8] font-bold text-xs">!</span>
                                </div>
                                <p className="text-[#64748B] text-sm font-medium">Enable MFA first to generate recovery
                                    codes.</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}