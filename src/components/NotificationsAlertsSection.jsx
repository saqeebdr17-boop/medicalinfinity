/**
 * Notifications & Alerts Component
 * Displays system alerts, messages, and notifications
 */
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bell, 
  AlertTriangle,
  AlertCircle,
  Info,
  X,
  CheckCircle
} from 'lucide-react';

export default function NotificationsAlerts() {
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: 'warning',
      title: 'Lab Results Ready',
      message: 'Your recent blood test results are now available',
      icon: AlertTriangle,
      timestamp: '30 minutes ago',
      read: false
    },
    {
      id: 2,
      type: 'info',
      title: 'Medication Reminder',
      message: 'Take your daily vitamins - refill needed in 3 days',
      icon: Info,
      timestamp: '1 hour ago',
      read: false
    },
    {
      id: 3,
      type: 'error',
      title: 'Appointment Rescheduled',
      message: 'Your appointment with Dr. Smith has been moved to April 20',
      icon: AlertCircle,
      timestamp: '2 hours ago',
      read: true
    },
    {
      id: 4,
      type: 'success',
      title: 'Prescription Filled',
      message: 'Your prescription is ready for pickup at the pharmacy',
      icon: CheckCircle,
      timestamp: '3 hours ago',
      read: true
    }
  ]);

  const dismissAlert = (id) => {
    setAlerts(alerts.filter(alert => alert.id !== id));
  };

  const markAsRead = (id) => {
    setAlerts(alerts.map(alert =>
      alert.id === id ? { ...alert, read: true } : alert
    ));
  };

  const typeStyles = {
    warning: {
      bg: 'bg-amber-900/20',
      border: 'border-amber-500/30',
      text: 'text-amber-400',
      badge: 'bg-amber-500/20 text-amber-300'
    },
    info: {
      bg: 'bg-blue-900/20',
      border: 'border-blue-500/30',
      text: 'text-blue-400',
      badge: 'bg-blue-500/20 text-blue-300'
    },
    error: {
      bg: 'bg-rose-900/20',
      border: 'border-rose-500/30',
      text: 'text-rose-400',
      badge: 'bg-rose-500/20 text-rose-300'
    },
    success: {
      bg: 'bg-emerald-900/20',
      border: 'border-emerald-500/30',
      text: 'text-emerald-400',
      badge: 'bg-emerald-500/20 text-emerald-300'
    }
  };

  const unreadCount = alerts.filter(a => !a.read).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="rounded-2xl border border-slate-700/50 bg-slate-800/50 backdrop-blur-xl p-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Bell className="w-5 h-5 text-amber-400" />
              Notifications & Alerts
            </h2>
            {unreadCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="inline-flex items-center justify-center w-6 h-6 text-xs font-bold text-white bg-gradient-to-r from-red-500 to-rose-600 rounded-full animate-pulse"
              >
                {unreadCount}
              </motion.span>
            )}
          </div>
          <p className="text-slate-400 text-sm mt-1">Stay updated with important notifications</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-4 py-2 bg-amber-500/20 border border-amber-500/50 text-amber-300 rounded-lg hover:bg-amber-500/30 transition-colors text-sm font-medium"
        >
          Manage
        </motion.button>
      </div>

      {/* Alerts List */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        <AnimatePresence>
          {alerts.map((alert, index) => {
            const Icon = alert.icon;
            const styles = typeStyles[alert.type];

            return (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.08 }}
                onClick={() => !alert.read && markAsRead(alert.id)}
                className={`group relative overflow-hidden rounded-xl border-2 ${styles.border} ${styles.bg} backdrop-blur-sm p-4 cursor-pointer transition-all duration-300 hover:shadow-lg ${!alert.read ? 'shadow-lg shadow-' + alert.type + '-500/20' : ''}`}
              >
                {/* Unread Indicator */}
                {!alert.read && (
                  <motion.div
                    className="absolute left-0 top-0 w-1.5 h-full bg-gradient-to-b from-current"
                    style={{
                      backgroundImage: `linear-gradient(to bottom, ${alert.type === 'warning' ? '#fbbf24' : alert.type === 'info' ? '#3b82f6' : alert.type === 'error' ? '#f43f5e' : '#10b981'}, transparent)`
                    }}
                  />
                )}

                <div className="flex items-start gap-3">
                  {/* Icon */}
                  <motion.div
                    className={`flex-shrink-0 w-10 h-10 rounded-lg ${styles.badge} flex items-center justify-center mt-0.5`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon size={18} />
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-semibold text-white">{alert.title}</h3>
                      {!alert.read && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="flex-shrink-0 w-2 h-2 rounded-full bg-current"
                          style={{ color: styles.text }}
                        />
                      )}
                    </div>
                    <p className="text-slate-400 text-sm mb-2">{alert.message}</p>
                    <span className="text-slate-500 text-xs">{alert.timestamp}</span>
                  </div>

                  {/* Close Button */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      dismissAlert(alert.id);
                    }}
                    className="flex-shrink-0 text-slate-500 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-1"
                  >
                    <X size={16} />
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Empty State */}
      {alerts.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="py-12 text-center"
        >
          <Bell className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400 font-medium">No notifications</p>
          <p className="text-slate-500 text-sm">You're all caught up!</p>
        </motion.div>
      )}

      {/* Footer */}
      {alerts.length > 0 && (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-slate-700/50 to-slate-800/50 border border-slate-700/50 text-slate-300 hover:text-white hover:border-slate-600/50 hover:bg-gradient-to-r hover:from-slate-700/70 hover:to-slate-800/70 transition-all duration-300 font-medium text-sm"
        >
          View All Alerts
        </motion.button>
      )}
    </motion.div>
  );
}
