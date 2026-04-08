/**
 * INTEGRATION EXAMPLES
 * This file shows practical examples of how to integrate notification preferences
 * into various parts of your application
 */

// ============================================================
// EXAMPLE 1: Appointment Reminder Service
// ============================================================

import { sendNotification } from './services/notificationSender';
import { fetchUserPreferences } from './services/notificationService';

/**
 * Send appointment reminder respecting user preferences
 * This would typically be called by a scheduled job (cron, task queue, etc)
 */
export const sendAppointmentReminder = async (appointmentId) => {
  try {
    // Fetch appointment with populated user data
    // const appointment = await db.appointments.findById(appointmentId).populate('userId');

    // Mock data for example
    const appointment = {
      id: appointmentId,
      userId: 'user123',
      doctorName: 'Dr. Johnson',
      date: '2024-01-20',
      time: '10:00 AM'
    };

    // Fetch user preferences
    const preferences = await fetchUserPreferences(appointment.userId);

    // Send notification respecting preferences
    await sendNotification({
      preferences,
      type: 'reminders',
      title: 'Appointment Reminder',
      message: `You have an appointment with ${appointment.doctorName} on ${appointment.date} at ${appointment.time}`,
      onSuccess: (result) => {
        console.log(`Reminder sent via: ${result.sentChannels.join(', ')}`);
        // Log to database for audit trail
        // logNotificationSent(appointmentId, 'reminder', result.sentChannels);
      },
      onError: (error) => {
        console.error('Failed to send reminder:', error);
        // logNotificationError(appointmentId, error);
      }
    });
  } catch (error) {
    console.error('Error in appointment reminder:', error);
  }
};

// ============================================================
// EXAMPLE 2: Booking Confirmation
// ============================================================

/**
 * Send booking confirmation to user
 * Call this after successfully creating an appointment
 */
export const sendBookingConfirmation = async (userId, bookingDetails) => {
  try {
    // Fetch user preferences
    const preferences = await fetchUserPreferences(userId);

    // Prepare notification
    const message = `Your appointment has been confirmed. 
Doctor: ${bookingDetails.doctorName}
Date: ${bookingDetails.date}
Time: ${bookingDetails.time}
Location: ${bookingDetails.location}`;

    // Send notification
    await sendNotification({
      preferences,
      type: 'confirmations',
      title: 'Appointment Confirmed',
      message,
      onSuccess: (result) => {
        console.log('Confirmation sent via:', result.sentChannels);
      },
      onError: (error) => {
        console.error('Failed to send confirmation:', error);
        // Still consider booking successful even if notification fails
      }
    });
  } catch (error) {
    console.error('Error sending booking confirmation:', error);
  }
};

// ============================================================
// EXAMPLE 3: Lab Results Notification
// ============================================================

/**
 * Notify user when lab results are ready
 */
export const notifyLabResultsReady = async (userId, testName) => {
  try {
    const preferences = await fetchUserPreferences(userId);

    await sendNotification({
      preferences,
      type: 'confirmations',
      title: 'Lab Results Ready',
      message: `Your ${testName} results are now available. Please log in to view them.`,
      onSuccess: (result) => {
        console.log('Lab notification sent via:', result.sentChannels);
      }
    });
  } catch (error) {
    console.error('Error notifying lab results:', error);
  }
};

// ============================================================
// EXAMPLE 4: Doctor to Patient Message
// ============================================================

/**
 * Send message notification from doctor to patient
 */
export const notifyNewMessage = async (userId, senderName, messagePreview) => {
  try {
    const preferences = await fetchUserPreferences(userId);

    await sendNotification({
      preferences,
      type: 'confirmations', // or could be a separate 'messages' type
      title: `New Message from ${senderName}`,
      message: messagePreview.substring(0, 100) + '...',
      onSuccess: (result) => {
        console.log('Message notification sent via:', result.sentChannels);
      }
    });
  } catch (error) {
    console.error('Error notifying new message:', error);
  }
};

// ============================================================
// EXAMPLE 5: Prescription Ready Notification
// ============================================================

/**
 * Notify when prescription is ready for pickup
 */
export const notifyPrescriptionReady = async (userId, prescriptionDetails) => {
  try {
    const preferences = await fetchUserPreferences(userId);

    const message = `Your prescription is ready for pickup at ${prescriptionDetails.pharmacy}. 
Medications: ${prescriptionDetails.medicationNames.join(', ')}`;

    await sendNotification({
      preferences,
      type: 'confirmations',
      title: 'Prescription Ready',
      message,
      onSuccess: (result) => {
        console.log('Prescription notification sent via:', result.sentChannels);
      }
    });
  } catch (error) {
    console.error('Error notifying prescription ready:', error);
  }
};

// ============================================================
// EXAMPLE 6: Custom Reminder (Medication, Follow-up, etc)
// ============================================================

/**
 * Send custom reminder to patient
 */
export const sendCustomReminder = async (userId, reminderType, details) => {
  try {
    const preferences = await fetchUserPreferences(userId);

    const reminderMessages = {
      medication: `Time to take your ${details.medicationName}. Dosage: ${details.dosage}`,
      followup: `Remember to follow up with ${details.doctorName} for ${details.reason}`,
      checkup: `It's time for your regular health checkup. Schedule your appointment today.`,
      refill: `Your prescription for ${details.medicationName} needs to be refilled`
    };

    await sendNotification({
      preferences,
      type: 'reminders',
      title: `Reminder: ${details.title}`,
      message: reminderMessages[reminderType] || details.customMessage,
      onSuccess: (result) => {
        console.log(`${reminderType} reminder sent via:`, result.sentChannels);
      }
    });
  } catch (error) {
    console.error(`Error sending ${reminderType} reminder:`, error);
  }
};

