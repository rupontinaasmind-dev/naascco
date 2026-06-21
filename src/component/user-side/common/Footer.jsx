import React from 'react';
import logoWhite from '../../../assets/images/logo-white.png';
import { Link } from 'react-router-dom';

const socialIcons = [
    {
        label: "Facebook",
        link: "#",
        width: "14",
        height: "14",
        svgPath: "M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951z"
    },
    {
        label: "X (Twitter)",
        link: "#",
        width: "13",
        height: "13",
        svgPath: "M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865l8.875 11.633Z"
    },
    {
        label: "LinkedIn",
        link: "#",
        width: "13",
        height: "13",
        svgPath: "M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z"
    }
];

const footerSections = [
    {
        title: "COMPANY",
        links: [
            { name: "About us", url: "#" },
            { name: "Blog", url: "#" },
            { name: "Feature", url: "#" },
            { name: "Track a Parcel", url: "#" }
        ]
    },
    {
        title: "SERVICES",
        links: [
            { name: "Same-day delivery", url: "#" },
            { name: "Express delivery", url: "#" },
            { name: "Bulk shipping", url: "#" },
            { name: "API integration", url: "#" }
        ]
    },
    {
        title: "HELP",
        links: [
            { name: "Track parcel", url: "#" },
            { name: "FAQ", url: "#" },
            { name: "Contact us", url: "#" },
            { name: "Privacy policy", url: "#" }
        ]
    }
];

const bottomLinks = [
    { name: "Privacy", url: "#" },
    { name: "Terms", url: "#" }
];

export default function Footer() {
    return (
        <footer className="footer-container">
            <div className="main-container py-16">
                <div className="flex flex-col md:flex-row justify-between gap-12 lg:gap-24">
                    {/* Left Section: Logo & Text */}
                    <div className="md:w-5/12 lg:w-4/12">
                        <img src={logoWhite} alt="Naascco Logo" className="h-8 mb-6" />
                        <p className="text-gray-400 text-[14px] leading-relaxed mb-8 pr-4">
                            Bangladesh's most intelligent courier management platform. Delivering parcels smarter, faster and more reliably since 2024.
                        </p>
                        {/* Social Icons */}
                        <div className="flex gap-4">
                            {socialIcons.map((icon, index) => (
                                <Link key={index} to={icon.link} className="footer-social-icon" aria-label={icon.label}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width={icon.width} height={icon.height} fill="currentColor" viewBox="0 0 16 16">
                                        <path d={icon.svgPath} />
                                    </svg>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Right Section: Links */}
                    <div className="flex flex-wrap justify-between sm:justify-start sm:gap-16 lg:gap-32">
                        {footerSections.map((section, index) => (
                            <div key={index} className="w-1/2 sm:w-auto mb-8 sm:mb-0">
                                <h3 className="footer-heading">{section.title}</h3>
                                <ul className="flex flex-col">
                                    {section.links.map((link, linkIndex) => (
                                        <li key={linkIndex}>
                                            <Link to={link.url} className="footer-link">{link.name}</Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Footer Bottom */}
            <div className="footer-bottom py-6">
                <div className="main-container flex flex-col sm:flex-row justify-between items-center text-[13px] text-gray-400 italic">
                    <p className="mb-4 sm:mb-0">@ 2026 NaasccoCourier Pro. All rights reserved.</p>
                    <div className="flex gap-8">
                        {bottomLinks.map((link, index) => (
                            <Link key={index} to={link.url} className="hover:text-white transition-colors">
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}