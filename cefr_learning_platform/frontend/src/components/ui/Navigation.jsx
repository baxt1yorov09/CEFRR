import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../../utils/cn';
import { 
  Menu, 
  X, 
  ChevronDown, 
  ChevronRight, 
  Home, 
  BookOpen, 
  Film, 
  Mic, 
  Headphones,
  FileText, 
  Edit,
  User, 
  Settings, 
  LogOut,
  Search,
  Bell,
  Coins,
  HelpCircle,
  Award,
  MessageSquare,
  Users,
  CreditCard,
  Trophy,
  Target,
  Book,
  Languages,
  Bot
} from 'lucide-react';
import Button from './Button';
import { Input } from './Input';
import { Avatar } from './Avatar';
import { Badge } from './Badge';

const TopNavbar = ({ 
  user, 
  onMenuToggle, 
  isSidebarOpen, 
  className,
  ...props 
}) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [notifications, setNotifications] = useState(3);
  const navigate = useNavigate();

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 z-40 transition-all duration-200',
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between h-full px-4">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          {/* Menu Toggle */}
          <button
            onClick={onMenuToggle}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors lg:hidden"
          >
            {isSidebarOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>

          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">CEFR</span>
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-gray-100 hidden sm:block">
              English Master
            </span>
          </div>
        </div>

        {/* Center Section - Search */}
        <div className="flex-1 max-w-xl mx-4 hidden md:block">
          <Input
            type="search"
            placeholder="Search lessons, movies, books..."
            icon={<Search className="w-5 h-5" />}
            className="w-full"
          />
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          {/* Mobile Search */}
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors md:hidden"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Coins */}
          <div className="hidden sm:flex items-center gap-1 px-3 py-1.5 bg-yellow-50 dark:bg-yellow-900/20 rounded-full">
            <Coins className="w-4 h-4 text-yellow-600 dark:text-yellow-400" />
            <span className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
              {user?.coins || 245}
            </span>
          </div>

          {/* Notifications */}
          <div className="relative">
            <button 
              onClick={() => navigate('/notifications')}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <Bell className="w-5 h-5" />
              {notifications > 0 && (
                <Badge
                  count={notifications}
                  className="absolute -top-1 -right-1"
                />
              )}
            </button>
          </div>

          {/* User Menu */}
          <div className="relative group">
            <button className="flex items-center gap-2 p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <Avatar
                src={user?.avatar}
                fallback={user?.name?.charAt(0) || 'U'}
                size="sm"
                status={user?.status}
              />
              <ChevronDown className="w-4 h-4 text-gray-500" />
            </button>

            {/* Dropdown Menu */}
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <div className="p-2">
                <div className="px-3 py-2 text-sm text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700">
                  {user?.name || user?.email}
                </div>
                
                <button 
                  onClick={() => navigate('/profile')}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
                >
                  <User className="w-4 h-4" />
                  Profile
                </button>
                
                <button 
                  onClick={() => navigate('/settings')}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
                >
                  <Settings className="w-4 h-4" />
                  Settings
                </button>
                
                <button 
                  onClick={() => navigate('/help')}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
                >
                  <HelpCircle className="w-4 h-4" />
                  Help
                </button>
                
                <button 
                  onClick={() => navigate('/support')}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  Support
                </button>
                
                <div className="border-t border-gray-200 dark:border-gray-700 mt-2 pt-2">
                  <button 
                    onClick={() => {
                      // Clear user session and redirect to login
                      localStorage.removeItem('token');
                      localStorage.removeItem('user');
                      // Force page reload to clear any remaining state
                      window.location.href = '/login';
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Search Overlay */}
      {isSearchOpen && (
        <div className="absolute top-16 left-0 right-0 p-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 md:hidden">
          <Input
            type="search"
            placeholder="Search lessons, movies, books..."
            icon={<Search className="w-5 h-5" />}
            className="w-full"
            autoFocus
          />
        </div>
      )}
    </header>
  );
};

