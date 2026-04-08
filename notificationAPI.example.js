// ========================================
// BACKEND API EXAMPLES - Node.js/Express
// ========================================
// This file contains example API endpoints for managing notification preferences
// Copy and adapt these examples to your backend implementation

/**
 * DATABASE SCHEMA EXAMPLE (PostgreSQL)
 * 
 * Add a notification_preferences column to the users table:
 * 
 * ALTER TABLE users ADD COLUMN notification_preferences JSONB DEFAULT '{"reminders": {"email": true, "sms": false, "in-app": true}, "confirmations": {"email": true, "sms": true, "in-app": true}}';
 * 
 * Or for MongoDB:
 * Add a field to user documents:
 * {
 *   "_id": ObjectId,
 *   "name": "John Doe",
 *   "email": "john@example.com",
 *   ...
 *   "notification_preferences": {
 *     "reminders": { "email": true, "sms": false, "in-app": true },
 *     "confirmations": { "email": true, "sms": true, "in-app": true }
 *   }
 * }
 */

// ========================================
// EXPRESS.JS EXAMPLE
// ========================================

/**
 * GET /api/users/:userId/notification-preferences
 * Fetch user's notification preferences
 * 
 * @param {string} userId - User ID from URL parameter
 * @returns {Object} { preferences: {...} }
 */
