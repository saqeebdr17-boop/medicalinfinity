import React, { useState } from 'react';
import Navbar from './Navbar';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import HealthMetricsChart from './HealthMetricsChart';
import RiskDistributionChart from './RiskDistributionChart';
import MetricsStatusCards from './MetricsStatusCards';
import TimeRangeFilter from './TimeRangeFilter';
import AlertsTrendChart from './AlertsTrendChart';

export default function PatientDashboard() {
  const navigate = useNavigate();
  const { user, getInitials } = useUser();
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      title: 'Critical Heart Rate Spike',
      message: 'Patient Joe Bloggs had a heart rate of 190 bpm, immediate attention required.',
      severity: 'CRITICAL',
      timestamp: 'Just now',
      read: false
    },
    {
      id: 2,
      title: 'Elevated Blood Pressure',
      message: 'Patient Mary Smith recorded a blood pressure of 180/120.',
      severity: 'WARNING',
      timestamp: '30m ago',
      read: false
    },
    {
      id: 3,
      title: 'Routine Checkup Overdue',
      message: 'Patient John Doe has not scheduled a checkup in over 1 year.',
      severity: 'NORMAL',
      timestamp: '2h ago',
      read: false
    }
  ]);

  const [newAlert, setNewAlert] = useState({ title: '', message: '', severity: 'NORMAL' });

  const [exportStatus, setExportStatus] = useState('Ready to Request');
  const [exportHistory, setExportHistory] = useState([
    {
      id: 1,
      date: '2024-03-10',
      status: 'Ready for Download',
      statusColor: '#10b981',
      statusBg: '#d1fae5'
    },
    {
      id: 2,
      date: '2024-02-15',
      status: 'Request Failed',
      statusColor: '#ef4444',
      statusBg: '#fee2e2'
    }
  ]);

  const handleLogout = () => {
    sessionStorage.removeItem('user');
    navigate('/');
  };

  const handleRequestDataExport = () => {
    const today = new Date().toISOString().split('T')[0];
    const newExport = {
      id: exportHistory.length + 1,
      date: today,
      status: 'Processing...',
      statusColor: '#f59e0b',
      statusBg: '#fef3c7'
    };
    setExportHistory([newExport, ...exportHistory]);
    setExportStatus('Request Submitted');

    // Simulate processing delay
    setTimeout(() => {
      setExportHistory(prev => prev.map(item =>
        item.id === newExport.id
          ? { ...item, status: 'Ready for Download', statusColor: '#10b981', statusBg: '#d1fae5' }
          : item
      ));
      setExportStatus('Ready to Request');
    }, 3000);
  };

  const handleAddAlert = (e) => {
    e.preventDefault();
    if (newAlert.title && newAlert.message) {
      const alert = {
        id: alerts.length + 1,
        title: newAlert.title,
        message: newAlert.message,
        severity: newAlert.severity,
        timestamp: 'Just now',
        read: false
      };
      setAlerts([alert, ...alerts]);
      setNewAlert({ title: '', message: '', severity: 'NORMAL' });
    }
  };

  const handleMarkAsRead = (id) => {
    setAlerts(alerts.map(a => a.id === id ? { ...a, read: true } : a));
  };

  const getAlertColor = (severity) => {
    switch (severity) {
      case 'CRITICAL':
        return { bg: '#dc2626', text: '#fff' };
      case 'WARNING':
        return { bg: '#b45309', text: '#fff' };
      case 'NORMAL':
        return { bg: '#3f4859', text: '#fff' };
      default:
        return { bg: '#3f4859', text: '#fff' };
    }
  };

  return (
    <div className="w-full min-h-screen transition-colors duration-300" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }} role="application" aria-label="Patient Dashboard">
      <a href="#main-content" className="skip-to-main" tabIndex="0">Skip to main content</a>
      <Navbar onLogout={handleLogout} />

      <main id="main-content" className="w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <section className="mb-8" role="region" aria-label="Welcome section">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
              <span className="text-2xl font-bold text-white">{getInitials()}</span>
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                Welcome, {user.name || 'Patient'}!
              </h1>
              <p className="text-slate-400 mt-2 text-sm sm:text-base">Manage your health and appointments</p>
            </div>
          </div>
        </section>

        {/* Quick Stats */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8" role="region" aria-label="Health statistics" >
          <div className="card-hover bg-slate-800 rounded-lg border border-slate-700 p-6" role="region" aria-label="Upcoming appointments: 2">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">Upcoming Appointments</p>
                <p className="text-3xl font-bold text-white mt-2" aria-live="polite">2</p>
              </div>
              <div className="w-12 h-12 bg-cyan-900/30 rounded-lg flex items-center justify-center border border-cyan-500/30">
                <svg className="w-6 h-6 text-cyan-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v2h16V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

          <div className="card-hover bg-slate-800 rounded-lg border border-slate-700 p-6" role="region" aria-label="Medical records: 5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">Medical Records</p>
                <p className="text-3xl font-bold text-white mt-2" aria-live="polite">5</p>
              </div>
              <div className="w-12 h-12 bg-green-900/30 rounded-lg flex items-center justify-center border border-green-500/30">
                <svg className="w-6 h-6 text-green-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 6a1 1 0 011-1h12a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zm0 8a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="card-hover bg-slate-800 rounded-lg border border-slate-700 p-6" role="region" aria-label="Active prescriptions: 3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">Active Prescriptions</p>
                <p className="text-3xl font-bold text-white mt-2" aria-live="polite">3</p>
              </div>
              <div className="w-12 h-12 bg-purple-900/30 rounded-lg flex items-center justify-center border border-purple-500/30">
                <svg className="w-6 h-6 text-purple-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M6.672 1.911a1 1 0 10-1.932.518l.259.966a1 1 0 001.932-.518l-.26-.966zM2.429 4.74a1 1 0 10-.517 1.932l.966.259a1 1 0 00.517-1.932l-.966-.259zm14.514 0l-.966.259a1 1 0 00.517 1.932l.966-.259a1 1 0 00-.517-1.932zM18.72 5.67a1 1 0 10-1.932-.518l-.26.966a1 1 0 101.932.518l.26-.966zm2.144 6.33c0 .893-.36 1.74-.999 2.378a.5.5 0 01-.707-.707A2 2 0 1010 10a.5.5 0 01-.707.707A2.5 2.5 0 1020 12z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* Widgets Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8" role="region" aria-label="Appointments and actions">
          <div className="card-hover bg-slate-800 rounded-lg border border-slate-700 p-6" role="region" aria-label="Upcoming appointments list">
            <h3 className="text-lg font-semibold text-white mb-4">Upcoming Appointments</h3>
            <div className="space-y-3" role="list">
              {[
                { doctor: 'Dr. Michael Brown', date: '22 Jan 2026', time: '10:00 AM', type: 'Check-up' },
                { doctor: 'Dr. Emily Wilson', date: '29 Jan 2026', time: '2:30 PM', type: 'Follow-up' }
              ].map((apt, idx) => (
                <div key={idx} className="p-4 bg-slate-700/50 rounded-lg border-l-4 border-cyan-500" role="listitem" aria-label={`Appointment with ${apt.doctor} for ${apt.type} on ${apt.date} at ${apt.time}`}>
                  <p className="font-semibold text-white">{apt.doctor}</p>
                  <p className="text-sm text-slate-400">{apt.type}</p>
                  <p className="text-sm text-cyan-400 mt-2">{apt.date} at {apt.time}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card-hover bg-slate-800 rounded-lg border border-slate-700 p-6" role="region" aria-label="Quick actions menu">
            <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
            <div className="space-y-2" role="list">
              <button className="w-full p-3 bg-cyan-900/30 hover:bg-cyan-900/50 rounded-lg transition text-sm font-medium text-cyan-400 text-left border border-cyan-500/30 hover:border-cyan-500/50" role="listitem" aria-label="Book an appointment">
                Book Appointment
              </button>
              <button className="w-full p-3 bg-green-900/30 hover:bg-green-900/50 rounded-lg transition text-sm font-medium text-green-400 text-left border border-green-500/30 hover:border-green-500/50" role="listitem" aria-label="View medical records">
                View Medical Records
              </button>
              <button className="w-full p-3 bg-purple-900/30 hover:bg-purple-900/50 rounded-lg transition text-sm font-medium text-purple-400 text-left border border-purple-500/30 hover:border-purple-500/50" role="listitem" aria-label="View active prescriptions">
                View Prescriptions
              </button>
              <button className="w-full p-3 bg-orange-900/30 hover:bg-orange-900/50 rounded-lg transition text-sm font-medium text-orange-400 text-left border border-orange-500/30 hover:border-orange-500/50" role="listitem" aria-label="Send a message to your doctor">
                Message Doctor
              </button>
            </div>
          </div>
        </section>

        {/* Alerts Section */}
        <section className="mt-8" role="region" aria-label="Health alerts">
          <h2 className="text-2xl font-bold text-white mb-4">Health Alerts</h2>

          {/* Create Alert Form */}
          <div className="card-hover bg-slate-800 rounded-lg border border-slate-700 p-6 mb-6" role="region" aria-label="Create test alert form">
            <h3 className="text-lg font-semibold text-white mb-4">Create Test Alert</h3>
            <form onSubmit={handleAddAlert}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="Title"
                  aria-label="Alert title"
                  value={newAlert.title}
                  onChange={(e) => setNewAlert({ ...newAlert, title: e.target.value })}
                  className="px-4 py-3 sm:py-4 rounded-lg transition focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  style={{ backgroundColor: '#0f172a', borderColor: '#475569', color: '#e2e8f0', border: '1px solid' }}
                />
                <input
                  type="text"
                  placeholder="Message"
                  aria-label="Alert message"
                  value={newAlert.message}
                  onChange={(e) => setNewAlert({ ...newAlert, message: e.target.value })}
                  className="px-4 py-3 sm:py-4 rounded-lg transition focus:outline-none focus:ring-2 focus:ring-cyan-500 md:col-span-1"
                  style={{ backgroundColor: '#0f172a', borderColor: '#475569', color: '#e2e8f0', border: '1px solid' }}
                />
                <select
                  aria-label="Alert severity level"
                  value={newAlert.severity}
                  onChange={(e) => setNewAlert({ ...newAlert, severity: e.target.value })}
                  className="px-4 py-3 sm:py-4 rounded-lg transition focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  style={{ backgroundColor: '#0f172a', borderColor: '#475569', color: '#e2e8f0', border: '1px solid' }}
                >
                  <option value="NORMAL">Normal</option>
                  <option value="WARNING">Warning</option>
                  <option value="CRITICAL">Critical</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-3 sm:py-4 rounded-lg font-semibold transition text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 active:opacity-90"
                style={{ backgroundColor: '#0891b2' }}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#06b6d4'}
                onMouseLeave={(e) => e.target.style.backgroundColor = '#0891b2'}
                aria-label="Add health alert"
              >
                Add Alert
              </button>
            </form>
          </div>

          {/* Alerts List */}
          <div className="space-y-4">
            {alerts.length === 0 ? (
              <div className="text-center py-8 text-slate-400">
                <p>No alerts at this time. Stay healthy! ✨</p>
              </div>
            ) : (
              alerts.map((alert) => {
                const color = getAlertColor(alert.severity);
                return (
                  <div
                    key={alert.id}
                    className="rounded-lg p-6 shadow-lg transition"
                    style={{ backgroundColor: color.bg, color: color.text }}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-2">{alert.title}</h3>
                        <p className="text-sm opacity-90 mb-3">{alert.message}</p>
                        <p className="text-xs opacity-75">{alert.timestamp}</p>
                      </div>
                      <span className="px-3 py-1 bg-black/20 rounded-full text-xs font-bold">
                        {alert.severity}
                      </span>
                    </div>
                    <div className="flex justify-end mt-3">
                      <button
                        onClick={() => handleMarkAsRead(alert.id)}
                        className="text-sm font-medium underline opacity-90 hover:opacity-100 transition"
                      >
                        Mark as read
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* Data Export Request Section */}
        <div className="mt-12 rounded-xl p-6 sm:p-8 border-2" style={{ backgroundColor: '#1a2638', borderColor: '#06b6d4' }}>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
            <div className="flex-1">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">Data Export Request</h2>
              <p className="text-slate-300 text-sm sm:text-base">Request a complete export of your medical data. This may take a few minutes to process.</p>
            </div>
            <div className="flex-shrink-0">
              <span
                className="px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap"
                style={{
                  backgroundColor: exportStatus === 'Ready to Request' ? '#d1fae5' : '#fef3c7',
                  color: exportStatus === 'Ready to Request' ? '#065f46' : '#92400e'
                }}
              >
                {exportStatus}
              </span>
            </div>
          </div>

          <button
            onClick={handleRequestDataExport}
            disabled={exportStatus !== 'Ready to Request'}
            className="w-full sm:w-auto px-6 py-3 sm:py-4 rounded-lg font-semibold transition text-white mb-8 focus:outline-none focus:ring-2 focus:ring-cyan-500 active:opacity-90"
            style={{
              backgroundColor: exportStatus === 'Ready to Request' ? '#0891b2' : '#6b7280',
              cursor: exportStatus === 'Ready to Request' ? 'pointer' : 'not-allowed',
              opacity: exportStatus === 'Ready to Request' ? 1 : 0.6
            }}
            aria-label="Request medical data export"
            onMouseEnter={(e) => {
              if (exportStatus === 'Ready to Request') {
                e.target.style.backgroundColor = '#06b6d4';
              }
            }}
            onMouseLeave={(e) => {
              if (exportStatus === 'Ready to Request') {
                e.target.style.backgroundColor = '#0891b2';
              }
            }}
          >
            Request Data Export
          </button>

          {/* Export History */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Export History</h3>
            <div className="overflow-x-auto rounded-lg border" style={{ borderColor: '#334155' }}>
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ backgroundColor: '#0f172a', borderBottom: '2px solid #334155' }}>
                    <th className="px-4 sm:px-6 py-4 text-left font-semibold text-slate-300">DATE</th>
                    <th className="px-4 sm:px-6 py-4 text-left font-semibold text-slate-300">STATUS</th>
                    <th className="px-4 sm:px-6 py-4 text-left font-semibold text-slate-300">DOWNLOAD</th>
                  </tr>
                </thead>
                <tbody>
                  {exportHistory.length === 0 ? (
                    <tr>
                      <td colSpan="3" className="px-4 sm:px-6 py-8 text-center text-slate-400 text-sm sm:text-base" style={{ backgroundColor: '#1a2638' }}>
                        No exports yet. Click "Request Data Export" to get started.
                      </td>
                    </tr>
                  ) : (
                    exportHistory.map((item) => (
                      <tr key={item.id} style={{ backgroundColor: '#1a2638', borderBottom: '1px solid #334155' }} className="hover:bg-slate-700/50 transition">
                        <td className="px-4 sm:px-6 py-4 text-slate-300">{item.date}</td>
                        <td className="px-4 sm:px-6 py-4">
                          <span
                            className="px-3 py-1 rounded-full text-xs font-semibold inline-block"
                            style={{
                              backgroundColor: item.statusBg,
                              color: item.statusColor
                            }}
                          >
                            {item.status}
                          </span>
                        </td>
                        <td className="px-4 sm:px-6 py-4">
                          {item.status === 'Ready for Download' ? (
                            <button
                              className="font-medium transition text-sm sm:text-base py-2 px-3 rounded focus:outline-none focus:ring-2 focus:ring-cyan-500"
                              style={{ color: '#06b6d4' }}
                              onMouseEnter={(e) => e.target.style.color = '#22d3ee'}
                              onMouseLeave={(e) => e.target.style.color = '#06b6d4'}
                              onClick={() => alert('Download would typically trigger here in a real app')}
                              aria-label={`Download export from ${item.date}`}
                            >
                              Download
                            </button>
                          ) : (
                            <span className="text-slate-500">—</span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Health Analytics Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-white mb-6">Monitor patient health trends and alert patterns</h2>

          {/* Time Range Filter */}
          <TimeRangeFilter onSelectRange={(range) => console.log('Selected range:', range)} />

          {/* Status Cards */}
          <MetricsStatusCards data={[
            {
              label: 'Low Risk Patients',
              percentage: 55,
              icon: '✓',
              color: '#10b981',
              bgColor: '#dcfce7'
            },
            {
              label: 'Medium Risk Patients',
              percentage: 30,
              icon: '⚡',
              color: '#f59e0b',
              bgColor: '#fed7aa'
            },
            {
              label: 'High Risk Patients',
              percentage: 15,
              icon: '⚠️',
              color: '#ef4444',
              bgColor: '#fecaca'
            }
          ]} />

          {/* Health Metrics Chart */}
          <HealthMetricsChart data={[
            { metric: 'Heart Rate', baseline: 72, current: 78 },
            { metric: 'Blood Pressure', baseline: 120, current: 125 },
            { metric: 'Temperature', baseline: 98, current: 98 },
            { metric: 'O2 Saturation', baseline: 98, current: 97 }
          ]} />

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Alerts Trend Chart */}
            <AlertsTrendChart data={{
              weeks: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
              alerts: [12, 18, 15, 24],
              threshold: [15, 15, 15, 15]
            }} />

            {/* Risk Distribution Chart */}
            <RiskDistributionChart data={{
              lowRisk: 55,
              mediumRisk: 30,
              highRisk: 15
            }} />
          </div>
        </div>
      </main>
    </div>
  );
}
