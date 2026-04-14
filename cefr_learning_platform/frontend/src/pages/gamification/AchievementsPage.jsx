import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Trophy, Target, TrendingUp, Award, Star, Lock, Calendar, Filter, Search, CheckCircle, Crown, Medal } from 'lucide-react'
import { toast } from 'react-hot-toast'

const AchievementsPage = () => {
  const [achievements, setAchievements] = useState([])
  const [userStats, setUserStats] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [isLoading, setIsLoading] = useState(true)

  const categories = ['all', 'learning', 'social', 'streak', 'milestone', 'special']
  const statuses = ['all', 'earned', 'locked', 'in-progress']

  useEffect(() => {
    fetchAchievementsData()
  }, [])

  useEffect(() => {
    filterAchievements()
  }, [achievements, searchTerm, selectedCategory, selectedStatus])

  const fetchAchievementsData = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockStats = {
        totalAchievements: 45,
        earnedAchievements: 23,
        inProgressAchievements: 8,
        lockedAchievements: 14,
        totalPoints: 2340,
        currentLevel: 15,
        nextLevelPoints: 2500,
        rareAchievements: 3,
        legendaryAchievements: 1
      }

      const mockAchievements = [
        {
          id: 1,
          title: 'First Steps',
          description: 'Complete your first lesson',
          icon: '👶',
          category: 'learning',
          rarity: 'common',
          points: 10,
          status: 'earned',
          progress: 100,
          maxProgress: 1,
          earnedDate: '2023-06-15T10:30:00Z',
          unlockedRewards: ['10 XP', 'Beginner Badge'],
          requirements: ['Complete 1 lesson']
        },
        {
          id: 2,
          title: 'Vocabulary Master',
          description: 'Master 100 vocabulary words',
          icon: '📚',
          category: 'learning',
          rarity: 'rare',
          points: 50,
          status: 'earned',
          progress: 100,
          maxProgress: 100,
          earnedDate: '2023-08-20T14:15:00Z',
          unlockedRewards: ['50 XP', 'Vocabulary Badge', 'Custom Avatar Frame'],
          requirements: ['Master 100 vocabulary words']
        },
        {
          id: 3,
          title: 'Social Butterfly',
          description: 'Make 50 friends',
          icon: '🦋',
          category: 'social',
          rarity: 'uncommon',
          points: 30,
          status: 'earned',
          progress: 100,
          maxProgress: 50,
          earnedDate: '2023-09-10T16:45:00Z',
          unlockedRewards: ['30 XP', 'Social Badge'],
          requirements: ['Make 50 friends']
        },
        {
          id: 4,
          title: '30 Day Streak',
          description: 'Maintain a 30-day learning streak',
          icon: '🔥',
          category: 'streak',
          rarity: 'rare',
          points: 75,
          status: 'in-progress',
          progress: 18,
          maxProgress: 30,
          earnedDate: null,
          unlockedRewards: ['75 XP', 'Streak Master Badge', 'Streak Bonus'],
          requirements: ['Learn for 30 consecutive days']
        },
        {
          id: 5,
          title: 'Perfect Score',
          description: 'Score 100% on 10 different tests',
          icon: '💯',
          category: 'milestone',
          rarity: 'epic',
          points: 100,
          status: 'in-progress',
          progress: 7,
          maxProgress: 10,
          earnedDate: null,
          unlockedRewards: ['100 XP', 'Perfectionist Badge', 'Test Pro Title'],
          requirements: ['Get 100% on 10 different tests']
        },
        {
          id: 6,
          title: 'Conversation Champion',
          description: 'Complete 50 speaking exercises',
          icon: '🗣️',
          category: 'learning',
          rarity: 'uncommon',
          points: 40,
          status: 'earned',
          progress: 100,
          maxProgress: 50,
          earnedDate: '2023-10-05T11:20:00Z',
          unlockedRewards: ['40 XP', 'Speaker Badge'],
          requirements: ['Complete 50 speaking exercises']
        },
        {
          id: 7,
          title: 'Bookworm',
          description: 'Read for 100 hours total',
          icon: '📖',
          category: 'learning',
          rarity: 'rare',
          points: 60,
          status: 'in-progress',
          progress: 67,
          maxProgress: 100,
          earnedDate: null,
          unlockedRewards: ['60 XP', 'Reader Badge', 'Reading Speed Boost'],
          requirements: ['Read for 100 hours total']
        },
        {
          id: 8,
          title: 'Early Bird',
          description: 'Complete 5 lessons before 9 AM',
          icon: '🌅',
          category: 'milestone',
          rarity: 'common',
          points: 25,
          status: 'earned',
          progress: 100,
          maxProgress: 5,
          earnedDate: '2023-07-12T08:30:00Z',
          unlockedRewards: ['25 XP', 'Early Bird Badge'],
          requirements: ['Complete 5 lessons before 9 AM']
        },
        {
          id: 9,
          title: 'Night Owl',
          description: 'Complete 5 lessons after 10 PM',
          icon: '🦉',
          category: 'milestone',
          rarity: 'common',
          points: 25,
          status: 'locked',
          progress: 0,
          maxProgress: 5,
          earnedDate: null,
          unlockedRewards: ['25 XP', 'Night Owl Badge'],
          requirements: ['Complete 5 lessons after 10 PM']
        },
        {
          id: 10,
          title: 'Legend Status',
          description: 'Reach level 50',
          icon: '👑',
          category: 'special',
          rarity: 'legendary',
          points: 500,
          status: 'locked',
          progress: 15,
          maxProgress: 50,
          earnedDate: null,
          unlockedRewards: ['500 XP', 'Legend Title', 'Golden Crown', 'Special Avatar'],
          requirements: ['Reach user level 50']
        },
        {
          id: 11,
          title: 'Test Master',
          description: 'Complete 25 tests with 85%+ average',
          icon: '🎯',
          category: 'milestone',
          rarity: 'epic',
          points: 80,
          status: 'in-progress',
          progress: 18,
          maxProgress: 25,
          earnedDate: null,
          unlockedRewards: ['80 XP', 'Test Master Badge', 'Test Bonus XP'],
          requirements: ['Complete 25 tests with 85%+ average']
        },
        {
          id: 12,
          title: 'Helper Hero',
          description: 'Help 100 other learners',
          icon: '🦸',
          category: 'social',
          rarity: 'uncommon',
          points: 35,
          status: 'locked',
          progress: 23,
          maxProgress: 100,
          earnedDate: null,
          unlockedRewards: ['35 XP', 'Helper Badge', 'Community Recognition'],
          requirements: ['Help 100 other learners']
        }
      ]
      
      setAchievements(mockAchievements)
      setUserStats(mockStats)
    } catch (error) {
      toast.error('Failed to load achievements')
    } finally {
      setIsLoading(false)
    }
  }

  const filterAchievements = () => {
    let filtered = achievements

    if (searchTerm) {
      filtered = filtered.filter(achievement =>
        achievement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        achievement.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(achievement => achievement.category === selectedCategory)
    }

    if (selectedStatus !== 'all') {
      filtered = filtered.filter(achievement => achievement.status === selectedStatus)
    }

    return filtered
  }

  const getCategoryColor = (category) => {
    const colors = {
      'learning': 'bg-blue-100 text-blue-800',
      'social': 'bg-green-100 text-green-800',
      'streak': 'bg-orange-100 text-orange-800',
      'milestone': 'bg-purple-100 text-purple-800',
      'special': 'bg-yellow-100 text-yellow-800'
    }
    return colors[category] || 'bg-gray-100 text-gray-800'
  }

  const getRarityColor = (rarity) => {
    const colors = {
      'common': 'bg-gray-100 text-gray-800',
      'uncommon': 'bg-green-100 text-green-800',
      'rare': 'bg-blue-100 text-blue-800',
      'epic': 'bg-purple-100 text-purple-800',
      'legendary': 'bg-yellow-100 text-yellow-800'
    }
    return colors[rarity] || 'bg-gray-100 text-gray-800'
  }

  const getStatusIcon = (status) => {
    const icons = {
      'earned': <CheckCircle className="w-5 h-5 text-green-500" />,
      'in-progress': <TrendingUp className="w-5 h-5 text-blue-500" />,
      'locked': <Lock className="w-5 h-5 text-gray-400" />
    }
    return icons[status] || <Lock className="w-5 h-5 text-gray-400" />
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const filteredAchievements = filterAchievements()

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Achievements</h1>
          <p className="text-lg text-gray-600">Unlock rewards and showcase your learning progress</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Total Earned</p>
                <p className="text-2xl font-bold">{userStats.earnedAchievements}/{userStats.totalAchievements}</p>
              </div>
              <Trophy className="w-8 h-8 text-blue-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Total Points</p>
                <p className="text-2xl font-bold">{userStats.totalPoints}</p>
              </div>
              <Star className="w-8 h-8 text-green-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm">In Progress</p>
                <p className="text-2xl font-bold">{userStats.inProgressAchievements}</p>
              </div>
              <Target className="w-8 h-8 text-orange-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">Rare & Above</p>
                <p className="text-2xl font-bold">{userStats.rareAchievements + userStats.legendaryAchievements}</p>
              </div>
              <Award className="w-8 h-8 text-purple-200" />
            </div>
          </div>
        </div>

        {/* Progress to Next Level */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Level Progress</h3>
            <span className="text-sm text-gray-500">Level {userStats.currentLevel}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-4 rounded-full transition-all"
              style={{ width: `${(userStats.totalPoints / userStats.nextLevelPoints) * 100}%` }}
            />
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            <span>{userStats.totalPoints} XP</span>
            <span>{userStats.nextLevelPoints} XP (Level {userStats.currentLevel + 1})</span>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex flex-wrap gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search achievements..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Category:</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Status:</span>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>
                    {status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAchievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`bg-white rounded-xl shadow-sm hover:shadow-lg transition-all overflow-hidden ${
                achievement.status === 'locked' ? 'opacity-75' : ''
              }`}
            >
              <div className={`h-2 ${getRarityColor(achievement.rarity)}`} />
              
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-2xl ${
                      achievement.status === 'locked' ? 'bg-gray-100' : 'bg-blue-100'
                    }`}>
                      {achievement.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{achievement.title}</h3>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(achievement.category)}`}>
                          {achievement.category}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRarityColor(achievement.rarity)}`}>
                          {achievement.rarity}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    {getStatusIcon(achievement.status)}
                  </div>
                </div>
                
                <p className="text-gray-600 text-sm mb-4">{achievement.description}</p>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Points:</span>
                    <span className="font-medium text-gray-900">{achievement.points}</span>
                  </div>
                  
                  {achievement.status === 'in-progress' && (
                    <div>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-gray-500">Progress:</span>
                        <span className="font-medium text-gray-900">{achievement.progress}/{achievement.maxProgress}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all"
                          style={{ width: `${(achievement.progress / achievement.maxProgress) * 100}%` }}
                        />
                      </div>
                    </div>
                  )}
                  
                  {achievement.status === 'earned' && (
                    <div className="text-sm text-green-600">
                      <div className="font-medium">Earned on {formatDate(achievement.earnedDate)}</div>
                    </div>
                  )}
                  
                  {achievement.status === 'locked' && (
                    <div className="text-sm text-gray-500">
                      <div className="font-medium">Locked</div>
                      <div className="text-xs mt-1">Complete requirements to unlock</div>
                    </div>
                  )}
                </div>
                
                {achievement.status === 'earned' && achievement.unlockedRewards.length > 0 && (
                  <div className="mt-4 pt-4 border-t">
                    <div className="text-sm font-medium text-gray-900 mb-2">Unlocked Rewards:</div>
                    <div className="flex flex-wrap gap-1">
                      {achievement.unlockedRewards.map((reward, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full"
                        >
                          {reward}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredAchievements.length === 0 && (
          <div className="text-center py-12">
            <Trophy className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No achievements found</h3>
            <p className="text-gray-600">Try adjusting your filters or start learning to unlock achievements</p>
          </div>
        )}

        {/* Motivational Section */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white text-center">
          <Trophy className="w-16 h-16 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4">Keep Unlocking Achievements!</h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Every lesson you complete, every word you learn, and every test you pass brings you closer to new achievements. 
            Keep practicing to unlock rare and legendary rewards!
          </p>
          <div className="flex justify-center space-x-4">
            <Link
              to="/dashboard"
              className="px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 font-medium"
            >
              Continue Learning
            </Link>
            <Link
              to="/leaderboard"
              className="px-6 py-3 bg-blue-700 text-white rounded-lg hover:bg-blue-800 font-medium"
            >
              View Leaderboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AchievementsPage
