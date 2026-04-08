import React from 'react';
import Navbar from './Navbar';
import { useNavigate } from 'react-router-dom';

export default function PatientDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Navbar onLogout={handleLogout} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white">Welcome Patient</h1>
          <p className="text-slate-400 mt-2">Manage your health and appointments</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-slate-800 rounded-lg border border-slate-700 p-6 hover:border-cyan-500/50 hover:shadow-glow transition duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">Upcoming Appointments</p>
                <p className="text-3xl font-bold text-white mt-2">2</p>
              </div>
              <div className="w-12 h-12 bg-cyan-900/30 rounded-lg flex items-center justify-center border border-cyan-500/30">
                <svg className="w-6 h-6 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v2h16V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-slate-800 rounded-lg border border-slate-700 p-6 hover:border-cyan-500/50 hover:shadow-glow transition duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">Medical Records</p>
                <p className="text-3xl font-bold text-white mt-2">5</p>
              </div>
              <div className="w-12 h-12 bg-green-900/30 rounded-lg flex items-center justify-center border border-green-500/30">
                <svg className="w-6 h-6 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 6a1 1 0 011-1h12a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zm0 8a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-slate-800 rounded-lg border border-slate-700 p-6 hover:border-cyan-500/50 hover:shadow-glow transition duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">Active Prescriptions</p>
                <p className="text-3xl font-bold text-white mt-2">3</p>
              </div>
              <div className="w-12 h-12 bg-purple-900/30 rounded-lg flex items-center justify-center border border-purple-500/30">
                <svg className="w-6 h-6 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.672 1.911a1 1 0 10-1.932.518l.259.966a1 1 0 001.932-.518l-.26-.966zM2.429 4.74a1 1 0 10-.517 1.932l.966.259a1 1 0 00.517-1.932l-.966-.259zm14.514 0l-.966.259a1 1 0 00.517 1.932l.966-.259a1 1 0 00-.517-1.932zM18.72 5.67a1 1 0 10-1.932-.518l-.26.966a1 1 0 101.932.518l.26-.966zm2.144 6.33c0 .893-.36 1.74-.999 2.378a.5.5 0 01-.707-.707A2 2 0 1010 10a.5.5 0 01-.707.707A2.5 2.5 0 1020 12z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Widgets Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Upcoming Appointments</h3>
            <div className="space-y-3">
              {[
                { doctor: 'Dr. Michael Brown', date: '22 Jan 2026', time: '10:00 AM', type: 'Check-up' },
                { doctor: 'Dr. Emily Wilson', date: '29 Jan 2026', time: '2:30 PM', type: 'Follow-up' }
              ].map((apt, idx) => (
                <div key={idx} className="p-4 bg-slate-700/50 rounded-lg border-l-4 border-cyan-500">
                  <p className="font-semibold text-white">{apt.doctor}</p>
                  <p className="text-sm text-slate-400">{apt.type}</p>
                  <p className="text-sm text-cyan-400 mt-2">{apt.date} at {apt.time}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full p-3 bg-cyan-900/30 hover:bg-cyan-900/50 rounded-lg transition text-sm font-medium text-cyan-400 text-left border border-cyan-500/30 hover:border-cyan-500/50">
                📅 Book Appointment
              </button>
              <button className="w-full p-3 bg-green-900/30 hover:bg-green-900/50 rounded-lg transition text-sm font-medium text-green-400 text-left border border-green-500/30 hover:border-green-500/50">
                📋 View Medical Records
              </button>
              <button className="w-full p-3 bg-purple-900/30 hover:bg-purple-900/50 rounded-lg transition text-sm font-medium text-purple-400 text-left border border-purple-500/30 hover:border-purple-500/50">
                💊 View Prescriptions
              </button>
              <button className="w-full p-3 bg-orange-900/30 hover:bg-orange-900/50 rounded-lg transition text-sm font-medium text-orange-400 text-left border border-orange-500/30 hover:border-orange-500/50">
                💬 Message Doctor
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
