import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import TrackParcelIncomingTable, { trackParcelIncomingData } from '../../component/admin-panel/TrackParcelIncomingTable';
import Sidebar from '../../component/admin-panel/common/Sidebar';
import DashboardNav from '../../component/admin-panel/common/DashboardNav';
import TrackParcelDateFilterTable from '../../component/admin-panel/TrackParcelDateFilterTable';
import DateModal from '../../component/admin-panel/common/DateModal';

export default function TrackParcel() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fromDateStrParam = searchParams.get('fromDate');
  const fromTimeStrParam = searchParams.get('fromTime') || '00:00';
  const toDateStrParam = searchParams.get('toDate');
  const toTimeStrParam = searchParams.get('toTime') || '23:59';

  const isFiltered = Boolean(fromDateStrParam && toDateStrParam);
  const activeView = isFiltered ? 'filtered' : 'summary';

  let filteredData = [];
  let dateRange = { from: '', to: '' };

  if (isFiltered) {
    const fromDT = new Date(`${fromDateStrParam}T${fromTimeStrParam}`);
    const toDT = new Date(`${toDateStrParam}T${toTimeStrParam}`);

    const formatDT = (dt) => {
      const dateStr = dt.toLocaleDateString('en-CA').replace(/-/g, '/');
      const timeStr = dt.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }).toLowerCase();
      return `${dateStr} , ${timeStr}`;
    };

    dateRange = {
      from: formatDT(fromDT),
      to: formatDT(toDT)
    };

    // FILTER THE DATA DYNAMICALLY — dates are now YYYY-MM-DD
    filteredData = trackParcelIncomingData.filter(item => {
      const itemDT = new Date(`${item.date}T00:00:00`);
      return itemDT >= fromDT && itemDT <= toDT;
    });
  }

  const handleApplyFilter = (filterData) => {
    setSearchParams({
      fromDate: filterData.fromDateStr,
      fromTime: filterData.fromTimeStr,
      toDate: filterData.toDateStr,
      toTime: filterData.toTimeStr
    });
    setIsModalOpen(false);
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
              {activeView === 'summary' ? (
                <TrackParcelIncomingTable onOpenModal={() => setIsModalOpen(true)} />
              ) : (
                <TrackParcelDateFilterTable 
                  data={filteredData} 
                  dateRange={dateRange} 
                  onBackToSummary={() => setSearchParams({})} 
                />
              )}
            </div>
            
          </main>
        </div>
        
        <DateModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          onApply={handleApplyFilter} 
        />
      </div>
    </>
  );
}
