import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import Navbar from './Navbar';
import { Activity, CalendarDays, Users, ShieldCheck, BarChart3, FileText } from 'lucide-react';
import HealthMetricsChart from './HealthMetricsChart';
import RiskDistributionChart from './RiskDistributionChart';
import MetricsStatusCards from './MetricsStatusCards';
import TimeRangeFilter from './TimeRangeFilter';
import AlertsTrendChart from './AlertsTrendChart';

const stats = [
  {
    label: 'Total Patients',
    value: '1,234',
    icon: Users,
    accent: 'cyan',
    description: 'Active profiles in the system',
  },
  {
    label: 'Appointments Today',
    value: '42',
    icon: CalendarDays,
    accent: 'green',
    description: 'Scheduled patient consultations',
  },
  {
    label: 'Active Users',
    value: '89',
    icon: Activity,
    accent: 'purple',
    description: 'Doctors and staff online',
  },
  {
    label: 'System Status',
    value: 'Active',
    icon: ShieldCheck,
    accent: 'yellow',
    description: 'Operational with no incidents',
  },
];

const accentStyles = {
  cyan: 'bg-cyan-900/20 text-cyan-300 border-cyan-500/30',
  green: 'bg-green-900/20 text-green-300 border-green-500/30',
  purple: 'bg-purple-900/20 text-purple-300 border-purple-500/30',
  yellow: 'bg-yellow-900/20 text-yellow-300 border-yellow-500/30',
};

