import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Trophy, 
  Star, 
  Zap, 
  Flame,
  Target,
  Award,
  BarChart3,
  Users,
  CheckCircle,
  Share2,
  Settings
} from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { cn } from '../../utils/cn';

const Gamification = () => {
  const [currentView, setCurrentView] = useState('overview');
  const [userStats] = useState({
    coins: 1245,
    xp: 15420,
    level: 12,
    currentStreak: 15,
    longestStreak: 28,
    totalCoinsEarned: 3450,
    totalXPEarned: 45680,
    badges: 67,
    achievements: 12,
    rank: 23,
    percentile: 78,
    weeklyGoalProgress: 85
  });

  const [badges] = useState([
    {
      id: 1,
      name: 'First Steps',
      description: 'Complete your first lesson',
      icon: '🚶',
      category: 'milestone',
      rarity: 'common',
      earned: true,
      earnedAt: '2024-01-15',
      progress: 100
    },
    {
      id: 2,
      name: 'Week Warrior',
      description: 'Study for 7 days in a row',
      icon: '🔥',
      category: 'streak',
      rarity: 'common',
      earned: true,
      earnedAt: '2024-01-22',
      progress: 100
    },
    {
      id: 3,
      name: 'Vocabulary Master',
      description: 'Learn 100 vocabulary words',
      icon: '📚',
      category: 'vocabulary',
      rarity: 'rare',
      earned: true,
      earnedAt: '2024-01-20',
      progress: 100
    },
    {
      id: 4,
      name: 'Speaking Pro',
      description: 'Complete 50 speaking exercises',
      icon: '🗣️',
      category: 'speaking',
      rarity: 'rare',
      earned: true,
      earnedAt: '2024-01-25',
      progress: 100
    },
    {
      id: 5,
      name: 'Speed Reader',
      description: 'Read 10 articles in under 5 minutes each',
      icon: '📖',
      category: 'reading',
      rarity: 'epic',
      earned: false,
      earnedAt: null,
      progress: 60
    },
    {
      id: 6,
      name: 'Grammar Guru',
      description: 'Achieve 95% grammar accuracy',
      icon: '📝',
      category: 'grammar',
      rarity: 'epic',
      earned: false,
      earnedAt: null,
      progress: 72
    },
    {
      id: 7,
      name: 'Test Champion',
      description: 'Score 90% or higher on 5 tests',
      icon: '🏆',
      category: 'tests',
      rarity: 'legendary',
      earned: false,
      earnedAt: null,
      progress: 45
    },
    {
      id: 8,
      name: 'Movie Buff',
      description: 'Watch 50 movies with subtitles',
      icon: '🎬',
      category: 'movies',
      rarity: 'legendary',
      earned: false,
      earnedAt: null,
      progress: 30
    }
  ]);

  const [achievements] = useState([
    {
      id: 1,
      title: 'Social Butterfly',
      description: 'Make 10 friends',
      icon: '🦋',
      progress: 8,
      total: 10,
      reward: { coins: 100, xp: 500, badge: 'Social Starter' },
      category: 'social',
      difficulty: 'easy',
      completed: false
    },
    {
      id: 2,
      title: 'Study Streak Master',
      description: 'Maintain a 30-day study streak',
      icon: '🔥',
      progress: 15,
      total: 30,
      reward: { coins: 500, xp: 1000, badge: 'Streak Champion' },
      category: 'streak',
      difficulty: 'medium',
      completed: false
    },
    {
      id: 3,
      title: 'Level Up Champion',
      description: 'Reach level B2',
      icon: '⬆️',
      progress: 65,
      total: 100,
      reward: { coins: 1000, xp: 5000, badge: 'Level Master' },
      category: 'progress',
      difficulty: 'medium',
      completed: false
    }
  ]);

  const [leaderboard] = useState([
    { rank: 1, name: 'Sarah Chen', avatar: '👩', level: 'C1', xp: 28450, coins: 1250, badges: 45, streak: 12 },
    { rank: 2, name: 'Mike Johnson', avatar: '👨', level: 'B2', xp: 23420, coins: 980, badges: 38, streak: 8 },
    { rank: 3, name: 'Emma Wilson', avatar: '👩', level: 'B1', xp: 19870, coins: 890, badges: 32, streak: 15 },
    { rank: 4, name: 'Alex Brown', avatar: '👨', level: 'B2', xp: 18750, coins: 820, badges: 28, streak: 5 },
    { rank: 5, name: 'You', avatar: '👤', level: 'B1', xp: 15420, coins: 1245, badges: 67, streak: 15 },
    { rank: 6, name: 'Lisa Davis', avatar: '👩', level: 'A2', xp: 12450, coins: 650, badges: 25, streak: 3 },
    { rank: 7, name: 'Tom Martinez', avatar: '👨', level: 'B1', xp: 11230, coins: 540, badges: 22, streak: 2 }
  ]);

  const [rewards] = useState([
    { id: 1, name: 'Daily Login Bonus', description: 'Get coins for daily login', coins: 10, xp: 50, icon: '🎁', category: 'daily', available: true },
    { id: 2, name: 'Lesson Completion', description: 'Complete a lesson', coins: 10, xp: 50, icon: '📚', category: 'learning', available: true },
    { id: 3, name: 'Perfect Test Score', description: 'Get 100% on a test', coins: 50, xp: 100, icon: '🏆', category: 'tests', available: true },
    { id: 4, name: 'Helpful Comment', description: 'Help others in forums', coins: 15, xp: 75, icon: '💬', category: 'social', available: true },
    { id: 5, name: 'Referral Bonus', description: 'Refer a friend', coins: 50, xp: 250, icon: '👥', category: 'social', available: true },
    { id: 6, name: 'Watch Ad', description: 'Watch advertisement', coins: 5, xp: 25, icon: '📺', category: 'monetization', available: true }
  ]);

  const [dailyGoals] = useState([
    { id: 1, name: 'Study for 30 minutes', target: 30, current: 18, reward: { coins: 20, xp: 100 }, icon: '📚', color: 'bg-blue-100' },
    { id: 2, name: 'Complete 3 lessons', target: 3, current: 2, reward: { coins: 30, xp: 150 }, icon: '📝', color: 'bg-green-100' },
    { id: 3, name: 'Practice speaking 15 minutes', target: 15, current: 8, reward: { coins: 25, xp: 125 }, icon: '🗣️', color: 'bg-purple-100' },
    { id: 4, name: 'Read 2 articles', target: 2, current: 1, reward: { coins: 20, xp: 100 }, icon: '📖', color: 'bg-yellow-100' }
  ]);

  const getRarityColor = (rarity) => {
    const colors = {
      'common': 'bg-gray-100 text-gray-700',
      'rare': 'bg-purple-100 text-purple-700',
      'epic': 'bg-yellow-100 text-yellow-700',
      'legendary': 'bg-red-100 text-red-700'
    };
    return colors[rarity] || 'bg-gray-100 text-gray-700';
  };

  const getCategoryColor = (category) => {
    const colors = {
      'milestone': 'bg-blue-100 text-blue-700',
      'streak': 'bg-orange-100 text-orange-700',
      'vocabulary': 'bg-purple-100 text-purple-700',
      'speaking': 'bg-green-100 text-green-700',
      'reading': 'bg-emerald-100 text-emerald-700',
      'grammar': 'bg-indigo-100 text-indigo-700',
      'tests': 'bg-red-100 text-red-700',
      'movies': 'bg-pink-100 text-pink-700',
      'social': 'bg-gray-100 text-gray-700',
      'daily': 'bg-gray-100 text-gray-700',
      'learning': 'bg-blue-100 text-blue-700',
      'premium': 'bg-yellow-100 text-yellow-700',
      'monetization': 'bg-red-100 text-red-700'
    };
    return colors[category] || 'bg-gray-100 text-gray-700';
  };

  const getDifficultyColor = (difficulty) => {
    const colors = {
      'easy': 'bg-green-100 text-green-700',
      'medium': 'bg-yellow-100 text-yellow-700',
      'hard': 'bg-red-100 text-red-700'
    };
    return colors[difficulty] || 'bg-gray-100 text-gray-700';
  };

  const formatTime = (minutes) => {
    if (minutes < 60) {
      return `${minutes} min`;
    } else if (minutes < 1440) {
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return `${hours}h ${mins}m`;
    } else {
      const days = Math.floor(minutes / 1440);
      const hours = Math.floor((minutes % 1440) / 60);
      return `${days}d ${hours}h`;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Gamification</h1>
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <Trophy className="w-4 h-4" />
                <span>{userStats.level} Level</span>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-100">
                <Flame className="w-4 h-4 text-yellow-600" />
                <span className="text-sm font-medium text-yellow-700">{userStats.currentStreak} days</span>
              </div>
              
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100">
                <Zap className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-700">{userStats.xp.toLocaleString()} XP</span>
              </div>
              
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-100">
                <Target className="w-4 h-4 text-green-600" />
                <span className="text-sm font-medium text-green-700">{userStats.coins} 🪙</span>
              </div>
            </div>
            
            <Button variant="outline">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'badges', label: 'Badges', icon: Trophy },
              { id: 'leaderboard', label: 'Leaderboard', icon: Users },
              { id: 'achievements', label: 'Achievements', icon: Target },
              { id: 'rewards', label: 'Rewards', icon: Zap }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCurrentView(tab.id)}
                className={cn(
                  "flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors",
                  currentView === tab.id
                    ? "border-primary-500 text-primary-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                )}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview View */}
        {currentView === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* User Stats Overview */}
            <div className="lg:col-span-2">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <Card className="p-6 text-center">
                  <div className="text-3xl font-bold text-primary-600 mb-2">{userStats.coins}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Coins Balance</div>
                </Card>
                <Card className="p-6 text-center">
                  <div className="text-3xl font-bold text-warning-600 mb-2">{userStats.xp.toLocaleString()}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Total XP</div>
                </Card>
                <Card className="p-6 text-center">
                  <div className="text-3xl font-bold text-orange-600 mb-2">{userStats.level}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Current Level</div>
                </Card>
                <Card className="p-6 text-center">
                  <div className="text-3xl font-bold text-success-600 mb-2">{userStats.currentStreak}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Day Streak</div>
                </Card>
              </div>

              {/* Progress Overview */}
              <Card className="p-6 mb-8">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Weekly Progress</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Daily Goal</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {dailyGoals.reduce((sum, goal) => sum + goal.current, 0)}/{dailyGoals.reduce((sum, goal) => sum + goal.target, 0)} min
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full" style={{ width: `${(dailyGoals.reduce((sum, goal) => sum + goal.current, 0) / dailyGoals.reduce((sum, goal) => sum + goal.target, 0)) * 100}%` }} />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">This Week</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {userStats.totalCoinsEarned - userStats.coins} 🪙
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">This Week</span>
                      <span className="text-sm font-medium text-primary-600">
                        +{userStats.totalXPEarned - userStats.xp} ⭐
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">This Week</span>
                      <span className="text-sm font-medium text-success-600">
                        {userStats.weeklyGoalProgress}% Complete
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Activity Calendar */}
            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Activity Calendar</h3>
                <div className="grid grid-cols-7 gap-1 mb-4">
                  {Array.from({ length: 35 }, (_, i) => {
                    const hasActivity = Math.random() < 0.7;
                    return (
                      <div
                        key={i}
                        className={cn(
                          "aspect-square rounded cursor-pointer transition-colors",
                          hasActivity ? "bg-success-500" : "bg-gray-100"
                        )}
                      />
                    );
                  })}
                </div>
                <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400">
                  <span>Less</span>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-success-500 rounded" />
                    <div className="w-3 h-3 bg-success-300 rounded" />
                    <div className="w-3 h-3 bg-success-100 rounded" />
                  </div>
                  <span>More</span>
                </div>
              </Card>

              {/* Recent Activity */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  {[
                    { type: 'lesson', title: 'Completed Grammar Lesson 15', time: '2 hours ago', icon: '📚', reward: '+10 coins' },
                    { type: 'test', title: 'Vocabulary Test', time: '5 hours ago', icon: '📝', reward: '+25 coins' },
                    { type: 'movie', title: 'Watch "Friends" Episode 3', time: '1 day ago', icon: '🎬', reward: '+15 coins' },
                    { type: 'achievement', title: 'Earned "Week Warrior" badge', time: '2 days ago', icon: '🔥', reward: '+50 coins' }
                  ].map((activity, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="text-2xl">{activity.icon}</div>
                      <div className="flex-1">
                        <div className="font-medium text-gray-900 dark:text-white text-sm line-clamp-1">{activity.title}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-success-600">{activity.reward}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Badges View */}
        {currentView === 'badges' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Badge Collection */}
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {badges.map((badge) => (
                  <Card key={badge.id} className="overflow-hidden hover:shadow-xl transition-all duration-300">
                    <div className="relative h-32 bg-gradient-to-r from-gray-100 to-gray-200 p-4">
                      <div className="absolute top-2 right-2">
                        <span className={cn("px-2 py-1 rounded-full text-xs font-medium", getRarityColor(badge.rarity))}>
                          {badge.rarity.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center justify-center">
                        <span className="text-3xl">{badge.icon}</span>
                      </div>
                    </div>
                    
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{badge.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{badge.description}</p>
                      
                      <div className="flex items-center gap-2 mb-3">
                        <span className={cn("px-2 py-1 rounded-full text-xs font-medium", getCategoryColor(badge.category))}>
                          {badge.category}
                        </span>
                        <span className="text-xs text-gray-500">
                          {badge.earned ? `Earned: ${badge.earnedAt}` : 'Not earned'}
                        </span>
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="mb-4">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${badge.progress}%` }}
                          />
                        </div>
                      </div>
                      
                      {/* Actions */}
                      <div className="flex gap-2">
                        {badge.earned ? (
                          <Button variant="outline" size="sm" disabled>
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Earned
                          </Button>
                        ) : (
                          <Button 
                            variant="primary" 
                            size="sm"
                            disabled={badge.progress === 0}
                          >
                            {badge.progress === 0 ? 'Start' : `${badge.progress}%`}
                          </Button>
                        )}
                        <Button variant="outline" size="sm">
                          <Share2 className="w-4 h-4 mr-2" />
                          Share
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Badge Categories */}
            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Badge Categories</h3>
                <div className="space-y-3">
                  {[
                    { name: 'Milestone', count: 2, icon: '🚶', color: 'bg-blue-100' },
                    { name: 'Streak', count: 2, icon: '🔥', color: 'bg-orange-100' },
                    { name: 'Vocabulary', count: 4, icon: '📚', color: 'bg-purple-100' },
                    { name: 'Speaking', count: 4, icon: '🗣️', color: 'bg-green-100' },
                    { name: 'Reading', count: 3, icon: '📖', color: 'bg-emerald-100' },
                    { name: 'Grammar', count: 3, icon: '📝', color: 'bg-indigo-100' },
                    { name: 'Tests', count: 3, icon: '🏆', color: 'bg-red-100' },
                    { name: 'Movies', count: 3, icon: '🎬', color: 'bg-pink-100' },
                    { name: 'Social', count: 2, icon: '👥', color: 'bg-gray-100' }
                  ].map((category) => (
                    <div key={category.name} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                      <div className="text-2xl">{category.icon}</div>
                      <div className="flex-1">
                        <span className="font-medium text-gray-900 dark:text-white">{category.name}</span>
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">{category.count} badges</div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Rarity Distribution */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Rarity Distribution</h3>
                <div className="space-y-3">
                  {[
                    { rarity: 'common', count: 2, color: 'bg-gray-100' },
                    { rarity: 'rare', count: 2, color: 'bg-purple-100' },
                    { rarity: 'epic', count: 2, color: 'bg-yellow-100' },
                    { rarity: 'legendary', count: 2, color: 'bg-red-100' }
                  ].map((rarity) => (
                    <div key={rarity.rarity} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="text-2xl">{rarity.rarity.toUpperCase()}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">{rarity.count} badges</div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Leaderboard View */}
        {currentView === 'leaderboard' && (
          <div className="max-w-6xl mx-auto">
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Global Leaderboard</h2>
              
              {/* Leaderboard Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Rank</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400">User</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Level</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400">XP</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Coins</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Badges</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Streak</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaderboard.map((user, index) => (
                      <tr key={user.rank} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 flex items-center justify-center text-white font-bold text-sm">
                              {user.rank}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-gray-700 font-medium text-sm">
                              {user.avatar}
                            </div>
                            <span className="font-medium text-gray-900 dark:text-white">{user.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className={cn("px-2 py-1 rounded-full text-xs font-medium", getLevelColor(user.level))}>
                            {user.level}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-sm font-medium text-gray-900 dark:text-white">{user.xp.toLocaleString()}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-sm font-medium text-gray-900 dark:text-white">{user.coins}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-sm font-medium text-gray-900 dark:text-white">{user.badges}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-sm font-medium text-orange-600">{user.streak}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Friends Leaderboard */}
              <Card className="p-6 mt-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Friends Leaderboard</h3>
                <div className="space-y-3">
                  {leaderboard.slice(0, 5).map((user, index) => (
                    <div key={user.rank} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-gray-700 font-medium text-sm">
                          {user.avatar}
                        </div>
                        <span className="font-medium text-gray-900 dark:text-white">{user.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Level {user.level}</span>
                        <span className="text-sm text-gray-600 dark:text-gray-400">XP: {user.xp.toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </Card>
          </div>
        )}

        {/* Achievements View */}
        {currentView === 'achievements' && (
          <div className="max-w-6xl mx-auto">
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Achievements</h2>
              
              {/* Achievement Progress */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {achievements.map((achievement) => (
                  <div key={achievement.id} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={cn("w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg", getDifficultyColor(achievement.difficulty))}>
                          {achievement.icon}
                        </div>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 dark:text-white">{achievement.title}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{achievement.description}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mb-4">
                      <span className={cn("px-2 py-1 rounded-full text-xs font-medium", getDifficultyColor(achievement.difficulty))}>
                        {achievement.difficulty}
                      </span>
                      <span className="text-xs text-gray-500">
                        {achievement.progress}/{achievement.total}
                      </span>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                      <div 
                        className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${achievement.progress}%` }}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {achievement.reward.coins} 🪙
                      </span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {achievement.reward.xp} ⭐
                      </span>
                      <span className={cn("px-2 py-1 rounded-full text-xs font-medium", getDifficultyColor(achievement.difficulty))}>
                        {achievement.reward.badge || 'Badge'}
                      </span>
                    </div>
                    
                    {/* Actions */}
                    <div className="flex gap-2">
                      {achievement.completed ? (
                        <Button variant="outline" size="sm" disabled>
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Completed
                        </Button>
                      ) : (
                        <Button 
                          variant="primary"
                          size="sm"
                          disabled={achievement.progress === 0}
                        >
                          {achievement.progress === 0 ? 'Start' : `${achievement.progress}%`}
                        </Button>
                      )}
                      <Button variant="outline" size="sm">
                        <Share2 className="w-4 h-4 mr-2" />
                        Share
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Achievement Categories */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Achievement Categories</h3>
                  <div className="space-y-3">
                    {[
                      { category: 'milestone', count: 2, icon: '🚶', color: 'bg-blue-100' },
                      { category: 'streak', count: 2, icon: '🔥', color: 'bg-orange-100' },
                      { category: 'vocabulary', count: 4, icon: '📚', color: 'bg-purple-100' },
                      { category: 'speaking', count: 4, icon: '🗣️', color: 'bg-green-100' },
                      { category: 'reading', count: 3, icon: '📖', color: 'bg-emerald-100' },
                      { category: 'grammar', count: 3, icon: '📝', color: 'bg-indigo-100' },
                      { category: 'tests', count: 3, icon: '🏆', color: 'bg-red-100' },
                      { category: 'movies', count: 3, icon: '🎬', color: 'bg-pink-100' },
                      { category: 'social', count: 2, icon: '👥', color: 'bg-gray-100' }
                    ].map((category) => (
                      <div key={category.category} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                        <div className="text-2xl">{category.icon}</div>
                        <div className="flex-1">
                          <span className="font-medium text-gray-900 dark:text-white">{category.name}</span>
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">{category.count} achievements</div>
                      </div>
                    ))}
                </div>
              </Card>

              {/* Achievement Stats */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Achievement Stats</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Achievements</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{achievements.filter(a => a.earned).length}/{achievements.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">In Progress</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{achievements.filter(a => !a.earned).length}/{achievements.length}</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Rewards View */}
        {currentView === 'rewards' && (
          <div className="max-w-6xl mx-auto">
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Rewards System</h2>
              
              {/* Coin Balance */}
              <Card className="p-6 mb-8">
                <div className="text-center mb-6">
                  <div className="text-6xl font-bold text-yellow-600 mb-2">{userStats.coins}</div>
                  <div className="text-lg text-gray-600 dark:text-gray-400">Available Coins</div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="p-4 text-center">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Daily Login</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">+10 🪙</div>
                  </Card>
                  <Card className="p-4 text-center">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Lesson Complete</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">+10 🪙</div>
                  </Card>
                  <Card className="p-4 text-center">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Perfect Test</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">+50 🪙</div>
                  </Card>
                  <Card className="p-4 text-center">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Help Others</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">+15 🪙</div>
                  </Card>
                </div>
              </Card>

              {/* Earn Rewards */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">How to Earn Coins</h3>
                <div className="space-y-3">
                  {rewards.map((reward) => (
                    <div key={reward.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{reward.icon}</div>
                        <div className="flex-1">
                          <span className="font-medium text-gray-900 dark:text-white">{reward.name}</span>
                          <span className="text-sm text-gray-600 dark:text-gray-400">{reward.description}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-gray-900 dark:text-white">{reward.coins} 🪙</span>
                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">{reward.xp} ⭐</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={cn("px-2 py-1 rounded-full text-xs font-medium", getCategoryColor(reward.category))}>
                          {reward.category}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Spend Coins */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">How to Spend Coins</h3>
                <div className="space-y-3">
                  {[
                    { item: 'Unlock Premium Tests', cost: '50 coins', description: 'Access premium test content', icon: '🔓', category: 'premium' },
                    { item: 'Buy Movie Access', cost: '100 coins', description: 'Watch premium movies', icon: '🎬', category: 'premium' },
                    { item: 'Unlock AI Tutor', cost: '200 coins', description: '30 min session', icon: '🤖', category: 'premium' },
                    { item: 'Download Certificate', cost: '50 coins', description: 'PDF certificate', icon: '📄', category: 'premium' }
                  ].map((item) => (
                    <div key={item.item} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{item.icon}</div>
                        <div className="flex-1">
                          <span className="font-medium text-gray-900 dark:text-white">{item.item}</span>
                          <span className="text-sm text-gray-600 dark:text-gray-400">{item.description}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-gray-900 dark:text-white">{item.cost} 🪙</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gamification;
