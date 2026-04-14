import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Plus, Edit, Trash2, Search, Filter, Download, Upload, Eye, BarChart3, TrendingUp, Calendar, Users, Clock, AlertCircle, CheckCircle, FileText, Video, Volume2, Image, MoreVertical } from 'lucide-react'
import { toast } from 'react-hot-toast'

const ContentManagementPage = () => {
  const [content, setContent] = useState([])
  const [contentStats, setContentStats] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  const [selectedLevel, setSelectedLevel] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [isLoading, setIsLoading] = useState(true)
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [editingContent, setEditingContent] = useState(null)

  const types = ['all', 'lessons', 'vocabulary', 'tests', 'videos', 'audio', 'images', 'documents']
  const levels = ['all', 'A1', 'A2', 'content', 'B1', 'B2', 'C1', 'C2']
  const statuses = ['all', 'published', 'draft', 'archived', 'deleted']

  useEffect(() => {
    fetchContentData()
  }, [])

  useEffect(() => {
    filterContent()
  }, [content, searchTerm, selectedType, selectedLevel, selectedStatus])

  const fetchContentData = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockStats = {
        totalContent: 1234,
        publishedContent: 892,
        draftContent: 156,
        archivedContent: 186,
        deletedContent: 0,
        totalViews: 45678,
        totalDownloads: 12345,
        averageRating: 4.2,
        contentByType: {
          lessons: 456,
          vocabulary: 234,
          tests: 123,
          videos: 89,
          audio: 45,
          images: 234,
          documents: 87
        },
        contentByLevel: {
          'A1': 156,
          'A2': 234,
          'B1': 345,
          'B2': 234,
          'C1': 123,
          'C2': 142
        },
        recentlyAdded: 23,
        mostPopular: [
          { id: 1, title: 'B2 Grammar Essentials', views: 1234, downloads: 567 },
          { id: 2, title: 'Business English Basics', views: 987, downloads: 432 },
          { id:3, title: 'Vocabulary Builder Pro', views: 876, downloads: 321 }
        ]
      }

      const mockContent = [
        {
          id: 1,
          title: 'B2 Grammar Essentials',
          description: 'Complete guide to B2 level grammar with exercises and examples',
          type: 'lessons',
          level: 'B2',
          status: 'published',
          author: 'Sarah Johnson',
          authorAvatar: '/images/authors/sarah.jpg',
          createdDate: '2023-06-15T00:00:00Z',
          updatedDate: '2024-01-10T14:30:00Z',
          publishedDate: '2023-06-20T00:00:00Z',
          views: 1234,
          downloads: 567,
          rating: 4.5,
          ratingCount: 234,
          estimatedTime: 45,
          difficulty: 'intermediate',
          tags: ['grammar', 'b2', 'essentials'],
          thumbnail: '/images/content/b2-grammar.jpg',
          content: '...',
          objectives: [
            'Understand B2 grammar concepts',
            'Apply grammar rules correctly',
            'Practice with exercises'
          ],
          materials: ['PDF', 'Video', 'Audio', 'Exercises'],
          prerequisites: ['B1 level completion'],
          relatedContent: [2, 3, 4]
        },
        {
          id: 2,
          title: 'Business English Basics',
          description: 'Essential business English for professionals',
          type: 'lessons',
          level: 'B2',
          status: 'published',
          author: 'Michael Chen',
          authorAvatar: '/images/authors/michael.jpg',
          createdDate: '2023-07-20T00:00:00Z',
          updatedDate: '2024-01-08T16:45:00Z',
          publishedDate: '2023-07-25T00:00:00Z',
          views: 987,
          downloads: 432,
          rating: 4.7,
          ratingCount: 156,
          estimatedTime: 60,
          difficulty: 'intermediate',
          tags: ['business', 'professional', 'communication'],
          thumbnail: '/images/content/business-basics.jpg',
          content: '...',
          objectives: [
            'Learn business vocabulary',
            'Practice business communication',
            'Write professional emails'
          ],
          materials: ['PDF', 'Video', 'Templates'],
          prerequisites: ['B1 level completion'],
          relatedContent: [1, 3, 4]
        },
        {
          id: 3,
          title: 'Vocabulary Builder Pro',
          description: 'Advanced vocabulary building with spaced repetition',
          type: 'vocabulary',
          level: 'B2',
          status: 'published',
          author: 'Emma Thompson',
          authorAvatar: '/images/authors/emma.jpg',
          createdDate: '2023-08-10T00:00:00Z',
          updatedDate: '2024-01-12T11:20:00Z',
          publishedDate: '2023-08-15T00:00:00Z',
          views: 876,
          downloads: 321,
          rating: 4.8,
          ratingCount: 89,
          estimatedTime: 30,
          difficulty: 'intermediate',
          tags: ['vocabulary', 'spaced-repetition', 'advanced'],
          thumbnail: '/images/content/vocab-pro.jpg',
          content: '...',
          objectives: [
            'Master 500+ words',
            'Use words in context',
            'Practice with spaced repetition'
          ],
          materials: ['Flashcards', 'Audio', 'Exercises'],
          prerequisites: ['B1 level completion'],
          relatedContent: [1, 2, 4]
        },
        {
          id: 4,
          title: 'B2 Reading Comprehension',
          description: 'Practice reading comprehension with real-world texts',
          type: 'tests',
          level: 'B2',
          status: 'published',
          author: 'David Martinez',
          authorAvatar: '/images/authors/david.jpg',
          createdDate: '2023-09-05T00:00:00Z',
          updatedDate: '2024-01-05T18:30:00Z',
          publishedDate: '2023-09-10T00:00:00Z',
          views: 654,
          downloads: 234,
          rating: 4.3,
          ratingCount: 123,
          estimatedTime: 40,
          difficulty: 'intermediate',
          tags: ['reading', 'comprehension', 'real-world'],
          thumbnail: '/images/content/reading-b2.jpg',
          content: '...',
          objectives: [
            'Improve reading speed',
            'Understand complex texts',
            'Practice comprehension'
          ],
          materials: ['Texts', 'Questions', 'Audio'],
          prerequisites: ['B1 level completion'],
          relatedContent: [1, 2, 3]
        },
        {
          id: 5,
          title: 'Speaking Practice Videos',
          type: 'videos',
          level: 'B2',
          status: 'published',
          author: 'Sarah Johnson',
          authorAvatar: '/images/authors/sarah.jpg',
          createdDate: '2023-10-01T00:00:00Z',
          updatedDate: '2024-01-14T12:00:00Z',
          publishedDate: '2023-10-05T00:00:00Z',
          views: 432,
          downloads: 189,
          rating: 4.6,
          ratingCount: 67,
          estimatedTime: 25,
          difficulty: 'intermediate',
          tags: ['speaking', 'practice', 'videos'],
          thumbnail: '/content/speaking-videos.jpg',
          content: '...',
          objectives: [
            'Practice speaking fluency',
            'Improve pronunciation',
            'Build confidence'
          ],
          materials: ['Video', 'Transcripts', 'Exercises'],
          prerequisites: ['B1 level completion'],
          relatedContent: [1, 2, 3]
        },
        {
          id: 6,
          title: 'Audio Stories Collection',
          type: 'audio',
          level: 'B1',
          status: 'published',
          author: 'Sophie Martin',
          authorAvatar: '/images/authors/sophie.jpg',
          createdDate: '2023-11-15T00:00:00Z',
          updatedDate: '2024-01-11T09:30:00Z',
          publishedDate: '2023-11-20T00:00:00Z',
          views: 234,
          downloads: 89,
          rating: 4.4,
          ratingCount: 34,
          estimatedTime: 15,
          difficulty: 'beginner',
          tags: ['listening', 'stories', 'audio'],
          thumbnail: '/content/audio-stories.jpg',
          content: '...',
          objectives: [
            'Improve listening skills',
            'Learn from stories',
            'Practice comprehension'
          ],
          materials: ['Audio', 'Transcripts'],
          prerequisites: ['A1 level completion'],
          relatedContent: [1, 2, 3]
        },
        {
          id: 7,
          title: 'Writing Templates',
          type: 'documents',
          level: 'B2',
          status: 'draft',
          author: 'David Martinez',
          authorAvatar: '/authors/david.jpg',
          createdDate: '2023-12-01T00:00:00Z',
          updatedDate: '2024-01-09T16:45:00Z',
          publishedDate: null,
          views: 0,
          downloads: 0,
          rating: 0,
          ratingCount: 0,
          estimatedTime: 30,
          difficulty: 'intermediate',
          tags: ['writing', 'templates', 'professional'],
          thumbnail: '/content/writing-templates.jpg',
          content: '...',
          objectives: [
            'Professional writing',
            'Essay structure',
            'Grammar and style'
          ],
          materials: ['Templates', 'Examples'],
          prerequisites: ['B1 level completion'],
          relatedContent: [1, 2, 3]
        }
      ]
      
      setContent(mockContent)
      setContentStats(mockStats)
    } catch (error) {
      toast.error('Failed to load content data')
    } finally {
      setIsLoading(false)
    }
  }

  const filterContent = () => {
    let filtered = content

    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    if (selectedType !== 'all') {
      filtered = filtered.filter(item => item.type === selectedType)
    }

    if (selectedLevel !== 'all') {
      filtered = filtered.filter(item => item.level === selectedLevel)
    }

    if (selectedStatus !== 'all') {
      filtered = filtered.filter(item => item.status === selectedStatus)
    }

    return filtered.sort((a, b) => new Date(b.updatedDate) - new Date(a.updatedDate))
  }

  const handleCreateContent = () => {
    setShowUploadModal(true)
    setEditingContent(null)
  }

  const handleEditContent = (content) => {
    setEditingContent(content)
    setShowUploadModal(true)
  }

  const handleDeleteContent = async (contentId) => {
    if (!confirm('Are you sure you want to delete this content? This action cannot be undone.')) return

    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setContent(prev => prev.filter(item => item.id !== contentId))
      toast.success('Content deleted successfully!')
    } catch (error) {
      toast.error('Failed to delete content')
    }
  }

  const handlePublishContent = async (contentId) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setContent(prev => prev.map(item =>
        item.id === contentId
          ? { ...item, status: 'published', publishedDate: new Date().toISOString() }
          : item
      ))
      
      toast.success('Content published successfully!')
    } catch (error) {
      toast.error('Failed to publish content')
    }
  }

  const handleArchiveContent = async (contentId) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setContent(prev => prev.map(item =>
        item.id === contentId
          ? { ...item, status: 'archived' }
          : item
      ))
      
      toast.success('Content archived successfully!')
    } catch (error) {
      toast.error('Failed to archive content')
    }
  }

  const getTypeColor = (type) => {
    const colors = {
      'lessons': 'bg-blue-100 text-blue-800',
      'vocabulary': 'bg-green-100 text-green-800',
      'tests': 'bg-purple-100 text-purple-800',
      'videos': 'bg-orange-100 text-orange-800',
      'audio': 'bg-pink-100 text-pink-800',
      'images': 'bg-yellow-100 text-yellow-800',
      'documents': 'bg-gray-100 text-gray-800'
    }
    return colors[type] || 'bg-gray-100 text-gray-800'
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

  const getStatusColor = (status) => {
    const colors = {
      'published': 'bg-green-100 text-green-800',
      'draft': 'yellow-100 text-yellow-800',
      'archived': 'gray-100 text-gray-800',
      'deleted': 'red-100 text-red-800'
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const formatRelativeTime = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diff = now - date
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    
    if (days === 0) return 'Today'
    if (days === 1) return 'Yesterday'
    if (days < 30) return `${days} days ago`
    return formatDate(dateString)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const filteredContent = filterContent()

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Content Management</h1>
            <p className="text-gray-600 mt-1">Create and manage learning content</p>
          </div>
          <button
            onClick={handleCreateContent}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Content
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <BookOpen className="w-8 h-8 text-blue-500" />
              <div className="flex items-center">
                <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+12%</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{contentStats.totalContent}</div>
            <div className="text-sm text-gray-500">Total Content</div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <CheckCircle className="w-8 h-8 text-green-500" />
              <div className="flex items-center">
                <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+8%</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{contentStats.publishedContent}</div>
            <div className="text-sm text-gray-500">Published Content</div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="w-8 h-8 text-orange-500" />
              <div className="flex items-center">
                <TrendingUp className="w-4 h-4 text-red-500 mr-1" />
                <span className="text-sm text-red-600">+5%</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{contentStats.totalViews.toLocaleString()}</div>
            <div className="text-sm text-gray-500">Total Views</div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <Download className="w-8 h-8 text-purple-500" />
              <div className="flex items-center">
                <TrendingUp className="w-4 h-4 text-blue-500 mr-1" />
                <span className="text-sm text-blue-600">+15%</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{contentStats.totalDownloads.toLocaleString()}</div>
            <div className="text-sm text-gray-500">Total Downloads</div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex flex-wrap gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search content..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Type:</span>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {types.map(type => (
                  <option key={type} value={type}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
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

        {/* Content List */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Content
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Level
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Views
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Downloads
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Rating
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredContent.map((content) => (
                  <tr key={content.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
                          <FileText className="w-4 h-4 text-gray-400" />
                        </div>
                        <div>
                          <h4 className="text-sm font-medium text-gray-900">{content.title}</h4>
                          <div className="flex items-center space-x-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(content.type)}`}>
                              {content.type}
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(content.level)}`}>
                              {content.level}
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(content.status)}`}>
                          {getStatusIcon(content.status)}
                          <span className="ml-1 capitalize">{content.status}</span>
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(content.level)}`}>
                        {content.level}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {content.views.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {content.downloads.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-400 mr-1" />
                        <span>{content.rating}</span>
                        <span className="text-xs text-gray-500">({content.ratingCount})</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => navigate(`/admin/content/${content.id}/edit`)}
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                        >
                          <Edit className="w-4 h-4 mr-1" />
                          Edit
                        </button>
                        <button
                          onClick={() => navigate(`/content/${content.id}/preview`)}
                          className="text-gray-600 hover:text-gray-800 text-sm font-medium"
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          Preview
                        </button>
                        <button
                          onClick={() => handlePublishContent(content.id)}
                          className="text-green-600 hover:text-green-700 text-sm font-medium"
                        >
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Publish
                        </button>
                        <div className="relative">
                          <button
                            onClick={() => handleArchiveContent(content.id)}
                            className="text-gray-600 hover:text-gray-800 text-sm font-medium"
                          >
                            <Clock className="w-4 h-4 mr-1" />
                            Archive
                          </button>
                          <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border border-gray-200 py-1 z-10">
                            <button
                              onClick={() => handleDeleteContent(content.id)}
                              className="block w-full text-left px-3 py-2 text-sm hover:bg-red-50 text-red-600"
                            >
                              <Trash2 className="w-4 h-4 mr-1" />
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredContent.length === 0 && (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No content found</h3>
            <p className="text-gray-600">
              {selectedType !== 'all' || selectedLevel !== 'all' || selectedStatus !== 'all' || searchTerm
                ? 'Try adjusting your filters'
                : 'No content found matching your criteria'
              }
            </p>
            <button
              onClick={handleCreateContent}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Content
            </button>
          </div>
        )}

        {/* Upload Modal */}
        {showUploadModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                {editingContent ? 'Edit Content' : 'Create New Content'}
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                  <input
                    type="text"
                    value={editingContent?.title || ''}
                    onChange={(e) => setEditingContent(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter content title"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={editingContent?.description || ''}
                    onChange={(e) => setEditingContent(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    placeholder="Enter content description"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                    <select
                      value={editingContent?.type || 'lessons'}
                      onChange={(e) => setEditingContent(prev => ({ ...prev, type: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {types.map(type => (
                        <option key={type} value={type}>
                          {type.charAt(0).toUpperCase() + type.slice(1)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Level</label>
                    <select
                      value={editingContent?.level || 'B2'}
                      onChange={(e) => setEditingContent(prev => ({ ...prev, level: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {levels.map(level => (
                        <option key={level} value={level}>
                          {level}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Estimated Time (minutes)</label>
                  <input
                    type="number"
                    value={editingContent?.estimatedTime || 30}
                    onChange={(e) => setEditingContent(prev => ({ ...prev, estimatedTime: parseInt(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    min="5"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty</label>
                  <select
                    value={editingContent?.difficulty || 'intermediate'}
                    onChange={(e) => setEditingContent(prev => ({ ...prev, difficulty: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
                  <input
                    type="text"
                    value={editingContent?.tags?.join(', ') || ''}
                    onChange={(e) => setEditingContent(prev => ({ ...prev, tags: e.target.value.split(', ').filter(tag => tag.trim()) }))}
                    placeholder="Enter tags separated by commas"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Learning Objectives</label>
                  <textarea
                    value={editingContent?.objectives?.join('\n') || ''}
                    onChange={(e) => setEditingContent(prev => ({ ...prev, objectives: e.target.value }))}
                    rows={3}
                    placeholder="Enter learning objectives (one per line)"
                    className="w-full px-3 py-2 border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Prerequisites</label>
                  <textarea
                    value={editingContent?.prerequisites?.join('\n') || ''}
                    onChange={(e) => setEditingContent(prev => ({ ...prev, prerequisites: e.target.value }))}
                    rows={3}
                    placeholder="Enter prerequisites (one per line)"
                    className="w-full px-3 py-2 border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => {
                    setShowUploadModal(false)
                    if (editingContent) {
                      // Save edited content
                      setContent(prev => prev.map(item =>
                        item.id === editingContent.id
                          ? editingContent
                          : item
                      ))
                    }
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  {editingContent ? 'Update' : 'Create'}
                </button>
                <button
                  onClick={() => setShowUploadModal(false)}
                  className="px-4 py-2 border border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ContentManagementPage