// ============================================================
// EXAMPLE 7: Bulk Notification (To Multiple Users)
// ============================================================

/**
 * Send notification to multiple users (e.g., all patients with a condition)
 * Only sends to users who have enabled notifications
 */
export const sendBulkNotification = async (userIds, notificationData) => {
  const results = {
    sent: [],
    failed: [],
    skipped: []
  };

  for (const userId of userIds) {
    try {
      // Fetch preferences
      const preferences = await fetchUserPreferences(userId);

      // Skip if user has all notifications disabled
      if (!hasAnyNotificationsEnabled(preferences)) {
        results.skipped.push(userId);
        continue;
      }

      // Send notification
      await sendNotification({
        preferences,
        type: notificationData.type,
        title: notificationData.title,
        message: notificationData.message,
        onSuccess: () => results.sent.push(userId),
        onError: () => results.failed.push(userId)
      });
    } catch (error) {
      console.error(`Error sending to user ${userId}:`, error);
      results.failed.push(userId);
    }
  }

  console.log('Bulk notification results:', results);
  return results;
};

// ============================================================
// EXAMPLE 8: React Component Integration
// ============================================================

/**
 * Example React component using notification preferences
 */
import React, { useState } from 'react';

export function BookAppointmentForm() {
  const [loading, setLoading] = useState(false);

  const handleBookAppointment = async (appointmentData) => {
    try {
      setLoading(true);

      // 1. Save appointment to database
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(appointmentData)
      });

      const appointment = await response.json();

      // 2. Get current user
      const user = JSON.parse(sessionStorage.getItem('user'));

      // 3. Send confirmation respecting preferences
      await sendBookingConfirmation(user.id, {
        doctorName: appointmentData.doctorName,
        date: appointmentData.date,
        time: appointmentData.time,
        location: appointmentData.location
      });

      // 4. Show success message
      alert('Appointment booked successfully!');
    } catch (error) {
      console.error('Error booking appointment:', error);
      alert('Error booking appointment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      // Get form data and call handleBookAppointment
    }}>
      {/* Form fields */}
      <button type="submit" disabled={loading}>
        {loading ? 'Booking...' : 'Book Appointment'}
      </button>
    </form>
  );
}

// ============================================================
// EXAMPLE 9: Notification History/Log
// ============================================================

/**
 * Log sent notifications for audit trail
 */
export const logNotificationSent = async (userId, notificationType, channels, details) => {
  try {
    const logEntry = {
      userId,
      notificationType,
      sentChannels: channels,
      sentDate: new Date(),
      details
    };

    // Save to database
    // await db.notificationLogs.create(logEntry);

    console.log('Notification logged:', logEntry);
  } catch (error) {
    console.error('Error logging notification:', error);
  }
};

// ============================================================
// EXAMPLE 10: Scheduled Jobs (Cron Jobs)
// ============================================================

/**
 * Example of scheduled appointment reminders (24 hours before)
 * Using node-cron or similar scheduling library
 */
export const scheduleAppointmentReminders = () => {
  // This would typically be in your server startup file
  
  // Schedule to run every day at 10 AM
  // const cron = require('node-cron');
  
  // cron.schedule('0 10 * * *', async () => {
  //   console.log('Running scheduled appointment reminders...');
  //   
  //   try {
  //     // Get all appointments for tomorrow
  //     const tomorrow = new Date();
  //     tomorrow.setDate(tomorrow.getDate() + 1);
  //     
  //     const appointments = await db.appointments.find({
  //       date: {
  //         $gte: tomorrow.toDateString(),
  //         $lt: new Date(tomorrow.getTime() + 24 * 60 * 60 * 1000).toDateString()
  //       }
  //     }).populate('userId');
  //     
  //     // Send reminder for each appointment
  //     for (const appointment of appointments) {
  //       await sendAppointmentReminder(appointment.id);
  //     }
  //     
  //     console.log(`Sent ${appointments.length} appointment reminders`);
  //   } catch (error) {
  //     console.error('Error in scheduled reminders:', error);
  //   }
  // });
};

// ============================================================
// HELPER FUNCTIONS
// ============================================================

/**
 * Check if user has any notifications enabled
 */
function hasAnyNotificationsEnabled(preferences) {
  const types = ['reminders', 'confirmations'];
  const channels = ['email', 'sms', 'in-app'];
  
  for (const type of types) {
    for (const channel of channels) {
      if (preferences?.[type]?.[channel]) {
        return true;
      }
    }
  }
  return false;
}

/**
 * Get user preferences with fallback to defaults
 */
export const getUserPreferencesWithDefaults = async (userId) => {
  try {
    const preferences = await fetchUserPreferences(userId);
    return preferences || getDefaultPreferences();
  } catch (error) {
    console.warn('Using default preferences due to error:', error);
    return getDefaultPreferences();
  }
};

/**
 * Get default preferences
 */
function getDefaultPreferences() {
  return {
    reminders: { email: true, sms: false, 'in-app': true },
    confirmations: { email: true, sms: true, 'in-app': true }
  };
}

// ============================================================
// SUMMARY OF EXAMPLES
// ============================================================
/*
1. ✅ Appointment Reminder Service
2. ✅ Booking Confirmation 
3. ✅ Lab Results Notification
4. ✅ Doctor to Patient Messages
5. ✅ Prescription Ready Notification
6. ✅ Custom Reminders (medication, follow-up, etc)
7. ✅ Bulk Notifications to Multiple Users
8. ✅ React Component Integration
9. ✅ Notification History/Logging
10. ✅ Scheduled Jobs/Cron Tasks

You can copy and adapt these examples to your specific use cases!
*/
