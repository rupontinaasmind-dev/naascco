import React, { useState } from 'react';

export default function Notifications({ notifications }) {
    const [filter, setFilter] = useState('all');

    const filteredNotifications = notifications.filter(notif => {
        if (filter === 'unread') return !notif.isRead;
        return true;
    });

    return (
        <>
            <div className="max-w-[1200px]">
                <h1 className="text-[32px] font-bold text-[#111827] mb-8">Notification</h1>
                {/* Tabs */}
                <div className="flex items-center gap-3 mb-10">
                    <button
                        className={`px-4 py-1.5 rounde d-full text-[14px] font-bold transition-all ${filter === 'all' ? 'bg-[#003EB7] text-white hover:bg-[#002D87]' : 'border border-[#003EB7] text-[#003EB7] hover:bg-blue-50'}`}
                        onClick={() => setFilter('all')}
                    >
                        All
                    </button>
                    <button
                        className={`px-4 py-1.5 rounded-full text-[14px] font-bold transition-all ${filter === 'unread' ? 'bg-[#003EB7] text-white hover:bg-[#002D87]' : 'border border-[#003EB7] text-[#003EB7] hover:bg-blue-50'}`}
                        onClick={() => setFilter('unread')}
                    >
                        Unread
                    </button>
                </div>
                {/* Notification List */}
                <div className="space-y-6">
                    {filteredNotifications.length > 0 ? (
                        filteredNotifications.map((notif) => (
                            <div key={notif.id} className="bg-white p-8 rounded-[12px] shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] hover:shadow-md transition-shadow cursor-pointer">
                                <p className={`text-[22px] leading-[1.6] mb-4 ${notif.isRead ? 'text-[#4B5563] font-medium' : 'text-[#111827] font-bold'}`}>
                                    {notif.text}
                                </p>
                                <span className="text-[#9CA3AF] text-[14px] font-medium">{notif.time}</span>
                            </div>
                        ))
                    ) : (
                        <p className="text-[#4B5563]">No notifications found.</p>
                    )}
                </div>
            </div>
        </>
    );
}