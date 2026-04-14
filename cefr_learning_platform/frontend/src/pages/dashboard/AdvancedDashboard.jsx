import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  Calendar,
  Clock,
  Target,
  BookOpen,
  Mic,
  Headphones,
  Film,
  Award,
  Flame,
  Coins,
  Star,
  Users,
  MessageSquare,
  BarChart3,
  Activity,
  Brain,
  Zap,
  CheckCircle,
  AlertCircle,
  Play,
  ArrowRight,
  Bell,
  Settings,
  Search,
  Filter,
  Download,
  Share2,
  Volume2,
  Heart,
  Bookmark,
  Trophy,
  Target as TargetIcon,
  Globe,
  Languages,
  PenTool,
  Eye,
  Timer,
  Sparkles,
  Rocket,
  Shield,
  Crown
} from 'lucide-react';
import { cn } from '../../utils/cn';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { ProgressBar, CircularProgress } from '../../components/ui/Progress';
import { Avatar } from '../../components/ui/Avatar';

const AdvancedDashboard = () => {
  const [activeTimeRange, setActiveTimeRange] = useState('week');
  const [selectedSkill, setSelectedSkill] = useState('all');
  const [notifications, setNotifications] = useState(3);
  const [showNotifications, setShowNotifications] = useState(false);

  // User data
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    avatar: '/api/avatar/john',
    level: 'B1',
    levelProgress: 65,
    xp: 4890,
    xpToNext: 5500,
    coins: 1245,
    streak: 45,
    longestStreak: 67,
    rank: 42,
    studyTimeToday: 45,
    weeklyGoal: 210, // 30 min/day * 7 days
    weeklyProgress: 67,
    joinedDate: '2024-01-15',
    subscription: 'premium'
  });

  // Skills data
  const [skills, setSkills] = useState({
    grammar: 75,
    vocabulary: 68,
    reading: 82,
    writing: 71,
    listening: 64,
    speaking: 58
  });

  // Weekly activity data
  const [weeklyActivity] = useState([
    { day: 'Mon', minutes: 45, lessons: 2, xp: 120 },
    { day: 'Tue', minutes: 30, lessons: 1, xp: 85 },
    { day: 'Wed', minutes: 60, lessons: 3, xp: 180 },
    { day: 'Thu', minutes: 25, lessons: 1, xp: 70 },
    { day: 'Fri', minutes: 40, lessons: 2, xp: 110 },
    { day: 'Sat', minutes: 55, lessons: 2, xp: 160 },
    { day: 'Sun', minutes: 35, lessons: 1, xp: 95 }
  ]);

  // Recommended content
  const [recommendations, setRecommendations] = useState([
    {
      id: 1,
      type: 'lesson',
      title: 'Advanced Grammar: Conditionals',
      description: 'Master conditional sentences for fluent communication',
      level: 'B1',
      duration: 45,
      difficulty: 'medium',
      priority: 'high',
      reason: 'Based on your grammar score',
      thumbnail: '/api/lesson/conditionals',
      category: 'Grammar',
      estimatedXP: 50
    },
    {
      id: 2,
      type: 'speaking',
      title: 'Job Interview Practice',
      description: 'Practice common interview questions and answers',
      level: 'B1',
      duration: 30,
      difficulty: 'hard',
      priority: 'high',
      reason: 'Improve your speaking skills',
      thumbnail: '/api/speaking/interview',
      category: 'Speaking',
      estimatedXP: 75
    },
    {
      id: 3,
      type: 'movie',
      title: 'The Social Network - Business English',
      description: 'Learn business vocabulary through this engaging film',
      level: 'B2',
      duration: 120,
      difficulty: 'medium',
      priority: 'medium',
      reason: 'Expand your business vocabulary',
      thumbnail: '/api/movie/social-network',
      category: 'Entertainment',
      estimatedXP: 100
    },
    {
      id: 4,
      type: 'vocabulary',
      title: 'Business Vocabulary Set',
      description: '50 essential business terms and phrases',
      level: 'B1-B2',
      duration: 20,
      difficulty: 'easy',
      priority: 'medium',
      reason: 'Complement your business learning',
      thumbnail: '/api/vocabulary/business',
      category: 'Vocabulary',
      estimatedXP: 35
    }
  ]);

  // Recent achievements
  const [recentAchievements] = useState([
    {
      id: 1,
      name: 'Grammar Expert',
      description: 'Completed all B1 grammar lessons',
      icon: Award,
      earnedAt: '2 hours ago',
      rarity: 'rare',
      points: 200
    },
    {
      id: 2,
      name: 'Week Warrior',
      description: '7-day study streak achieved',
      icon: Flame,
      earnedAt: '1 day ago',
      rarity: 'common',
      points: 50
    },
    {
      id: 3,
      name: 'Vocabulary Master',
      description: 'Learned 100 new words this week',
      icon: BookOpen,
      earnedAt: '3 days ago',
      rarity: 'epic',
      points: 300
    }
  ]);

  // Upcoming events
  const [upcomingEvents] = useState([
    {
      id: 1,
      type: 'live_class',
      title: 'Business English Workshop',
      teacher: 'Sarah Johnson',
      time: 'Today, 3:00 PM',
      duration: 60,
      level: 'B1-B2',
      participants: 12,
      maxParticipants: 20
    },
    {
      id: 2,
      type: 'test',
      title: 'Weekly Progress Test',
      time: 'Tomorrow, 10:00 AM',
      duration: 30,
      level: 'Personalized',
      participants: null
    },
    {
      id: 3,
      type: 'challenge',
      title: 'Speaking Challenge Weekend',
      time: 'Friday, All Day',
      duration: 1440,
      level: 'All Levels',
      participants: 234
    }
  ]);

  // Friend activity
  const [friendActivity] = useState([
    {
      user: { name: 'Sarah Johnson', avatar: '/api/avatar/sarah' },
      action: 'completed B2 level test',
      time: '2 hours ago',
      achievement: 'Score: 88%',
      xp: 250
    },
    {
      user: { name: 'Mike Chen', avatar: '/api/avatar/mike' },
      action: 'earned Speaking badge',
      time: '5 hours ago',
      achievement: 'Advanced Speaker',
      xp: 100
    },
    {
      user: { name: 'Emma Wilson', avatar: '/api/avatar/emma' },
      action: 'reached 100-day streak',
      time: '1 day ago',
      achievement: 'Dedicated Learner',
      xp: 500
    }
  ]);

  const notificationsList = [
    { id: 1, type: 'achievement', title: 'New badge earned!', message: 'Grammar Expert', time: '2h ago', read: false },
    { id: 2, type: 'reminder', title: 'Live class starting soon', message: 'Business English Workshop', time: '30m ago', read: false },
    { id: 3, type: 'social', title: 'Sarah mentioned you', message: 'In a discussion about grammar', time: '1h ago', read: false }
  ];

  const getSkillColor = (skill) => {
    const score = skills[skill];
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600';
      case 'medium': return 'text-yellow-600';
      case 'hard': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const markNotificationAsRead = (id) => {
    setNotifications(prev => Math.max(0, prev - 1));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user.name}!</h1>
            <div className="flex items-center space-x-2">
              <Flame className="w-5 h-5 text-orange-500" />
              <span className="font-semibold text-orange-600">{user.streak} day streak</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search lessons, movies, tests..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent w-64"
              />
            </div>
            
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <Bell className="w-5 h-5" />
                {notifications > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {notifications}
                  </span>
                )}
              </button>
              
              <AnimatePresence>
                {showNotifications && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 z-50"
                  >
                    <div className="p-4 border-b border-gray-200">
                      <h3 className="font-semibold text-gray-900">Notifications</h3>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notificationsList.map((notification) => (
                        <div
                          key={notification.id}
                          className="p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                          onClick={() => markNotificationAsRead(notification.id)}
                        >
                          <div className="flex items-start space-x-3">
                            <div className={cn(
                              "w-2 h-2 rounded-full mt-2",
                              notification.type === 'achievement' ? "bg-yellow-500" :
                              notification.type === 'reminder' ? "bg-blue-500" :
                              "bg-green-500"
                            )} />
                            <div className="flex-1">
                              <p className="font-medium text-gray-900 text-sm">{notification.title}</p>
                              <p className="text-gray-600 text-xs">{notification.message}</p>
                              <p className="text-gray-400 text-xs mt-1">{notification.time}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            {/* User Menu */}
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <Coins className="w-5 h-5 text-yellow-500" />
                <span className="font-semibold">{user.coins}</span>
              </div>
              <div className="relative">
                <Avatar src={user.avatar} alt={user.name} size="md" />
                {user.subscription === 'premium' && (
                  <div className="absolute -top-1 -right-1">
                    <Crown className="w-4 h-4 text-yellow-500" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200 min-h-screen p-6">
          <nav className="space-y-2">
            {[
              { icon: BarChart3, label: 'Overview', active: true },
              { icon: BookOpen, label: 'Lessons' },
              { icon: Mic, label: 'Speaking' },
              { icon: Headphones, label: 'Listening' },
              { icon: Film, label: 'Movies' },
              { icon: Target, label: 'Tests' },
              { icon: Users, label: 'Social' },
              { icon: Award, label: 'Achievements' }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  className={cn(
                    "w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors",
                    item.active
                      ? "bg-primary-50 text-primary-700 border-l-4 border-primary-500"
                      : "text-gray-700 hover:bg-gray-50"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Level</p>
                  <p className="text-2xl font-bold text-gray-900">{user.level}</p>
                </div>
              </div>
              <ProgressBar value={user.levelProgress} />
              <p className="text-xs text-gray-500 mt-2">{user.xp}/{user.xpToNext} XP to next level</p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Coins className="w-6 h-6 text-yellow-600" />
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Coins</p>
                  <p className="text-2xl font-bold text-gray-900">{user.coins}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2 text-sm text-green-600">
                <TrendingUp className="w-4 h-4" />
                <span>+20 today</span>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Flame className="w-6 h-6 text-orange-600" />
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Streak</p>
                  <p className="text-2xl font-bold text-gray-900">{user.streak}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <Clock className="w-4 h-4" />
                <span>Best: {user.longestStreak} days</span>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Star className="w-6 h-6 text-purple-600" />
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">XP</p>
                  <p className="text-2xl font-bold text-gray-900">{user.xp.toLocaleString()}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2 text-sm text-blue-600">
                <Award className="w-4 h-4" />
                <span>Rank #{user.rank}</span>
              </div>
            </Card>
          </div>

          {/* Daily Goal Progress */}
          <Card className="p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Daily Goal</h2>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Target: 30 min/day</span>
                <Badge variant={user.studyTimeToday >= 30 ? 'success' : 'warning'}>
                  {user.studyTimeToday >= 30 ? 'Achieved' : 'In Progress'}
                </Badge>
              </div>
            </div>
            
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Today's Progress</span>
                <span className="font-medium">{user.studyTimeToday}/30 minutes</span>
              </div>
              <ProgressBar value={(user.studyTimeToday / 30) * 100} />
            </div>
            
            <div className="grid grid-cols-7 gap-2">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (
                <div
                  key={day}
                  className={cn(
                    "text-center p-2 rounded-lg text-sm font-medium",
                    weeklyActivity[index]?.minutes >= 30
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-500"
                  )}
                >
                  {day}
                  <div className="text-xs mt-1">
                    {weeklyActivity[index]?.minutes || 0}m
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Skills Radar */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Skills Overview</h2>
              
              <div className="space-y-4">
                {Object.entries(skills).map(([skill, score]) => (
                  <div key={skill}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700 capitalize">
                        {skill}
                      </span>
                      <Badge variant="outline" size="sm" className={getSkillColor(skill)}>
                        {score}%
                      </Badge>
                    </div>
                    <ProgressBar value={score} />
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-2 text-blue-700">
                  <Brain className="w-5 h-5" />
                  <span className="text-sm font-medium">AI Recommendation</span>
                </div>
                <p className="text-sm text-blue-600 mt-1">
                  Focus on speaking practice to improve your overall fluency
                </p>
              </div>
            </Card>

            {/* Recommended Content */}
            <Card className="p-6 lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Recommended for You</h2>
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </div>
              
              <div className="space-y-4">
                {recommendations.map((item) => {
                  return (
                    <div key={item.id} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                      <div className="w-16 h-16 bg-gray-200 rounded-lg flex-shrink-0" />
                      
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-gray-900">{item.title}</h3>
                            <p className="text-sm text-gray-600">{item.description}</p>
                          </div>
                          <Badge variant="outline" size="sm" className={getPriorityColor(item.priority)}>
                            {item.priority}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span className={cn("font-medium", getDifficultyColor(item.difficulty))}>
                            {item.difficulty}
                          </span>
                          <span>{item.duration} min</span>
                          <span>{item.estimatedXP} XP</span>
                          <Badge variant="outline" size="sm">{item.level}</Badge>
                        </div>
                        
                        <div className="flex items-center justify-between mt-3">
                          <p className="text-xs text-gray-500">
                            <Sparkles className="w-3 h-3 inline mr-1" />
                            {item.reason}
                          </p>
                          <Button size="sm">
                            <Play className="w-4 h-4 mr-1" />
                            Start
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Recent Achievements & Upcoming Events */}
          <div className="grid lg:grid-cols-2 gap-8 mt-8">
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Achievements</h2>
              
              <div className="space-y-3">
                {recentAchievements.map((achievement) => {
                  const Icon = achievement.icon;
                  return (
                    <div key={achievement.id} className="flex items-start space-x-3">
                      <div className={cn(
                        "w-10 h-10 rounded-lg flex items-center justify-center",
                        achievement.rarity === 'legendary' ? "bg-yellow-100" :
                        achievement.rarity === 'epic' ? "bg-purple-100" :
                        achievement.rarity === 'rare' ? "bg-blue-100" :
                        "bg-gray-100"
                      )}>
                        <Icon className={cn(
                          "w-5 h-5",
                          achievement.rarity === 'legendary' ? "text-yellow-600" :
                          achievement.rarity === 'epic' ? "text-purple-600" :
                          achievement.rarity === 'rare' ? "text-blue-600" :
                          "text-gray-600"
                        )} />
                      </div>
                      
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{achievement.name}</h4>
                        <p className="text-sm text-gray-600">{achievement.description}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-xs text-gray-500">{achievement.earnedAt}</span>
                          <Badge variant="outline" size="sm">+{achievement.points} XP</Badge>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Upcoming Events</h2>
              
              <div className="space-y-4">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center",
                      event.type === 'live_class' ? "bg-blue-100" :
                      event.type === 'test' ? "bg-green-100" :
                      "bg-purple-100"
                    )}>
                      {event.type === 'live_class' ? (
                        <Users className="w-5 h-5 text-blue-600" />
                      ) : event.type === 'test' ? (
                        <Target className="w-5 h-5 text-green-600" />
                      ) : (
                        <Trophy className="w-5 h-5 text-purple-600" />
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{event.title}</h4>
                      <div className="flex items-center space-x-3 text-sm text-gray-600 mt-1">
                        <span>{event.time}</span>
                        <span>•</span>
                        <span>{event.duration} min</span>
                        <span>•</span>
                        <Badge variant="outline" size="sm">{event.level}</Badge>
                      </div>
                      {event.participants && (
                        <div className="flex items-center space-x-2 mt-2">
                          <Users className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">
                            {event.participants}/{event.maxParticipants} joined
                          </span>
                        </div>
                      )}
                    </div>
                    
                    <Button size="sm" variant="outline">
                      {event.type === 'live_class' ? 'Join' : event.type === 'test' ? 'Prepare' : 'Participate'}
                    </Button>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Friend Activity */}
          <Card className="p-6 mt-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Friend Activity</h2>
            
            <div className="space-y-3">
              {friendActivity.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <Avatar src={activity.user.avatar} alt={activity.user.name} size="sm" />
                  
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">
                      <span className="font-medium">{activity.user.name}</span> {activity.action}
                    </p>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-xs text-gray-500">{activity.time}</span>
                      <Badge variant="outline" size="sm">{activity.achievement}</Badge>
                      <span className="text-xs text-primary-600">+{activity.xp} XP</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default AdvancedDashboard;
