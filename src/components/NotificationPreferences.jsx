import React, { useState, useEffect } from 'react';
import { fetchUserPreferences, saveUserPreferences } from '../services/notificationService';

/**
 * NotificationPreferences Component
 * Allows users to configure notification channels and types
 * Displays checkboxes for each combination of channel and type
 */
export default function NotificationPreferences() {
  // Notification channels
  const CHANNELS = ['email', 'sms', 'in-app'];
  
  // Notification types
  const TYPES = ['reminders', 'confirmations'];

  const [preferences, setPreferences] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  /**
   * Initialize preferences on component mount
   * Fetch user's current preferences from the backend
   */
  useEffect(() => {
    loadPreferences();
  }, []);

  /**
   * Load user preferences from backend
   */
  const loadPreferences = async () => {
    try {
      setLoading(true);
      const userId = JSON.parse(sessionStorage.getItem('user'))?.id || 'default';
      const data = await fetchUserPreferences(userId);
      
      // Initialize preferences structure if empty
      const initialPrefs = data || initializeEmptyPreferences();
      setPreferences(initialPrefs);
      setErrorMessage('');
    } catch (error) {
      console.error('Failed to load preferences:', error);
      setErrorMessage('Failed to load notification preferences');
      // Set default preferences on error
      setPreferences(initializeEmptyPreferences());
    } finally {
      setLoading(false);
    }
  };

  /**
   * Initialize empty preferences structure
   * Default: all channels and types enabled
   */
  const initializeEmptyPreferences = () => {
    const prefs = {};
    TYPES.forEach(type => {
      prefs[type] = {};
      CHANNELS.forEach(channel => {
        prefs[type][channel] = true; // Default to enabled
      });
    });
    return prefs;
  };

  /**
   * Handle checkbox change
   * @param {string} type - Notification type (e.g., 'reminders')
   * @param {string} channel - Notification channel (e.g., 'email')
   */
  const handlePreferenceChange = (type, channel) => {
    setPreferences(prev => ({
      ...prev,
      [type]: {
        ...prev[type],
        [channel]: !prev[type][channel]
      }
    }));
    setSuccessMessage(''); // Clear success message when user makes changes
  };

  /**
   * Save preferences to backend
   */
  const handleSavePreferences = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const userId = JSON.parse(sessionStorage.getItem('user'))?.id || 'default';
      
      await saveUserPreferences(userId, preferences);
      setSuccessMessage('Notification preferences saved successfully!');
      setErrorMessage('');
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Failed to save preferences:', error);
      setErrorMessage('Failed to save notification preferences. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  /**
   * Select/Deselect all channels for a specific type
   */
  const toggleAllChannels = (type, shouldEnable) => {
    setPreferences(prev => ({
      ...prev,
      [type]: {
        ...prev[type],
        ...Object.fromEntries(CHANNELS.map(ch => [ch, shouldEnable]))
      }
    }));
  };

  /**
   * Check if all channels are enabled for a type
   */
  const areAllChannelsEnabled = (type) => {
    return CHANNELS.every(channel => preferences[type]?.[channel]);
  };

  if (loading) {
    return (
      <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-500"></div>
          <span className="ml-3 text-slate-300">Loading preferences...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
      <h2 className="text-xl font-semibold text-white mb-2">Notification Preferences</h2>
      <p className="text-sm text-slate-400 mb-6">
        Choose how and when you receive notifications across different channels
      </p>

      {/* Error Message */}
      {errorMessage && (
        <div className="mb-6 p-4 bg-red-900/30 border border-red-500 text-red-300 rounded-lg flex items-center">
          <svg className="w-5 h-5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
          {errorMessage}
        </div>
      )}

      {/* Success Message */}
      {successMessage && (
        <div className="mb-6 p-4 bg-green-900/30 border border-green-500 text-green-300 rounded-lg flex items-center">
          <svg className="w-5 h-5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          {successMessage}
        </div>
      )}

      {/* Preferences Form */}
      <form onSubmit={handleSavePreferences} className="space-y-6">
        {/* Notification Types */}
        {TYPES.map(type => (
          <div key={type} className="border border-slate-700 rounded-lg p-4">
            {/* Type Header with Select All */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-white capitalize">
                  {type === 'reminders' ? '📅 Reminders' : '✅ Confirmations'}
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  {type === 'reminders'
                    ? 'Notifications about upcoming appointments and scheduled events'
                    : 'Confirmations for actions you take in the system'}
                </p>
              </div>
              
              {/* Select All Toggle */}
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={areAllChannelsEnabled(type)}
                  onChange={(e) => toggleAllChannels(type, e.target.checked)}
                  className="w-5 h-5 bg-slate-700 border border-slate-600 rounded cursor-pointer accent-cyan-500"
                />
                <span className="text-sm text-slate-300">Select All</span>
              </label>
            </div>

            {/* Channel Options */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {CHANNELS.map(channel => (
                <label
                  key={`${type}-${channel}`}
                  className="flex items-center space-x-3 p-3 rounded-lg bg-slate-700/50 hover:bg-slate-700 cursor-pointer transition"
                >
                  <input
                    type="checkbox"
                    checked={preferences[type]?.[channel] || false}
                    onChange={() => handlePreferenceChange(type, channel)}
                    className="w-5 h-5 bg-slate-600 border border-slate-500 rounded cursor-pointer accent-cyan-500"
                  />
                  <div className="flex-1">
                    <span className="text-sm font-medium text-white capitalize block">
                      {channel === 'in-app' ? 'In-App' : channel.charAt(0).toUpperCase() + channel.slice(1)}
                    </span>
                    <span className="text-xs text-slate-400">
                      {channel === 'email'
                        ? 'Receive notifications via email'
                        : channel === 'sms'
                        ? 'Receive notifications via SMS'
                        : 'Receive notifications in your dashboard'}
                    </span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        ))}

        {/* Summary */}
        <div className="bg-slate-700/50 rounded-lg p-4 border border-slate-600">
          <p className="text-sm text-slate-300">
            <strong>Summary:</strong> You will receive{' '}
            {[
              preferences.reminders?.email && 'email reminders',
              preferences.reminders?.sms && 'SMS reminders',
              preferences.reminders?.['in-app'] && 'in-app reminders',
              preferences.confirmations?.email && 'email confirmations',
              preferences.confirmations?.sms && 'SMS confirmations',
              preferences.confirmations?.['in-app'] && 'in-app confirmations'
            ]
              .filter(Boolean)
              .join(', ') || 'no notifications'}
            .
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={saving}
          className="w-full py-2 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white font-semibold rounded-lg hover:from-cyan-600 hover:to-cyan-700 hover:shadow-glow transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {saving ? 'Saving...' : 'Save Preferences'}
        </button>
      </form>
    </div>
  );
}
