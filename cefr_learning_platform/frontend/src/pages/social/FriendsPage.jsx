import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Users, Search, UserPlus, MessageCircle, MoreVertical, Target, TrendingUp, Award, Clock, Filter, CheckCircle, XCircle, AlertCircle } from 'lucide-react'
import { toast } from 'react-hot-toast'

const FriendsPage = () => {
  const [friends, setFriends] = useState([])
  const [friendRequests, setFriendRequests] = useState([])
  const [suggestions, setSuggestions] = useState([])
  const [userStats, setUserStats] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTab, setSelectedTab] = useState('all')
  const [isLoading, setIsLoading] = useState(true)

  const tabs = ['all', 'online', 'friends', 'requests', 'suggestions']

  useEffect(() => {
    fetchFriendsData()
  }, [])

  const fetchFriendsData = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockStats = {
        totalFriends: 156,
        onlineFriends: 23,
        pendingRequests: 5,
        sentRequests: 3,
        studyGroups: 8
      }

      const mockFriends = [
        {
          id: 1,
          name: 'Emma Wilson',
          level: 'B2',
          country: 'Canada',
          isOnline: true,
          studyStreak: 15,
          mutualFriends: 12,
          status: 'friends'
        },
        {
          id: 2,
          name: 'Carlos Rodriguez',
          level: 'C1',
          country: 'Spain',
          isOnline: true,
          studyStreak: 23,
          mutualFriends: 8,
          status: 'friends'
        }
      ]

      const mockRequests = [
        {
          id: 101,
          name: 'Sophie Martin',
          level: 'B1',
          country: 'France',
          isOnline: false,
          mutualFriends: 3,
          status: 'pending'
        }
      ]

      setFriends(mockFriends)
      setFriendRequests(mockRequests)
      setUserStats(mockStats)
    } catch (error) {
      toast.error('Failed to load friends')
    } finally {
      setIsLoading(false)
    }
  }

  const handleAcceptRequest = (requestId) => {
    setFriendRequests(prev => prev.filter(req => req.id !== requestId))
    toast.success('Friend request accepted!')
  }

  const handleRejectRequest = (requestId) => {
    setFriendRequests(prev => prev.filter(req => req.id !== requestId))
    toast.info('Friend request rejected')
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Friends</h1>
                <div className="flex space-x-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search friends..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
                    />
                  </div>
                </div>
              </div>

              <div className="flex space-x-1 mb-6">
                {tabs.map(tab => (
                  <button
                    key={tab}
                    onClick={() => setSelectedTab(tab)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedTab === tab
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                {friends.map(friend => (
                  <div key={friend.id} className="flex items-center justify-between p-4 border rounded-lg hover:border-blue-300">
                    <div className="flex items-center space-x-4">
                      <div className="relative">
                        <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                          <Users className="w-6 h-6 text-gray-400" />
                        </div>
                        {friend.isOnline && (
                          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                        )}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{friend.name}</h3>
                        <div className="flex items-center space-x-2 text-sm text-gray-500">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(friend.level)}`}>
                            {friend.level}
                          </span>
                          <span>{friend.country}</span>
                          <span>• {friend.mutualFriends} mutual</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-gray-600 hover:text-blue-600">
                        <MessageCircle className="w-5 h-5" />
                      </button>
                      <button className="p-2 text-gray-600 hover:text-gray-900">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {friendRequests.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Friend Requests</h2>
                <div className="space-y-4">
                  {friendRequests.map(request => (
                    <div key={request.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                          <Users className="w-6 h-6 text-gray-400" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{request.name}</h3>
                          <div className="flex items-center space-x-2 text-sm text-gray-500">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(request.level)}`}>
                              {request.level}
                            </span>
                            <span>{request.country}</span>
                            <span>• {request.mutualFriends} mutual</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleAcceptRequest(request.id)}
                          className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => handleRejectRequest(request.id)}
                          className="px-3 py-1 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Friend Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Friends</span>
                  <span className="font-medium">{userStats?.totalFriends}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Online Now</span>
                  <span className="font-medium text-green-600">{userStats?.onlineFriends}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Pending Requests</span>
                  <span className="font-medium">{userStats?.pendingRequests}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Study Groups</span>
                  <span className="font-medium">{userStats?.studyGroups}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Find Friends</h3>
              <div className="space-y-3">
                <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  <UserPlus className="w-4 h-4 inline mr-2" />
                  Discover People
                </button>
                <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                  <Users className="w-4 h-4 inline mr-2" />
                  Join Study Groups
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FriendsPage
