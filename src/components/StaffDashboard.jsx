import React from 'react';
import Navbar from './Navbar';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import HealthMetricsChart from './HealthMetricsChart';
import RiskDistributionChart from './RiskDistributionChart';
import MetricsStatusCards from './MetricsStatusCards';
import TimeRangeFilter from './TimeRangeFilter';
import AlertsTrendChart from './AlertsTrendChart';

export default function StaffDashboard() {
  const navigate = useNavigate();
  const { user } = useUser();

  const handleLogout = () => {
    sessionStorage.removeItem('user');
    sessionStorage.removeItem('userName');
    sessionStorage.removeItem('userEmail');
    sessionStorage.removeItem('userRole');
    navigate('/');
  };

  return (
    <div className="w-full min-h-screen transition-colors duration-300" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }} role="application" aria-label="Staff Dashboard">
      <a href="#main-content" className="skip-to-main" tabIndex="0">Skip to main content</a>
      <Navbar onLogout={handleLogout} />

      <main id="main-content" className="w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <section className="mb-8" role="region" aria-label="Welcome section">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">Welcome, {user.name || 'Staff'}!</h1>
          <p className="text-slate-400 mt-2 text-sm sm:text-base">Manage patient registrations and records</p>
        </section>

        {/* Quick Stats */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8" role="region" aria-label="Staff statistics">
          <div className="card-hover bg-slate-800 rounded-lg border border-slate-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">Total Patients</p>
                <p className="text-3xl font-bold text-white mt-2">256</p>
              </div>
              <div className="w-12 h-12 bg-cyan-900/30 rounded-lg flex items-center justify-center border border-cyan-500/30">
                <svg className="w-6 h-6 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="card-hover bg-slate-800 rounded-lg border border-slate-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">Daily Appointments</p>
                <p className="text-3xl font-bold text-white mt-2">35</p>
              </div>
              <div className="w-12 h-12 bg-green-900/30 rounded-lg flex items-center justify-center border border-green-500/30">
                <svg className="w-6 h-6 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v2h16V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

          <div className="card-hover bg-slate-800 rounded-lg border border-slate-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">Pending Tasks</p>
                <p className="text-3xl font-bold text-white mt-2">12</p>
              </div>
              <div className="w-12 h-12 bg-purple-900/30 rounded-lg flex items-center justify-center border border-purple-500/30">
                <svg className="w-6 h-6 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5 13a3 3 0 105 5H5a1 1 0 010-2h3.586L3.293 9.293a1 1 0 111.414-1.414L10.586 12H7a1 1 0 010-2h8a1 1 0 100-2H5a3 3 0 00-3 3z" />
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* Widgets Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card-hover bg-slate-800 rounded-lg border border-slate-700 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Today's Tasks</h3>
            <div className="space-y-3">
              {[
                { task: 'Verify patient documents', status: 'Pending' },
                { task: 'Schedule appointments', status: 'In Progress' },
                { task: 'Update patient records', status: 'Pending' },
                { task: 'Process insurance claims', status: 'Pending' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg border border-slate-600/50">
                  <p className="text-white font-medium">{item.task}</p>
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${item.status === 'Pending' ? 'bg-yellow-900/50 text-yellow-300 border border-yellow-600/50' : 'bg-cyan-900/50 text-cyan-300 border border-cyan-600/50'
                    }`}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="card-hover bg-slate-800 rounded-lg border border-slate-700 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              <button className="p-4 bg-cyan-900/30 hover:bg-cyan-900/50 rounded-lg transition text-sm font-medium text-cyan-400 border border-cyan-500/30 hover:border-cyan-500/50">
                👤 Register Patient
              </button>
              <button className="p-4 bg-green-900/30 hover:bg-green-900/50 rounded-lg transition text-sm font-medium text-green-400 border border-green-500/30 hover:border-green-500/50">
                📅 Schedule Apt.
              </button>
              <button className="p-4 bg-purple-900/30 hover:bg-purple-900/50 rounded-lg transition text-sm font-medium text-purple-400 border border-purple-500/30 hover:border-purple-500/50">
                📋 Update Records
              </button>
              <button className="p-4 bg-orange-900/30 hover:bg-orange-900/50 rounded-lg transition text-sm font-medium text-orange-400 border border-orange-500/30 hover:border-orange-500/50">
                📞 Call Patient
              </button>
            </div>
          </div>
        </div>

        {/* Staff Performance Analytics */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-white mb-6">Monitor patient health trends and alert patterns</h2>

          {/* Time Range Filter */}
          <TimeRangeFilter onSelectRange={(range) => console.log('Selected range:', range)} />

          {/* Staff Performance Cards */}
          <MetricsStatusCards data={[
            {
              label: 'Efficient Processing',
              percentage: 92,
              icon: '✓',
              color: '#10b981',
              bgColor: '#dcfce7'
            },
            {
              label: 'Average Response Time',
              percentage: 87,
              icon: '⚡',
              color: '#f59e0b',
              bgColor: '#fed7aa'
            },
            {
              label: 'Patient Satisfaction',
              percentage: 95,
              icon: '⭐',
              color: '#3b82f6',
              bgColor: '#dbeafe'
            }
          ]} />

          {/* Staff Performance Metrics */}
          <HealthMetricsChart data={[
            { metric: 'Appointments Processed', baseline: 320, current: 345 },
            { metric: 'Patient Registrations', baseline: 85, current: 98 },
            { metric: 'Records Updated', baseline: 230, current: 268 },
            { metric: 'Calls Handled', baseline: 156, current: 189 }
          ]} />

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Patient Alerts Managed */}
            <AlertsTrendChart data={{
              weeks: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
              alerts: [16, 19, 17, 22],
              threshold: [18, 18, 18, 18]
            }} />

            {/* Patient Population Risk */}
            <RiskDistributionChart data={{
              lowRisk: 58,
              mediumRisk: 27,
              highRisk: 15
            }} />
          </div>
        </div>
      </main>
    </div>
  );
}
