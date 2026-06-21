import React from 'react';
import Sidebar from '../../component/admin-panel/common/Sidebar';
import DashboardNav from '../../component/admin-panel/common/DashboardNav';
import { PaymentDetailsSummary } from '../../component/admin-panel/PaymentDetailsSummary';

export default function PaymentDetails() {
  return (


    <div className="body-wrap">
      <div className="app-container flex min-h-screen">
        {/* sidebar */}
        <Sidebar />
        {/* <!-- Main Content --> */}
        <main className="main-content flex-1 flex flex-col relative transition-all duration-300">
          {/* <!-- Top Bar --> */}
          <DashboardNav />
          <div className="dashboard-container">
            <PaymentDetailsSummary id="payment-summary-view" />

          </div>
        </main>
      </div>
    </div>

  );
}
