import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Headphones, Clock, Target, TrendingUp, Search, Filter, PlayCircle, Award, BarChart3, Mic, Volume2 } from 'lucide-react'
import { toast } from 'react-hot-toast'

const ListeningPage = () => {
  const [listeningMaterials, setListeningMaterials] = useState([])
  const [userStats, setUserStats] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedLevel, setSelectedLevel] = useState('all')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [isLoading, setIsLoading] = useState(true)

  const levels = ['all', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']
  const categories = ['all', 'Podcast', 'News', 'Conversation', 'Lecture', 'Story', 'Interview', 'Music']

  useEffect(() => {
    fetchListeningData()
  }, [])

  useEffect(() => {
    filterListeningMaterials()
  }, [listeningMaterials, searchTerm, selectedLevel, selectedCategory])

  const fetchListeningData = async () => {
    setIsLoading(true)
    try {
      const token = localStorage.getItem('access_token')
      
      // Fetch user stats (authenticated endpoint)
      let userStatsData = {
        totalPodcasts: 0,
        podcastsCompleted: 0,
        listeningTime: 0,
        comprehensionScore: 0,
        currentStreak: 0,
        averageSessionTime: 0
      }
      
      if (token) {
        try {
          const statsResponse = await fetch('/api/v1/listening/stats/', {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          })
          
          if (statsResponse.ok) {
            const statsData = await statsResponse.json()
            userStatsData = {
              totalPodcasts: statsData.total_listening_time || 0,
              podcastsCompleted: statsData.podcasts_completed || 0,
              listeningTime: statsData.total_listening_time || 0,
              comprehensionScore: Math.round(statsData.average_comprehension_score || 0),
              currentStreak: statsData.current_streak_days || 0,
              averageSessionTime: Math.round(statsData.average_session_duration || 0)
            }
          }
        } catch (statsError) {
          console.log('Stats endpoint failed, using defaults')
        }
      }
      
      // Fetch podcasts list (public endpoint)
      const podcastsResponse = await fetch('/api/v1/listening/podcasts/', {
        headers: token ? {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        } : {
          'Content-Type': 'application/json'
        }
      })
      
      let materialsData = []
      
      if (podcastsResponse.ok) {
        const podcastsData = await podcastsResponse.json()
        
        // Handle paginated response
        let podcastArray = []
        if (Array.isArray(podcastsData)) {
          podcastArray = podcastsData
        } else if (podcastsData && Array.isArray(podcastsData.results)) {
          podcastArray = podcastsData.results
        } else {
          console.warn('Unexpected podcast data format:', podcastsData)
          podcastArray = []
        }
        
        materialsData = podcastArray.map(podcast => ({
          id: podcast.id,
          title: podcast.title,
          description: podcast.description,
          level: podcast.level,
          category: podcast.topic,
          duration: Math.round(podcast.duration_seconds / 60), // Convert to minutes
          speaker: podcast.host,
          difficulty: podcast.level === 'A1' || podcast.level === 'A2' ? 'Beginner' : 
                     podcast.level === 'B1' || podcast.level === 'B2' ? 'Intermediate' : 
                     podcast.level === 'C1' ? 'Advanced' : 'Expert',
          isCompleted: podcast.is_completed || false,
          progress: podcast.progress || 0,
          comprehensionScore: podcast.comprehension_score || 0,
          thumbnail: podcast.cover_image || '/images/listening/default.jpg',
          publishDate: podcast.created_at,
          transcriptAvailable: podcast.has_transcript
        }))
      }
      
      // Fallback to mock data if no real data available
      if (materialsData.length === 0) {
        materialsData = [
          {
            id: 1,
            title: 'BBC Learning English: 6 Minute English',
            description: 'Learn English in six minutes with BBC Learning English.',
            level: 'B1',
            category: 'education',
            duration: 6,
            speaker: 'BBC Learning English',
            difficulty: 'Intermediate',
            isCompleted: false,
            progress: 0,
            comprehensionScore: 0,
            thumbnail: '/images/listening/bbc.jpg',
            publishDate: '2024-01-15',
            transcriptAvailable: true
          },
          {
            id: 2,
            title: 'VOA Learning English: News Report',
            description: 'Understand American English through news stories.',
            level: 'B2',
            category: 'news',
            duration: 10,
            speaker: 'VOA Learning English',
            difficulty: 'Intermediate',
            isCompleted: false,
            progress: 0,
            comprehensionScore: 0,
            thumbnail: '/images/listening/voa.jpg',
            publishDate: '2024-01-16',
            transcriptAvailable: true
          },
          {
            id: 3,
            title: 'British Council: Everyday Conversations',
            description: 'Practice listening with everyday British English conversations.',
            level: 'A2',
            category: 'conversation',
            duration: 8,
            speaker: 'British Council',
            difficulty: 'Beginner',
            isCompleted: false,
            progress: 0,
            comprehensionScore: 0,
            thumbnail: '/images/listening/british.jpg',
            publishDate: '2024-01-14',
            transcriptAvailable: true
          }
        ]
      }
      
      setUserStats(userStatsData)
      setListeningMaterials(materialsData)
    } catch (error) {
      console.error('Error fetching listening data:', error)
      toast.error('Failed to load listening materials')
      
      // Set fallback data
      setUserStats({
        totalPodcasts: 0,
        podcastsCompleted: 0,
        listeningTime: 0,
        comprehensionScore: 0,
        currentStreak: 0,
        averageSessionTime: 0
      })
      setListeningMaterials([])
    } finally {
      setIsLoading(false)
    }
  }

  const filterListeningMaterials = () => {
    let filtered = listeningMaterials

    if (searchTerm) {
      filtered = filtered.filter(material =>
        material.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        material.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedLevel !== 'all') {
      filtered = filtered.filter(material => material.level === selectedLevel)
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(material => material.category === selectedCategory)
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

  const filteredMaterials = filterListeningMaterials()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Listening Practice</h1>
              <p className="text-gray-600 mt-1">Improve your English listening with podcasts and audio content</p>
            </div>
            <Link
              to="/listening/new"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <PlayCircle className="w-4 h-4 mr-2" />
              Start Listening
            </Link>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Completed</p>
                  <p className="text-2xl font-bold">{userStats.podcastsCompleted}</p>
                </div>
                <Headphones className="w-8 h-8 text-blue-200" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Listening Time</p>
                  <p className="text-2xl font-bold">{Math.floor(userStats.listeningTime / 60)}h</p>
                </div>
                <Clock className="w-8 h-8 text-green-200" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm">Comprehension</p>
                  <p className="text-2xl font-bold">{userStats.comprehensionScore}%</p>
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

          {/* Search and Filters */}
          <div className="flex flex-wrap gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search podcasts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
              />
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
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Category:</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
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
              <h2 className="text-3xl font-bold mb-4">Enhance Your Listening Skills</h2>
              <p className="text-blue-100 mb-6">
                Practice with diverse audio content including podcasts, news, conversations, and lectures. 
                Improve comprehension with interactive exercises and transcripts.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/listening/daily-news"
                  className="inline-flex items-center px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 font-medium"
                >
                  <Volume2 className="w-5 h-5 mr-2" />
                  Daily News
                </Link>
                <Link
                  to="/listening/podcast"
                  className="inline-flex items-center px-6 py-3 bg-blue-700 text-white rounded-lg hover:bg-blue-800 font-medium"
                >
                  <Headphones className="w-5 h-5 mr-2" />
                  Featured Podcast
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
                <Headphones className="w-8 h-8 mb-2" />
                <h3 className="font-semibold mb-1">Diverse Content</h3>
                <p className="text-sm text-blue-100">Podcasts, news, conversations</p>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
                <Volume2 className="w-8 h-8 mb-2" />
                <h3 className="font-semibold mb-1">Interactive</h3>
                <p className="text-sm text-blue-100">Comprehension exercises</p>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
                <Award className="w-8 h-8 mb-2" />
                <h3 className="font-semibold mb-1">Progress Tracking</h3>
                <p className="text-sm text-blue-100">Monitor improvement</p>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
                <Target className="w-8 h-8 mb-2" />
                <h3 className="font-semibold mb-1">All Levels</h3>
                <p className="text-sm text-blue-100">A1 to C2 content</p>
              </div>
            </div>
          </div>
        </div>

        {/* Listening Materials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMaterials.map((material) => (
            <div
              key={material.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden"
            >
              {/* Audio Header */}
              <div className="relative h-48 bg-gradient-to-br from-blue-400 to-purple-500">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Headphones className="w-16 h-16 text-white opacity-50" />
                </div>
                
                <div className="absolute top-4 left-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(material.level)}`}>
                    {material.level}
                  </span>
                </div>
                
                <div className="absolute top-4 right-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(material.difficulty)}`}>
                    {material.difficulty}
                  </span>
                </div>

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <Link
                    to={`/listening/${material.id}`}
                    className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center hover:bg-opacity-100 transition-all"
                  >
                    <PlayCircle className="w-8 h-8 text-blue-600" />
                  </Link>
                </div>

                {/* Progress Bar */}
                {material.progress > 0 && (
                  <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50">
                    <div className="h-2 bg-green-500" style={{ width: `${material.progress}%` }} />
                  </div>
                )}
              </div>

              {/* Audio Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-gray-500">{material.category}</span>
                  {material.isCompleted && (
                    <Award className="w-5 h-5 text-green-500" />
                  )}
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                  {material.title}
                </h3>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {material.description}
                </p>

                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div>
                    <span className="text-gray-500">Duration:</span>
                    <span className="ml-2 font-medium text-gray-900">{material.duration} min</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Speaker:</span>
                    <span className="ml-2 font-medium text-gray-900">{material.speaker}</span>
                  </div>
                </div>

                <div className="text-sm text-gray-500 mb-4">
                  {new Date(material.publishDate).toLocaleDateString()}
                  {material.transcriptAvailable && ' • Transcript available'}
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    {material.progress === 100 ? (
                      <span className="text-green-600 font-medium">
                        Score: {material.comprehensionScore}%
                      </span>
                    ) : material.progress > 0 ? (
                      <span className="text-blue-600 font-medium">{material.progress}% complete</span>
                    ) : (
                      <span className="text-gray-500">Not started</span>
                    )}
                  </div>
                  
                  <Link
                    to={`/listening/${material.id}`}
                    className={`inline-flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      material.isCompleted
                        ? 'bg-green-100 text-green-700 hover:bg-green-200'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {material.isCompleted ? (
                      'Review'
                    ) : material.progress > 0 ? (
                      'Continue'
                    ) : (
                      'Listen'
                    )}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredMaterials.length === 0 && (
          <div className="text-center py-12">
            <Headphones className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No audio content found</h3>
            <p className="text-gray-600">Try adjusting your filters or search terms</p>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="fixed bottom-6 right-6">
        <div className="flex flex-col space-y-3">
          <button className="w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 flex items-center justify-center">
            <BarChart3 className="w-6 h-6" />
          </button>
          <Link
            to="/listening/recommendations"
            className="w-14 h-14 bg-green-600 text-white rounded-full shadow-lg hover:bg-green-700 flex items-center justify-center"
          >
            <Target className="w-6 h-6" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ListeningPage
