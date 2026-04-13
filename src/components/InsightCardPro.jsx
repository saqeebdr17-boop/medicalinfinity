/**
 * Professional Insight Card Component
 * Displays key metrics with icons, animations, and hover effects
 */
import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function InsightCard({ 
  icon: Icon, 
  title, 
  value, 
  description, 
  trend = 'up',
  trendValue = '+2.5%',
  color = 'cyan',
  delay = 0 
}) {
  const colorClasses = {
    cyan: {
      bg: 'bg-cyan-900/20',
      border: 'border-cyan-500/30',
      text: 'text-cyan-400',
      glow: 'shadow-cyan-500/20'
    },
    emerald: {
      bg: 'bg-emerald-900/20',
      border: 'border-emerald-500/30',
      text: 'text-emerald-400',
      glow: 'shadow-emerald-500/20'
    },
    purple: {
      bg: 'bg-purple-900/20',
      border: 'border-purple-500/30',
      text: 'text-purple-400',
      glow: 'shadow-purple-500/20'
    },
    orange: {
      bg: 'bg-orange-900/20',
      border: 'border-orange-500/30',
      text: 'text-orange-400',
      glow: 'shadow-orange-500/20'
    }
  };

  const colors = colorClasses[color] || colorClasses.cyan;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className={`relative group rounded-2xl border-2 ${colors.border} ${colors.bg} backdrop-blur-xl p-6 overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl ${colors.glow}`}
    >
      {/* Animated Background Gradient */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at top right, ${color === 'cyan' ? '#06b6d4' : color === 'emerald' ? '#10b981' : color === 'purple' ? '#a855f7' : '#f97316'}20 0%, transparent 60%)`
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Icon Section */}
        <motion.div
          className={`w-14 h-14 rounded-xl ${colors.bg} border ${colors.border} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
        >
          <Icon className={`w-7 h-7 ${colors.text}`} />
        </motion.div>

        {/* Text Content */}
        <div className="space-y-2">
          <p className="text-slate-400 text-sm font-medium uppercase tracking-wide">{title}</p>
          
          <div className="flex items-baseline gap-3">
            <h3 className="text-3xl font-bold text-white">{value}</h3>
            <motion.div
              className={`flex items-center gap-1 px-3 py-1 rounded-full ${color === 'cyan' ? 'bg-cyan-500/20 text-cyan-300' : color === 'emerald' ? 'bg-emerald-500/20 text-emerald-300' : color === 'purple' ? 'bg-purple-500/20 text-purple-300' : 'bg-orange-500/20 text-orange-300'}`}
              whileHover={{ scale: 1.05 }}
            >
              {trend === 'up' ? (
                <TrendingUp size={14} />
              ) : (
                <TrendingDown size={14} />
              )}
              <span className="text-xs font-semibold">{trendValue}</span>
            </motion.div>
          </div>

          <p className="text-slate-500 text-sm">{description}</p>
        </div>
      </div>

      {/* Animated Border Gradient */}
      <motion.div
        className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
        style={{
          border: `1px solid`,
          borderImage: `linear-gradient(135deg, ${color === 'cyan' ? '#06b6d4' : color === 'emerald' ? '#10b981' : color === 'purple' ? '#a855f7' : '#f97316'} 0%, transparent 100%)`
        }}
      />
    </motion.div>
  );
}
