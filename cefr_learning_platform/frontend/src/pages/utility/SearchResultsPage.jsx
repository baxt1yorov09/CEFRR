import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Search, Filter, BookOpen, Users, FileText, Video, Calendar, Star, Clock, TrendingUp } from 'lucide-react'
import { toast } from 'react-hot-toast'

const SearchResultsPage = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedLevel, setSelectedLevel] = useState('all')
  const [isLoading, setIsLoading] = useState(false)

  const categories = ['all', 'lessons', 'vocabulary', 'tests', 'users', 'content']
  const levels = ['all', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const query = urlParams.get('q')
    if (query) {
      setSearchQuery(query)
      performSearch(query)
    }
  }, [])

  const performSearch = async (query) => {
    if (!query.trim()) return

    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockResults = [
        {
          id: 1,
          type: 'lesson',
          title: 'B2 Grammar Essentials',
          description: 'Complete guide to B2 level grammar with exercises and examples',
          level: 'B2',
          rating: 4.5,
          reviews: 234,
          duration: '45 min',
          thumbnail: '/images/lessons/b2-grammar.jpg',
          url: '/lessons/b2-grammar'
        },
        {
          id: 2,
          type: 'vocabulary',
          title: 'Business English Vocabulary',
          description: 'Essential business vocabulary for professionals',
          level: 'B2',
          rating: 4.7,
          reviews: 156,
          duration: '30 min',
          thumbnail: '/images/vocabulary/business.jpg',
          url: '/vocabulary/business'
        },
        {
          id: 3,
          type: 'test',
          title: 'B2 Reading Comprehension Test',
          description: 'Practice reading comprehension with real-world texts',
          level: 'B2',
          rating: 4.3,
          reviews: 89,
          duration: '40 min',
          thumbnail: '/images/tests/reading.jpg',
          url: '/tests/reading'
        },
        {
          id: 4,
          type: 'user',
          title: 'Sarah Johnson',
          description: 'English teacher specializing in business communication',
          level: 'C1',
          rating: 4.8,
          reviews: 345,
          thumbnail: '/images/users/sarah.jpg',
          url: '/users/sarah-johnson'
        },
        {
          id: 5,
          type: 'content',
          title: 'Advanced Speaking Practice',
          description: 'Improve your speaking skills with advanced exercises',
          level: 'C1',
          rating: 4.6,
          reviews: 123,
          duration: '25 min',
          thumbnail: '/images/content/speaking.jpg',
          url: '/content/speaking'
        }
      ]
      
      setSearchResults(mockResults)
    } catch (error) {
      toast.error('Search failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    performSearch(searchQuery)
  }

  const getTypeIcon = (type) => {
    const icons = {
      'lesson': <BookOpen className="w-4 h-4" />,
      'vocabulary': <FileText className="w-4 h-4" />,
      'test': <FileText className="w-4 h-4" />,
      'user': <Users className="w-4 h-4" />,
      'content': <Video className="w-4 h-4" />
    }
    return icons[type] || <FileText className="w-4 h-4" />
  }

  const getTypeColor = (type) => {
    const colors = {
      'lesson': 'bg-blue-100 text-blue-800',
      'vocabulary': 'bg-green-100 text-green-800',
      'test': 'bg-purple-100 text-purple-800',
      'user': 'bg-orange-100 text-orange-800',
      'content': 'bg-pink-100 text-pink-800'
    }
    return colors[type] || 'bg-gray-100 text-gray-800'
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

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Search Results</h1>
          
          <form onSubmit={handleSearch} className="mb-6">
            <div className="relative max-w-2xl">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for lessons, vocabulary, tests, users..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Search
              </button>
            </div>
          </form>

          {/* Filters */}
          <div className="flex flex-wrap gap-4">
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
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        )}

        {/* Search Results */}
        {!isLoading && (
          <>
            {searchResults.length > 0 ? (
              <>
                <div className="mb-4">
                  <p className="text-sm text-gray-600">
                    Found {searchResults.length} results for "{searchQuery}"
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {searchResults.map((result) => (
                    <Link
                      key={result.id}
                      to={result.url}
                      className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow p-6"
                    >
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                          {getTypeIcon(result.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(result.type)}`}>
                              {result.type}
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(result.level)}`}>
                              {result.level}
                            </span>
                          </div>
                          <h3 className="text-lg font-semibold text-gray-900 truncate">
                            {result.title}
                          </h3>
                          <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                            {result.description}
                          </p>
                          
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center space-x-1">
                              <Star className="w-4 h-4 text-yellow-400 fill-current" />
                              <span className="text-sm text-gray-700">{result.rating}</span>
                              <span className="text-xs text-gray-500">({result.reviews})</span>
                            </div>
                            {result.duration && (
                              <div className="flex items-center text-xs text-gray-500">
                                <Clock className="w-3 h-3 mr-1" />
                                {result.duration}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
                <p className="text-gray-600 mb-4">
                  Try adjusting your search terms or filters
                </p>
                <div className="space-y-2">
                  <button
                    onClick={() => setSearchQuery('')}
                    className="text-blue-600 hover:text-blue-700 text-sm"
                  >
                    Clear search
                  </button>
                  <span className="text-gray-400">•</span>
                  <Link
                    to="/dashboard"
                    className="text-blue-600 hover:text-blue-700 text-sm"
                  >
                    Browse all content
                  </Link>
                </div>
              </div>
            )}
          </>
        )}

        {/* Popular Searches */}
        {!isLoading && searchResults.length === 0 && (
          <div className="mt-12">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Popular Searches</h3>
            <div className="flex flex-wrap gap-2">
              {['B2 Grammar', 'Business English', 'Speaking Practice', 'Vocabulary Builder', 'Reading Comprehension'].map((term) => (
                <button
                  key={term}
                  onClick={() => {
                    setSearchQuery(term)
                    performSearch(term)
                  }}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default SearchResultsPage