const badgeStyles = {
  red: 'text-red-300 bg-red-500/10',
  cyan: 'text-cyan-300 bg-cyan-500/10',
  yellow: 'text-yellow-300 bg-yellow-500/10',
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { user } = useUser();

  const handleLogout = () => {
    sessionStorage.removeItem('user');
    sessionStorage.removeItem('userName');
    sessionStorage.removeItem('userEmail');
    sessionStorage.removeItem('userRole');
    navigate('/');
  };

  return (
    <div className="w-full min-h-screen text-foreground transition-colors duration-300" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }} role="application" aria-label="Admin Dashboard">
      <a href="#main-content" className="skip-to-main" tabIndex="0">Skip to main content</a>
      <Navbar onLogout={handleLogout} />
      <main id="main-content" className="w-full px-4 sm:px-6 lg:px-8 py-8">
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="card-hover rounded-[2rem] border border-border bg-card p-8 shadow-soft"
          role="region"
          aria-label="Welcome section"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.3em] text-primary-500" aria-label="Page type">Admin Dashboard</p>
              <h1 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-semibold text-foreground">Welcome back, {user.name || 'Admin'}!</h1>
              <p className="mt-2 max-w-2xl text-xs sm:text-sm text-foreground-secondary">A clear summary of patient flow, resource status, and live clinical insights for your team.</p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-2xl border border-border bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-900"
              aria-label="Sign out of the system"
            >
              <FileText className="w-4 h-4 text-cyan-300" aria-hidden="true" />
              Sign out
            </button>
          </div>
        </motion.section>

        <section aria-label="Dashboard statistics" className="grid gap-6 mt-8 lg:grid-cols-4" role="region">
          {stats.map((item) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: stats.indexOf(item) * 0.1 }}
              className="card-hover rounded-[1.5rem] border border-border bg-slate-950 p-6 shadow-soft-dark"
              role="region"
              aria-labelledby={`stat-${item.label.replace(/\s+/g, '-').toLowerCase()}`}
            >
              <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border ${accentStyles[item.accent]}`} aria-hidden="true">
                <item.icon className="h-5 w-5" />
              </div>
              <p className="mt-6 text-sm uppercase tracking-[0.2em] text-slate-400" id={`stat-${item.label.replace(/\s+/g, '-').toLowerCase()}`}>{item.label}</p>
              <p className="mt-4 text-3xl font-semibold text-white" aria-live="polite">{item.value}</p>
              <p className="mt-3 text-sm text-slate-400">{item.description}</p>
            </motion.div>
          ))}
        </section>

        <section aria-label="Dashboard insights and alerts" className="grid gap-6 mt-8 lg:grid-cols-3" role="region">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="card-hover rounded-[1.5rem] border border-border bg-slate-950 p-6 shadow-soft-dark"
            role="complementary"
            aria-label="Hospital capacity status"
          >
            <h2 className="text-lg font-semibold text-white">Capacity Snapshot</h2>
            <p className="mt-3 text-sm text-slate-400">Real-time bed availability and triage status for the last 24 hours.</p>
            <div className="mt-6 space-y-4">
              <StatBadge label="ICU Availability" value="87%" color="cyan" />
              <StatBadge label="Staff Coverage" value="95%" color="green" />
              <StatBadge label="Pending Admissions" value="12" color="yellow" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="card-hover rounded-[1.5rem] border border-border bg-slate-950 p-6 shadow-soft-dark"
            role="complementary"
            aria-label="Operational alerts and system notifications"
          >
            <h2 className="text-lg font-semibold text-white">Operational Alerts</h2>
            <div className="mt-5 space-y-3" role="list">
              {[
                { title: 'Medication stock low', badge: 'High', color: 'red' },
                { title: 'System backups scheduled', badge: 'Info', color: 'cyan' },
                { title: 'Nurse shift overlap', badge: 'Medium', color: 'yellow' },
              ].map((alert) => (
                <div key={alert.title} className="card-hover rounded-2xl border border-slate-700 bg-slate-900/75 p-4" role="listitem" aria-label={`${alert.title} - ${alert.badge} priority`}>
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-sm text-slate-300">{alert.title}</p>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeStyles[alert.color]}`} aria-label={`Priority: ${alert.badge}`}>{alert.badge}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="card-hover rounded-[1.5rem] border border-border bg-slate-950 p-6 shadow-soft-dark"
            role="complementary"
            aria-label="Recent operational insights and trends"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-white">Recent Insights</h2>
                <p className="mt-2 text-sm text-slate-400">Key metrics and trending operational performance.</p>
              </div>
              <BarChart3 className="h-5 w-5 text-cyan-400" aria-hidden="true" />
            </div>
            <div className="mt-6 grid gap-3">
              <InsightCard label="Patient throughput" value="+11%" />
              <InsightCard label="Referral conversion" value="+8.4%" />
            </div>
          </motion.div>
        </section>

        {/* System-Wide Analytics */}
        <section className="mt-12" aria-label="System-wide health monitoring and performance analytics">
          <h2 className="text-2xl font-bold text-white mb-6">System-Wide Health Monitoring & Performance Reports</h2>

          {/* Time Range Filter */}
          <TimeRangeFilter onSelectRange={(range) => console.log('Selected range:', range)} />

          {/* System Performance Cards */}
          <MetricsStatusCards data={[
            {
              label: 'Overall System Health',
              percentage: 98,
              icon: '✓',
              color: '#10b981',
              bgColor: '#dcfce7'
            },
            {
              label: 'Staff Performance Score',
              percentage: 94,
              icon: '⚡',
              color: '#f59e0b',
              bgColor: '#fed7aa'
            },
            {
              label: 'Patient Satisfaction',
              percentage: 96,
              icon: '⭐',
              color: '#3b82f6',
              bgColor: '#dbeafe'
            }
          ]} />

          {/* System Metrics */}
          <HealthMetricsChart data={[
            { metric: 'Patient Admission Rate', baseline: 280, current: 312 },
            { metric: 'Doctor Efficiency', baseline: 88, current: 94 },
            { metric: 'Staff Utilization', baseline: 85, current: 92 },
            { metric: 'System Uptime', baseline: 99.5, current: 99.9 }
          ]} />

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" role="region" aria-label="Analytics charts">
            {/* Critical Alerts Management */}
            <AlertsTrendChart data={{
              weeks: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
              alerts: [24, 28, 22, 32],
              threshold: [25, 25, 25, 25]
            }} />

            {/* Hospital-Wide Risk Distribution */}
            <RiskDistributionChart data={{
              lowRisk: 57,
              mediumRisk: 28,
              highRisk: 15
            }} />
          </div>
        </section>
      </main>
    </div>
  );
}

function StatBadge({ label, value, color }) {
  return (
    <div className="card-hover flex items-center justify-between rounded-2xl border border-slate-700 bg-slate-900/80 p-4" role="region" aria-label={`${label}: ${value}`}>
      <p className="text-sm text-slate-300">{label}</p>
      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeStyles[color]}`} aria-label={`${value} percentage`}>{value}</span>
    </div>
  );
}

function InsightCard({ label, value }) {
  return (
    <div className="card-hover rounded-2xl border border-slate-700 bg-slate-900/80 p-4" role="region" aria-label={`${label} insight: ${value}`}>
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-3 text-2xl font-semibold text-white" aria-live="polite">{value}</p>
    </div>
  );
}
