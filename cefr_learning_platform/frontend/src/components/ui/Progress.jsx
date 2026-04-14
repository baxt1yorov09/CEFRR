import React from 'react';
import { cn } from '../../utils/cn';

const ProgressBar = React.forwardRef(({ 
  className, 
  value = 0, 
  max = 100,
  size = 'md',
  variant = 'default',
  showLabel = false,
  label,
  animated = true,
  ...props 
}, ref) => {
  const percentage = Math.min((value / max) * 100, 100);
  
  const sizeClasses = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4',
  };
  
  const variantClasses = {
    default: 'bg-gray-200 dark:bg-gray-700',
    primary: 'bg-primary-100 dark:bg-primary-900',
    success: 'bg-success-100 dark:bg-success-900',
    warning: 'bg-warning-100 dark:bg-warning-900',
    error: 'bg-error-100 dark:bg-error-900',
  };
  
  const fillVariantClasses = {
    default: 'bg-primary-500',
    primary: 'bg-primary-600',
    success: 'bg-success-500',
    warning: 'bg-warning-500',
    error: 'bg-error-500',
  };

  return (
    <div className={cn('w-full', className)}>
      {showLabel && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {label}
          </span>
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {Math.round(percentage)}%
          </span>
        </div>
      )}
      
      <div
        ref={ref}
        className={cn(
          'w-full rounded-full overflow-hidden',
          sizeClasses[size],
          variantClasses[variant]
        )}
        {...props}
      >
        <div
          className={cn(
            'h-full rounded-full transition-all duration-300 ease-out',
            fillVariantClasses[variant],
            animated && 'animate-pulse'
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
});

const CircularProgress = React.forwardRef(({ 
  className, 
  value = 0, 
  max = 100,
  size = 120,
  strokeWidth = 8,
  variant = 'default',
  showLabel = true,
  label,
  ...props 
}, ref) => {
  const percentage = Math.min((value / max) * 100, 100);
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  
  const variantColors = {
    default: {
      track: 'text-gray-200 dark:text-gray-700',
      fill: 'text-primary-500',
    },
    success: {
      track: 'text-success-100 dark:text-success-900',
      fill: 'text-success-500',
    },
    warning: {
      track: 'text-warning-100 dark:text-warning-900',
      fill: 'text-warning-500',
    },
    error: {
      track: 'text-error-100 dark:text-error-900',
      fill: 'text-error-500',
    },
  };

  const colors = variantColors[variant];

  return (
    <div
      ref={ref}
      className={cn('relative inline-flex items-center justify-center', className)}
      {...props}
    >
      <svg
        width={size}
        height={size}
        className="transform -rotate-90"
      >
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="none"
          className={colors.track}
        />
        
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className={cn(
            colors.fill,
            'transition-all duration-300 ease-out'
          )}
          strokeLinecap="round"
        />
      </svg>
      
      {showLabel && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {Math.round(percentage)}%
          </span>
          {label && (
            <span className="text-xs text-gray-600 dark:text-gray-400 mt-1">
              {label}
            </span>
          )}
        </div>
      )}
    </div>
  );
});

const SkeletonLoader = React.forwardRef(({ 
  className, 
  variant = 'default',
  lines = 3,
  ...props 
}, ref) => {
  const variants = {
    default: 'h-4 w-full',
    text: 'h-4 w-full',
    heading: 'h-8 w-3/4',
    avatar: 'h-12 w-12 rounded-full',
    button: 'h-10 w-24 rounded-lg',
    card: 'h-32 w-full rounded-xl',
    image: 'h-48 w-full rounded-lg',
  };

  return (
    <div ref={ref} className={cn('space-y-2', className)} {...props}>
      {Array.from({ length: lines }).map((_, index) => (
        <div
          key={index}
          className={cn(
            'animate-pulse bg-gray-200 dark:bg-gray-700 rounded',
            variants[variant]
          )}
        />
      ))}
    </div>
  );
});

const Spinner = React.forwardRef(({ 
  className, 
  size = 'md',
  variant = 'default',
  ...props 
}, ref) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12',
  };
  
  const variantColors = {
    default: 'text-primary-500',
    success: 'text-success-500',
    warning: 'text-warning-500',
    error: 'text-error-500',
    white: 'text-white',
  };

  return (
    <div
      ref={ref}
      className={cn(
        'animate-spin',
        sizeClasses[size],
        variantColors[variant],
        className
      )}
      {...props}
    >
      <svg
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    </div>
  );
});

ProgressBar.displayName = 'ProgressBar';
CircularProgress.displayName = 'CircularProgress';
SkeletonLoader.displayName = 'SkeletonLoader';
Spinner.displayName = 'Spinner';

export { ProgressBar, CircularProgress, SkeletonLoader, Spinner };
