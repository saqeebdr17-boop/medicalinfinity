/**
 * Recent Activity Component
 * Displays recent patient activities with timestamps and action buttons
 */
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle, 
  AlertCircle, 
  Clock, 
  User,
  FileText,
  Plus,
  Eye
} from 'lucide-react';

export default function RecentActivity() {
  const [activities, setActivities] = useState([
    {
      id: 1,
      type: 'appointment_completed',
      patient: 'John Doe',
      action: 'Appointment Completed',
      time: '2 hours ago',
      icon: CheckCircle,
      color: 'emerald'
    },
    {
      id: 2,
      type: 'report_uploaded',
      patient: 'Jane Smith',
      action: 'Lab Report Uploaded',
      time: '4 hours ago',
      icon: FileText,
      color: 'blue'
    },
    {
      id: 3,
      type: 'alert_created',
      patient: 'Michael Brown',
      action: 'Health Alert Created',
      time: '6 hours ago',
      icon: AlertCircle,
      color: 'orange'
    },
    {
      id: 4,
      type: 'patient_registered',
      patient: 'Sarah Johnson',
      action: 'New Patient Registered',
      time: '1 day ago',
      icon: User,
      color: 'purple'
    }
  ]);

  const colorClasses = {
    emerald: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    blue: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    orange: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    purple: 'bg-purple-500/20 text-purple-400 border-purple-500/30'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="rounded-2xl border border-slate-700/50 bg-slate-800/50 backdrop-blur-xl p-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-cyan-400" />
            Recent Activity
          </h2>
          <p className="text-slate-400 text-sm mt-1">Latest updates and activities</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-4 py-2 bg-cyan-500/20 border border-cyan-500/50 text-cyan-300 rounded-lg hover:bg-cyan-500/30 transition-colors text-sm font-medium"
        >
          View All
        </motion.button>
      </div>

      {/* Activities List */}
      <div className="space-y-3">
        {activities.map((activity, index) => {
          const Icon = activity.icon;
          const colorClass = colorClasses[activity.color];

          return (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ x: 4 }}
              className="group flex items-start gap-4 p-4 rounded-xl bg-slate-700/30 border border-slate-700/50 hover:border-slate-600/50 hover:bg-slate-700/50 transition-all duration-300 cursor-pointer"
            >
              {/* Icon */}
              <motion.div
                className={`flex-shrink-0 w-10 h-10 rounded-lg border flex items-center justify-center ${colorClass}`}
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <Icon size={20} />
              </motion.div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-white font-semibold text-sm">{activity.action}</p>
                    <p className="text-slate-400 text-xs mt-1">{activity.patient}</p>
                  </div>
                  <span className="text-slate-500 text-xs whitespace-nowrap">{activity.time}</span>
                </div>
              </div>

              {/* Action Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="flex-shrink-0 w-8 h-8 rounded-lg bg-slate-600/30 hover:bg-slate-600/60 text-slate-400 hover:text-white transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100"
              >
                <Eye size={16} />
              </motion.button>
            </motion.div>
          );
        })}
      </div>

      {/* Footer Action */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-slate-700/50 to-slate-800/50 border border-slate-700/50 text-slate-300 hover:text-white hover:border-slate-600/50 hover:bg-gradient-to-r hover:from-slate-700/70 hover:to-slate-800/70 transition-all duration-300 font-medium text-sm flex items-center justify-center gap-2"
      >
        <Plus size={16} />
        Load More Activities
      </motion.button>
    </motion.div>
  );
}