const Sidebar = ({ 
  isOpen, 
  onClose, 
  activeItem, 
  onItemClick,
  user,
  className,
  ...props 
}) => {
  const navigationGroups = [
    {
      title: 'Learning',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: Home },
        { id: 'lessons', label: 'Lessons', icon: BookOpen },
        { id: 'movies', label: 'Movies & TV', icon: Film },
        { id: 'speaking', label: 'Speaking', icon: Mic },
        { id: 'listening', label: 'Listening', icon: Headphones },
        { id: 'reading', label: 'Reading', icon: BookOpen },
        { id: 'writing', label: 'Writing', icon: Edit },
        { id: 'tests', label: 'Tests', icon: FileText },
        { id: 'teachers', label: 'Teachers', icon: Users },
      ]
    },
    {
      title: 'Content',
      items: [
        { id: 'books', label: 'Books', icon: BookOpen },
        { id: 'vocabulary', label: 'Vocabulary', icon: BookOpen },
        { id: 'grammar', label: 'Grammar', icon: Book },
        { id: 'translation', label: 'Translation', icon: Languages },
        { id: 'chatbot', label: 'AI Chat', icon: Bot },
      ]
    },
    {
      title: 'Progress',
      items: [
        { id: 'analytics', label: 'Analytics', icon: FileText },
        { id: 'certificates', label: 'Certificates', icon: Award },
        { id: 'achievements', label: 'Achievements', icon: Trophy },
        { id: 'leaderboard', label: 'Leaderboard', icon: Target },
        { id: 'rewards', label: 'Rewards', icon: Coins },
      ]
    },
    {
      title: 'Social',
      items: [
        { id: 'friends', label: 'Friends', icon: User },
        { id: 'messages', label: 'Messages', icon: MessageSquare },
        { id: 'groups', label: 'Groups', icon: Users },
        { id: 'forums', label: 'Forums', icon: MessageSquare },
      ]
    },
    {
      title: 'Account',
      items: [
        { id: 'profile', label: 'Profile', icon: User },
        { id: 'settings', label: 'Settings', icon: Settings },
        { id: 'subscription', label: 'Subscription', icon: CreditCard },
      ]
    }
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-16 bottom-0 w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 z-30 transition-transform duration-300 ease-in-out',
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
          className
        )}
        {...props}
      >
        <div className="flex flex-col h-full">
          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-4">
            {navigationGroups.map((group, groupIndex) => (
              <div key={groupIndex} className="mb-6">
                <h3 className="px-4 mb-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  {group.title}
                </h3>
                <div className="space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeItem === item.id;
                    
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          onItemClick(item.id);
                          if (window.innerWidth < 1024) {
                            onClose();
                          }
                        }}
                        className={cn(
                          'w-full flex items-center gap-3 px-4 py-2 text-sm font-medium transition-colors',
                          isActive
                            ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 border-r-2 border-primary-500'
                            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                        )}
                      >
                        <Icon className="w-5 h-5" />
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>

          {/* User Section */}
          {user && (
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <Avatar
                  src={user.avatar}
                  fallback={user.name?.charAt(0) || 'U'}
                  size="sm"
                  status={user.status}
                />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                    {user.name || user.email}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    Level {user.level || 'B1'}
                  </div>
                </div>
              </div>
              
              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                <div>
                  <div className="text-xs font-medium text-gray-900 dark:text-gray-100">
                    {user.streak || 15}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    🔥 Days
                  </div>
                </div>
                <div>
                  <div className="text-xs font-medium text-gray-900 dark:text-gray-100">
                    {user.coins || 245}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    🪙 Coins
                  </div>
                </div>
                <div>
                  <div className="text-xs font-medium text-gray-900 dark:text-gray-100">
                    {user.xp || 1245}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    ⭐ XP
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};

const Breadcrumbs = ({ items, className, ...props }) => {
  return (
    <nav
      className={cn('flex items-center space-x-2 text-sm', className)}
      {...props}
    >
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 && (
            <ChevronRight className="w-4 h-4 text-gray-400" />
          )}
          
          {item.href ? (
            <a
              href={item.href}
              className={cn(
                'transition-colors',
                index === items.length - 1
                  ? 'text-gray-900 dark:text-gray-100 font-medium'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              )}
            >
              {item.label}
            </a>
          ) : (
            <span
              className={cn(
                index === items.length - 1
                  ? 'text-gray-900 dark:text-gray-100 font-medium'
                  : 'text-gray-500 dark:text-gray-400'
              )}
            >
              {item.label}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

const Tabs = ({ 
  tabs, 
  activeTab, 
  onTabChange, 
  variant = 'default',
  className,
  ...props 
}) => {
  const variantClasses = {
    default: 'border-b border-gray-200 dark:border-gray-700',
    pills: 'bg-gray-100 dark:bg-gray-800 p-1 rounded-lg',
  };

  const tabClasses = {
    default: {
      base: 'px-4 py-2 text-sm font-medium transition-colors border-b-2 -mb-px',
      active: 'text-primary-600 dark:text-primary-400 border-primary-500',
      inactive: 'text-gray-500 dark:text-gray-400 border-transparent hover:text-gray-700 dark:hover:text-gray-300',
    },
    pills: {
      base: 'px-4 py-2 text-sm font-medium rounded-md transition-colors',
      active: 'bg-white dark:bg-gray-700 text-primary-600 dark:text-primary-400 shadow-sm',
      inactive: 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300',
    },
  };

  const currentVariant = tabClasses[variant];

  return (
    <div
      className={cn('flex space-x-8', variantClasses[variant], className)}
      {...props}
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={cn(
            currentVariant.base,
            activeTab === tab.id ? currentVariant.active : currentVariant.inactive
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export { TopNavbar, Sidebar, Breadcrumbs, Tabs };
