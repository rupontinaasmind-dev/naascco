import React, { useState } from 'react';

import ConsignmentTable from '../../component/admin-panel/ConsignmentTable';
import ListByDate from '../../component/admin-panel/ListByDate';
import FilterTabs from '../../component/admin-panel/FilterTabs';
import Sidebar from '../../component/admin-panel/common/Sidebar';
import DashboardNav from '../../component/admin-panel/common/DashboardNav';

import { consignmentsData } from '../../component/admin-panel/ConsignmentTable';

export default function Consignment() {
  const [activeTab, setActiveTab] = useState('all');

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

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
              {activeTab !== 'listbydate' && (
                <>
                  <div className="dashboard-header mb-4">
                    <h1 className="text-[28px] font-bold text-[#111827] tracking-tight">Consignments</h1>
                  </div>
                  <FilterTabs activeTab={activeTab} onTabChange={handleTabChange} />
                </>
              )}
              {activeTab === 'listbydate' ? (
                <ListByDate consignmentsData={consignmentsData} onBack={() => handleTabChange('all')} />
              ) : (
                <ConsignmentTable consignmentsData={consignmentsData} activeTab={activeTab} />
              )}
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
