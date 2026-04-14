import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { TrendingUp, TrendingDown, BarChart3, LineChart, PieChart, Calendar, Clock, Target, Award, BookOpen, Users, Filter, Download } from 'lucide-react'
import { toast } from 'react-hot-toast'

const AnalyticsPage = () => {
  const [analytics, setAnalytics] = useState(null)
  const [selectedPeriod, setSelectedPeriod] = useState('30d')
  const [selectedMetric, setSelectedMetric] = useState('all')
  const [isLoading, setIsLoading] = useState(true)

  const periods = [
    { id: '7d', name: 'Last 7 days' },
    { id: '30d', name: 'Last 30 days' },
    { id: '90d', name: 'Last 90 days' },
    { id: '1y', name: 'Last year' },
    { id: 'all', name: 'All time' }
  ]

  const metrics = [
    { id: 'all', name: 'All Metrics' },
    { id: 'progress', name: 'Progress' },
    { id: 'engagement', name: 'Engagement' },
    { id: 'performance', name: 'Performance' }
  ]

  useEffect(() => {
    fetchAnalyticsData()
  }, [selectedPeriod])

  const fetchAnalyticsData = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockAnalytics = {
        overview: {
          totalStudyTime: 156,
          lessonsCompleted: 45,
          vocabularyMastered: 234,
          testAverage: 76,
          currentStreak: 12,
          longestStreak: 23,
          xpEarned: 3450,
          level: 'B2'
        },
        progress: {
          dailyStudyTime: [2.5, 3.2, 1.8, 4.1, 2.9, 3.5, 2.2],
          weeklyProgress: [85, 92, 78, 95, 88, 91, 87],
          skillProgress: {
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
            nextLevel: 'C1'
          }
        },
        engagement: {
          loginFrequency: [1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1],
          sessionDuration: [25, 30, 15, 45, 20, 35, 28, 18, 40, 22, 33, 27, 19, 38],
          featureUsage: {
            lessons: 45,
            vocabulary: 67,
            tests: 23,
            speaking: 34,
            reading: 28,
            writing: 19
          },
          timeOfDay: {
            morning: 35,
            afternoon: 25,
            evening: 40
          }
        },
        performance: {
          testScores: [78, 82, 75, 88, 91, 85, 79, 83, 87, 92],
          completionRates: {
            lessons: 92,
            tests: 88,
            exercises: 85
          },
          improvementRate: 15.3,
          strengthAreas: ['Reading', 'Vocabulary', 'Grammar'],
          weakAreas: ['Speaking', 'Writing']
        },
        detailedStats: {
          studyTimeByCategory: {
            grammar: 45,
            vocabulary: 38,
            speaking: 28,
            listening: 22,
            reading: 15,
            writing: 8
          },
          weeklyGoals: {
            week1: { goal: 30, achieved: 32 },
            week2: { goal: 30, achieved: 28 },
            week3: { goal: 30, achieved: 35 },
            week4: { goal: 30, achieved: 31 }
          },
          achievements: {
            earned: 12,
            total: 45,
            recent: ['Weekend Warrior', 'Vocabulary Master', '7-Day Streak']
          }
        }
      }
      
      setAnalytics(mockAnalytics)
    } catch (error) {
      toast.error('Failed to load analytics data')
    } finally {
      setIsLoading(false)
    }
  }

  const handleExportReport = async () => {
    try {
      // Simulate report generation
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const reportData = {
        period: selectedPeriod,
        generatedAt: new Date().toISOString(),
        data: analytics
      }
      
      const dataStr = JSON.stringify(reportData, null, 2)
      const dataBlob = new Blob([dataStr], { type: 'application/json' })
      const url = URL.createObjectURL(dataBlob)
      const link = document.createElement('a')
      link.href = url
      link.download = `learning-analytics-${selectedPeriod}.json`
      link.click()
      
      toast.success('Analytics report exported successfully!')
    } catch (error) {
      toast.error('Failed to export report')
    }
  }

  const getTrendIcon = (value, isPositiveGood = true) => {
    if (value > 0) {
      return isPositiveGood ? (
        <TrendingUp className="w-4 h-4 text-green-500" />
      ) : (
        <TrendingUp className="w-4 h-4 text-red-500" />
      )
    } else if (value < 0) {
      return isPositiveGood ? (
        <TrendingDown className="w-4 h-4 text-red-500" />
      ) : (
        <TrendingDown className="w-4 h-4 text-green-500" />
      )
    }
    return <div className="w-4 h-4" />
  }

  const getProgressColor = (value) => {
    if (value >= 80) return 'bg-green-500'
    if (value >= 60) return 'bg-yellow-500'
    if (value >= 40) return 'bg-orange-500'
    return 'bg-red-500'
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!analytics) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Analytics not available</h2>
          <button
            onClick={() => navigate('/dashboard')}
            className="text-blue-600 hover:text-blue-700"
          >
            ← Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
            <p className="text-gray-600 mt-1">Track your learning progress and performance</p>
          </div>
          <div className="flex items-center space-x-4">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {periods.map(period => (
                <option key={period.id} value={period.id}>
                  {period.name}
                </option>
              ))}
            </select>
            <button
              onClick={handleExportReport}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center"
            >
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </button>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <Clock className="w-8 h-8 text-blue-500" />
              <div className="flex items-center">
                {getTrendIcon(12)}
                <span className="text-sm text-green-600 ml-1">+12%</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{analytics.overview.totalStudyTime}h</div>
            <div className="text-sm text-gray-500">Total Study Time</div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <BookOpen className="w-8 h-8 text-green-500" />
              <div className="flex items-center">
                {getTrendIcon(8)}
                <span className="text-sm text-green-600 ml-1">+8%</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{analytics.overview.lessonsCompleted}</div>
            <div className="text-sm text-gray-500">Lessons Completed</div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <Target className="w-8 h-8 text-purple-500" />
              <div className="flex items-center">
                {getTrendIcon(15)}
                <span className="text-sm text-green-600 ml-1">+15%</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{analytics.overview.vocabularyMastered}</div>
            <div className="text-sm text-gray-500">Words Mastered</div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <Award className="w-8 h-8 text-orange-500" />
              <div className="flex items-center">
                {getTrendIcon(5)}
                <span className="text-sm text-green-600 ml-1">+5%</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{analytics.overview.testAverage}%</div>
            <div className="text-sm text-gray-500">Test Average</div>
          </div>
        </div>

        {/* Progress Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Daily Study Time</h3>
            <div className="h-64 flex items-end space-x-2">
              {analytics.progress.dailyStudyTime.map((time, index) => (
                <div
                  key={index}
                  className="flex-1 bg-blue-500 rounded-t"
                  style={{ height: `${(time / 5) * 100}%` }}
                />
              ))}
            </div>
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Skill Progress</h3>
            <div className="space-y-4">
              {Object.entries(analytics.progress.skillProgress).map(([skill, progress]) => (
                <div key={skill}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="capitalize">{skill}</span>
                    <span className="font-medium">{progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${getProgressColor(progress)}`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Engagement Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Feature Usage</h3>
            <div className="space-y-3">
              {Object.entries(analytics.engagement.featureUsage).map(([feature, count]) => (
                <div key={feature} className="flex justify-between items-center">
                  <span className="capitalize text-sm text-gray-700">{feature}</span>
                  <div className="flex items-center">
                    <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${(count / 67) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium">{count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Time of Day</h3>
            <div className="space-y-4">
              {Object.entries(analytics.engagement.timeOfDay).map(([time, percentage]) => (
                <div key={time} className="flex justify-between items-center">
                  <span className="capitalize text-sm text-gray-700">{time}</span>
                  <div className="flex items-center">
                    <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium">{percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Completion Rates</h3>
            <div className="space-y-4">
              {Object.entries(analytics.performance.completionRates).map(([type, rate]) => (
                <div key={type} className="flex justify-between items-center">
                  <span className="capitalize text-sm text-gray-700">{type}</span>
                  <div className="flex items-center">
                    <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                      <div
                        className="bg-purple-500 h-2 rounded-full"
                        style={{ width: `${rate}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium">{rate}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Performance Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Test Performance</h3>
            <div className="h-64 flex items-end space-x-2">
              {analytics.performance.testScores.map((score, index) => (
                <div
                  key={index}
                  className="flex-1 bg-green-500 rounded-t"
                  style={{ height: `${(score / 100) * 100}%` }}
                />
              ))}
            </div>
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>Test 1</span>
              <span>Test 5</span>
              <span>Test 10</span>
            </div>
            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-blue-900">Improvement Rate</span>
                <span className="text-lg font-bold text-blue-900">+{analytics.performance.improvementRate}%</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Level Progress</h3>
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-700">Current: {analytics.overview.level}</span>
                <span className="text-gray-700">Target: {analytics.progress.levelProgress.nextLevel}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-4 rounded-full"
                  style={{ width: `${analytics.progress.levelProgress.current}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>{analytics.progress.levelProgress.current}%</span>
                <span>{analytics.progress.levelProgress.target}%</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="text-sm font-medium text-green-900">Strength Areas</div>
                <div className="mt-2 space-y-1">
                  {analytics.performance.strengthAreas.map((area, index) => (
                    <div key={index} className="text-xs text-green-700">• {area}</div>
                  ))}
                </div>
              </div>
              
              <div className="p-3 bg-orange-50 rounded-lg">
                <div className="text-sm font-medium text-orange-900">Areas to Improve</div>
                <div className="mt-2 space-y-1">
                  {analytics.performance.weakAreas.map((area, index) => (
                    <div key={index} className="text-xs text-orange-700">• {area}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Weekly Goals */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Goals</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {Object.entries(analytics.detailedStats.weeklyGoals).map(([week, data]) => (
              <div key={week} className="p-4 border rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-900 capitalize">{week}</span>
                  <span className={`text-sm font-medium ${
                    data.achieved >= data.goal ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {data.achieved}/{data.goal} min
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      data.achieved >= data.goal ? 'bg-green-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${Math.min((data.achieved / data.goal) * 100, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Achievements</h3>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <Award className="w-5 h-5 text-yellow-500" />
              <span className="text-sm text-gray-700">
                {analytics.detailedStats.achievements.earned} of {analytics.detailedStats.achievements.total} achievements earned
              </span>
            </div>
            <Link
              to="/achievements"
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              View All →
            </Link>
          </div>
          <div className="flex space-x-2">
            {analytics.detailedStats.achievements.recent.map((achievement, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-yellow-100 text-yellow-800 text-sm rounded-full"
              >
                {achievement}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AnalyticsPage
