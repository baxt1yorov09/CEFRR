import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Clock, Target, TrendingUp, Search, Filter, Eye, Bookmark, Award, BarChart3 } from 'lucide-react'
import { toast } from 'react-hot-toast'

const ReadingPage = () => {
  const [readingMaterials, setReadingMaterials] = useState([])
  const [userStats, setUserStats] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedLevel, setSelectedLevel] = useState('all')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [isLoading, setIsLoading] = useState(true)

  const levels = ['all', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']
  const categories = ['all', 'News', 'Stories', 'Academic', 'Business', 'Science', 'Culture', 'Technology']

  useEffect(() => {
    fetchReadingData()
  }, [])

  useEffect(() => {
    filterReadingMaterials()
  }, [readingMaterials, searchTerm, selectedLevel, selectedCategory])

  const fetchReadingData = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockStats = {
        totalArticles: 156,
        articlesRead: 89,
        readingTime: 3420, // minutes
        averageSpeed: 245, // words per minute
        comprehensionScore: 82,
        currentStreak: 8
      }

      const mockMaterials = [
        {
          id: 1,
          title: 'The Future of Artificial Intelligence',
          description: 'Explore how AI is transforming industries and what it means for the future of work.',
          level: 'B2',
          category: 'Technology',
          wordCount: 1250,
          readTime: 8,
          difficulty: 'Advanced',
          isCompleted: true,
          progress: 100,
          comprehensionScore: 85,
          thumbnail: '/images/reading/ai-future.jpg',
          author: 'Dr. Sarah Chen',
          publishDate: '2024-01-15'
        },
        {
          id: 2,
          title: 'Climate Change: Global Challenges',
          description: 'Understanding the environmental challenges facing our planet and potential solutions.',
          level: 'B1',
          category: 'Science',
          wordCount: 980,
          readTime: 6,
          difficulty: 'Intermediate',
          isCompleted: false,
          progress: 45,
          comprehensionScore: 0,
          thumbnail: '/images/reading/climate.jpg',
          author: 'Michael Roberts',
          publishDate: '2024-01-12'
        },
        {
          id: 3,
          title: 'Business Communication in the Digital Age',
          description: 'Best practices for professional communication in remote and hybrid work environments.',
          level: 'B2',
          category: 'Business',
          wordCount: 1100,
          readTime: 7,
          difficulty: 'Advanced',
          isCompleted: false,
          progress: 0,
          comprehensionScore: 0,
          thumbnail: '/images/reading/business-comm.jpg',
          author: 'Lisa Anderson',
          publishDate: '2024-01-10'
        },
        {
          id: 4,
          title: 'The Art of Storytelling',
          description: 'Learn the techniques that make stories compelling and memorable across cultures.',
          level: 'A2',
          category: 'Culture',
          wordCount: 650,
          readTime: 4,
          difficulty: 'Beginner',
          isCompleted: true,
          progress: 100,
          comprehensionScore: 92,
          thumbnail: '/images/reading/storytelling.jpg',
          author: 'Emma Wilson',
          publishDate: '2024-01-08'
        },
        {
          id: 5,
          title: 'Space Exploration: Mars Mission',
          description: 'The latest developments in space exploration and the planned mission to Mars.',
          level: 'C1',
          category: 'Science',
          wordCount: 1500,
          readTime: 10,
          difficulty: 'Expert',
          isCompleted: false,
          progress: 0,
          comprehensionScore: 0,
          thumbnail: '/images/reading/mars.jpg',
          author: 'Dr. James Mitchell',
          publishDate: '2024-01-05'
        },
        {
          id: 6,
          title: 'Global Economic Trends 2024',
          description: 'Analysis of current economic trends and their impact on international markets.',
          level: 'C1',
          category: 'Business',
          wordCount: 1350,
          readTime: 9,
          difficulty: 'Expert',
          isCompleted: false,
          progress: 0,
          comprehensionScore: 0,
          thumbnail: '/images/reading/economy.jpg',
          author: 'Robert Chang',
          publishDate: '2024-01-03'
        }
      ]
      
      setUserStats(mockStats)
      setReadingMaterials(mockMaterials)
    } catch (error) {
      toast.error('Failed to load reading materials')
    } finally {
      setIsLoading(false)
    }
  }

  const filterReadingMaterials = () => {
    let filtered = readingMaterials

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

  const filteredMaterials = filterReadingMaterials()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Reading Practice</h1>
              <p className="text-gray-600 mt-1">Improve your reading comprehension with engaging articles</p>
            </div>
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <BookOpen className="w-4 h-4 mr-2" />
              Start Reading
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Articles Read</p>
                  <p className="text-2xl font-bold">{userStats.articlesRead}</p>
                </div>
                <BookOpen className="w-8 h-8 text-blue-200" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Reading Time</p>
                  <p className="text-2xl font-bold">{Math.floor(userStats.readingTime / 60)}h</p>
                </div>
                <Clock className="w-8 h-8 text-green-200" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm">Reading Speed</p>
                  <p className="text-2xl font-bold">{userStats.averageSpeed} wpm</p>
                </div>
                <TrendingUp className="w-8 h-8 text-orange-200" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm">Comprehension</p>
                  <p className="text-2xl font-bold">{userStats.comprehensionScore}%</p>
                </div>
                <Target className="w-8 h-8 text-purple-200" />
              </div>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-wrap gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search articles..."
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

      {/* Reading Materials Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMaterials.map((material) => (
            <div
              key={material.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden"
            >
              {/* Article Header */}
              <div className="relative h-48 bg-gradient-to-br from-blue-400 to-purple-500">
                <div className="absolute inset-0 flex items-center justify-center">
                  <BookOpen className="w-16 h-16 text-white opacity-50" />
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

                {/* Progress Bar */}
                {material.progress > 0 && (
                  <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50">
                    <div className="h-2 bg-green-500" style={{ width: `${material.progress}%` }} />
                  </div>
                )}
              </div>

              {/* Article Content */}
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
                    <span className="text-gray-500">Words:</span>
                    <span className="ml-2 font-medium text-gray-900">{material.wordCount}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Read time:</span>
                    <span className="ml-2 font-medium text-gray-900">{material.readTime} min</span>
                  </div>
                </div>

                <div className="text-sm text-gray-500 mb-4">
                  by {material.author} • {new Date(material.publishDate).toLocaleDateString()}
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    {material.progress === 100 ? (
                      <span className="text-green-600 font-medium">
                        Score: {material.comprehensionScore}%
                      </span>
                    ) : material.progress > 0 ? (
                      <span className="text-blue-600 font-medium">{material.progress}% read</span>
                    ) : (
                      <span className="text-gray-500">Not started</span>
                    )}
                  </div>
                  
                  <Link
                    to={`/reading/${material.id}`}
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
                      'Read'
                    )}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredMaterials.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No articles found</h3>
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
            to="/reading/recommendations"
            className="w-14 h-14 bg-green-600 text-white rounded-full shadow-lg hover:bg-green-700 flex items-center justify-center"
          >
            <Target className="w-6 h-6" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ReadingPage
