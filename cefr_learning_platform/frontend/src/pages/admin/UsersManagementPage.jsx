import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Users, Search, Filter, Download, Eye, Edit, Ban, MoreVertical, CheckCircle, XCircle, AlertCircle, Mail, Calendar, TrendingUp, Clock, Award } from 'lucide-react'
import { toast } from 'react-hot-toast'

const UsersManagementPage = () => {
  const [users, setUsers] = useState([])
  const [userStats, setUserStats] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedLevel, setSelectedLevel] = useState('all')
  const [selectedSubscription, setSelectedSubscription] = useState('all')
  const [selectedPeriod, setSelectedPeriod] = useState('all')
  const [isLoading, setIsLoading] = useState(true)
  const [showUserModal, setShowUserModal] = useState(false)
  const [selectedUser, setSelectedUser] = useState(null)

  const statuses = ['all', 'active', 'inactive', 'suspended', 'banned']
  const levels = ['all', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']
  const subscriptions = ['all', 'free', 'premium', 'pro']
  const periods = ['all', 'today', 'week', 'month', 'year']

  useEffect(() => {
    fetchUsersData()
  }, [])

  useEffect(() => {
    filterUsers()
  }, [users, searchTerm, selectedStatus, selectedLevel, selectedSubscription, selectedPeriod])

  const fetchUsersData = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockStats = {
        totalUsers: 15420,
        activeUsers: 8934,
        inactiveUsers: 3456,
        suspendedUsers: 234,
        bannedUsers: 296,
        newUsersThisMonth: 234,
        premiumUsers: 1234,
        proUsers: 567,
        freeUsers: 13619
      }

      const mockUsers = [
        {
          id: 1,
          name: 'John Doe',
          email: 'john.doe@example.com',
          avatar: '/images/users/john.jpg',
          status: 'active',
          level: 'B2',
          xp: 3450,
          subscription: 'premium',
          joinDate: '2023-06-15T00:00:00Z',
          lastLogin: '2024-01-15T10:30:00Z',
          studyTime: 156,
          lessonsCompleted: 45,
          vocabularyMastered: 234,
          testAverage: 76,
          streak: 12,
          country: 'United States',
          timezone: 'America/New_York',
          language: 'English',
          nativeLanguage: 'Spanish',
          dateOfBirth: '1990-05-15',
          phone: '+1 (555) 123-4567',
          bio: 'Passionate English learner focused on business communication.',
          socialLinks: {
            linkedin: 'https://linkedin.com/in/johndoe',
            twitter: 'https://twitter.com/johndoe'
          },
          preferences: {
            notifications: true,
            marketing: false,
            publicProfile: true
          },
          subscriptionHistory: [
            {
              plan: 'free',
              startDate: '2023-06-15',
              endDate: '2023-09-15',
              status: 'completed'
            },
            {
              plan: 'premium',
              startDate: '2023-09-15',
              endDate: null,
              status: 'active'
            }
          ],
          supportTickets: 2,
          lastActivity: '2024-01-15T10:30:00Z'
        },
        {
          id: 2,
          name: 'Sarah Johnson',
          email: 'sarah.johnson@example.com',
          avatar: '/images/users/sarah.jpg',
          status: 'active',
          level: 'C1',
          xp: 15420,
          subscription: 'pro',
          joinDate: '2023-01-15T00:00:00Z',
          lastLogin: '2024-01-15T09:45:00Z',
          studyTime: 234,
          lessonsCompleted: 156,
          vocabularyMastered: 456,
          testAverage: 89,
          streak: 45,
          country: 'United Kingdom',
          timezone: 'Europe/London',
          language: 'English',
          nativeLanguage: 'English',
          dateOfBirth: '1985-08-22',
          phone: '+44 20 7123 4567',
          bio: 'English teacher and language enthusiast.',
          socialLinks: {
            linkedin: 'https://linkedin.com/in/sarahjohnson',
            twitter: 'https://twitter.com/sarahjohnson'
          },
          preferences: {
            notifications: true,
            marketing: true,
            publicProfile: true
          },
          subscriptionHistory: [
            {
              plan: 'free',
              startDate: '2023-01-15',
              endDate: '2023-03-15',
              status: 'completed'
            },
            {
              plan: 'premium',
              startDate: '2023-03-15',
              endDate: '2023-06-15',
              status: 'completed'
            },
            {
              plan: 'pro',
              startDate: '2023-06-15',
              endDate: null,
              status: 'active'
            }
          ],
          supportTickets: 0,
          lastActivity: '2024-01-15T09:45:00Z'
        },
        {
          id: 3,
          name: 'Michael Chen',
          email: 'michael.chen@example.com',
          avatar: '/images/users/michael.jpg',
          status: 'active',
          level: 'C2',
          xp: 12890,
          subscription: 'pro',
          joinDate: '2023-02-20T00:00:00Z',
          lastLogin: '2024-01-14T18:30:00Z',
          studyTime: 189,
          lessonsCompleted: 134,
          vocabularyMastered: 678,
          testAverage: 92,
          streak: 23,
          country: 'Singapore',
          timezone: 'Asia/Singapore',
          language: 'English',
          nativeLanguage: 'Mandarin',
          dateOfBirth: '1988-12-10',
          phone: '+65 6123 4567',
          bio: 'Business professional learning English for career advancement.',
          socialLinks: {
            linkedin: 'https://linkedin.com/in/michaelchen'
          },
          preferences: {
            notifications: true,
            marketing: false,
            publicProfile: true
          },
          subscriptionHistory: [
            {
              plan: 'free',
              startDate: '2023-02-20',
              endDate: '2023-05-20',
              status: 'completed'
            },
            {
              plan: 'premium',
              startDate: '2023-05-20',
              endDate: '2023-08-20',
              status: 'completed'
            },
            {
              plan: 'pro',
              startDate: '2023-08-20',
              endDate: null,
              status: 'active'
            }
          ],
          supportTickets: 1,
          lastActivity: '2024-01-14T18:30:00Z'
        },
        {
          id: 4,
          name: 'Emma Wilson',
          email: 'emma.wilson@example.com',
          avatar: '/images/users/emma.jpg',
          status: 'inactive',
          level: 'B2',
          xp: 9876,
          subscription: 'premium',
          joinDate: '2023-03-10T00:00:00Z',
          lastLogin: '2023-12-20T14:15:00Z',
          studyTime: 156,
          lessonsCompleted: 98,
          vocabularyMastered: 345,
          testAverage: 78,
          streak: 0,
          country: 'Australia',
          timezone: 'Australia/Sydney',
          language: 'English',
          nativeLanguage: 'English',
          dateOfBirth: '1992-07-18',
          phone: '+61 2 9876 5432',
          bio: 'Student learning English for academic purposes.',
          socialLinks: {
            linkedin: 'https://linkedin.com/in/emmawilson'
          },
          preferences: {
            notifications: true,
            marketing: true,
            publicProfile: false
          },
          subscriptionHistory: [
            {
              plan: 'free',
              startDate: '2023-03-10',
              endDate: '2023-06-10',
              status: 'completed'
            },
            {
              plan: 'premium',
              startDate: '2023-06-10',
              endDate: '2023-12-10',
              status: 'completed'
            }
          ],
          supportTickets: 3,
          lastActivity: '2023-12-20T14:15:00Z'
        },
        {
          id: 5,
          name: 'Carlos Rodriguez',
          email: 'carlos.rodriguez@example.com',
          avatar: '/images/users/carlos.jpg',
          status: 'suspended',
          level: 'B1',
          xp: 5678,
          subscription: 'free',
          joinDate: '2023-04-05T00:00:00Z',
          lastLogin: '2024-01-10T16:20:00Z',
          studyTime: 89,
          lessonsCompleted: 56,
          vocabularyMastered: 234,
          testAverage: 65,
          streak: 0,
          country: 'Spain',
          timezone: 'Europe/Madrid',
          language: 'English',
          nativeLanguage: 'Spanish',
          dateOfBirth: '1995-03-25',
          phone: '+34 91 123 4567',
          bio: 'Learning English for travel and personal growth.',
          socialLinks: {},
          preferences: {
            notifications: false,
            marketing: false,
            publicProfile: false
          },
          subscriptionHistory: [
            {
              plan: 'free',
              startDate: '2023-04-05',
              endDate: null,
              status: 'active'
            }
          ],
          supportTickets: 5,
          lastActivity: '2024-01-10T16:20:00Z'
        }
      ]
      
      setUsers(mockUsers)
      setUserStats(mockStats)
    } catch (error) {
      toast.error('Failed to load users data')
    } finally {
      setIsLoading(false)
    }
  }

  const filterUsers = () => {
    let filtered = users

    if (searchTerm) {
      filtered = filtered.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedStatus !== 'all') {
      filtered = filtered.filter(user => user.status === selectedStatus)
    }

    if (selectedLevel !== 'all') {
      filtered = filtered.filter(user => user.level === selectedLevel)
    }

    if (selectedSubscription !== 'all') {
      filtered = filtered.filter(user => user.subscription === selectedSubscription)
    }

    if (selectedPeriod !== 'all') {
      const now = new Date()
      let startDate

      switch (selectedPeriod) {
        case 'today':
          startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate())
          break
        case 'week':
          startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7)
          break
        case 'month':
          startDate = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate())
          break
        case 'year':
          startDate = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate())
          break
      }

      filtered = filtered.filter(user => new Date(user.joinDate) >= startDate)
    }

    return filtered.sort((a, b) => new Date(b.lastLogin) - new Date(a.lastLogin))
  }

  const handleViewUser = (user) => {
    setSelectedUser(user)
    setShowUserModal(true)
  }

  const handleBanUser = async (userId) => {
    if (!confirm('Are you sure you want to ban this user?')) return

    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setUsers(prev => prev.map(user =>
        user.id === userId
          ? { ...user, status: 'banned' }
          : user
      ))
      
      toast.success('User banned successfully')
    } catch (error) {
      toast.error('Failed to ban user')
    }
  }

  const handleUnbanUser = async (userId) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setUsers(prev => prev.map(user =>
        user.id === userId
          ? { ...user, status: 'active' }
          : user
      ))
      
      toast.success('User unbanned successfully')
    } catch (error) {
      toast.error('Failed to unban user')
    }
  }

  const handleSuspendUser = async (userId) => {
    if (!confirm('Are you sure you want to suspend this user?')) return

    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setUsers(prev => prev.map(user =>
        user.id === userId
          ? { ...user, status: 'suspended' }
          : user
      ))
      
      toast.success('User suspended successfully')
    } catch (error) {
      toast.error('Failed to suspend user')
    }
  }

  const handleExportUsers = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const exportData = {
        exportedAt: new Date().toISOString(),
        totalUsers: users.length,
        users: users.map(user => ({
          id: user.id,
          name: user.name,
          email: user.email,
          status: user.status,
          level: user.level,
          subscription: user.subscription,
          joinDate: user.joinDate,
          lastLogin: user.lastLogin,
          xp: user.xp,
          lessonsCompleted: user.lessonsCompleted,
          vocabularyMastered: user.vocabularyMastered,
          testAverage: user.testAverage
        }))
      }
      
      const dataStr = JSON.stringify(exportData, null, 2)
      const dataBlob = new Blob([dataStr], { type: 'application/json' })
      const url = URL.createObjectURL(dataBlob)
      const link = document.createElement('a')
      link.href = url
      link.download = `users-export-${new Date().toISOString().split('T')[0]}.json`
      link.click()
      
      toast.success('Users data exported successfully!')
    } catch (error) {
      toast.error('Failed to export users data')
    }
  }

  const getStatusColor = (status) => {
    const colors = {
      'active': 'bg-green-100 text-green-800',
      'inactive': 'bg-gray-100 text-gray-800',
      'suspended': 'bg-yellow-100 text-yellow-800',
      'banned': 'bg-red-100 text-red-800'
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }

  const getStatusIcon = (status) => {
    const icons = {
      'active': <CheckCircle className="w-4 h-4" />,
      'inactive': <Clock className="w-4 h-4" />,
      'suspended': <AlertCircle className="w-4 h-4" />,
      'banned': <XCircle className="w-4 h-4" />
    }
    return icons[status] || <Clock className="w-4 h-4" />
  }

  const getLevelColor = (level) => {
    const colors = {
      'A1': 'bg-green-100 text-green-800',
      'A2': 'bg-blue-100 text-blue-800',
      'B1': 'bg-yellow-100 text-yellow-800',
      'B2': 'bg-orange-100 text-orange-800',
      'C1': 'bg-red-100 text-red-800',
      'C2': 'bg-purple-100 text-purple-800'
    }
    return colors[level] || 'bg-gray-100 text-gray-800'
  }

  const getSubscriptionColor = (subscription) => {
    const colors = {
      'free': 'bg-gray-100 text-gray-800',
      'premium': 'bg-blue-100 text-blue-800',
      'pro': 'bg-purple-100 text-purple-800'
    }
    return colors[subscription] || 'bg-gray-100 text-gray-800'
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const formatRelativeTime = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diff = now - date
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    
    if (days === 0) return 'Today'
    if (days === 1) return 'Yesterday'
    if (days < 30) return `${days} days ago`
    return formatDate(dateString)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const filteredUsers = filterUsers()

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Users Management</h1>
            <p className="text-gray-600 mt-1">Manage and monitor user accounts</p>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={handleExportUsers}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center"
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <Users className="w-8 h-8 text-blue-500" />
              <div className="flex items-center">
                <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+12%</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{userStats.totalUsers.toLocaleString()}</div>
            <div className="text-sm text-gray-500">Total Users</div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <CheckCircle className="w-8 h-8 text-green-500" />
              <div className="flex items-center">
                <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+8%</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{userStats.activeUsers.toLocaleString()}</div>
            <div className="text-sm text-gray-500">Active Users</div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <Award className="w-8 h-8 text-yellow-500" />
              <div className="flex items-center">
                <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+15%</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{userStats.premiumUsers}</div>
            <div className="text-sm text-gray-500">Premium Users</div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <AlertCircle className="w-8 h-8 text-orange-500" />
              <div className="flex items-center">
                <TrendingUp className="w-4 h-4 text-red-500 mr-1" />
                <span className="text-sm text-red-600">+2%</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{userStats.suspendedUsers}</div>
            <div className="text-sm text-gray-500">Suspended Users</div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex flex-wrap gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Status:</span>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Level:</span>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {levels.map(level => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Subscription:</span>
              <select
                value={selectedSubscription}
                onChange={(e) => setSelectedSubscription(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {subscriptions.map(subscription => (
                  <option key={subscription} value={subscription}>
                    {subscription.charAt(0).toUpperCase() + subscription.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Period:</span>
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {periods.map(period => (
                  <option key={period.id} value={period.id}>
                    {period.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Level
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Subscription
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    XP
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Lessons
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Last Login
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                          <Users className="w-4 h-4 text-gray-400" />
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900">{user.name}</div>
                          <div className="text-xs text-gray-500">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(user.status)}`}>
                        {getStatusIcon(user.status)}
                        <span className="ml-1 capitalize">{user.status}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(user.level)}`}>
                        {user.level}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSubscriptionColor(user.subscription)}`}>
                        {user.subscription}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {user.xp.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {user.lessonsCompleted}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatRelativeTime(user.lastLogin)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleViewUser(user)}
                          className="text-blue-600 hover:text-blue-800"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => navigate(`/admin/users/${user.id}`)}
                          className="text-gray-600 hover:text-gray-800"
                          title="Edit User"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <div className="relative">
                          <button className="text-gray-600 hover:text-gray-800">
                            <MoreVertical className="w-4 h-4" />
                          </button>
                          <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10">
                            {user.status === 'active' && (
                              <>
                                <button
                                  onClick={() => handleSuspendUser(user.id)}
                                  className="block w-full text-left px-3 py-2 text-sm hover:bg-gray-50"
                                >
                                  Suspend
                                </button>
                                <button
                                  onClick={() => handleBanUser(user.id)}
                                  className="block w-full text-left px-3 py-2 text-sm hover:bg-gray-50 text-red-600"
                                >
                                  Ban
                                </button>
                              </>
                            )}
                              {user.status === 'suspended' && (
                                <>
                                  <button
                                    onClick={() => handleUnbanUser(user.id)}
                                    className="block w-full text-left px-3 py-2 text-sm hover:bg-gray-50"
                                  >
                                    Unsuspend
                                  </button>
                                  <button
                                    onClick={() => handleBanUser(user.id)}
                                    className="block w-full text-left px-3 py-2 text-sm hover:bg-gray-50 text-red-600"
                                  >
                                    Ban
                                  </button>
                                </>
                              )}
                              {user.status === 'banned' && (
                                <button
                                  onClick={() => handleUnbanUser(user.id)}
                                  className="block w-full text-left px-3 py-2 text-sm hover:bg-gray-50"
                                >
                                  Unban
                                </button>
                              )}
                            </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No users found</h3>
            <p className="text-gray-600">
              {selectedStatus !== 'all' || selectedLevel !== 'all' || selectedSubscription !== 'all' || selectedPeriod !== 'all' || searchTerm
                ? 'Try adjusting your filters'
                : 'No users found matching your criteria'
              }
            </p>
          </div>
        )}

        {/* User Modal */}
        {showUserModal && selectedUser && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">User Details</h3>
                <button
                  onClick={() => setShowUserModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                    <Users className="w-8 h-8 text-gray-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{selectedUser.name}</h4>
                    <p className="text-sm text-gray-600">{selectedUser.email}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm text-gray-500">Status:</span>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedUser.status)}`}>
                      {getStatusIcon(selectedUser.status)}
                      <span className="ml-1 capitalize">{selectedUser.status}</span>
                    </span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">Level:</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(selectedUser.level)}`}>
                      {selectedUser.level}
                    </span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">Subscription:</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSubscriptionColor(selectedUser.subscription)}`}>
                      {selectedUser.subscription}
                    </span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">XP:</span>
                    <span className="text-sm font-medium text-gray-900">{selectedUser.xp.toLocaleString()}</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm text-gray-500">Joined:</span>
                    <span className="text-sm text-gray-900">{formatDate(selectedUser.joinDate)}</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">Last Login:</span>
                    <span className="text-sm text-gray-900">{formatRelativeTime(selectedUser.lastLogin)}</span>
                  </div>
                </div>
                
                <div>
                  <span className="text-sm text-gray-500">Bio:</span>
                  <p className="text-sm text-gray-700 mt-1">{selectedUser.bio}</p>
                </div>
                
                <div>
                  <span className="text-sm text-gray-500">Progress:</span>
                  <div className="grid grid-cols-3 gap-4 mt-2">
                    <div>
                      <div className="text-xs text-gray-500">Lessons</div>
                      <div className="text-sm font-medium text-gray-900">{selectedUser.lessonsCompleted}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Vocabulary</div>
                      <div className="text-sm font-medium text-gray-900">{selectedUser.vocabularyMastered}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Test Average</div>
                      <div className="text-sm font-medium text-gray-900">{selectedUser.testAverage}%</div>
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-end space-x-3 mt-6">
                  <button
                    onClick={() => navigate(`/admin/users/${selectedUser.id}`)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Edit User
                  </button>
                  <button
                    onClick={() => setShowUserModal(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default UsersManagementPage
