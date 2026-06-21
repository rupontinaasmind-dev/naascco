const passwordFields = [
    { placeholder: "Current Password" },
    { placeholder: "New Password (min 8 chars)" },
    { placeholder: "Confirm Password" }
];
const helperText = [
    "Min 8 characters, uppercase, lowercase, numbers, symbols.",
    "You cannot reuse your last 2 passwords.",
    "An OTP will be sent to your registered mobile number to confirm."
];

export default function ChangePassForm() {
    return (
        <>
            <div className="bg-white rounded-[24px] p-8 md:p-10 border border-[#F1F5F9] max-w-[540px]">
                <div className="pb-5 mb-8 border-b border-[#F1F5F9]">
                    <h1 className="text-[24px] font-bold text-[#111827]">Change Password</h1>
                </div>
                <form id="change-password-form">
                    <div className="space-y-4 mb-8">
                        {passwordFields.map((field, index) => (
                            <div key={index} className="flex items-center gap-2 w-full pl-4 pr-4 py-3.5 bg-white border border-[#E2E8F0] rounded-xl text-[#1E293B] placeholder-[#94A3B8] outline-none focus:border-[#003EB7] transition-all">
                                <svg width={24} height={24} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M14.491 15.5H14.5M9.5 15.5H9.50897" stroke="#6A6A6A" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M4.26781 18.8447C4.49269 20.515 5.87613 21.8235 7.55966 21.9009C8.97627 21.966 10.4153 22 12 22C13.5847 22 15.0237 21.966 16.4403 21.9009C18.1239 21.8235 19.5073 20.515 19.7322 18.8447C19.879 17.7547 20 16.6376 20 15.5C20 14.3624 19.879 13.2453 19.7322 12.1553C19.5073 10.485 18.1239 9.17649 16.4403 9.09909C15.0237 9.03397 13.5847 9 12 9C10.4153 9 8.97627 9.03397 7.55966 9.09909C5.87613 9.17649 4.49269 10.485 4.26781 12.1553C4.12105 13.2453 4 14.3624 4 15.5C4 16.6376 4.12105 17.7547 4.26781 18.8447Z" stroke="#6A6A6A" strokeWidth="1.5" />
                                    <path d="M7.5 9V6.5C7.5 4.01472 9.51472 2 12 2C14.4853 2 16.5 4.01472 16.5 6.5V9" stroke="#6A6A6A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                <input className="overflow-hidden w-full outline-none" type="password" placeholder={field.placeholder} />
                            </div>
                        ))}
                    </div>
                    {/* Helper Text */}
                    <div className="space-y-2 mb-10 text-[#64748B] text-[13px]">
                        {helperText.map((text, index) => (
                            <p key={index}>{text}</p>
                        ))}
                    </div>
                    <button type="submit" className="bg-[#003EB7] text-white w-full py-4 rounded-full font-bold text-sm hover:bg-[#002D87] transition-all">
                        Send OTP &amp; Continue
                    </button>
                </form>
            </div>
        </>
    );
}