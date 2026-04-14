import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Users, Star, Clock, Target, Search, Filter, Calendar, Award, MapPin, Globe, BookOpen, Video, MessageCircle, TrendingUp } from 'lucide-react'
import { toast } from 'react-hot-toast'

const TeachersPage = () => {
  const [teachers, setTeachers] = useState([])
  const [userStats, setUserStats] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedLevel, setSelectedLevel] = useState('all')
  const [selectedSpecialty, setSelectedSpecialty] = useState('all')
  const [selectedAvailability, setSelectedAvailability] = useState('all')
  const [selectedPrice, setSelectedPrice] = useState('all')
  const [isLoading, setIsLoading] = useState(true)

  const levels = ['all', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']
  const specialties = ['all', 'Business English', 'IELTS', 'Conversation', 'Grammar', 'Pronunciation', 'Writing', 'Reading']
  const availabilities = ['all', 'available', 'busy', 'offline']
  const priceRanges = ['all', '0-20', '21-40', '41-60', '60+']

  useEffect(() => {
    fetchTeachersData()
  }, [])

  useEffect(() => {
    filterTeachers()
  }, [teachers, searchTerm, selectedLevel, selectedSpecialty, selectedAvailability, selectedPrice])

  const fetchTeachersData = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockStats = {
        totalTeachers: 156,
        totalLessons: 2340,
        averageRating: 4.8,
        totalStudents: 8920,
        countries: 45
      }

      const mockTeachers = [
        {
          id: 1,
          name: 'Sarah Johnson',
          title: 'IELTS Specialist',
          bio: 'Certified IELTS examiner with 8+ years of experience helping students achieve their target scores.',
          avatar: '/images/teachers/sarah.jpg',
          rating: 4.9,
          reviews: 234,
          students: 156,
          lessons: 890,
          price: 45,
          currency: 'USD',
          level: 'B2',
          specialties: ['IELTS', 'Writing', 'Reading'],
          languages: ['English', 'Spanish'],
          country: 'United Kingdom',
          timezone: 'GMT',
          availability: 'available',
          nextAvailable: '2024-01-15T14:00:00Z',
            experience: 8,
            education: 'MA TESOL, University of Cambridge',
            certificates: ['CELTA', 'IELTS Examiner', 'TESOL'],
            trialLesson: true,
            videoIntro: '/videos/teachers/sarah-intro.mp4',
            responseTime: '2 hours'
          },
          {
            id: 2,
            name: 'Michael Chen',
            title: 'Business English Coach',
            bio: 'Former corporate trainer specializing in business communication, presentations, and professional writing.',
            avatar: '/images/teachers/michael.jpg',
            rating: 4.8,
            reviews: 189,
            students: 98,
            lessons: 670,
            price: 55,
            currency: 'USD',
            level: 'C1',
            specialties: ['Business English', 'Conversation', 'Writing'],
            languages: ['English', 'Mandarin', 'Cantonese'],
            country: 'Singapore',
            timezone: 'GMT+8',
            availability: 'available',
            nextAvailable: '2024-01-15T09:00:00Z',
            experience: 12,
            education: 'MBA, Harvard Business School',
            certificates: ['TEFL', 'Business English Certification'],
            trialLesson: true,
            videoIntro: '/videos/teachers/michael-intro.mp4',
            responseTime: '1 hour'
          },
          {
            id: 3,
            name: 'Emma Thompson',
            title: 'Conversation Expert',
            bio: 'Native speaker focused on natural conversation, pronunciation, and building confidence in everyday English.',
            avatar: '/images/teachers/emma.jpg',
            rating: 4.7,
            reviews: 156,
            students: 234,
            lessons: 1200,
            price: 35,
            currency: 'USD',
            level: 'B1',
            specialties: ['Conversation', 'Pronunciation', 'Grammar'],
            languages: ['English', 'French'],
            country: 'Canada',
            timezone: 'EST',
            availability: 'busy',
            nextAvailable: '2024-01-15T16:00:00Z',
            experience: 6,
            education: 'BA Linguistics, University of Toronto',
            certificates: ['TEFL', 'TESOL'],
            trialLesson: true,
            videoIntro: '/videos/teachers/emma-intro.mp4',
            responseTime: '30 minutes'
          },
          {
            id: 4,
            name: 'David Martinez',
            title: 'Grammar & Writing Specialist',
            bio: 'Expert in academic writing, essay structure, and advanced grammar for university students.',
            avatar: '/images/teachers/david.jpg',
            rating: 4.9,
            reviews: 267,
            students: 178,
            lessons: 1450,
            price: 40,
            currency: 'USD',
            level: 'C1',
            specialties: ['Grammar', 'Writing', 'Reading'],
            languages: ['English', 'Spanish', 'Portuguese'],
            country: 'United States',
            timezone: 'PST',
            availability: 'available',
            nextAvailable: '2024-01-15T10:00:00Z',
            experience: 10,
            education: 'PhD English Literature, Stanford',
            certificates: ['CELTA', 'Academic Writing Certification'],
            trialLesson: true,
            videoIntro: '/videos/teachers/david-intro.mp4',
            responseTime: '1 hour'
          },
          {
            id: 5,
            name: 'Lisa Wang',
            title: 'Pronunciation Coach',
            bio: 'Speech therapist specializing in accent reduction and clear pronunciation for non-native speakers.',
            avatar: '/images/teachers/lisa.jpg',
            rating: 4.8,
            reviews: 145,
            students: 89,
            lessons: 560,
            price: 50,
            currency: 'USD',
            level: 'B2',
            specialties: ['Pronunciation', 'Conversation', 'Speaking'],
            languages: ['English', 'Mandarin'],
            country: 'Australia',
            timezone: 'AEST',
            availability: 'offline',
            nextAvailable: '2024-01-16T08:00:00Z',
            experience: 7,
            education: 'MA Speech Pathology, University of Melbourne',
            certificates: ['TEFL', 'Speech Therapy Certification'],
            trialLesson: true,
            videoIntro: '/videos/teachers/lisa-intro.mp4',
            responseTime: '3 hours'
          },
          {
            id: 6,
            name: 'James Wilson',
            title: 'Beginner English Teacher',
            bio: 'Patient and friendly teacher specializing in helping beginners build a strong foundation in English.',
            avatar: '/images/teachers/james.jpg',
            rating: 4.6,
            reviews: 98,
            students: 156,
            lessons: 780,
            price: 25,
            currency: 'USD',
            level: 'A2',
            specialties: ['Grammar', 'Conversation', 'Reading'],
            languages: ['English'],
            country: 'Ireland',
            timezone: 'GMT',
            availability: 'available',
            nextAvailable: '2024-01-15T13:00:00Z',
            experience: 4,
            education: 'BA Education, Trinity College Dublin',
            certificates: ['TEFL', 'TESOL'],
            trialLesson: true,
            videoIntro: '/videos/teachers/james-intro.mp4',
            responseTime: '1 hour'
          }
      ]
      
      setUserStats(mockStats)
      setTeachers(mockTeachers)
    } catch (error) {
      toast.error('Failed to load teachers')
    } finally {
      setIsLoading(false)
    }
  }

  const filterTeachers = () => {
    let filtered = teachers

    if (searchTerm) {
      filtered = filtered.filter(teacher =>
        teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.bio.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.specialties.some(spec => spec.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    if (selectedLevel !== 'all') {
      filtered = filtered.filter(teacher => teacher.level === selectedLevel)
    }

    if (selectedSpecialty !== 'all') {
      filtered = filtered.filter(teacher =>
        teacher.specialties.includes(selectedSpecialty)
      )
    }

    if (selectedAvailability !== 'all') {
      filtered = filtered.filter(teacher => teacher.availability === selectedAvailability)
    }

    if (selectedPrice !== 'all') {
      const [min, max] = selectedPrice.split('-').map(p => p === '+' ? Infinity : parseInt(p))
      filtered = filtered.filter(teacher => {
        if (max === undefined) return teacher.price >= min
        return teacher.price >= min && teacher.price <= max
      })
    }

    return filtered
  }

  const getAvailabilityColor = (availability) => {
    const colors = {
      'available': 'bg-green-100 text-green-800',
      'busy': 'bg-yellow-100 text-yellow-800',
      'offline': 'bg-gray-100 text-gray-800'
    }
    return colors[availability] || 'bg-gray-100 text-gray-800'
  }

  const getAvailabilityIcon = (availability) => {
    const icons = {
      'available': '●',
      'busy': '●',
      'offline': '●'
    }
    return icons[availability] || '●'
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

  const filteredTeachers = filterTeachers()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Find Your Perfect Teacher</h1>
              <p className="text-gray-600 mt-1">Connect with certified English teachers from around the world</p>
            </div>
            <Link
              to="/teachers/book/1"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Book a Lesson
            </Link>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Total Teachers</p>
                  <p className="text-2xl font-bold">{userStats.totalTeachers}</p>
                </div>
                <Users className="w-8 h-8 text-blue-200" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Total Lessons</p>
                  <p className="text-2xl font-bold">{userStats.totalLessons}</p>
                </div>
                <BookOpen className="w-8 h-8 text-green-200" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm">Average Rating</p>
                  <p className="text-2xl font-bold">{userStats.averageRating}</p>
                </div>
                <Star className="w-8 h-8 text-orange-200" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm">Countries</p>
                  <p className="text-2xl font-bold">{userStats.countries}</p>
                </div>
                <Globe className="w-8 h-8 text-purple-200" />
              </div>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-wrap gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search teachers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
              />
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
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Specialty:</span>
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {specialties.map(specialty => (
                  <option key={specialty} value={specialty}>
                    {specialty}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Availability:</span>
              <select
                value={selectedAvailability}
                onChange={(e) => setSelectedAvailability(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {availabilities.map(availability => (
                  <option key={availability} value={availability}>
                    {availability.charAt(0).toUpperCase() + availability.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Price:</span>
              <select
                value={selectedPrice}
                onChange={(e) => setSelectedPrice(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {priceRanges.map(range => (
                  <option key={range} value={range}>
                    {range === 'all' ? 'All' : `$${range}/hour`}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Start Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">Learn from the Best</h2>
              <p className="text-blue-100 mb-6">
                Connect with experienced English teachers who provide personalized lessons tailored to your learning goals. 
                Choose from various specialties and schedules to fit your needs.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/teachers/trial"
                  className="inline-flex items-center px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 font-medium"
                >
                  <Target className="w-5 h-5 mr-2" />
                  Free Trial Lesson
                </Link>
                <Link
                  to="/teachers/recommended"
                  className="inline-flex items-center px-6 py-3 bg-blue-700 text-white rounded-lg hover:bg-blue-800 font-medium"
                >
                  <Award className="w-5 h-5 mr-2" />
                  Recommended Teachers
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
                <Video className="w-8 h-8 mb-2" />
                <h3 className="font-semibold mb-1">Video Lessons</h3>
                <p className="text-sm text-blue-100">Interactive live sessions</p>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
                <MessageCircle className="w-8 h-8 mb-2" />
                <h3 className="font-semibold mb-1">24/7 Support</h3>
                <p className="text-sm text-blue-100">Quick response times</p>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
                <Award className="w-8 h-8 mb-2" />
                <h3 className="font-semibold mb-1">Certified Teachers</h3>
                <p className="text-sm text-blue-100">Qualified professionals</p>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
                <TrendingUp className="w-8 h-8 mb-2" />
                <h3 className="font-semibold mb-1">Progress Tracking</h3>
                <p className="text-sm text-blue-100">Monitor improvement</p>
              </div>
            </div>
          </div>
        </div>

        {/* Teachers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTeachers.map((teacher) => (
            <div
              key={teacher.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden"
            >
              {/* Teacher Header */}
              <div className="relative h-48 bg-gradient-to-br from-blue-400 to-purple-500">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
                    <Users className="w-12 h-12 text-gray-400" />
                  </div>
                </div>
                
                <div className="absolute top-4 right-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center ${getAvailabilityColor(teacher.availability)}`}>
                    <span className="mr-1">{getAvailabilityIcon(teacher.availability)}</span>
                    {teacher.availability}
                  </span>
                </div>

                {/* Price Badge */}
                <div className="absolute bottom-4 left-4 bg-white px-3 py-1 rounded-full">
                  <span className="text-sm font-bold text-gray-900">
                    ${teacher.price}/hour
                  </span>
                </div>
              </div>

              {/* Teacher Content */}
              <div className="p-6">
                <div className="text-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">{teacher.name}</h3>
                  <p className="text-sm text-gray-600">{teacher.title}</p>
                  <div className="flex items-center justify-center mt-2">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="ml-1 text-sm font-medium text-gray-900">{teacher.rating}</span>
                      <span className="ml-1 text-sm text-gray-500">({teacher.reviews})</span>
                    </div>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {teacher.bio}
                </p>

                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div>
                    <span className="text-gray-500">Students:</span>
                    <span className="ml-2 font-medium text-gray-900">{teacher.students}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Lessons:</span>
                    <span className="ml-2 font-medium text-gray-900">{teacher.lessons}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex flex-wrap gap-1">
                    {teacher.specialties.slice(0, 3).map((specialty, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="text-sm text-gray-500 mb-4">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span>{teacher.country} • {teacher.timezone}</span>
                  </div>
                  {teacher.nextAvailable && (
                    <div className="flex items-center mt-1">
                      <Clock className="w-4 h-4 mr-1" />
                      <span>Next: {formatTime(teacher.nextAvailable)}</span>
                    </div>
                  )}
                </div>

                <div className="flex space-x-2">
                  <Link
                    to={`/teachers/${teacher.id}`}
                    className="flex-1 inline-flex items-center justify-center px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm"
                  >
                    View Profile
                  </Link>
                  <Link
                    to={`/teachers/book/${teacher.id}`}
                    className="flex-1 inline-flex items-center justify-center px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
                  >
                    Book Lesson
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredTeachers.length === 0 && (
          <div className="text-center py-12">
            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No teachers found</h3>
            <p className="text-gray-600">Try adjusting your filters or search terms</p>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="fixed bottom-6 right-6">
        <div className="flex flex-col space-y-3">
          <button className="w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 flex items-center justify-center">
            <MessageCircle className="w-6 h-6" />
          </button>
          <Link
            to="/teachers/trial"
            className="w-14 h-14 bg-green-600 text-white rounded-full shadow-lg hover:bg-green-700 flex items-center justify-center"
          >
            <Target className="w-6 h-6" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default TeachersPage
