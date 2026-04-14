import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Users, Calendar, Clock, MessageCircle, Plus, Settings, Globe, Lock, Target, Award, TrendingUp, CheckCircle, UserPlus, MoreVertical } from 'lucide-react'
import { toast } from 'react-hot-toast'

const GroupDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const [group, setGroup] = useState(null)
  const [members, setMembers] = useState([])
  const [posts, setPosts] = useState([])
  const [upcomingEvents, setUpcomingEvents] = useState([])
  const [userStats, setUserStats] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [showJoinModal, setShowJoinModal] = useState(false)
  const [newPost, setNewPost] = useState('')

  useEffect(() => {
    fetchGroupData()
  }, [id])

  const fetchGroupData = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockGroup = {
        id: parseInt(id) || 1,
        name: 'B2 Conversation Club',
        description: 'Practice your speaking skills with intermediate learners. Weekly topics and casual conversations. Join us to improve your fluency and confidence in English!',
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
        ],
        stats: {
          totalPosts: 234,
          weeklyActive: 45,
          averageEngagement: 78,
          studyHours: 156
        }
      }

      const mockMembers = [
        {
          id: 1,
          name: 'Sarah Johnson',
          avatar: '/images/members/sarah.jpg',
          role: 'admin',
          level: 'C1',
          country: 'United Kingdom',
          joinedDate: '2023-06-15',
          isOnline: true,
          contribution: 234
        },
        {
          id: 2,
          name: 'Mike Chen',
          avatar: '/images/members/mike.jpg',
          role: 'admin',
          level: 'B2',
          country: 'Canada',
          joinedDate: '2023-06-20',
          isOnline: true,
          contribution: 189
        },
        {
          id: 3,
          name: 'Emma Wilson',
          avatar: '/images/members/emma.jpg',
          role: 'member',
          level: 'B2',
          country: 'Australia',
          joinedDate: '2023-07-10',
          isOnline: false,
          contribution: 156
        },
        {
          id: 4,
          name: 'Carlos Rodriguez',
          avatar: '/images/members/carlos.jpg',
          role: 'member',
          level: 'B2',
          country: 'Spain',
          joinedDate: '2023-08-05',
          isOnline: true,
          contribution: 134
        },
        {
          id: 5,
          name: 'Yuki Tanaka',
          avatar: '/images/members/yuki.jpg',
          role: 'member',
          level: 'B1',
          country: 'Japan',
          joinedDate: '2023-09-12',
          isOnline: false,
          contribution: 98
        }
      ]

      const mockPosts = [
        {
          id: 1,
          authorId: 1,
          authorName: 'Sarah Johnson',
          authorAvatar: '/images/members/sarah.jpg',
          authorRole: 'admin',
          content: 'Great session today everyone! Next week we\'ll discuss travel experiences. Don\'t forget to prepare a short story about your favorite trip!',
          timestamp: '2024-01-15T10:30:00Z',
          likes: 23,
          comments: 8,
          isPinned: true,
          attachments: []
        },
        {
          id: 2,
          authorId: 3,
          authorName: 'Emma Wilson',
          authorAvatar: '/images/members/emma.jpg',
          authorRole: 'member',
          content: 'I found this amazing article about improving speaking fluency. It has some really practical tips that have helped me a lot!',
          timestamp: '2024-01-14T18:45:00Z',
          likes: 15,
          comments: 5,
          isPinned: false,
          attachments: [
            { type: 'link', url: 'https://example.com/article', title: '10 Tips for Better Speaking Fluency' }
          ]
        },
        {
          id: 3,
          authorId: 2,
          authorName: 'Mike Chen',
          authorAvatar: '/images/members/mike.jpg',
          authorRole: 'admin',
          content: 'Reminder: Tomorrow\'s session is at 3 PM GMT. We\'ll be practicing job interview questions. Bring your questions and experiences!',
          timestamp: '2024-01-13T14:20:00Z',
          likes: 18,
          comments: 3,
          isPinned: false,
          attachments: []
        }
      ]

      const mockEvents = [
        {
          id: 1,
          title: 'Weekly Conversation Practice',
          description: 'Join us for our weekly speaking practice session',
          date: '2024-01-16T15:00:00Z',
          duration: 60,
          type: 'meeting',
          attendees: 23,
          maxAttendees: 50
        },
        {
          id: 2,
          title: 'Pronunciation Workshop',
          description: 'Special workshop on improving pronunciation',
          date: '2024-01-18T19:00:00Z',
          duration: 90,
          type: 'workshop',
          attendees: 15,
          maxAttendees: 30
        }
      ]
      
      setGroup(mockGroup)
      setMembers(mockMembers)
      setPosts(mockPosts)
      setUpcomingEvents(mockEvents)
      setUserStats(mockGroup.stats)
    } catch (error) {
      toast.error('Failed to load group data')
    } finally {
      setIsLoading(false)
    }
  }

  const handleJoinGroup = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      setGroup(prev => ({ ...prev, isJoined: true, role: 'member' }))
      setShowJoinModal(false)
      toast.success('Successfully joined the group!')
    } catch (error) {
      toast.error('Failed to join group')
    }
  }

  const handleLeaveGroup = async () => {
    if (!confirm('Are you sure you want to leave this group?')) return
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      setGroup(prev => ({ ...prev, isJoined: false, role: null }))
      toast.info('You left the group')
      navigate('/groups')
    } catch (error) {
      toast.error('Failed to leave group')
    }
  }

  const handleCreatePost = async () => {
    if (!newPost.trim()) return
    
    try {
      const post = {
        id: posts.length + 1,
        authorId: 999, // Current user
        authorName: 'You',
        authorAvatar: '/images/users/you.jpg',
        authorRole: 'member',
        content: newPost,
        timestamp: new Date().toISOString(),
        likes: 0,
        comments: 0,
        isPinned: false,
        attachments: []
      }
      
      setPosts([post, ...posts])
      setNewPost('')
      toast.success('Post created successfully!')
    } catch (error) {
      toast.error('Failed to create post')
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
      weekday: 'long',
      year: 'numeric',
      month: 'long',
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

  if (!group) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Group not found</h2>
          <button
            onClick={() => navigate('/groups')}
            className="text-blue-600 hover:text-blue-700"
          >
            ← Back to Groups
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/groups')}
              className="flex items-center text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back to Groups
            </button>
            <div className="flex items-center space-x-3">
              {group.isJoined ? (
                <>
                  <button className="p-2 text-gray-600 hover:text-gray-900">
                    <MessageCircle className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-gray-600 hover:text-gray-900">
                    <Settings className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleLeaveGroup}
                    className="px-4 py-2 border border-red-300 text-red-700 rounded-lg hover:bg-red-50"
                  >
                    Leave Group
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setShowJoinModal(true)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <UserPlus className="w-4 h-4 inline mr-2" />
                  Join Group
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Cover Image */}
      <div className="h-48 bg-gradient-to-r from-blue-400 to-purple-500">
        <div className="relative h-full">
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-6">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-end space-x-4">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
                  <Users className="w-10 h-10 text-gray-400" />
                </div>
                <div className="text-white">
                  <h1 className="text-3xl font-bold">{group.name}</h1>
                  <div className="flex items-center space-x-3 mt-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(group.category)}`}>
                      {group.category}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(group.level)}`}>
                      {group.level}
                    </span>
                    <span className="flex items-center">
                      {group.isPrivate ? (
                        <Lock className="w-4 h-4 mr-1" />
                      ) : (
                        <Globe className="w-4 h-4 mr-1" />
                      )}
                      {group.memberCount} members
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Group Info */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">About</h2>
              <p className="text-gray-700 mb-6">{group.description}</p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{userStats.totalPosts}</div>
                  <div className="text-sm text-gray-500">Posts</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{userStats.weeklyActive}</div>
                  <div className="text-sm text-gray-500">Active/Week</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{userStats.averageEngagement}%</div>
                  <div className="text-sm text-gray-500">Engagement</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{userStats.studyHours}h</div>
                  <div className="text-sm text-gray-500">Study Time</div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {group.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-800 text-sm rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Group Rules</h3>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {group.rules.map((rule, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        {rule}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Create Post */}
            {group.isJoined && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Create Post</h3>
                <div className="space-y-4">
                  <textarea
                    value={newPost}
                    onChange={(e) => setNewPost(e.target.value)}
                    placeholder="Share something with the group..."
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <div className="flex justify-end">
                    <button
                      onClick={handleCreatePost}
                      disabled={!newPost.trim()}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Post
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Posts */}
            <div className="space-y-4">
              {posts.map((post) => (
                <div key={post.id} className="bg-white rounded-xl shadow-sm p-6">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                      <Users className="w-5 h-5 text-gray-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h4 className="font-medium text-gray-900">{post.authorName}</h4>
                          <div className="flex items-center space-x-2 text-sm text-gray-500">
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                              post.authorRole === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'
                            }`}>
                              {post.authorRole}
                            </span>
                            <span>{formatRelativeTime(post.timestamp)}</span>
                          </div>
                        </div>
                        <button className="p-1 text-gray-400 hover:text-gray-600">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <p className="text-gray-700 mb-3">{post.content}</p>
                      
                      {post.attachments.length > 0 && (
                        <div className="space-y-2 mb-3">
                          {post.attachments.map((attachment, index) => (
                            <div key={index} className="bg-gray-50 rounded-lg p-3">
                              <a href={attachment.url} className="text-blue-600 hover:text-blue-700 text-sm">
                                {attachment.title}
                              </a>
                            </div>
                          ))}
                        </div>
                      )}
                      
                      <div className="flex items-center space-x-6 text-sm text-gray-500">
                        <button className="flex items-center space-x-1 hover:text-blue-600">
                          <span>👍</span>
                          <span>{post.likes}</span>
                        </button>
                        <button className="flex items-center space-x-1 hover:text-blue-600">
                          <MessageCircle className="w-4 h-4" />
                          <span>{post.comments}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Events */}
            {upcomingEvents.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Events</h3>
                <div className="space-y-3">
                  {upcomingEvents.map((event) => (
                    <div key={event.id} className="border rounded-lg p-3">
                      <h4 className="font-medium text-gray-900">{event.title}</h4>
                      <p className="text-sm text-gray-600 mb-2">{event.description}</p>
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center text-gray-500">
                          <Calendar className="w-4 h-4 mr-1" />
                          {formatDate(event.date)}
                        </div>
                        <div className="flex items-center text-gray-500">
                          <Users className="w-4 h-4 mr-1" />
                          {event.attendees}/{event.maxAttendees}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Members */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Members</h3>
                <Link to={`/groups/${group.id}/members`} className="text-blue-600 hover:text-blue-700 text-sm">
                  View All
                </Link>
              </div>
              <div className="space-y-3">
                {members.slice(0, 5).map((member) => (
                  <div key={member.id} className="flex items-center space-x-3">
                    <div className="relative">
                      <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                        <Users className="w-4 h-4 text-gray-400" />
                      </div>
                      {member.isOnline && (
                        <div className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 rounded-full border-2 border-white"></div>
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-900">{member.name}</h4>
                      <div className="flex items-center space-x-2 text-xs text-gray-500">
                        <span className={`px-1 py-0.5 rounded text-xs font-medium ${getLevelColor(member.level)}`}>
                          {member.level}
                        </span>
                        <span>{member.country}</span>
                      </div>
                    </div>
                    {member.role === 'admin' && (
                      <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">
                        Admin
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Group Stats */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Group Statistics</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Created</span>
                  <span className="font-medium">{formatDate(group.createdAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Members</span>
                  <span className="font-medium">{group.memberCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Weekly Active</span>
                  <span className="font-medium">{userStats.weeklyActive}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Engagement Rate</span>
                  <span className="font-medium">{userStats.averageEngagement}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Join Modal */}
      {showJoinModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Join {group.name}</h3>
            <p className="text-gray-600 mb-6">
              By joining this group, you agree to follow the group rules and participate respectfully in discussions.
            </p>
            <div className="space-y-3">
              <button
                onClick={handleJoinGroup}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Join Group
              </button>
              <button
                onClick={() => setShowJoinModal(false)}
                className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default GroupDetailPage
