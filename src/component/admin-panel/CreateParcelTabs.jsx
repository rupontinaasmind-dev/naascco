import React, { useState } from 'react';
import SharedTabs from './SharedTabs';


export default function CreateParcelTabs() {
    const [activeTab, setActiveTab] = useState('regular');

    const tabs = [
        { id: 'regular', label: 'Regular' },
        { id: 'express', label: 'Express' },
        { id: 'pick-drop', label: 'Pick & Drop' }
    ];

    return (
        <>
            <div className="flex justify-between items-start mb-6 create-parcel-style">
                <div>
                    <h1 className=" text-[28px] font-bold text-[#111827] tracking-tight">Create Parcel</h1>
                    <p className="text-sm text-[#64748B] mt-1">Tracking ID auto-generated on submit</p>
                </div>
                <div className="relative">
                    <select className="appearance-none bg-white border border-[#E2E8F0] rounded-xl px-4 py-2.5 pr-10 text-sm font-medium text-[#475569] cursor-pointer hover:border-[#003EB7] transition-all outline-none min-w-[160px]">
                        <option>Home Delivery</option>
                        <option>Point Delivery</option>
                    </select>
                    <i className="fas fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3B8] pointer-events-none text-xs" />
                </div>
            </div>
            {/* Service Tabs */}
            <SharedTabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
            {/* Regular Form Grid */}
            {activeTab === 'regular' && <div id="regular-form-container" className="create-parcel-form-content">
                <form className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Left Column: Recipient Details */}
                    <div className="bg-white rounded-[24px] p-8 border border-[#F1F5F9] shadow-sm space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-[#1E293B] mb-2.5">Auto Fraud check</label>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Phone</label>
                                    <input type="text" placeholder="Type Phone Number" className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all" />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Name</label>
                                    <input type="text" placeholder="Type Recipient Name" className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all" />
                                </div>
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Address
                                (AI auto-corrects)</label>
                            <input type="text" placeholder="House 12, Road 7, Sector 3, Uttara, Dhaka" className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">District</label>
                                <div className="relative">
                                    <select className="appearance-none w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all cursor-pointer">
                                        <option>Dhaka</option>
                                        <option>Chittagong</option>
                                    </select>
                                    <i className="fas fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3B8] pointer-events-none text-xs" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Thana
                                    (Auto-detected)</label>
                                <input type="text" placeholder="Uttara Zone" className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Alternative
                                Phone</label>
                            <input type="text" placeholder="Type Alternative Phone" className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all" />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Recipient
                                Email</label>
                            <input type="email" placeholder="Type Recipient Email" className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all" />
                        </div>
                    </div>
                    {/* Right Column: Parcel Details */}
                    <div className="bg-white rounded-[24px] p-8 border border-[#F1F5F9] shadow-sm space-y-6 flex flex-col">
                        <div>
                            <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">COD
                                Amount</label>
                            <input type="text" placeholder="Type Cash on Delivery Amount" className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all" />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Invoice</label>
                            <input type="text" placeholder="Type Invoice (If any)" className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all" />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Item
                                Description</label>
                            <textarea placeholder="Type Item Description (max. 400 Chars)" rows={3} className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all resize-none" defaultValue={""} />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Note</label>
                            <textarea placeholder="Type Note (max. 400 Chars)" rows={3} className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all resize-none" defaultValue={""} />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Weight
                                    (KG)</label>
                                <input type="number" defaultValue={0} className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all" />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Alternative
                                    Phone</label>
                                <input type="text" placeholder="Type Alternative Phone" className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all" />
                            </div>
                        </div>
                        <div className="mt-auto pt-6">
                            <button type="submit" className="w-full bg-[#003EB7] text-white rounded-xl py-4 font-bold text-base hover:bg-[#002D87] shadow-lg shadow-blue-100 transition-all active:scale-[0.98]">Submit</button>
                        </div>
                    </div>
                </form>
            </div>}
            {/* Express Form Grid */}
            {activeTab === 'express' && <div id="express-form-container" className="create-parcel-form-content">
                <form className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Left Column: Recipient Details */}
                    <div className="bg-white rounded-[24px] p-8 border border-[#F1F5F9] shadow-sm space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-[#1E293B] mb-2.5">Express Priority Check</label>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Phone</label>
                                    <input type="text" placeholder="Type Phone Number" className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all" />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Name</label>
                                    <input type="text" placeholder="Type Recipient Name" className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all" />
                                </div>
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Delivery Address</label>
                            <input type="text" placeholder="House 12, Road 7, Sector 3, Uttara, Dhaka" className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">District</label>
                                <div className="relative">
                                    <select className="appearance-none w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all cursor-pointer">
                                        <option>Dhaka</option>
                                        <option>Chittagong</option>
                                    </select>
                                    <i className="fas fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3B8] pointer-events-none text-xs" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Express Slot</label>
                                <div className="relative">
                                    <select className="appearance-none w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all cursor-pointer">
                                        <option>Morning (9 AM - 1 PM)</option>
                                        <option>Afternoon (1 PM - 6 PM)</option>
                                        <option>Night (6 PM - 10 PM)</option>
                                    </select>
                                    <i className="fas fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3B8] pointer-events-none text-xs" />
                                </div>
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Urgent Instruction</label>
                            <input type="text" placeholder="e.g. Leave with guard if not at home" className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all" />
                        </div>
                    </div>
                    {/* Right Column: Express Details */}
                    <div className="bg-white rounded-[24px] p-8 border border-[#F1F5F9] shadow-sm space-y-6 flex flex-col">
                        <div>
                            <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">COD Amount</label>
                            <input type="text" placeholder="Type Cash on Delivery Amount" className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all" />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Invoice Number</label>
                            <input type="text" placeholder="Type Invoice (If any)" className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all" />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Item Description</label>
                            <textarea placeholder="Type Item Description (max. 400 Chars)" rows={3} className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all resize-none" defaultValue={""} />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Weight (KG)</label>
                                <input type="number" defaultValue={1} className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all" />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Express Service Type</label>
                                <div className="relative">
                                    <select className="appearance-none w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all cursor-pointer">
                                        <option>Same Day Delivery</option>
                                        <option>Next Day Delivery</option>
                                    </select>
                                    <i className="fas fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3B8] pointer-events-none text-xs" />
                                </div>
                            </div>
                        </div>
                        <div className="mt-auto pt-6">
                            <button type="submit" className="w-full bg-[#003EB7] text-white rounded-xl py-4 font-bold text-base hover:bg-[#002D87] shadow-lg shadow-blue-100 transition-all active:scale-[0.98]">Submit Express Shipment</button>
                        </div>
                    </div>
                </form>
            </div>}
            {/* Pick & Drop Form Grid */}
            {activeTab === 'pick-drop' && <div id="pick-drop-form-container" className="create-parcel-form-content">
                <form className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Left Column: Pickup Details */}
                    <div className="bg-white rounded-[24px] p-8 border border-[#F1F5F9] shadow-sm space-y-6">
                        <div>
                            <h3 className="text-lg font-bold text-[#1E293B] mb-4">1. Pickup Location Details</h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Sender Phone</label>
                                    <input type="text" placeholder="Type Sender Phone Number" className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all" />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Sender Name</label>
                                    <input type="text" placeholder="Type Sender Name" className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all" />
                                </div>
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Full Pickup Address</label>
                            <input type="text" placeholder="Type Pickup House, Road, Area" className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Pickup District</label>
                                <div className="relative">
                                    <select className="appearance-none w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all cursor-pointer">
                                        <option>Dhaka</option>
                                        <option>Chittagong</option>
                                    </select>
                                    <i className="fas fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3B8] pointer-events-none text-xs" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Preferred Pickup Time</label>
                                <div className="relative">
                                    <select className="appearance-none w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all cursor-pointer">
                                        <option>ASAP (Within 1 hour)</option>
                                        <option>Morning (9 AM - 12 PM)</option>
                                        <option>Afternoon (2 PM - 5 PM)</option>
                                    </select>
                                    <i className="fas fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3B8] pointer-events-none text-xs" />
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Right Column: Dropoff Details */}
                    <div className="bg-white rounded-[24px] p-8 border border-[#F1F5F9] shadow-sm space-y-6 flex flex-col">
                        <div>
                            <h3 className="text-lg font-bold text-[#1E293B] mb-4">2. Dropoff &amp; Item Details</h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Recipient Phone</label>
                                    <input type="text" placeholder="Type Recipient Phone Number" className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all" />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Recipient Name</label>
                                    <input type="text" placeholder="Type Recipient Name" className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all" />
                                </div>
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Full Dropoff Address</label>
                            <input type="text" placeholder="Type Dropoff House, Road, Area" className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all" />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-[#64748B] mb-2 uppercase tracking-wider">Package Description</label>
                            <input type="text" placeholder="e.g. Documents, Keys, Electronics" className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-sm text-[#1E293B] outline-none focus:border-[#003EB7] focus:ring-1 focus:ring-[#003EB7] transition-all" />
                        </div>
                        <div className="mt-auto pt-6">
                            <button type="submit" className="w-full bg-[#003EB7] text-white rounded-xl py-4 font-bold text-base hover:bg-[#002D87] shadow-lg shadow-blue-100 transition-all active:scale-[0.98]">Confirm Pick &amp; Drop</button>
                        </div>
                    </div>
                </form>
            </div>}
        </>
    )
}