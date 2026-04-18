import React from 'react';

/**
 * RiskDistributionChart Component
 * Displays patient risk levels as a pie chart
 */
export default function RiskDistributionChart({ data = null }) {
  const defaultData = {
    lowRisk: 55,
    mediumRisk: 30,
    highRisk: 15
  };

  const chartData = data || defaultData;
  const total = chartData.lowRisk + chartData.mediumRisk + chartData.highRisk;

  // Calculate angles for pie chart
  const lowAngle = (chartData.lowRisk / total) * 360;
  const mediumAngle = (chartData.mediumRisk / total) * 360;
  const highAngle = (chartData.highRisk / total) * 360;

  return (
    <div className="rounded-lg border p-6 transition-colors duration-300" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
      <div className="flex items-center gap-2 mb-6">
        <span className="inline-block w-3 h-3 rounded-full" style={{ backgroundColor: '#a855f7' }}></span>
        <h3 className="text-xl font-semibold text-white">Patient Risk Level Distribution</h3>
      </div>

      <div className="flex items-center justify-between">
        {/* Pie Chart */}
        <div className="relative w-48 h-48">
          <svg width="100%" height="100%" viewBox="0 0 100 100">
            {/* Low Risk - Green */}
            <path
              d={getPiePath(0, lowAngle, 40)}
              fill="#10b981"
              stroke="#1a2638"
              strokeWidth="2"
            />
            {/* Medium Risk - Orange */}
            <path
              d={getPiePath(lowAngle, lowAngle + mediumAngle, 40)}
              fill="#f59e0b"
              stroke="#1a2638"
              strokeWidth="2"
            />
            {/* High Risk - Red */}
            <path
              d={getPiePath(lowAngle + mediumAngle, lowAngle + mediumAngle + highAngle, 40)}
              fill="#ef4444"
              stroke="#1a2638"
              strokeWidth="2"
            />
            {/* Center circle for donut effect */}
            <circle cx="50" cy="50" r="28" fill="#1a2638" />
            {/* Center text */}
            <text
              x="50"
              y="55"
              textAnchor="middle"
              className="text-xs font-bold"
              fill="#e2e8f0"
              fontSize="20"
            >
              {total}
            </text>
          </svg>
        </div>

        {/* Legend and Stats */}
        <div className="flex-1 ml-6 space-y-4">
          {/* Low Risk */}
          <div className="p-4 rounded-lg" style={{ backgroundColor: '#1a2638', borderColor: '#10b981', border: '1px solid' }}>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">Low Risk</span>
              <span className="text-lg font-bold" style={{ color: '#10b981' }}>{chartData.lowRisk}%</span>
            </div>
          </div>

          {/* Medium Risk */}
          <div className="p-4 rounded-lg" style={{ backgroundColor: '#1a2638', borderColor: '#f59e0b', border: '1px solid' }}>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">Medium Risk</span>
              <span className="text-lg font-bold" style={{ color: '#f59e0b' }}>{chartData.mediumRisk}%</span>
            </div>
          </div>

          {/* High Risk */}
          <div className="p-4 rounded-lg" style={{ backgroundColor: '#1a2638', borderColor: '#ef4444', border: '1px solid' }}>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">High Risk</span>
              <span className="text-lg font-bold" style={{ color: '#ef4444' }}>{chartData.highRisk}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="text-xs text-slate-500 mt-4">
        💝 Risk distribution among your patient population
      </p>
    </div>
  );
}

/**
 * Helper function to get pie path coordinates
 */
function getPiePath(startAngle, endAngle, radius) {
  const start = polarToCartesian(50, 50, radius, endAngle);
  const end = polarToCartesian(50, 50, radius, startAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;

  return [
    `M 50 50`,
    `L ${start.x} ${start.y}`,
    `A ${radius} ${radius} 0 ${largeArc} 0 ${end.x} ${end.y}`,
    `Z`
  ].join(' ');
}

function polarToCartesian(centerX, centerY, radius, angleInDegrees) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians)
  };
}