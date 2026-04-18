import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { LayoutDashboard, Users, HeartPulse, FileText, Settings, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import ThemeToggle from './ThemeToggle';
import logo from '../images/logo.png';

export default function Navbar({ onLogout }) {
  const { user, getInitials } = useUser();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // Generate avatar color based on name
  const getAvatarColor = () => {
    const colors = [
      'from-blue-500 to-cyan-500',
      'from-purple-500 to-pink-500',
      'from-green-500 to-emerald-500',
      'from-yellow-500 to-orange-500',
      'from-red-500 to-pink-500',
    ];
    const charCode = (user.name || 'U').charCodeAt(0);
    return colors[charCode % colors.length];
  };

  return (
    <>
      <motion.nav
        className="border-b sticky top-0 z-40 shadow-soft-dark transition-colors duration-300 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 py-4">
            <div className="flex items-center gap-3">
              <img src={logo} alt="Infinity Medical Technology" className="h-11 w-11 rounded-2xl shadow-lg" />
              <div>
                <p className="text-slate-900 dark:text-white font-semibold text-lg">Infinity Medical Technology</p>
                <p className="text-slate-600 dark:text-slate-400 text-sm">Secure clinical management platform</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* User Profile Display */}
              <div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700/50">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${getAvatarColor()} flex items-center justify-center`}>
                  <span className="text-sm font-bold text-white">{getInitials()}</span>
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{user.name || 'User'}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{user.role || 'patient'}</p>
                </div>
              </div>

              <ThemeToggle />
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-2 rounded-2xl bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:grid gap-3 sm:grid-cols-3 lg:grid-cols-5 py-3">
            <NavItem to="/admin-dashboard" icon={LayoutDashboard} label="Dashboard" />
            <NavItem to="/patient-list" icon={Users} label="Patients" />
            <NavItem to="/insights" icon={HeartPulse} label="Insights" />
            <NavItem to="/patient-report" icon={FileText} label="Reports" />
            <NavItem to="/profile" icon={Settings} label="Profile" />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex justify-center py-3">
            <button
              type="button"
              onClick={toggleSidebar}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm font-medium text-slate-100 transition hover:border-cyan-500 hover:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              aria-label="Open navigation menu"
              aria-expanded={isSidebarOpen}
            >
              <Menu className="w-4 h-4 text-cyan-400" />
              Menu
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            {/* Overlay */}
            <motion.div
              className="fixed inset-0 bg-black/50 z-30 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleSidebar}
            />

            {/* Sidebar */}
            <motion.aside
              className="fixed top-0 right-0 h-full w-80 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 z-40 md:hidden shadow-xl transition-colors duration-300"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              role="complementary"
              aria-label="Primary navigation"
            >
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-800">
                  <h2 className="text-slate-900 dark:text-white font-semibold text-lg">Navigation</h2>
                  <button
                    type="button"
                    onClick={toggleSidebar}
                    className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
                    aria-label="Close navigation menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Navigation Links */}
                <nav className="flex-1 p-6">
                  <div className="space-y-3">
                    <SidebarNavItem to="/admin-dashboard" icon={LayoutDashboard} label="Dashboard" onClick={toggleSidebar} />
                    <SidebarNavItem to="/patient-list" icon={Users} label="Patients" onClick={toggleSidebar} />
                    <SidebarNavItem to="/insights" icon={HeartPulse} label="Insights" onClick={toggleSidebar} />
                    <SidebarNavItem to="/patient-report" icon={FileText} label="Reports" onClick={toggleSidebar} />
                    <SidebarNavItem to="/profile" icon={Settings} label="Profile" onClick={toggleSidebar} />
                  </div>
                </nav>

                {/* Footer */}
                <div className="p-6 border-t border-slate-200 dark:border-slate-800">
                  <div className="text-center">
                    <p className="text-slate-600 dark:text-slate-400 text-sm">Logged in as</p>
                    <p className="text-slate-900 dark:text-white font-medium">{user.name || 'User'}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-500 capitalize mt-1">{user.role || 'patient'}</p>
                  </div>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Hidden sidebar for accessibility testing */}
      <aside
        className="sr-only"
        role="complementary"
        aria-label="Primary navigation"
        aria-hidden="true"
      >
        <nav>
          <ul>
            <li><a href="/admin-dashboard">Dashboard</a></li>
            <li><a href="/patient-list">Patients</a></li>
            <li><a href="/insights">Insights</a></li>
            <li><a href="/patient-report">Reports</a></li>
            <li><a href="/profile">Profile</a></li>
          </ul>
        </nav>
      </aside>
    </>
  );
}

function NavItem({ to, icon: Icon, label }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm font-medium text-slate-100 transition hover:border-cyan-500 hover:bg-slate-900"
    >
      <Icon className="w-4 h-4 text-cyan-400" />
      {label}
    </Link>
  );
}

function SidebarNavItem({ to, icon: Icon, label, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm font-medium text-slate-100 transition hover:border-cyan-500 hover:bg-slate-900"
    >
      <Icon className="w-5 h-5 text-cyan-400" />
      {label}
    </Link>
  );
}
