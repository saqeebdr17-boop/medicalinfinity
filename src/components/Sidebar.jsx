/**
 * Professional Sidebar Navigation Component
 * Collapsible, with active state highlighting and smooth transitions
 */
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, 
  X, 
  LayoutDashboard, 
  Users, 
  Calendar, 
  FileText, 
  User,
  ChevronRight 
} from 'lucide-react';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();

  const menuItems = [
    { label: 'Dashboard', path: '/admin-dashboard', icon: LayoutDashboard },
    { label: 'Patients', path: '/patient-list', icon: Users },
    { label: 'Appointments', path: '/appointments', icon: Calendar },
    { label: 'Reports', path: '/reports', icon: FileText },
    { label: 'Profile', path: '/profile', icon: User },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Sidebar */}
      <motion.aside
        className={`fixed left-0 top-0 h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 border-r border-slate-700/50 z-40 transition-all duration-300 overflow-hidden`}
        style={{ width: isOpen ? '280px' : '80px' }}
        animate={{ width: isOpen ? 280 : 80 }}
      >
        {/* Logo Section */}
        <div className={`flex items-center justify-between h-24 px-4 border-b border-slate-700/50 ${!isOpen && 'justify-center'}`}>
          {isOpen && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3 flex-1">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </div>
              <div className="overflow-hidden">
                <p className="text-white font-bold text-sm">Infinity</p>
                <p className="text-cyan-400 text-xs">Medical</p>
              </div>
            </motion.div>
          )}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors text-slate-400 hover:text-white"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-2 py-6 space-y-2 overflow-y-auto">
          <AnimatePresence>
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              
              return (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    to={item.path}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group relative overflow-hidden ${
                      active
                        ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 shadow-lg'
                        : 'text-slate-400 hover:text-slate-300 hover:bg-slate-700/30'
                    }`}
                  >
                    {/* Active indicator */}
                    {active && (
                      <motion.div
                        className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-cyan-500 to-blue-600"
                        layoutId="activeIndicator"
                        transition={{ type: 'spring', stiffness: 380, damping: 40 }}
                      />
                    )}
                    
                    <Icon 
                      size={20} 
                      className={`flex-shrink-0 transition-all duration-300 ${active ? 'text-cyan-400' : 'group-hover:text-cyan-400'}`}
                    />
                    
                    {isOpen && (
                      <motion.div className="flex-1 min-w-0">
                        <span className="text-sm font-medium whitespace-nowrap">{item.label}</span>
                      </motion.div>
                    )}
                    
                    {isOpen && active && (
                      <ChevronRight size={16} className="text-cyan-400 flex-shrink-0" />
                    )}
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </nav>

        {/* Footer Section */}
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="px-4 py-4 border-t border-slate-700/50 space-y-3"
          >
            <div className="bg-slate-700/50 p-3 rounded-lg">
              <p className="text-xs text-slate-400 mb-1">Status</p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-xs text-slate-300 font-medium">System Online</span>
              </div>
            </div>
          </motion.div>
        )}
      </motion.aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
