import React from 'react';

import Sidebar from '../../component/admin-panel/common/Sidebar';
import DashboardNav from '../../component/admin-panel/common/DashboardNav';
import PickupRequestTable from '../../component/admin-panel/PickupRequestTable';
import PickupRequestCards from '../../component/admin-panel/PickupRequestCards';


export default function PickupRequest2() {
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
              <div className="dashboard-header mb-4">
                <h1 className="text-[28px] font-bold text-[#111827] tracking-tight">Pickup Request</h1>
              </div>
              <PickupRequestCards />
              <PickupRequestTable />
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
