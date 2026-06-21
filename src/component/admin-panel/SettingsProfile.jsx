const EditIcon = () => (
    <svg width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M11.7284 3.23796C12.3494 2.56515 12.6599 2.22875 12.9898 2.03252C13.7859 1.55905 14.7662 1.54432 15.5756 1.99368C15.9111 2.17991 16.2311 2.50685 16.8712 3.16072C17.5113 3.81458 17.8313 4.14152 18.0136 4.48419C18.4535 5.31101 18.4391 6.31241 17.9756 7.12567C17.7835 7.46271 17.4542 7.77989 16.7956 8.41426L8.95918 15.962C7.71105 17.1641 7.08699 17.7652 6.30704 18.0699C5.52709 18.3745 4.66966 18.3521 2.9548 18.3072L2.72147 18.3011C2.19941 18.2875 1.93838 18.2807 1.78665 18.1085C1.63491 17.9363 1.65563 17.6704 1.69706 17.1386L1.71956 16.8498C1.83617 15.353 1.89447 14.6047 2.18675 13.9319C2.47903 13.2592 2.98319 12.713 3.99151 11.6205L11.7284 3.23796Z" stroke="#023FA3" strokeWidth="1.25" strokeLinejoin="round" />
        <path d="M10.834 3.3335L16.6673 9.16683" stroke="#023FA3" strokeWidth="1.25" strokeLinejoin="round" />
        <path d="M11.667 18.3335L18.3337 18.3335" stroke="#023FA3" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const profileFields = [
    { label: "User Id", value: "7PLK9D23", editable: false },
    { label: "Company Name", value: "NAAS", editable: true },
    { label: "Owner Name", value: "NAAS", editable: true },
    { label: "Primary Number", value: "01999887766", editable: true },
    { label: "Contact Number", value: "01999887766", editable: true },
    { label: "Email", value: "talha.naasmind@gmail.com", editable: true, breakAll: true },
    { label: "Address", value: "Mirpur", editable: true },
];

const toggleFields = [
    { label: "Data Entry Lock", defaultChecked: false },
    { label: "Amount Update Lock", defaultChecked: false },
    { label: "Consignment Data View Lock", defaultChecked: true },
];

export default function SettingsProfile({ onEditClick }) {
    return (
        <>
            {/* Settings Card */}
            <div id="settings-main-card" className="bg-white rounded-[20px] shadow-[0_2px_10px_rgba(0,0,0,0.02)] p-8 w-[380px]">
                {/* Profile */}
                <div className="flex items-center mb-6">
                    <div className="relative">
                        <div className="rounded-full bg-[#F1F5F9] p-[32px] flex items-center justify-center">
                            {/* Cart SVG */}
                            <svg width={56} height={56} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M18.6667 37.3334H35.6142C46.0851 37.3334 47.6776 30.7554 49.6091 21.1613C50.1661 18.394 50.4447 17.0104 49.7748 16.0886C49.1049 15.1667 47.8209 15.1667 45.2528 15.1667H14" stroke="#023FA3" strokeWidth="3.5" strokeLinecap="round" />
                                <path d="M18.6663 37.3334L12.55 8.20158C12.0307 6.12413 10.1641 4.66675 8.02272 4.66675H5.83301" stroke="#023FA3" strokeWidth="3.5" strokeLinecap="round" />
                                <path d="M20.72 37.3335H19.76C16.5788 37.3335 14 40.0198 14 43.3335C14 43.8858 14.4298 44.3335 14.96 44.3335H40.8333" stroke="#023FA3" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                                <circle cx="24.5" cy="47.8335" r="3.5" stroke="#023FA3" strokeWidth="3.5" />
                                <circle cx="40.833" cy="47.8335" r="3.5" stroke="#023FA3" strokeWidth="3.5" />
                            </svg>
                        </div>
                        {/* Image Icon */}
                        <label className="absolute bottom-[8px] right-[-8px] p-[10px] bg-white rounded-md flex items-center justify-center">
                            <input type="file" accept="image/*" className="hidden" />
                            <svg width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <circle cx="6.25" cy="6.25" r="1.25" stroke="#141B34" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M2.08301 9.99992C2.08301 6.26797 2.08301 4.40199 3.24238 3.24262C4.40175 2.08325 6.26772 2.08325 9.99967 2.08325C13.7316 2.08325 15.5976 2.08325 16.757 3.24262C17.9163 4.40199 17.9163 6.26797 17.9163 9.99992C17.9163 13.7319 17.9163 15.5978 16.757 16.7572C15.5976 17.9166 13.7316 17.9166 9.99967 17.9166C6.26772 17.9166 4.40175 17.9166 3.24238 16.7572C2.08301 15.5978 2.08301 13.7319 2.08301 9.99992Z" stroke="#141B34" strokeWidth="1.25" />
                                <path d="M4.16602 17.5C7.80973 13.1458 11.8944 7.40333 17.9139 11.2853" stroke="#141B34" strokeWidth="1.25" />
                            </svg>
                        </label>
                    </div>
                </div>
                <div className="w-full h-px bg-[#F1F5F9] mb-6"></div>
                {/* Info List */}
                <div className="space-y-[20px] text-[14px]">
                    {profileFields.map((field) => (
                        <div key={field.label} className="flex items-center gap-[16px]">
                            <span className="text-[#64748B] shrink-0">{field.label} :</span>
                            {field.editable ? (
                                <div className="flex items-center gap-2">
                                    <span className={`font-bold text-[#1E293B]${field.breakAll ? " break-all" : ""}`}>{field.value}</span>
                                    <button 
                                        className="edit-trigger flex items-center justify-center hover:opacity-70 transition-all" 
                                        onClick={() => onEditClick(field.label, field.value)}
                                        data-field={field.label} 
                                        data-value={field.value}
                                    >
                                        <EditIcon />
                                    </button>
                                </div>
                            ) : (
                                <span className="font-bold text-[#1E293B]">{field.value}</span>
                            )}
                        </div>
                    ))}
                    {/* Toggles */}
                    <div className="pt-2 space-y-[20px]">
                        {toggleFields.map((toggle) => (
                            <div key={toggle.label} className="flex items-center gap-[16px]">
                                <span className="text-[#64748B]">{toggle.label} :</span>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" className="sr-only peer" defaultChecked={toggle.defaultChecked} />
                                    <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#7065f0]">
                                    </div>
                                </label>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}