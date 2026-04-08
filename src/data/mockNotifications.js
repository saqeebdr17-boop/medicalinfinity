// Mock Notification Data
export const mockNotifications = [
  {
    id: 1,
    type: 'appointment_reminder',
    title: 'Appointment Reminder',
    message: 'You have an appointment with Dr. Johnson tomorrow at 10:00 AM',
    isRead: false,
    createdAt: new Date(Date.now() - 5 * 60000) // 5 minutes ago
  },
  {
    id: 2,
    type: 'status_update',
    title: 'Patient Status Update',
    message: 'Patient John Doe\'s lab results are ready for review',
    isRead: false,
    createdAt: new Date(Date.now() - 15 * 60000) // 15 minutes ago
  },
  {
    id: 3,
    type: 'message',
    title: 'New Message from Dr. Smith',
    message: 'Please review the recent test results and provide your recommendations',
    isRead: true,
    createdAt: new Date(Date.now() - 1 * 60 * 60000) // 1 hour ago
  },
  {
    id: 4,
    type: 'appointment_reminder',
    title: 'Upcoming Appointment',
    message: 'Your appointment with Dr. Williams is in 3 days',
    isRead: true,
    createdAt: new Date(Date.now() - 2 * 60 * 60000) // 2 hours ago
  },
  {
    id: 5,
    type: 'status_update',
    title: 'System Update',
    message: 'Patient Management System has been updated to v2.0 with new features',
    isRead: false,
    createdAt: new Date(Date.now() - 3 * 60 * 60000) // 3 hours ago
  },
  {
    id: 6,
    type: 'message',
    title: 'Message from Admin',
    message: 'Please complete your mandatory training before end of month',
    isRead: false,
    createdAt: new Date(Date.now() - 24 * 60 * 60000) // 1 day ago
  },
  {
    id: 7,
    type: 'appointment_reminder',
    title: 'Patient Check-up Due',
    message: 'Sarah Wilson is due for her monthly check-up',
    isRead: true,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60000) // 2 days ago
  },
  {
    id: 8,
    type: 'status_update',
    title: 'Lab Report Available',
    message: 'Blood test results for patient Michael Brown are now available',
    isRead: true,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60000) // 3 days ago
  }
];

// Notification type colors
export const notificationTypeConfig = {
  appointment_reminder: {
    color: 'bg-blue-900/40 border-blue-600/40 text-blue-300',
    icon: '📅',
    label: 'Appointment'
  },
  status_update: {
    color: 'bg-green-900/40 border-green-600/40 text-green-300',
    icon: '✅',
    label: 'Status Update'
  },
  message: {
    color: 'bg-purple-900/40 border-purple-600/40 text-purple-300',
    icon: '💬',
    label: 'Message'
  }
};
