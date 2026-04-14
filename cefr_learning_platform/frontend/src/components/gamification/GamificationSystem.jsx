import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Trophy,
  Star,
  Zap,
  Target,
  Flame,
  Coins,
  Award,
  TrendingUp,
  Calendar,
  Clock,
  CheckCircle,
  Lock,
  Unlock,
  Gift,
  Crown,
  Medal,
  Gem,
  Heart,
  Shield,
  Sword,
  Rocket,
  Mountain,
  Flag,
  Users,
  BookOpen,
  Mic,
  Volume2,
  PenTool,
  Headphones,
  Film,
  MessageSquare,
  BarChart3,
  Activity,
  Sparkles,
  PartyPopper,
  Confetti
} from 'lucide-react';
import { cn } from '../../utils/cn';
import Button from '../ui/Button';
import Card from '../ui/Card';
import { Badge } from '../ui/Badge';
import { ProgressBar, CircularProgress } from '../ui/Progress';

const GamificationSystem = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [userStats, setUserStats] = useState({
    level: 12,
    xp: 4890,
    xpToNextLevel: 5500,
    coins: 1245,
    streak: 45,
    longestStreak: 67,
    totalStudyTime: 15600, // minutes
    lessonsCompleted: 89,
    testsPassed: 23,
    wordsLearned: 456,
    rank: 42,
    percentile: 78
  });

  const [achievements, setAchievements] = useState([
    {
      id: 1,
      name: 'Early Bird',
      description: 'Complete 5 lessons before 9 AM',
      icon: Clock,
      category: 'time',
      rarity: 'common',
      progress: 5,
      maxProgress: 5,
      isCompleted: true,
      completedAt: '2024-01-15',
      reward: { type: 'xp', amount: 50 },
      color: 'green'
    },
    {
      id: 2,
      name: 'Vocabulary Master',
      description: 'Learn 500 new words',
      icon: BookOpen,
      category: 'vocabulary',
      rarity: 'rare',
      progress: 456,
      maxProgress: 500,
      isCompleted: false,
      reward: { type: 'coins', amount: 100 },
      color: 'purple'
    },
    {
      id: 3,
      name: 'Speaking Champion',
      description: 'Complete 50 speaking exercises',
      icon: Mic,
      category: 'speaking',
      rarity: 'epic',
      progress: 32,
      maxProgress: 50,
      isCompleted: false,
      reward: { type: 'badge', name: 'Speaker' },
      color: 'orange'
    },
    {
      id: 4,
      name: 'Streak Master',
      description: 'Maintain a 30-day study streak',
      icon: Flame,
      category: 'streak',
      rarity: 'legendary',
      progress: 45,
      maxProgress: 30,
      isCompleted: true,
      completedAt: '2024-01-20',
      reward: { type: 'title', name: 'Dedicated Learner' },
      color: 'red'
    },
    {
      id: 5,
      name: 'Test Ace',
      description: 'Score 90% or higher on 10 tests',
      icon: Target,
      category: 'tests',
      rarity: 'rare',
      progress: 7,
      maxProgress: 10,
      isCompleted: false,
      reward: { type: 'xp', amount: 200 },
      color: 'blue'
    }
  ]);

  const [badges, setBadges] = useState([
    {
      id: 1,
      name: 'Novice Speaker',
      description: 'Completed first speaking exercise',
      icon: Mic,
      tier: 'bronze',
      unlockedAt: '2024-01-10',
      category: 'speaking'
    },
    {
      id: 2,
      name: 'Grammar Expert',
      description: 'Mastered all B1 grammar concepts',
      icon: PenTool,
      tier: 'silver',
      unlockedAt: '2024-01-18',
      category: 'grammar'
    },
    {
      id: 3,
      name: 'Listening Pro',
      description: 'Completed 100 listening exercises',
      icon: Headphones,
      tier: 'gold',
      unlockedAt: '2024-01-22',
      category: 'listening'
    },
    {
      id: 4,
      name: 'Movie Buff',
      description: 'Watched 50 movies with subtitles',
      icon: Film,
      tier: 'silver',
      unlockedAt: '2024-01-25',
      category: 'entertainment'
    }
  ]);

  const [dailyChallenges, setDailyChallenges] = useState([
    {
      id: 1,
      title: 'Complete 3 Lessons',
      description: 'Finish any 3 lessons today',
      progress: 1,
      maxProgress: 3,
      reward: { coins: 25, xp: 50 },
      icon: BookOpen,
      difficulty: 'easy',
      isCompleted: false
    },
    {
      id: 2,
      title: 'Practice Speaking',
      description: 'Complete a 10-minute speaking session',
      progress: 0,
      maxProgress: 1,
      reward: { coins: 50, xp: 100 },
      icon: Mic,
      difficulty: 'medium',
      isCompleted: false
    },
    {
      id: 3,
      title: 'Vocabulary Review',
      description: 'Review 20 flashcards',
      progress: 15,
      maxProgress: 20,
      reward: { coins: 30, xp: 75 },
      icon: Star,
      difficulty: 'easy',
      isCompleted: false
    }
  ]);

  const [weeklyGoals, setWeeklyGoals] = useState([
    {
      id: 1,
      title: 'Study 5 Days',
      description: 'Study at least 30 minutes for 5 days this week',
      progress: 3,
      maxProgress: 5,
      reward: { coins: 100, xp: 200 },
      icon: Calendar,
      deadline: '2024-01-28'
    },
    {
      id: 2,
      title: 'Complete Placement Test',
      description: 'Take and complete your weekly assessment',
      progress: 0,
      maxProgress: 1,
      reward: { coins: 75, xp: 150 },
      icon: Target,
      deadline: '2024-01-28'
    },
    {
      id: 3,
      title: 'Social Butterfly',
      description: 'Participate in 5 forum discussions',
      progress: 2,
      maxProgress: 5,
      reward: { coins: 50, xp: 100 },
      icon: Users,
      deadline: '2024-01-28'
    }
  ]);

  const [rewards, setRewards] = useState([
    {
      id: 1,
      name: 'Premium Lesson Pack',
      description: 'Unlock 5 premium lessons',
      cost: 500,
      category: 'content',
      icon: BookOpen,
      isPurchased: false,
      discount: 0.2
    },
    {
      id: 2,
      name: 'AI Tutor Session',
      description: '30-minute session with AI tutor',
      cost: 300,
      category: 'premium',
      icon: Zap,
      isPurchased: false,
      discount: 0
    },
    {
      id: 3,
      name: 'Custom Avatar Frame',
      description: 'Exclusive avatar frame for 1 month',
      cost: 200,
      category: 'cosmetic',
      icon: Crown,
      isPurchased: true,
      discount: 0
    },
    {
      id: 4,
      name: 'Study Streak Shield',
      description: 'Protect your streak for one missed day',
      cost: 150,
      category: 'utility',
      icon: Shield,
      isPurchased: false,
      discount: 0.1
    }
  ]);

  const [leaderboard, setLeaderboard] = useState([
    {
      rank: 1,
      name: 'Sarah Johnson',
      avatar: '/api/avatar/sarah',
      level: 15,
      xp: 6780,
      streak: 89,
      badges: 18,
      weeklyChange: 2
    },
    {
      rank: 2,
      name: 'You',
      avatar: '/api/avatar/me',
      level: 12,
      xp: 4890,
      streak: 45,
      badges: 12,
      weeklyChange: -1
    },
    {
      rank: 3,
      name: 'Mike Chen',
      avatar: '/api/avatar/mike',
      level: 11,
      xp: 4230,
      streak: 23,
      badges: 10,
      weeklyChange: 1
    }
  ]);

  const levelProgress = ((userStats.xp - (userStats.level - 1) * 500) / (userStats.xpToNextLevel - (userStats.level - 1) * 500)) * 100;

  const getRarityColor = (rarity) => {
    switch (rarity) {
      case 'common': return 'border-gray-300 bg-gray-50';
      case 'rare': return 'border-blue-300 bg-blue-50';
      case 'epic': return 'border-purple-300 bg-purple-50';
      case 'legendary': return 'border-yellow-300 bg-yellow-50';
      default: return 'border-gray-300 bg-gray-50';
    }
  };

  const getTierColor = (tier) => {
    switch (tier) {
      case 'bronze': return 'text-orange-600 bg-orange-100';
      case 'silver': return 'text-gray-600 bg-gray-100';
      case 'gold': return 'text-yellow-600 bg-yellow-100';
      case 'platinum': return 'text-purple-600 bg-purple-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'hard': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const purchaseReward = (rewardId) => {
    const reward = rewards.find(r => r.id === rewardId);
    if (reward && userStats.coins >= reward.cost) {
      setUserStats(prev => ({
        ...prev,
        coins: prev.coins - reward.cost
      }));
      setRewards(prev => prev.map(r => 
        r.id === rewardId ? { ...r, isPurchased: true } : r
      ));
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Gamification Hub</h1>
        <p className="text-gray-600">
          Track your progress, earn rewards, and compete with other learners
        </p>
      </div>

      {/* User Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
        <Card className="p-4 text-center">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-2">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{userStats.level}</div>
          <div className="text-sm text-gray-600">Level</div>
          <ProgressBar value={levelProgress} className="mt-2" />
        </Card>

        <Card className="p-4 text-center">
          <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-2">
            <Coins className="w-6 h-6 text-white" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{userStats.coins.toLocaleString()}</div>
          <div className="text-sm text-gray-600">Coins</div>
        </Card>

        <Card className="p-4 text-center">
          <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-2">
            <Flame className="w-6 h-6 text-white" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{userStats.streak}</div>
          <div className="text-sm text-gray-600">Day Streak</div>
        </Card>

        <Card className="p-4 text-center">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-2">
            <Star className="w-6 h-6 text-white" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{userStats.xp.toLocaleString()}</div>
          <div className="text-sm text-gray-600">Total XP</div>
        </Card>

        <Card className="p-4 text-center">
          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-2">
            <Award className="w-6 h-6 text-white" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{badges.length}</div>
          <div className="text-sm text-gray-600">Badges</div>
        </Card>

        <Card className="p-4 text-center">
          <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-2">
            <Flag className="w-6 h-6 text-white" />
          </div>
          <div className="text-2xl font-bold text-gray-900">#{userStats.rank}</div>
          <div className="text-sm text-gray-600">Rank</div>
        </Card>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200 mb-8">
        <nav className="flex space-x-8">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart3 },
            { id: 'achievements', label: 'Achievements', icon: Trophy },
            { id: 'badges', label: 'Badges', icon: Award },
            { id: 'challenges', label: 'Challenges', icon: Target },
            { id: 'rewards', label: 'Rewards', icon: Gift },
            { id: 'leaderboard', label: 'Leaderboard', icon: Users }
          ].map(tab => {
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

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Daily Challenges */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Daily Challenges</h3>
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <Clock className="w-4 h-4" />
                  <span>Resets in 14h 32m</span>
                </div>
              </div>
              
              <div className="space-y-3">
                {dailyChallenges.map(challenge => {
                  const Icon = challenge.icon;
                  return (
                    <div key={challenge.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={cn(
                          "w-10 h-10 rounded-lg flex items-center justify-center",
                          getDifficultyColor(challenge.difficulty)
                        )}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{challenge.title}</h4>
                          <p className="text-sm text-gray-600">{challenge.description}</p>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-sm text-gray-500 mb-1">
                          {challenge.progress}/{challenge.maxProgress}
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-primary-500 transition-all duration-300"
                              style={{ width: `${(challenge.progress / challenge.maxProgress) * 100}%` }}
                            />
                          </div>
                          <div className="flex items-center space-x-1 text-xs">
                            <Coins className="w-3 h-3 text-yellow-500" />
                            <span>{challenge.reward.coins}</span>
                            <Star className="w-3 h-3 text-purple-500" />
                            <span>{challenge.reward.xp}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>

            {/* Weekly Goals */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Weekly Goals</h3>
                <div className="text-sm text-gray-500">
                  Ends {new Date(weeklyGoals[0].deadline).toLocaleDateString()}
                </div>
              </div>
              
              <div className="space-y-3">
                {weeklyGoals.map(goal => {
                  const Icon = goal.icon;
                  return (
                    <div key={goal.id} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Icon className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{goal.title}</h4>
                          <p className="text-sm text-gray-600">{goal.description}</p>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-sm text-gray-500 mb-1">
                          {goal.progress}/{goal.maxProgress}
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-blue-500 transition-all duration-300"
                              style={{ width: `${(goal.progress / goal.maxProgress) * 100}%` }}
                            />
                          </div>
                          <div className="flex items-center space-x-1 text-xs">
                            <Coins className="w-3 h-3 text-yellow-500" />
                            <span>{goal.reward.coins}</span>
                            <Star className="w-3 h-3 text-purple-500" />
                            <span>{goal.reward.xp}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Activity */}
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {[
                  { action: 'Completed lesson', icon: CheckCircle, time: '2 hours ago', points: 25 },
                  { action: 'Earned badge', icon: Award, time: '5 hours ago', points: 50 },
                  { action: 'Daily streak', icon: Flame, time: '1 day ago', points: 30 },
                  { action: 'Test passed', icon: Target, time: '2 days ago', points: 100 }
                ].map((activity, index) => {
                  const Icon = activity.icon;
                  return (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <Icon className="w-4 h-4 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900">{activity.action}</p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                      <div className="text-sm font-medium text-primary-600">
                        +{activity.points}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>

            {/* Progress Stats */}
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">This Month</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Study Time</span>
                    <span className="font-medium">24.5 hours</span>
                  </div>
                  <ProgressBar value={75} />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Lessons</span>
                    <span className="font-medium">18/25</span>
                  </div>
                  <ProgressBar value={72} />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">XP Earned</span>
                    <span className="font-medium">1,250/2,000</span>
                  </div>
                  <ProgressBar value={62} />
                </div>
              </div>
            </Card>

            {/* Next Milestone */}
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Next Milestone</h3>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Rocket className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-medium text-gray-900 mb-1">Level 13</h4>
                <p className="text-sm text-gray-600 mb-3">610 XP to go</p>
                <ProgressBar value={levelProgress} />
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Achievements Tab */}
      {activeTab === 'achievements' && (
        <div>
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Achievements</h2>
            <p className="text-gray-600">Complete challenges to unlock special rewards</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map(achievement => {
              const Icon = achievement.icon;
              return (
                <Card key={achievement.id} className={cn(
                  "p-6 border-2 transition-all",
                  getRarityColor(achievement.rarity),
                  achievement.isCompleted && "ring-2 ring-green-500 ring-offset-2"
                )}>
                  <div className="flex items-start justify-between mb-4">
                    <div className={cn(
                      "w-12 h-12 rounded-lg flex items-center justify-center",
                      achievement.isCompleted ? "bg-green-100" : "bg-gray-200"
                    )}>
                      <Icon className={cn(
                        "w-6 h-6",
                        achievement.isCompleted ? "text-green-600" : "text-gray-400"
                      )} />
                    </div>
                    
                    <div className="text-right">
                      <Badge variant="outline" size="sm" className={cn(
                        achievement.rarity === 'common' ? "border-gray-400 text-gray-600" :
                        achievement.rarity === 'rare' ? "border-blue-400 text-blue-600" :
                        achievement.rarity === 'epic' ? "border-purple-400 text-purple-600" :
                        "border-yellow-400 text-yellow-600"
                      )}>
                        {achievement.rarity}
                      </Badge>
                    </div>
                  </div>
                  
                  <h3 className="font-semibold text-gray-900 mb-2">{achievement.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{achievement.description}</p>
                  
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-medium">
                        {achievement.progress}/{achievement.maxProgress}
                      </span>
                    </div>
                    <ProgressBar 
                      value={(achievement.progress / achievement.maxProgress) * 100}
                      className={achievement.isCompleted ? "bg-green-500" : ""}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">
                      {achievement.isCompleted ? (
                        <span className="text-green-600">
                          Completed {achievement.completedAt}
                        </span>
                      ) : (
                        <span>
                          {Math.round((achievement.progress / achievement.maxProgress) * 100)}% complete
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-1 text-xs">
                      {achievement.reward.type === 'xp' && (
                        <>
                          <Star className="w-3 h-3 text-purple-500" />
                          <span>{achievement.reward.amount} XP</span>
                        </>
                      )}
                      {achievement.reward.type === 'coins' && (
                        <>
                          <Coins className="w-3 h-3 text-yellow-500" />
                          <span>{achievement.reward.amount} coins</span>
                        </>
                      )}
                      {achievement.reward.type === 'badge' && (
                        <>
                          <Award className="w-3 h-3 text-blue-500" />
                          <span>{achievement.reward.name}</span>
                        </>
                      )}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Badges Tab */}
      {activeTab === 'badges' && (
        <div>
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Badge Collection</h2>
            <p className="text-gray-600">Show off your accomplishments with exclusive badges</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {badges.map(badge => {
              const Icon = badge.icon;
              return (
                <Card key={badge.id} className="p-6 text-center hover:shadow-lg transition-shadow">
                  <div className={cn(
                    "w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3",
                    getTierColor(badge.tier)
                  )}>
                    <Icon className="w-8 h-8" />
                  </div>
                  
                  <h3 className="font-semibold text-gray-900 mb-1">{badge.name}</h3>
                  <p className="text-gray-600 text-sm mb-2">{badge.description}</p>
                  
                  <div className="flex items-center justify-center space-x-2 text-xs text-gray-500">
                    <Badge variant="outline" size="sm" className={getTierColor(badge.tier)}>
                      {badge.tier}
                    </Badge>
                    <span>{badge.category}</span>
                  </div>
                  
                  <div className="mt-2 text-xs text-gray-500">
                    Unlocked {badge.unlockedAt}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Challenges Tab */}
      {activeTab === 'challenges' && (
        <div>
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Active Challenges</h2>
            <p className="text-gray-600">Complete challenges to earn rewards and XP</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Daily Challenges</h3>
              <div className="space-y-4">
                {dailyChallenges.map(challenge => {
                  const Icon = challenge.icon;
                  return (
                    <Card key={challenge.id} className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className={cn(
                            "w-12 h-12 rounded-lg flex items-center justify-center",
                            getDifficultyColor(challenge.difficulty)
                          )}>
                            <Icon className="w-6 h-6" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900">{challenge.title}</h4>
                            <p className="text-gray-600 text-sm">{challenge.description}</p>
                          </div>
                        </div>
                        
                        <Badge variant="outline" className={getDifficultyColor(challenge.difficulty)}>
                          {challenge.difficulty}
                        </Badge>
                      </div>
                      
                      <div className="mb-4">
                        <ProgressBar value={(challenge.progress / challenge.maxProgress) * 100} />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-600">
                          {challenge.progress}/{challenge.maxProgress} completed
                        </div>
                        
                        <div className="flex items-center space-x-3 text-sm">
                          <div className="flex items-center space-x-1">
                            <Coins className="w-4 h-4 text-yellow-500" />
                            <span>{challenge.reward.coins}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 text-purple-500" />
                            <span>{challenge.reward.xp}</span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Weekly Goals</h3>
              <div className="space-y-4">
                {weeklyGoals.map(goal => {
                  const Icon = goal.icon;
                  return (
                    <Card key={goal.id} className="p-6 border-blue-200">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Icon className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900">{goal.title}</h4>
                            <p className="text-gray-600 text-sm">{goal.description}</p>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className="text-sm text-gray-500">Ends</div>
                          <div className="text-sm font-medium">
                            {new Date(goal.deadline).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <ProgressBar value={(goal.progress / goal.maxProgress) * 100} />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-600">
                          {goal.progress}/{goal.maxProgress} completed
                        </div>
                        
                        <div className="flex items-center space-x-3 text-sm">
                          <div className="flex items-center space-x-1">
                            <Coins className="w-4 h-4 text-yellow-500" />
                            <span>{goal.reward.coins}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 text-purple-500" />
                            <span>{goal.reward.xp}</span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Rewards Tab */}
      {activeTab === 'rewards' && (
        <div>
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Rewards Shop</h2>
            <p className="text-gray-600">Spend your coins on exclusive rewards and benefits</p>
          </div>

          <div className="mb-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Coins className="w-5 h-5 text-yellow-500" />
                <span className="text-lg font-semibold">{userStats.coins.toLocaleString()} coins available</span>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rewards.map(reward => {
              const Icon = reward.icon;
              const canAfford = userStats.coins >= reward.cost;
              const isDiscounted = reward.discount > 0;
              
              return (
                <Card key={reward.id} className={cn(
                  "p-6 transition-all",
                  reward.isPurchased && "opacity-50",
                  !canAfford && "opacity-75"
                )}>
                  <div className="text-center mb-4">
                    <div className={cn(
                      "w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3",
                      reward.category === 'content' ? "bg-blue-100" :
                      reward.category === 'premium' ? "bg-purple-100" :
                      reward.category === 'cosmetic' ? "bg-yellow-100" :
                      "bg-green-100"
                    )}>
                      <Icon className={cn(
                        "w-8 h-8",
                        reward.category === 'content' ? "text-blue-600" :
                        reward.category === 'premium' ? "text-purple-600" :
                        reward.category === 'cosmetic' ? "text-yellow-600" :
                        "text-green-600"
                      )} />
                    </div>
                    
                    <h3 className="font-semibold text-gray-900 mb-2">{reward.name}</h3>
                    <p className="text-gray-600 text-sm mb-4">{reward.description}</p>
                    
                    <div className="flex items-center justify-center space-x-2 mb-4">
                      {isDiscounted && (
                        <span className="text-sm text-gray-400 line-through">
                          {reward.cost} coins
                        </span>
                      )}
                      <div className="flex items-center space-x-1">
                        <Coins className="w-4 h-4 text-yellow-500" />
                        <span className="font-semibold text-lg">
                          {Math.round(reward.cost * (1 - reward.discount))} coins
                        </span>
                      </div>
                      {isDiscounted && (
                        <Badge variant="success" size="sm">
                          {Math.round(reward.discount * 100)}% OFF
                        </Badge>
                      )}
                    </div>
                    
                    <Button
                      className="w-full"
                      disabled={!canAfford || reward.isPurchased}
                      onClick={() => purchaseReward(reward.id)}
                      variant={reward.isPurchased ? "outline" : "primary"}
                    >
                      {reward.isPurchased ? "Purchased" : canAfford ? "Buy Now" : "Insufficient Coins"}
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Leaderboard Tab */}
      {activeTab === 'leaderboard' && (
        <div>
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Global Leaderboard</h2>
            <p className="text-gray-600">See how you rank against learners worldwide</p>
          </div>

          <div className="mb-6">
            <div className="flex space-x-2">
              <Button variant="outline">Daily</Button>
              <Button variant="outline">Weekly</Button>
              <Button variant="outline">Monthly</Button>
              <Button>All Time</Button>
            </div>
          </div>

          <Card className="p-6">
            <div className="space-y-4">
              {leaderboard.map((entry, index) => (
                <div
                  key={entry.rank}
                  className={cn(
                    "flex items-center justify-between p-4 rounded-lg transition-all",
                    entry.name === 'You' ? "bg-primary-50 border border-primary-200" : "hover:bg-gray-50"
                  )}
                >
                  <div className="flex items-center space-x-4">
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center font-bold",
                      entry.rank === 1 ? "bg-yellow-500 text-white" :
                      entry.rank === 2 ? "bg-gray-400 text-white" :
                      entry.rank === 3 ? "bg-orange-600 text-white" :
                      "bg-gray-200 text-gray-700"
                    )}>
                      {entry.rank}
                    </div>
                    
                    <Avatar src={entry.avatar} alt={entry.name} />
                    
                    <div>
                      <h3 className="font-semibold text-gray-900">{entry.name}</h3>
                      <div className="flex items-center space-x-3 text-sm text-gray-500">
                        <span>Level {entry.level}</span>
                        <div className="flex items-center space-x-1">
                          <Flame className="w-3 h-3 text-orange-500" />
                          <span>{entry.streak}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Award className="w-3 h-3 text-yellow-500" />
                          <span>{entry.badges}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-lg font-bold text-primary-600">
                      {entry.xp.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-500">XP</div>
                    {entry.weeklyChange !== 0 && (
                      <div className={cn(
                        "text-xs mt-1 flex items-center",
                        entry.weeklyChange > 0 ? "text-green-600" : "text-red-600"
                      )}>
                        {entry.weeklyChange > 0 ? "↑" : "↓"} {Math.abs(entry.weeklyChange)}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <div className="mt-6 text-center">
            <p className="text-gray-600 mb-4">
              You rank <span className="font-semibold">#{userStats.rank}</span> out of 10,000+ learners
            </p>
            <p className="text-sm text-gray-500">
              Top {userStats.percentile}% of all learners
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default GamificationSystem;
