import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '../contexts/ProfileContext';
import Navbar from './Navbar';
import ProfileImageUpload from './ProfileImageUpload';
import ProfileForm from './ProfileForm';
import ProfileDemo from './ProfileDemo';

/**
 * Profile Settings Page
 * Manage user profile including photo, name, email, and phone
 */
export default function Profile() {
  const navigate = useNavigate();
  const { profile, updateProfile, removeProfileImage, isLoading, saveStatus } = useProfile();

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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Navbar onLogout={handleLogout} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white">Profile Settings</h1>
          <p className="text-slate-400 mt-2">Manage your account information and preferences</p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Profile Card with Image */}
          <div className="lg:col-span-1">
            <div className="bg-slate-800 rounded-lg border border-slate-700 p-8 sticky top-4">
              {/* Profile Image Upload */}
              <div className="mb-6">
                <ProfileImageUpload
                  imageUrl={profile.profileImage}
                  onImageChange={handleImageChange}
                  onImageRemove={handleImageRemove}
                  userName={profile.name || 'User'}
                />
              </div>

              {/* Quick Info */}
              <div className="space-y-4 pt-6 border-t border-slate-700">
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wide">Email</p>
                  <p className="text-sm text-white font-medium truncate mt-1">{profile.email || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wide">Phone</p>
                  <p className="text-sm text-white font-medium mt-1">{profile.phone || 'Not set'}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wide">Account Type</p>
                  <p className="text-sm text-white font-medium mt-1">Patient</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wide">Member Since</p>
                  <p className="text-sm text-white font-medium mt-1">January 2024</p>
                </div>
              </div>

              {/* Status Indicator */}
              {saveStatus && (
                <div className="mt-6 pt-6 border-t border-slate-700">
                  {saveStatus === 'saved' && (
                    <div className="flex items-center gap-2 text-green-400 text-sm">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>Changes saved!</span>
                    </div>
                  )}
                  {saveStatus === 'error' && (
                    <div className="flex items-center gap-2 text-red-400 text-sm">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                      <span>Error saving changes</span>
                    </div>
                  )}
                  {saveStatus === 'saving' && (
                    <div className="flex items-center gap-2 text-blue-400 text-sm">
                      <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Saving changes...</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Edit Form */}
          <div className="lg:col-span-2">
            <div className="bg-slate-800 rounded-lg border border-slate-700 p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Edit Profile</h2>

              {/* Profile Form Component */}
              <ProfileForm
                profile={profile}
                onUpdate={updateProfile}
                saveStatus={saveStatus}
                isLoading={isLoading}
              />
            </div>

            {/* Profile Context Demo */}
            <div className="mt-6">
              <ProfileDemo />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
