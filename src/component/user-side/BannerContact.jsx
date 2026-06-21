import Header from "./common/Header";
import bgImage from "../../assets/images/banner-contact.jpg";

export default function BannerContact() {
    return (
        <section className="px-[12px] md:px-[24px] pt-[24px] pb-[40px]">
            <div
                className="w-full h-[520px] rounded-[30px] md:rounded-[40px] overflow-hidden relative bg-center bg-cover bg-no-repeat shadow-[0_4px_20px_rgba(0,0,0,0.05)]"
                style={{ backgroundImage: `url(${bgImage})` }}>

                {/* Dark overlay for better text readability */}
                <div className="absolute inset-0 bg-black/70"></div>

                {/* Header with dark theme to show white text/logo */}
                <div className="relative z-20">
                    <Header theme="dark" />
                </div>

                <div className="main-container relative z-10 pt-[60px] pb-[100px] md:pt-[100px] md:pb-[140px]">
                    <div className="text-center">
                        <h1 className="text-[44px] md:text-[56px] leading-[1.2] font-semibold text-white mb-4 tracking-tight">
                            Everything your business needs
                        </h1>
                        <p className="text-white/90 text-[15px] md:text-[16px] leading-relaxed mx-auto max-w-[600px]">
                            Streamline your online business with tools tailored for Bangladesh’s logistics, payments, and customer behavior.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    )
}