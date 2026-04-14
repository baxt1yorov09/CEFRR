import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Edit, 
  Trash2, 
  Shield, 
  Ban,
  CheckCircle,
  XCircle,
  AlertCircle,
  Mail,
  Phone,
  Calendar,
  TrendingUp,
  UserPlus,
  RefreshCw,
  MoreVertical
} from 'lucide-react';

import { TopNavbar, Sidebar } from '../../components/ui/Navigation';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { Avatar } from '../../components/ui/Avatar';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableActions, TableAction } from '../../components/ui/Table';
import { Tabs } from '../../components/ui/Navigation';

const AdminUsersPage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('admin');
  const [activeTab, setActiveTab] = useState('all-users');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedPlan, setSelectedPlan] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [selectedUsers, setSelectedUsers] = useState([]);

  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'Sarah Chen',
      email: 'sarah.chen@example.com',
      phone: '+1 234-567-8901',
      avatar: null,
      status: 'active',
      level: 'C1',
      plan: 'premium',
      joinDate: '2023-06-15',
      lastActive: '2024-01-20',
      totalSpent: 299.99,
      studyStreak: 45,
      totalStudyTime: 1250,
      completedLessons: 89,
      testScores: [85, 92, 88, 91],
      skillScores: {
        grammar: 88,
        vocabulary: 92,
        reading: 85,
        writing: 87,
        listening: 90,
        speaking: 86
      },
      achievements: 23,
      friends: 156,
      reports: 0,
      warnings: 0,
      isVerified: true,
      isPremium: true,
      location: 'New York, USA',
      timezone: 'America/New_York',
      deviceCount: 3,
      lastLoginIP: '192.168.1.100',
      registrationSource: 'google'
    },
    {
      id: 2,
      name: 'Michael Johnson',
      email: 'michael.j@example.com',
      phone: '+1 234-567-8902',
      avatar: null,
      status: 'active',
      level: 'B2',
      plan: 'free',
      joinDate: '2023-08-22',
      lastActive: '2024-01-19',
      totalSpent: 0,
      studyStreak: 12,
      totalStudyTime: 450,
      completedLessons: 34,
      testScores: [72, 78, 75, 80],
      skillScores: {
        grammar: 75,
        vocabulary: 78,
        reading: 72,
        writing: 74,
        listening: 76,
        speaking: 73
      },
      achievements: 8,
      friends: 45,
      reports: 0,
      warnings: 1,
      isVerified: false,
      isPremium: false,
      location: 'London, UK',
      timezone: 'Europe/London',
      deviceCount: 2,
      lastLoginIP: '192.168.1.101',
      registrationSource: 'email'
    },
    {
      id: 3,
      name: 'Emma Davis',
      email: 'emma.d@example.com',
      phone: '+1 234-567-8903',
      avatar: null,
      status: 'inactive',
      level: 'B1',
      plan: 'premium',
      joinDate: '2023-03-10',
      lastActive: '2023-12-15',
      totalSpent: 199.99,
      studyStreak: 0,
      totalStudyTime: 890,
      completedLessons: 56,
      testScores: [68, 72, 70, 69],
      skillScores: {
        grammar: 70,
        vocabulary: 72,
        reading: 68,
        writing: 69,
        listening: 71,
        speaking: 67
      },
      achievements: 15,
      friends: 89,
      reports: 1,
      warnings: 0,
      isVerified: true,
      isPremium: true,
      location: 'Toronto, Canada',
      timezone: 'America/Toronto',
      deviceCount: 1,
      lastLoginIP: '192.168.1.102',
      registrationSource: 'facebook'
    },
    {
      id: 4,
      name: 'Alex Rodriguez',
      email: 'alex.r@example.com',
      phone: '+1 234-567-8904',
      avatar: null,
      status: 'suspended',
      level: 'A2',
      plan: 'free',
      joinDate: '2023-11-05',
      lastActive: '2024-01-10',
      totalSpent: 0,
      studyStreak: 3,
      totalStudyTime: 120,
      completedLessons: 12,
      testScores: [55, 58, 52, 60],
      skillScores: {
        grammar: 58,
        vocabulary: 55,
        reading: 52,
        writing: 54,
        listening: 56,
        speaking: 50
      },
      achievements: 3,
      friends: 12,
      reports: 3,
      warnings: 2,
      isVerified: false,
      isPremium: false,
      location: 'Mexico City, Mexico',
      timezone: 'America/Mexico_City',
      deviceCount: 1,
      lastLoginIP: '192.168.1.103',
      registrationSource: 'email'
    },
    {
      id: 5,
      name: 'Lisa Wang',
      email: 'lisa.w@example.com',
      phone: '+1 234-567-8905',
      avatar: null,
      status: 'active',
      level: 'B2',
      plan: 'professional',
      joinDate: '2023-09-18',
      lastActive: '2024-01-20',
      totalSpent: 599.99,
      studyStreak: 67,
      totalStudyTime: 2340,
      completedLessons: 145,
      testScores: [88, 91, 89, 93],
      skillScores: {
        grammar: 91,
        vocabulary: 93,
        reading: 88,
        writing: 90,
        listening: 92,
        speaking: 89
      },
      achievements: 45,
      friends: 234,
      reports: 0,
      warnings: 0,
      isVerified: true,
      isPremium: true,
      location: 'Sydney, Australia',
      timezone: 'Australia/Sydney',
      deviceCount: 4,
      lastLoginIP: '192.168.1.104',
      registrationSource: 'referral'
    }
  ]);

  const [userStats, setUserStats] = useState({
    totalUsers: users.length,
    activeUsers: users.filter(u => u.status === 'active').length,
    inactiveUsers: users.filter(u => u.status === 'inactive').length,
    suspendedUsers: users.filter(u => u.status === 'suspended').length,
    premiumUsers: users.filter(u => u.plan !== 'free').length,
    newUsersThisMonth: 2,
    averageStudyTime: Math.round(users.reduce((acc, u) => acc + u.totalStudyTime, 0) / users.length),
    totalRevenue: users.reduce((acc, u) => acc + u.totalSpent, 0)
  });

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || user.status === selectedStatus;
    const matchesLevel = selectedLevel === 'all' || user.level === selectedLevel;
    const matchesPlan = selectedPlan === 'all' || user.plan === selectedPlan;
    
    return matchesSearch && matchesStatus && matchesLevel && matchesPlan;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.joinDate) - new Date(a.joinDate);
      case 'oldest':
        return new Date(a.joinDate) - new Date(b.joinDate);
      case 'name':
        return a.name.localeCompare(b.name);
      case 'revenue':
        return b.totalSpent - a.totalSpent;
      case 'activity':
        return new Date(b.lastActive) - new Date(a.lastActive);
      default:
        return 0;
    }
  });

  const handleUserAction = (userId, action) => {
    switch (action) {
      case 'suspend':
        setUsers(prev => prev.map(user => 
          user.id === userId ? { ...user, status: 'suspended' } : user
        ));
        break;
      case 'activate':
        setUsers(prev => prev.map(user => 
          user.id === userId ? { ...user, status: 'active' } : user
        ));
        break;
      case 'verify':
        setUsers(prev => prev.map(user => 
          user.id === userId ? { ...user, isVerified: true } : user
        ));
        break;
      case 'delete':
        setUsers(prev => prev.filter(user => user.id !== userId));
        break;
    }
  };

  const handleBulkAction = (action) => {
    selectedUsers.forEach(userId => {
      handleUserAction(userId, action);
    });
    setSelectedUsers([]);
  };

  const toggleUserSelection = (userId) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'success';
      case 'inactive': return 'warning';
      case 'suspended': return 'error';
      default: return 'default';
    }
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'A1': case 'A2': return 'success';
      case 'B1': case 'B2': return 'primary';
      case 'C1': case 'C2': return 'error';
      default: return 'default';
    }
  };

  const getPlanColor = (plan) => {
    switch (plan) {
      case 'free': return 'secondary';
      case 'premium': return 'primary';
      case 'professional': return 'error';
      default: return 'default';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const formatStudyTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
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
                  Users Management
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  Manage and monitor all platform users
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Export CSV
                </Button>
                <Button>
                  <UserPlus className="w-4 h-4 mr-2" />
                  Add User
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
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
                      {userStats.totalUsers}
                    </p>
                    <p className="text-sm text-green-600">+{userStats.newUsersThisMonth} this month</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Active Users</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      {userStats.activeUsers}
                    </p>
                    <p className="text-sm text-gray-600">
                      {Math.round((userStats.activeUsers / userStats.totalUsers) * 100)}% of total
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                    <Shield className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Premium Users</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      {userStats.premiumUsers}
                    </p>
                    <p className="text-sm text-gray-600">
                      ${userStats.totalRevenue.toLocaleString()} revenue
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Avg Study Time</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      {formatStudyTime(userStats.averageStudyTime)}
                    </p>
                    <p className="text-sm text-gray-600">Per user</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-6"
          >
            <Tabs
              tabs={[
                { id: 'all-users', label: 'All Users', icon: Users },
                { id: 'active', label: 'Active', icon: CheckCircle },
                { id: 'inactive', label: 'Inactive', icon: XCircle },
                { id: 'suspended', label: 'Suspended', icon: Ban }
              ]}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </motion.div>

          {/* Filters and Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white dark:bg-gray-800 rounded-lg p-4 mb-6"
          >
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex-1 min-w-64">
                <Input
                  placeholder="Search users..."
                  icon={<Search className="w-5 h-5" />}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="suspended">Suspended</option>
              </select>
              
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm"
              >
                <option value="all">All Levels</option>
                <option value="A1">A1</option>
                <option value="A2">A2</option>
                <option value="B1">B1</option>
                <option value="B2">B2</option>
                <option value="C1">C1</option>
                <option value="C2">C2</option>
              </select>
              
              <select
                value={selectedPlan}
                onChange={(e) => setSelectedPlan(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm"
              >
                <option value="all">All Plans</option>
                <option value="free">Free</option>
                <option value="premium">Premium</option>
                <option value="professional">Professional</option>
              </select>
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="name">Name A-Z</option>
                <option value="revenue">Highest Revenue</option>
                <option value="activity">Last Active</option>
              </select>
              
              <div className="text-sm text-gray-600 dark:text-gray-400 ml-auto">
                {filteredUsers.length} users found
              </div>
            </div>
            
            {/* Bulk Actions */}
            {selectedUsers.length > 0 && (
              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {selectedUsers.length} users selected
                </span>
                <Button variant="outline" size="sm" onClick={() => handleBulkAction('activate')}>
                  <CheckCircle className="w-4 h-4 mr-1" />
                  Activate
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleBulkAction('suspend')}>
                  <Ban className="w-4 h-4 mr-1" />
                  Suspend
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleBulkAction('verify')}>
                  <Shield className="w-4 h-4 mr-1" />
                  Verify
                </Button>
                <Button variant="danger" size="sm" onClick={() => handleBulkAction('delete')}>
                  <Trash2 className="w-4 h-4 mr-1" />
                  Delete
                </Button>
              </div>
            )}
          </motion.div>

          {/* Users Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-12">
                        <input
                          type="checkbox"
                          checked={selectedUsers.length === filteredUsers.length}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedUsers(filteredUsers.map(u => u.id));
                            } else {
                              setSelectedUsers([]);
                            }
                          }}
                          className="rounded border-gray-300"
                        />
                      </TableHead>
                      <TableHead>User</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Level</TableHead>
                      <TableHead>Plan</TableHead>
                      <TableHead>Joined</TableHead>
                      <TableHead>Last Active</TableHead>
                      <TableHead>Study Time</TableHead>
                      <TableHead>Revenue</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell>
                          <input
                            type="checkbox"
                            checked={selectedUsers.includes(user.id)}
                            onChange={() => toggleUserSelection(user.id)}
                            className="rounded border-gray-300"
                          />
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar
                              src={user.avatar}
                              fallback={user.name.charAt(0)}
                              size="sm"
                            />
                            <div>
                              <div className="flex items-center gap-2">
                                <p className="font-medium text-gray-900 dark:text-gray-100">
                                  {user.name}
                                </p>
                                {user.isVerified && (
                                  <Shield className="w-4 h-4 text-blue-500" />
                                )}
                                {user.reports > 0 && (
                                  <AlertCircle className="w-4 h-4 text-red-500" />
                                )}
                              </div>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {user.email}
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={getStatusColor(user.status)}>
                            {user.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={getLevelColor(user.level)}>
                            {user.level}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={getPlanColor(user.plan)}>
                            {user.plan}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="text-sm">{formatDate(user.joinDate)}</p>
                            <p className="text-xs text-gray-600 dark:text-gray-400">
                              {user.registrationSource}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="text-sm">{formatDate(user.lastActive)}</p>
                            <p className="text-xs text-gray-600 dark:text-gray-400">
                              {user.location}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="text-sm font-medium">{formatStudyTime(user.totalStudyTime)}</p>
                            <p className="text-xs text-gray-600 dark:text-gray-400">
                              Streak: {user.studyStreak} days
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <p className="font-medium">
                            ${user.totalSpent}
                          </p>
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

          {/* No Results */}
          {filteredUsers.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-12"
            >
              <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                No users found
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Try adjusting your filters or search terms
              </p>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminUsersPage;
