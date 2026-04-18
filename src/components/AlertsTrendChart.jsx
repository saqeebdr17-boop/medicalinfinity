import React from 'react';

/**
 * AlertsTrendChart Component
 * Displays alerts generated over time with threshold line
 */
export default function AlertsTrendChart({ data = null }) {
  const defaultData = {
    weeks: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    alerts: [12, 18, 15, 24],
    threshold: [15, 15, 15, 15]
  };

  const chartData = data || defaultData;
  const maxValue = 30;

  return (
    <div className="rounded-lg border p-6 transition-colors duration-300" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
      <div className="flex items-center gap-2 mb-6">
        <span className="inline-block w-3 h-3 rounded-full" style={{ backgroundColor: '#06b6d4' }}></span>
        <h3 className="text-xl font-semibold text-white">Alerts Generated Over Time</h3>
      </div>

      {/* Chart */}
      <div className="h-64 flex items-end gap-6 justify-center mb-8 px-4">
        {chartData.weeks.map((week, idx) => {
          const alertHeight = (chartData.alerts[idx] / maxValue) * 180;
          const thresholdHeight = (chartData.threshold[idx] / maxValue) * 180;

          return (
            <div key={idx} className="flex flex-col items-center gap-2">
              {/* Threshold line */}
              <div className="absolute top-12" style={{ width: '24px', height: `${thresholdHeight}px`, borderTop: '2px dashed #f59e0b' }}></div>
              
              {/* Alert bar */}
              <div
                className="rounded-t transition"
                style={{
                  width: '28px',
                  height: `${alertHeight}px`,
                  backgroundColor: '#06b6d4'
                }}
              ></div>
              
              {/* Value label */}
              <span className="text-xs font-semibold text-slate-300">{chartData.alerts[idx]}</span>
              
              {/* Week label */}
              <p className="text-xs font-medium text-slate-400">{week}</p>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex justify-center gap-6 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: '#06b6d4' }}></div>
          <span className="text-sm text-slate-400">alerts</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4" style={{ borderTop: '2px dashed #f59e0b' }}></div>
          <span className="text-sm text-slate-400">threshold</span>
        </div>
      </div>

      {/* Description */}
      <p className="text-xs text-slate-500 text-center">
        📈 Tracks alert generation trends over the selected time period
      </p>
    </div>
  );
}
