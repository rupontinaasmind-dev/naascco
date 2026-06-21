import React, { useState, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

import merchant1 from '../../assets/images/merchant-1.png';
import merchant2 from '../../assets/images/merchant-2.png';
import merchant3 from '../../assets/images/merchant-3.png';
import merchantComp1 from '../../assets/images/merchant-comp1.png';
import merchantComp2 from '../../assets/images/merchant-comp2.png';
import merchantComp3 from '../../assets/images/merchant-comp3.png';

export default function Merchant() {
    const swiperRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const testimonials = [
        {
            id: 1,
            name: "Sarah Johnson",
            role: "CEO",
            avatar: merchant1,
            company: merchantComp1,
            rating: "5.0/5.0",
            text: '"The WhatsApp tracking updates alone reduced our customer support calls by 60%. Our buyers love knowing exactly where their order is."'
        },
        {
            id: 2,
            name: "Leslie Alexander",
            role: "Sales Manager",
            avatar: merchant2,
            company: merchantComp2,
            rating: "5.0/5.0",
            text: '"COD withdrawal to bKash within 24 hours is a game changer, We used to wait 5-7 days with our old courier. Cash flow has improved massively."'
        },
        {
            id: 3,
            name: "Albert Flores",
            role: "Founder",
            avatar: merchant3,
            company: merchantComp3,
            rating: "5.0/5.0",
            text: '"The API integration with our WooCommerce store took less than 2 hours. Orders now automatically create shipments zero manual entry."'
        }
    ];

    // Duplicate testimonials so Swiper can infinitely loop on desktop
    const sliderItems = [...testimonials, ...testimonials.map(t => ({ ...t, id: t.id + 3 }))];

    return (
        <section className="bg-white py-20 md:py-24">
            <div className="main-container">
                {/* Header */}
                <div className="text-center mb-14">
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#FF9D28]"></div>
                        <span className="text-[#FF9D28] font-bold text-sm tracking-wider uppercase">TESTIMONIALS</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-[#333333] tracking-tight">
                        What Merchants Say
                    </h2>
                </div>

                {/* Slider */}
                <Swiper
                    ref={swiperRef}
                    modules={[Autoplay]}
                    spaceBetween={24}
                    slidesPerView={1}
                    breakpoints={{
                        768: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    autoplay={{ delay: 5000, disableOnInteraction: false }}
                    loop={true}
                    onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                    className="merchant-swiper"
                >
                    {sliderItems.map((testimonial) => (
                        <SwiperSlide key={testimonial.id} className="h-auto">
                            <div className="bg-[#FAFAFB] rounded-[24px] p-8 border border-gray-100 hover:shadow-md transition-shadow duration-300 flex flex-col h-full">
                                {/* Card Header */}
                                <div className="flex justify-between items-center mb-6">
                                    <div className="flex items-center gap-4">
                                        <img
                                            src={testimonial.avatar}
                                            alt={testimonial.name}
                                            className="w-14 h-14 rounded-full object-cover"
                                        />
                                        <div>
                                            <h4 className="font-bold text-[#333333] text-[17px] mb-1">{testimonial.name}</h4>
                                            <p className="text-[#FF9D28] text-[13px] font-semibold">{testimonial.role}</p>
                                        </div>
                                    </div>
                                    <img
                                        src={testimonial.company}
                                        alt="Company Logo"
                                        className="h-6 object-contain max-w-[80px]"
                                    />
                                </div>

                                {/* Rating */}
                                <div className="flex items-center gap-2 mb-5">
                                    <svg className="w-5 h-5 text-[#FF9D28]" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                    <span className="text-[#666666] font-semibold text-[15px]">{testimonial.rating}</span>
                                </div>

                                {/* Text */}
                                <p className="text-[#777777] text-[15px] leading-relaxed flex-grow">
                                    {testimonial.text}
                                </p>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Custom Pagination */}
                <div className="flex justify-center items-center gap-3 mt-8">
                    {[0, 1, 2].map((idx) => (
                        <div
                            key={idx}
                            onClick={() => {
                                if (swiperRef.current && swiperRef.current.swiper) {
                                    swiperRef.current.swiper.slideToLoop(idx);
                                }
                            }}
                            className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${(activeIndex % 3) === idx
                                ? 'bg-[#3AB0D6]'
                                : 'bg-[#E2E8F0] hover:bg-gray-300'
                                }`}
                        ></div>
                    ))}
                </div>
            </div>
        </section>
    );
}