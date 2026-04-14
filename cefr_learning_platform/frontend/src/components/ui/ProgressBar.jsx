import React from 'react';
import { cn } from '../../utils/cn';

const ProgressBar = React.forwardRef(({ 
  className, 
  value = 0, 
  max = 100,
  size = 'md',
  color = 'primary',
  showLabel = false,
  animated = true,
  ...props 
}, ref) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  
  const sizeClasses = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3',
  };
  
  const colorClasses = {
    primary: 'bg-gradient-to-r from-primary-500 to-primary-600',
    success: 'bg-gradient-to-r from-success-500 to-success-600',
    warning: 'bg-gradient-to-r from-warning-500 to-warning-600',
    error: 'bg-gradient-to-r from-error-500 to-error-600',
  };
  
  const baseClasses = 'w-full bg-gray-200 rounded-full overflow-hidden';
  const fillClasses = cn(
    'h-full rounded-full transition-all duration-500 ease-out',
    colorClasses[color],
    animated && 'animate-pulse'
  );

  return (
    <div className={cn('w-full', className)} {...props}>
      {showLabel && (
        <div className="flex justify-between mb-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {props.label || 'Progress'}
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {Math.round(percentage)}%
          </span>
        </div>
      )}
      
      <div className={cn(baseClasses, sizeClasses[size])}>
        <div
          ref={ref}
          className={fillClasses}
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
  size = 48,
  strokeWidth = 8,
  color = 'primary',
  showLabel = false,
  animated = true,
  children,
  ...props 
}, ref) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  
  const colorClasses = {
    primary: 'text-primary-500',
    success: 'text-success-500',
    warning: 'text-warning-500',
    error: 'text-error-500',
  };

  return (
    <div className={cn('relative inline-flex items-center justify-center', className)} {...props}>
      <svg
        ref={ref}
        width={size}
        height={size}
        className="transform -rotate-90"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="none"
          className="text-gray-200"
        />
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
            colorClasses[color],
            animated && 'transition-all duration-500 ease-out'
          )}
        />
      </svg>
      
      {children && (
        <div className="absolute inset-0 flex items-center justify-center">
          {children}
        </div>
      )}
      
      {showLabel && !children && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {Math.round(percentage)}%
          </span>
        </div>
      )}
    </div>
  );
});

const SkillProgress = React.forwardRef(({ 
  className, 
  skill,
  value = 0,
  max = 100,
  color = 'primary',
  showPercentage = true,
  ...props 
}, ref) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  
  return (
    <div className={cn('w-full', className)} {...props}>
      <div className="flex justify-between mb-2">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {skill}
        </span>
        {showPercentage && (
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {Math.round(percentage)}%
          </span>
        )}
      </div>
      
      <ProgressBar
        ref={ref}
        value={value}
        max={max}
        size="sm"
        color={color}
        animated={true}
      />
    </div>
  );
});

ProgressBar.displayName = 'ProgressBar';
CircularProgress.displayName = 'CircularProgress';
SkillProgress.displayName = 'SkillProgress';

export { ProgressBar, CircularProgress, SkillProgress };
