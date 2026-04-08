import React from 'react';
import NotificationItem from './NotificationItem';

/**
 * NotificationDropdown Component
 * Displays a dropdown panel with list of notifications
 * 
 * Props:
 * - notifications: array of notification objects
 * - unreadCount: number of unread notifications
 * - onNotificationClick: callback when a notification is clicked
 * - onMarkAllAsRead: callback when "Mark all as read" is clicked
 * - isOpen: boolean indicating if dropdown is open
 */
export default function NotificationDropdown({
  notifications,
  unreadCount,
  onNotificationClick,
  onMarkAllAsRead,
  isOpen
}) {
  if (!isOpen) return null;

  return (
    <div
      className="absolute right-0 mt-2 w-96 bg-slate-800 border border-slate-700 rounded-lg shadow-2xl z-50 overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notification-dialog-title"
      aria-describedby="notification-dialog-description"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-700 to-slate-700 px-4 py-3 border-b border-slate-600 flex items-center justify-between">
        <div>
          <h3 id="notification-dialog-title" className="text-white font-bold text-sm">Notifications</h3>
          {unreadCount > 0 && (
            <p id="notification-dialog-description" className="text-xs text-cyan-400 mt-0.5" aria-live="polite">{unreadCount} unread</p>
          )}
        </div>
        {unreadCount > 0 && (
          <button
            onClick={onMarkAllAsRead}
            className="text-xs bg-cyan-600/30 hover:bg-cyan-600/50 text-cyan-300 px-2 py-1 rounded border border-cyan-600/40 transition duration-200 font-semibold"
            title="Mark all notifications as read"
          >
            Mark all as read
          </button>
        )}
      </div>

      {/* Notifications List */}
      <div className="max-h-96 overflow-y-auto">
        {notifications && notifications.length > 0 ? (
          <div className="divide-y divide-slate-700/50">
            {notifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onNotificationClick={onNotificationClick}
              />
            ))}
          </div>
        ) : (
          <div className="px-4 py-8 text-center">
            <svg className="w-12 h-12 text-slate-600 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <p className="text-slate-400 text-sm font-medium">No notifications yet</p>
            <p className="text-slate-600 text-xs mt-1">You're all caught up!</p>
          </div>
        )}
      </div>

      {/* Footer */}
      {notifications && notifications.length > 0 && (
        <div className="bg-slate-700/30 px-4 py-3 border-t border-slate-700 text-center">
          <button
            type="button"
            className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold transition duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-slate-800"
            aria-label="View all notifications"
          >
            View all notifications →
          </button>
        </div>
      )}
    </div>
  );
}
