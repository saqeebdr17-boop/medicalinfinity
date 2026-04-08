import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    isLoading = false,
    disabled = false,
    leftIcon: LeftIcon,
    rightIcon: RightIcon,
    className = '',
    ...props
}) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
        primary: 'bg-primary-500 text-white hover:bg-primary-600 focus:ring-primary-500 active:scale-95 dark:bg-primary-600 dark:hover:bg-primary-700',
        secondary: 'bg-secondary-200 text-secondary-900 hover:bg-secondary-300 focus:ring-secondary-500 active:scale-95 dark:bg-secondary-700 dark:text-secondary-100 dark:hover:bg-secondary-600',
        outlined: 'border-2 border-primary-500 text-primary-600 hover:bg-primary-50 focus:ring-primary-500 active:scale-95 dark:border-primary-400 dark:text-primary-300 dark:hover:bg-primary-950',
        ghost: 'text-secondary-700 hover:bg-secondary-100 focus:ring-secondary-400 active:scale-95 dark:text-secondary-300 dark:hover:bg-secondary-800',
        danger: 'bg-error-500 text-white hover:bg-error-600 focus:ring-error-500 active:scale-95 dark:bg-error-600 dark:hover:bg-error-700',
        success: 'bg-success-500 text-white hover:bg-success-600 focus:ring-success-500 active:scale-95 dark:bg-success-600 dark:hover:bg-success-700',
    };

    const sizes = {
        sm: 'px-3 py-1.5 text-sm gap-1.5',
        md: 'px-4 py-2.5 text-base gap-2',
        lg: 'px-6 py-3 text-lg gap-2.5',
    };

    return (
        <motion.button
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            disabled={disabled || isLoading}
            whileHover={{ scale: disabled ? 1 : 1.02 }}
            whileTap={{ scale: disabled ? 1 : 0.98 }}
            {...props}
        >
            {isLoading ? (
                <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    {children}
                </>
            ) : (
                <>
                    {LeftIcon && <LeftIcon className="w-4 h-4" />}
                    {children}
                    {RightIcon && <RightIcon className="w-4 h-4" />}
                </>
            )}
        </motion.button>
    );
};

export default Button;
