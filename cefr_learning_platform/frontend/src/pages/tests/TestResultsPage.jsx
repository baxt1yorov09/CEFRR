import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Award, Calendar, Download, Share2, Target, CheckCircle, XCircle, Clock, TrendingUp, BarChart3, RotateCcw } from 'lucide-react'
import { toast } from 'react-hot-toast'

const TestResultsPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const [testResult, setTestResult] = useState(null)
  const [test, setTest] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchTestResults()
  }, [id])

  const fetchTestResults = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockTestResult = {
        id: parseInt(id) || 1,
        testId: 1,
        score: 85,
        correct: 17,
        total: 20,
        passed: true,
        timeSpent: 2845, // seconds
        attempts: 1,
        dateTaken: '2024-01-15T10:30:00Z',
        categoryScores: {
          grammar: { correct: 4, total: 5, percentage: 80 },
          vocabulary: { correct: 3, total: 4, percentage: 75 },
          reading: { correct: 5, total: 5, percentage: 100 },
          listening: { correct: 3, total: 4, percentage: 75 },
          writing: { correct: 2, total: 2, percentage: 100 }
        },
        answers: [
          { questionId: 1, selected: 1, correct: 1, timeSpent: 45 },
          { questionId: 2, selected: 1, correct: 1, timeSpent: 32 },
          { questionId: 3, selected: 1, correct: 1, timeSpent: 78 },
          { questionId: 4, selected: 2, correct: 2, timeSpent: 65 },
          { questionId: 5, selected: 0, correct: 0, timeSpent: 23 }
        ],
        recommendations: [
          {
            skill: 'Grammar',
            score: 80,
            recommendation: 'Focus on complex sentence structures and conditional clauses',
            suggestedTests: [2, 7]
          },
          {
            skill: 'Vocabulary',
            score: 75,
            recommendation: 'Practice advanced vocabulary and idiomatic expressions',
            suggestedTests: [3, 8]
          }
        ]
      }

      const mockTest = {
        id: 1,
        title: 'B1 Level Assessment',
        description: 'Comprehensive test covering grammar, vocabulary, reading, and listening skills for B1 level.',
        level: 'B1',
        category: 'Comprehensive',
        duration: 60,
        passingScore: 70,
        certificate: true
      }
      
      setTestResult(mockTestResult)
      setTest(mockTest)
    } catch (error) {
      toast.error('Failed to load test results')
    } finally {
      setIsLoading(false)
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-600'
    if (score >= 80) return 'text-blue-600'
    if (score >= 70) return 'text-yellow-600'
    return 'text-red-600'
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

  const downloadCertificate = () => {
    // Simulate certificate download
    toast.success('Certificate downloaded successfully!')
  }

  const shareResults = () => {
    // Simulate sharing functionality
    if (navigator.share) {
      navigator.share({
        title: `I scored ${testResult.score}% on ${test.title}!`,
        text: `Just completed the ${test.title} test and scored ${testResult.score}%. ${testResult.passed ? 'I passed!' : 'Need more practice!'}`,
        url: window.location.href
      })
    } else {
      toast.info('Share link copied to clipboard!')
    }
  }

  const retakeTest = () => {
    navigate(`/tests/take/${test.id}`)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!testResult || !test) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Test results not found</h2>
          <button
            onClick={() => navigate('/tests')}
            className="text-blue-600 hover:text-blue-700"
          >
            ← Back to Tests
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
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/tests')}
                className="flex items-center text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="w-4 h-4 mr-1" />
                Back to Tests
              </button>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(test.level)}`}>
                  {test.level}
                </span>
                <span className="text-sm text-gray-500">{test.category}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Results Summary */}
          <div className="lg:col-span-2 space-y-6">
            {/* Score Card */}
            <div className="bg-white rounded-xl shadow-sm p-8">
              <div className="text-center space-y-6">
                <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto ${
                  testResult.passed ? 'bg-green-100' : 'bg-red-100'
                }`}>
                  <Award className={`w-12 h-12 ${testResult.passed ? 'text-green-600' : 'text-red-600'}`} />
                </div>
                
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {testResult.passed ? 'Congratulations!' : 'Test Completed'}
                  </h1>
                  <p className="text-lg text-gray-600 mb-4">
                    You scored <span className={`font-bold ${getScoreColor(testResult.score)}`}>{testResult.score}%</span> on {test.title}
                  </p>
                  {testResult.passed && (
                    <p className="text-green-600 font-medium">You passed the test!</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                  <div className="text-center p-6 bg-blue-50 rounded-lg">
                    <div className="text-3xl font-bold text-blue-600 mb-2">
                      {testResult.correct}/{testResult.total}
                    </div>
                    <div className="text-sm font-medium text-gray-900">Correct Answers</div>
                  </div>
                  <div className="text-center p-6 bg-green-50 rounded-lg">
                    <div className="text-3xl font-bold text-green-600 mb-2">
                      {formatTime(testResult.timeSpent)}
                    </div>
                    <div className="text-sm font-medium text-gray-900">Time Spent</div>
                  </div>
                  <div className="text-center p-6 bg-purple-50 rounded-lg">
                    <div className="text-3xl font-bold text-purple-600 mb-2">
                      {test.passingScore}%
                    </div>
                    <div className="text-sm font-medium text-gray-900">Passing Score</div>
                  </div>
                </div>

                <div className="flex justify-center space-x-4">
                  <button
                    onClick={downloadCertificate}
                    disabled={!testResult.passed || !test.certificate}
                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Certificate
                  </button>
                  <button
                    onClick={shareResults}
                    className="inline-flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </button>
                  <button
                    onClick={retakeTest}
                    className="inline-flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Retake
                  </button>
                </div>
              </div>
            </div>

            {/* Category Performance */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Performance by Category</h2>
              <div className="space-y-4">
                {Object.entries(testResult.categoryScores).map(([category, scores]) => (
                  <div key={category}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-gray-900 capitalize">{category}</span>
                      <span className="text-sm text-gray-600">
                        {scores.correct}/{scores.total} ({scores.percentage}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className={`h-3 rounded-full transition-all ${
                          scores.percentage >= 90 ? 'bg-green-500' :
                          scores.percentage >= 80 ? 'bg-blue-500' :
                          scores.percentage >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${scores.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendations */}
            {testResult.recommendations && testResult.recommendations.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Recommendations</h2>
                <div className="space-y-4">
                  {testResult.recommendations.map((rec, index) => (
                    <div key={index} className="border-l-4 border-blue-500 pl-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900 capitalize">{rec.skill}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          rec.score >= 90 ? 'bg-green-100 text-green-800' :
                          rec.score >= 80 ? 'bg-blue-100 text-blue-800' :
                          rec.score >= 70 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {rec.score}%
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm">{rec.recommendation}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Test Info */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Test Information</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Test:</span>
                  <span className="text-gray-900 font-medium">{test.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Level:</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(test.level)}`}>
                    {test.level}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Category:</span>
                  <span className="text-gray-900">{test.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Duration:</span>
                  <span className="text-gray-900">{test.duration} minutes</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Attempts:</span>
                  <span className="text-gray-900">{testResult.attempts}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="text-gray-900">{formatDate(testResult.dateTaken)}</span>
                </div>
              </div>
            </div>

            {/* Score History */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Score History</h3>
              <div className="space-y-3">
                {/* Mock previous attempts */}
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="text-sm font-medium text-gray-900">Attempt 1</div>
                    <div className="text-xs text-gray-500">Current</div>
                  </div>
                  <div className="text-right">
                    <div className={`font-bold ${getScoreColor(testResult.score)}`}>{testResult.score}%</div>
                    <div className="text-xs text-gray-500">{formatDate(testResult.dateTaken)}</div>
                  </div>
                </div>
                
                {/* Show improvement if there were previous attempts */}
                {testResult.attempts > 1 && (
                  <div className="text-center text-sm text-gray-500 py-4">
                    <p>Previous attempts would show improvement over time</p>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                  <Target className="w-4 h-4 mr-2" />
                  Study Recommendations
                </button>
                <button className="w-full flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  View Analytics
                </button>
                <button className="w-full flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Next Test
                </button>
              </div>
            </div>

            {/* Achievement Badge */}
            {testResult.passed && (
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-6">
                <div className="text-center">
                  <Award className="w-12 h-12 text-green-600 mx-auto mb-3" />
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Achievement Unlocked!</h3>
                  <p className="text-sm text-gray-700">
                    You've successfully passed the {test.title} test
                  </p>
                  <div className="mt-4">
                    <div className="inline-flex items-center px-3 py-1 bg-green-600 text-white rounded-full text-sm font-medium">
                      {test.level} Certified
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TestResultsPage
