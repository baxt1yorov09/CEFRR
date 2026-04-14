import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  MapPin, 
  Edit, 
  Camera, 
  Award, 
  TrendingUp, 
  Clock, 
  Target, 
  BookOpen, 
  Film, 
  Mic, 
  FileText, 
  Settings, 
  Shield, 
  Bell, 
  Globe, 
  Palette, 
  Lock,
  CheckCircle,
  Star,
  Trophy,
  Flame,
  Coins,
  Activity,
  BarChart3,
  Download,
  Share2,
  Users,
  MessageSquare,
  Heart,
  Bookmark,
  LogOut
} from 'lucide-react';

import { TopNavbar, Sidebar } from '../../components/ui/Navigation';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { LevelBadge } from '../../components/ui/Badge';
import { ProgressBar, CircularProgress } from '../../components/ui/Progress';
import { Avatar } from '../../components/ui/Avatar';
import { Tabs } from '../../components/ui/Navigation';

const ProfilePage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('profile');
  const [activeTab, setActiveTab] = useState('overview');
  const [isEditing, setIsEditing] = useState(false);
  const [selectedAvatar, setSelectedAvatar] = useState(null);

  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 234 567 8900',
    dateOfBirth: '1990-01-15',
    country: 'United States',
    city: 'New York',
    bio: 'Passionate about learning English and connecting with people from around the world. Currently working towards B2 level proficiency.',
    level: 'B1',
    targetLevel: 'B2',
    dailyGoalMinutes: 30,
    coins: 245,
    xp: 1245,
    currentStreak: 15,
    longestStreak: 32,
    avatar: null,
    status: 'online',
    joinDate: '2023-06-15',
    lastActive: '2024-01-20',
    preferences: {
      language: 'English',
      timezone: 'EST',
      notifications: true,
      darkMode: false,
      publicProfile: true
    }
  });

  const [stats, setStats] = useState({
    totalStudyTime: 156,
    completedLessons: 42,
    completedTests: 12,
    certificatesEarned: 5,
    averageScore: 78,
    bestScore: 92,
    vocabularyWords: 850,
    speakingMinutes: 45,
    readingMinutes: 120,
    writingMinutes: 30,
    listeningMinutes: 60,
    grammarExercises: 89
  });

  const [achievements, setAchievements] = useState([
    {
      id: 1,
      title: 'Week Warrior',
      description: '7-day study streak',
      icon: Flame,
      earned: '2024-01-20',
      progress: 100,
      category: 'streak'
    },
    {
      id: 2,
      title: 'Grammar Guru',
      description: 'Complete 50 grammar exercises',
      icon: BookOpen,
      earned: '2024-01-18',
      progress: 100,
      category: 'skill'
    },
    {
      id: 3,
      title: 'Social Butterfly',
      description: 'Make 10 friends',
      icon: Users,
      earned: '2024-01-15',
      progress: 100,
      category: 'social'
    },
    {
      id: 4,
      title: 'Test Master',
      description: 'Score 90% on 5 tests',
      icon: Award,
      earned: '2024-01-10',
      progress: 80,
      category: 'achievement'
    },
    {
      id: 5,
      title: 'Vocabulary Builder',
      description: 'Learn 1000 words',
      icon: BookOpen,
      earned: null,
      progress: 85,
      category: 'skill'
    },
    {
      id: 6,
      title: 'Speaking Champion',
      description: 'Complete 20 speaking exercises',
      icon: Mic,
      earned: null,
      progress: 65,
      category: 'skill'
    }
  ]);

  const [recentActivity, setRecentActivity] = useState([
    {
      id: 1,
      type: 'lesson',
      title: 'Advanced Grammar: Conditionals',
      time: '2 hours ago',
      score: 85,
      icon: BookOpen
    },
    {
      id: 2,
      type: 'test',
      title: 'Grammar Assessment',
      time: '1 day ago',
      score: 78,
      icon: FileText
    },
    {
      id: 3,
      type: 'speaking',
      title: 'Daily Conversation Practice',
      time: '2 days ago',
      score: 82,
      icon: Mic
    },
    {
      id: 4,
      type: 'movie',
      title: 'The Social Network',
      time: '3 days ago',
      score: null,
      icon: Film
    }
  ]);

  const [friends, setFriends] = useState([
    {
      id: 1,
      name: 'Sarah Chen',
      level: 'C1',
      avatar: null,
      status: 'online',
      lastActive: 'Active now'
    },
    {
      id: 2,
      name: 'Mike Johnson',
      level: 'B2',
      avatar: null,
      status: 'online',
      lastActive: 'Active 5 min ago'
    },
    {
      id: 3,
      name: 'Emma Davis',
      level: 'B1',
      avatar: null,
      status: 'offline',
      lastActive: 'Active 2 hours ago'
    },
    {
      id: 4,
      name: 'Alex Kim',
      level: 'B1',
      avatar: null,
      status: 'online',
      lastActive: 'Active 30 min ago'
    }
  ]);

  const [certificates, setCertificates] = useState([
    {
      id: 1,
      title: 'B1 Level Certificate',
      issuedDate: '2024-01-15',
      score: 85,
      level: 'B1',
      skills: ['Grammar', 'Vocabulary', 'Reading', 'Writing', 'Listening', 'Speaking']
    },
    {
      id: 2,
      title: 'Grammar Excellence',
      issuedDate: '2024-01-10',
      score: 92,
      level: 'B1',
      skills: ['Grammar']
    },
    {
      id: 3,
      title: 'Speaking Proficiency',
      issuedDate: '2024-01-05',
      score: 88,
      level: 'B1',
      skills: ['Speaking', 'Pronunciation']
    }
  ]);

  const handleSaveProfile = () => {
    setIsEditing(false);
    // Save logic here
  };

  const handleAvatarChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedAvatar(URL.createObjectURL(file));
    }
  };

  const getActivityIcon = (type) => {
    const icons = {
      lesson: BookOpen,
      test: FileText,
      speaking: Mic,
      movie: Film,
      book: BookOpen,
      vocabulary: BookOpen
    };
    return icons[type] || Activity;
  };

  const getAchievementColor = (category) => {
    const colors = {
      streak: 'orange',
      skill: 'blue',
      social: 'green',
      achievement: 'purple'
    };
    return colors[category] || 'gray';
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Navigation */}
      <TopNavbar
        user={user}
        isSidebarOpen={isSidebarOpen}
        onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />
      
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeItem={activeItem}
        onItemClick={setActiveItem}
        user={user}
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
              <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                My Profile
              </h1>
              <Button
                variant={isEditing ? 'primary' : 'outline'}
                onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
              >
                {isEditing ? (
                  <>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Save Changes
                  </>
                ) : (
                  <>
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Profile
                  </>
                )}
              </Button>
            </div>
          </motion.div>

          {/* Profile Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <Card className="overflow-hidden">
              <div className="bg-gradient-to-r from-primary-500 to-primary-600 p-8">
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  {/* Avatar */}
                  <div className="relative">
                    <Avatar
                      src={selectedAvatar || user.avatar}
                      fallback={user.name.charAt(0)}
                      size="3xl"
                      status={user.status}
                    />
                    {isEditing && (
                      <label className="absolute bottom-0 right-0 w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                        <Camera className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleAvatarChange}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>

                  {/* Basic Info */}
                  <div className="flex-1 text-center sm:text-left">
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-2xl font-bold text-white">
                        {isEditing ? (
                          <Input
                            value={user.name}
                            onChange={(e) => setUser({...user, name: e.target.value})}
                            className="bg-white/20 border-white/30 text-white placeholder-white/70"
                          />
                        ) : (
                          user.name
                        )}
                      </h2>
                      <LevelBadge level={user.level} />
                      <Badge variant="secondary" className="bg-white/20 border-white/30 text-white">
                        {user.status}
                      </Badge>
                    </div>
                    
                    {isEditing ? (
                      <Input
                        value={user.bio}
                        onChange={(e) => setUser({...user, bio: e.target.value})}
                        className="bg-white/20 border-white/30 text-white placeholder-white/70 mb-4"
                        placeholder="Tell us about yourself..."
                      />
                    ) : (
                      <p className="text-white/80 mb-4">{user.bio}</p>
                    )}

                    <div className="flex flex-wrap gap-4 text-sm text-white/90">
                      <div className="flex items-center gap-1">
                        <Mail className="w-4 h-4" />
                        {isEditing ? (
                          <Input
                            value={user.email}
                            onChange={(e) => setUser({...user, email: e.target.value})}
                            className="bg-white/20 border-white/30 text-white placeholder-white/70 w-48"
                          />
                        ) : (
                          user.email
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {user.city}, {user.country}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Joined {new Date(user.joinDate).toLocaleDateString()}
                      </div>
                    </div>
                  </div>

                  {/* Quick Stats */}
                  <div className="flex flex-col gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">{user.coins}</div>
                      <div className="text-white/80 text-sm">🪙 Coins</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">{user.xp}</div>
                      <div className="text-white/80 text-sm">⭐ XP</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">{user.currentStreak}</div>
                      <div className="text-white/80 text-sm">🔥 Streak</div>
                    </div>
                  </div>
                </div>
              </div>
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
                { id: 'overview', label: 'Overview' },
                { id: 'achievements', label: 'Achievements' },
                { id: 'activity', label: 'Activity' },
                { id: 'friends', label: 'Friends' },
                { id: 'certificates', label: 'Certificates' }
              ]}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </motion.div>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Learning Progress */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="lg:col-span-2 space-y-6"
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5" />
                      Learning Progress
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                      <div className="text-center">
                        <CircularProgress value={75} size={80} />
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Grammar</p>
                      </div>
                      <div className="text-center">
                        <CircularProgress value={82} size={80} />
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Vocabulary</p>
                      </div>
                      <div className="text-center">
                        <CircularProgress value={68} size={80} />
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Reading</p>
                      </div>
                      <div className="text-center">
                        <CircularProgress value={58} size={80} />
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Speaking</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium">Level Progress</span>
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            {user.level} → {user.targetLevel}
                          </span>
                        </div>
                        <ProgressBar value={75} max={100} showLabel />
                      </div>

                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium">Daily Goal</span>
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            {user.dailyGoalMinutes} min
                          </span>
                        </div>
                        <ProgressBar value={60} max={100} showLabel />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Study Statistics */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5" />
                      Study Statistics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                          {stats.totalStudyTime}
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Total Hours</p>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                          {stats.completedLessons}
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Lessons</p>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                          {stats.completedTests}
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Tests</p>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                          {stats.averageScore}%
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Avg Score</p>
                      </div>
                    </div>

                    <div className="mt-6 space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Reading</span>
                        <div className="flex items-center gap-2">
                          <ProgressBar value={75} max={100} size="sm" className="w-32" />
                          <span className="text-sm">{stats.readingMinutes} min</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Listening</span>
                        <div className="flex items-center gap-2">
                          <ProgressBar value={60} max={100} size="sm" className="w-32" />
                          <span className="text-sm">{stats.listeningMinutes} min</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Speaking</span>
                        <div className="flex items-center gap-2">
                          <ProgressBar value={45} max={100} size="sm" className="w-32" />
                          <span className="text-sm">{stats.speakingMinutes} min</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Writing</span>
                        <div className="flex items-center gap-2">
                          <ProgressBar value={30} max={100} size="sm" className="w-32" />
                          <span className="text-sm">{stats.writingMinutes} min</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Quick Actions & Settings */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="space-y-6"
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <Button variant="outline" className="w-full justify-start">
                        <Share2 className="w-4 h-4 mr-3" />
                        Share Profile
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Download className="w-4 h-4 mr-3" />
                        Download Data
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Shield className="w-4 h-4 mr-3" />
                        Privacy Settings
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Bell className="w-4 h-4 mr-3" />
                        Notification Settings
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Goals</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium">Target Level</span>
                          <LevelBadge level={user.targetLevel} />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium">Daily Goal</span>
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            {user.dailyGoalMinutes} min
                          </span>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium">Vocabulary Goal</span>
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            1000 words
                          </span>
                        </div>
                        <ProgressBar value={85} max={100} size="sm" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          )}

          {/* Achievements Tab */}
          {activeTab === 'achievements' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {achievements.map((achievement) => {
                  const Icon = achievement.icon;
                  return (
                    <Card key={achievement.id} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className={`w-12 h-12 bg-${getAchievementColor(achievement.category)}-100 dark:bg-${getAchievementColor(achievement.category)}-900 rounded-lg flex items-center justify-center`}>
                            <Icon className="w-6 h-6 text-${getAchievementColor(achievement.category)}-600 dark:text-${getAchievementColor(achievement.category)}-400" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-medium text-gray-900 dark:text-gray-100">
                              {achievement.title}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {achievement.description}
                            </p>
                            {achievement.earned && (
                              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                                Earned {new Date(achievement.earned).toLocaleDateString()}
                              </p>
                            )}
                          </div>
                        </div>
                        
                        <div className="mt-4">
                          <ProgressBar value={achievement.progress} max={100} size="sm" />
                          <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                            {achievement.progress}% complete
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Activity Tab */}
          {activeTab === 'activity' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivity.map((activity) => {
                      const Icon = getActivityIcon(activity.type);
                      return (
                        <div key={activity.id} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                            <Icon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-gray-900 dark:text-gray-100">
                              {activity.title}
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {activity.time}
                            </p>
                          </div>
                          {activity.score && (
                            <Badge variant="outline">
                              {activity.score}%
                            </Badge>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Friends Tab */}
          {activeTab === 'friends' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {friends.map((friend) => (
                  <Card key={friend.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <Avatar
                          src={friend.avatar}
                          fallback={friend.name.charAt(0)}
                          size="lg"
                          status={friend.status}
                        />
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900 dark:text-gray-100">
                            {friend.name}
                          </h3>
                          <LevelBadge level={friend.level} />
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {friend.lastActive}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex gap-2 mt-4">
                        <Button variant="outline" size="sm" className="flex-1">
                          <MessageSquare className="w-4 h-4 mr-1" />
                          Message
                        </Button>
                        <Button variant="outline" size="sm">
                          <Users className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {/* Certificates Tab */}
          {activeTab === 'certificates' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="space-y-6">
                {certificates.map((certificate) => (
                  <Card key={certificate.id}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                              {certificate.title}
                            </h3>
                            <LevelBadge level={certificate.level} />
                            <Badge variant="success">
                              <Award className="w-3 h-3 mr-1" />
                              Certified
                            </Badge>
                          </div>
                          
                          <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                            <span>Score: {certificate.score}%</span>
                            <span>•</span>
                            <span>Issued: {new Date(certificate.issuedDate).toLocaleDateString()}</span>
                          </div>
                          
                          <div className="flex flex-wrap gap-2">
                            {certificate.skills.map((skill, index) => (
                              <Badge key={index} variant="outline" size="sm">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <Button variant="outline">
                            <Download className="w-4 h-4 mr-1" />
                            Download
                          </Button>
                          <Button variant="outline">
                            <Share2 className="w-4 h-4 mr-1" />
                            Share
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ProfilePage;
