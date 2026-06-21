import React from 'react';
import Notifications from '../../component/admin-panel/Notifications';
import Sidebar from '../../component/admin-panel/common/Sidebar';
import DashboardNav from '../../component/admin-panel/common/DashboardNav';
import { notifications } from '../../component/admin-panel/common/DashboardNav';

export default function Notification() {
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
              <Notifications notifications={notifications} />
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
