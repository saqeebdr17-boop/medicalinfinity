import React from 'react';
import Navbar from './Navbar';
import { useNavigate } from 'react-router-dom';

export default function DoctorDashboard() {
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
          <h1 className="text-4xl font-bold text-white">Welcome Doctor</h1>
          <p className="text-slate-400 mt-2">Manage your patients and consultations</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-slate-800 rounded-lg border border-slate-700 p-6 hover:border-cyan-500/50 hover:shadow-glow transition duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">My Patients</p>
                <p className="text-3xl font-bold text-white mt-2">45</p>
              </div>
              <div className="w-12 h-12 bg-cyan-900/30 rounded-lg flex items-center justify-center border border-cyan-500/30">
                <svg className="w-6 h-6 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-slate-800 rounded-lg border border-slate-700 p-6 hover:border-cyan-500/50 hover:shadow-glow transition duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">Today's Appointments</p>
                <p className="text-3xl font-bold text-white mt-2">8</p>
              </div>
              <div className="w-12 h-12 bg-green-900/30 rounded-lg flex items-center justify-center border border-green-500/30">
                <svg className="w-6 h-6 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v2h16V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-slate-800 rounded-lg border border-slate-700 p-6 hover:border-cyan-500/50 hover:shadow-glow transition duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">Pending Consultations</p>
                <p className="text-3xl font-bold text-white mt-2">3</p>
              </div>
              <div className="w-12 h-12 bg-purple-900/30 rounded-lg flex items-center justify-center border border-purple-500/30">
                <svg className="w-6 h-6 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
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
                { name: 'John Doe', time: '09:30 AM', type: 'Check-up' },
                { name: 'Jane Smith', time: '10:30 AM', type: 'Follow-up' },
                { name: 'Mike Johnson', time: '02:00 PM', type: 'Consultation' },
                { name: 'Sarah Williams', time: '03:30 PM', type: 'Check-up' }
              ].map((apt, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg border border-slate-600/50">
                  <div>
                    <p className="text-white font-medium">{apt.name}</p>
                    <p className="text-sm text-slate-400">{apt.type}</p>
                  </div>
                  <p className="text-sm font-semibold text-cyan-400">{apt.time}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full p-3 bg-cyan-900/30 hover:bg-cyan-900/50 rounded-lg transition text-sm font-medium text-cyan-400 text-left border border-cyan-500/30 hover:border-cyan-500/50">
                📋 View Patient Records
              </button>
              <button className="w-full p-3 bg-green-900/30 hover:bg-green-900/50 rounded-lg transition text-sm font-medium text-green-400 text-left border border-green-500/30 hover:border-green-500/50">
                📝 Write Prescription
              </button>
              <button className="w-full p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition text-sm font-medium text-purple-600 text-left">
                📊 View Lab Results
              </button>
              <button className="w-full p-3 bg-orange-900/30 hover:bg-orange-900/50 rounded-lg transition text-sm font-medium text-orange-400 text-left border border-orange-500/30 hover:border-orange-500/50">
                📞 Request Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
