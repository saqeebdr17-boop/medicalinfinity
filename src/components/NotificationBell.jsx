import React, { useState, useRef, useEffect } from 'react';
import NotificationDropdown from './NotificationDropdown';
import { mockNotifications } from '../data/mockNotifications';

/**
 * NotificationBell Component
 * Main notification center with bell icon and dropdown
 * Manages notification state and interactions
 * 
 * Features:
 * - Display unread count badge
 * - Toggle dropdown on click
 * - Mark notifications as read
 * - Mark all as read
 * - Close dropdown when clicking outside
 */
export default function NotificationBell() {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  /**
   * Calculate unread notification count
   */
  const unreadCount = notifications.filter(n => !n.isRead).length;

  /**
   * Toggle dropdown visibility
   */
  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  /**
   * Mark a single notification as read
   */
  const handleNotificationClick = (notificationId) => {
    setNotifications(
      notifications.map(notification =>
        notification.id === notificationId
          ? { ...notification, isRead: true }
          : notification
      )
    );
  };

  /**
   * Mark all notifications as read
   */
  const handleMarkAllAsRead = (e) => {
    e.stopPropagation();
    setNotifications(
      notifications.map(notification => ({
        ...notification,
        isRead: true
      }))
    );
  };

  /**
   * Close dropdown when clicking outside
   */
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Notification Bell Button */}
      <button
        onClick={toggleDropdown}
        className="relative p-2 text-slate-300 hover:text-cyan-400 transition duration-200 hover:bg-slate-700 rounded-lg"
        title="Notifications"
        aria-label="Open notifications"
      >
        {/* Bell Icon */}
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0018 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
          />
        </svg>

        {/* Unread Badge */}
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full shadow-lg animate-pulse">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {/* Notification Dropdown */}
      <NotificationDropdown
        notifications={notifications}
        unreadCount={unreadCount}
        onNotificationClick={handleNotificationClick}
        onMarkAllAsRead={handleMarkAllAsRead}
        isOpen={isDropdownOpen}
      />
    </div>
  );
}
