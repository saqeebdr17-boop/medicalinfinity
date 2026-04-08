import React from 'react';

/**
 * A single insight card that shows title, description, priority and optional actions.
 * Features:
 *  - Clean card layout with rounded corners and shadow
 *  - Priority badge with color-coded styling (low, medium, high)
 *  - Dismissible with close button
 *  - Optional "Mark as Started" button for tracking progress
 * 
 * Props:
 *  - insight: { id, title, description, priority, started }
 *  - onDismiss: function(id) - called when card is dismissed
 *  - onStart: function(id) - called when "Mark as Started" is clicked
 */
export default function InsightCard({ insight, onDismiss, onStart }) {
    const { id, title, description, priority, started } = insight;

    // Priority-based color scheme
    const priorityStyles = {
        low: {
            badge: 'bg-green-900/30 text-green-300 border border-green-500/30',
            icon: 'text-green-400'
        },
        medium: {
            badge: 'bg-amber-900/30 text-amber-300 border border-amber-500/30',
            icon: 'text-amber-400'
        },
        high: {
            badge: 'bg-red-900/30 text-red-300 border border-red-500/30',
            icon: 'text-red-400'
        },
    };

    const currentStyles = priorityStyles[priority] || priorityStyles.low;

    return (
        <div className="relative bg-gradient-to-br from-slate-800 to-slate-700 rounded-lg shadow-lg border border-slate-600/50 p-6 space-y-4 hover:border-slate-500 hover:shadow-xl transition-all duration-300 group">
            {/* Close Button */}
            <button
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-200 hover:bg-slate-600/50 rounded-lg p-1.5 transition-all duration-200 opacity-0 group-hover:opacity-100"
                onClick={() => onDismiss(id)}
                aria-label="Dismiss insight"
                title="Dismiss this insight"
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>

            {/* Header with Title and Priority Badge */}
            <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white leading-snug">{title}</h3>
                </div>
                <span className={`inline-block px-3 py-1.5 text-xs font-bold rounded-full whitespace-nowrap uppercase tracking-wide ${currentStyles.badge}`}>
                    {priority}
                </span>
            </div>

            {/* Description */}
            <p className="text-slate-300 text-sm leading-relaxed">{description}</p>

            {/* Mark as Started Button - Optional */}
            {onStart && (
                <div className="pt-2">
                    <button
                        className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${started
                                ? 'bg-slate-700/50 text-slate-400 cursor-not-allowed border border-slate-600'
                                : 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95 border border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/20'
                            }`}
                        onClick={() => !started && onStart(id)}
                        disabled={started}
                    >
                        <svg
                            className={`w-4 h-4 ${started ? '' : ''}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            {started ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                            )}
                        </svg>
                        <span>{started ? 'Started' : 'Mark as Started'}</span>
                    </button>
                </div>
            )}
        </div>
    );
}
