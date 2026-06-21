import React, { useState } from 'react';
// Using blog1.png as a placeholder since the specific FAQ image was not found in assets
import faqImage from "../../assets/images/faq.jpg";

const faqs = [
    {
        question: "How do I get started as a merchant?",
        answer: "Sign up using the merchant registration form, verify your phone and email via OTP, and you're ready to create shipments. The free 14-day trial includes 50 parcels with no credit card required."
    },
    {
        question: "How fast is COD withdrawal to bKash or Nagad?",
        answer: "Withdrawals are typically processed within 24 hours after the delivery is successfully completed and the COD amount is collected."
    },
    {
        question: "What happens if a delivery fails?",
        answer: "If a delivery fails, our rider will attempt to deliver the parcel again on the next working day. We allow up to 3 delivery attempts before returning the parcel to the merchant."
    },
    {
        question: "Can I integrate with WooCommerce or Shopify?",
        answer: "Yes, we provide seamless integration plugins for both WooCommerce and Shopify to automate your order syncing and tracking."
    },
    {
        question: "Which cities do you currently deliver to?",
        answer: "We currently cover all major cities in Bangladesh including Dhaka, Chattogram, Sylhet, Rajshahi, Khulna, Barishal, and more."
    },
    {
        question: "How is the delivery charge calculated?",
        answer: "Delivery charges are calculated based on the parcel's weight, dimensions, and the delivery destination (inside or outside Dhaka)."
    }
];

export default function Faq() {
    const [openIndex, setOpenIndex] = useState(0);

    const toggleFaq = (index) => {
        setOpenIndex(openIndex === index ? -1 : index);
    };

    return (
        <section className="bg-white py-16 md:py-24">
            <div className="main-container">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="flex items-center justify-center gap-2 mb-3">
                        <div className="w-2 h-2 rounded-full bg-[#F59E0B]"></div>
                        <span className="text-[#F59E0B] font-semibold text-sm tracking-wider uppercase">FAQ</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-[#2D3748] mb-4">
                        Everything You Need to Know
                    </h2>
                    <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto">
                        Everything you need to know about our courier service. Need help? Contact support.
                    </p>
                </div>

                {/* Content Layout */}
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">

                    {/* Image Column */}
                    <div className="w-full lg:w-1/2 rounded-3xl overflow-hidden shadow-sm h-[350px] lg:h-[550px]">
                        <img
                            src={faqImage}
                            alt="FAQ Box Person"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* FAQ Accordion Column */}
                    <div className="w-full lg:w-1/2 flex flex-col gap-4">
                        {faqs.map((faq, index) => {
                            const isOpen = openIndex === index;
                            return (
                                <div
                                    key={index}
                                    className={`rounded-2xl border transition-all duration-300 overflow-hidden cursor-pointer ${isOpen
                                            ? 'bg-[#F0F5FA] border-transparent shadow-sm'
                                            : 'bg-white border-gray-100 shadow-sm hover:border-gray-200 hover:shadow-md'
                                        }`}
                                    onClick={() => toggleFaq(index)}
                                >
                                    <div className="px-6 py-5 flex justify-between items-center">
                                        <h3 className={`font-semibold text-[15px] md:text-[16px] ${isOpen ? 'text-gray-900' : 'text-gray-700'}`}>
                                            {faq.question}
                                        </h3>
                                        <div className="ml-4 flex-shrink-0 text-gray-500">
                                            {isOpen ? (
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                                </svg>
                                            ) : (
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
                                                </svg>
                                            )}
                                        </div>
                                    </div>

                                    <div
                                        className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-48 pb-5 opacity-100' : 'max-h-0 opacity-0'
                                            }`}
                                    >
                                        <p className="text-gray-500 text-sm leading-relaxed">
                                            {faq.answer}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}