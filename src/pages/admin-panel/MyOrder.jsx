import React from 'react';
import MyOrderTable from '../../component/admin-panel/MyOrderTable';
import Sidebar from '../../component/admin-panel/common/Sidebar';
import DashboardNav from '../../component/admin-panel/common/DashboardNav';

export default function MyOrder() {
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
            <div className="dashboard-container">
              <MyOrderTable id="my-orders-list-view" />
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
