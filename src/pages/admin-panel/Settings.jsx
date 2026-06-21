import React from 'react';
import SettingsEditCard from '../../component/admin-panel/SettingsEditCard';
import SettingsProfile from '../../component/admin-panel/SettingsProfile';
import Sidebar from '../../component/admin-panel/common/Sidebar';
import DashboardNav from '../../component/admin-panel/common/DashboardNav';

export default function Settings() {
  const [activeEditField, setActiveEditField] = React.useState(null);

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
              <div className="dashboard-header flex justify-between items-end mb-8">
                <div className="header-left-content">
                  <h1 className="text-[32px] font-bold mb-2 text-[#111827]">Settings</h1>
                </div>
                <button className="export-btn bg-[#003EB7] text-white border-none px-8 py-3 rounded-full font-semibold text-sm cursor-pointer hover:bg-[#002D87] transition-all shadow-sm">Settings</button>
              </div>

              {!activeEditField ? (
                /* Settings Card */
                <SettingsProfile onEditClick={(label, value) => setActiveEditField({ label, value })} />
              ) : (
                /* Change Form Card */
                <SettingsEditCard fieldData={activeEditField} onBack={() => setActiveEditField(null)} />
              )}

            </div>
          </main>
        </div>
      </div>
    </>
  );
}
