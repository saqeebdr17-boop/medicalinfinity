/**
 * Notification Service
 * Handles all API calls related to notification preferences
 * 
 * API Base URL should be configured in environment variables
 * For now, using example endpoints
 */

// Configure your API base URL here (Vite uses import.meta.env and exposes variables prefixed with VITE_)
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
const PREFERENCES_ENDPOINT = `${API_BASE_URL}/users/:userId/notification-preferences`;

/**
 * Fetch user notification preferences from the backend
 * 
 * @param {string} userId - The user ID to fetch preferences for
 * @returns {Promise<Object>} - The user's notification preferences
 * 
 * @example
 * const prefs = await fetchUserPreferences('user123');
 * // Returns { reminders: { email: true, sms: false, 'in-app': true }, ... }
 */
export const fetchUserPreferences = async (userId) => {
  try {
    const url = PREFERENCES_ENDPOINT.replace(':userId', userId);
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        // Add authorization if needed
        // 'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      // If backend is missing, fall back to locally-stored user prefs
      console.warn(`Preferences API returned ${response.status}, falling back to local storage`);
      const localPrefs = JSON.parse(sessionStorage.getItem('user'))?.preferences;
      return localPrefs || getDefaultPreferences();
    }

    const data = await response.json();

    // Prefer backend value, but fallback to local storage or defaults when absent
    return data.preferences || JSON.parse(sessionStorage.getItem('user'))?.preferences || getDefaultPreferences();
  } catch (error) {
    console.error('Error fetching notification preferences:', error);

    // Graceful fallback instead of throwing so UI still works offline/mock-server
    const localPrefs = JSON.parse(sessionStorage.getItem('user'))?.preferences;
    return localPrefs || getDefaultPreferences();
  }
};

/**
 * Save user notification preferences to the backend
 * 
 * @param {string} userId - The user ID to save preferences for
 * @param {Object} preferences - The notification preferences object
 * @returns {Promise<Object>} - The saved preferences
 * 
 * @example
 * const prefs = {
 *   reminders: { email: true, sms: false, 'in-app': true },
 *   confirmations: { email: true, sms: true, 'in-app': false }
 * };
 * await saveUserPreferences('user123', prefs);
 */
export const saveUserPreferences = async (userId, preferences) => {
  try {
    const url = PREFERENCES_ENDPOINT.replace(':userId', userId);
    const response = await fetch(url, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        // Add authorization if needed
        // 'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        preferences,
        updatedAt: new Date().toISOString()
      })
    });

    if (!response.ok) {
      // If backend not available, persist locally and return
      console.warn(`Preferences API returned ${response.status}, saving locally`);
      const user = JSON.parse(sessionStorage.getItem('user')) || { id: userId };
      user.preferences = preferences;
      sessionStorage.setItem('user', JSON.stringify(user));

      return preferences;
    }

    const data = await response.json();

    // Persist into sessionStorage so UI and sender can read the latest prefs immediately
    const user = JSON.parse(sessionStorage.getItem('user')) || { id: userId };
    user.preferences = data.preferences || preferences;
    sessionStorage.setItem('user', JSON.stringify(user));

    return data.preferences || preferences;
  } catch (error) {
    console.error('Error saving notification preferences:', error);

    // Fallback: save to sessionStorage so app continues to respect user's choice
    const user = JSON.parse(sessionStorage.getItem('user')) || { id: userId };
    user.preferences = preferences;
    sessionStorage.setItem('user', JSON.stringify(user));

    return preferences;
  }
};

/**
 * Check if a user has a specific notification channel enabled for a type
 * 
 * @param {Object} preferences - The user's notification preferences
 * @param {string} type - The notification type (e.g., 'reminders')
 * @param {string} channel - The notification channel (e.g., 'email')
 * @returns {boolean} - Whether the channel is enabled for this type
 * 
 * @example
 * const shouldSendEmail = isChannelEnabled(userPrefs, 'reminders', 'email');
 */
export const isChannelEnabled = (preferences, type, channel) => {
  return preferences?.[type]?.[channel] ?? true; // Default to true if not set
};

/**
 * Get all enabled channels for a specific notification type
 * 
 * @param {Object} preferences - The user's notification preferences
 * @param {string} type - The notification type (e.g., 'reminders')
 * @returns {Array<string>} - Array of enabled channels
 * 
 * @example
 * const channels = getEnabledChannels(userPrefs, 'reminders');
 * // Returns ['email', 'in-app']
 */
export const getEnabledChannels = (preferences, type) => {
  const channels = ['email', 'sms', 'in-app'];
  return channels.filter(channel => isChannelEnabled(preferences, type, channel));
};

/**
 * Check if any notification channels are enabled for a user
 * 
 * @param {Object} preferences - The user's notification preferences
 * @returns {boolean} - Whether the user has any notifications enabled
 * 
 * @example
 * if (hasNotificationsEnabled(userPrefs)) {
 *   // Send notifications
 * }
 */
export const hasNotificationsEnabled = (preferences) => {
  const types = ['reminders', 'confirmations'];
  const channels = ['email', 'sms', 'in-app'];

  return types.some(type =>
    channels.some(channel => isChannelEnabled(preferences, type, channel))
  );
};

/**
 * Apply default notification preferences
 * Used when a new user hasn't set preferences yet
 * 
 * @returns {Object} - Default preferences object
 * 
 * @example
 * const defaultPrefs = getDefaultPreferences();
 */
export const getDefaultPreferences = () => {
  return {
    reminders: {
      email: true,
      sms: false,
      'in-app': true
    },
    confirmations: {
      email: true,
      sms: true,
      'in-app': true
    }
  };
};
