import React, { useState } from 'react';
import Sidebar from '../../component/admin-panel/common/Sidebar';
import DashboardNav from '../../component/admin-panel/common/DashboardNav';
import ModeratorTable from '../../component/admin-panel/ModeratorTable';
import AddNewModerator from '../../component/admin-panel/AddNewModerator';

export default function Moderator() {
  const [showAddNew, setShowAddNew] = useState(false);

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
            {showAddNew ? (
              <AddNewModerator onBack={() => setShowAddNew(false)} />
            ) : (
              <div className="dashboard-container" id="moderator-list">
                <div className="dashboard-header flex justify-between items-end mb-8">
                  <div className="header-left-content">
                    <h1 className="text-[32px] font-bold mb-2 text-[#111827]">Moderator Lists</h1>
                  </div>
                  <button onClick={() => setShowAddNew(true)} id="show-add-moderator" className="flex items-center gap-2 export-btn bg-[#003EB7] text-white border-none px-8 py-3 rounded-full font-semibold text-sm cursor-pointer hover:bg-[#002D87] transition-all shadow-sm">
                    <svg width={24} height={24} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 8V16M16 12L8 12" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12Z" stroke="white" strokeWidth="1.5" />
                    </svg>
                    Add new</button>
                </div>
                <ModeratorTable />
              </div>
            )}
          </main>
        </div>
      </div>

    </>
  );
}
