import React from 'react';

/**
 * MetricsStatusCards Component
 * Displays key health metrics as status cards
 */
export default function MetricsStatusCards({ data = null }) {
  const defaultData = [
    {
      label: 'Low Risk Patients',
      percentage: 55,
      icon: '✓',
      color: '#10b981',
      bgColor: '#dcfce7'
    },
    {
      label: 'Medium Risk Patients',
      percentage: 30,
      icon: '⚡',
      color: '#f59e0b',
      bgColor: '#fed7aa'
    },
    {
      label: 'High Risk Patients',
      percentage: 15,
      icon: '⚠️',
      color: '#ef4444',
      bgColor: '#fecaca'
    }
  ];

  const cards = data || defaultData;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {cards.map((card, idx) => (
        <div
          key={idx}
          className="card-hover rounded-lg p-6 text-white"
          style={{ backgroundColor: card.bgColor }}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium mb-2" style={{ color: card.color }}>
                {card.label}
              </p>
              <p className="text-4xl font-bold" style={{ color: card.color }}>
                {card.percentage}%
              </p>
            </div>
            <div className="text-2xl">{card.icon}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
