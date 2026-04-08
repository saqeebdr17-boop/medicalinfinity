import React from 'react';
import { notificationTypeConfig } from '../data/mockNotifications';

/**
 * NotificationItem Component
 * Displays a single notification with type-specific styling
 * 
 * Props:
 * - notification: object with id, type, title, message, isRead, createdAt
 * - onNotificationClick: callback function when notification is clicked
 */
export default function NotificationItem({ notification, onNotificationClick }) {
  const config = notificationTypeConfig[notification.type];

  /**
   * Format relative time (e.g., "5 minutes ago")
   */
  const getRelativeTime = (date) => {
    const now = new Date();
    const diffMs = now - new Date(date);
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;

    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <button
      type="button"
      onClick={() => onNotificationClick(notification.id)}
      className={`w-full text-left px-4 py-3 border-l-4 transition duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-slate-900 ${notification.isRead
        ? 'bg-slate-800/40 border-slate-600'
        : `${config.color} border-l-4 hover:bg-slate-700/50`
        } hover:bg-slate-700/50`}
      aria-label={`${notification.title}: ${notification.message}`}
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        <span className="text-xl mt-1">{config.icon}</span>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 justify-between">
            <h4 className={`font-semibold text-sm ${notification.isRead ? 'text-slate-300' : 'text-white'}`}>
              {notification.title}
            </h4>
            {!notification.isRead && (
              <div className="w-2 h-2 bg-cyan-400 rounded-full flex-shrink-0"></div>
            )}
          </div>
          <p className={`text-xs mt-1 line-clamp-2 ${notification.isRead ? 'text-slate-500' : 'text-slate-400'}`}>
            {notification.message}
          </p>
          <p className="text-xs text-slate-600 mt-2">
            {getRelativeTime(notification.createdAt)}
          </p>
        </div>
      </div>
    </button>
  );
}
