import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '../contexts/ProfileContext';
import Navbar from './Navbar';
import ProfileImageUpload from './ProfileImageUpload';
import ProfileForm from './ProfileForm';
import ProfileDemo from './ProfileDemo';

/**
 * Production-Level Profile Settings Page
 * Modern, clean dashboard-style UI with professional styling
 */
export default function Profile() {
  const navigate = useNavigate();
  const { profile, updateProfile, removeProfileImage, isLoading, saveStatus } = useProfile();
  const [isEditMode, setIsEditMode] = React.useState(false);
  const [shouldShowForm, setShouldShowForm] = React.useState(false);

  const handleLogout = () => {
    sessionStorage.removeItem('user');
    navigate('/');
  };

  /**
   * Handle profile image change
   */
  const handleImageChange = (imageData) => {
    updateProfile({ profileImage: imageData });
  };

  /**
   * Handle profile image removal
   */
  const handleImageRemove = () => {
    removeProfileImage();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Navbar onLogout={handleLogout} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white">Profile Settings</h1>
              <p className="text-slate-400">Manage your personal information and account settings</p>
            </div>
          </div>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left Column - Profile Card */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl overflow-hidden sticky top-24 transition-all duration-300 hover:border-slate-600/50 hover:shadow-3xl">
              {/* Header Background */}
              <div className="h-24 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border-b border-slate-700/30" />

              {/* Profile Image Section */}
              <div className="px-6 py-8">
                <div className="flex flex-col items-center gap-6">
                  {/* Profile Image */}
                  <div className="relative -mt-16 z-10">
                    <ProfileImageUpload
                      imageUrl={profile.profileImage}
                      onImageChange={handleImageChange}
                      onImageRemove={handleImageRemove}
                      userName={profile.name || 'User'}
                    />
                  </div>

                  {/* Name Display */}
                  <div className="text-center w-full">
                    <h2 className="text-2xl font-bold text-white mb-1">{profile.name || 'Your Name'}</h2>
                    <p className="text-sm text-slate-400 font-medium mb-4">{profile.email || 'your@email.com'}</p>
                  </div>

                  {/* Edit Button */}
                  <button
                    onClick={() => {
                      setIsEditMode(!isEditMode);
                      setShouldShowForm(!shouldShowForm);
                    }}
                    className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold transition-all duration-300 transform ${isEditMode
                        ? 'bg-slate-700 text-slate-200 hover:bg-slate-600 border border-slate-600'
                        : 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-700 hover:to-cyan-700 shadow-lg hover:shadow-xl hover:scale-105 border border-transparent'
                      }`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    {isEditMode ? 'Close Edit' : 'Edit Profile'}
                  </button>
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-8" />

                {/* Profile Information */}
                <div className="space-y-4">
                  {/* Email */}
                  <div className="group">
                    <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 transition-colors duration-200 border border-slate-700/30 group-hover:border-slate-600/50">
                      <div className="w-10 h-10 rounded-lg bg-blue-600/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                          <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                        </svg>
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Email (Login ID)</p>
                        <p className="text-sm text-white font-medium mt-1 break-words truncate hover:text-clip">{profile.email || 'Not set'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="group">
                    <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 transition-colors duration-200 border border-slate-700/30 group-hover:border-slate-600/50">
                      <div className="w-10 h-10 rounded-lg bg-cyan-600/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-5 h-5 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773c.346.623.999 1.647 2.457 3.105C6.807 10.079 7.557 10.18 8.565 9.427l1.773-1.049a1 1 0 011.06.54l.737 4.435a1 1 0 01-.836.986l-2.153.12c-1.378.05-2.585-.882-3.656-2.754C3.27 12.265 2 9.977 2 7.5V3z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Phone Number</p>
                        <p className="text-sm text-white font-medium mt-1">{profile.phone || 'Not set'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Account Type */}
                  <div className="group">
                    <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 transition-colors duration-200 border border-slate-700/30 group-hover:border-slate-600/50">
                      <div className="w-10 h-10 rounded-lg bg-emerald-600/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10.666A1 1 0 018 17v-5H4a1 1 0 01-.82-1.573l7-10.666z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Account Type</p>
                        <p className="text-sm text-white font-medium mt-1">Patient</p>
                      </div>
                    </div>
                  </div>

                  {/* Member Since */}
                  <div className="group">
                    <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 transition-colors duration-200 border border-slate-700/30 group-hover:border-slate-600/50">
                      <div className="w-10 h-10 rounded-lg bg-purple-600/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v2H4a2 2 0 00-2 2v2h16V7a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v2H7V3a1 1 0 00-1-1zm0 5a2 2 0 002 2h8a2 2 0 002-2H6z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Member Since</p>
                        <p className="text-sm text-white font-medium mt-1">January 2024</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Status Indicator */}
                {saveStatus && (
                  <div className="mt-6 pt-6 border-t border-slate-700/50">
                    {saveStatus === 'saved' && (
                      <div className="flex items-center gap-2 text-emerald-400 text-sm bg-emerald-950/30 p-3 rounded-lg border border-emerald-900/50">
                        <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="font-medium">Changes saved successfully!</span>
                      </div>
                    )}
                    {saveStatus === 'error' && (
                      <div className="flex items-center gap-2 text-rose-400 text-sm bg-rose-950/30 p-3 rounded-lg border border-rose-900/50">
                        <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                        <span className="font-medium">Error saving changes</span>
                      </div>
                    )}
                    {saveStatus === 'saving' && (
                      <div className="flex items-center gap-2 text-blue-400 text-sm bg-blue-950/30 p-3 rounded-lg border border-blue-900/50">
                        <svg className="w-5 h-5 flex-shrink-0 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span className="font-medium">Saving changes...</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Edit Form */}
          <div className="lg:col-span-3">
            {isEditMode && shouldShowForm ? (
              <div className="bg-gradient-to-br from-blue-900/20 to-slate-800/80 backdrop-blur-xl rounded-2xl border-2 border-blue-500/50 shadow-2xl p-8 transition-all duration-300 animate-fade-in">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Edit Profile</h2>
                    <p className="text-sm text-slate-300">Update your personal information</p>
                  </div>
                </div>

                <ProfileForm
                  profile={profile}
                  onUpdate={updateProfile}
                  saveStatus={saveStatus}
                  isLoading={isLoading}
                />
              </div>
            ) : (
              <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl p-8 transition-all duration-300">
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

                {/* Information Display */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="group">
                    <label className="text-sm font-semibold text-slate-400 uppercase tracking-wide block mb-3">Full Name</label>
                    <div className="bg-slate-700/40 p-4 rounded-xl border border-slate-700/50 group-hover:border-slate-600/50 transition-colors duration-200">
                      <p className="text-lg font-semibold text-white">{profile.name || 'Not set'}</p>
                    </div>
                  </div>

                  <div className="group">
                    <label className="text-sm font-semibold text-slate-400 uppercase tracking-wide block mb-3">Email</label>
                    <div className="bg-slate-700/40 p-4 rounded-xl border border-slate-700/50 group-hover:border-slate-600/50 transition-colors duration-200">
                      <p className="text-lg font-semibold text-white break-all">{profile.email || 'Not set'}</p>
                    </div>
                  </div>

                  <div className="group md:col-span-2">
                    <label className="text-sm font-semibold text-slate-400 uppercase tracking-wide block mb-3">Phone Number</label>
                    <div className="bg-slate-700/40 p-4 rounded-xl border border-slate-700/50 group-hover:border-slate-600/50 transition-colors duration-200">
                      <p className="text-lg font-semibold text-white">{profile.phone || 'Not set'}</p>
                    </div>
                  </div>
                </div>

                {/* Info Box */}
                <div className="mt-8 p-4 bg-blue-950/40 border border-blue-900/50 rounded-xl">
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                    <p className="text-sm text-blue-300">Click the "Edit Profile" button to make changes to your personal information</p>
                  </div>
                </div>
              </div>
            )}

            {/* Profile Context Demo */}
            <div className="mt-8">
              <ProfileDemo />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
