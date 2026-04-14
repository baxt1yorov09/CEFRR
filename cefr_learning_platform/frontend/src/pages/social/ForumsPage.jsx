import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MessageSquare, Search, Plus, Filter, TrendingUp, Clock, Users, Eye, ThumbsUp, Pin, Lock, CheckCircle, AlertCircle, Calendar } from 'lucide-react'
import { toast } from 'react-hot-toast'

const ForumsPage = () => {
  const [forums, setForums] = useState([])
  const [topics, setTopics] = useState([])
  const [userStats, setUserStats] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedSort, setSelectedSort] = useState('recent')
  const [isLoading, setIsLoading] = useState(true)

  const categories = ['all', 'grammar', 'vocabulary', 'speaking', 'listening', 'reading', 'writing', 'exam-prep', 'general']
  const sortOptions = ['recent', 'popular', 'trending', 'unanswered']

  useEffect(() => {
    fetchForumsData()
  }, [])

  useEffect(() => {
    filterTopics()
  }, [topics, searchTerm, selectedCategory, selectedSort])

  const fetchForumsData = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockStats = {
        totalTopics: 1234,
        totalReplies: 8901,
        activeUsers: 456,
        yourPosts: 23,
        yourReplies: 67,
        reputation: 156
      }

      const mockForums = [
        {
          id: 1,
          name: 'Grammar Help',
          description: 'Get help with grammar questions and share tips',
          category: 'grammar',
          topicCount: 234,
          postCount: 1567,
          lastActivity: '2024-01-15T10:30:00Z',
          icon: '📚',
          color: 'blue'
        },
        {
          id: 2,
          name: 'Vocabulary Building',
          description: 'Share new words, idioms, and learning strategies',
          category: 'vocabulary',
          topicCount: 189,
          postCount: 1234,
          lastActivity: '2024-01-15T09:45:00Z',
          icon: '📖',
          color: 'green'
        },
        {
          id: 3,
          name: 'Speaking Practice',
          description: 'Tips and resources for improving speaking skills',
          category: 'speaking',
          topicCount: 156,
          postCount: 987,
          lastActivity: '2024-01-14T18:20:00Z',
          icon: '🗣️',
          color: 'orange'
        },
        {
          id: 4,
          name: 'IELTS Preparation',
          description: 'Discuss IELTS strategies and share experiences',
          category: 'exam-prep',
          topicCount: 298,
          postCount: 2345,
          lastActivity: '2024-01-15T11:15:00Z',
          icon: '🎯',
          color: 'red'
        },
        {
          id: 5,
          name: 'General Discussion',
          description: 'General English learning discussions',
          category: 'general',
          topicCount: 357,
          postCount: 2768,
          lastActivity: '2024-01-15T12:00:00Z',
          icon: '💬',
          color: 'purple'
        }
      ]

      const mockTopics = [
        {
          id: 1,
          title: 'How to improve speaking fluency?',
          content: 'I\'ve been learning English for 2 years but still struggle with speaking fluency. Any tips?',
          authorId: 1,
          authorName: 'John Doe',
          authorAvatar: '/images/users/john.jpg',
          authorLevel: 'B2',
          authorReputation: 156,
          category: 'speaking',
          forumId: 3,
          forumName: 'Speaking Practice',
          views: 234,
          replies: 18,
          likes: 45,
          isPinned: true,
          isLocked: false,
          isSolved: false,
          tags: ['speaking', 'fluency', 'tips'],
          createdAt: '2024-01-14T10:30:00Z',
          lastReply: '2024-01-15T10:30:00Z',
          lastReplyAuthor: 'Sarah Johnson'
        },
        {
          id: 2,
          title: 'Best resources for IELTS writing task 2?',
          content: 'Looking for recommended books, websites, or courses for IELTS writing task 2 preparation.',
          authorId: 2,
          authorName: 'Emma Wilson',
          authorAvatar: '/images/users/emma.jpg',
          authorLevel: 'C1',
          authorReputation: 289,
          category: 'exam-prep',
          forumId: 4,
          forumName: 'IELTS Preparation',
          views: 567,
          replies: 34,
          likes: 89,
          isPinned: false,
          isLocked: false,
          isSolved: true,
          tags: ['IELTS', 'writing', 'resources'],
          createdAt: '2024-01-13T14:20:00Z',
          lastReply: '2024-01-15T09:45:00Z',
          lastReplyAuthor: 'Mike Chen'
        },
        {
          id: 3,
          title: 'Difference between "affect" and "effect"',
          content: 'Can someone explain the difference between affect and effect with examples?',
          authorId: 3,
          authorName: 'Carlos Rodriguez',
          authorAvatar: '/images/users/carlos.jpg',
          authorLevel: 'B1',
          authorReputation: 78,
          category: 'grammar',
          forumId: 1,
          forumName: 'Grammar Help',
          views: 123,
          replies: 12,
          likes: 23,
          isPinned: false,
          isLocked: false,
          isSolved: true,
          tags: ['grammar', 'confusing-words'],
          createdAt: '2024-01-12T16:45:00Z',
          lastReply: '2024-01-14T18:20:00Z',
          lastReplyAuthor: 'David Martinez'
        },
        {
          id: 4,
          title: 'Daily vocabulary challenge - Day 15',
          content: 'Today\'s word: "ubiquitous". Try to use it in a sentence!',
          authorId: 4,
          authorName: 'Sophie Martin',
          authorAvatar: '/images/users/sophie.jpg',
          authorLevel: 'B2',
          authorReputation: 234,
          category: 'vocabulary',
          forumId: 2,
          forumName: 'Vocabulary Building',
          views: 89,
          replies: 45,
          likes: 67,
          isPinned: false,
          isLocked: false,
          isSolved: false,
          tags: ['vocabulary', 'daily-challenge', 'ubiquitous'],
          createdAt: '2024-01-15T08:00:00Z',
          lastReply: '2024-01-15T11:15:00Z',
          lastReplyAuthor: 'Yuki Tanaka'
        },
        {
          id: 5,
          title: 'Announcement: Forum rules updated',
          content: 'Please review the updated forum rules and guidelines. Important changes regarding posting etiquette.',
          authorId: 5,
          authorName: 'Admin',
          authorAvatar: '/images/users/admin.jpg',
          authorLevel: 'Native',
          authorReputation: 999,
          category: 'general',
          forumId: 5,
          forumName: 'General Discussion',
          views: 890,
          replies: 23,
          likes: 156,
          isPinned: true,
          isLocked: true,
          isSolved: false,
          tags: ['announcement', 'rules'],
          createdAt: '2024-01-10T09:00:00Z',
          lastReply: '2024-01-12T14:30:00Z',
          lastReplyAuthor: 'Admin'
        }
      ]
      
      setForums(mockForums)
      setTopics(mockTopics)
      setUserStats(mockStats)
    } catch (error) {
      toast.error('Failed to load forums')
    } finally {
      setIsLoading(false)
    }
  }

  const filterTopics = () => {
    let filtered = topics

    if (searchTerm) {
      filtered = filtered.filter(topic =>
        topic.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        topic.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        topic.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(topic => topic.category === selectedCategory)
    }

    // Sort topics
    switch (selectedSort) {
      case 'popular':
        filtered.sort((a, b) => b.views - a.views)
        break
      case 'trending':
        filtered.sort((a, b) => b.likes - a.likes)
        break
      case 'unanswered':
        filtered = filtered.filter(topic => topic.replies === 0)
        break
      case 'recent':
      default:
        filtered.sort((a, b) => new Date(b.lastReply) - new Date(a.lastReply))
        break
    }

    return filtered
  }

  const getCategoryColor = (category) => {
    const colors = {
      'grammar': 'bg-blue-100 text-blue-800',
      'vocabulary': 'bg-green-100 text-green-800',
      'speaking': 'bg-orange-100 text-orange-800',
      'listening': 'bg-purple-100 text-purple-800',
      'reading': 'bg-pink-100 text-pink-800',
      'writing': 'bg-yellow-100 text-yellow-800',
      'exam-prep': 'bg-red-100 text-red-800',
      'general': 'bg-gray-100 text-gray-800'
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
      'C2': 'bg-purple-100 text-purple-800',
      'Native': 'bg-indigo-100 text-indigo-800'
    }
    return colors[level] || 'bg-gray-100 text-gray-800'
  }

  const formatRelativeTime = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diff = now - date
    const hours = Math.floor(diff / (1000 * 60 * 60))
    
    if (hours < 1) return 'Just now'
    if (hours < 24) return `${hours}h ago`
    const days = Math.floor(hours / 24)
    return `${days}d ago`
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const filteredTopics = filterTopics()

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Community Forums</h1>
            <p className="text-gray-600 mt-1">Connect with learners and share knowledge</p>
          </div>
          <Link
            to="/forums/create"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Topic
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Total Topics</p>
                <p className="text-2xl font-bold">{userStats.totalTopics}</p>
              </div>
              <MessageSquare className="w-8 h-8 text-blue-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Total Replies</p>
                <p className="text-2xl font-bold">{userStats.totalReplies}</p>
              </div>
              <MessageSquare className="w-8 h-8 text-green-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm">Active Users</p>
                <p className="text-2xl font-bold">{userStats.activeUsers}</p>
              </div>
              <Users className="w-8 h-8 text-orange-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">Your Reputation</p>
                <p className="text-2xl font-bold">{userStats.reputation}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-purple-200" />
            </div>
          </div>
        </div>

        {/* Forums Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {forums.map((forum) => (
            <Link
              key={forum.id}
              to={`/forums/forum/${forum.id}`}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className={`w-12 h-12 bg-${forum.color}-100 rounded-lg flex items-center justify-center text-2xl`}>
                  {forum.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{forum.name}</h3>
                  <p className="text-sm text-gray-600">{forum.topicCount} topics</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-4">{forum.description}</p>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>{forum.postCount} posts</span>
                <span>{formatRelativeTime(forum.lastActivity)}</span>
              </div>
            </Link>
          ))}
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex flex-wrap gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search topics..."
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
              <span className="text-sm font-medium text-gray-700">Sort:</span>
              <select
                value={selectedSort}
                onChange={(e) => setSelectedSort(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {sortOptions.map(option => (
                  <option key={option} value={option}>
                    {option.charAt(0).toUpperCase() + option.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Topics List */}
        <div className="space-y-4">
          {filteredTopics.map((topic) => (
            <div
              key={topic.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6"
            >
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-gray-400" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        {topic.isPinned && (
                          <Pin className="w-4 h-4 text-yellow-500" />
                        )}
                        {topic.isLocked && (
                          <Lock className="w-4 h-4 text-red-500" />
                        )}
                        {topic.isSolved && (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        )}
                        <Link
                          to={`/forums/topic/${topic.id}`}
                          className="text-lg font-semibold text-gray-900 hover:text-blue-600"
                        >
                          {topic.title}
                        </Link>
                      </div>
                      
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {topic.content}
                      </p>
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(topic.category)}`}>
                          {topic.category}
                        </span>
                        <span>in {topic.forumName}</span>
                        <span>by {topic.authorName}</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(topic.authorLevel)}`}>
                          {topic.authorLevel}
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap gap-1 mb-3">
                        {topic.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      <span className="flex items-center">
                        <Eye className="w-4 h-4 mr-1" />
                        {topic.views}
                      </span>
                      <span className="flex items-center">
                        <MessageSquare className="w-4 h-4 mr-1" />
                        {topic.replies}
                      </span>
                      <span className="flex items-center">
                        <ThumbsUp className="w-4 h-4 mr-1" />
                        {topic.likes}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <span>Last reply {formatRelativeTime(topic.lastReply)}</span>
                      <span>by {topic.lastReplyAuthor}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredTopics.length === 0 && (
          <div className="text-center py-12">
            <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No topics found</h3>
            <p className="text-gray-600 mb-4">
              {selectedCategory !== 'all' || selectedSort !== 'recent' || searchTerm
                ? 'Try adjusting your filters'
                : 'Be the first to start a discussion!'
              }
            </p>
            <Link
              to="/forums/create"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Topic
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default ForumsPage
