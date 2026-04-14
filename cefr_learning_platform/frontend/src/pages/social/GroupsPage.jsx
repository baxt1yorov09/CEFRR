import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Users, Search, Plus, Calendar, Clock, Target, TrendingUp, Award, Filter, Globe, Lock, CheckCircle, MessageCircle } from 'lucide-react'
import { toast } from 'react-hot-toast'

const GroupsPage = () => {
  const [groups, setGroups] = useState([])
  const [userGroups, setUserGroups] = useState([])
  const [suggestedGroups, setSuggestedGroups] = useState([])
  const [userStats, setUserStats] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedLevel, setSelectedLevel] = useState('all')
  const [selectedTab, setSelectedTab] = useState('all')
  const [isLoading, setIsLoading] = useState(true)

  const tabs = ['all', 'my-groups', 'suggested', 'popular']
  const categories = ['all', 'conversation', 'grammar', 'vocabulary', 'exam-prep', 'business', 'casual']
  const levels = ['all', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']

  useEffect(() => {
    fetchGroupsData()
  }, [])

  useEffect(() => {
    filterGroups()
  }, [groups, searchTerm, selectedCategory, selectedLevel, selectedTab])

  const fetchGroupsData = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockStats = {
        totalGroups: 234,
        myGroups: 8,
        totalMembers: 1560,
        activeGroups: 5,
        studyTime: 45 // hours in groups
      }

      const mockGroups = [
        {
          id: 1,
          name: 'B2 Conversation Club',
          description: 'Practice your speaking skills with intermediate learners. Weekly topics and casual conversations.',
          category: 'conversation',
          level: 'B2',
          memberCount: 156,
          isPrivate: false,
          isJoined: true,
          role: 'member',
          avatar: '/images/groups/conversation.jpg',
          coverImage: '/images/groups/conversation-cover.jpg',
          createdAt: '2023-06-15',
          lastActivity: '2024-01-15T10:30:00Z',
          nextMeeting: '2024-01-16T15:00:00Z',
          tags: ['speaking', 'conversation', 'B2'],
          languages: ['English'],
          country: 'Global',
          admins: ['Sarah Johnson', 'Mike Chen'],
          rules: [
            'Be respectful to all members',
            'Practice English only',
            'Attend meetings regularly',
            'Help others learn'
          ]
        },
        {
          id: 2,
          name: 'IELTS Preparation Squad',
          description: 'Dedicated group for IELTS test preparation. Share tips, practice tests, and support each other.',
          category: 'exam-prep',
          level: 'B2',
          memberCount: 89,
          isPrivate: false,
          isJoined: true,
          role: 'admin',
          avatar: '/images/groups/ielts.jpg',
          coverImage: '/images/groups/ielts-cover.jpg',
          createdAt: '2023-08-20',
          lastActivity: '2024-01-14T18:45:00Z',
          nextMeeting: '2024-01-17T19:00:00Z',
          tags: ['IELTS', 'exam-prep', 'writing', 'reading'],
          languages: ['English'],
          country: 'Global',
          admins: ['You', 'David Martinez'],
          rules: [
            'Share study materials',
            'Participate in discussions',
            'Attend practice sessions',
            'No spam allowed'
          ]
        },
        {
          id: 3,
          name: 'Business English Professionals',
          description: 'Network with professionals and improve business communication skills.',
          category: 'business',
          level: 'C1',
          memberCount: 234,
          isPrivate: true,
          isJoined: false,
          role: null,
          avatar: '/images/groups/business.jpg',
          coverImage: '/images/groups/business-cover.jpg',
          createdAt: '2023-03-10',
          lastActivity: '2024-01-15T09:15:00Z',
          nextMeeting: '2024-01-18T14:00:00Z',
          tags: ['business', 'professional', 'C1'],
          languages: ['English'],
          country: 'Global',
          admins: ['Michael Chen', 'Lisa Wang'],
          rules: [
            'Professional conduct required',
            'Share business insights',
            'Networking encouraged',
            'Confidentiality respected'
          ]
        },
        {
          id: 4,
          name: 'Grammar Gurus',
          description: 'Master English grammar with detailed explanations and practice exercises.',
          category: 'grammar',
          level: 'B1',
          memberCount: 178,
          isPrivate: false,
          isJoined: false,
          role: null,
          avatar: '/images/groups/grammar.jpg',
          coverImage: '/images/groups/grammar-cover.jpg',
          createdAt: '2023-09-05',
          lastActivity: '2024-01-13T16:20:00Z',
          nextMeeting: '2024-01-19T16:00:00Z',
          tags: ['grammar', 'B1', 'writing'],
          languages: ['English'],
          country: 'Global',
          admins: ['Emma Thompson', 'James Wilson'],
          rules: [
            'Ask questions freely',
            'Help others understand',
            'Practice regularly',
            'Share resources'
          ]
        },
        {
          id: 5,
          name: 'Vocabulary Builders',
          description: 'Expand your vocabulary with daily words, idioms, and expressions.',
          category: 'vocabulary',
          level: 'A2',
          memberCount: 312,
          isPrivate: false,
          isJoined: true,
          role: 'member',
          avatar: '/images/groups/vocabulary.jpg',
          coverImage: '/images/groups/vocabulary-cover.jpg',
          createdAt: '2023-07-22',
          lastActivity: '2024-01-15T11:45:00Z',
          nextMeeting: null,
          tags: ['vocabulary', 'A2', 'daily-practice'],
          languages: ['English'],
          country: 'Global',
          admins: ['Sophie Martin', 'Ahmed Hassan'],
          rules: [
            'Share new words daily',
            'Use words in sentences',
            'Learn from others',
            'Be consistent'
          ]
        },
        {
          id: 6,
          name: 'Casual English Chat',
          description: 'Relaxed environment for everyday English practice and cultural exchange.',
          category: 'casual',
          level: 'A1',
          memberCount: 445,
          isPrivate: false,
          isJoined: false,
          role: null,
          avatar: '/images/groups/casual.jpg',
          coverImage: '/images/groups/casual-cover.jpg',
          createdAt: '2023-04-18',
          lastActivity: '2024-01-15T12:30:00Z',
          nextMeeting: '2024-01-16T20:00:00Z',
          tags: ['casual', 'A1', 'conversation'],
          languages: ['English'],
          country: 'Global',
          admins: ['Maria Silva', 'John Doe'],
          rules: [
            'Be friendly and welcoming',
            'Practice English only',
            'Share cultural experiences',
            'Have fun learning'
          ]
        }
      ]
      
      setGroups(mockGroups)
      setUserGroups(mockGroups.filter(g => g.isJoined))
      setSuggestedGroups(mockGroups.filter(g => !g.isJoined).slice(0, 3))
      setUserStats(mockStats)
    } catch (error) {
      toast.error('Failed to load groups')
    } finally {
      setIsLoading(false)
    }
  }

  const filterGroups = () => {
    let filtered = groups

    if (searchTerm) {
      filtered = filtered.filter(group =>
        group.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        group.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        group.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(group => group.category === selectedCategory)
    }

    if (selectedLevel !== 'all') {
      filtered = filtered.filter(group => group.level === selectedLevel)
    }

    if (selectedTab === 'my-groups') {
      filtered = filtered.filter(group => group.isJoined)
    } else if (selectedTab === 'suggested') {
      filtered = filtered.filter(group => !group.isJoined)
    }

    return filtered
  }

  const handleJoinGroup = async (groupId) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setGroups(prev => prev.map(group =>
        group.id === groupId
          ? { ...group, isJoined: true, role: 'member' }
          : group
      ))
      
      toast.success('Successfully joined the group!')
    } catch (error) {
      toast.error('Failed to join group')
    }
  }

  const handleLeaveGroup = async (groupId) => {
    if (!confirm('Are you sure you want to leave this group?')) return
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setGroups(prev => prev.map(group =>
        group.id === groupId
          ? { ...group, isJoined: false, role: null }
          : group
      ))
      
      toast.info('You left the group')
    } catch (error) {
      toast.error('Failed to leave group')
    }
  }

  const getCategoryColor = (category) => {
    const colors = {
      'conversation': 'bg-blue-100 text-blue-800',
      'grammar': 'bg-green-100 text-green-800',
      'vocabulary': 'bg-purple-100 text-purple-800',
      'exam-prep': 'bg-orange-100 text-orange-800',
      'business': 'bg-red-100 text-red-800',
      'casual': 'bg-yellow-100 text-yellow-800'
    }
    return colors[category] || 'bg-gray-100 text-gray-800'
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

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    })
  }

  const formatTime = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const filteredGroups = filterGroups()

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Study Groups</h1>
            <p className="text-gray-600 mt-1">Join communities to learn together</p>
          </div>
          <Link
            to="/groups/create"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Group
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Total Groups</p>
                <p className="text-2xl font-bold">{userStats.totalGroups}</p>
              </div>
              <Users className="w-8 h-8 text-blue-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">My Groups</p>
                <p className="text-2xl font-bold">{userStats.myGroups}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm">Total Members</p>
                <p className="text-2xl font-bold">{userStats.totalMembers}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-orange-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">Study Time</p>
                <p className="text-2xl font-bold">{userStats.studyTime}h</p>
              </div>
              <Clock className="w-8 h-8 text-purple-200" />
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex flex-wrap gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search groups..."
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
                    {category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' ')}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Level:</span>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {levels.map(level => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-6">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setSelectedTab(tab)}
              className={`px-6 py-3 rounded-lg text-sm font-medium transition-colors ${
                selectedTab === tab
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1).replace('-', ' ')}
            </button>
          ))}
        </div>

        {/* Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGroups.map((group) => (
            <div
              key={group.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden"
            >
              {/* Group Header */}
              <div className="relative h-32 bg-gradient-to-br from-blue-400 to-purple-500">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Users className="w-16 h-16 text-white opacity-50" />
                </div>
                
                <div className="absolute top-4 left-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(group.category)}`}>
                    {group.category.replace('-', ' ')}
                  </span>
                </div>
                
                <div className="absolute top-4 right-4">
                  {group.isPrivate ? (
                    <Lock className="w-4 h-4 text-white" />
                  ) : (
                    <Globe className="w-4 h-4 text-white" />
                  )}
                </div>

                {/* Group Avatar */}
                <div className="absolute bottom-0 left-6 transform translate-y-1/2">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                    <Users className="w-8 h-8 text-gray-400" />
                  </div>
                </div>
              </div>

              {/* Group Content */}
              <div className="pt-10 pb-6 px-6">
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{group.name}</h3>
                    {group.isJoined && (
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        group.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-green-100 text-green-800'
                      }`}>
                        {group.role}
                      </span>
                    )}
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {group.description}
                  </p>
                  
                  <div className="flex items-center space-x-3 text-sm text-gray-500 mb-3">
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      <span>{group.memberCount} members</span>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(group.level)}`}>
                      {group.level}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {group.tags.slice(0, 3).map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {group.nextMeeting && (
                  <div className="bg-blue-50 rounded-lg p-3 mb-4">
                    <div className="flex items-center text-sm">
                      <Calendar className="w-4 h-4 text-blue-600 mr-2" />
                      <span className="text-blue-800">
                        Next meeting: {formatDate(group.nextMeeting)} at {formatTime(group.nextMeeting)}
                      </span>
                    </div>
                  </div>
                )}

                <div className="flex space-x-2">
                  <Link
                    to={`/groups/${group.id}`}
                    className="flex-1 inline-flex items-center justify-center px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm"
                  >
                    View Group
                  </Link>
                  
                  {group.isJoined ? (
                    <button
                      onClick={() => handleLeaveGroup(group.id)}
                      className="flex-1 inline-flex items-center justify-center px-3 py-2 border border-red-300 text-red-700 rounded-lg hover:bg-red-50 text-sm"
                    >
                      Leave
                    </button>
                  ) : (
                    <button
                      onClick={() => handleJoinGroup(group.id)}
                      className="flex-1 inline-flex items-center justify-center px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
                    >
                      Join
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredGroups.length === 0 && (
          <div className="text-center py-12">
            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No groups found</h3>
            <p className="text-gray-600 mb-4">
              {selectedTab !== 'all' || selectedCategory !== 'all' || selectedLevel !== 'all' || searchTerm
                ? 'Try adjusting your filters'
                : 'Create your own study group to get started'
              }
            </p>
            <Link
              to="/groups/create"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Group
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default GroupsPage
