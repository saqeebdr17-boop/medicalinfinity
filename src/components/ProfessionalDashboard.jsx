/**
 * Professional Medical Dashboard Layout
 * Complete dashboard with sidebar, responsive layout, and all sections
 */
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useProfile } from '../contexts/ProfileContext';
import Sidebar from './Sidebar';
import InsightCardPro from './InsightCardPro';
import RecentActivitySection from './RecentActivitySection';
import UpcomingAppointmentsSection from './UpcomingAppointmentsSection';
import NotificationsAlertsSection from './NotificationsAlertsSection';
import { 
  Activity, 
  CalendarDays, 
  Users, 
  ShieldCheck,
  ArrowUpRight
} from 'lucide-react';

export default function ProfessionalDashboard() {
  const { profile } = useProfile();

  useEffect(() => {
    // Page fade-in animation trigger
    window.scrollTo(0, 0);
  }, []);

  const insights = [
    {
      icon: Users,
      title: 'Total Patients',
      value: '1,234',
      description: 'Active profiles in system',
      trend: 'up',
      trendValue: '+12.5%',
      color: 'cyan',
      delay: 0
    },
    {
      icon: CalendarDays,
      title: 'Appointments Today',
      value: '42',
      description: 'Scheduled consultations',
      trend: 'up',
      trendValue: '+8.2%',
      color: 'emerald',
      delay: 0.1
    },
    {
      icon: Activity,
      title: 'Active Users',
      value: '89',
      description: 'Online now',
      trend: 'up',
      trendValue: '+5.1%',
      color: 'purple',
      delay: 0.2
    },
    {
      icon: ShieldCheck,
      title: 'System Status',
      value: 'Active',
      description: '99.8% uptime',
      trend: 'up',
      trendValue: '+0.3%',
      color: 'orange',
      delay: 0.3
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="transition-all duration-300 ml-80 md:ml-80 sm:ml-20">
        {/* Background Elements */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full mix-blend-multiply filter blur-3xl" />
          <div className="absolute -top-40 left-0 w-72 h-72 bg-purple-500/10 rounded-full mix-blend-multiply filter blur-3xl" />
        </div>

        {/* Content Wrapper */}
        <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto">
          {/* Welcome Section */}
          <motion.section
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="relative overflow-hidden rounded-3xl border border-slate-700/50 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-blue-500/10 backdrop-blur-xl p-8 sm:p-12"
            >
              {/* Animated Background */}
              <motion.div
                className="absolute inset-0 opacity-50"
                style={{
                  background: 'radial-gradient(600px at 40% 50%, rgba(6,182,212,0.1) 0%, transparent 80%)'
                }}
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.5, 0.3, 0.5]
                }}
                transition={{ duration: 8, repeat: Infinity }}
              />

              <div className="relative z-10">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 mb-4"
                >
                  <span className="h-1 w-8 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full" />
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">Welcome Back</p>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-4xl sm:text-5xl font-bold text-white mb-2"
                >
                  Hello, <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">{profile.name || 'Admin'}</span>! 👋
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-slate-400 text-lg max-w-2xl"
                >
                  Manage your health, appointments, and medical records all in one place. Stay informed with real-time insights and updates.
                </motion.p>

                {/* Quick Stats */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mt-8 flex flex-wrap gap-6 pt-8 border-t border-slate-700/50"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold">✓</div>
                    <div>
                      <p className="text-xs text-slate-400 uppercase tracking-wide">Profile Status</p>
                      <p className="text-sm font-semibold text-white">Complete</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold">✓</div>
                    <div>
                      <p className="text-xs text-slate-400 uppercase tracking-wide">Health Check</p>
                      <p className="text-sm font-semibold text-white">Up to Date</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.section>

          {/* Key Insights Grid */}
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
          >
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="text-2xl font-bold text-white mb-6 flex items-center gap-2"
            >
              <span className="h-1 w-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full" />
              Key Insights
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {insights.map((insight, index) => (
                <InsightCardPro
                  key={index}
                  icon={insight.icon}
                  title={insight.title}
                  value={insight.value}
                  description={insight.description}
                  trend={insight.trend}
                  trendValue={insight.trendValue}
                  color={insight.color}
                  delay={insight.delay}
                />
              ))}
            </div>
          </motion.section>

          {/* Below Data Sections */}
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-12"
          >
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="text-2xl font-bold text-white mb-6 flex items-center gap-2"
            >
              <span className="h-1 w-1 bg-gradient-to-r from-emerald-500 to-cyan-600 rounded-full" />
              Activity Overview
            </motion.h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Recent Activity */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="lg:col-span-1"
              >
                <RecentActivitySection />
              </motion.div>

              {/* Upcoming Appointments */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="lg:col-span-2"
              >
                <UpcomingAppointmentsSection />
              </motion.div>
            </div>

            {/* Notifications */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="mt-6"
            >
              <NotificationsAlertsSection />
            </motion.div>
          </motion.section>

          {/* CTA Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="relative overflow-hidden rounded-3xl border border-slate-700/50 bg-gradient-to-r from-slate-800/50 to-slate-900/50 backdrop-blur-xl p-12 text-center mb-12"
          >
            <div className="absolute inset-0 opacity-40 mix-blend-overlay">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-transparent to-purple-500/20" />
            </div>

            <div className="relative z-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Need Help?</h2>
              <p className="text-slate-300 max-w-2xl mx-auto mb-8">
                Our dedicated support team is available 24/7 to assist you with any questions or concerns.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-cyan-500/30 transition-all duration-300"
                >
                  Contact Support
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 border-2 border-slate-600 text-slate-300 font-semibold rounded-xl hover:bg-slate-700/50 hover:border-slate-500 transition-all duration-300"
                >
                  View Documentation
                </motion.button>
              </div>
            </div>
          </motion.section>

          {/* Footer Spacing */}
          <div className="h-12" />
        </div>
      </main>

      {/* Responsive Sidebar Adjustment */}
      <style jsx>{`
        @media (max-width: 768px) {
          main {
            margin-left: 80px;
          }
        }
        
        @media (max-width: 640px) {
          main {
            margin-left: 80px;
            padding: 1rem 0.5rem;
          }
        }

        /* Custom Scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: rgb(15 23 42);
        }

        ::-webkit-scrollbar-thumb {
          background: rgb(30 41 59 / 0.6);
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: rgb(51 65 85 / 0.8);
        }
      `}</style>
    </div>
  );
}
