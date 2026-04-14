import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Award, Download, Calendar, Filter, Search, Eye, CheckCircle, Clock, Star, TrendingUp, BookOpen, Target } from 'lucide-react'
import { toast } from 'react-hot-toast'

const CertificatesPage = () => {
  const [certificates, setCertificates] = useState([])
  const [userStats, setUserStats] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [isLoading, setIsLoading] = useState(true)

  const categories = ['all', 'completion', 'achievement', 'milestone', 'special']
  const statuses = ['all', 'earned', 'in-progress', 'locked']

  useEffect(() => {
    fetchCertificatesData()
  }, [])

  useEffect(() => {
    filterCertificates()
  }, [certificates, searchTerm, selectedCategory, selectedStatus])

  const fetchCertificatesData = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockStats = {
        totalCertificates: 12,
        earnedCertificates: 5,
        inProgressCertificates: 3,
        lockedCertificates: 4,
        averageScore: 87,
        totalHours: 156,
        currentLevel: 'B2',
        nextCertificate: 'C1 Level Completion'
      }

      const mockCertificates = [
        {
          id: 1,
          title: 'B1 Level Completion',
          description: 'Successfully completed B1 level English proficiency',
          category: 'completion',
          level: 'B1',
          status: 'earned',
          earnedDate: '2023-09-15T00:00:00Z',
          expiryDate: null,
          score: 85,
          duration: '3 months',
          requirements: [
            'Complete 50 lessons',
            'Score 80%+ on B1 assessment',
            'Master 200 vocabulary words',
            'Complete 10 speaking exercises'
          ],
          progress: 100,
          thumbnail: '/images/certificates/b1.jpg',
          pdfUrl: '/certificates/b1.pdf',
          shareUrl: '/certificates/share/b1',
          badge: 'B1 Graduate',
          skills: ['Reading', 'Writing', 'Grammar', 'Vocabulary'],
          instructor: 'Sarah Johnson',
          organization: 'CEFR Learning Platform'
        },
        {
          id: 2,
          title: '30-Day Learning Streak',
          description: 'Maintained a 30-day consecutive learning streak',
          category: 'achievement',
          level: 'All',
          status: 'earned',
          earnedDate: '2023-10-20T00:00:00Z',
          expiryDate: null,
          score: 100,
          duration: '30 days',
          requirements: [
            'Study every day for 30 consecutive days',
            'Complete at least 1 lesson per day',
            'Maintain average score of 70%+'
          ],
          progress: 100,
          thumbnail: '/images/certificates/streak.jpg',
          pdfUrl: '/certificates/streak.pdf',
          shareUrl: '/certificates/share/streak',
          badge: 'Dedicated Learner',
          skills: ['Consistency', 'Dedication'],
          instructor: 'System',
          organization: 'CEFR Learning Platform'
        },
        {
          id: 3,
          title: 'Vocabulary Master',
          description: 'Mastered 500+ vocabulary words',
          category: 'milestone',
          level: 'B2',
          status: 'earned',
          earnedDate: '2023-11-10T00:00:00Z',
          expiryDate: null,
          score: 92,
          duration: '2 months',
          requirements: [
            'Master 500 vocabulary words',
            'Use words in context',
            'Score 85%+ on vocabulary tests'
          ],
          progress: 100,
          thumbnail: '/images/certificates/vocab.jpg',
          pdfUrl: '/certificates/vocab.pdf',
          shareUrl: '/certificates/share/vocab',
          badge: 'Word Wizard',
          skills: ['Vocabulary', 'Memory', 'Context'],
          instructor: 'System',
          organization: 'CEFR Learning Platform'
        },
        {
          id: 4,
          title: 'Speaking Pro',
          description: 'Completed 50 speaking exercises with 85%+ average',
          category: 'achievement',
          level: 'B2',
          status: 'in-progress',
          earnedDate: null,
          expiryDate: null,
          score: 0,
          duration: '2 months',
          requirements: [
            'Complete 50 speaking exercises',
            'Score 85%+ on average',
            'Record 10+ hours of speaking practice'
          ],
          progress: 68,
          thumbnail: '/images/certificates/speaking.jpg',
          pdfUrl: null,
          shareUrl: null,
          badge: 'Conversation Expert',
          skills: ['Speaking', 'Fluency', 'Pronunciation'],
          instructor: 'Sarah Johnson',
          organization: 'CEFR Learning Platform'
        },
        {
          id: 5,
          title: 'Grammar Champion',
          description: 'Scored 90%+ on all grammar assessments',
          category: 'achievement',
          level: 'B2',
          status: 'earned',
          earnedDate: '2023-12-05T00:00:00Z',
          expiryDate: null,
          score: 94,
          duration: '1 month',
          requirements: [
            'Score 90%+ on all grammar tests',
            'Complete advanced grammar course',
            'Apply grammar in writing exercises'
          ],
          progress: 100,
          thumbnail: '/images/certificates/grammar.jpg',
          pdfUrl: '/certificates/grammar.pdf',
          shareUrl: '/certificates/share/grammar',
          badge: 'Grammar Guru',
          skills: ['Grammar', 'Writing', 'Accuracy'],
          instructor: 'Michael Chen',
          organization: 'CEFR Learning Platform'
        },
        {
          id: 6,
          title: 'Reading Marathon',
          description: 'Read for 100+ hours total',
          category: 'milestone',
          level: 'B2',
          status: 'in-progress',
          earnedDate: null,
          expiryDate: null,
          score: 0,
          duration: '3 months',
          requirements: [
            'Read for 100+ hours total',
            'Complete 20 reading exercises',
            'Score 80%+ on reading tests'
          ],
          progress: 45,
          thumbnail: '/images/certificates/reading.jpg',
          pdfUrl: null,
          shareUrl: null,
          badge: 'Bookworm',
          skills: ['Reading', 'Comprehension', 'Speed'],
          instructor: 'Emma Thompson',
          organization: 'CEFR Learning Platform'
        },
        {
          id: 7,
          title: 'C1 Level Completion',
          description: 'Successfully completed C1 level English proficiency',
          category: 'completion',
          level: 'C1',
          status: 'locked',
          earnedDate: null,
          expiryDate: null,
          score: 0,
          duration: '6 months',
          requirements: [
            'Complete 100 lessons',
            'Score 85%+ on C1 assessment',
            'Master 500 vocabulary words',
            'Complete 20 speaking exercises',
            'Achieve B2 level first'
          ],
          progress: 0,
          thumbnail: '/images/certificates/c1.jpg',
          pdfUrl: null,
          shareUrl: null,
          badge: 'Advanced Speaker',
          skills: ['Advanced English', 'Fluency', 'Professional'],
          instructor: 'Sarah Johnson',
          organization: 'CEFR Learning Platform'
        },
        {
          id: 8,
          title: 'Writing Excellence',
          description: 'Complete 25 writing exercises with 85%+ average',
          category: 'achievement',
          level: 'B2',
          status: 'in-progress',
          earnedDate: null,
          expiryDate: null,
          score: 0,
          duration: '2 months',
          requirements: [
            'Complete 25 writing exercises',
            'Score 85%+ on average',
            'Write 10+ essays',
            'Master advanced writing techniques'
          ],
          progress: 32,
          thumbnail: '/images/certificates/writing.jpg',
          pdfUrl: null,
          shareUrl: null,
          badge: 'Writing Expert',
          skills: ['Writing', 'Grammar', 'Creativity'],
          instructor: 'David Martinez',
          organization: 'CEFR Learning Platform'
        },
        {
          id: 9,
          title: 'Perfect Score',
          description: 'Score 100% on any assessment',
          category: 'special',
          level: 'All',
          status: 'earned',
          earnedDate: '2023-08-15T00:00:00Z',
          expiryDate: null,
          score: 100,
          duration: '1 attempt',
          requirements: [
            'Score 100% on any assessment',
            'No mistakes in any section',
            'Complete within time limit'
          ],
          progress: 100,
          thumbnail: '/images/certificates/perfect.jpg',
          pdfUrl: '/certificates/perfect.pdf',
          shareUrl: '/certificates/share/perfect',
          badge: 'Perfectionist',
          skills: ['Excellence', 'Accuracy', 'Speed'],
          instructor: 'System',
          organization: 'CEFR Learning Platform'
        },
        {
          id: 10,
          title: 'Community Helper',
          description: 'Helped 50+ other learners',
          category: 'special',
          level: 'All',
          status: 'locked',
          earnedDate: null,
          expiryDate: null,
          score: 0,
          duration: 'Ongoing',
          requirements: [
            'Help 50+ other learners',
            'Receive positive feedback',
            'Be active in forums'
          ],
          progress: 12,
          thumbnail: '/images/certificates/helper.jpg',
          pdfUrl: null,
          shareUrl: null,
          badge: 'Community Star',
          skills: ['Teaching', 'Communication', 'Leadership'],
          instructor: 'Community',
          organization: 'CEFR Learning Platform'
        },
        {
          id: 11,
          title: 'Listening Expert',
          description: 'Complete 30 listening exercises with 90%+ average',
          category: 'achievement',
          level: 'B2',
          status: 'in-progress',
          earnedDate: null,
          expiryDate: null,
          score: 0,
          duration: '1 month',
          requirements: [
            'Complete 30 listening exercises',
            'Score 90%+ on average',
            'Understand native speakers',
            'Complete listening comprehension tests'
          ],
          progress: 23,
          thumbnail: '/images/certificates/listening.jpg',
          pdfUrl: null,
          shareUrl: null,
          badge: 'Audio Master',
          skills: ['Listening', 'Comprehension', 'Accent'],
          instructor: 'Sophie Martin',
          organization: 'CEFR Learning Platform'
        },
        {
          id: 12,
          title: 'All-Rounder',
          description: 'Complete certificates in all skill areas',
          category: 'special',
          level: 'B2',
          status: 'locked',
          earnedDate: null,
          expiryDate: null,
          score: 0,
          duration: '6 months',
          requirements: [
            'Complete Speaking Pro certificate',
            'Complete Writing Excellence certificate',
            'Complete Listening Expert certificate',
            'Complete Reading Marathon certificate',
            'Score 80%+ in all areas'
          ],
          progress: 0,
          thumbnail: '/images/certificates/allrounder.jpg',
          pdfUrl: null,
          shareUrl: null,
          badge: 'Master Learner',
          skills: ['All Skills', 'Balance', 'Excellence'],
          instructor: 'System',
          organization: 'CEFR Learning Platform'
        }
      ]
      
      setCertificates(mockCertificates)
      setUserStats(mockStats)
    } catch (error) {
      toast.error('Failed to load certificates')
    } finally {
      setIsLoading(false)
    }
  }

  const filterCertificates = () => {
    let filtered = certificates

    if (searchTerm) {
      filtered = filtered.filter(cert =>
        cert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cert.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cert.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(cert => cert.category === selectedCategory)
    }

    if (selectedStatus !== 'all') {
      filtered = filtered.filter(cert => cert.status === selectedStatus)
    }

    return filtered.sort((a, b) => {
      // Sort by status (earned first), then by progress
      if (a.status === 'earned' && b.status !== 'earned') return -1
      if (a.status !== 'earned' && b.status === 'earned') return 1
      return b.progress - a.progress
    })
  }

  const handleDownloadCertificate = async (certificateId) => {
    try {
      // Simulate certificate download
      await new Promise(resolve => setTimeout(resolve, 1000))
      toast.success('Certificate downloaded successfully!')
    } catch (error) {
      toast.error('Failed to download certificate')
    }
  }

  const handleShareCertificate = async (certificateId) => {
    try {
      // Simulate certificate sharing
      await new Promise(resolve => setTimeout(resolve, 1000))
      toast.success('Certificate share link copied to clipboard!')
    } catch (error) {
      toast.error('Failed to share certificate')
    }
  }

  const getCategoryColor = (category) => {
    const colors = {
      'completion': 'bg-blue-100 text-blue-800',
      'achievement': 'bg-green-100 text-green-800',
      'milestone': 'bg-purple-100 text-purple-800',
      'special': 'bg-yellow-100 text-yellow-800'
    }
    return colors[category] || 'bg-gray-100 text-gray-800'
  }

  const getStatusColor = (status) => {
    const colors = {
      'earned': 'bg-green-100 text-green-800',
      'in-progress': 'bg-yellow-100 text-yellow-800',
      'locked': 'bg-gray-100 text-gray-800'
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }

  const getStatusIcon = (status) => {
    const icons = {
      'earned': <CheckCircle className="w-4 h-4" />,
      'in-progress': <Clock className="w-4 h-4" />,
      'locked': <div className="w-4 h-4 border-2 border-gray-400 rounded-full" />
    }
    return icons[status] || <div className="w-4 h-4 border-2 border-gray-400 rounded-full" />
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

  const filteredCertificates = filterCertificates()

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Certificates</h1>
            <p className="text-gray-600">Earn certificates for your achievements and milestones</p>
          </div>
          <Link
            to="/achievements"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            View Achievements
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Total Certificates</p>
                <p className="text-2xl font-bold">{userStats.totalCertificates}</p>
              </div>
              <Award className="w-8 h-8 text-blue-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Earned</p>
                <p className="text-2xl font-bold">{userStats.earnedCertificates}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm">In Progress</p>
                <p className="text-2xl font-bold">{userStats.inProgressCertificates}</p>
              </div>
              <Clock className="w-8 h-8 text-orange-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">Average Score</p>
                <p className="text-2xl font-bold">{userStats.averageScore}%</p>
              </div>
              <Star className="w-8 h-8 text-purple-200" />
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex flex-wrap gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search certificates..."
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

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCertificates.map((certificate) => (
            <div
              key={certificate.id}
              className={`bg-white rounded-xl shadow-sm hover:shadow-lg transition-all overflow-hidden ${
                certificate.status === 'locked' ? 'opacity-75' : ''
              }`}
            >
              {/* Certificate Image */}
              <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Award className="w-16 h-16 text-white opacity-50" />
                </div>
                
                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(certificate.status)}`}>
                    {getStatusIcon(certificate.status)}
                    <span className="ml-1 capitalize">{certificate.status.replace('-', ' ')}</span>
                  </span>
                </div>
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(certificate.category)}`}>
                    {certificate.category}
                  </span>
                </div>
              </div>
              
              {/* Certificate Content */}
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{certificate.title}</h3>
                  <p className="text-gray-600 text-sm line-clamp-2">{certificate.description}</p>
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center">
                    <Target className="w-4 h-4 mr-1" />
                    <span>{certificate.level}</span>
                  </div>
                  {certificate.earnedDate && (
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      <span>{formatDate(certificate.earnedDate)}</span>
                    </div>
                  )}
                </div>
                
                {/* Progress Bar */}
                {certificate.status === 'in-progress' && (
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-medium">{certificate.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all"
                        style={{ width: `${certificate.progress}%` }}
                      />
                    </div>
                  </div>
                )}
                
                {/* Skills */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-1">
                    {certificate.skills.slice(0, 3).map((skill, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Badge */}
                {certificate.badge && (
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                      <Star className="w-4 h-4 text-yellow-600" />
                    </div>
                    <span className="text-sm font-medium text-gray-900">{certificate.badge}</span>
                  </div>
                )}
                
                {/* Score */}
                {certificate.score > 0 && (
                  <div className="flex items-center justify-between text-sm mb-4">
                    <span className="text-gray-600">Score:</span>
                    <span className="font-medium text-gray-900">{certificate.score}%</span>
                  </div>
                )}
                
                {/* Actions */}
                <div className="flex space-x-2">
                  {certificate.status === 'earned' && (
                    <>
                      <button
                        onClick={() => handleDownloadCertificate(certificate.id)}
                        className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium"
                      >
                        <Download className="w-4 h-4 inline mr-1" />
                        Download
                      </button>
                      <button
                        onClick={() => handleShareCertificate(certificate.id)}
                        className="flex-1 px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm font-medium"
                      >
                        <Eye className="w-4 h-4 inline mr-1" />
                        Share
                      </button>
                    </>
                  )}
                  
                  {certificate.status === 'in-progress' && (
                    <Link
                      to={`/certificates/${certificate.id}`}
                      className="flex-1 px-3 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 text-sm font-medium text-center"
                    >
                      View Progress
                    </Link>
                  )}
                  
                  {certificate.status === 'locked' && (
                    <div className="flex-1 px-3 py-2 bg-gray-100 text-gray-500 rounded-lg text-sm font-medium text-center">
                      Locked
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredCertificates.length === 0 && (
          <div className="text-center py-12">
            <Award className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No certificates found</h3>
            <p className="text-gray-600">
              {selectedCategory !== 'all' || selectedStatus !== 'all' || searchTerm
                ? 'Try adjusting your filters'
                : 'Start learning to earn your first certificate!'
              }
            </p>
            <Link
              to="/dashboard"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 mt-4"
            >
              Start Learning
            </Link>
          </div>
        )}

        {/* Next Certificate */}
        {userStats.nextCertificate && (
          <div className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white text-center">
            <Target className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4">Next Certificate Goal</h2>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Keep learning to unlock your next certificate: {userStats.nextCertificate}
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
                View Progress
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default CertificatesPage
