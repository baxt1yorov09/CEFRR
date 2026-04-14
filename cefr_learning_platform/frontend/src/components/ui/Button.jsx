import React from 'react';
import { cn } from '../../utils/cn';

const buttonVariants = {
  variant: {
    primary: 'bg-primary-500 hover:bg-primary-600 text-white font-medium shadow-sm hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200',
    secondary: 'bg-white border-2 border-primary-500 text-primary-500 hover:bg-primary-50 font-medium transition-all duration-200',
    success: 'bg-success-500 hover:bg-success-600 text-white font-medium transition-all duration-200',
    warning: 'bg-warning-500 hover:bg-warning-600 text-white font-medium transition-all duration-200',
    error: 'bg-error-500 hover:bg-error-600 text-white font-medium transition-all duration-200',
    outline: 'border-2 border-primary-500 text-primary-500 hover:bg-primary-50 font-medium transition-all duration-200',
    ghost: 'text-primary-600 hover:bg-primary-50 font-medium transition-all duration-200',
    link: 'text-primary-600 hover:text-primary-700 font-medium underline-offset-4 hover:underline transition-all duration-200',
  },
  size: {
    sm: 'px-4 py-2 text-sm rounded-md',
    md: 'px-6 py-3 text-base rounded-lg',
    lg: 'px-8 py-4 text-lg rounded-xl',
    icon: 'p-2 rounded-full',
  },
};

const Button = React.forwardRef(({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  children, 
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'left',
  ...props 
}, ref) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantClasses = buttonVariants.variant[variant];
  const sizeClasses = buttonVariants.size[size];
  
  const classes = cn(
    baseClasses,
    variantClasses,
    sizeClasses,
    className
  );

  return (
    <button
      ref={ref}
      className={classes}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg 
          className="animate-spin -ml-1 mr-2 h-4 w-4" 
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
      )}
      
      {!loading && icon && iconPosition === 'left' && (
        <span className="mr-2">{icon}</span>
      )}
      
      {children}
      
      {!loading && icon && iconPosition === 'right' && (
        <span className="ml-2">{icon}</span>
      )}
    </button>
  );
});

Button.displayName = 'Button';

export default Button;
