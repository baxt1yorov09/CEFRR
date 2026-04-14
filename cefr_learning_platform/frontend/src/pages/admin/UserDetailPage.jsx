import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Users, Mail, Phone, MapPin, Calendar, Clock, Edit, Ban, CheckCircle, AlertCircle, Download, Award, BookOpen, TrendingUp, Eye, MessageSquare } from 'lucide-react'
import { toast } from 'react-hot-toast'

const UserDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const [user, setUser] = useState(null)
  const [userStats, setUserStats] = useState(null)
  const [userActivity, setUserActivity] = useState([])
  const [userProgress, setUserProgress] = useState(null)
  const [userCertificates, setUserCertificates] = useState([])
  const [userSubscriptions, setUserSubscriptions] = useState([])
  const [supportTickets, setSupportTickets] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    fetchUserData()
  }, [id])

  const fetchUserData = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockUser = {
        id: parseInt(id) || 1,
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
        longestStreak: 23,
        country: 'United States',
        timezone: 'America/New_York',
        language: 'English',
        nativeLanguage: 'Spanish',
        dateOfBirth: '1990-05-15',
        phone: '+1 (555) 123-4567',
        bio: 'Passionate English learner focused on business communication and professional development. Currently working towards C1 certification.',
        socialLinks: {
          linkedin: 'https://linkedin.com/in/johndoe',
          twitter: 'https://twitter.com/johndoe',
          github: 'https://github.com/johndoe'
        },
        preferences: {
          notifications: {
            email: true,
            push: true,
            sms: false,
            marketing: false
          },
          privacy: {
            showProfile: true,
            showProgress: true,
            showActivity: true
          },
          learning: {
            dailyGoal: 30,
            reminderTime: '09:00',
            reminderDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'],
            autoPlayAudio: false,
            showTranslations: true,
            difficultyLevel: 'adaptive'
          }
        }
      }

      const mockStats = {
        totalStudyTime: 156,
        averageSessionTime: 25.5,
        totalLessons: 45,
        completedLessons: 45,
        completionRate: 92,
        averageScore: 76,
        improvementRate: 15.3,
        favoriteTopics: ['Business English', 'Grammar', 'Vocabulary'],
        weakAreas: ['Speaking', 'Writing'],
        strongAreas: ['Reading', 'Listening', 'Grammar'],
        weeklyGoals: {
          week1: { goal: 30, achieved: 32 },
          week2: { goal: 30, achieved: 28 },
          week3: { goal: 30, achieved: 35 },
          week4: { goal: 30, achieved: 31 }
        }
      }

      const mockActivity = [
        {
          id: 1,
          type: 'lesson_completed',
          title: 'Completed B2 Grammar Lesson 12',
          description: 'Advanced verb tenses and conditionals',
          timestamp: '2024-01-15T10:30:00Z',
          xp: 50,
          score: 85
        },
        {
          id: 2,
          type: 'vocabulary_mastered',
          title: 'Mastered 10 new words',
          description: 'Business and finance vocabulary',
          timestamp: '2024-01-15T09:45:00Z',
          xp: 20,
          score: null
        },
        {
          id: 3,
          type: 'test_completed',
          title: 'B2 Reading Comprehension Test',
          description: 'Scored 88% on reading comprehension',
          timestamp: '2024-01-14T14:20:00Z',
          xp: 100,
          score: 88
        },
        {
          id: 4,
          type: 'achievement_earned',
          title: '30-Day Streak Achievement',
          description: 'Maintained 30-day consecutive learning streak',
          timestamp: '2024-01-10T08:00:00Z',
          xp: 200,
          score: null
        },
        {
          id: 5,
          type: 'subscription_updated',
          title: 'Upgraded to Premium',
          description: 'Upgraded from Free to Premium subscription',
          timestamp: '2024-01-05T15:30:00Z',
          xp: null,
          score: null
        }
      ]

      const mockProgress = {
        skills: {
          speaking: 68,
          listening: 72,
          reading: 85,
          writing: 64,
          grammar: 79,
          vocabulary: 82
        },
        levelProgress: {
          current: 65,
          target: 100,
          nextLevel: 'C1',
          estimatedCompletion: '2024-06-15'
        },
        weeklyStudyTime: [2.5, 3.2, 1.8, 4.1, 2.9, 3.5, 2.2],
        monthlyProgress: [85, 92, 78, 95, 88, 91, 87]
      }

      const mockCertificates = [
        {
          id: 1,
          title: 'B1 Level Completion',
          earnedDate: '2023-09-15T00:00:00Z',
          status: 'earned',
          score: 85,
          pdfUrl: '/certificates/b1.pdf'
        },
        {
          id: 2,
          title: '30-Day Learning Streak',
          earnedDate: '2023-10-20T00:00:00Z',
          status: 'earned',
          score: 100,
          pdfUrl: '/certificates/streak.pdf'
        }
      ]

      const mockSubscriptions = [
        {
          id: 1,
          plan: 'free',
          status: 'completed',
          startDate: '2023-06-15',
          endDate: '2023-09-15',
          price: 0,
          features: ['Basic lessons', 'Limited vocabulary', 'Community access']
        },
        {
          id: 2,
          plan: 'premium',
          status: 'active',
          startDate: '2023-09-15',
          endDate: null,
          price: 19.99,
          features: ['Unlimited lessons', 'Full vocabulary', 'Advanced grammar', 'Priority support']
        }
      ]

      const mockTickets = [
        {
          id: 1,
          subject: 'Login Issue',
          description: 'Unable to login with my credentials',
          status: 'resolved',
          priority: 'medium',
          createdDate: '2024-01-10T14:30:00Z',
          resolvedDate: '2024-01-11T09:15:00Z',
          assignedTo: 'Support Team'
        },
        {
          id: 2,
          subject: 'Payment Question',
          description: 'Question about subscription renewal',
          status: 'pending',
          priority: 'low',
          createdDate: '2024-01-12T16:45:00Z',
          resolvedDate: null,
          assignedTo: 'Billing Team'
        }
      ]
      
      setUser(mockUser)
      setUserStats(mockStats)
      setUserActivity(mockActivity)
      setUserProgress(mockProgress)
      setUserCertificates(mockCertificates)
      setUserSubscriptions(mockSubscriptions)
      setSupportTickets(mockTickets)
    } catch (error) {
      toast.error('Failed to load user data')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSendMessage = async () => {
    try {
      // Simulate sending message
      await new Promise(resolve => setTimeout(resolve, 1000))
      toast.success('Message sent successfully!')
    } catch (error) {
      toast.error('Failed to send message')
    }
  }

  const handleBanUser = async () => {
    if (!confirm('Are you sure you want to ban this user? This action cannot be undone.')) return

    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setUser(prev => ({ ...prev, status: 'banned' }))
      toast.success('User banned successfully')
    } catch (error) {
      toast.error('Failed to ban user')
    }
  }

  const handleUnbanUser = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setUser(prev => ({ ...prev, status: 'active' }))
      toast.success('User unbanned successfully')
    } catch (error) {
      toast.error('Failed to unban user')
    }
  }

  const handleSuspendUser = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setUser(prev => ({ ...prev, status: 'suspended' }))
      toast.success('User suspended successfully')
    } catch (error) {
      toast.error('Failed to suspend user')
    }
  }

  const handleExportUserData = async () => {
    try {
      const exportData = {
        user: user,
        stats: userStats,
        activity: userActivity,
        progress: userProgress,
        certificates: userCertificates,
        subscriptions: userSubscriptions,
        tickets: supportTickets,
        exportedAt: new Date().toISOString()
      }
      
      const dataStr = JSON.stringify(exportData, null, 2)
      const dataBlob = new Blob([dataStr], { type: 'application/json' })
      const url = URL.createObjectURL(dataBlob)
      const link = document.createElement('a')
      link.href = url
      link.download = `user-data-${user.id}-${new Date().toISOString().split('T')[0]}.json`
      link.click()
      
      toast.success('User data exported successfully!')
    } catch (error) {
      toast.error('Failed to export user data')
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
      month: 'long',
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

  const getActivityIcon = (type) => {
    const icons = {
      'lesson_completed': <BookOpen className="w-4 h-4 text-blue-500" />,
      'vocabulary_mastered': <Award className="w-4 h-4 text-green-500" />,
      'test_completed': <Target className="w-4 h-4 text-purple-500" />,
      'achievement_earned': <Award className="w-4 h-4 text-yellow-500" />,
      'subscription_updated': <DollarSign className="w-4 h-4 text-yellow-500" />
    }
    return icons[type] || <Clock className="w-4 h-4 text-gray-500" />
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">User not found</h2>
          <button
            onClick={() => navigate('/admin/users')}
            className="text-blue-600 hover:text-blue-700"
          >
            ← Back to Users
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <button
              onClick={() => navigate('/admin/users')}
              className="flex items-center text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back to Users
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">User Details</h1>
              <p className="text-gray-600 mt-1">{user.name}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(user.status)}`}>
              {getStatusIcon(user.status)}
              <span className="ml-1 capitalize">{user.status}</span>
            </span>
            <button
              onClick={handleExportUserData}
              className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center"
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </button>
            <div className="relative">
              <button className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center">
                <MoreVertical className="w-4 h-4" />
              </button>
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10">
                {user.status === 'active' && (
                  <>
                    <button
                      onClick={() => handleSuspendUser()}
                      className="block w-full text-left px-3 py-2 text-sm hover:bg-gray-50"
                    >
                      Suspend
                    </button>
                    <button
                      onClick={handleBanUser()}
                      className="block w-full text-left px-3 py-2 text-sm hover:bg-gray-50 text-red-600"
                    >
                      Ban
                    </button>
                  </>
                )}
                {user.status === 'suspended' && (
                  <>
                    <button
                      onClick={handleUnbanUser()}
                      className="block w-full text-left px-3 py-2 text-sm hover:bg-gray-50"
                    >
                      Unsuspend
                    </button>
                    <button
                      onClick={handleBanUser()}
                      className="block w-full text-left px-3 py-2 text-sm hover:bg-gray-50 text-red-600"
                    >
                      Ban
                    </button>
                  </>
                )}
                {user.status === 'banned' && (
                  <button
                    onClick={handleUnbanUser()}
                    className="block w-full text-left px-3 py-2 text-sm hover:bg-gray-50"
                  >
                    Unban
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* User Info */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex items-start space-x-6 mb-6">
            <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center">
              <Users className="w-10 h-10 text-gray-400" />
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(user.status)}`}>
                  {getStatusIcon(user.status)}
                  <span className="ml-1 capitalize">{user.status}</span>
                </span>
              </div>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <Mail className="w-4 h-4 mr-1" />
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-4 h-4 mr-1" />
                  <span>{user.phone}</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span>{user.country}</span>
                </div>
              </div>
              <p className="text-gray-700 mt-2">{user.bio}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <span className="text-sm text-gray-500">Level</span>
              <div className="flex items-center mt-1">
                <span className={`px-2 py-1 rounded-full text-sm font-medium ${getLevelColor(user.level)}`}>
                  {user.level}
                </span>
                <span className="ml-2 text-sm text-gray-900">{user.xp.toLocaleString()} XP</span>
              </div>
            </div>
            
            <div>
              <span className="text-sm text-gray-500">Subscription</span>
              <div className="flex items-center mt-1">
                <span className={`px-2 py-1 rounded-full text-sm font-medium ${getSubscriptionColor(user.subscription)}`}>
                  {user.subscription}
                </span>
              </div>
            </div>
            
            <div>
              <span className="text-sm text-gray-500">Joined</span>
              <div className="text-sm text-gray-900 mt-1">{formatDate(user.joinDate)}</div>
            </div>
            
            <div>
              <span className="text-sm text-gray-500">Last Login</span>
              <div className="text-sm text-gray-900 mt-1">{formatRelativeTime(user.lastLogin)}</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8">
              {['overview', 'progress', 'activity', 'certificates', 'subscriptions', 'support'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Overview</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-blue-900">Study Time</span>
                      <TrendingUp className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="text-2xl font-bold text-blue-900">{userStats.totalStudyTime}h</div>
                    <div className="text-sm text-blue-700">Total time spent learning</div>
                  </div>
                  
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-green-900">Completion Rate</span>
                      <TrendingUp className="w-4 h-4 text-green-600" />
                    </div>
                    <div className="text-2xl font-bold text-green-900">{userStats.completionRate}%</div>
                    <div className="text-sm text-green-700">Lessons completed</div>
                  </div>
                  
                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-purple-900">Average Score</span>
                      <TrendingUp className="w-4 h-4 text-purple-600" />
                    </div>
                    <div className="text-2xl font-bold text-purple-900">{userStats.averageScore}%</div>
                    <div className="text-sm text-purple-700">Test average</div>
                  </div>
                  
                  <div className="bg-orange-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-orange-900">Improvement</span>
                      <TrendingUp className="w-4 h-4 text-orange-600" />
                    </div>
                    <div className="text-2xl font-bold text-orange-900">+{userStats.improvementRate}%</div>
                    <div className="text-sm text-orange-700">Skill improvement</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-lg p-4 border border-gray-200">
                    <h4 className="font-medium text-gray-900 mb-3">Strong Areas</h4>
                    <div className="space-y-2">
                      {userStats.strongAreas.map((area, index) => (
                        <div key={index} className="flex items-center">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                          <span className="text-sm text-gray-700 capitalize">{area}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-white rounded-lg p-4 border border-gray-200">
                    <h4 className="font-medium text-gray-900 mb-3">Areas to Improve</h4>
                    <div className="space-y-2">
                      {userStats.weakAreas.map((area, index) => (
                        <div key={index} className="flex items-center">
                          <AlertCircle className="w-4 h-4 text-orange-500 mr-2" />
                          <span className="text-sm text-gray-700 capitalize">{area}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Progress Tab */}
            {activeTab === 'progress' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Learning Progress</h3>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-white rounded-lg p-6">
                    <h4 className="font-medium text-gray-900 mb-4">Skill Progress</h4>
                    <div className="space-y-4">
                      {Object.entries(userProgress.skills).map(([skill, progress]) => (
                        <div key={skill}>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-medium text-gray-700 capitalize">{skill}</span>
                            <span className="text-sm font-medium text-gray-900">{progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${progress >= 80 ? 'bg-green-500' : progress >= 60 ? 'bg-yellow-500' : progress >= 40 ? 'bg-orange-500' : 'bg-red-500'}`}
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-white rounded-lg p-6">
                    <h4 className="font-medium text-gray-900 mb-4">Level Progress</h4>
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-700">Current: {userProgress.levelProgress.current}%</span>
                        <span className="text-gray-900 font-medium">{userProgress.levelProgress.nextLevel}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-4">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-4 rounded-full"
                          style={{ width: `${userProgress.levelProgress.current}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>Estimated completion: {userProgress.levelProgress.estimatedCompletion}</span>
                      </div>
                    </div>
                    
                    <div className="mt-6">
                      <h4 className="font-medium text-gray-900 mb-4">Weekly Goals</h4>
                      <div className="space-y-2">
                        {Object.entries(userStats.weeklyGoals).map(([week, data]) => (
                          <div key={week} className="flex justify-between items-center">
                            <span className="text-sm text-gray-700 capitalize">{week}</span>
                            <div className="flex items-center space-x-2">
                              <div className="w-24 bg-gray-200 rounded-full h-2">
                                <div
                                  className={`h-2 rounded-full ${
                                    data.achieved >= data.goal ? 'bg-green-500' : 'bg-red-500'
                                  }`}
                                  style={{ width: `${Math.min((data.achieved / data.goal) * 100, 100)}%` }}
                                />
                              </div>
                              <span className="text-xs text-gray-500">{data.achieved}/{data.goal} min</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Activity Tab */}
            {activeTab === 'activity' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
                <div className="space-y-4">
                  {userActivity.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                        {getActivityIcon(activity.type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-sm font-medium text-gray-900">{activity.title}</h4>
                          {getStatusIcon(activity.status)}
                        </div>
                        <p className="text-sm text-gray-600">{activity.description}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span>{formatRelativeTime(activity.timestamp)}</span>
                          {activity.xp && (
                            <span className="text-green-600">+{activity.xp} XP</span>
                          )}
                          {activity.score && (
                            <span className="text-blue-600">Score: {activity.score}%</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certificates Tab */}
            {activeTab === 'certificates' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Certificates</h3>
                <div className="space-y-4">
                  {userCertificates.map((certificate) => (
                    <div key={certificate.id} className="bg-white rounded-lg p-4 border border-gray-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-sm font-medium text-gray-900">{certificate.title}</h4>
                          <span className="text-xs text-gray-500">{formatDate(certificate.earnedDate)}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => window.open(certificate.pdfUrl, '_blank')}
                            className="text-blue-600 hover:text-blue-800 text-sm"
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Download
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Subscriptions Tab */}
            {activeTab === 'subscriptions' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Subscription History</h3>
                <div className="space-y-4">
                  {userSubscriptions.map((subscription) => (
                    <div key={subscription.id} className="bg-white rounded-lg p-4 border border-gray-200">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h4 className="text-sm font-medium text-gray-900">{subscription.plan}</h4>
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getSubscriptionColor(subscription.status)}`}>
                            {subscription.status}
                          </span>
                        </div>
                        <div className="text-sm text-gray-500">
                          {formatDate(subscription.startDate)} - {subscription.endDate || 'Present'}
                        </div>
                      </div>
                      <div className="text-sm text-gray-700">
                        {subscription.features.join(', ')}
                      </div>
                      <div className="text-sm text-gray-500">
                        ${subscription.price === 0 ? 'Free' : `$${subscription.price}/month`}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Support Tickets Tab */}
            {activeTab === 'support' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Support Tickets</h3>
                <div className="space-y-4">
                  {supportTickets.map((ticket) => (
                    <div key={ticket.id} className="bg-white rounded-lg p-4 border border-gray-200">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h4 className="text-sm font-medium text-gray-900">{ticket.subject}</h4>
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            ticket.status === 'resolved' ? 'bg-green-100 text-green-800' :
                            ticket.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'
                          }`}>
                            {ticket.status}
                          </span>
                        </div>
                        <div className="text-sm text-gray-500">
                          {formatDate(ticket.createdDate)}
                        </div>
                      </div>
                      <p className="text-sm text-gray-700">{ticket.description}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-gray-500">Priority: {ticket.priority}</span>
                        <span className="text-xs text-gray-500">Assigned to: {ticket.assignedTo}</span>
                      </div>
                      {ticket.resolvedDate && (
                        <div className="text-xs text-green-600">
                          Resolved: {formatDate(ticket.resolvedDate)}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              to={`/admin/users/${user.id}/edit`}
              className="flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Edit className="w-4 h-4 mr-2" />
              Edit User
            </Link>
            
            <button
              onClick={handleSendMessage}
              className="flex items-center justify-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              Send Message
            </button>
            
            <Link
              to={`/admin/users/${user.id}/analytics`}
              className="flex items-center justify-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
            >
              <TrendingUp className="w-4 h-4 mr-2" />
              View Analytics
            </Link>
            
            <Link
              to={`/admin/users/${user.id}/certificates`}
              className="flex items-center justify-center px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
            >
              <Award className="w-4 h-4 mr-2" />
              Certificates
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserDetailPage
