import PickupRequestTable from "./PickupRequestTable";

const pickupTypes = [
    {
        type: "Regular",
        time: "24h",
        icon: "fas fa-box"
    },
    {
        type: "Express",
        time: "8h",
        icon: "fas fa-paper-plane"
    },
    {
        type: "Multiple Pickup",
        time: "24h",
        icon: "fas fa-truck-pickup"
    },
    {
        type: "Pick N Drop",
        time: "24h",
        icon: "fas fa-map-marker-alt"
    }
];

export default function PickupRequestCards() {
    return (
        <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
                {pickupTypes.map((pickup, index) => (
                    <div key={index} data-pickup-type={pickup.type} className="pickup-type-card bg-white rounded-[20px] p-5 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-[#F1F5F9] flex flex-col justify-between h-[140px] cursor-pointer hover:shadow-md transition-all group">
                        <div className="flex justify-between items-start w-full">
                            <div className="pickup-card-icon w-11 h-11 rounded-[12px] bg-[#F8FAFC] flex items-center justify-center text-[#003EB7] text-[18px]">
                                <i className={pickup.icon} />
                            </div>
                            <div className="pickup-card-arrow w-7 h-7 rounded-full bg-[#F8FAFC] flex items-center justify-center text-[#003EB7] group-hover:bg-[#003EB7] group-hover:text-white transition-colors">
                                <i className="fas fa-arrow-right -rotate-45 text-[11px]" />
                            </div>
                        </div>
                        <div className="mt-auto">
                            <div className="text-[22px] font-bold text-[#1E293B] leading-none mb-1.5">{pickup.time}</div>
                            <div className="text-[13px] font-medium text-[#64748B]">{pickup.type}</div>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}