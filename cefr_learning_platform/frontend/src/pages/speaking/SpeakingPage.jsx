import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Mic, PlayCircle, Users, Clock, Star, Headphones, MessageCircle, Globe, Award, Target } from 'lucide-react'
import { toast } from 'react-hot-toast'

const SpeakingPage = () => {
  const [speakingActivities, setSpeakingActivities] = useState([])
  const [userStats, setUserStats] = useState(null)
  const [selectedLevel, setSelectedLevel] = useState('all')
  const [selectedType, setSelectedType] = useState('all')
  const [isLoading, setIsLoading] = useState(true)

  const levels = ['all', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']
  const types = ['all', 'Conversation', 'Pronunciation', 'Presentation', 'Debate', 'Interview']

  useEffect(() => {
    fetchSpeakingData()
  }, [])

  useEffect(() => {
    filterActivities()
  }, [speakingActivities, selectedLevel, selectedType])

  const fetchSpeakingData = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockStats = {
        totalSessions: 47,
        speakingTime: 1250, // minutes
        averageFluency: 78,
        pronunciationScore: 82,
        currentStreak: 12,
        completedLessons: 23
      }

      const mockActivities = [
        {
          id: 1,
          title: 'Daily Conversations',
          description: 'Practice everyday English conversations with native speakers and AI tutors.',
          level: 'B1',
          type: 'Conversation',
          duration: 30,
          participants: 2341,
          rating: 4.8,
          difficulty: 'Intermediate',
          isLocked: false,
          isCompleted: true,
          progress: 100,
          thumbnail: '/images/speaking/daily-conversations.jpg'
        },
        {
          id: 2,
          title: 'Pronunciation Mastery',
          description: 'Improve your pronunciation with AI-powered feedback and exercises.',
          level: 'A2',
          type: 'Pronunciation',
          duration: 20,
          participants: 1823,
          rating: 4.9,
          difficulty: 'Beginner',
          isLocked: false,
          isCompleted: false,
          progress: 65,
          thumbnail: '/images/speaking/pronunciation.jpg'
        },
        {
          id: 3,
          title: 'Business Presentations',
          description: 'Learn to deliver professional presentations in English with confidence.',
          level: 'B2',
          type: 'Presentation',
          duration: 45,
          participants: 892,
          rating: 4.7,
          difficulty: 'Advanced',
          isLocked: false,
          isCompleted: false,
          progress: 30,
          thumbnail: '/images/speaking/presentations.jpg'
        },
        {
          id: 4,
          title: 'IELTS Speaking Test',
          description: 'Prepare for the IELTS speaking test with mock exams and expert feedback.',
          level: 'B2',
          type: 'Interview',
          duration: 40,
          participants: 1567,
          rating: 4.8,
          difficulty: 'Advanced',
          isLocked: false,
          isCompleted: false,
          progress: 0,
          thumbnail: '/images/speaking/ielts.jpg'
        },
        {
          id: 5,
          title: 'Debate Club',
          description: 'Engage in structured debates on various topics to improve argumentation skills.',
          level: 'C1',
          type: 'Debate',
          duration: 60,
          participants: 445,
          rating: 4.6,
          difficulty: 'Expert',
          isLocked: true,
          isCompleted: false,
          progress: 0,
          thumbnail: '/images/speaking/debate.jpg'
        },
        {
          id: 6,
          title: 'AI Conversation Partner',
          description: 'Practice speaking with an AI that provides instant feedback on grammar and fluency.',
          level: 'B1',
          type: 'Conversation',
          duration: 25,
          participants: 3210,
          rating: 4.7,
          difficulty: 'Intermediate',
          isLocked: false,
          isCompleted: false,
          progress: 45,
          thumbnail: '/images/speaking/ai-partner.jpg'
        }
      ]
      
      setUserStats(mockStats)
      setSpeakingActivities(mockActivities)
    } catch (error) {
      toast.error('Failed to load speaking activities')
    } finally {
      setIsLoading(false)
    }
  }

  const filterActivities = () => {
    let filtered = speakingActivities

    if (selectedLevel !== 'all') {
      filtered = filtered.filter(activity => activity.level === selectedLevel)
    }

    if (selectedType !== 'all') {
      filtered = filtered.filter(activity => activity.type === selectedType)
    }

    return filtered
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

  const getDifficultyColor = (difficulty) => {
    const colors = {
      'Beginner': 'bg-green-100 text-green-800',
      'Intermediate': 'bg-yellow-100 text-yellow-800',
      'Advanced': 'bg-orange-100 text-orange-800',
      'Expert': 'bg-red-100 text-red-800'
    }
    return colors[difficulty] || 'bg-gray-100 text-gray-800'
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const filteredActivities = filterActivities()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Speaking Practice</h1>
              <p className="text-gray-600 mt-1">Improve your English speaking with interactive activities</p>
            </div>
            <Link
              to="/speaking/conversation/new"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Mic className="w-4 h-4 mr-2" />
              Start Practice
            </Link>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Total Sessions</p>
                  <p className="text-2xl font-bold">{userStats.totalSessions}</p>
                </div>
                <Mic className="w-8 h-8 text-blue-200" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Speaking Time</p>
                  <p className="text-2xl font-bold">{Math.floor(userStats.speakingTime / 60)}h</p>
                </div>
                <Clock className="w-8 h-8 text-green-200" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm">Fluency Score</p>
                  <p className="text-2xl font-bold">{userStats.averageFluency}%</p>
                </div>
                <Target className="w-8 h-8 text-orange-200" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm">Current Streak</p>
                  <p className="text-2xl font-bold">{userStats.currentStreak} days</p>
                </div>
                <Award className="w-8 h-8 text-purple-200" />
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Level:</span>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {levels.map(level => (
                  <option key={level} value={level}>
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Type:</span>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {types.map(type => (
                  <option key={type} value={type}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Start Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">Start Speaking Now</h2>
              <p className="text-blue-100 mb-6">
                Practice with AI tutors, native speakers, or join group conversations. 
                Get instant feedback on your pronunciation and fluency.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/speaking/conversation/new"
                  className="inline-flex items-center px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 font-medium"
                >
                  <Mic className="w-5 h-5 mr-2" />
                  AI Conversation
                </Link>
                <Link
                  to="/speaking/pronunciation"
                  className="inline-flex items-center px-6 py-3 bg-blue-700 text-white rounded-lg hover:bg-blue-800 font-medium"
                >
                  <Headphones className="w-5 h-5 mr-2" />
                  Pronunciation Practice
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
                <MessageCircle className="w-8 h-8 mb-2" />
                <h3 className="font-semibold mb-1">Real Conversations</h3>
                <p className="text-sm text-blue-100">Practice real-world scenarios</p>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
                <Globe className="w-8 h-8 mb-2" />
                <h3 className="font-semibold mb-1">Native Speakers</h3>
                <p className="text-sm text-blue-100">Connect with speakers worldwide</p>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
                <Award className="w-8 h-8 mb-2" />
                <h3 className="font-semibold mb-1">Instant Feedback</h3>
                <p className="text-sm text-blue-100">AI-powered pronunciation analysis</p>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
                <Target className="w-8 h-8 mb-2" />
                <h3 className="font-semibold mb-1">Progress Tracking</h3>
                <p className="text-sm text-blue-100">Monitor your improvement</p>
              </div>
            </div>
          </div>
        </div>

        {/* Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredActivities.map((activity) => (
            <div
              key={activity.id}
              className={`bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden ${
                activity.isLocked ? 'opacity-75' : ''
              }`}
            >
              {/* Activity Header */}
              <div className="relative h-48 bg-gradient-to-br from-blue-400 to-purple-500">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Mic className="w-16 h-16 text-white opacity-50" />
                </div>
                
                <div className="absolute top-4 left-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(activity.level)}`}>
                    {activity.level}
                  </span>
                </div>
                
                <div className="absolute top-4 right-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(activity.difficulty)}`}>
                    {activity.difficulty}
                  </span>
                </div>

                {/* Progress Bar */}
                {activity.progress > 0 && (
                  <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50">
                    <div className="h-2 bg-green-500" style={{ width: `${activity.progress}%` }} />
                  </div>
                )}
              </div>

              {/* Activity Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-gray-500">{activity.type}</span>
                  <div className="flex items-center text-sm text-gray-500">
                    <Star className="w-4 h-4 text-yellow-400 mr-1" />
                    {activity.rating}
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                  {activity.title}
                </h3>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {activity.description}
                </p>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {activity.duration} min
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    {activity.participants.toLocaleString()}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    {activity.progress === 100 ? (
                      <span className="text-green-600 font-medium">Completed</span>
                    ) : activity.progress > 0 ? (
                      <span className="text-blue-600 font-medium">{activity.progress}% complete</span>
                    ) : (
                      <span className="text-gray-500">Not started</span>
                    )}
                  </div>
                  
                  <Link
                    to={`/speaking/activity/${activity.id}`}
                    className={`inline-flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activity.isLocked
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : activity.isCompleted
                        ? 'bg-green-100 text-green-700 hover:bg-green-200'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                    onClick={(e) => activity.isLocked && e.preventDefault()}
                  >
                    {activity.isLocked ? (
                      'Locked'
                    ) : activity.isCompleted ? (
                      'Review'
                    ) : (
                      'Start'
                    )}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredActivities.length === 0 && (
          <div className="text-center py-12">
            <Mic className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No speaking activities found</h3>
            <p className="text-gray-600">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default SpeakingPage
