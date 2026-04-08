import React from 'react';
import { useProfile } from '../contexts/ProfileContext';

export default function ProfileDemo() {
  const { profile, isLoading, saveStatus } = useProfile();

  return (
    <div className="bg-slate-800 rounded-lg p-4 mt-4">
      <h3 className="text-white font-semibold mb-2">Profile Context Demo</h3>
      <div className="text-sm text-slate-300 space-y-1">
        <p><strong>Name:</strong> {profile.name || 'Not set'}</p>
        <p><strong>Email:</strong> {profile.email || 'Not set'}</p>
        <p><strong>Phone:</strong> {profile.phone || 'Not set'}</p>
        <p><strong>Status:</strong> {isLoading ? 'Saving...' : saveStatus === 'saved' ? 'Saved!' : 'Ready'}</p>
      </div>
    </div>
  );
}