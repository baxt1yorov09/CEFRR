import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  TrendingUp, 
  DollarSign, 
  Activity, 
  Eye, 
  Calendar,
  Clock,
  AlertCircle,
  CheckCircle,
  XCircle,
  BarChart3,
  PieChart,
  Download,
  RefreshCw,
  Filter,
  Search,
  MoreVertical,
  ArrowUp,
  ArrowDown,
  Target,
  Zap,
  BookOpen,
  Award,
  MessageCircle,
  Globe,
  Smartphone,
  Monitor
} from 'lucide-react';

import { TopNavbar, Sidebar } from '../../components/ui/Navigation';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { Avatar } from '../../components/ui/Avatar';
import { Tabs } from '../../components/ui/Navigation';
import { ProgressBar, CircularProgress } from '../../components/ui/Progress';

const AdminDashboardPage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('admin');
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedPeriod, setSelectedPeriod] = useState('7d');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const [dashboardStats, setDashboardStats] = useState({
    totalUsers: 15420,
    activeUsers: 8934,
    newUsers: 234,
    totalRevenue: 45678,
    monthlyRevenue: 12345,
    conversionRate: 12.5,
    avgSessionTime: 25,
    completionRate: 78,
    supportTickets: 23,
    pendingTickets: 8,
    resolvedTickets: 156,
    totalLessons: 1250,
    completedLessons: 8900,
    totalTests: 3400,
    passedTests: 2890
  });

  const [userGrowth, setUserGrowth] = useState([
    { date: '2024-01-14', users: 14800, newUsers: 45 },
    { date: '2024-01-15', users: 14950, newUsers: 52 },
    { date: '2024-01-16', users: 15100, newUsers: 38 },
    { date: '2024-01-17', users: 15250, newUsers: 61 },
    { date: '2024-01-18', users: 15350, newUsers: 43 },
    { date: '2024-01-19', users: 15400, newUsers: 67 },
    { date: '2024-01-20', users: 15420, newUsers: 20 }
  ]);

  const [revenueData, setRevenueData] = useState([
    { date: '2024-01-14', revenue: 1200, subscriptions: 890 },
    { date: '2024-01-15', revenue: 1450, subscriptions: 1020 },
    { date: '2024-01-16', revenue: 1680, subscriptions: 1150 },
    { date: '2024-01-17', revenue: 1320, subscriptions: 980 },
    { date: '2024-01-18', revenue: 1890, subscriptions: 1340 },
    { date: '2024-01-19', revenue: 2100, subscriptions: 1450 },
    { date: '2024-01-20', revenue: 1756, subscriptions: 1234 }
  ]);

  const [topCourses, setTopCourses] = useState([
    { id: 1, title: 'Complete English Course', students: 5234, completion: 75, revenue: 52345 },
    { id: 2, title: 'IELTS Preparation', students: 2341, completion: 82, revenue: 35123 },
    { id: 3, title: 'Business English', students: 1234, completion: 68, revenue: 14808 },
    { id: 4, title: 'Grammar Master', students: 892, completion: 91, revenue: 8920 }
  ]);

  const [recentActivity, setRecentActivity] = useState([
    {
      id: 1,
      type: 'user',
      title: 'New user registration',
      description: 'Sarah Chen joined 2 hours ago',
      timestamp: '2 hours ago',
      icon: Users,
      color: 'blue'
    },
    {
      id: 2,
      type: 'revenue',
      title: 'New subscription',
      description: 'John Doe upgraded to Premium',
      timestamp: '3 hours ago',
      icon: DollarSign,
      color: 'green'
    },
    {
      id: 3,
      type: 'support',
      title: 'Support ticket created',
      description: 'Login issue from Mike Johnson',
      timestamp: '5 hours ago',
      icon: MessageCircle,
      color: 'orange'
    },
    {
      id: 4,
      type: 'achievement',
      title: 'Milestone reached',
      description: 'Platform reached 15K users',
      timestamp: '1 day ago',
      icon: Award,
      color: 'purple'
    }
  ]);

  const [systemAlerts, setSystemAlerts] = useState([
    {
      id: 1,
      type: 'warning',
      title: 'High server load',
      description: 'CPU usage at 85% - consider scaling',
      timestamp: '10 minutes ago',
      priority: 'medium'
    },
    {
      id: 2,
      type: 'error',
      title: 'Payment gateway issue',
      description: 'Stripe API experiencing delays',
      timestamp: '1 hour ago',
      priority: 'high'
    },
    {
      id: 3,
      type: 'info',
      title: 'Scheduled maintenance',
      description: 'System update planned for tonight 2AM EST',
      timestamp: '3 hours ago',
      priority: 'low'
    }
  ]);

  const [userAnalytics, setUserAnalytics] = useState({
    byLevel: {
      'A1': 2340,
      'A2': 3456,
      'B1': 4567,
      'B2': 3234,
      'C1': 1234,
      'C2': 589
    },
    byCountry: {
      'United States': 4567,
      'United Kingdom': 2345,
      'Canada': 1234,
      'Australia': 890,
      'Germany': 678,
      'France': 567,
      'Spain': 445,
      'Other': 4694
    },
    byDevice: {
      'Desktop': 8234,
      'Mobile': 5678,
      'Tablet': 1508
    },
    byPlan: {
      'Free': 8934,
      'Premium': 5234,
      'Professional': 1252
    }
  });

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsRefreshing(false);
  };

  const getAlertColor = (type) => {
    switch (type) {
      case 'error': return 'error';
      case 'warning': return 'warning';
      case 'info': return 'primary';
      default: return 'default';
    }
  };

  const getGrowthRate = (current, previous) => {
    const rate = ((current - previous) / previous) * 100;
    return rate > 0 ? `+${rate.toFixed(1)}%` : `${rate.toFixed(1)}%`;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Navigation */}
      <TopNavbar
        user={{
          name: 'Admin User',
          email: 'admin@example.com',
          avatar: null
        }}
        isSidebarOpen={isSidebarOpen}
        onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />
      
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeItem={activeItem}
        onItemClick={setActiveItem}
        user={{
          name: 'Admin User',
          email: 'admin@example.com',
          avatar: null
        }}
      />

      {/* Main Content */}
      <main className="lg:ml-64 pt-16">
        <div className="p-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                  Admin Dashboard
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  Monitor and manage your platform
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                <select
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm"
                >
                  <option value="24h">Last 24 hours</option>
                  <option value="7d">Last 7 days</option>
                  <option value="30d">Last 30 days</option>
                  <option value="90d">Last 90 days</option>
                </select>
                
                <Button variant="outline" onClick={handleRefresh} disabled={isRefreshing}>
                  <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
                  Refresh
                </Button>
                
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Export Report
                </Button>
              </div>
            </div>
          </motion.div>

          {/* System Alerts */}
          {systemAlerts.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-6"
            >
              <div className="space-y-3">
                {systemAlerts.map((alert) => (
                  <Card key={alert.id} className={`border-l-4 ${
                    alert.type === 'error' ? 'border-red-500' :
                    alert.type === 'warning' ? 'border-yellow-500' :
                    'border-blue-500'
                  }`}>
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <AlertCircle className={`w-5 h-5 mt-0.5 ${
                          alert.type === 'error' ? 'text-red-500' :
                          alert.type === 'warning' ? 'text-yellow-500' :
                          'text-blue-500'
                        }`} />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                              {alert.title}
                            </h3>
                            <span className="text-xs text-gray-500">{alert.timestamp}</span>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            {alert.description}
                          </p>
                        </div>
                        <Button variant="outline" size="sm">
                          View
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Users</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      {dashboardStats.totalUsers.toLocaleString()}
                    </p>
                    <div className="flex items-center gap-1 text-sm">
                      <ArrowUp className="w-3 h-3 text-green-500" />
                      <span className="text-green-600">+{dashboardStats.newUsers} new</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Revenue</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      ${dashboardStats.totalRevenue.toLocaleString()}
                    </p>
                    <div className="flex items-center gap-1 text-sm">
                      <ArrowUp className="w-3 h-3 text-green-500" />
                      <span className="text-green-600">+12.5%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                    <Activity className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Active Users</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      {dashboardStats.activeUsers.toLocaleString()}
                    </p>
                    <div className="flex items-center gap-1 text-sm">
                      <ArrowUp className="w-3 h-3 text-green-500" />
                      <span className="text-green-600">{dashboardStats.avgSessionTime} min avg</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Support Tickets</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      {dashboardStats.supportTickets}
                    </p>
                    <div className="flex items-center gap-1 text-sm">
                      <AlertCircle className="w-3 h-3 text-orange-500" />
                      <span className="text-orange-600">{dashboardStats.pendingTickets} pending</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Charts Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8"
          >
            <Card>
              <CardHeader>
                <CardTitle>User Growth</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">User growth chart</p>
                    <p className="text-sm text-gray-400 mt-1">
                      +{dashboardStats.newUsers} users this week
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Revenue Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">Revenue chart</p>
                    <p className="text-sm text-gray-400 mt-1">
                      ${dashboardStats.monthlyRevenue.toLocaleString()} this month
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-6"
          >
            <Tabs
              tabs={[
                { id: 'overview', label: 'Overview', icon: Eye },
                { id: 'analytics', label: 'Analytics', icon: BarChart3 },
                { id: 'users', label: 'Users', icon: Users },
                { id: 'content', label: 'Content', icon: BookOpen }
              ]}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </motion.div>

          {/* Tab Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Top Courses */}
                <Card>
                  <CardHeader>
                    <CardTitle>Top Courses</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {topCourses.map((course, index) => (
                        <div key={course.id} className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                            <span className="text-primary-600 dark:text-primary-400 font-semibold text-sm">
                              {index + 1}
                            </span>
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900 dark:text-gray-100 text-sm">
                              {course.title}
                            </h4>
                            <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                              <span>{course.students.toLocaleString()} students</span>
                              <span>•</span>
                              <span>{course.completion}% completion</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Activity */}
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentActivity.map((activity) => {
                        const Icon = activity.icon;
                        return (
                          <div key={activity.id} className="flex items-start gap-3">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                              activity.color === 'blue' ? 'bg-blue-100 dark:bg-blue-900' :
                              activity.color === 'green' ? 'bg-green-100 dark:bg-green-900' :
                              activity.color === 'orange' ? 'bg-orange-100 dark:bg-orange-900' :
                              'bg-purple-100 dark:bg-purple-900'
                            }`}>
                              <Icon className={`w-4 h-4 ${
                                activity.color === 'blue' ? 'text-blue-600 dark:text-blue-400' :
                                activity.color === 'green' ? 'text-green-600 dark:text-green-400' :
                                activity.color === 'orange' ? 'text-orange-600 dark:text-orange-400' :
                                'text-purple-600 dark:text-purple-400'
                              }`} />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-900 dark:text-gray-100 text-sm">
                                {activity.title}
                              </h4>
                              <p className="text-xs text-gray-600 dark:text-gray-400">
                                {activity.description}
                              </p>
                              <p className="text-xs text-gray-500 mt-1">
                                {activity.timestamp}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Stats */}
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Stats</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Total Lessons</span>
                        <span className="font-semibold">{dashboardStats.totalLessons}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Completed</span>
                        <span className="font-semibold">{dashboardStats.completedLessons.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Completion Rate</span>
                        <span className="font-semibold">{dashboardStats.completionRate}%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Total Tests</span>
                        <span className="font-semibold">{dashboardStats.totalTests}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Passed Tests</span>
                        <span className="font-semibold">{dashboardStats.passedTests}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* User Analytics */}
                <Card>
                  <CardHeader>
                    <CardTitle>User Analytics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">By Level</h3>
                        <div className="space-y-2">
                          {Object.entries(userAnalytics.byLevel).map(([level, count]) => (
                            <div key={level} className="flex items-center gap-3">
                              <Badge variant={level.includes('A') ? 'success' : level.includes('B') ? 'primary' : 'error'} size="sm">
                                {level}
                              </Badge>
                              <div className="flex-1">
                                <ProgressBar value={(count / dashboardStats.totalUsers) * 100} max={100} size="sm" />
                              </div>
                              <span className="text-sm font-medium">{count}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">By Device</h3>
                        <div className="space-y-2">
                          {Object.entries(userAnalytics.byDevice).map(([device, count]) => (
                            <div key={device} className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                                {device === 'Desktop' ? <Monitor className="w-4 h-4" /> :
                                 device === 'Mobile' ? <Smartphone className="w-4 h-4" /> :
                                 <Globe className="w-4 h-4" />}
                              </div>
                              <div className="flex-1">
                                <ProgressBar value={(count / dashboardStats.totalUsers) * 100} max={100} size="sm" />
                              </div>
                              <span className="text-sm font-medium">{count}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Revenue Analytics */}
                <Card>
                  <CardHeader>
                    <CardTitle>Revenue Analytics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">By Plan</h3>
                        <div className="space-y-2">
                          {Object.entries(userAnalytics.byPlan).map(([plan, count]) => (
                            <div key={plan} className="flex items-center gap-3">
                              <Badge variant={plan === 'Free' ? 'secondary' : plan === 'Premium' ? 'primary' : 'error'} size="sm">
                                {plan}
                              </Badge>
                              <div className="flex-1">
                                <ProgressBar value={(count / dashboardStats.totalUsers) * 100} max={100} size="sm" />
                              </div>
                              <span className="text-sm font-medium">{count}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Top Countries</h3>
                        <div className="space-y-2">
                          {Object.entries(userAnalytics.byCountry).slice(0, 5).map(([country, count]) => (
                            <div key={country} className="flex justify-between items-center">
                              <span className="text-sm text-gray-600 dark:text-gray-400">{country}</span>
                              <span className="text-sm font-medium">{count}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'users' && (
              <Card>
                <CardContent className="p-8 text-center">
                  <Users className="w-16 h-16 text-primary-600 dark:text-primary-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    User Management
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    View detailed user analytics and management
                  </p>
                  <Button>
                    Go to User Management
                  </Button>
                </CardContent>
              </Card>
            )}

            {activeTab === 'content' && (
              <Card>
                <CardContent className="p-8 text-center">
                  <BookOpen className="w-16 h-16 text-primary-600 dark:text-primary-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    Content Management
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Manage courses, lessons, and learning materials
                  </p>
                  <Button>
                    Go to Content Management
                  </Button>
                </CardContent>
              </Card>
            )}
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboardPage;
