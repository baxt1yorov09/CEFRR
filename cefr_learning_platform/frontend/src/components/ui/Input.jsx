import React from 'react';
import { cn } from '../../utils/cn';

const Input = React.forwardRef(({ 
  className, 
  type = 'text', 
  placeholder,
  error,
  disabled = false,
  icon,
  iconPosition = 'left',
  label,
  helperText,
  variant = 'default',
  ...props 
}, ref) => {
  const baseClasses = 'w-full px-4 py-3 rounded-lg border-2 focus:outline-none transition-colors duration-200 text-base disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantClasses = {
    default: 'border-gray-300 focus:border-primary-500',
    error: 'border-error-500 focus:border-error-600',
    success: 'border-success-500 focus:border-success-600',
  };
  
  const iconPadding = icon ? (iconPosition === 'left' ? 'pl-12' : 'pr-12') : '';
  
  const classes = cn(
    baseClasses,
    variantClasses[error ? 'error' : variant],
    iconPadding,
    className
  );

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {label}
        </label>
      )}
      
      <div className="relative">
        {icon && iconPosition === 'left' && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}
        
        <input
          ref={ref}
          type={type}
          placeholder={placeholder}
          disabled={disabled}
          className={classes}
          {...props}
        />
        
        {icon && iconPosition === 'right' && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}
      </div>
      
      {helperText && (
        <p className={cn(
          'mt-2 text-sm',
          error ? 'text-error-600' : 'text-gray-600 dark:text-gray-400'
        )}>
          {helperText}
        </p>
      )}
      
      {error && (
        <p className="mt-2 text-sm text-error-600">
          {error}
        </p>
      )}
    </div>
  );
});

const FloatingLabelInput = React.forwardRef(({ 
  className, 
  type = 'text', 
  placeholder,
  label,
  error,
  disabled = false,
  ...props 
}, ref) => {
  const baseClasses = 'peer w-full px-4 pt-6 pb-2 rounded-lg border-2 focus:outline-none transition-colors duration-200 text-base disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantClasses = {
    default: 'border-gray-300 focus:border-primary-500',
    error: 'border-error-500 focus:border-error-600',
    success: 'border-success-500 focus:border-success-600',
  };

  const classes = cn(
    baseClasses,
    variantClasses[error ? 'error' : 'default'],
    className
  );

  return (
    <div className="relative">
      <input
        ref={ref}
        type={type}
        placeholder=" "
        disabled={disabled}
        className={classes}
        {...props}
      />
      
      <label
        className={cn(
          'absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 transition-all duration-200 peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary-500 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs',
          error && 'peer-focus:text-error-500'
        )}
      >
        {label}
      </label>
      
      {error && (
        <p className="mt-2 text-sm text-error-600">
          {error}
        </p>
      )}
    </div>
  );
});

const SearchInput = React.forwardRef(({ 
  className, 
  placeholder = 'Search lessons, movies, books...',
  ...props 
}, ref) => {
  return (
    <div className="relative">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      
      <input
        ref={ref}
        type="search"
        placeholder={placeholder}
        className={cn(
          'w-full pl-12 pr-4 py-3 rounded-full bg-gray-100 border-2 border-transparent focus:bg-white focus:border-primary-500 transition-all duration-200',
          className
        )}
        {...props}
      />
    </div>
  );
});

Input.displayName = 'Input';
FloatingLabelInput.displayName = 'FloatingLabelInput';
SearchInput.displayName = 'SearchInput';

export { Input, FloatingLabelInput, SearchInput };
