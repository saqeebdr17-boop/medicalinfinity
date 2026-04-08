import React from 'react';

/**
 * AlertItem - displays a single alert with priority badge and timestamp
 * Props:
 *  - alert: { id, title, message, alertType, status, createdAt }
 *  - onMarkAsRead: function(id)
 */
export default function AlertItem({ alert, onMarkAsRead }) {
    const { id, title, message, alertType, status, createdAt } = alert;

    const priorityStyles = {
        normal: 'bg-slate-700 text-slate-200 border border-slate-600',
        warning: 'bg-amber-700 text-amber-100 border border-amber-600',
        critical: 'bg-red-700 text-red-100 border border-red-600'
    };

    const badgeText = {
        normal: 'Normal',
        warning: 'Warning',
        critical: 'Critical'
    };

    const getRelativeTime = (date) => {
        const now = new Date();
        const diffMs = now - new Date(date);
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);

        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins}m ago`;
        if (diffHours < 24) return `${diffHours}h ago`;
        if (diffDays < 7) return `${diffDays}d ago`;
        return new Date(date).toLocaleDateString();
    };

    return (
        <div className={`relative p-4 rounded-lg shadow-sm ${priorityStyles[alertType] || priorityStyles.normal} mb-4`}>
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <h4 className="font-semibold">{title}</h4>
                    <p className="text-sm mt-1">{message}</p>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                    {badgeText[alertType]}
                </span>
            </div>
            <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-slate-300">{getRelativeTime(createdAt)}</span>
                {status !== 'read' && (
                    <button
                        onClick={() => onMarkAsRead(id)}
                        className="text-xs text-cyan-300 hover:underline"
                    >
                        Mark as read
                    </button>
                )}
            </div>
        </div>
    );
}
