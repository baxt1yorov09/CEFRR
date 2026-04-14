import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Trophy, TrendingUp, Users, Target, Award, Calendar, Filter, Search, Globe, Crown, Medal, Star } from 'lucide-react'
import { toast } from 'react-hot-toast'

const LeaderboardPage = () => {
  const [leaderboard, setLeaderboard] = useState([])
  const [userRank, setUserRank] = useState(null)
  const [selectedPeriod, setSelectedPeriod] = useState('weekly')
  const [selectedCategory, setSelectedCategory] = useState('overall')
  const [selectedLevel, setSelectedLevel] = useState('all')
  const [isLoading, setIsLoading] = useState(true)

  const periods = ['daily', 'weekly', 'monthly', 'all-time']
  const categories = ['overall', 'lessons', 'vocabulary', 'speaking', 'reading', 'writing', 'listening', 'tests']
  const levels = ['all', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']

  useEffect(() => {
    fetchLeaderboardData()
  }, [selectedPeriod, selectedCategory, selectedLevel])

  const fetchLeaderboardData = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockLeaderboard = [
        {
          id: 1,
          rank: 1,
          name: 'Sarah Johnson',
          avatar: '/images/users/sarah.jpg',
          level: 'C1',
          country: 'United Kingdom',
          score: 15420,
          xp: 15420,
          streak: 45,
          lessonsCompleted: 234,
          vocabularyMastered: 892,
          speakingMinutes: 1560,
          readingHours: 89,
          writingExercises: 156,
          listeningHours: 67,
          testAverage: 94,
          change: '+2',
          badges: ['Top Learner', 'Streak Master', 'Vocabulary King', 'Speaking Star'],
          achievements: [
            { icon: '🔥', name: '30 Day Streak', description: '30 consecutive days of learning' },
            { icon: '📚', name: 'Bookworm', description: 'Read for 100+ hours' },
            { icon: '🎯', name: 'Perfect Score', description: '100% on 10+ tests' }
          ]
        },
        {
          id: 2,
          rank: 2,
          name: 'Michael Chen',
          avatar: '/images/users/michael.jpg',
          level: 'C2',
          country: 'Singapore',
          score: 14890,
          xp: 14890,
          streak: 38,
          lessonsCompleted: 267,
          vocabularyMastered: 1023,
          speakingMinutes: 1890,
          readingHours: 102,
          writingExercises: 189,
          listeningHours: 89,
          testAverage: 96,
          change: '-1',
          badges: ['Grammar Guru', 'Test Champion', 'Writing Expert'],
          achievements: [
            { icon: '🏆', name: 'Champion', description: 'First place in monthly contest' },
            { icon: '✍️', name: 'Writer', description: 'Completed 200+ writing exercises' }
          ]
        },
        {
          id: 3,
          rank: 3,
          name: 'Emma Wilson',
          avatar: '/images/users/emma.jpg',
          level: 'B2',
          country: 'Canada',
          score: 13240,
          xp: 13240,
          streak: 52,
          lessonsCompleted: 198,
          vocabularyMastered: 745,
          speakingMinutes: 1234,
          readingHours: 78,
          writingExercises: 134,
          listeningHours: 56,
          testAverage: 88,
          change: '+5',
          badges: ['Streak Master', 'Conversation Pro', 'Dedicated Learner'],
          achievements: [
            { icon: '🔥', name: '50 Day Streak', description: '50 consecutive days of learning' },
            { icon: '💬', name: 'Social Butterfly', description: 'Made 100+ friends' }
          ]
        },
        {
          id: 4,
          rank: 4,
          name: 'Carlos Rodriguez',
          avatar: '/images/users/carlos.jpg',
          level: 'B2',
          country: 'Spain',
          score: 12890,
          xp: 12890,
          streak: 28,
          lessonsCompleted: 189,
          vocabularyMastered: 678,
          speakingMinutes: 1098,
          readingHours: 89,
          writingExercises: 123,
          listeningHours: 67,
          testAverage: 91,
          change: '0',
          badges: ['Vocabulary Expert', 'Grammar Master'],
          achievements: [
            { icon: '📖', name: 'Reader', description: 'Read 50+ books' },
            { icon: '🗣️', name: 'Speaker', description: '1000+ minutes of speaking' }
          ]
        },
        {
          id: 5,
          rank: 5,
          name: 'Yuki Tanaka',
          avatar: '/images/users/yuki.jpg',
          level: 'B1',
          country: 'Japan',
          score: 11560,
          xp: 11560,
          streak: 35,
          lessonsCompleted: 167,
          vocabularyMastered: 567,
          speakingMinutes: 890,
          readingHours: 67,
          writingExercises: 98,
          listeningHours: 45,
          testAverage: 85,
          change: '+3',
          badges: ['Consistent Learner', 'Rising Star'],
          achievements: [
            { icon: '⭐', name: 'Rising Star', description: 'Climbed 10+ ranks this month' },
            { icon: '🎯', name: 'Goal Setter', description: 'Achieved all monthly goals' }
          ]
        },
        {
          id: 6,
          rank: 6,
          name: 'Lisa Wang',
          avatar: '/images/users/lisa.jpg',
          level: 'C1',
          country: 'Australia',
          score: 10980,
          xp: 10980,
          streak: 22,
          lessonsCompleted: 145,
          vocabularyMastered: 823,
          speakingMinutes: 756,
          readingHours: 98,
          writingExercises: 167,
          listeningHours: 78,
          testAverage: 89,
          change: '-2',
          badges: ['Writing Expert', 'Reading Enthusiast'],
          achievements: [
            { icon: '✍️', name: 'Author', description: 'Wrote 50+ essays' },
            { icon: '📚', name: 'Scholar', description: 'Completed advanced courses' }
          ]
        },
        {
          id: 7,
          rank: 7,
          name: 'David Martinez',
          avatar: '/images/users/david.jpg',
          level: 'C2',
          country: 'United States',
          score: 10340,
          xp: 10340,
          streak: 41,
          lessonsCompleted: 178,
          vocabularyMastered: 945,
          speakingMinutes: 678,
          readingHours: 123,
          writingExercises: 145,
          listeningHours: 89,
          testAverage: 93,
          change: '+1',
          badges: ['Grammar Expert', 'Test Master', 'All-Rounder'],
          achievements: [
            { icon: '🏆', name: 'All-Rounder', description: 'Excelled in all categories' },
            { icon: '🎯', name: 'Perfectionist', description: '95%+ average score' }
          ]
        },
        {
          id: 8,
          rank: 8,
          name: 'Sophie Martin',
          avatar: '/images/users/sophie.jpg',
          level: 'B2',
          country: 'France',
          score: 9870,
          xp: 9870,
          streak: 18,
          lessonsCompleted: 134,
          vocabularyMastered: 534,
          speakingMinutes: 567,
          readingHours: 56,
          writingExercises: 89,
          listeningHours: 34,
          testAverage: 82,
          change: '-3',
          badges: ['Dedicated Learner', 'Grammar Pro'],
          achievements: [
            { icon: '📝', name: 'Note Taker', description: 'Created 100+ study notes' },
            { icon: '🎓', name: 'Student', description: 'Completed 50+ lessons' }
          ]
        },
        {
          id: 9,
          rank: 9,
          name: 'Ahmed Hassan',
          avatar: '/images/users/ahmed.jpg',
          level: 'B2',
          country: 'Egypt',
          score: 9230,
          xp: 9230,
          streak: 30,
          lessonsCompleted: 123,
          vocabularyMastered: 456,
          speakingMinutes: 489,
          readingHours: 45,
          writingExercises: 78,
          listeningHours: 67,
          testAverage: 87,
          change: '+4',
          badges: ['Consistent Learner', 'Speaking Pro'],
          achievements: [
            { icon: '🗣️', name: 'Orator', description: '500+ minutes of speaking practice' },
            { icon: '🔥', name: 'Dedicated', description: '30+ day streak multiple times' }
          ]
        },
        {
          id: 10,
          rank: 10,
          name: 'Maria Silva',
          avatar: '/images/users/maria.jpg',
          level: 'A2',
          country: 'Brazil',
          score: 8900,
          xp: 8900,
          streak: 25,
          lessonsCompleted: 98,
          vocabularyMastered: 345,
          speakingMinutes: 345,
          readingHours: 34,
          writingExercises: 56,
          listeningHours: 23,
          testAverage: 79,
          change: '0',
          badges: ['Rising Star', 'Consistent'],
          achievements: [
            { icon: '🌟', name: 'Beginner Pro', description: 'Top performer at A2 level' },
            { icon: '📈', name: 'Improver', description: '20+ rank improvement' }
          ]
        }
      ]

      const mockUserRank = {
        id: 999,
        rank: 156,
        name: 'You',
        avatar: '/images/users/you.jpg',
        level: 'B1',
        country: 'Your Country',
        score: 3450,
        xp: 3450,
        streak: 12,
        lessonsCompleted: 45,
        vocabularyMastered: 123,
        speakingMinutes: 234,
        readingHours: 12,
        writingExercises: 23,
        listeningHours: 8,
        testAverage: 76,
        change: '+8',
        badges: ['Dedicated Learner'],
        achievements: [
          { icon: '🔥', name: '10 Day Streak', description: '10 consecutive days of learning' }
        ]
      }
      
      setLeaderboard(mockLeaderboard)
      setUserRank(mockUserRank)
    } catch (error) {
      toast.error('Failed to load leaderboard')
    } finally {
      setIsLoading(false)
    }
  }

  const getRankIcon = (rank) => {
    if (rank === 1) return <Crown className="w-6 h-6 text-yellow-500" />
    if (rank === 2) return <Medal className="w-6 h-6 text-gray-400" />
    if (rank === 3) return <Medal className="w-6 h-6 text-orange-600" />
    return <span className="w-6 h-6 flex items-center justify-center text-sm font-bold text-gray-600">{rank}</span>
  }

  const getRankBadge = (rank) => {
    if (rank === 1) return 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-white'
    if (rank === 2) return 'bg-gradient-to-r from-gray-300 to-gray-500 text-white'
    if (rank === 3) return 'bg-gradient-to-r from-orange-400 to-orange-600 text-white'
    return 'bg-gray-100 text-gray-700'
  }

  const getLevelColor = (level) => {
    const colors = {
      'A1': 'bg-green-100 text-green-800',
      'A2': 'bg-blue-100 text-blue-800',
      'B1': 'bg-yellow-100 text-yellow-800',
      'B2': 'bg-orange-100 text-orange-800',
      'C1': 'bg-red-100 text-red-800',
      'C2': 'bg-purple-100 text-purple-800'
    }
    return colors[level] || 'bg-gray-100 text-gray-800'
  }

  const getChangeColor = (change) => {
    if (change.startsWith('+')) return 'text-green-600'
    if (change.startsWith('-')) return 'text-red-600'
    return 'text-gray-600'
  }

  const getChangeIcon = (change) => {
    if (change.startsWith('+')) return <TrendingUp className="w-4 h-4" />
    if (change.startsWith('-')) return <TrendingUp className="w-4 h-4 rotate-180" />
    return null
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Leaderboard</h1>
          <p className="text-lg text-gray-600">Compete with learners worldwide and track your progress</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Time Period</label>
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {periods.map(period => (
                  <option key={period} value={period}>
                    {period.charAt(0).toUpperCase() + period.slice(1).replace('-', ' ')}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Level</label>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {levels.map(level => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex items-end">
              <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Apply Filters
              </button>
            </div>
          </div>
        </div>

        {/* Top 3 Winners */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {leaderboard.slice(0, 3).map((user, index) => (
            <div key={user.id} className="bg-white rounded-xl shadow-sm p-6 text-center">
              <div className="mb-4">
                <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center ${getRankBadge(user.rank)}`}>
                  {getRankIcon(user.rank)}
                </div>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{user.name}</h3>
              <div className="flex items-center justify-center space-x-2 mb-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(user.level)}`}>
                  {user.level}
                </span>
                <span className="text-sm text-gray-500">{user.country}</span>
              </div>
              <div className="text-2xl font-bold text-blue-600 mb-2">{user.score.toLocaleString()}</div>
              <div className="text-sm text-gray-600 mb-4">Total XP</div>
              <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
                <div className="flex items-center">
                  <Trophy className="w-4 h-4 mr-1" />
                  {user.lessonsCompleted} lessons
                </div>
                <div className="flex items-center">
                  <Target className="w-4 h-4 mr-1" />
                  {user.streak} day streak
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Your Rank */}
        {userRank && (
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl shadow-sm p-6 mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold">#{userRank.rank}</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold">Your Rank</h3>
                  <p className="text-blue-100">Keep climbing to reach the top!</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold">{userRank.score.toLocaleString()}</div>
                <div className="text-blue-100">Total XP</div>
              </div>
            </div>
          </div>
        )}

        {/* Full Leaderboard */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">All Rankings</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rank</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Level</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Score</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Streak</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Lessons</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Change</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {leaderboard.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {getRankIcon(user.rank)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                          <Users className="w-4 h-4 text-gray-400" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{user.name}</div>
                          <div className="text-sm text-gray-500">{user.country}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(user.level)}`}>
                        {user.level}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{user.score.toLocaleString()}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center text-sm text-gray-900">
                        <Target className="w-4 h-4 mr-1 text-orange-500" />
                        {user.streak}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {user.lessonsCompleted}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`flex items-center text-sm font-medium ${getChangeColor(user.change)}`}>
                        {getChangeIcon(user.change)}
                        {user.change}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Motivational Section */}
        <div className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white text-center">
          <Trophy className="w-16 h-16 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4">Keep Learning, Keep Climbing!</h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Every lesson you complete, every word you learn, and every test you pass brings you closer to the top. 
            The leaderboard updates daily, so keep practicing to see your name rise!
          </p>
          <div className="flex justify-center space-x-4">
            <Link
              to="/dashboard"
              className="px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 font-medium"
            >
              Continue Learning
            </Link>
            <Link
              to="/achievements"
              className="px-6 py-3 bg-blue-700 text-white rounded-lg hover:bg-blue-800 font-medium"
            >
              View Achievements
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LeaderboardPage
