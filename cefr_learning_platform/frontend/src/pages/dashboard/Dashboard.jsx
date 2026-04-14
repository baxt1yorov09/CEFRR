import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Users, 
  TrendingUp, 
  Award, 
  Clock,
  Target,
  Zap,
  Calendar,
  ChevronRight,
  Bell,
  Search,
  Settings,
  LogOut,
  Home,
  Mic,
  Video,
  Headphones,
  PenTool,
  MessageCircle,
  Star,
  Flame,
  Coins,
  Trophy
} from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { cn } from '../../utils/cn';

const Dashboard = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState(3);
  const [userStats, setUserStats] = useState({
    currentLevel: 'B1',
    coins: 245,
    streak: 15,
    xp: 1245,
    levelProgress: 65
  });

  const [dailyGoal, setDailyGoal] = useState({
    target: 30,
    completed: 18,
    activities: [
      { name: 'Vocabulary Practice', completed: true, minutes: 10, coins: 10 },
      { name: 'Speaking Exercise', completed: true, minutes: 8, coins: 15 },
      { name: 'Reading', completed: false, minutes: 0, coins: 0 },
      { name: 'Listening', completed: false, minutes: 0, coins: 0 }
    ]
  });

  const [nextLessons, setNextLessons] = useState([
    { id: 1, title: 'Complete Speaking Lesson 15', duration: 15, coins: 20, priority: 'high' },
    { id: 2, title: 'Watch "Friends" Episode 3', duration: 20, coins: 15, priority: 'medium' },
    { id: 3, title: 'Take Weekly Progress Test', duration: 30, coins: 50, priority: 'low' }
  ]);

  const [weeklyData, setWeeklyData] = useState([
    { day: 'Mon', minutes: 25 },
    { day: 'Tue', minutes: 30 },
    { day: 'Wed', minutes: 15 },
    { day: 'Thu', minutes: 45 },
    { day: 'Fri', minutes: 20 },
    { day: 'Sat', minutes: 35 },
    { day: 'Sun', minutes: 18 }
  ]);

  const [skills, setSkills] = useState({
    grammar: 85,
    vocabulary: 78,
    reading: 92,
    writing: 70,
    listening: 65,
    speaking: 58
  });

  const [recentBadges, setRecentBadges] = useState([
    { name: '7-Day Streak', icon: '🔥', earned: '2 days ago' },
    { name: 'Book Worm', icon: '📚', earned: '1 week ago' },
    { name: 'First Test', icon: '🎯', earned: '2 weeks ago' }
  ]);

  const [leaderboard, setLeaderboard] = useState([
    { rank: 1, name: 'Sarah', xp: 2450, isUser: false },
    { rank: 2, name: 'Mike', xp: 2100, isUser: false },
    { rank: 3, name: 'You', xp: 1870, isUser: true },
    { rank: 4, name: 'Alex', xp: 1650, isUser: false },
    { rank: 5, name: 'Emma', xp: 1400, isUser: false }
  ]);

  const [upcomingEvents, setUpcomingEvents] = useState([
    { id: 1, title: 'Live Class with Mr. Smith', time: 'Today, 3:00 PM', type: 'class' },
    { id: 2, title: 'Grammar Workshop', time: 'Tomorrow, 10:00 AM', type: 'workshop' },
    { id: 3, title: 'Weekly Test', time: 'Friday', type: 'test' }
  ]);

  const [inProgress, setInProgress] = useState([
    { name: 'Business English Course', progress: 60, type: 'course' },
    { name: 'Harry Potter Book', progress: 45, type: 'book', current: 102, total: 223 },
    { name: 'Friends Series', progress: 40, type: 'movie', current: 10, total: 24 }
  ]);

  const navItems = [
    { icon: Home, label: 'Dashboard', active: true },
    { icon: BookOpen, label: 'Learn' },
    { icon: Video, label: 'Movies' },
    { icon: Headphones, label: 'Podcasts' },
    { icon: Users, label: 'Social' },
    { icon: Trophy, label: 'Tests' },
    { icon: MessageCircle, label: 'Chat' },
    { icon: Settings, label: 'Settings' }
  ];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700';
      case 'medium': return 'bg-yellow-100 text-yellow-700';
      case 'low': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getEventTypeIcon = (type) => {
    switch (type) {
      case 'class': return <Users className="w-4 h-4" />;
      case 'workshop': return <BookOpen className="w-4 h-4" />;
      case 'test': return <Target className="w-4 h-4" />;
      default: return <Calendar className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 shadow-sm">
        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">CEFR</span>
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-white">English Master</span>
          </div>
        </div>
        
        {/* Navigation */}
        <nav className="p-4 space-y-1">
          {navItems.map((item, index) => (
            <a
              key={index}
              href="#"
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                item.active 
                  ? "bg-primary-50 text-primary-700 font-medium" 
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </a>
          ))}
        </nav>

        {/* User Card */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <img src="/api/placeholder/user/avatar" alt="User" className="w-10 h-10 rounded-full" />
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-900 dark:text-white">John Doe</div>
              <div className="text-xs text-gray-500">Level {userStats.currentLevel}</div>
            </div>
            <Button variant="ghost" size="icon">
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 min-h-screen">
        {/* Top Bar */}
        <header className="h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-8">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Welcome back, John! 👋
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search lessons, movies, books..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-80 rounded-full bg-gray-100 dark:bg-gray-700 border-2 border-transparent focus:border-primary-500 focus:outline-none transition-all duration-200"
              />
            </div>
            
            {/* Coins */}
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-100">
              <Coins className="w-5 h-5 text-yellow-600" />
              <span className="font-bold text-yellow-700">{userStats.coins}</span>
            </div>
            
            {/* Notifications */}
            <button className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <Bell className="w-6 h-6 text-gray-600 dark:text-gray-400" />
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-white text-xs font-bold flex items-center justify-center">
                  {notifications}
                </span>
              )}
            </button>
            
            {/* Avatar */}
            <img src="/api/placeholder/user/avatar" alt="User" className="w-10 h-10 rounded-full" />
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  Your Learning Journey
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  Continue your progress and reach new heights
                </p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100">
                <Flame className="w-5 h-5 text-orange-600" />
                <span className="font-bold text-orange-700">{userStats.streak} day streak!</span>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center">
                  <Target className="w-6 h-6 text-primary-600" />
                </div>
                <span className="text-success-500 text-sm font-medium">+12%</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                Level {userStats.currentLevel}
              </h3>
              <p className="text-gray-500 text-sm">Current Level</p>
              <div className="mt-3">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full"
                    style={{ width: `${userStats.levelProgress}%` }}
                  />
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center">
                  <Coins className="w-6 h-6 text-yellow-600" />
                </div>
                <span className="text-success-500 text-sm font-medium">+20 today</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {userStats.coins}
              </h3>
              <p className="text-gray-500 text-sm">Coins Balance</p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                  <Flame className="w-6 h-6 text-orange-600" />
                </div>
                <span className="text-success-500 text-sm font-medium">Active</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {userStats.streak}
              </h3>
              <p className="text-gray-500 text-sm">Day Streak</p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-purple-600" />
                </div>
                <span className="text-success-500 text-sm font-medium">Level 12</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {userStats.xp.toLocaleString()}
              </h3>
              <p className="text-gray-500 text-sm">Total XP</p>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Daily Goal */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Today's Goal: {dailyGoal.target} minutes
              </h3>
              <div className="mb-4">
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-success-500 to-success-600 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${(dailyGoal.completed / dailyGoal.target) * 100}%` }}
                  />
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  {Math.round((dailyGoal.completed / dailyGoal.target) * 100)}% Complete
                </p>
              </div>
              
              <div className="space-y-2">
                {dailyGoal.activities.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-gray-50 dark:bg-gray-700">
                    <div className="flex items-center gap-2">
                      <div className={cn(
                        "w-4 h-4 rounded-full",
                        activity.completed ? "bg-success-500" : "bg-gray-300"
                      )} />
                      <span className="text-sm text-gray-700 dark:text-gray-300">{activity.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">{activity.minutes} min</span>
                      {activity.completed && (
                        <span className="text-xs text-success-600 font-medium">+{activity.coins} 🪙</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Recommended Lessons */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Your Personalized Plan
              </h3>
              <div className="space-y-3">
                {nextLessons.map((lesson, index) => (
                  <div key={index} className="p-3 rounded-lg border border-gray-200 dark:border-gray-600 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                        {lesson.title}
                      </h4>
                      <span className={cn("text-xs px-2 py-1 rounded-full", getPriorityColor(lesson.priority))}>
                        {lesson.priority}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <Clock className="w-3 h-3" />
                        {lesson.duration} min
                      </div>
                      <div className="flex items-center gap-2 text-xs text-yellow-600">
                        <Coins className="w-3 h-3" />
                        {lesson.coins}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Recent Badges */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Recent Achievements
              </h3>
              <div className="space-y-3">
                {recentBadges.map((badge, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700">
                    <div className="text-2xl">{badge.icon}</div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-900 dark:text-white">{badge.name}</h4>
                      <p className="text-xs text-gray-500">{badge.earned}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">
                View All Badges
              </Button>
            </Card>
          </div>

          {/* Weekly Activity Chart */}
          <Card className="p-6 mt-8">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Weekly Activity
            </h3>
            <div className="flex items-end justify-between h-40 mb-4">
              {weeklyData.map((day, index) => (
                <div key={index} className="flex flex-col items-center flex-1">
                  <div className="w-full max-w-[40px] bg-gray-200 rounded-t-lg relative">
                    <div 
                      className="absolute bottom-0 w-full bg-gradient-to-t from-primary-500 to-primary-600 rounded-t-lg transition-all duration-500"
                      style={{ height: `${(day.minutes / 50) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-600 dark:text-gray-400 mt-2">{day.day}</span>
                  <span className="text-xs text-gray-500">{day.minutes}m</span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Total this week: 188 minutes</span>
              <span className="text-success-600 font-medium">Goal: 210 minutes</span>
            </div>
          </Card>

          {/* Skills Radar */}
          <Card className="p-6 mt-8">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Skills Distribution
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {Object.entries(skills).map(([skill, score]) => (
                <div key={skill} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                      {skill}
                    </span>
                    <span className="text-sm text-gray-500">{score}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={cn(
                        "h-2 rounded-full transition-all duration-500",
                        score >= 80 ? "bg-success-500" : 
                        score >= 60 ? "bg-warning-500" : "bg-error-500"
                      )}
                      style={{ width: `${score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Leaderboard Preview */}
          <Card className="p-6 mt-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Weekly Leaderboard
              </h3>
              <Button variant="outline" size="sm">
                View Full
              </Button>
            </div>
            <div className="space-y-2">
              {leaderboard.map((user) => (
                <div 
                  key={user.rank}
                  className={cn(
                    "flex items-center justify-between p-3 rounded-lg",
                    user.isUser ? "bg-primary-50 dark:bg-primary-900/20 border border-primary-200" : "bg-gray-50 dark:bg-gray-700"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold",
                      user.rank === 1 ? "bg-yellow-500 text-white" :
                      user.rank === 2 ? "bg-gray-400 text-white" :
                      user.rank === 3 ? "bg-orange-600 text-white" :
                      "bg-gray-200 text-gray-600"
                    )}>
                      {user.rank}
                    </div>
                    <span className={cn(
                      "text-sm font-medium",
                      user.isUser ? "text-primary-700 dark:text-primary-300" : "text-gray-900 dark:text-white"
                    )}>
                      {user.name}
                    </span>
                  </div>
                  <span className="text-sm font-bold text-gray-600 dark:text-gray-400">
                    {user.xp.toLocaleString()} XP
                  </span>
                </div>
              ))}
            </div>
          </Card>

          {/* Upcoming Events */}
          <Card className="p-6 mt-8">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Upcoming Events
            </h3>
            <div className="space-y-3">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="flex items-center justify-between p-3 rounded-lg border border-gray-200 dark:border-gray-600">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                      {getEventTypeIcon(event.type)}
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 dark:text-white">{event.title}</h4>
                      <p className="text-xs text-gray-500">{event.time}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      Remind Me
                    </Button>
                    <Button size="sm">
                      Join
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* In Progress */}
          <Card className="p-6 mt-8">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Continue Learning
            </h3>
            <div className="space-y-3">
              {inProgress.map((item, index) => (
                <div key={index} className="p-3 rounded-lg border border-gray-200 dark:border-gray-600">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white">{item.name}</h4>
                    <span className="text-xs text-gray-500">{item.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                    <div 
                      className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                  {item.type === 'book' && (
                    <p className="text-xs text-gray-500">Page {item.current} of {item.total}</p>
                  )}
                  {item.type === 'movie' && (
                    <p className="text-xs text-gray-500">Episode {item.current} of {item.total}</p>
                  )}
                  <Button variant="outline" size="sm" className="w-full mt-2">
                    Continue
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
