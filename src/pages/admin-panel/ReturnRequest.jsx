import React, { useState } from 'react';
import ReturnRequestTable from '../../component/admin-panel/ReturnRequestTable';
import DashboardNav from '../../component/admin-panel/common/DashboardNav';
import Sidebar from '../../component/admin-panel/common/Sidebar';

const filterButtons = [
  { id: 'pending', label: 'Pending' },
  { id: 'delivered', label: 'Confirmed' },
  { id: 'cancelled', label: 'Cancelled' },
  { id: 'exceptional', label: 'Exceptional' },
  { id: 'all', label: 'All' },
];

export default function ReturnRequest() {
  const [activeTab, setActiveTab] = useState('pending');

  return (
    <>
      <div className="body-wrap">
        <div className="app-container flex min-h-screen">
          {/* sidebar */}
          <Sidebar />
          {/* <!-- Main Content --> */}
          <main className="main-content flex-1 flex flex-col relative transition-all duration-300">
            {/* <!-- Top Bar --> */}
            <DashboardNav />

            {/* Dashboard Body */}
            <div className="dashboard-container">
              <div className="dashboard-header flex justify-between items-center mb-10 flex-wrap gap-6">
                <h1 className="text-[32px] font-bold text-[#111827] tracking-tight">Return Requests</h1>
                <div className="header-actions flex items-center gap-4 flex-wrap">
                  <div className="date-filter-box">
                    <input type="text" defaultValue="05-05-2026" readOnly />
                    <i className="far fa-calendar-alt" />
                  </div>
                  <button className="btn-download-excel">Download Excel</button>
                </div>
              </div>
              {/* Filter Tabs */}
              <div className="filter-tabs flex flex-wrap gap-3 mb-10">
                {filterButtons.map(btn => (
                  <button
                    key={btn.id}
                    onClick={() => setActiveTab(btn.id)}
                    className={`cancellation-filter-tab ${activeTab === btn.id ? 'active' : ''}`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
              <ReturnRequestTable activeTab={activeTab} />
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
