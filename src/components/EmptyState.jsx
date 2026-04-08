/**
 * EmptyState Component
 * USABILITY FIX: Show helpful messages when no data is available
 * Reduces confusion and guides users on what to do next
 */
export default function EmptyState({
    icon,
    title,
    description,
    actionLabel,
    onAction,
    variant = 'default'
}) {
    const variantClasses = {
        default: 'text-slate-400',
        success: 'text-green-400',
        info: 'text-cyan-400',
        warning: 'text-yellow-400'
    };

    return (
        <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
            {icon && (
                <div className={`mb-4 ${variantClasses[variant]}`}>
                    {icon}
                </div>
            )}
            <p className="text-lg font-semibold text-slate-300 mb-2">{title}</p>
            <p className="text-sm text-slate-400 mb-6 max-w-sm">{description}</p>
            {actionLabel && onAction && (
                <button
                    onClick={onAction}
                    className="px-6 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg transition font-medium text-sm"
                    aria-label={actionLabel}
                >
                    {actionLabel}
                </button>
            )}
        </div>
    );
}