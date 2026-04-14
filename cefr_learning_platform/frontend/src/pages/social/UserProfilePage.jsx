import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Users, MessageCircle, UserPlus, Calendar, Target, Award, MapPin, Globe, BookOpen, TrendingUp, CheckCircle, Edit } from 'lucide-react'
import { toast } from 'react-hot-toast'

const UserProfilePage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const [user, setUser] = useState(null)
  const [userStats, setUserStats] = useState(null)
  const [achievements, setAchievements] = useState([])
  const [recentActivity, setRecentActivity] = useState([])
  const [isFriend, setIsFriend] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchUserProfile()
  }, [id])

  const fetchUserProfile = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockUser = {
        id: parseInt(id) || 1,
        name: 'Emma Wilson',
        username: 'emma_wilson',
        avatar: '/images/users/emma.jpg',
        coverImage: '/images/users/emma-cover.jpg',
        level: 'B2',
        country: 'Canada',
        timezone: 'EST',
        languages: ['English', 'French'],
        interests: ['Reading', 'Travel', 'Photography', 'Cooking'],
        bio: 'Passionate language learner and travel enthusiast. Currently working towards B2 certification in English. Love meeting new people and practicing conversation skills!',
        joinedDate: '2023-06-15',
        lastActive: '2024-01-15T10:30:00Z',
        isOnline: true,
        studyStreak: 15,
        totalStudyTime: 120,
        completedLessons: 45,
        averageScore: 85,
        certificates: 3,
        studyGroups: ['B2 Conversation Club', 'Travel English'],
        teachingLanguages: ['French'],
        learningGoals: ['Achieve B2 certification', 'Improve speaking fluency', 'Learn business English']
      }

      const mockStats = {
        totalLessons: 45,
        completedTests: 12,
        averageScore: 85,
        studyStreak: 15,
        totalHours: 120,
        friendsCount: 156,
        groupsCount: 8
      }

      const mockAchievements = [
        {
          id: 1,
          title: 'Early Bird',
          description: 'Complete 5 lessons before 9 AM',
          icon: '🌅',
          earned: true,
          earnedDate: '2024-01-10'
        },
        {
          id: 2,
          title: 'Conversation Master',
          description: 'Complete 20 speaking lessons',
          icon: '🗣️',
          earned: true,
          earnedDate: '2024-01-08'
        },
        {
          id: 3,
          title: 'Grammar Guru',
          description: 'Score 90%+ on 5 grammar tests',
          icon: '📚',
          earned: false,
          progress: 80
        },
        {
          id: 4,
          title: 'Social Butterfly',
          description: 'Make 50 friends',
          icon: '🦋',
          earned: true,
          earnedDate: '2023-12-20'
        }
      ]

      const mockActivity = [
        {
          id: 1,
          type: 'lesson',
          title: 'Completed B2 Grammar Lesson',
          description: 'Advanced verb tenses and conditionals',
          timestamp: '2024-01-15T10:30:00Z',
          score: 92
        },
        {
          id: 2,
          type: 'test',
          title: 'B2 Level Assessment',
          description: 'Scored 85% - Passed!',
          timestamp: '2024-01-14T15:45:00Z',
          score: 85
        },
        {
          id: 3,
          type: 'friend',
          title: 'Made a new friend',
          description: 'Connected with Carlos Rodriguez',
          timestamp: '2024-01-13T09:20:00Z'
        },
        {
          id: 4,
          type: 'group',
          title: 'Joined study group',
          description: 'B2 Conversation Club',
          timestamp: '2024-01-12T14:15:00Z'
        }
      ]
      
      setUser(mockUser)
      setUserStats(mockStats)
      setAchievements(mockAchievements)
      setRecentActivity(mockActivity)
      setIsFriend(Math.random() > 0.5)
    } catch (error) {
      toast.error('Failed to load user profile')
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddFriend = () => {
    setIsFriend(true)
    toast.success('Friend request sent!')
  }

  const handleMessage = () => {
    navigate(`/messages/${user.id}`)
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

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatTime = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diff = now - date
    const hours = Math.floor(diff / (1000 * 60 * 60))
    
    if (hours < 1) return 'Just now'
    if (hours < 24) return `${hours}h ago`
    return date.toLocaleDateString()
  }

  const getActivityIcon = (type) => {
    const icons = {
      'lesson': <BookOpen className="w-4 h-4" />,
      'test': <Target className="w-4 h-4" />,
      'friend': <Users className="w-4 h-4" />,
      'group': <Users className="w-4 h-4" />
    }
    return icons[type] || <BookOpen className="w-4 h-4" />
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
            onClick={() => navigate('/friends')}
            className="text-blue-600 hover:text-blue-700"
          >
            ← Back to Friends
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/friends')}
              className="flex items-center text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back to Friends
            </button>
            <div className="flex items-center space-x-3">
              {isFriend ? (
                <button
                  onClick={handleMessage}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <MessageCircle className="w-4 h-4 inline mr-2" />
                  Message
                </button>
              ) : (
                <button
                  onClick={handleAddFriend}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <UserPlus className="w-4 h-4 inline mr-2" />
                  Add Friend
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Profile Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Profile */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Header */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="h-32 bg-gradient-to-r from-blue-400 to-purple-500">
                <div className="relative h-full">
                  <div className="absolute bottom-0 left-6 transform translate-y-1/2">
                    <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
                      <Users className="w-12 h-12 text-gray-400" />
                    </div>
                    {user.isOnline && (
                      <div className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                    )}
                  </div>
                </div>
              </div>
              <div className="pt-16 pb-6 px-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
                    <p className="text-gray-600">@{user.username}</p>
                    <div className="flex items-center space-x-3 mt-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(user.level)}`}>
                        {user.level}
                      </span>
                      <span className="text-sm text-gray-500">{user.country}</span>
                      <span className="text-sm text-gray-500">• {user.studyStreak} day streak</span>
                    </div>
                  </div>
                </div>

                <p className="text-gray-700 mb-6">{user.bio}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{userStats.totalLessons}</div>
                    <div className="text-sm text-gray-500">Lessons</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{userStats.friendsCount}</div>
                    <div className="text-sm text-gray-500">Friends</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{userStats.averageScore}%</div>
                    <div className="text-sm text-gray-500">Avg Score</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{userStats.totalHours}h</div>
                    <div className="text-sm text-gray-500">Study Time</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-900 mb-2">Languages</h3>
                    <div className="flex flex-wrap gap-2">
                      {user.languages.map((lang, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                        >
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-900 mb-2">Interests</h3>
                    <div className="flex flex-wrap gap-2">
                      {user.interests.map((interest, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-gray-100 text-gray-800 text-sm rounded-full"
                        >
                          {interest}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-900 mb-2">Learning Goals</h3>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {user.learningGoals.map((goal, index) => (
                        <li key={index} className="flex items-center">
                          <Target className="w-3 h-3 mr-2 text-blue-600" />
                          {goal}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{activity.title}</h4>
                      <p className="text-sm text-gray-600">{activity.description}</p>
                      {activity.score && (
                        <div className="text-sm text-green-600">Score: {activity.score}%</div>
                      )}
                      <div className="text-xs text-gray-500 mt-1">{formatTime(activity.timestamp)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Info */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Info</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 text-gray-400 mr-2" />
                  <span className="text-gray-700">Joined {formatDate(user.joinedDate)}</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 text-gray-400 mr-2" />
                  <span className="text-gray-700">{user.country} • {user.timezone}</span>
                </div>
                <div className="flex items-center">
                  <Globe className="w-4 h-4 text-gray-400 mr-2" />
                  <span className="text-gray-700">{user.languages.join(', ')}</span>
                </div>
                <div className="flex items-center">
                  <TrendingUp className="w-4 h-4 text-gray-400 mr-2" />
                  <span className="text-gray-700">{user.studyStreak} day streak</span>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Achievements</h3>
              <div className="space-y-3">
                {achievements.map((achievement) => (
                  <div
                    key={achievement.id}
                    className={`p-3 rounded-lg border ${
                      achievement.earned
                        ? 'bg-green-50 border-green-200'
                        : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{achievement.icon}</div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 text-sm">{achievement.title}</h4>
                        <p className="text-xs text-gray-600">{achievement.description}</p>
                        {achievement.earned ? (
                          <p className="text-xs text-green-600 mt-1">
                            Earned {formatDate(achievement.earnedDate)}
                          </p>
                        ) : (
                          <div className="mt-2">
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-blue-600 h-2 rounded-full"
                                style={{ width: `${achievement.progress}%` }}
                              />
                            </div>
                            <p className="text-xs text-gray-500 mt-1">{achievement.progress}% complete</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Study Groups */}
            {user.studyGroups.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Study Groups</h3>
                <div className="space-y-2">
                  {user.studyGroups.map((group, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-700">{group}</span>
                      <button className="text-blue-600 hover:text-blue-700 text-sm">
                        View
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserProfilePage
