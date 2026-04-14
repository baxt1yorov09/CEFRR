import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Bell, Check, X, Settings, Filter, Calendar, Clock, User, Award, BookOpen, MessageSquare, TrendingUp } from 'lucide-react'
import { toast } from 'react-hot-toast'

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([])
  const [filter, setFilter] = useState('all')
  const [isLoading, setIsLoading] = useState(false)

  const filters = ['all', 'unread', 'read', 'system', 'learning', 'social', 'achievements']

  useEffect(() => {
    fetchNotifications()
  }, [])

  const fetchNotifications = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockNotifications = [
        {
          id: 1,
          type: 'learning',
          title: 'New Lesson Available',
          message: 'B2 Grammar Essentials is now ready for you to study.',
          timestamp: '2024-01-15T10:30:00Z',
          read: false,
          icon: <BookOpen className="w-5 h-5" />,
          action: {
            text: 'Start Lesson',
            url: '/lessons/b2-grammar'
          }
        },
        {
          id: 2,
          type: 'achievement',
          title: 'Achievement Unlocked!',
          message: 'Congratulations! You\'ve completed 30 days of consecutive learning.',
          timestamp: '2024-01-14T18:45:00Z',
          read: false,
          icon: <Award className="w-5 h-5" />,
          action: {
            text: 'View Achievement',
            url: '/achievements'
          }
        },
        {
          id: 3,
          type: 'social',
          title: 'New Friend Request',
          message: 'Sarah Johnson wants to connect with you.',
          timestamp: '2024-01-14T14:20:00Z',
          read: true,
          icon: <User className="w-5 h-5" />,
          action: {
            text: 'View Profile',
            url: '/users/sarah-johnson'
          }
        },
        {
          id: 4,
          type: 'system',
          title: 'Maintenance Scheduled',
          message: 'System maintenance is scheduled for tonight at 2 AM EST.',
          timestamp: '2024-01-13T09:15:00Z',
          read: true,
          icon: <Settings className="w-5 h-5" />,
          action: null
        },
        {
          id: 5,
          type: 'learning',
          title: 'Test Results Available',
          message: 'Your B2 Reading Comprehension test results are ready.',
          timestamp: '2024-01-12T16:30:00Z',
          read: true,
          icon: <TrendingUp className="w-5 h-5" />,
          action: {
            text: 'View Results',
            url: '/test-results/reading'
          }
        },
        {
          id: 6,
          type: 'social',
          title: 'New Message',
          message: 'You have a new message from Michael Chen.',
          timestamp: '2024-01-11T11:45:00Z',
          read: true,
          icon: <MessageSquare className="w-5 h-5" />,
          action: {
            text: 'Read Message',
            url: '/messages/michael-chen'
          }
        }
      ]
      
      setNotifications(mockNotifications)
    } catch (error) {
      toast.error('Failed to load notifications')
    } finally {
      setIsLoading(false)
    }
  }

  const markAsRead = async (notificationId) => {
    try {
      setNotifications(prev => prev.map(notification =>
        notification.id === notificationId
          ? { ...notification, read: true }
          : notification
      ))
      toast.success('Marked as read')
    } catch (error) {
      toast.error('Failed to mark as read')
    }
  }

  const markAllAsRead = async () => {
    try {
      setNotifications(prev => prev.map(notification => ({ ...notification, read: true })))
      toast.success('All notifications marked as read')
    } catch (error) {
      toast.error('Failed to mark all as read')
    }
  }

  const deleteNotification = async (notificationId) => {
    try {
      setNotifications(prev => prev.filter(notification => notification.id !== notificationId))
      toast.success('Notification deleted')
    } catch (error) {
      toast.error('Failed to delete notification')
    }
  }

  const getTypeColor = (type) => {
    const colors = {
      'learning': 'bg-blue-100 text-blue-800',
      'achievement': 'bg-green-100 text-green-800',
      'social': 'bg-purple-100 text-purple-800',
      'system': 'bg-gray-100 text-gray-800'
    }
    return colors[type] || 'bg-gray-100 text-gray-800'
  }

  const formatRelativeTime = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diff = now - date
    const hours = Math.floor(diff / (1000 * 60 * 60))
    
    if (hours < 1) return 'Just now'
    if (hours < 24) return `${hours}h ago`
    const days = Math.floor(hours / 24)
    return `${days}d ago`
  }

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'all') return true
    if (filter === 'unread') return !notification.read
    if (filter === 'read') return notification.read
    return notification.type === filter
  })

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
            <p className="text-gray-600 mt-1">
              {unreadCount > 0 && `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}`}
            </p>
          </div>
          <div className="flex items-center space-x-3">
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center"
              >
                <Check className="w-4 h-4 mr-2" />
                Mark All Read
              </button>
            )}
            <Link
              to="/settings/notifications"
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center"
            >
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Link>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-8">
          <div className="flex items-center space-x-4">
            <Filter className="w-4 h-4 text-gray-500" />
            <div className="flex space-x-2">
              {filters.map((filterOption) => (
                <button
                  key={filterOption}
                  onClick={() => setFilter(filterOption)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    filter === filterOption
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {filterOption.charAt(0).toUpperCase() + filterOption.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        )}

        {/* Notifications List */}
        {!isLoading && (
          <div className="space-y-4">
            {filteredNotifications.length > 0 ? (
              filteredNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`bg-white rounded-xl shadow-sm p-6 transition-all ${
                    !notification.read ? 'border-l-4 border-blue-500' : ''
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${getTypeColor(notification.type)}`}>
                      {notification.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className={`text-lg font-semibold ${!notification.read ? 'text-gray-900' : 'text-gray-700'}`}>
                            {notification.title}
                          </h3>
                          <p className={`${!notification.read ? 'text-gray-700' : 'text-gray-600'} mt-1`}>
                            {notification.message}
                          </p>
                          <div className="flex items-center space-x-4 mt-3">
                            <div className="flex items-center text-sm text-gray-500">
                              <Clock className="w-4 h-4 mr-1" />
                              {formatRelativeTime(notification.timestamp)}
                            </div>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(notification.type)}`}>
                              {notification.type}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 ml-4">
                          {!notification.read && (
                            <button
                              onClick={() => markAsRead(notification.id)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                              title="Mark as read"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            onClick={() => deleteNotification(notification.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                            title="Delete"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      
                      {notification.action && (
                        <div className="mt-4">
                          <Link
                            to={notification.action.url}
                            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
                          >
                            {notification.action.text}
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {filter === 'all' ? 'No notifications' : `No ${filter} notifications`}
                </h3>
                <p className="text-gray-600">
                  {filter === 'all' 
                    ? 'You\'re all caught up! Check back later for new notifications.'
                    : 'Try changing your filter to see more notifications.'
                  }
                </p>
              </div>
            )}
          </div>
        )}

        {/* Notification Settings */}
        {!isLoading && notifications.length > 0 && (
          <div className="mt-8 bg-blue-50 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-blue-900">Notification Preferences</h3>
                <p className="text-blue-700 text-sm mt-1">
                  Customize which notifications you receive and how you receive them.
                </p>
              </div>
              <Link
                to="/settings/notifications"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Configure Settings
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default NotificationsPage
