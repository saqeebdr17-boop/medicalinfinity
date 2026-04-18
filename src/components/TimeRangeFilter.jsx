import React, { useState } from 'react';

/**
 * TimeRangeFilter Component
 * Allows filtering health metrics and alerts by time period
 */
export default function TimeRangeFilter({ onSelectRange = () => {} }) {
  const [selectedRange, setSelectedRange] = useState('1month');

  const ranges = [
    { id: '1month', label: '1 Month' },
    { id: '3months', label: '3 Months' },
    { id: '1year', label: '1 Year' },
    { id: 'alltime', label: 'All Time' }
  ];

  const handleSelect = (rangeId) => {
    setSelectedRange(rangeId);
    onSelectRange(rangeId);
  };

  return (
    <div className="rounded-lg border p-4 mb-6 transition-colors duration-300" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
      <h3 className="text-white font-semibold mb-4">Time Range Filter</h3>
      <div className="flex flex-wrap gap-3">
        {ranges.map((range) => (
          <button
            key={range.id}
            onClick={() => handleSelect(range.id)}
            className="px-4 py-2 rounded-lg font-semibold text-sm transition"
            style={{
              backgroundColor: selectedRange === range.id ? '#0891b2' : '#3f4859',
              color: selectedRange === range.id ? '#fff' : '#cbd5e1',
              border: selectedRange === range.id ? '1px solid #06b6d4' : '1px solid transparent'
            }}
          >
            {range.label}
          </button>
        ))}
      </div>
    </div>
  );
}
