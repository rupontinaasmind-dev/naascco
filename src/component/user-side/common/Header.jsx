import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../../../assets/images/logo.png';
import logoWhite from '../../../assets/images/logo-white.png';

const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/getintouch' },
    { label: 'Pricing', path: '/userpricing' },
    { label: 'Feature', path: '/feature' },
    { label: 'Track a Parcel', path: '/tracking' },
    { label: 'Contact', path: '/contact' },
];

export default function Header({ theme = "light", noBorder = false }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [isSticky, setIsSticky] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsSticky(window.scrollY > 80);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (menuOpen) {
            document.body.classList.add('no-scroll');
            document.documentElement.classList.add('no-scroll');
        } else {
            document.body.classList.remove('no-scroll');
            document.documentElement.classList.remove('no-scroll');
        }
        
        return () => {
            document.body.classList.remove('no-scroll');
            document.documentElement.classList.remove('no-scroll');
        };
    }, [menuOpen]);

    const isDark = !isSticky && theme === "dark";

    return (
        <header
            className={`${isSticky
                ? 'fixed right-0 left-0 header-slide-down pb-[10px] z-50'
                : 'relative top-0 left-0 w-full transition-all duration-10000 '
                }`}
        >
            <div className={` ${isSticky ? "max-w-[1400px] mx-auto px-[15px] " : "main-container"}`}>
                <div className={`flex items-center justify-between transition-all duration-500 py-[36px] max-[575px]:py-[22px] ${!noBorder ? 'border-b' : ''} ${isSticky
                    ? 'bg-white/95 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.08)] px-[50px] max-[575px]:px-[30px] rounded-[50px] border-transparent'
                    : `bg-transparent rounded-0 ${isDark ? 'border-white/30' : 'border-[#D9D9D9]'}`
                    }`}>

                    {/* Logo */}
                    <Link to="/" className="flex-shrink-0">
                        <img
                            src={isDark ? logoWhite : logo}
                            alt="Naascco Logo"
                            className="h-10 max-[575px]:h-8 w-auto object-contain transition-all duration-300"
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden min-[992px]:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`text-[15px] font-medium transition-colors duration-200 whitespace-nowrap ${location.pathname === link.path
                                    ? (isDark ? 'text-white' : 'text-[#084298]')
                                    : (isDark ? 'text-gray-200 hover:text-white' : 'text-[#374151] hover:text-[#084298]')
                                    }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Login Button (Desktop) */}
                    <div className="hidden min-[992px]:flex items-center">
                        <Link
                            to="/createmerchant"
                            className={`flex items-center gap-2 text-[14px] font-semibold px-6 py-2.5 rounded-full transition-colors duration-300 ${isDark ? 'bg-[#084298] hover:bg-[#1A3A8F] text-white' : 'bg-[#1A3A8F] hover:bg-[#0f2d7a] text-white'}`}
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            Login
                        </Link>
                    </div>

                    {/* Mobile Hamburger */}
                    <button
                        className="min-[992px]:hidden flex flex-col gap-1.5 p-2"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span className={`block w-6 h-0.5 transition-all duration-300 ${isDark ? 'bg-white' : 'bg-gray-700'} ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                        <span className={`block w-6 h-0.5 transition-all duration-300 ${isDark ? 'bg-white' : 'bg-gray-700'} ${menuOpen ? 'opacity-0' : ''}`}></span>
                        <span className={`block w-6 h-0.5 transition-all duration-300 ${isDark ? 'bg-white' : 'bg-gray-700'} ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                    </button>
                </div>

                {/* Mobile Menu Backdrop */}
                {menuOpen && (
                    <div 
                        className="fixed inset-0 bg-black/50 z-[99] min-[992px]:hidden"
                        onClick={() => setMenuOpen(false)}
                    ></div>
                )}

                {/* Mobile Menu Sidebar */}
                <div 
                    className={`fixed top-0 left-0 h-screen w-[280px] bg-[#F7F7F7] z-[100] transform transition-transform duration-300 ease-in-out flex flex-col min-[992px]:hidden shadow-2xl ${
                        menuOpen ? 'translate-x-0' : '-translate-x-full'
                    }`}
                >
                    <div className="flex items-center justify-between p-6 border-b border-gray-200">
                        <img src={logo} alt="Naascco Logo" className="h-8 w-auto object-contain" />
                        <button 
                            onClick={() => setMenuOpen(false)}
                            className="p-2 text-gray-500 hover:text-gray-700 bg-white rounded-full shadow-sm"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    <nav className="flex flex-col gap-2 p-6 overflow-y-auto">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                onClick={() => setMenuOpen(false)}
                                className={`px-4 py-3 rounded-lg text-[15px] font-medium transition-colors duration-200 ${location.pathname === link.path
                                        ? 'text-[#084298] bg-blue-50/80 shadow-sm'
                                        : 'text-[#374151] hover:text-[#084298] hover:bg-white'
                                    }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                    
                    <div className="p-6 mt-auto border-t border-gray-200">
                        <Link
                            to="/createmerchant"
                            onClick={() => setMenuOpen(false)}
                            className="flex items-center justify-center gap-2 text-[14px] font-semibold w-full py-3.5 rounded-xl transition-colors duration-300 bg-[#1A3A8F] hover:bg-[#0f2d7a] text-white shadow-md"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            Login
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
}