import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, Clock, Target, TrendingUp, Search, Filter, FileText, Award, BarChart3, Download, Eye, ChevronLeft, ChevronRight } from 'lucide-react'
import { toast } from 'react-hot-toast'

const TestHistoryPage = () => {
  const [testHistory, setTestHistory] = useState([])
  const [userStats, setUserStats] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedLevel, setSelectedLevel] = useState('all')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedPeriod, setSelectedPeriod] = useState('all')
  const [isLoading, setIsLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(10)

  const levels = ['all', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']
  const categories = ['all', 'Grammar', 'Vocabulary', 'Reading', 'Writing', 'Listening', 'Speaking', 'Comprehensive']
  const periods = ['all', 'today', 'week', 'month', 'quarter', 'year']

  useEffect(() => {
    fetchTestHistory()
  }, [])

  useEffect(() => {
    filterHistory()
  }, [testHistory, searchTerm, selectedLevel, selectedCategory, selectedPeriod])

  const fetchTestHistory = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockStats = {
        totalTests: 45,
        averageScore: 82,
        bestScore: 98,
        totalStudyTime: 12450, // minutes
        currentStreak: 8,
        certificates: 5,
        improvementRate: 15.5 // percentage
      }

      const mockHistory = [
        {
          id: 1,
          testId: 1,
          testTitle: 'B1 Level Assessment',
          testCategory: 'Comprehensive',
          testLevel: 'B1',
          score: 85,
          passed: true,
          attempts: 1,
          timeSpent: 2845,
          dateTaken: '2024-01-15T10:30:00Z',
          certificate: true,
          improvement: 0,
          previousScore: null
        },
        {
          id: 2,
          testId: 2,
          testTitle: 'Advanced Grammar Challenge',
          testCategory: 'Grammar',
          testLevel: 'C1',
          score: 78,
          passed: false,
          attempts: 2,
          timeSpent: 3120,
          dateTaken: '2024-01-14T14:15:00Z',
          certificate: false,
          improvement: 5,
          previousScore: 73
        },
        {
          id: 3,
          testId: 3,
          testTitle: 'Business Vocabulary Test',
          testCategory: 'Vocabulary',
          testLevel: 'B2',
          score: 92,
          passed: true,
          attempts: 3,
          timeSpent: 1980,
          dateTaken: '2024-01-12T16:45:00Z',
          certificate: false,
          improvement: 12,
          previousScore: 80
        },
        {
          id: 4,
          testId: 4,
          testTitle: 'Reading Comprehension',
          testCategory: 'Reading',
          testLevel: 'A2',
          score: 88,
          passed: true,
          attempts: 1,
          timeSpent: 1560,
          dateTaken: '2024-01-10T11:20:00Z',
          certificate: false,
          improvement: 0,
          previousScore: null
        },
        {
          id: 5,
          testId: 5,
          testTitle: 'IELTS Speaking Simulator',
          testCategory: 'Speaking',
          testLevel: 'B2',
          score: 76,
          passed: true,
          attempts: 1,
          timeSpent: 2450,
          dateTaken: '2024-01-08T09:30:00Z',
          certificate: true,
          improvement: 0,
          previousScore: null
        },
        {
          id: 6,
          testId: 6,
          testTitle: 'Listening Skills Evaluation',
          testCategory: 'Listening',
          testLevel: 'B1',
          score: 81,
          passed: true,
          attempts: 3,
          timeSpent: 1890,
          dateTaken: '2024-01-05T13:15:00Z',
          certificate: false,
          improvement: 8,
          previousScore: 73
        },
        {
          id: 7,
          testId: 7,
          testTitle: 'Writing Proficiency Test',
          testCategory: 'Writing',
          testLevel: 'C1',
          score: 65,
          passed: false,
          attempts: 1,
          timeSpent: 3420,
          dateTaken: '2024-01-03T15:45:00Z',
          certificate: false,
          improvement: 0,
          previousScore: null
        },
        {
          id: 8,
          testId: 8,
          testTitle: 'A2 Level Checkpoint',
          testCategory: 'Comprehensive',
          testLevel: 'A2',
          score: 94,
          passed: true,
          attempts: 1,
          timeSpent: 1320,
          dateTaken: '2024-01-01T10:00:00Z',
          certificate: false,
          improvement: 0,
          previousScore: null
        },
        {
          id: 9,
          testId: 9,
          testTitle: 'Grammar Fundamentals',
          testCategory: 'Grammar',
          testLevel: 'A1',
          score: 96,
          passed: true,
          attempts: 1,
          timeSpent: 980,
          dateTaken: '2023-12-28T14:30:00Z',
          certificate: false,
          improvement: 0,
          previousScore: null
        },
        {
          id: 10,
          testId: 10,
          testTitle: 'Everyday Vocabulary',
          testCategory: 'Vocabulary',
          testLevel: 'A2',
          score: 87,
          passed: true,
          attempts: 2,
          timeSpent: 1450,
          dateTaken: '2023-12-25T11:20:00Z',
          certificate: false,
          improvement: 3,
          previousScore: 84
        }
      ]
      
      setUserStats(mockStats)
      setTestHistory(mockHistory)
    } catch (error) {
      toast.error('Failed to load test history')
    } finally {
      setIsLoading(false)
    }
  }

  const filterHistory = () => {
    let filtered = testHistory

    if (searchTerm) {
      filtered = filtered.filter(test =>
        test.testTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        test.testCategory.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedLevel !== 'all') {
      filtered = filtered.filter(test => test.testLevel === selectedLevel)
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(test => test.testCategory === selectedCategory)
    }

    if (selectedPeriod !== 'all') {
      const now = new Date()
      const filterDate = new Date()
      
      switch (selectedPeriod) {
        case 'today':
          filterDate.setHours(0, 0, 0, 0)
          break
        case 'week':
          filterDate.setDate(now.getDate() - 7)
          break
        case 'month':
          filterDate.setMonth(now.getMonth() - 1)
          break
        case 'quarter':
          filterDate.setMonth(now.getMonth() - 3)
          break
        case 'year':
          filterDate.setFullYear(now.getFullYear() - 1)
          break
      }
      
      filtered = filtered.filter(test => new Date(test.dateTaken) >= filterDate)
    }

    return filtered
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    if (hours > 0) {
      return `${hours}h ${mins}m`
    }
    return `${mins}m`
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

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-600'
    if (score >= 80) return 'text-blue-600'
    if (score >= 70) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getImprovementColor = (improvement) => {
    if (improvement > 0) return 'text-green-600'
    if (improvement < 0) return 'text-red-600'
    return 'text-gray-600'
  }

  const filteredHistory = filterHistory()
  const totalPages = Math.ceil(filteredHistory.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentItems = filteredHistory.slice(startIndex, endIndex)

  const downloadReport = () => {
    // Simulate report download
    toast.success('Test history report downloaded successfully!')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Test History</h1>
              <p className="text-gray-600 mt-1">Track your progress and improvement over time</p>
            </div>
            <button
              onClick={downloadReport}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Download className="w-4 h-4 mr-2" />
              Download Report
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Total Tests</p>
                  <p className="text-2xl font-bold">{userStats.totalTests}</p>
                </div>
                <FileText className="w-8 h-8 text-blue-200" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Average Score</p>
                  <p className="text-2xl font-bold">{userStats.averageScore}%</p>
                </div>
                <Target className="w-8 h-8 text-green-200" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm">Best Score</p>
                  <p className="text-2xl font-bold">{userStats.bestScore}%</p>
                </div>
                <Award className="w-8 h-8 text-orange-200" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm">Improvement</p>
                  <p className="text-2xl font-bold">+{userStats.improvementRate}%</p>
                </div>
              </div>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-wrap gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search tests..."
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
            
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Period:</span>
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {periods.map(period => (
                  <option key={period} value={period}>
                    {period.charAt(0).toUpperCase() + period.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* History Table */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Test</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Level</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Score</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Attempts</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Improvement</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {currentItems.map((test) => (
                  <tr key={test.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium text-gray-900">{test.testTitle}</div>
                        <div className="text-sm text-gray-500">{test.testCategory}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(test.testLevel)}`}>
                        {test.testLevel}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <span className={`font-bold ${getScoreColor(test.score)}`}>{test.score}%</span>
                        {test.improvement !== 0 && (
                          <span className={`ml-2 text-xs ${getImprovementColor(test.improvement)}`}>
                            {test.improvement > 0 ? '+' : ''}{test.improvement}%
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        test.passed ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {test.passed ? 'Passed' : 'Failed'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{test.attempts}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{formatTime(test.timeSpent)}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{formatDate(test.dateTaken)}</td>
                    <td className="px-6 py-4">
                      {test.improvement !== 0 && (
                        <span className={`text-sm font-medium ${getImprovementColor(test.improvement)}`}>
                          {test.improvement > 0 ? '+' : ''}{test.improvement}%
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <Link
                          to={`/tests/results/${test.testId}`}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        {test.certificate && (
                          <button
                            onClick={() => toast.info('Certificate download feature coming soon!')}
                            className="text-green-600 hover:text-green-800"
                          >
                            <Award className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="bg-white px-4 py-3 border-t">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-700">
                  Showing {startIndex + 1} to {Math.min(endIndex, filteredHistory.length)} of {filteredHistory.length} results
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="px-3 py-1 text-sm text-gray-700">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {filteredHistory.length === 0 && (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No test history found</h3>
            <p className="text-gray-600">Take some tests to see your history here</p>
            <Link
              to="/tests"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 mt-4"
            >
              Take a Test
            </Link>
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
            to="/tests/analytics"
            className="w-14 h-14 bg-green-600 text-white rounded-full shadow-lg hover:bg-green-700 flex items-center justify-center"
          >
            <TrendingUp className="w-6 h-6" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default TestHistoryPage
