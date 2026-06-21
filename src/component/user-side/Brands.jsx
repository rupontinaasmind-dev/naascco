import trustedBy1 from "../../assets/images/trusted-by1.png";
import trustedBy2 from "../../assets/images/trusted-by2.png";
import trustedBy3 from "../../assets/images/trusted-by3.png";
import trustedBy4 from "../../assets/images/trusted-by4.png";
import trustedBy5 from "../../assets/images/trusted-by5.png";
import trustedBy6 from "../../assets/images/trusted-by6.png";

const brands = [
    { id: 1, src: trustedBy1, alt: "Brand 1" },
    { id: 2, src: trustedBy2, alt: "Brand 2" },
    { id: 3, src: trustedBy3, alt: "Brand 3" },
    { id: 4, src: trustedBy4, alt: "Brand 4" },
    { id: 5, src: trustedBy5, alt: "Brand 5" },
    { id: 6, src: trustedBy6, alt: "Brand 6" },
];

// Duplicate brands to create a seamless infinite loop
const allBrands = [...brands, ...brands];

export default function Brands() {
    return (
        <section className="bg-[#F8FBFF] py-12 md:py-16">
            <div className="main-container">
                <div className="mb-8">
                    <h2 className="text-center text-[24px] md:text-base font-bold text-[#2C2C2C] leading-[40px] uppercase">
                        Trusted by Client
                    </h2>
                </div>

                {/* Slider Wrapper with fade masks on both sides */}
                <div className="relative overflow-hidden border-y border-[#D9D9D9] py-[24px]" >
                    {/* Left fade mask */}
                    <div className="absolute left-0 top-0 h-full w-24 md:w-36 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
                    {/* Right fade mask */}
                    <div className="absolute right-0 top-0 h-full w-24 md:w-36 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

                    {/* Scrolling Track */}
                    <div className="flex brand-slider-track">
                        {allBrands.map((brand, index) => (
                            <div
                                key={index}
                                className="flex-shrink-0 flex items-center justify-center px-10 md:px-16"
                            >
                                <img
                                    src={brand.src}
                                    alt={brand.alt}
                                    className=" transition-all duration-300"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}