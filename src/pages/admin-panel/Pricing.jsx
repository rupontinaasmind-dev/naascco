import React from 'react';
import PricingLeft from '../../component/admin-panel/PricingLeft';
import PricingRight from '../../component/admin-panel/PricingRight';
import Sidebar from '../../component/admin-panel/common/Sidebar';
import DashboardNav from '../../component/admin-panel/common/DashboardNav';

export default function Pricing() {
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
              <div className="dashboard-header mb-8">
                <div className="header-left-content">
                  <h1 className="text-2xl md:text-[32px] font-bold mb-2 text-[#111827]">Calculate Your Delivery
                    Charge</h1>
                  <p className="text-[15px] text-[#64748B] font-medium">You can easily calculate your delivery
                    charge here</p>
                </div>
              </div>
              <div className="pricing-grid">
                {/* Left Side: Calculator */}
                <PricingLeft />
                {/* Right Side: Info */}
                <PricingRight />
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
