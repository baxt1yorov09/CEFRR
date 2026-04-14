import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  BookOpen,
  Film,
  Target,
  MessageSquare,
  BarChart3,
  Settings,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  Download,
  Upload,
  Calendar,
  Clock,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle,
  X,
  ChevronDown,
  ChevronRight,
  MoreVertical,
  Shield,
  Zap,
  Award,
  Globe,
  FileText,
  Image as ImageIcon,
  Video,
  Audio,
  Database,
  Server,
  Activity,
  PieChart,
  LineChart,
  Mail,
  Phone,
  MapPin,
  Star,
  Heart,
  MessageCircle,
  Share2,
  Copy,
  RefreshCw,
  Save,
  Printer,
  Archive,
  Flag,
  Ban,
  UserPlus,
  UserMinus,
  Crown,
  Lock,
  Unlock,
  Bell,
  BellOff,
  Moon,
  Sun,
  Monitor,
  Smartphone,
  Tablet
} from 'lucide-react';
import { cn } from '../../utils/cn';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { ProgressBar, CircularProgress } from '../../components/ui/Progress';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(3);

  // Dashboard stats
  const [dashboardStats] = useState({
    totalUsers: 12450,
    activeUsers: 8932,
    newUsersToday: 45,
    premiumUsers: 2156,
    totalLessons: 3420,
    completedLessons: 45678,
    avgCompletionRate: 78,
    totalRevenue: 45670,
    monthlyRevenue: 12450,
    revenueGrowth: 12.5
  });

  // Users data
  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      avatar: '/api/avatar/john',
      role: 'student',
      level: 'B1',
      status: 'active',
      joinedDate: '2024-01-15',
      lastActive: '2 hours ago',
      subscription: 'premium',
      studyTime: 156,
      lessonsCompleted: 89,
      streak: 45,
      country: 'United States',
      xp: 4890
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah@example.com',
      avatar: '/api/avatar/sarah',
      role: 'teacher',
      level: 'C2',
      status: 'active',
      joinedDate: '2023-12-01',
      lastActive: '5 minutes ago',
      subscription: 'professional',
      studyTime: 2340,
      lessonsCompleted: 567,
      streak: 120,
      country: 'United Kingdom',
      xp: 15670
    },
    {
      id: 3,
      name: 'Mike Chen',
      email: 'mike@example.com',
      avatar: '/api/avatar/mike',
      role: 'student',
      level: 'B2',
      status: 'inactive',
      joinedDate: '2024-01-20',
      lastActive: '3 days ago',
      subscription: 'free',
      studyTime: 89,
      lessonsCompleted: 34,
      streak: 0,
      country: 'Canada',
      xp: 2340
    }
  ]);

  // Content data
  const [content, setContent] = useState([
    {
      id: 1,
      title: 'Advanced Grammar: Conditionals',
      type: 'lesson',
      category: 'grammar',
      level: 'B2',
      status: 'published',
      author: 'Sarah Johnson',
      createdDate: '2024-01-25',
      lastUpdated: '2024-01-28',
      views: 1234,
      completions: 890,
      rating: 4.8,
      difficulty: 'medium',
      duration: 45
    },
    {
      id: 2,
      title: 'Business English Vocabulary',
      type: 'vocabulary',
      category: 'business',
      level: 'B1-B2',
      status: 'draft',
      author: 'Mike Chen',
      createdDate: '2024-01-26',
      lastUpdated: '2024-01-27',
      views: 567,
      completions: 234,
      rating: 4.5,
      difficulty: 'medium',
      words: 50
    },
    {
      id: 3,
      title: 'The Social Network',
      type: 'movie',
      category: 'entertainment',
      level: 'B2',
      status: 'published',
      author: 'Admin',
      createdDate: '2024-01-20',
      lastUpdated: '2024-01-25',
      views: 3456,
      completions: 1234,
      rating: 4.9,
      difficulty: 'medium',
      duration: 120
    }
  ]);

  // System health
  const [systemHealth] = useState({
    server: { status: 'healthy', cpu: 45, memory: 67, disk: 23 },
    database: { status: 'healthy', connections: 45, queries: 1234, avgResponse: 45 },
    cache: { status: 'healthy', hitRate: 89, memory: 34, keys: 45678 },
    api: { status: 'healthy', requests: 12345, avgResponse: 120, errors: 0.1 }
  });

  const [recentActivity] = useState([
    {
      id: 1,
      type: 'user',
      user: 'John Doe',
      action: 'completed lesson',
      target: 'Advanced Grammar: Conditionals',
      timestamp: '2 minutes ago',
      icon: CheckCircle,
      color: 'green'
    },
    {
      id: 2,
      type: 'content',
      user: 'Sarah Johnson',
      action: 'published',
      target: 'Business English Vocabulary',
      timestamp: '15 minutes ago',
      icon: Upload,
      color: 'blue'
    },
    {
      id: 3,
      type: 'system',
      user: 'System',
      action: 'backup completed',
      target: 'Database backup',
      timestamp: '1 hour ago',
      icon: Database,
      color: 'purple'
    }
  ]);

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'content', label: 'Content', icon: BookOpen },
    { id: 'analytics', label: 'Analytics', icon: LineChart },
    { id: 'system', label: 'System', icon: Server },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': case 'healthy': case 'published': return 'text-green-600 bg-green-100';
      case 'inactive': case 'draft': return 'text-gray-600 bg-gray-100';
      case 'warning': return 'text-yellow-600 bg-yellow-100';
      case 'error': case 'banned': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return 'text-purple-600 bg-purple-100';
      case 'teacher': return 'text-blue-600 bg-blue-100';
      case 'student': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'A1': case 'A2': return 'text-green-600 bg-green-100';
      case 'B1': case 'B2': return 'text-yellow-600 bg-yellow-100';
      case 'C1': case 'C2': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const handleUserAction = (action, userId) => {
    switch (action) {
      case 'edit':
        setSelectedItem(users.find(u => u.id === userId));
        setShowEditModal(true);
        break;
      case 'delete':
        setUsers(prev => prev.filter(u => u.id !== userId));
        break;
      case 'ban':
        setUsers(prev => prev.map(u => 
          u.id === userId ? { ...u, status: 'banned' } : u
        ));
        break;
      case 'activate':
        setUsers(prev => prev.map(u => 
          u.id === userId ? { ...u, status: 'active' } : u
        ));
        break;
    }
  };

  const handleContentAction = (action, contentId) => {
    switch (action) {
      case 'edit':
        setSelectedItem(content.find(c => c.id === contentId));
        setShowEditModal(true);
        break;
      case 'delete':
        setContent(prev => prev.filter(c => c.id !== contentId));
        break;
      case 'publish':
        setContent(prev => prev.map(c => 
          c.id === contentId ? { ...c, status: 'published' } : c
        ));
        break;
      case 'draft':
        setContent(prev => prev.map(c => 
          c.id === contentId ? { ...c, status: 'draft' } : c
        ));
        break;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
            <Badge variant="outline" className="bg-purple-100 text-purple-700 border-purple-300">
              Administrator
            </Badge>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent w-64"
              />
            </div>
            
            {/* Notifications */}
            <div className="relative">
              <button className="relative p-2 text-gray-600 hover:text-gray-900 transition-colors">
                <Bell className="w-5 h-5" />
                {notifications > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {notifications}
                  </span>
                )}
              </button>
            </div>
            
            {/* User Menu */}
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              
              <Avatar src="/api/avatar/admin" alt="Admin" size="md" />
              
              <div className="text-right">
                <div className="text-sm font-medium text-gray-900">Admin User</div>
                <div className="text-xs text-gray-500">admin@example.com</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <div className="bg-white border-b border-gray-200">
        <nav className="flex space-x-8 px-6">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center space-x-2 py-4 border-b-2 transition-colors",
                  activeTab === tab.id
                    ? "border-primary-500 text-primary-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                )}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <main className="p-6">
        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-900">{dashboardStats.totalUsers.toLocaleString()}</div>
                    <div className="text-sm text-gray-500">Total Users</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-sm text-green-600">
                  <TrendingUp className="w-4 h-4" />
                  <span>+12.5% from last month</span>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Activity className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-900">{dashboardStats.activeUsers.toLocaleString()}</div>
                    <div className="text-sm text-gray-500">Active Users</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-sm text-green-600">
                  <TrendingUp className="w-4 h-4" />
                  <span>+8.3% from last week</span>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Crown className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-900">{dashboardStats.premiumUsers.toLocaleString()}</div>
                    <div className="text-sm text-gray-500">Premium Users</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-sm text-green-600">
                  <TrendingUp className="w-4 h-4" />
                  <span>+15.2% from last month</span>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <Zap className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-900">${dashboardStats.monthlyRevenue.toLocaleString()}</div>
                    <div className="text-sm text-gray-500">Monthly Revenue</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-sm text-green-600">
                  <TrendingUp className="w-4 h-4" />
                  <span>+{dashboardStats.revenueGrowth}% growth</span>
                </div>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {recentActivity.map((activity) => {
                  const Icon = activity.icon;
                  return (
                    <div key={activity.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center",
                        activity.color === 'green' ? "bg-green-100" :
                        activity.color === 'blue' ? "bg-blue-100" :
                        "bg-purple-100"
                      )}>
                        <Icon className={cn(
                          "w-4 h-4",
                          activity.color === 'green' ? "text-green-600" :
                          activity.color === 'blue' ? "text-blue-600" :
                          "text-purple-600"
                        )} />
                      </div>
                      
                      <div className="flex-1">
                        <p className="text-sm text-gray-900">
                          <span className="font-medium">{activity.user}</span> {activity.action}
                          <span className="text-primary-600"> {activity.target}</span>
                        </p>
                        <p className="text-xs text-gray-500">{activity.timestamp}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>

            {/* System Health */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">System Health</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {Object.entries(systemHealth).map(([key, health]) => (
                  <div key={key} className="text-center">
                    <div className={cn(
                      "w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2",
                      health.status === 'healthy' ? "bg-green-100" : "bg-red-100"
                    )}>
                      {key === 'server' && <Server className={cn("w-6 h-6", health.status === 'healthy' ? "text-green-600" : "text-red-600")} />}
                      {key === 'database' && <Database className={cn("w-6 h-6", health.status === 'healthy' ? "text-green-600" : "text-red-600")} />}
                      {key === 'cache' && <Zap className={cn("w-6 h-6", health.status === 'healthy' ? "text-green-600" : "text-red-600")} />}
                      {key === 'api' && <Globe className={cn("w-6 h-6", health.status === 'healthy' ? "text-green-600" : "text-red-600")} />}
                    </div>
                    
                    <h4 className="font-medium text-gray-900 capitalize">{key}</h4>
                    <Badge variant={health.status === 'healthy' ? 'success' : 'error'} size="sm">
                      {health.status}
                    </Badge>
                    
                    <div className="mt-2 text-xs text-gray-500">
                      {key === 'server' && (
                        <div>
                          <div>CPU: {health.cpu}%</div>
                          <div>Memory: {health.memory}%</div>
                          <div>Disk: {health.disk}%</div>
                        </div>
                      )}
                      {key === 'database' && (
                        <div>
                          <div>Connections: {health.connections}</div>
                          <div>Queries: {health.queries}/s</div>
                          <div>Avg: {health.avgResponse}ms</div>
                        </div>
                      )}
                      {key === 'cache' && (
                        <div>
                          <div>Hit Rate: {health.hitRate}%</div>
                          <div>Memory: {health.memory}MB</div>
                          <div>Keys: {health.keys.toLocaleString()}</div>
                        </div>
                      )}
                      {key === 'api' && (
                        <div>
                          <div>Requests: {health.requests.toLocaleString()}</div>
                          <div>Avg: {health.avgResponse}ms</div>
                          <div>Errors: {health.errors}%</div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Users</h2>
              <Button onClick={() => setShowCreateModal(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Add User
              </Button>
            </div>

            <Card className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        User
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Role
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Level
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Subscription
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Activity
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {users.map((user) => (
                      <tr key={user.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <Avatar src={user.avatar} alt={user.name} size="sm" />
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{user.name}</div>
                              <div className="text-sm text-gray-500">{user.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <Badge variant="outline" size="sm" className={getRoleColor(user.role)}>
                            {user.role}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <Badge variant="outline" size="sm" className={getLevelColor(user.level)}>
                            {user.level}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <Badge variant="outline" size="sm" className={getStatusColor(user.status)}>
                            {user.status}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <Badge variant={user.subscription === 'premium' ? 'primary' : 'outline'} size="sm">
                            {user.subscription}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <div className="space-y-1">
                            <div>Study: {user.studyTime}h</div>
                            <div>Lessons: {user.lessonsCompleted}</div>
                            <div>Streak: {user.streak} days</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => handleUserAction('edit', user.id)}
                              className="text-blue-600 hover:text-blue-900"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleUserAction(user.status === 'active' ? 'ban' : 'activate', user.id)}
                              className={user.status === 'active' ? "text-red-600 hover:text-red-900" : "text-green-600 hover:text-green-900"}
                            >
                              {user.status === 'active' ? <Ban className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                            </button>
                            <button
                              onClick={() => handleUserAction('delete', user.id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}

        {/* Content Tab */}
        {activeTab === 'content' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Content Management</h2>
              <Button onClick={() => setShowCreateModal(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Create Content
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {content.map((item) => (
                <Card key={item.id} className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge variant="outline" size="sm">{item.type}</Badge>
                        <Badge variant="outline" size="sm">{item.category}</Badge>
                        <Badge variant="outline" size="sm" className={getLevelColor(item.level)}>
                          {item.level}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">By {item.author}</p>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Badge variant={item.status === 'published' ? 'success' : 'warning'} size="sm">
                        {item.status}
                      </Badge>
                      <button className="text-gray-400 hover:text-gray-600">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex justify-between">
                      <span>Views:</span>
                      <span className="font-medium">{item.views.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Completions:</span>
                      <span className="font-medium">{item.completions.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Rating:</span>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="font-medium">{item.rating}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="text-xs text-gray-500">
                      Created: {new Date(item.createdDate).toLocaleDateString()}
                    </div>
                    
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleContentAction('edit', item.id)}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleContentAction(item.status === 'published' ? 'draft' : 'publish', item.id)}
                        className={item.status === 'published' ? "text-yellow-600 hover:text-yellow-900" : "text-green-600 hover:text-green-900"}
                      >
                        {item.status === 'published' ? <Archive className="w-4 h-4" /> : <Upload className="w-4 h-4" />}
                      </button>
                      <button
                        onClick={() => handleContentAction('delete', item.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Analytics</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* User Growth Chart */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">User Growth</h3>
                <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                  <LineChart className="w-8 h-8 text-gray-400" />
                </div>
              </Card>

              {/* Revenue Chart */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Overview</h3>
                <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                  <PieChart className="w-8 h-8 text-gray-400" />
                </div>
              </Card>

              {/* Content Performance */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Content Performance</h3>
                <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-8 h-8 text-gray-400" />
                </div>
              </Card>

              {/* Engagement Metrics */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Engagement Metrics</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-600">Daily Active Users</span>
                      <span className="font-medium">8,932</span>
                    </div>
                    <ProgressBar value={75} />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-600">Lesson Completion Rate</span>
                      <span className="font-medium">78%</span>
                    </div>
                    <ProgressBar value={78} />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-600">User Retention</span>
                      <span className="font-medium">85%</span>
                    </div>
                    <ProgressBar value={85} />
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* System Tab */}
        {activeTab === 'system' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">System Administration</h2>
            
            {/* System Actions */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">System Actions</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" className="flex items-center justify-center">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Clear Cache
                </Button>
                <Button variant="outline" className="flex items-center justify-center">
                  <Database className="w-4 h-4 mr-2" />
                  Backup Database
                </Button>
                <Button variant="outline" className="flex items-center justify-center">
                  <Archive className="w-4 h-4 mr-2" />
                  Archive Logs
                </Button>
              </div>
            </Card>

            {/* System Logs */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">System Logs</h3>
              <div className="space-y-2">
                {[
                  { level: 'info', message: 'System backup completed successfully', timestamp: '2 hours ago' },
                  { level: 'warning', message: 'High CPU usage detected on server 1', timestamp: '3 hours ago' },
                  { level: 'error', message: 'Database connection timeout', timestamp: '5 hours ago' }
                ].map((log, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className={cn(
                      "w-2 h-2 rounded-full mt-2",
                      log.level === 'info' ? "bg-blue-500" :
                      log.level === 'warning' ? "bg-yellow-500" :
                      "bg-red-500"
                    )} />
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{log.message}</p>
                      <p className="text-xs text-gray-500">{log.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
            
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">General Settings</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900">Maintenance Mode</h4>
                    <p className="text-sm text-gray-500">Temporarily disable user access</p>
                  </div>
                  <button className="w-12 h-6 rounded-full bg-gray-300">
                    <div className="w-5 h-5 bg-white rounded-full translate-x-1" />
                  </button>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900">Email Notifications</h4>
                    <p className="text-sm text-gray-500">Send system alerts via email</p>
                  </div>
                  <button className="w-12 h-6 rounded-full bg-primary-500">
                    <div className="w-5 h-5 bg-white rounded-full translate-x-6" />
                  </button>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900">Auto Backup</h4>
                    <p className="text-sm text-gray-500">Automatically backup data daily</p>
                  </div>
                  <button className="w-12 h-6 rounded-full bg-primary-500">
                    <div className="w-5 h-5 bg-white rounded-full translate-x-6" />
                  </button>
                </div>
              </div>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminPanel;
