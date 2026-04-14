import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { PenTool, Clock, Target, TrendingUp, Search, Filter, FileText, Award, BarChart3, Edit3 } from 'lucide-react'
import { toast } from 'react-hot-toast'

const WritingPage = () => {
  const [writingExercises, setWritingExercises] = useState([])
  const [userStats, setUserStats] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedLevel, setSelectedLevel] = useState('all')
  const [selectedType, setSelectedType] = useState('all')
  const [isLoading, setIsLoading] = useState(true)

  const levels = ['all', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']
  const types = ['all', 'Essay', 'Email', 'Report', 'Creative', 'Business', 'Academic']

  useEffect(() => {
    fetchWritingData()
  }, [])

  useEffect(() => {
    filterWritingExercises()
  }, [writingExercises, searchTerm, selectedLevel, selectedType])

  const fetchWritingData = async () => {
    setIsLoading(true)
    try {
      const token = localStorage.getItem('access_token')
      const headers = {
        'Content-Type': 'application/json'
      }
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`
      }

      // Fetch writing prompts
      const promptsResponse = await fetch('/api/v1/writing/prompts/', {
        headers
      })
      
      let exercisesData = []
      
      if (promptsResponse.ok) {
        const promptsData = await promptsResponse.json()
        
        // Handle paginated response
        let promptArray = []
        if (Array.isArray(promptsData)) {
          promptArray = promptsData
        } else if (promptsData && Array.isArray(promptsData.results)) {
          promptArray = promptsData.results
        } else {
          console.warn('Unexpected prompts data format:', promptsData)
          promptArray = []
        }
        
        exercisesData = promptArray.map(prompt => ({
          id: prompt.id,
          title: prompt.title,
          description: prompt.description,
          level: prompt.level,
          type: prompt.type_display || prompt.prompt_type,
          wordCount: prompt.min_words,
          timeLimit: prompt.time_limit_minutes,
          difficulty: prompt.level === 'A1' || prompt.level === 'A2' ? 'Beginner' : 
                     prompt.level === 'B1' || prompt.level === 'B2' ? 'Intermediate' : 
                     prompt.level === 'C1' ? 'Advanced' : 'Expert',
          isCompleted: false,
          progress: 0,
          score: prompt.average_score || 0,
          isFeatured: prompt.is_featured,
          instructions: prompt.instructions,
          exampleText: prompt.example_text
        }))
      }

      // Fetch user stats (if authenticated)
      let statsData = {
        totalExercises: exercisesData.length,
        completedExercises: 0,
        writingTime: 0,
        averageScore: 0,
        currentStreak: 0,
        wordsWritten: 0
      }
      
      if (token) {
        try {
          const statsResponse = await fetch('/api/v1/writing/stats/', {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          })
          
          if (statsResponse.ok) {
            const stats = await statsResponse.json()
            statsData = {
              totalExercises: stats.total_prompts || exercisesData.length,
              completedExercises: stats.completed_exercises || 0,
              writingTime: stats.total_writing_time || 0,
              averageScore: Math.round(stats.average_score || 0),
              currentStreak: stats.current_streak || 0,
              wordsWritten: stats.total_words_written || 0
            }
          }
        } catch (statsError) {
          console.log('Stats endpoint failed, using defaults')
        }
      }

      setUserStats(statsData)
      setWritingExercises(exercisesData)
    } catch (error) {
      console.error('Error fetching writing data:', error)
      toast.error('Failed to load writing exercises')
    } finally {
      setIsLoading(false)
    }
  }

  const filterWritingExercises = () => {
    let filtered = writingExercises

    if (searchTerm) {
      filtered = filtered.filter(exercise =>
        exercise.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exercise.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedLevel !== 'all') {
      filtered = filtered.filter(exercise => exercise.level === selectedLevel)
    }

    if (selectedType !== 'all') {
      filtered = filtered.filter(exercise => exercise.type === selectedType)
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

  const filteredExercises = filterWritingExercises()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Writing Practice</h1>
              <p className="text-gray-600 mt-1">Improve your writing skills with structured exercises</p>
            </div>
            <Link
              to="/writing/compose"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Edit3 className="w-4 h-4 mr-2" />
              Start Writing
            </Link>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Exercises Completed</p>
                  <p className="text-2xl font-bold">{userStats.completedExercises}</p>
                </div>
                <FileText className="w-8 h-8 text-blue-200" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Words Written</p>
                  <p className="text-2xl font-bold">{(userStats.wordsWritten / 1000).toFixed(1)}k</p>
                </div>
                <PenTool className="w-8 h-8 text-green-200" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm">Average Score</p>
                  <p className="text-2xl font-bold">{userStats.averageScore}%</p>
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
                placeholder="Search exercises..."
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
              <h2 className="text-3xl font-bold mb-4">Enhance Your Writing Skills</h2>
              <p className="text-blue-100 mb-6">
                Practice different writing styles from essays to business emails. 
                Get instant AI feedback on grammar, vocabulary, and structure.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/writing/compose"
                  className="inline-flex items-center px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 font-medium"
                >
                  <Edit3 className="w-5 h-5 mr-2" />
                  Free Writing
                </Link>
                <Link
                  to="/writing/essay"
                  className="inline-flex items-center px-6 py-3 bg-blue-700 text-white rounded-lg hover:bg-blue-800 font-medium"
                >
                  <FileText className="w-5 h-5 mr-2" />
                  Essay Practice
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
                <PenTool className="w-8 h-8 mb-2" />
                <h3 className="font-semibold mb-1">AI Feedback</h3>
                <p className="text-sm text-blue-100">Instant writing analysis</p>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
                <Target className="w-8 h-8 mb-2" />
                <h3 className="font-semibold mb-1">Skill Tracking</h3>
                <p className="text-sm text-blue-100">Monitor your progress</p>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
                <Award className="w-8 h-8 mb-2" />
                <h3 className="font-semibold mb-1">Variety of Topics</h3>
                <p className="text-sm text-blue-100">Diverse writing prompts</p>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
                <TrendingUp className="w-8 h-8 mb-2" />
                <h3 className="font-semibold mb-1">Progress Reports</h3>
                <p className="text-sm text-blue-100">Detailed performance insights</p>
              </div>
            </div>
          </div>
        </div>

        {/* Writing Exercises Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExercises.map((exercise) => (
            <div
              key={exercise.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden"
            >
              {/* Exercise Header */}
              <div className="relative h-48 bg-gradient-to-br from-blue-400 to-purple-500">
                <div className="absolute inset-0 flex items-center justify-center">
                  <PenTool className="w-16 h-16 text-white opacity-50" />
                </div>
                
                <div className="absolute top-4 left-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(exercise.level)}`}>
                    {exercise.level}
                  </span>
                </div>
                
                <div className="absolute top-4 right-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(exercise.difficulty)}`}>
                    {exercise.difficulty}
                  </span>
                </div>

                {/* Progress Bar */}
                {exercise.progress > 0 && (
                  <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50">
                    <div className="h-2 bg-green-500" style={{ width: `${exercise.progress}%` }} />
                  </div>
                )}
              </div>

              {/* Exercise Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-gray-500">{exercise.type}</span>
                  {exercise.isCompleted && (
                    <Award className="w-5 h-5 text-green-500" />
                  )}
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                  {exercise.title}
                </h3>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {exercise.description}
                </p>

                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div>
                    <span className="text-gray-500">Words:</span>
                    <span className="ml-2 font-medium text-gray-900">{exercise.wordCount}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Time:</span>
                    <span className="ml-2 font-medium text-gray-900">{exercise.timeLimit} min</span>
                  </div>
                </div>

                <div className="text-sm text-gray-500 mb-4">
                  Topic: {exercise.topic}
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    {exercise.progress === 100 ? (
                      <span className="text-green-600 font-medium">
                        Score: {exercise.score}%
                      </span>
                    ) : exercise.progress > 0 ? (
                      <span className="text-blue-600 font-medium">{exercise.progress}% complete</span>
                    ) : (
                      <span className="text-gray-500">Not started</span>
                    )}
                  </div>
                  
                  <Link
                    to={`/writing/exercise/${exercise.id}`}
                    className={`inline-flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      exercise.isCompleted
                        ? 'bg-green-100 text-green-700 hover:bg-green-200'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {exercise.isCompleted ? (
                      'Review'
                    ) : exercise.progress > 0 ? (
                      'Continue'
                    ) : (
                      'Start'
                    )}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredExercises.length === 0 && (
          <div className="text-center py-12">
            <PenTool className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No writing exercises found</h3>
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
            to="/writing/compose"
            className="w-14 h-14 bg-green-600 text-white rounded-full shadow-lg hover:bg-green-700 flex items-center justify-center"
          >
            <Edit3 className="w-6 h-6" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default WritingPage
