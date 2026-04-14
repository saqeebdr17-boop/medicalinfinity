import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import Navbar from './Navbar';
import EditProfileModal from './EditProfileModal';
import { Settings, LogOut } from 'lucide-react';

/**
 * Professional Profile Settings Page
 * Displays user profile with edit capabilities and global state management
 */
export default function Profile() {
  const navigate = useNavigate();
  const { user, updateUser, getInitials, saveStatus } = useUser();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const handleLogout = () => {
    // Clear user data and navigate to login
    sessionStorage.removeItem('user');
    sessionStorage.removeItem('userName');
    sessionStorage.removeItem('userEmail');
    sessionStorage.removeItem('userRole');
    navigate('/', { replace: true });
  };

  /**
   * Handle successful profile save
   */
  const handleSaveSuccess = () => {
    // Modal will close automatically after showing success
  };

  // Generate avatar color based on name
  const getAvatarColor = () => {
    const colors = [
      'from-blue-500 to-cyan-500',
      'from-purple-500 to-pink-500',
      'from-green-500 to-emerald-500',
      'from-yellow-500 to-orange-500',
      'from-red-500 to-pink-500',
    ];
    const charCode = (user.name || 'U').charCodeAt(0);
    return colors[charCode % colors.length];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Navbar onLogout={handleLogout} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="mb-12 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                <Settings className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white">Profile Settings</h1>
                <p className="text-slate-400">Manage your personal information and account settings</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl overflow-hidden sticky top-24 transition-all duration-300 hover:border-slate-600/50">
              {/* Header Background */}
              <div className="h-24 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border-b border-slate-700/30" />

              {/* Profile Content */}
              <div className="px-6 py-8">
                {/* Avatar */}
                <div className="flex flex-col items-center gap-6 -mt-16 relative z-10">
                  <div className="relative">
                    {user.profileImage ? (
                      <img
                        src={user.profileImage}
                        alt={user.name}
                        className="w-32 h-32 rounded-full border-4 border-slate-800 object-cover shadow-lg"
                      />
                    ) : (
                      <div className={`w-32 h-32 rounded-full border-4 border-slate-800 bg-gradient-to-br ${getAvatarColor()} flex items-center justify-center shadow-lg`}>
                        <span className="text-5xl font-bold text-white">{getInitials()}</span>
                      </div>
                    )}
                  </div>

                  {/* Name and Email */}
                  <div className="text-center w-full">
                    <h2 className="text-2xl font-bold text-white mb-1">{user.name || 'User Name'}</h2>
                    <p className="text-sm text-slate-400 font-medium break-words">{user.email || 'user@email.com'}</p>
                    {user.role && (
                      <div className="mt-3 inline-block px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/50">
                        <p className="text-xs font-semibold text-cyan-300 uppercase">{user.role}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-8" />

                {/* Profile Info Items */}
                <div className="space-y-3 mb-8">
                  {/* Email */}
                  <div className="group p-4 rounded-lg bg-slate-700/30 hover:bg-slate-700/50 transition-colors border border-slate-700/30 group-hover:border-slate-600/50">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">Email</p>
                    <p className="text-sm text-white font-medium truncate">{user.email || 'Not set'}</p>
                  </div>

                  {/* Phone */}
                  <div className="group p-4 rounded-lg bg-slate-700/30 hover:bg-slate-700/50 transition-colors border border-slate-700/30 group-hover:border-slate-600/50">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">Phone Number</p>
                    <p className="text-sm text-white font-medium">{user.phone || '+91 9191 9191 91'}</p>
                  </div>
                </div>

                {/* Edit Button */}
                <button
                  onClick={() => setIsEditModalOpen(true)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Edit Profile
                </button>

                {/* Status Messages */}
                {saveStatus === 'saved' && (
                  <div className="mt-4 p-3 bg-green-900/30 border border-green-500/50 rounded-lg flex gap-2 items-center">
                    <svg className="w-5 h-5 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <p className="text-green-200 text-sm font-medium">Saved successfully!</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Profile Overview */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl p-8">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-slate-700/50 flex items-center justify-center">
                  <svg className="w-6 h-6 text-slate-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">Profile Overview</h2>
                  <p className="text-sm text-slate-400">Your current information</p>
                </div>
              </div>

              {/* Information Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* Full Name */}
                <div>
                  <label className="text-sm font-semibold text-slate-400 uppercase tracking-wide block mb-3">Full Name</label>
                  <div className="bg-slate-700/40 p-4 rounded-xl border border-slate-700/50 hover:border-slate-600/50 transition-colors">
                    <p className="text-lg font-semibold text-white">{user.name || 'Not set'}</p>
                  </div>
                </div>

                {/* Email Address */}
                <div>
                  <label className="text-sm font-semibold text-slate-400 uppercase tracking-wide block mb-3">Email Address</label>
                  <div className="bg-slate-700/40 p-4 rounded-xl border border-slate-700/50 hover:border-slate-600/50 transition-colors">
                    <p className="text-lg font-semibold text-white break-words">{user.email || 'Not set'}</p>
                  </div>
                </div>

                {/* Phone Number */}
                <div>
                  <label className="text-sm font-semibold text-slate-400 uppercase tracking-wide block mb-3">Phone Number</label>
                  <div className="bg-slate-700/40 p-4 rounded-xl border border-slate-700/50 hover:border-slate-600/50 transition-colors">
                    <p className="text-lg font-semibold text-white">{user.phone || '+91 9191 9191 91'}</p>
                  </div>
                </div>

                {/* Account Role */}
                <div>
                  <label className="text-sm font-semibold text-slate-400 uppercase tracking-wide block mb-3">Account Role</label>
                  <div className="bg-slate-700/40 p-4 rounded-xl border border-slate-700/50 hover:border-slate-600/50 transition-colors">
                    <p className="text-lg font-semibold text-white capitalize">{user.role || 'Not set'}</p>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="border-t border-slate-700/50 pt-6">
                <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <button
                    onClick={() => setIsEditModalOpen(true)}
                    className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-blue-600/10 border border-blue-500/50 text-blue-300 hover:bg-blue-600/20 transition-colors"
                  >
                    <Settings className="w-4 h-4" />
                    Edit Profile
                  </button>
                  <button
                    onClick={handleLogout}
                    className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-red-600/10 border border-red-500/50 text-red-300 hover:bg-red-600/20 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      <EditProfileModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleSaveSuccess}
      />
    </div>
  );
}
