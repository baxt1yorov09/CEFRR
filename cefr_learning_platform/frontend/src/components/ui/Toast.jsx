import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../utils/cn';
import { CheckCircle, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';

const Toast = React.forwardRef(({ 
  type = 'info',
  title,
  message,
  duration = 5000,
  onClose,
  className,
  ...props 
}, ref) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const typeConfig = {
    success: {
      icon: CheckCircle,
      bgColor: 'bg-success-50 dark:bg-success-900/20',
      borderColor: 'border-success-200 dark:border-success-800',
      iconColor: 'text-success-600 dark:text-success-400',
      titleColor: 'text-success-800 dark:text-success-200',
      messageColor: 'text-success-700 dark:text-success-300',
    },
    error: {
      icon: AlertCircle,
      bgColor: 'bg-error-50 dark:bg-error-900/20',
      borderColor: 'border-error-200 dark:border-error-800',
      iconColor: 'text-error-600 dark:text-error-400',
      titleColor: 'text-error-800 dark:text-error-200',
      messageColor: 'text-error-700 dark:text-error-300',
    },
    warning: {
      icon: AlertTriangle,
      bgColor: 'bg-warning-50 dark:bg-warning-900/20',
      borderColor: 'border-warning-200 dark:border-warning-800',
      iconColor: 'text-warning-600 dark:text-warning-400',
      titleColor: 'text-warning-800 dark:text-warning-200',
      messageColor: 'text-warning-700 dark:text-warning-300',
    },
    info: {
      icon: Info,
      bgColor: 'bg-primary-50 dark:bg-primary-900/20',
      borderColor: 'border-primary-200 dark:border-primary-800',
      iconColor: 'text-primary-600 dark:text-primary-400',
      titleColor: 'text-primary-800 dark:text-primary-200',
      messageColor: 'text-primary-700 dark:text-primary-300',
    },
  };

  const config = typeConfig[type];
  const Icon = config.icon;

  const toastContent = (
    <div
      ref={ref}
      className={cn(
        'fixed top-4 right-4 z-50 w-96 rounded-lg shadow-xl border p-4 animate-slide-in-right',
        config.bgColor,
        config.borderColor,
        className
      )}
      {...props}
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div className={cn(
          'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0',
          config.iconColor
        )}>
          <Icon className="w-5 h-5" />
        </div>
        
        {/* Content */}
        <div className="flex-1 min-w-0">
          {title && (
            <h4 className={cn('font-semibold', config.titleColor)}>
              {title}
            </h4>
          )}
          {message && (
            <p className={cn('text-sm mt-1', config.messageColor)}>
              {message}
            </p>
          )}
        </div>
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className={cn(
            'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors',
            config.messageColor
          )}
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );

  return createPortal(toastContent, document.body);
});

Toast.displayName = 'Toast';

// Toast Provider for managing multiple toasts
const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = React.useState([]);

  const addToast = (toast) => {
    const id = Date.now();
    setToasts(prev => [...prev, { ...toast, id }]);
    
    // Auto-remove after duration
    setTimeout(() => {
      removeToast(id);
    }, toast.duration || 5000);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const success = (title, message, options = {}) => {
    addToast({ type: 'success', title, message, ...options });
  };

  const error = (title, message, options = {}) => {
    addToast({ type: 'error', title, message, ...options });
  };

  const warning = (title, message, options = {}) => {
    addToast({ type: 'warning', title, message, ...options });
  };

  const info = (title, message, options = {}) => {
    addToast({ type: 'info', title, message, ...options });
  };

  return (
    <ToastContext.Provider value={{ addToast, removeToast, success, error, warning, info }}>
      {children}
      {toasts.map(toast => (
        <Toast
          key={toast.id}
          {...toast}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </ToastContext.Provider>
  );
};

const ToastContext = React.createContext();

const useToast = () => {
  const context = React.useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

export { Toast, ToastProvider, useToast };
