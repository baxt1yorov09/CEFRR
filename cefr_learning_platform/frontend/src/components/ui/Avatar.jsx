import React from 'react';
import { cn } from '../../utils/cn';
import { User } from 'lucide-react';

const Avatar = React.forwardRef(({ 
  className, 
  src, 
  alt,
  size = 'md',
  fallback,
  status,
  statusPosition = 'bottom-right',
  ...props 
}, ref) => {
  const sizeClasses = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
    '2xl': 'w-20 h-20',
    '3xl': 'w-24 h-24',
  };

  const statusSizeClasses = {
    xs: 'w-2 h-2',
    sm: 'w-2.5 h-2.5',
    md: 'w-3 h-3',
    lg: 'w-3.5 h-3.5',
    xl: 'w-4 h-4',
    '2xl': 'w-5 h-5',
    '3xl': 'w-6 h-6',
  };

  const statusPositionClasses = {
    'top-right': 'top-0 right-0',
    'top-left': 'top-0 left-0',
    'bottom-right': 'bottom-0 right-0',
    'bottom-left': 'bottom-0 left-0',
  };

  const statusColors = {
    online: 'bg-success-500',
    offline: 'bg-gray-500',
    away: 'bg-warning-500',
    busy: 'bg-error-500',
  };

  return (
    <div
      ref={ref}
      className={cn(
        'relative inline-flex items-center justify-center rounded-full overflow-hidden bg-gray-100 dark:bg-gray-800',
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'flex';
          }}
        />
      ) : null}
      
      {/* Fallback */}
      <div className="hidden w-full h-full items-center justify-center">
        {fallback ? (
          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
            {fallback}
          </span>
        ) : (
          <User className="w-1/2 h-1/2 text-gray-400" />
        )}
      </div>

      {/* Status Indicator */}
      {status && (
        <span
          className={cn(
            'absolute rounded-full border-2 border-white dark:border-gray-800',
            statusSizeClasses[size],
            statusPositionClasses[statusPosition],
            statusColors[status],
            status === 'online' && 'animate-pulse'
          )}
        />
      )}
    </div>
  );
});

const AvatarGroup = React.forwardRef(({ 
  className, 
  children, 
  max = 4,
  size = 'md',
  showMore = true,
  ...props 
}, ref) => {
  const avatars = React.Children.toArray(children);
  const visibleAvatars = avatars.slice(0, max);
  const remainingCount = avatars.length - max;

  const sizeClasses = {
    xs: '-space-x-1',
    sm: '-space-x-1.5',
    md: '-space-x-2',
    lg: '-space-x-2.5',
    xl: '-space-x-3',
    '2xl': '-space-x-4',
    '3xl': '-space-x-5',
  };

  return (
    <div
      ref={ref}
      className={cn('flex items-center', sizeClasses[size], className)}
      {...props}
    >
      {visibleAvatars.map((avatar, index) => (
        <div
          key={index}
          className="relative rounded-full border-2 border-white dark:border-gray-800"
        >
          {avatar}
        </div>
      ))}
      
      {showMore && remainingCount > 0 && (
        <div
          className={cn(
            'relative rounded-full border-2 border-white dark:border-gray-800 bg-gray-100 dark:bg-gray-800 flex items-center justify-center',
            sizeClasses[size].split(' ')[1].replace('-space-x-', 'w-').replace('1', '10').replace('1.5', '12').replace('2', '14').replace('2.5', '16').replace('3', '18').replace('4', '20').replace('5', '24'),
            sizeClasses[size].split(' ')[1].replace('-space-x-', 'h-').replace('1', '10').replace('1.5', '12').replace('2', '14').replace('2.5', '16').replace('3', '18').replace('4', '20').replace('5', '24')
          )}
        >
          <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
            +{remainingCount}
          </span>
        </div>
      )}
    </div>
  );
});

const UserAvatar = React.forwardRef(({ 
  className, 
  user,
  size = 'md',
  showStatus = true,
  showName = false,
  namePosition = 'right',
  ...props 
}, ref) => {
  const getInitials = (name) => {
    if (!name) return '';
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const avatarContent = (
    <Avatar
      ref={ref}
      src={user?.avatar}
      alt={user?.name || user?.email}
      size={size}
      fallback={getInitials(user?.name || user?.email)}
      status={showStatus ? user?.status : undefined}
      className={className}
      {...props}
    />
  );

  if (!showName) {
    return avatarContent;
  }

  const nameContent = (
    <div className={cn(
      'flex flex-col',
      namePosition === 'right' && 'ml-3',
      namePosition === 'bottom' && 'mt-2 text-center'
    )}>
      <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
        {user?.name || user?.email}
      </span>
      {user?.role && (
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {user.role}
        </span>
      )}
    </div>
  );

  if (namePosition === 'bottom') {
    return (
      <div className="flex flex-col items-center">
        {avatarContent}
        {nameContent}
      </div>
    );
  }

  return (
    <div className="flex items-center">
      {avatarContent}
      {nameContent}
    </div>
  );
});

Avatar.displayName = 'Avatar';
AvatarGroup.displayName = 'AvatarGroup';
UserAvatar.displayName = 'UserAvatar';

export { Avatar, AvatarGroup, UserAvatar };
