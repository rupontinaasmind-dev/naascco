import React from 'react';

const tabs = [
    { key: 'all', label: 'All' },
    { key: 'listbydate', label: 'List by Date' },
    { key: 'pending', label: 'Approval Pending' },
    { key: 'delivered', label: 'Delivered' },
    { key: 'partly delivered', label: 'Partly Delivered' },
    { key: 'cancelled', label: 'Cancelled' },
    { key: 'in review', label: 'In Review' },
    { key: 'exceptional', label: 'Exceptional' },
];

export default function FilterTabs({ activeTab, onTabChange }) {
    return (
        <div className="filter-tabs flex flex-wrap gap-2.5 mb-10">
            {tabs.map((tab) => (
                <button
                    key={tab.key}
                    id={tab.key === 'listbydate' ? 'list-by-date-tab' : undefined}
                    className={`filter-tab ${activeTab === tab.key ? 'active' : ''}`}
                    onClick={() => onTabChange(tab.key)}
                >
                    {tab.label}
                </button>
            ))}
        </div>
    );
}