const getNotificationPreferences = async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Validation
    if (!userId) {
      return res.status(400).json({ error: 'User ID is required' });
    }

    // Example: Fetch from database
    // const user = await User.findById(userId);
    
    // For demonstration, return mock data
    const preferences = {
      reminders: { email: true, sms: false, 'in-app': true },
      confirmations: { email: true, sms: true, 'in-app': true }
    };

    return res.status(200).json({
      success: true,
      userId,
      preferences
    });
  } catch (error) {
    console.error('Error fetching preferences:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * PUT /api/users/:userId/notification-preferences
 * Save or update user's notification preferences
 * 
 * @param {string} userId - User ID from URL parameter
 * @param {Object} body.preferences - The preferences object
 * @returns {Object} { success: true, preferences: {...} }
 */
const saveNotificationPreferences = async (req, res) => {
  try {
    const { userId } = req.params;
    const { preferences, updatedAt } = req.body;

    // Validation
    if (!userId) {
      return res.status(400).json({ error: 'User ID is required' });
    }

    if (!preferences || typeof preferences !== 'object') {
      return res.status(400).json({ error: 'Valid preferences object is required' });
    }

    // Validate preference structure
    const validTypes = ['reminders', 'confirmations'];
    const validChannels = ['email', 'sms', 'in-app'];

    for (const type in preferences) {
      if (!validTypes.includes(type)) {
        return res.status(400).json({ 
          error: `Invalid notification type: ${type}. Valid types are: ${validTypes.join(', ')}`
        });
      }

      if (typeof preferences[type] !== 'object') {
        return res.status(400).json({
          error: `Preferences for ${type} must be an object`
        });
      }

      for (const channel in preferences[type]) {
        if (!validChannels.includes(channel)) {
          return res.status(400).json({
            error: `Invalid notification channel: ${channel}. Valid channels are: ${validChannels.join(', ')}`
          });
        }

        if (typeof preferences[type][channel] !== 'boolean') {
          return res.status(400).json({
            error: `Preference value for ${type}.${channel} must be boolean`
          });
        }
      }
    }

    // Example: Update in database
    // const user = await User.findByIdAndUpdate(
    //   userId,
    //   {
    //     notification_preferences: preferences,
    //     updated_at: new Date()
    //   },
    //   { new: true }
    // );

    return res.status(200).json({
      success: true,
      userId,
      preferences,
      message: 'Notification preferences updated successfully'
    });
  } catch (error) {
    console.error('Error saving preferences:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * ROUTES SETUP
 * Add these to your main Express app file
 * 
 * app.get('/api/users/:userId/notification-preferences', getNotificationPreferences);
 * app.put('/api/users/:userId/notification-preferences', saveNotificationPreferences);
 */

// ========================================
// NOTIFICATION SENDING HELPER FUNCTIONS
// ========================================

/**
 * Check if a notification should be sent to user through a specific channel
 * 
 * @param {Object} user - User object with notification_preferences
 * @param {string} notificationType - Type of notification ('reminders' or 'confirmations')
 * @param {string} channel - Channel to send through ('email', 'sms', 'in-app')
 * @returns {boolean} - Whether notification should be sent
 */
const shouldSendNotification = (user, notificationType, channel) => {
  const prefs = user.notification_preferences || {};
  const typePrefs = prefs[notificationType] || {};
  
  // Default to true if preference is not explicitly set to false
  return typePrefs[channel] !== false;
};

/**
 * Send notification respecting user preferences
 * 
 * @param {Object} user - User object with notification_preferences
 * @param {Object} notification - Notification object
 * @param {string} notification.type - Type ('reminders' or 'confirmations')
 * @param {string} notification.title - Notification title
 * @param {string} notification.message - Notification message
 */
const sendNotificationWithPreferences = async (user, notification) => {
  const { type, title, message } = notification;
  const sentChannels = [];

  // Send via Email if enabled
  if (shouldSendNotification(user, type, 'email')) {
    await sendEmailNotification(user.email, title, message);
    sentChannels.push('email');
  }

  // Send via SMS if enabled
  if (shouldSendNotification(user, type, 'sms')) {
    await sendSMSNotification(user.phone, title, message);
    sentChannels.push('sms');
  }

  // Save to In-App notifications if enabled
  if (shouldSendNotification(user, type, 'in-app')) {
    await saveInAppNotification(user.id, title, message, type);
    sentChannels.push('in-app');
  }

  console.log(`Notification sent to user ${user.id} via: ${sentChannels.join(', ')}`);
  return { success: true, sentChannels };
};

/**
 * Example notification sending functions
 * Implement these with your email/SMS service providers
 */

const sendEmailNotification = async (email, title, message) => {
  // Example: Using nodemailer or SendGrid
  console.log(`Sending email to ${email}: ${title}`);
  // const result = await emailService.send({
  //   to: email,
  //   subject: title,
  //   body: message
  // });
  // return result;
};

const sendSMSNotification = async (phone, title, message) => {
  // Example: Using Twilio or AWS SNS
  console.log(`Sending SMS to ${phone}: ${message}`);
  // const result = await smsService.send({
  //   to: phone,
  //   message: `${title}: ${message}`
  // });
  // return result;
};

const saveInAppNotification = async (userId, title, message, type) => {
  // Example: Save to notifications table
  console.log(`Saving in-app notification for user ${userId}`);
  // const notification = await Notification.create({
  //   user_id: userId,
  //   title,
  //   message,
  //   type,
  //   read: false,
  //   created_at: new Date()
  // });
  // return notification;
};

// ========================================
// EXAMPLE USAGE
// ========================================

/**
 * Example: Sending an appointment reminder
 * 
 * const user = await User.findById(userId);
 * const notification = {
 *   type: 'reminders',
 *   title: 'Appointment Reminder',
 *   message: 'You have an appointment with Dr. Johnson tomorrow at 10:00 AM'
 * };
 * await sendNotificationWithPreferences(user, notification);
 */

/**
 * Example: Sending a confirmation notification
 * 
 * const user = await User.findById(userId);
 * const notification = {
 *   type: 'confirmations',
 *   title: 'Booking Confirmed',
 *   message: 'Your appointment has been confirmed for January 15, 2024'
 * };
 * await sendNotificationWithPreferences(user, notification);
 */

module.exports = {
  getNotificationPreferences,
  saveNotificationPreferences,
  shouldSendNotification,
  sendNotificationWithPreferences
};
