import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, Clock, Users, Video, MessageSquare, CheckCircle, AlertCircle, XCircle, Filter, Search, Star, TrendingUp, BarChart3 } from 'lucide-react'
import { toast } from 'react-hot-toast'

const MyLessonsPage = () => {
  const [lessons, setLessons] = useState([])
  const [userStats, setUserStats] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedTeacher, setSelectedTeacher] = useState('all')
  const [isLoading, setIsLoading] = useState(true)

  const statuses = ['all', 'upcoming', 'completed', 'cancelled', 'no-show']
  const teachers = ['all', 'Sarah Johnson', 'Michael Chen', 'Emma Thompson', 'David Martinez']

  useEffect(() => {
    fetchLessonsData()
  }, [])

  useEffect(() => {
    filterLessons()
  }, [lessons, searchTerm, selectedStatus, selectedTeacher])

  const fetchLessonsData = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockStats = {
        totalLessons: 45,
        completedLessons: 38,
        upcomingLessons: 3,
        cancelledLessons: 2,
        noShowLessons: 2,
        totalHours: 67.5,
        averageRating: 4.8,
        favoriteTeacher: 'Sarah Johnson',
        improvementRate: 23.5
      }

      const mockLessons = [
        {
          id: 1,
          teacherId: 1,
          teacherName: 'Sarah Johnson',
          teacherAvatar: '/images/teachers/sarah.jpg',
          teacherTitle: 'IELTS Specialist',
          date: '2024-01-15T14:00:00Z',
          duration: 60,
          status: 'upcoming',
          type: 'regular',
          price: 45,
          currency: 'USD',
          notes: 'Focus on IELTS writing task 2',
          materials: ['Writing Guide', 'Sample Essays'],
          joinUrl: 'https://zoom.us/j/123456789',
          reminderSent: false,
          canJoin: false
        },
        {
          id: 2,
          teacherId: 2,
          teacherName: 'Michael Chen',
          teacherAvatar: '/images/teachers/michael.jpg',
          teacherTitle: 'Business English Coach',
          date: '2024-01-16T10:00:00Z',
          duration: 45,
          status: 'upcoming',
          type: 'regular',
          price: 41.25,
          currency: 'USD',
          notes: 'Business presentation skills',
          materials: ['Presentation Templates'],
          joinUrl: 'https://zoom.us/j/987654321',
          reminderSent: false,
          canJoin: false
        },
        {
          id: 3,
          teacherId: 3,
          teacherName: 'Emma Thompson',
          teacherAvatar: '/images/teachers/emma.jpg',
          teacherTitle: 'Conversation Expert',
          date: '2024-01-17T16:00:00Z',
          duration: 60,
          status: 'upcoming',
          type: 'trial',
          price: 0,
          currency: 'USD',
          notes: 'Free trial lesson',
          materials: [],
          joinUrl: 'https://zoom.us/j/555666777',
          reminderSent: false,
          canJoin: false
        },
        {
          id: 4,
          teacherId: 1,
          teacherName: 'Sarah Johnson',
          teacherAvatar: '/images/teachers/sarah.jpg',
          teacherTitle: 'IELTS Specialist',
          date: '2024-01-10T14:00:00Z',
          duration: 60,
          status: 'completed',
          type: 'regular',
          price: 45,
          currency: 'USD',
          notes: 'IELTS reading practice',
          materials: ['Reading Passages', 'Answer Keys'],
          joinUrl: null,
          rating: 5,
          review: 'Excellent lesson! Sarah provided great feedback on my reading strategies.',
          homeworkCompleted: true,
          nextRecommended: '2024-01-22T14:00:00Z'
        },
        {
          id: 5,
          teacherId: 4,
          teacherName: 'David Martinez',
          teacherAvatar: '/images/teachers/david.jpg',
          teacherTitle: 'Grammar & Writing Specialist',
          date: '2024-01-08T10:00:00Z',
          duration: 90,
          status: 'completed',
          type: 'regular',
          price: 60,
          currency: 'USD',
          notes: 'Advanced grammar review',
          materials: ['Grammar Exercises', 'Writing Prompts'],
          joinUrl: null,
          rating: 4,
          review: 'Very thorough explanation of complex grammar points.',
          homeworkCompleted: true,
          nextRecommended: '2024-01-20T10:00:00Z'
        },
        {
          id: 6,
          teacherId: 2,
          teacherName: 'Michael Chen',
          teacherAvatar: '/images/teachers/michael.jpg',
          teacherTitle: 'Business English Coach',
          date: '2024-01-05T15:00:00Z',
          status: 'cancelled',
          type: 'regular',
          price: 55,
          currency: 'USD',
          notes: 'Teacher emergency - lesson rescheduled',
          materials: [],
          joinUrl: null,
          refundProcessed: true,
          rescheduledTo: '2024-01-16T10:00:00Z'
        },
        {
          id: 7,
          teacherId: 3,
          teacherName: 'Emma Thompson',
          teacherAvatar: '/images/teachers/emma.jpg',
          teacherTitle: 'Conversation Expert',
          date: '2024-01-03T11:00:00Z',
          status: 'no-show',
          type: 'regular',
          price: 35,
          currency: 'USD',
          notes: 'Student missed the lesson',
          materials: [],
          joinUrl: null,
          refundProcessed: false,
          penaltyApplied: true
        }
      ]
      
      setUserStats(mockStats)
      setLessons(mockLessons)
    } catch (error) {
      toast.error('Failed to load lessons')
    } finally {
      setIsLoading(false)
    }
  }

  const filterLessons = () => {
    let filtered = lessons

    if (searchTerm) {
      filtered = filtered.filter(lesson =>
        lesson.teacherName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lesson.notes.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedStatus !== 'all') {
      filtered = filtered.filter(lesson => lesson.status === selectedStatus)
    }

    if (selectedTeacher !== 'all') {
      filtered = filtered.filter(lesson => lesson.teacherName === selectedTeacher)
    }

    return filtered.sort((a, b) => new Date(b.date) - new Date(a.date))
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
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

  const getStatusColor = (status) => {
    const colors = {
      'upcoming': 'bg-blue-100 text-blue-800',
      'completed': 'bg-green-100 text-green-800',
      'cancelled': 'bg-red-100 text-red-800',
      'no-show': 'bg-orange-100 text-orange-800'
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }

  const getStatusIcon = (status) => {
    const icons = {
      'upcoming': <Calendar className="w-4 h-4" />,
      'completed': <CheckCircle className="w-4 h-4" />,
      'cancelled': <XCircle className="w-4 h-4" />,
      'no-show': <AlertCircle className="w-4 h-4" />
    }
    return icons[status] || <Calendar className="w-4 h-4" />
  }

  const canJoinLesson = (lesson) => {
    if (lesson.status !== 'upcoming') return false
    const now = new Date()
    const lessonTime = new Date(lesson.date)
    const timeDiff = lessonTime - now
    return timeDiff <= 15 * 60 * 1000 && timeDiff > 0 // 15 minutes before
  }

  const handleJoinLesson = (lesson) => {
    window.open(lesson.joinUrl, '_blank')
  }

  const handleReschedule = (lessonId) => {
    navigate(`/teachers/book/${lessonId}?reschedule=true`)
  }

  const handleCancelLesson = async (lessonId) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      toast.success('Lesson cancelled successfully')
      fetchLessonsData()
    } catch (error) {
      toast.error('Failed to cancel lesson')
    }
  }

  const handleRateLesson = (lessonId) => {
    // Open rating modal
    toast.info('Rating feature coming soon!')
  }

  const handleBookAgain = (teacherId) => {
    navigate(`/teachers/book/${teacherId}`)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const filteredLessons = filterLessons()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Lessons</h1>
              <p className="text-gray-600 mt-1">Manage your upcoming and completed lessons</p>
            </div>
            <Link
              to="/teachers"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Users className="w-4 h-4 mr-2" />
              Find Teachers
            </Link>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Total Lessons</p>
                  <p className="text-2xl font-bold">{userStats.totalLessons}</p>
                </div>
                <Calendar className="w-8 h-8 text-blue-200" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Completed</p>
                  <p className="text-2xl font-bold">{userStats.completedLessons}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-200" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm">Upcoming</p>
                  <p className="text-2xl font-bold">{userStats.upcomingLessons}</p>
                </div>
                <Clock className="w-8 h-8 text-orange-200" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm">Avg Rating</p>
                  <p className="text-2xl font-bold">{userStats.averageRating}</p>
                </div>
                <Star className="w-8 h-8 text-purple-200" />
              </div>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-wrap gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search lessons..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
              />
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
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Teacher:</span>
              <select
                value={selectedTeacher}
                onChange={(e) => setSelectedTeacher(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {teachers.map(teacher => (
                  <option key={teacher} value={teacher}>
                    {teacher}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Lessons List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-4">
          {filteredLessons.map((lesson) => (
            <div
              key={lesson.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-gray-400" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{lesson.teacherName}</h3>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(lesson.status)}`}>
                        {getStatusIcon(lesson.status)}
                        <span className="ml-1">{lesson.status}</span>
                      </span>
                      {lesson.type === 'trial' && (
                        <span className="inline-flex items-center px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                          Trial
                        </span>
                      )}
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-2">{lesson.teacherTitle}</p>
                    
                    <div className="flex items-center space-x-6 text-sm text-gray-500 mb-3">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {formatDate(lesson.date)}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {formatTime(lesson.date)}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {lesson.duration} minutes
                      </div>
                    </div>
                    
                    {lesson.notes && (
                      <p className="text-sm text-gray-700 mb-3">{lesson.notes}</p>
                    )}
                    
                    {lesson.status === 'completed' && lesson.rating && (
                      <div className="flex items-center space-x-2 mb-3">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < lesson.rating
                                  ? 'text-yellow-400 fill-current'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-600">Your rating</span>
                      </div>
                    )}
                    
                    {lesson.status === 'completed' && lesson.review && (
                      <p className="text-sm text-gray-600 italic mb-3">"{lesson.review}"</p>
                    )}
                    
                    {lesson.materials && lesson.materials.length > 0 && (
                      <div className="flex items-center space-x-2 mb-3">
                        <span className="text-sm text-gray-500">Materials:</span>
                        {lesson.materials.map((material, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                          >
                            {material}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-lg font-semibold text-gray-900 mb-2">
                    {lesson.price === 0 ? 'Free' : `$${lesson.price}`}
                  </div>
                  
                  <div className="space-y-2">
                    {lesson.status === 'upcoming' && canJoinLesson(lesson) && (
                      <button
                        onClick={() => handleJoinLesson(lesson)}
                        className="w-full px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"
                      >
                        <Video className="w-4 h-4 inline mr-1" />
                        Join Lesson
                      </button>
                    )}
                    
                    {lesson.status === 'upcoming' && !canJoinLesson(lesson) && (
                      <button
                        onClick={() => handleReschedule(lesson.id)}
                        className="w-full px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm"
                      >
                        Reschedule
                      </button>
                    )}
                    
                    {lesson.status === 'upcoming' && (
                      <button
                        onClick={() => handleCancelLesson(lesson.id)}
                        className="w-full px-3 py-2 border border-red-300 text-red-700 rounded-lg hover:bg-red-50 text-sm"
                      >
                        Cancel
                      </button>
                    )}
                    
                    {lesson.status === 'completed' && !lesson.rating && (
                      <button
                        onClick={() => handleRateLesson(lesson.id)}
                        className="w-full px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
                      >
                        <Star className="w-4 h-4 inline mr-1" />
                        Rate Lesson
                      </button>
                    )}
                    
                    {lesson.status === 'completed' && (
                      <button
                        onClick={() => handleBookAgain(lesson.teacherId)}
                        className="w-full px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm"
                      >
                        Book Again
                      </button>
                    )}
                    
                    {lesson.status === 'completed' && lesson.nextRecommended && (
                      <div className="text-xs text-gray-500">
                        Next recommended: {formatDate(lesson.nextRecommended)}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredLessons.length === 0 && (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No lessons found</h3>
            <p className="text-gray-600 mb-4">
              {selectedStatus !== 'all' || selectedTeacher !== 'all' || searchTerm
                ? 'Try adjusting your filters'
                : 'Book your first lesson to get started'
              }
            </p>
            <Link
              to="/teachers"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Users className="w-4 h-4 mr-2" />
              Find Teachers
            </Link>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="fixed bottom-6 right-6">
        <div className="flex flex-col space-y-3">
          <button className="w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 flex items-center justify-center">
            <BarChart3 className="w-6 h-6" />
          </button>
          <Link
            to="/teachers"
            className="w-14 h-14 bg-green-600 text-white rounded-full shadow-lg hover:bg-green-700 flex items-center justify-center"
          >
            <Users className="w-6 h-6" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default MyLessonsPage
