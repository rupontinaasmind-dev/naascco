export default function CallToAction() {
    return (
        <section className="bg-[#F8FAFC] py-16 md:py-24">
            <div className="main-container">
                <div className="cta-background rounded-[32px] overflow-hidden relative shadow-sm px-6 py-16 md:py-20">
                    <div className="flex flex-col items-center justify-center text-center relative z-10 w-full">
                        <h2 className="text-3xl md:text-4xl lg:text-[44px] font-bold text-white mb-5 tracking-tight">
                            Ready To Ship Smarter?
                        </h2>
                        <p className="text-white/95 text-[15px] md:text-base max-w-[800px] mx-auto mb-10 font-medium">
                            Enjoy a free 14-day trial, no credit card needed. Get set up in just 5 minutes and start delivering smarter right away.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 w-full sm:w-auto">
                            <button className="bg-white text-[#3AB0D6] hover:bg-gray-50 transition-all duration-300 font-semibold px-8 py-[14px] rounded-full w-full sm:w-auto shadow-sm text-[15px]">
                                Become a Merchant
                            </button>
                            <button className="bg-transparent border border-white/80 text-white hover:bg-white/10 transition-all duration-300 font-semibold px-8 py-[14px] rounded-full w-full sm:w-auto text-[15px]">
                                Join as Rider
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}