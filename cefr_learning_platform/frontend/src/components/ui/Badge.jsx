import React from 'react';
import { cn } from '../../utils/cn';

const Badge = React.forwardRef(({ 
  className, 
  children, 
  variant = 'default',
  size = 'md',
  icon,
  ...props 
}, ref) => {
  const baseClasses = 'inline-flex items-center font-medium rounded-full';
  
  const variantClasses = {
    default: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200',
    primary: 'bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200',
    secondary: 'bg-secondary-100 text-secondary-800 dark:bg-secondary-900 dark:text-secondary-200',
    success: 'bg-success-100 text-success-800 dark:bg-success-900 dark:text-success-200',
    warning: 'bg-warning-100 text-warning-800 dark:bg-warning-900 dark:text-warning-200',
    error: 'bg-error-100 text-error-800 dark:bg-error-900 dark:text-error-200',
    outline: 'border border-gray-300 text-gray-800 dark:border-gray-600 dark:text-gray-200',
  };
  
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base',
  };

  const classes = cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  return (
    <span
      ref={ref}
      className={classes}
      {...props}
    >
      {icon && <span className="mr-1">{icon}</span>}
      {children}
    </span>
  );
});

const StatusBadge = React.forwardRef(({ 
  className, 
  children, 
  status = 'active',
  showDot = true,
  ...props 
}, ref) => {
  const statusConfig = {
    active: {
      color: 'success',
      dot: 'bg-success-500',
      text: 'Active'
    },
    inactive: {
      color: 'gray',
      dot: 'bg-gray-500',
      text: 'Inactive'
    },
    pending: {
      color: 'warning',
      dot: 'bg-warning-500',
      text: 'Pending'
    },
    error: {
      color: 'error',
      dot: 'bg-error-500',
      text: 'Error'
    },
    completed: {
      color: 'success',
      dot: 'bg-success-500',
      text: 'Completed'
    },
  };

  const config = statusConfig[status];
  
  return (
    <Badge
      ref={ref}
      variant={config.color}
      size="md"
      className={cn('gap-1', className)}
      {...props}
    >
      {showDot && (
        <span className={cn('w-2 h-2 rounded-full', config.dot)} />
      )}
      {children || config.text}
    </Badge>
  );
});

const CountBadge = React.forwardRef(({ 
  className, 
  count, 
  max = 99,
  showZero = false,
  position = 'top-right',
  ...props 
}, ref) => {
  if (!showZero && count === 0) {
    return null;
  }

  const displayCount = count > max ? `${max}+` : count;
  
  const positionClasses = {
    'top-right': '-top-1 -right-1',
    'top-left': '-top-1 -left-1',
    'bottom-right': '-bottom-1 -right-1',
    'bottom-left': '-bottom-1 -left-1',
  };

  return (
    <span
      ref={ref}
      className={cn(
        'absolute w-5 h-5 rounded-full bg-error-500 text-white text-xs font-bold flex items-center justify-center',
        positionClasses[position],
        className
      )}
      {...props}
    >
      {displayCount}
    </span>
  );
});

const LevelBadge = React.forwardRef(({ 
  className, 
  level, 
  description,
  ...props 
}, ref) => {
  const levelColors = {
    'A1': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    'A2': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    'B1': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    'B2': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    'C1': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    'C2': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  };

  const levelDescriptions = {
    'A1': 'Beginner',
    'A2': 'Elementary',
    'B1': 'Intermediate',
    'B2': 'Upper Intermediate',
    'C1': 'Advanced',
    'C2': 'Proficiency',
  };

  return (
    <Badge
      ref={ref}
      variant="default"
      size="md"
      className={cn(levelColors[level], className)}
      title={description || levelDescriptions[level]}
      {...props}
    >
      {level}
    </Badge>
  );
});

Badge.displayName = 'Badge';
StatusBadge.displayName = 'StatusBadge';
CountBadge.displayName = 'CountBadge';
LevelBadge.displayName = 'LevelBadge';

export { Badge, StatusBadge, CountBadge, LevelBadge };
