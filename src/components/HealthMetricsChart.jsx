import React from 'react';

/**
 * HealthMetricsChart Component
 * Displays health metrics comparison with bar chart visualization
 */
export default function HealthMetricsChart({ data = [] }) {
  const defaultData = [
    { metric: 'Heart Rate', baseline: 72, current: 78 },
    { metric: 'Blood Pressure', baseline: 120, current: 125 },
    { metric: 'Temperature', baseline: 98, current: 98 },
    { metric: 'O2 Saturation', baseline: 98, current: 97 }
  ];

  const chartData = data.length > 0 ? data : defaultData;
  const maxValue = 130;

  return (
    <div className="rounded-lg border p-6 mb-6 transition-colors duration-300" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)' }} role="region" aria-label="Health metrics trends chart">
      <div className="flex items-center gap-2 mb-6">
        <span className="inline-block w-3 h-3 rounded-full" style={{ backgroundColor: '#10b981' }} aria-hidden="true"></span>
        <h3 className="text-xl font-semibold text-white">Health Metrics Trends</h3>
      </div>

      {/* Chart */}
      <div className="h-64 flex items-end gap-8 justify-center mb-8 px-4" role="img" aria-label="Bar chart comparing baseline and current health metrics">
        {chartData.map((item, idx) => (
          <div key={idx} className="flex flex-col items-center gap-2">
            {/* Bars */}
            <div className="flex gap-1 items-end h-48" role="region" aria-label={`${item.metric} metric: baseline ${item.baseline}, current ${item.current}`}>
              {/* Baseline Bar */}
              <div
                className="rounded-t transition"
                style={{
                  width: '24px',
                  height: `${(item.baseline / maxValue) * 180}px`,
                  backgroundColor: '#6366f1'
                }}
                aria-hidden="true"
              ></div>
              {/* Current Bar */}
              <div
                className="rounded-t transition"
                style={{
                  width: '24px',
                  height: `${(item.current / maxValue) * 180}px`,
                  backgroundColor: '#10b981'
                }}
                aria-hidden="true"
              ></div>
            </div>
            {/* Label */}
            <p className="text-xs font-medium text-slate-400 text-center">{item.metric}</p>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex justify-center gap-6 mb-4" role="region" aria-label="Chart legend">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded" style={{ backgroundColor: '#6366f1' }} aria-hidden="true"></div>
          <span className="text-sm text-slate-400">Baseline</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded" style={{ backgroundColor: '#10b981' }} aria-hidden="true"></div>
          <span className="text-sm text-slate-400">Current</span>
        </div>
      </div>

      {/* Description */}
      <p className="text-xs text-slate-500 text-center">
        Comparison of baseline vs. current health metrics
      </p>
    </div>
  );
}
