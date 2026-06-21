import React from 'react';
import Sidebar from '../../component/admin-panel/common/Sidebar';
import DashboardNav from '../../component/admin-panel/common/DashboardNav';

export default function Dashboard() {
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
              <div className="dashboard-header flex justify-between items-end mb-8">
                <div className="header-left-content">
                  <h1 className="text-[32px] font-bold mb-2 text-[#111827]">Dashboard</h1>
                  <p className="text-[15px] text-[#6B7280] font-medium">Wednesday, 09 April 2026 Live operational
                    overview</p>
                </div>
                <button className="export-btn bg-[#003EB7] text-white border-none px-8 py-3 rounded-full font-semibold text-sm cursor-pointer hover:bg-[#002D87] transition-all shadow-sm">Export
                  Report</button>
              </div>

              {/* Stats Grid */}
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon-box blue">
                    <i className="fas fa-box" />
                  </div>
                  <div className="stat-arrow">
                    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1={7} y1={17} x2={17} y2={7} />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </div>
                  <span className="stat-value">248</span>
                  <p className="stat-label">Today Parcels</p>
                  <div className="stat-trend">
                    <span className="trend-up" style={{ color: '#10B981', background: '#ECFDF5', padding: '2px 6px', borderRadius: '4px' }}>12%</span>
                    <span className="trend-neutral" style={{ marginLeft: '4px' }}>vs yesterday</span>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon-box blue" style={{ background: '#F1F5F9' }}>
                    <i className="fas fa-motorcycle" style={{ color: '#003EB7' }} />
                  </div>
                  <div className="stat-arrow">
                    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1={7} y1={17} x2={17} y2={7} />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </div>
                  <span className="stat-value">89</span>
                  <p className="stat-label">Delivered Today</p>
                  <div className="stat-trend">
                    <span className="trend-up" style={{ color: '#10B981', background: '#ECFDF5', padding: '2px 6px', borderRadius: '4px' }}>36%</span>
                    <span className="trend-neutral" style={{ marginLeft: '4px' }}>success rate</span>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon-box blue" style={{ background: '#F1F5F9' }}>
                    <i className="fas fa-wallet" style={{ color: '#003EB7' }} />
                  </div>
                  <div className="stat-arrow">
                    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1={7} y1={17} x2={17} y2={7} />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </div>
                  <span className="stat-value">$1450</span>
                  <p className="stat-label">COD Pending</p>
                  <div className="stat-trend">
                    <span className="trend-neutral">Across 14 merchants</span>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon-box blue" style={{ background: '#F1F5F9' }}>
                    <i className="fas fa-motorcycle" style={{ color: '#003EB7' }} />
                  </div>
                  <div className="stat-arrow">
                    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1={7} y1={17} x2={17} y2={7} />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </div>
                  <span className="stat-value">248</span>
                  <p className="stat-label">Active Riders</p>
                  <div className="stat-trend">
                    <span className="trend-up" style={{ color: '#10B981', background: '#ECFDF5', padding: '2px 6px', borderRadius: '4px' }}>28 online</span>
                    <span className="trend-neutral" style={{ marginLeft: '4px' }}>now</span>
                  </div>
                </div>
              </div>

              {/* Middle Section */}
              <div className="dashboard-grid-2">
                {/* Map Card */}
                <div className="card">
                  <div className="card-header">
                    <h3 className="card-title">Live Rider Map</h3>
                    <span className="badge badge-green">28 Online</span>
                  </div>
                  <div className="map-container">
                    {/* Simulated Map Elements */}
                    <div className="map-marker transit" style={{ top: '30%', left: '20%' }} />
                    <div className="map-marker delivering" style={{ top: '40%', left: '50%' }} />
                    <div className="map-marker transit" style={{ top: '60%', left: '30%' }} />
                    <div className="map-marker transit" style={{ top: '70%', left: '70%' }} />
                    <div className="map-marker delivering" style={{ top: '20%', left: '80%' }} />
                    <div className="map-marker center" style={{ top: '50%', left: '40%' }} />
                    <div className="map-controls">
                      <button className="map-control-btn">+</button>
                      <button className="map-control-btn">-</button>
                    </div>
                    <div className="map-legend">
                      <div className="legend-item">
                        <div className="dot" style={{ backgroundColor: '#3B82F6' }} />
                        <span>In transit</span>
                      </div>
                      <div className="legend-item">
                        <div className="dot" style={{ backgroundColor: '#10B981' }} />
                        <span>Delivering</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Chart Card */}
                <div className="card">
                  <div className="card-header">
                    <h3 className="card-title">Delivery Volume</h3>
                    <div className="chart-toggle">
                      <button className="toggle-btn active">7-Days</button>
                      <button className="toggle-btn">30-Days</button>
                    </div>
                  </div>
                  <div className="chart-container">
                    <div className="chart-bar-wrap">
                      <div className="chart-bar striped" style={{ height: '60%' }} />
                      <span className="chart-label">SAT</span>
                    </div>
                    <div className="chart-bar-wrap">
                      <div className="chart-bar striped" style={{ height: '70%' }} />
                      <span className="chart-label">SUN</span>
                    </div>
                    <div className="chart-bar-wrap">
                      <div className="chart-bar active" style={{ height: '90%' }} />
                      <span className="chart-label">MON</span>
                    </div>
                    <div className="chart-bar-wrap">
                      <div className="chart-bar striped" style={{ height: '40%' }} />
                      <span className="chart-label">TUS</span>
                    </div>
                    <div className="chart-bar-wrap">
                      <div className="chart-bar striped" style={{ height: '65%' }} />
                      <span className="chart-label">WED</span>
                    </div>
                    <div className="chart-bar-wrap">
                      <div className="chart-bar striped" style={{ height: '55%' }} />
                      <span className="chart-label">THU</span>
                    </div>
                    <div className="chart-bar-wrap">
                      <div className="chart-bar active" style={{ height: '100%' }} />
                      <span className="chart-label">FRI</span>
                    </div>
                  </div>
                  <div className="chart-stats">
                    <div className="chart-stat-item">
                      <span className="chart-stat-value">93.4%</span>
                      <span className="chart-stat-label">Success rate</span>
                    </div>
                    <div className="chart-stat-item">
                      <span className="chart-stat-value">4.1h</span>
                      <span className="chart-stat-label">Avg. delivery</span>
                    </div>
                    <div className="chart-stat-item">
                      <span className="chart-stat-value">$8K</span>
                      <span className="chart-stat-label">Revenue today</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Section */}
              <div className="dashboard-grid-bottom">
                {/* Pending Issues */}
                <div className="card">
                  <div className="card-header">
                    <h3 className="card-title">Pending Issues</h3>
                  </div>
                  <div className="issue-item warning">
                    <span className="issue-title">3 unassigned pickups</span>
                    <span className="issue-desc">Requested over 2 hours ago</span>
                  </div>
                  <div className="issue-item danger">
                    <span className="issue-title">5 failed deliveries</span>
                    <span className="issue-desc">Pending re-attempt or return</span>
                  </div>
                  <div className="issue-item info">
                    <span className="issue-title">2 open support tickets</span>
                    <span className="issue-desc">Awaiting admin response</span>
                  </div>
                </div>

                {/* Top Riders */}
                <div className="card">
                  <div className="card-header">
                    <h3 className="card-title">Top Performing Riders</h3>
                  </div>
                  <div className="rider-item">
                    <div className="rider-left">
                      <img src="https://i.pravatar.cc/150?u=1" alt="Rider" className="rider-avatar" />
                      <div>
                        <span className="rider-name">Mohammad Rakib</span>
                        <span className="rider-meta">312 deliveries 94.2%</span>
                      </div>
                    </div>
                    <div className="rider-rating">
                      <i className="fas fa-star" />
                      <span>4.9</span>
                    </div>
                  </div>
                  <div className="rider-item">
                    <div className="rider-left">
                      <img src="https://i.pravatar.cc/150?u=2" alt="Rider" className="rider-avatar" />
                      <div>
                        <span className="rider-name">Mohammad Rakib</span>
                        <span className="rider-meta">312 deliveries 94.2%</span>
                      </div>
                    </div>
                    <div className="rider-rating">
                      <i className="fas fa-star" />
                      <span>4.9</span>
                    </div>
                  </div>
                  <div className="rider-item">
                    <div className="rider-left">
                      <img src="https://i.pravatar.cc/150?u=3" alt="Rider" className="rider-avatar" />
                      <div>
                        <span className="rider-name">Mohammad Rakib</span>
                        <span className="rider-meta">312 deliveries 94.2%</span>
                      </div>
                    </div>
                    <div className="rider-rating">
                      <i className="fas fa-star" />
                      <span>4.9</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
