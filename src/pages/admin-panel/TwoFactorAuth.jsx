import React from 'react';
import TwoFactorTabs from '../../component/admin-panel/TwoFactorTabs';
import DashboardNav from '../../component/admin-panel/common/DashboardNav';
import Sidebar from '../../component/admin-panel/common/Sidebar';

export default function TwoFactorAuth() {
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
              <TwoFactorTabs />
            </div>
          </main>
        </div>
      </div>

    </>
  );
}
