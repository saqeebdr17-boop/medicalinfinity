/**
 * Upcoming Appointments Component
 * Displays scheduled appointments with doctor info and action buttons
 */
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  Clock,
  MapPin,
  User,
  CheckCircle,
  XCircle,
  Phone
} from 'lucide-react';

export default function UpcomingAppointments() {
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      doctorName: 'Dr. Sarah Williams',
      specialty: 'Cardiologist',
      date: 'April 15, 2024',
      time: '10:00 AM',
      location: 'Clinic A - Room 201',
      status: 'confirmed',
      avatar: 'SW'
    },
    {
      id: 2,
      doctorName: 'Dr. Michael Chen',
      specialty: 'Neurologist',
      date: 'April 18, 2024',
      time: '02:30 PM',
      location: 'Clinic B - Room 105',
      status: 'pending',
      avatar: 'MC'
    },
    {
      id: 3,
      doctorName: 'Dr. Emma Rodriguez',
      specialty: 'Ophthalmologist',
      date: 'April 22, 2024',
      time: '03:45 PM',
      location: 'Eye Care Center',
      status: 'confirmed',
      avatar: 'ER'
    }
  ]);

  const handleConfirm = (id) => {
    setAppointments(appointments.map(apt => 
      apt.id === id ? { ...apt, status: 'confirmed' } : apt
    ));
  };

  const handleCancel = (id) => {
    setAppointments(appointments.filter(apt => apt.id !== id));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="rounded-2xl border border-slate-700/50 bg-slate-800/50 backdrop-blur-xl p-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-400" />
            Upcoming Appointments
          </h2>
          <p className="text-slate-400 text-sm mt-1">Manage your scheduled consultations</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-4 py-2 bg-blue-500/20 border border-blue-500/50 text-blue-300 rounded-lg hover:bg-blue-500/30 transition-colors text-sm font-medium"
        >
          Schedule New
        </motion.button>
      </div>

      {/* Appointments List */}
      <div className="space-y-4">
        {appointments.map((appointment, index) => (
          <motion.div
            key={appointment.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -4 }}
            className="group relative overflow-hidden rounded-xl border border-slate-700/50 bg-gradient-to-r from-slate-800/50 to-slate-700/30 hover:border-blue-500/30 hover:bg-slate-800/70 transition-all duration-300 p-4"
          >
            {/* Status Indicator */}
            {appointment.status === 'confirmed' && (
              <motion.div
                className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-emerald-500 to-transparent"
                layoutId={`status-${appointment.id}`}
              />
            )}
            {appointment.status === 'pending' && (
              <motion.div
                className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-orange-500 to-transparent"
                layoutId={`status-${appointment.id}`}
              />
            )}

            <div className="flex items-start gap-4">
              {/* Doctor Avatar */}
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center font-bold text-white shadow-lg"
              >
                {appointment.avatar}
              </motion.div>

              {/* Doctor Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <h3 className="text-white font-semibold">{appointment.doctorName}</h3>
                    <p className="text-slate-400 text-sm">{appointment.specialty}</p>
                  </div>
                  <motion.div
                    className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                      appointment.status === 'confirmed'
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-orange-500/20 text-orange-300'
                    }`}
                  >
                    {appointment.status === 'confirmed' ? (
                      <>
                        <CheckCircle size={12} />
                        Confirmed
                      </>
                    ) : (
                      <>
                        <Clock size={12} />
                        Pending
                      </>
                    )}
                  </motion.div>
                </div>

                {/* Appointment Details */}
                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <Calendar size={14} className="text-cyan-400" />
                    <span>{appointment.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <Clock size={14} className="text-cyan-400" />
                    <span>{appointment.time}</span>
                  </div>
                  <div className="col-span-2 flex items-center gap-2 text-slate-400 text-sm">
                    <MapPin size={14} className="text-cyan-400 flex-shrink-0" />
                    <span className="truncate">{appointment.location}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {appointment.status === 'pending' && (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleConfirm(appointment.id)}
                      className="flex-1 px-3 py-2 bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 rounded-lg hover:bg-emerald-500/30 transition-colors text-xs font-medium flex items-center justify-center gap-1"
                    >
                      <CheckCircle size={14} />
                      Confirm
                    </motion.button>
                  )}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleCancel(appointment.id)}
                    className="px-3 py-2 bg-rose-500/20 border border-rose-500/50 text-rose-300 rounded-lg hover:bg-rose-500/30 transition-colors text-xs font-medium flex items-center justify-center gap-1"
                  >
                    <XCircle size={14} />
                    {appointment.status === 'pending' ? 'Decline' : 'Cancel'}
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-3 py-2 bg-slate-600/30 border border-slate-600/50 text-slate-300 rounded-lg hover:bg-slate-600/50 transition-colors text-xs font-medium flex items-center justify-center gap-1"
                  >
                    <Phone size={14} />
                    Call
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {appointments.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="py-12 text-center"
        >
          <Calendar className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400 font-medium">No upcoming appointments</p>
          <p className="text-slate-500 text-sm">Schedule one to get started</p>
        </motion.div>
      )}
    </motion.div>
  );
}
