/**
 * Notification Sending Helper
 * Demonstrates how to respect user preferences when sending notifications
 * This can be used for client-side notifications and API calls
 */

import {
  isChannelEnabled,
  getEnabledChannels,
  hasNotificationsEnabled,
  getDefaultPreferences
} from './notificationService';

/**
 * Send notification respecting user preferences
 * Uses the enabled channels from user preferences
 * 
 * @param {Object} options - Notification options
 * @param {Object} options.preferences - User's notification preferences
 * @param {string} options.type - Notification type ('reminders' or 'confirmations')
 * @param {string} options.title - Notification title
 * @param {string} options.message - Notification message
 * @param {Function} options.onSuccess - Success callback
 * @param {Function} options.onError - Error callback
 * 
 * @example
 * await sendNotification({
 *   preferences: userPreferences,
 *   type: 'reminders',
 *   title: 'Appointment Reminder',
 *   message: 'Your appointment is tomorrow at 10:00 AM'
 * });
 */
export const sendNotification = async ({
  preferences,
  type,
  title,
  message,
  onSuccess,
  onError
}) => {
  try {
    // If caller didn't pass preferences, try to read from sessionStorage or use defaults
    if (!preferences) {
      const user = JSON.parse(sessionStorage.getItem('user')) || {};
      preferences = user.preferences || getDefaultPreferences();
    }

    // Check if user has any notifications enabled
    if (!hasNotificationsEnabled(preferences)) {
      console.log('User has disabled all notifications');
      onSuccess?.({ sentChannels: [] });
      return;
    }

    // Get enabled channels for this notification type
    const enabledChannels = getEnabledChannels(preferences, type);

    if (enabledChannels.length === 0) {
      console.log(`User has no enabled channels for ${type}`);
      onSuccess?.({ sentChannels: [] });
      return;
    }

    const sentChannels = [];

    // Send via Email if enabled
    if (enabledChannels.includes('email')) {
      try {
        await sendEmailNotification(title, message);
        sentChannels.push('email');
        console.log('✓ Email notification queued');
      } catch (error) {
        console.error('✗ Failed to send email notification:', error);
      }
    }

    // Send via SMS if enabled
    if (enabledChannels.includes('sms')) {
      try {
        await sendSMSNotification(title, message);
        sentChannels.push('sms');
        console.log('✓ SMS notification queued');
      } catch (error) {
        console.error('✗ Failed to send SMS notification:', error);
      }
    }

    // Save to In-App notifications if enabled
    if (enabledChannels.includes('in-app')) {
      try {
        await saveInAppNotification(title, message, type);
        sentChannels.push('in-app');
        console.log('✓ In-app notification saved');
      } catch (error) {
        console.error('✗ Failed to save in-app notification:', error);
      }
    }

    onSuccess?.({
      success: true,
      sentChannels,
      message: `Notification sent via ${sentChannels.join(', ')}`
    });
  } catch (error) {
    console.error('Error sending notification:', error);
    onError?.(error);
  }
};

/**
 * Check if a specific notification channel should be used
 * 
 * @param {Object} preferences - User preferences
 * @param {string} type - Notification type
 * @param {string} channel - Channel name
 * @returns {boolean} - Whether to send through this channel
 */
export const shouldSendViaChannel = (preferences, type, channel) => {
  return isChannelEnabled(preferences, type, channel);
};

/**
 * Queue email notification
 * In a real app, this would call your backend email service
 */
const sendEmailNotification = async (title, message) => {
  return new Promise((resolve, reject) => {
    // Simulate API call to backend
    const apiCall = fetch('/api/notifications/email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, message, timestamp: new Date() })
    });

    apiCall
      .then(response => {
        if (response.ok) resolve(response.json());
        else reject(new Error('Failed to send email'));
      })
      .catch(reject);
  });
};

/**
 * Queue SMS notification
 * In a real app, this would call your backend SMS service (Twilio, AWS SNS, etc)
 */
const sendSMSNotification = async (title, message) => {
  return new Promise((resolve, reject) => {
    // Simulate API call to backend
    const apiCall = fetch('/api/notifications/sms', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, message, timestamp: new Date() })
    });

    apiCall
      .then(response => {
        if (response.ok) resolve(response.json());
        else reject(new Error('Failed to send SMS'));
      })
      .catch(reject);
  });
};

/**
 * Save in-app notification to store
 * This could be Redux, Context API, or localStorage
 */
const saveInAppNotification = async (title, message, type) => {
  return new Promise((resolve, reject) => {
    try {
      // Save to localStorage for demonstration
      const notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
      notifications.push({
        id: Date.now(),
        title,
        message,
        type,
        read: false,
        createdAt: new Date().toISOString()
      });
      localStorage.setItem('notifications', JSON.stringify(notifications));

      // In a real app, also save to backend
      // Or use Context API / Redux to update global state
      resolve({ id: Date.now() });
    } catch (error) {
      reject(error);
    }
  });
};

/**
 * Get notification status summary
 * Shows which channels are active for each notification type
 */
export const getNotificationSummary = (preferences) => {
  const types = ['reminders', 'confirmations'];
  const summary = {};

  types.forEach(type => {
    const channels = getEnabledChannels(preferences, type);
    summary[type] = {
      enabled: channels.length > 0,
      channels: channels,
      count: channels.length
    };
  });

  return summary;
};

/**
 * Example usage in a component:
 * 
 * import { sendNotification } from './notificationSender';
 * 
 * const handleAppointmentConfirmation = async () => {
 *   const user = JSON.parse(sessionStorage.getItem('user'));
 *   const preferences = await fetchUserPreferences(user.id);
 * 
 *   await sendNotification({
 *     preferences,
 *     type: 'confirmations',
 *     title: 'Appointment Confirmed',
 *     message: 'Your appointment has been confirmed',
 *     onSuccess: (result) => {
 *       console.log('Notification sent via:', result.sentChannels);
 *       // Show success toast
 *     },
 *     onError: (error) => {
 *       console.error('Failed to send notification:', error);
 *       // Show error toast
 *     }
 *   });
 * };
 */
