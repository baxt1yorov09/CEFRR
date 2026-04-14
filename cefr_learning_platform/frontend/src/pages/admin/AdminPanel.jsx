import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  BookOpen, 
  FileText, 
  TrendingUp, 
  DollarSign, 
  Settings, 
  Search, 
  Filter,
  Download,
  Eye,
  Edit,
  Trash2,
  Plus,
  BarChart3,
  PieChart,
  Activity,
  Calendar,
  Clock,
  Award,
  AlertCircle,
  CheckCircle,
  XCircle,
  RefreshCw,
  Mail,
  Shield,
  Database,
  Globe,
  Smartphone,
  Monitor
} from 'lucide-react';

import { TopNavbar, Sidebar } from '../../components/ui/Navigation';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { Tabs } from '../../components/ui/Navigation';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableActions, TableAction } from '../../components/ui/Table';
import { ProgressBar, CircularProgress } from '../../components/ui/Progress';
import { Avatar } from '../../components/ui/Avatar';

const AdminPanel = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('admin');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDateRange, setSelectedDateRange] = useState('7d');

  const [adminStats, setAdminStats] = useState({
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
    resolvedTickets: 156
  });

  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      level: 'B1',
      status: 'active',
      joinDate: '2023-06-15',
      lastActive: '2024-01-20',
      subscription: 'premium',
      totalSpent: 299.99,
      avatar: null
    },
    {
      id: 2,
      name: 'Sarah Chen',
      email: 'sarah@example.com',
      level: 'C1',
      status: 'active',
      joinDate: '2023-03-10',
      lastActive: '2024-01-20',
      subscription: 'free',
      totalSpent: 0,
      avatar: null
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike@example.com',
      level: 'B2',
      status: 'inactive',
      joinDate: '2023-08-22',
      lastActive: '2024-01-10',
      subscription: 'premium',
      totalSpent: 199.99,
      avatar: null
    }
  ]);

  const [courses, setCourses] = useState([
    {
      id: 1,
      title: 'Complete English Course',
      category: 'Comprehensive',
      level: 'All Levels',
      students: 5234,
      rating: 4.8,
      price: 99.99,
      status: 'published',
      revenue: 523456,
      completionRate: 75
    },
    {
      id: 2,
      title: 'IELTS Preparation',
      category: 'Test Prep',
      level: 'B2-C1',
      students: 2341,
      rating: 4.9,
      price: 149.99,
      status: 'published',
      revenue: 351123,
      completionRate: 82
    },
    {
      id: 3,
      title: 'Business English',
      category: 'Professional',
      level: 'B1-B2',
      students: 1234,
      rating: 4.7,
      price: 79.99,
      status: 'draft',
      revenue: 0,
      completionRate: 0
    }
  ]);

  const [supportTickets, setSupportTickets] = useState([
    {
      id: 1,
      subject: 'Login Issue',
      user: 'John Doe',
      email: 'john@example.com',
      priority: 'high',
      status: 'open',
      created: '2024-01-20',
      category: 'Technical',
      messages: 3
    },
    {
      id: 2,
      subject: 'Payment Problem',
      user: 'Sarah Chen',
      email: 'sarah@example.com',
      priority: 'medium',
      status: 'in-progress',
      created: '2024-01-19',
      category: 'Billing',
      messages: 5
    },
    {
      id: 3,
      subject: 'Course Access',
      user: 'Mike Johnson',
      email: 'mike@example.com',
      priority: 'low',
      status: 'resolved',
      created: '2024-01-18',
      category: 'General',
      messages: 2
    }
  ]);

  const [analytics, setAnalytics] = useState({
    userGrowth: [
      { date: '2024-01-14', users: 14800 },
      { date: '2024-01-15', users: 14950 },
      { date: '2024-01-16', users: 15100 },
      { date: '2024-01-17', users: 15250 },
      { date: '2024-01-18', users: 15350 },
      { date: '2024-01-19', users: 15400 },
      { date: '2024-01-20', users: 15420 }
    ],
    revenueData: [
      { date: '2024-01-14', revenue: 1200 },
      { date: '2024-01-15', revenue: 1450 },
      { date: '2024-01-16', revenue: 1680 },
      { date: '2024-01-17', revenue: 1320 },
      { date: '2024-01-18', revenue: 1890 },
      { date: '2024-01-19', revenue: 2100 },
      { date: '2024-01-20', revenue: 1756 }
    ],
    courseStats: [
      { name: 'Complete English', students: 5234, completion: 75 },
      { name: 'IELTS Prep', students: 2341, completion: 82 },
      { name: 'Business English', students: 1234, completion: 68 },
      { name: 'Grammar Master', students: 892, completion: 91 }
    ]
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'success';
      case 'inactive': return 'error';
      case 'pending': return 'warning';
      case 'published': return 'success';
      case 'draft': return 'warning';
      case 'open': return 'error';
      case 'in-progress': return 'warning';
      case 'resolved': return 'success';
      default: return 'default';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'default';
    }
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
                  Admin Panel
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  Manage your platform and monitor performance
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                <select
                  value={selectedDateRange}
                  onChange={(e) => setSelectedDateRange(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-sm"
                >
                  <option value="24h">Last 24 hours</option>
                  <option value="7d">Last 7 days</option>
                  <option value="30d">Last 30 days</option>
                  <option value="90d">Last 90 days</option>
                </select>
                
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Export Report
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            <Tabs
              tabs={[
                { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
                { id: 'users', label: 'Users', icon: Users },
                { id: 'courses', label: 'Courses', icon: BookOpen },
                { id: 'analytics', label: 'Analytics', icon: TrendingUp },
                { id: 'support', label: 'Support', icon: AlertCircle },
                { id: 'settings', label: 'Settings', icon: Settings }
              ]}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </motion.div>

          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                        <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Total Users</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                          {adminStats.totalUsers.toLocaleString()}
                        </p>
                        <p className="text-sm text-green-600">+{adminStats.newUsers} new</p>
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
                          ${adminStats.totalRevenue.toLocaleString()}
                        </p>
                        <p className="text-sm text-green-600">+12.5%</p>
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
                          {adminStats.activeUsers.toLocaleString()}
                        </p>
                        <p className="text-sm text-gray-600">{adminStats.avgSessionTime} min avg</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
                        <AlertCircle className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Support Tickets</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                          {adminStats.supportTickets}
                        </p>
                        <p className="text-sm text-orange-600">{adminStats.pendingTickets} pending</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>User Growth</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                      <p className="text-gray-500">User growth chart</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Revenue Trend</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                      <p className="text-gray-500">Revenue chart</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                        <Users className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">New user registration</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Sarah Chen joined 2 hours ago</p>
                      </div>
                      <span className="text-xs text-gray-500">2h ago</span>
                    </div>
                    
                    <div className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                        <DollarSign className="w-4 h-4 text-green-600 dark:text-green-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">New subscription</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">John Doe upgraded to Premium</p>
                      </div>
                      <span className="text-xs text-gray-500">3h ago</span>
                    </div>
                    
                    <div className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
                        <AlertCircle className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Support ticket created</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Login issue from Mike Johnson</p>
                      </div>
                      <span className="text-xs text-gray-500">5h ago</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Users Tab */}
          {activeTab === 'users' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>User Management</CardTitle>
                    <div className="flex items-center gap-3">
                      <Input
                        placeholder="Search users..."
                        icon={<Search className="w-5 h-5" />}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-64"
                      />
                      <Button>
                        <Plus className="w-4 h-4 mr-2" />
                        Add User
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>User</TableHead>
                        <TableHead>Level</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Subscription</TableHead>
                        <TableHead>Joined</TableHead>
                        <TableHead>Revenue</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {users.map((user) => (
                        <TableRow key={user.id}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <Avatar
                                src={user.avatar}
                                fallback={user.name.charAt(0)}
                                size="sm"
                              />
                              <div>
                                <p className="font-medium">{user.name}</p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                  {user.email}
                                </p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{user.level}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant={getStatusColor(user.status)}>
                              {user.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant={user.subscription === 'premium' ? 'primary' : 'secondary'}>
                              {user.subscription}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div>
                              <p className="text-sm">{user.joinDate}</p>
                              <p className="text-xs text-gray-600 dark:text-gray-400">
                                Last: {user.lastActive}
                              </p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className="font-medium">
                              ${user.totalSpent}
                            </span>
                          </TableCell>
                          <TableCell>
                            <TableActions>
                              <TableAction>
                                <Eye className="w-4 h-4 mr-2" />
                                View
                              </TableAction>
                              <TableAction>
                                <Edit className="w-4 h-4 mr-2" />
                                Edit
                              </TableAction>
                              <TableAction variant="danger">
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete
                              </TableAction>
                            </TableActions>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Courses Tab */}
          {activeTab === 'courses' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Course Management</CardTitle>
                    <Button>
                      <Plus className="w-4 h-4 mr-2" />
                      Create Course
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {courses.map((course) => (
                      <Card key={course.id} className="hover:shadow-lg transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                              <BookOpen className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                            </div>
                            <Badge variant={getStatusColor(course.status)}>
                              {course.status}
                            </Badge>
                          </div>
                          
                          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                            {course.title}
                          </h3>
                          
                          <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400 mb-4">
                            <div className="flex justify-between">
                              <span>Category:</span>
                              <span>{course.category}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Level:</span>
                              <span>{course.level}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Students:</span>
                              <span>{course.students.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Rating:</span>
                              <span>⭐ {course.rating}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Price:</span>
                              <span className="font-medium">${course.price}</span>
                            </div>
                          </div>
                          
                          {course.status === 'published' && (
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>Completion Rate:</span>
                                <span>{course.completionRate}%</span>
                              </div>
                              <ProgressBar value={course.completionRate} max={100} size="sm" />
                            </div>
                          )}
                          
                          <div className="flex gap-2 mt-4">
                            <Button variant="outline" size="sm" className="flex-1">
                              <Edit className="w-4 h-4 mr-1" />
                              Edit
                            </Button>
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Analytics Tab */}
          {activeTab === 'analytics' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>User Analytics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="h-48 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                        <p className="text-gray-500">User analytics chart</p>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600 dark:text-gray-400">Avg. Session Time</p>
                          <p className="font-medium">{adminStats.avgSessionTime} min</p>
                        </div>
                        <div>
                          <p className="text-gray-600 dark:text-gray-400">Completion Rate</p>
                          <p className="font-medium">{adminStats.completionRate}%</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Revenue Analytics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="h-48 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                        <p className="text-gray-500">Revenue analytics chart</p>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600 dark:text-gray-400">Monthly Revenue</p>
                          <p className="font-medium">${adminStats.monthlyRevenue.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-600 dark:text-gray-400">Conversion Rate</p>
                          <p className="font-medium">{adminStats.conversionRate}%</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Course Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analytics.courseStats.map((course, index) => (
                      <div key={index} className="flex items-center gap-4">
                        <div className="flex-1">
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-medium">{course.name}</span>
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              {course.students.toLocaleString()} students
                            </span>
                          </div>
                          <ProgressBar value={course.completion} max={100} size="sm" />
                        </div>
                        <span className="text-sm font-medium w-12 text-right">
                          {course.completion}%
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Support Tab */}
          {activeTab === 'support' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Support Tickets</CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge variant="error">{adminStats.pendingTickets} Pending</Badge>
                      <Badge variant="success">{adminStats.resolvedTickets} Resolved</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {supportTickets.map((ticket) => (
                      <div key={ticket.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-medium">{ticket.subject}</h3>
                              <Badge variant={getPriorityColor(ticket.priority)}>
                                {ticket.priority}
                              </Badge>
                              <Badge variant={getStatusColor(ticket.status)}>
                                {ticket.status}
                              </Badge>
                            </div>
                            
                            <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-2">
                              <span>{ticket.user}</span>
                              <span>•</span>
                              <span>{ticket.email}</span>
                              <span>•</span>
                              <span>{ticket.category}</span>
                              <span>•</span>
                              <span>{ticket.created}</span>
                            </div>
                            
                            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                              <Mail className="w-4 h-4" />
                              <span>{ticket.messages} messages</span>
                            </div>
                          </div>
                          
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4 mr-1" />
                              View
                            </Button>
                            {ticket.status !== 'resolved' && (
                              <Button size="sm">
                                Resolve
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Platform Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Platform Name</label>
                      <Input defaultValue="English Master" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Support Email</label>
                      <Input defaultValue="support@example.com" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Default Language</label>
                      <select className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800">
                        <option>English</option>
                        <option>Spanish</option>
                        <option>French</option>
                      </select>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Security Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Session Timeout (minutes)</label>
                      <Input type="number" defaultValue="30" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Max Login Attempts</label>
                      <Input type="number" defaultValue="5" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Password Min Length</label>
                      <Input type="number" defaultValue="8" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>System Maintenance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Button variant="outline">
                      <Database className="w-4 h-4 mr-2" />
                      Backup Database
                    </Button>
                    <Button variant="outline">
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Clear Cache
                    </Button>
                    <Button variant="outline">
                      <Globe className="w-4 h-4 mr-2" />
                      Update DNS
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminPanel;
