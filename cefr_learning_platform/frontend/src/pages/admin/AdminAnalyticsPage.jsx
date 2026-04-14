import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { BarChart3, TrendingUp, Users, DollarSign, BookOpen, Award, Calendar, Filter, Download, Eye, Clock, Target, Activity } from 'lucide-react'
import { toast } from 'react-hot-toast'

const AdminAnalyticsPage = () => {
  const [analytics, setAnalytics] = useState(null)
  const [selectedPeriod, setSelectedPeriod] = useState('30d')
  const [selectedMetric, setSelectedMetric] = useState('overview')
  const [isLoading, setIsLoading] = useState(true)

  const periods = [
    { id: '7d', name: 'Last 7 days' },
    { id: '30d', name: 'Last 30 days' },
    { id: '90d', name: 'Last 90 days' },
    { id: '1y', name: 'Last year' }
  ]
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          
  const metrics = [
    { id: 'overview', name: 'Overview' },
    { id: 'users', name: 'Users' },
    { id: 'content', name: 'Content' },
    { id: 'revenue', name: 'Revenue' },
    { id: 'engagement', name: 'Engagement' }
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
          totalUsers: 15420,
          activeUsers: 8934,
          totalRevenue: 45678.90,
          totalContent: 1234,
          averageSessionTime: 25.5,
          conversionRate: 12.5,
          churnRate: 3.2,
          userSatisfaction: 4.2
        },
        users: {
          newUsers: 234,
          returningUsers: 1234,
          userGrowth: 15.3,
          userRetention: 87.5,
          userDemographics: {
            ageGroups: {
              '18-24': 2345,
              '25-34': 4567,
              '35-44': 3456,
              '45-54': 2345,
              '55+': 2707
            },
            countries: {
              'United States': 4567,
              'United Kingdom': 2345,
              'Canada': 1234,
              'Australia': 890,
              'India': 567,
              'Other': 3817
            },
            levels: {
              'A1': 2345,
              'A2': 3456,
              'B1': 4567,
              'B2': 2345,
              'C1': 1234,
              'C2': 1473
            }
          },
          userActivity: {
            dailyActiveUsers: [234, 267, 289, 345, 312, 378, 401],
            weeklyActiveUsers: [1234, 1456, 1567, 1678, 1789, 1890, 2001],
            monthlyActiveUsers: [5678, 5890, 6123, 6345, 6567, 6789, 7012]
          }
        },
        content: {
          totalContent: 1234,
          publishedContent: 892,
          draftContent: 156,
          archivedContent: 186,
          contentByType: {
            'lessons': 456,
            'vocabulary': 234,
            'tests': 123,
            'videos': 89,
            'audio': 45,
            'images': 234,
            'documents': 87
          },
          contentByLevel: {
            'A1': 156,
            'A2': 234,
            'B1': 345,
            'B2': 234,
            'C1': 123,
            'C2': 142
          },
          contentPerformance: {
            mostViewed: [
              { title: 'B2 Grammar Essentials', views: 1234, downloads: 567 },
              { title: 'Business English Basics', views: 987, downloads: 432 },
              { title: 'Vocabulary Builder Pro', views: 876, downloads: 321 }
            ],
            topRated: [
              { title: 'Advanced Speaking Practice', rating: 4.8, reviews: 234 },
              { title: 'Business Communication', rating: 4.7, reviews: 156 },
              { title: 'Grammar Mastery', rating: 4.6, reviews: 123 }
            ]
          },
          contentEngagement: {
            averageTimeSpent: 25.5,
            completionRate: 78.5,
            interactionRate: 65.2,
            shareRate: 12.3
          }
        },
        revenue: {
          totalRevenue: 45678.90,
          monthlyRevenue: [3456.78, 3890.23, 4234.56, 4567.89, 4901.23, 5234.56, 5567.89],
          revenueBySubscription: {
            'free': 0,
            'premium': 23456.78,
            'pro': 22222.12
          },
          revenueByCountry: {
            'United States': 23456.78,
            'United Kingdom': 12345.67,
            'Canada': 6789.45,
            'Australia': 3456.78,
            'Other': 9630.22
          },
          financialMetrics: {
            averageRevenuePerUser: 2.96,
            customerLifetimeValue: 89.34,
            monthlyRecurringRevenue: 3456.78,
            annualRecurringRevenue: 41481.36
          }
        },
        engagement: {
          averageSessionDuration: 25.5,
          bounceRate: 23.5,
          pagesPerSession: 4.2,
          userEngagementScore: 78.5,
          featureUsage: {
            'lessons': 89.5,
            'vocabulary': 76.3,
            'tests': 65.2,
            'speaking': 54.1,
            'reading': 67.8,
            'writing': 43.2
          },
          timeSpentByFeature: {
            'lessons': 45.6,
            'vocabulary': 23.4,
            'tests': 12.3,
            'speaking': 8.9,
            'reading': 6.7,
            'writing': 3.1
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
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const reportData = {
        period: selectedPeriod,
        metric: selectedMetric,
        generatedAt: new Date().toISOString(),
        data: analytics
      }
      
      const dataStr = JSON.stringify(reportData, null, 2)
      const dataBlob = new Blob([dataStr], { type: 'application/json' })
      const url = URL.createObjectURL(dataBlob)
      const link = document.createElement('a')
      link.href = url
      link.download = `admin-analytics-${selectedPeriod}-${selectedMetric}.json`
      link.click()
      
      toast.success('Analytics report exported successfully!')
    } catch (error) {
      toast.error('Failed to export report')
    }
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Analytics</h1>
            <p className="text-gray-600 mt-1">Comprehensive platform analytics and insights</p>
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

        {/* Metrics Tabs */}
        <div className="bg-white rounded-xl shadow-sm mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8">
              {metrics.map((metric) => (
                <button
                  key={metric.id}
                  onClick={() => setSelectedMetric(metric.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    selectedMetric === metric.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {metric.name}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Overview Metrics */}
        {selectedMetric === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <Users className="w-8 h-8 text-blue-500" />
                  <div className="flex items-center">
                    <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                    <span className="text-sm text-green-600">+12%</span>
                  </div>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{analytics.overview.totalUsers.toLocaleString()}</div>
                <div className="text-sm text-gray-500">Total Users</div>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <Activity className="w-8 h-8 text-green-500" />
                  <div className="flex items-center">
                    <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                    <span className="text-sm text-green-600">+8%</span>
                  </div>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{analytics.overview.activeUsers.toLocaleString()}</div>
                <div className="text-sm text-gray-500">Active Users</div>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <DollarSign className="w-8 h-8 text-yellow-500" />
                  <div className="flex items-center">
                    <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                    <span className="text-sm text-green-600">+15%</span>
                  </div>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">${analytics.overview.totalRevenue.toLocaleString()}</div>
                <div className="text-sm text-gray-500">Total Revenue</div>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <BookOpen className="w-8 h-8 text-purple-500" />
                  <div className="flex items-center">
                    <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                    <span className="text-sm text-green-600">+5%</span>
                  </div>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{analytics.overview.totalContent}</div>
                <div className="text-sm text-gray-500">Total Content</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Avg Session Time</span>
                  <span className="text-sm font-medium text-green-600">+3.2min</span>
                </div>
                <div className="text-2xl font-bold text-gray-900">{analytics.overview.averageSessionTime}min</div>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Conversion Rate</span>
                  <span className="text-sm font-medium text-green-600">+2.1%</span>
                </div>
                <div className="text-2xl font-bold text-gray-900">{analytics.overview.conversionRate}%</div>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Churn Rate</span>
                  <span className="text-sm font-medium text-red-600">-0.5%</span>
                </div>
                <div className="text-2xl font-bold text-gray-900">{analytics.overview.churnRate}%</div>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">User Satisfaction</span>
                  <span className="text-sm font-medium text-green-600">+0.3</span>
                </div>
                <div className="text-2xl font-bold text-gray-900">{analytics.overview.userSatisfaction}/5</div>
              </div>
            </div>
          </div>
        )}

        {/* Users Analytics */}
        {selectedMetric === 'users' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">User Growth</h3>
                <div className="h-64 flex items-end space-x-2">
                  {analytics.users.userActivity.dailyActiveUsers.map((users, index) => (
                    <div
                      key={index}
                      className="flex-1 bg-blue-500 rounded-t"
                      style={{ height: `${(users / 401) * 100}%` }}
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
                <h3 className="text-lg font-semibold text-gray-900 mb-4">User Demographics</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Age Groups</h4>
                    {Object.entries(analytics.users.userDemographics.ageGroups).map(([age, count]) => (
                      <div key={age} className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-600">{age}</span>
                        <div className="flex items-center">
                          <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                            <div
                              className="bg-blue-500 h-2 rounded-full"
                              style={{ width: `${(count / 4567) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium">{count}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Content Analytics */}
        {selectedMetric === 'content' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Content by Type</h3>
                <div className="space-y-3">
                  {Object.entries(analytics.content.contentByType).map(([type, count]) => (
                    <div key={type} className="flex justify-between items-center">
                      <span className="capitalize text-sm text-gray-700">{type}</span>
                      <div className="flex items-center">
                        <div className="w-32 bg-gray-200 rounded-full h-2 mr-2">
                          <div
                            className="bg-green-500 h-2 rounded-full"
                            style={{ width: `${(count / 456) * 100}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium">{count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Most Viewed Content</h3>
                <div className="space-y-3">
                  {analytics.content.contentPerformance.mostViewed.map((content, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{content.title}</div>
                        <div className="text-xs text-gray-500">{content.views} views</div>
                      </div>
                      <div className="text-sm text-gray-600">{content.downloads} downloads</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Revenue Analytics */}
        {selectedMetric === 'revenue' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Revenue</h3>
                <div className="h-64 flex items-end space-x-2">
                  {analytics.revenue.monthlyRevenue.map((revenue, index) => (
                    <div
                      key={index}
                      className="flex-1 bg-green-500 rounded-t"
                      style={{ height: `${(revenue / 5567.89) * 100}%` }}
                    />
                  ))}
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>Jan</span>
                  <span>Feb</span>
                  <span>Mar</span>
                  <span>Apr</span>
                  <span>May</span>
                  <span>Jun</span>
                  <span>Jul</span>
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue by Subscription</h3>
                <div className="space-y-3">
                  {Object.entries(analytics.revenue.revenueBySubscription).map(([plan, revenue]) => (
                    <div key={plan} className="flex justify-between items-center">
                      <span className="capitalize text-sm text-gray-700">{plan}</span>
                      <div className="flex items-center">
                        <div className="w-32 bg-gray-200 rounded-full h-2 mr-2">
                          <div
                            className="bg-yellow-500 h-2 rounded-full"
                            style={{ width: `${(revenue / 23456.78) * 100}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium">${revenue.toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Engagement Analytics */}
        {selectedMetric === 'engagement' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Feature Usage</h3>
                <div className="space-y-3">
                  {Object.entries(analytics.engagement.featureUsage).map(([feature, usage]) => (
                    <div key={feature} className="flex justify-between items-center">
                      <span className="capitalize text-sm text-gray-700">{feature}</span>
                      <div className="flex items-center">
                        <div className="w-32 bg-gray-200 rounded-full h-2 mr-2">
                          <div
                            className="bg-purple-500 h-2 rounded-full"
                            style={{ width: `${usage}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium">{usage}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Engagement Metrics</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Avg Session Duration</span>
                    <span className="text-sm font-medium text-gray-900">{analytics.engagement.averageSessionDuration}min</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Bounce Rate</span>
                    <span className="text-sm font-medium text-gray-900">{analytics.engagement.bounceRate}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Pages per Session</span>
                    <span className="text-sm font-medium text-gray-900">{analytics.engagement.pagesPerSession}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Engagement Score</span>
                    <span className="text-sm font-medium text-gray-900">{analytics.engagement.userEngagementScore}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminAnalyticsPage
