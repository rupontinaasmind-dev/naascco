const trackingUpdates = [
    {
        id: 1,
        date: "Jun 20, 2026",
        time: "03:15 pm",
        message: "Consignment has been marked as delivered by rider.",
    },
    {
        id: 2,
        date: "Jun 20, 2026",
        time: "11:05 am",
        message: "Assigned to rider.",
    },
    {
        id: 3,
        date: "Jun 20, 2026",
        time: "01:30 am",
        message: "Consignment has been received at KOLLYANPUR.",
    },
    {
        id: 4,
        date: "Jun 20, 2026",
        time: "12:10 am",
        message: "Consignment sent to KOLLYANPUR. Dispatch ID: 98765432",
    },
    {
        id: 5,
        date: "Jun 19, 2026",
        time: "11:55 pm",
        message: "Consignment has been received without listing at MIRPUR WAREHOUSE.",
    },
    {
        id: 6,
        date: "Jun 19, 2026",
        time: "10:20 pm",
        message: "Consignment status has been updated as Pending",
    },
    {
        id: 7,
        date: "Jun 19, 2026",
        time: "03:40 pm",
        message: "Consignment created by Sender(API)",
    },
];

export default function MyOrderTrack({ order, onBack }) {
    const isCanceled = order?.status === "Returned" || order?.status === "Cancelled" || order?.status === "Canceled";

    const trackingMetadata = [
        { type: 'text', label: "Id", value: order?.id || "78764916" },
        { type: 'text', label: "Invoice", value: "63626" },
        { type: 'text', label: "Tracking Code", value: order?.trackingCode || "TRK5821A9" },
        { type: 'link', label: "Tracking Link", value: "http://steadfast.com.bd" }
    ];

    const customerDetails = [
        { label: "Name", value: order?.customerName || "Rahim Uddin" },
        { label: "Address", value: order?.address || "Dhaka, Bangladesh" },
        { label: "Police Station", value: "Dhanmondi" },
        { label: "Phone", value: "01654973769", isPhone: true },
        { label: "Alternative Phone", value: "01554373779", isPhone: true },
        { label: "Email", value: "N/A" },
        { label: "Entry By", value: order?.merchant || "" }
    ];

    const orderSummary = [
        { label: "Created at", value: "Mar 27, 2024" },
        { label: "Approved at", value: "Mar 27, 2024" },
        { label: "Weight", value: "0.2KG" },
        { label: "Total Lot", value: "1" }
    ];

    const assignedRiders = [
        {
            id: 1,
            name: "Md. Mitul Mia (Dhanmondi)",
            avatar: "https://i.pravatar.cc/150?u=mitul",
            phone: "01654973769",
            hub: "Dhanmondi",
            hubContact: "01654973769"
        }
    ];

    return (
        <div className="mx-auto">
            {/* Top Header Title */}
            <div className="mb-8 flex justify-between items-center flex-wrap gap-4">
                <h1 className="text-[28px] font-bold text-[#1E293B] tracking-tight">
                    Parcel ID - #{order?.id || "24333553"}
                </h1>
                {onBack && (
                    <button
                        onClick={onBack}
                        className="px-6 py-2.5 rounded-full border border-[#003EB7] text-[#003EB7] font-bold text-sm hover:bg-[#EEF2FF] transition-all"
                    >
                        ← Back to Orders
                    </button>
                )}
            </div>
            {/* Details Main Card */}
            <div className="bg-white rounded-[16px] shadow-[0_4px_20px_rgba(0,0,0,0.03)] p-6 lg:p-10 mb-8 border border-[#F1F5F9]">
                {/* Main 2-column info grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                    {/* Left Column: Metadata & Customer Info */}
                    <div className="flex flex-col gap-6">
                        {/* Tracking Metadata */}
                        <div className="flex flex-col gap-2.5">
                            <div className="text-[13px] text-[#94A3B8] font-medium">{order?.dateTime || "Mar 26, 2024 04:31 pm"}</div>
                            {trackingMetadata.map((item, index) => {
                                if (item.type === 'link') {
                                    return (
                                        <div key={index} className="text-[14px] text-[#64748B] flex items-center flex-wrap">
                                            {item.label} :
                                            <span className="text-[#003EB7] font-semibold underline underline-offset-2 ml-1 cursor-pointer">{item.value}</span>
                                            <button className="ml-2 text-[#94A3B8] hover:text-[#003EB7] transition-colors focus:outline-none" title="Copy Link" onClick={() => { navigator.clipboard.writeText(item.value); alert('Link copied to clipboard!'); }}>
                                                <i className="far fa-copy text-sm" />
                                            </button>
                                        </div>
                                    );
                                }
                                return (
                                    <div key={index} className="text-[14px] text-[#64748B]">
                                        {item.label} : <span className="font-bold text-[#1E293B] ml-1">{item.value}</span>
                                    </div>
                                );
                            })}
                        </div>
                        {/* Customer Details */}
                        <div className="flex flex-col gap-3 pt-6 border-t border-[#F1F5F9]">
                            {customerDetails.map((item, index) => {
                                if (item.isPhone) {
                                    return (
                                        <div key={index} className="text-[14px] text-[#64748B] font-medium flex items-center flex-wrap">
                                            {item.label} : <span className="text-[#1E293B] font-semibold ml-1">{item.value}</span>
                                            <a href={`tel:${item.value}`} className="bg-[#003EB7] text-white hover:bg-[#002D87] text-[11px] font-bold px-3.5 py-1.5 rounded-full ml-3 transition-colors shadow-sm">Call</a>
                                        </div>
                                    );
                                }
                                return (
                                    <div key={index} className="text-[14px] text-[#64748B] font-medium">
                                        {item.label} : <span className="text-[#1E293B] font-semibold ml-1">{item.value}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                    {/* Right Column: Approved Info, COD, Actions, Statuses */}
                    <div className="flex flex-col lg:items-end lg:text-right gap-4">
                        {orderSummary.map((item, index) => (
                            <div key={index} className="text-[14px] text-[#64748B]">
                                {item.label} : <span className="font-bold text-[#1E293B] ml-1">{item.value}</span>
                            </div>
                        ))}
                        {/* COD Details */}
                        <div className="text-[15px] font-semibold text-[#475569] mt-2">
                            COD: <span className="text-[24px] font-extrabold text-[#1E293B] ml-1">{order?.cod || "$ 720"}</span>
                        </div>
                        {/* Status Pill */}
                        <div className="mt-1">
                            {isCanceled ? (
                                <span className="inline-flex items-center justify-center px-4 py-1.5 rounded-full text-[12px] font-bold bg-[#FEE2E2] text-[#EF4444] tracking-wide">
                                    {order?.status || "Cancelled"}
                                </span>
                            ) : (
                                <span className={`inline-flex items-center justify-center px-4 py-1.5 rounded-full text-[12px] font-bold tracking-wide ${order?.status === 'Pending' ? 'bg-[#FEF3C7] text-[#D97706]' : order?.status === 'In Transit' ? 'bg-[#DBEAFE] text-[#2563EB]' : 'bg-[#DCFCE7] text-[#16A34A]'}`}>
                                    {order?.status || "Delivered"}
                                </span>
                            )}
                        </div>
                        {/* Action Button */}
                        <div className="mt-2">
                            {isCanceled ? (
                                <button className="bg-[#003EB7] hover:bg-[#002D87] text-white text-[12px] font-extrabold px-5 py-3 rounded-full transition-all shadow-[0_4px_12px_rgba(0,62,183,0.15)] hover:shadow-[0_6px_20px_rgba(0,62,183,0.25)] focus:outline-none">
                                    Create Return Request
                                </button>
                            ) : (
                                <button className="bg-[#003EB7] hover:bg-[#002D87] text-white text-[12px] font-extrabold px-5 py-3 rounded-full transition-all shadow-[0_4px_12px_rgba(0,62,183,0.15)] hover:shadow-[0_6px_20px_rgba(0,62,183,0.25)] focus:outline-none">
                                    Pay With Bkash
                                </button>
                            )}
                        </div>

                        {/* Return Statuses Row (Only for Canceled) */}
                        {isCanceled && (
                            <div className="mt-4 flex flex-col gap-2.5 items-start lg:items-end">
                                <span className="text-[13px] text-[#94A3B8] font-bold tracking-wide">Return Status
                                    :</span>
                                <div className="flex flex-wrap gap-2">
                                    <span className="inline-flex px-3.5 py-1.5 rounded-full bg-[#DCFCE7] text-[#16A34A] text-[12px] font-extrabold tracking-wide border border-[#BBF7D0]">Received</span>
                                    <span className="inline-flex px-3.5 py-1.5 rounded-full bg-[#E0F2FE] text-[#0369A1] text-[12px] font-extrabold tracking-wide border border-[#BAE6FD]">Cleared</span>
                                    <a href="#" className="inline-flex px-3.5 py-1.5 rounded-full bg-[#EFF6FF] text-[#2563EB] text-[12px] font-extrabold tracking-wide border border-[#DBEAFE] hover:bg-[#DBEAFE] transition-colors">SFC#21151867</a>
                                </div>
                            </div>
                        )}

                        <div className="text-[14px] text-[#64748B] mt-3">
                            Delivery Charge : <span className="font-extrabold text-[#1E293B] ml-1">75 TK</span>
                        </div>
                    </div>
                </div>
                {/* Wide Light Blue Banner Dividers and content */}
                <div className="flex flex-col gap-6 mt-10">
                    {/* Section 1: Item Descriptions */}
                    <div className="flex flex-col">
                        <div className="bg-[#EFF6FF] text-[#475569] text-[14px] font-medium py-3 px-6 rounded-lg text-center tracking-wide">
                            Item Descriptions
                        </div>
                        <div className="py-4 px-6 text-[14px] text-[#64748B] font-semibold">
                            N/A
                        </div>
                    </div>
                    {/* Section 2: Note */}
                    <div className="flex flex-col">
                        <div className="bg-[#EFF6FF] text-[#475569] text-[14px] font-medium py-3 px-6 rounded-lg text-center tracking-wide">
                            Note
                        </div>
                        <div className="py-4 px-6 text-[14px] text-[#64748B] font-semibold">
                            N/A
                        </div>
                    </div>
                    {/* Section 3: Assigned To */}
                    <div className="flex flex-col gap-4">
                        <div className="bg-[#EFF6FF] text-[#475569] text-[14px] font-medium py-3 px-6 rounded-lg text-center tracking-wide">
                            Assigned to
                        </div>
                        {assignedRiders.map((rider) => (
                            <div key={rider.id} className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[16px] p-5 flex flex-col sm:flex-row items-center sm:items-start gap-5 max-w-md shadow-sm">
                                {/* Rider Avatar */}
                                <div className="relative flex-shrink-0">
                                    <img src={rider.avatar} alt="Rider Avatar" className="w-14 h-14 rounded-full object-cover border border-[#CBD5E1]" />
                                </div>
                                {/* Rider details */}
                                <div className="flex-grow flex flex-col gap-2 text-center sm:text-left">
                                    <h4 className="text-[16px] font-bold text-[#1E293B]">{rider.name}</h4>
                                    <div className="text-[13.5px] text-[#64748B] font-medium flex items-center justify-center sm:justify-start gap-1">
                                        Phone : <span className="font-semibold text-[#1E293B]">{rider.phone}</span>
                                        {rider.phone && (
                                            <a href={`tel:${rider.phone}`} className="bg-[#003EB7] text-white hover:bg-[#002D87] text-[10px] font-bold px-2.5 py-1 rounded-full ml-2 transition-colors">Call</a>
                                        )}
                                    </div>
                                    <div className="text-[13.5px] text-[#64748B] font-medium">
                                        Hub : <span className="font-semibold text-[#1E293B]">{rider.hub}</span>
                                    </div>
                                    <div className="text-[13.5px] text-[#64748B] font-medium">
                                        Hub Contact : <span className="font-semibold text-[#1E293B]">{rider.hubContact}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            {/* tracking info */}
            <h2 className="text-[24px] font-bold text-[#334155] mb-6">Tracking Updates</h2>
            {/* Updates Timeline */}
            <div className="bg-white rounded-[16px] shadow-[0_4px_20px_rgba(0,0,0,0.03)] p-6 lg:p-12">
                <div className="relative max-w-4xl">
                    {/* Vertical Line perfectly centered with the circles */}
                    <div className="absolute top-2 bottom-6 left-[237px] md:left-[257px] w-12 flex justify-center track-border-style">
                        <div className="w-[2px] h-full bg-[#22C55E]" />
                    </div>
                    <div className="flex flex-col gap-12">
                        {trackingUpdates.map((update) => (
                            <div key={update.id} className="relative flex items-start gap-[142px] tracking-style">
                                <div className="w-[95px] md:w-[115px] flex-shrink-0 text-left md:text-right pt-0.5 pr-0 md:pr-2">
                                    <div className="text-[13px] md:text-[14px] font-medium text-[#003EB7]">
                                        {update.date}
                                    </div>
                                    <div className="text-[12px] md:text-[13px] text-[#003EB7] mt-0.5">
                                        {update.time}
                                    </div>
                                </div>
                                <div className="w-12 flex-shrink-0 flex justify-center relative z-10 pt-[2px]">
                                    <div className="flex items-center justify-center">
                                        <svg width={35} height={35} viewBox="0 0 35 35" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M34.0833 17.4168C34.0833 8.21208 26.6214 0.750164 17.4167 0.750164C8.21192 0.750164 0.75 8.21208 0.75 17.4168C0.75 26.6216 8.21192 34.0835 17.4167 34.0835C26.6214 34.0835 34.0833 26.6216 34.0833 17.4168Z" fill="white" stroke="#0FA02A" strokeWidth="1.5" />
                                            <path d="M10.75 18.2503L14.9167 22.417L24.0833 12.417" stroke="#0FA02A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                </div>
                                <div className="flex-1 pt-1 pl-0 md:pl-2">
                                    <div className="text-[13.5px] md:text-[14px] text-[#64748B]">
                                        {update.message}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}