import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

export const notifications = [
    {
        id: 1,
        icon: 'fas fa-wallet',
        text: 'The receivable amount of $2,415 for invoice #INV-8821 has been credited to your account',
        time: '20:48 , 18 Dec 2026',
        isRead: false,
    },
    {
        id: 2,
        icon: 'fas fa-wallet',
        text: 'The receivable amount of $2,415 for invoice #INV-8821 has been credited to your account',
        time: '20:48 , 18 Dec 2026',
        isRead: false,
    },
    {
        id: 3,
        icon: 'fas fa-wallet',
        text: 'The receivable amount of $2,415 for invoice #INV-8821 has been credited to your account',
        time: '20:48 , 18 Dec 2026',
        isRead: true,
    },
    {
        id: 4,
        icon: 'fas fa-wallet',
        text: 'The receivable amount of $2,415 for invoice #INV-8821 has been credited to your account',
        time: '20:48 , 18 Dec 2026',
        isRead: true,
    },
    {
        id: 5,
        icon: 'fas fa-wallet',
        text: 'The receivable amount of $2,415 for invoice #INV-8821 has been credited to your account',
        time: '20:48 , 18 Dec 2026',
        isRead: true,
    },

]

const profileMenuItems = [
    {
        id: 1,
        icon: 'far fa-user',
        text: 'My Account',
        url: '#',
    },
    {
        id: 2,
        icon: 'far fa-lock',
        text: 'Change Password',
        url: '#',
    },
    {
        id: 3,
        icon: 'far fa-clock',
        text: 'Login History',
        url: '#',
    },
    {
        id: 4,
        icon: 'far fa-shield-alt',
        text: 'Two Factor Auth',
        url: '#',
    },
    {
        id: 5,
        icon: 'fas fa-cog',
        text: 'Settings',
        url: '#',
    },
    {
        id: 6,
        icon: 'far fa-sign-out-alt',
        text: 'Logout',
        url: '#',
    },
]

export default function DashboardNav() {
    const [isSticky, setIsSticky] = useState(false);
    const [activeMobileDropdown, setActiveMobileDropdown] = useState(null);
    const searchInputRef = useRef(null);
    const navRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 24) {
                setIsSticky(true);
            } else {
                setIsSticky(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleOutsideClick = (e) => {
            if (navRef.current && !navRef.current.contains(e.target)) {
                setActiveMobileDropdown(null);
            }
        };
        document.addEventListener('click', handleOutsideClick);
        return () => document.removeEventListener('click', handleOutsideClick);
    }, []);

    const handleSearchClick = (e) => {
        if (window.innerWidth <= 768) {
            if (e.target !== searchInputRef.current) {
                searchInputRef.current?.focus();
            }
        }
    };

    const toggleNotification = (e) => {
        if (window.innerWidth <= 992) {
            e.stopPropagation();
            setActiveMobileDropdown(prev => prev === 'notification' ? null : 'notification');
        }
    };

    const toggleProfile = (e) => {
        if (window.innerWidth <= 992) {
            e.stopPropagation();
            setActiveMobileDropdown(prev => prev === 'profile' ? null : 'profile');
        }
    };

    return (
        <>
            {/* <!-- Top Bar --> */}
            <header className={`top-bar ${isSticky ? 'is-stuck' : ''}`} ref={navRef}>
                <div className="top-bar-left flex items-center gap-4 flex-1">
                    <button id="mobile-sidebar-toggle" className="mobile-sidebar-toggle">
                        <i className="fas fa-bars"></i>
                    </button>
                    <div
                        className="search-box gap-2 flex items-center bg-white border border-[#E2E8F0] rounded-full p-2 w-full max-w-[400px]"
                        onClick={handleSearchClick}>
                        <i className="fas fa-search text-[#94A3B8]"></i>
                        <input name="search" id="search" type="text" placeholder="Search consignment"
                            className="bg-transparent border-none outline-none text-sm w-full text-[#64748B]"
                            ref={searchInputRef} />
                    </div>
                </div>
                <div className="top-bar-right flex items-center gap-4">
                    {/* <!-- Balance Widget --> */}
                    <div
                        className="balance-widget flex items-center bg-white border border-[#E2E8F0] rounded-full p-1 pl-6 gap-8">
                        <span className="text-[#1E293B] font-semibold text-sm whitespace-nowrap">0 $</span>
                        <button
                            className="details-btn bg-[#003EB7] text-white rounded-full px-6 py-2 text-xs font-bold hover:bg-[#002D87] transition-all">Details</button>
                    </div>

                    {/* <!-- Language Switcher --> */}
                    <div
                        className="header-icon flex items-center justify-center bg-white border border-[#E2E8F0] rounded-full w-11 h-11 cursor-pointer text-[#64748B] font-bold text-xs hover:bg-slate-50 hover:text-[#003EB7] transition-all">
                        EN
                    </div>

                    <div
                        className="notification-bell header-icon flex items-center justify-center bg-white border border-[#E2E8F0] rounded-full w-11 h-11 cursor-pointer text-[#003EB7] hover:bg-slate-50 transition-all"
                        onClick={toggleNotification}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                            xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M2.52992 14.394C2.31727 15.7471 3.268 16.6862 4.43205 17.1542C8.89481 18.9486 15.1052 18.9486 19.5679 17.1542C20.732 16.6862 21.6827 15.7471 21.4701 14.394C21.3394 13.5625 20.6932 12.8701 20.2144 12.194C19.5873 11.2975 19.525 10.3197 19.5249 9.27941C19.5249 5.2591 16.1559 2 12 2C7.84413 2 4.47513 5.2591 4.47513 9.27941C4.47503 10.3197 4.41272 11.2975 3.78561 12.194C3.30684 12.8701 2.66061 13.5625 2.52992 14.394Z"
                                stroke="#023FA3" strokeWidth="1.5" strokeLinecap="round"
                                strokeLinejoin="round" />
                            <path d="M9 21C9.79613 21.6219 10.8475 22 12 22C13.1525 22 14.2039 21.6219 15 21"
                                stroke="#023FA3" strokeWidth="1.5" strokeLinecap="round"
                                strokeLinejoin="round" />
                        </svg>

                        {/* <!-- Notification Dropdown --> */}
                        <div className={`notification-dropdown ${activeMobileDropdown === 'notification' ? 'show-mobile' : ''}`}>
                            <div className="notif-header">
                                <h3>Notification</h3>
                            </div>
                            <div className="notif-filters">
                                <div className="notif-filter-btn active">All</div>
                                <div className="notif-filter-btn outline">Unread</div>
                            </div>
                            <div className="notif-list">
                                {/* <!-- Item 1 --> */}
                                {notifications.map((item, index) => (
                                    <div className="notif-item" key={index}>
                                        <div className="notif-icon">
                                            <i className={item.icon}></i>
                                        </div>
                                        <div className="notif-content">
                                            <div className="notif-text">{item.text}</div>
                                            <div className="notif-time">{item.time}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="notif-footer">
                                <Link to="/notification" className="see-all-notif">See all notification</Link>
                            </div>
                        </div>
                    </div>
                    <div className="user-profile" onClick={toggleProfile}>
                        <img src="https://i.pravatar.cc/150?u=yeasin" alt="User Avatar"
                            className="user-avatar w-11 h-11 rounded-full border border-[#E2E8F0] cursor-pointer" />

                        {/* <!-- Profile Dropdown --> */}
                        <div className={`profile-dropdown ${activeMobileDropdown === 'profile' ? 'show-mobile' : ''}`}>
                            {profileMenuItems.map((item, index) => (
                                <a href={item.url} className="profile-item" key={index}>
                                    <i className={item.icon}></i>
                                    <span>{item.text}</span>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </header>

        </>
    );
}