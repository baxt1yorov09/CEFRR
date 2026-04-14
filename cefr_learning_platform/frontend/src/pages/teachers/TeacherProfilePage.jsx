import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Star, Calendar, Clock, MapPin, Globe, BookOpen, Award, Video, MessageCircle, Users, Target, TrendingUp, Play, CheckCircle, AlertCircle } from 'lucide-react'
import { toast } from 'react-hot-toast'

const TeacherProfilePage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const [teacher, setTeacher] = useState(null)
  const [reviews, setReviews] = useState([])
  const [availableSlots, setAvailableSlots] = useState([])
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [showBookingModal, setShowBookingModal] = useState(false)

  useEffect(() => {
    fetchTeacherData()
  }, [id])

  const fetchTeacherData = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockTeacher = {
        id: parseInt(id) || 1,
        name: 'Sarah Johnson',
        title: 'IELTS Specialist',
        bio: 'Certified IELTS examiner with 8+ years of experience helping students achieve their target scores. I specialize in IELTS preparation, academic writing, and advanced grammar. My teaching approach is student-centered and focuses on building confidence while improving language skills.',
        avatar: '/images/teachers/sarah.jpg',
        coverImage: '/images/teachers/sarah-cover.jpg',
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
        responseTime: '2 hours',
        teachingStyle: 'Interactive and communicative approach with focus on real-world applications',
        strengths: ['Patient', 'Experienced', 'Well-prepared', 'Encouraging', 'Professional'],
        achievements: [
          'Helped 200+ students achieve IELTS 7.0+',
          'Published author of IELTS preparation materials',
          'Cambridge certified examiner',
          '10,000+ hours teaching experience'
        ],
        schedule: {
          monday: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
          tuesday: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
          wednesday: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
          thursday: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
          friday: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
          saturday: ['10:00', '11:00', '14:00', '15:00'],
          sunday: ['10:00', '11:00', '14:00', '15:00']
        }
      }

      const mockReviews = [
        {
          id: 1,
          studentName: 'Maria Rodriguez',
          studentAvatar: '/images/students/maria.jpg',
          rating: 5,
          date: '2024-01-10',
          comment: 'Sarah is an amazing teacher! She helped me improve my IELTS score from 6.5 to 7.5 in just 3 months. Her lessons are always well-prepared and engaging.',
          helpful: 23
        },
        {
          id: 2,
          studentName: 'John Chen',
          studentAvatar: '/images/students/john.jpg',
          rating: 5,
          date: '2024-01-05',
          comment: 'Excellent IELTS preparation! Sarah provides detailed feedback and really understands the exam requirements. Highly recommended!',
          helpful: 18
        },
        {
          id: 3,
          studentName: 'Emma Wilson',
          studentAvatar: '/images/students/emma.jpg',
          rating: 4,
          date: '2023-12-28',
          comment: 'Very professional and knowledgeable. Sarah helped me with writing skills and I saw significant improvement. Only wish lessons were longer!',
          helpful: 15
        }
      ]

      const mockSlots = [
        { date: '2024-01-15', time: '14:00', available: true },
        { date: '2024-01-15', time: '15:00', available: true },
        { date: '2024-01-15', time: '16:00', available: false },
        { date: '2024-01-16', time: '09:00', available: true },
        { date: '2024-01-16', time: '10:00', available: true },
        { date: '2024-01-16', time: '11:00', available: true },
        { date: '2024-01-17', time: '14:00', available: true },
        { date: '2024-01-17', time: '15:00', available: true }
      ]
      
      setTeacher(mockTeacher)
      setReviews(mockReviews)
      setAvailableSlots(mockSlots)
    } catch (error) {
      toast.error('Failed to load teacher profile')
    } finally {
      setIsLoading(false)
    }
  }

  const handleBooking = () => {
    if (!selectedDate || !selectedTime) {
      toast.error('Please select date and time')
      return
    }
    
    // Simulate booking
    toast.success('Lesson booked successfully!')
    setShowBookingModal(false)
    setSelectedDate('')
    setSelectedTime('')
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

  const formatTime = (timeString) => {
    const [hours, minutes] = timeString.split(':')
    const hour = parseInt(hours)
    const ampm = hour >= 12 ? 'PM' : 'AM'
    const displayHour = hour > 12 ? hour - 12 : hour
    return `${displayHour}:${minutes} ${ampm}`
  }

  const getRatingStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating)
            ? 'text-yellow-400 fill-current'
            : i < rating
            ? 'text-yellow-400 fill-current opacity-50'
            : 'text-gray-300'
        }`}
      />
    ))
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!teacher) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Teacher not found</h2>
          <button
            onClick={() => navigate('/teachers')}
            className="text-blue-600 hover:text-blue-700"
          >
            ← Back to Teachers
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
              onClick={() => navigate('/teachers')}
              className="flex items-center text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back to Teachers
            </button>
            <div className="flex items-center space-x-4">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                teacher.availability === 'available' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
              }`}>
                {teacher.availability}
              </span>
              <button className="p-2 text-gray-600 hover:text-gray-900">
                <MessageCircle className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Teacher Profile */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Header */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="h-48 bg-gradient-to-r from-blue-400 to-purple-500">
                <div className="relative h-full">
                  <div className="absolute bottom-0 left-6 transform translate-y-1/2">
                    <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
                      <Users className="w-12 h-12 text-gray-400" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="pt-14 pb-6 px-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900">{teacher.name}</h1>
                    <p className="text-gray-600">{teacher.title}</p>
                    <div className="flex items-center mt-2">
                      <div className="flex items-center">
                        {getRatingStars(teacher.rating)}
                        <span className="ml-2 text-sm font-medium text-gray-900">{teacher.rating}</span>
                        <span className="ml-1 text-sm text-gray-500">({teacher.reviews} reviews)</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-900">${teacher.price}</div>
                    <div className="text-sm text-gray-500">per hour</div>
                  </div>
                </div>
              </div>
            </div>

            {/* About */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">About</h2>
              <p className="text-gray-700 leading-relaxed mb-6">{teacher.bio}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Teaching Style</h3>
                  <p className="text-gray-600">{teacher.teachingStyle}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Strengths</h3>
                  <div className="flex flex-wrap gap-2">
                    {teacher.strengths.map((strength, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                      >
                        {strength}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Video Introduction */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Video Introduction</h2>
              <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
                <button className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700">
                  <Play className="w-6 h-6 ml-1" />
                </button>
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Student Reviews</h2>
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div key={review.id} className="border-b pb-4 last:border-b-0">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        <Users className="w-5 h-5 text-gray-400" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-medium text-gray-900">{review.studentName}</h4>
                          <span className="text-sm text-gray-500">{review.date}</span>
                        </div>
                        <div className="flex items-center mb-2">
                          {getRatingStars(review.rating)}
                        </div>
                        <p className="text-gray-700">{review.comment}</p>
                        <div className="flex items-center mt-2 text-sm text-gray-500">
                          <span>Helpful ({review.helpful})</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Info */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Info</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 text-gray-400 mr-2" />
                  <span className="text-gray-700">{teacher.country} • {teacher.timezone}</span>
                </div>
                <div className="flex items-center">
                  <Globe className="w-4 h-4 text-gray-400 mr-2" />
                  <span className="text-gray-700">{teacher.languages.join(', ')}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 text-gray-400 mr-2" />
                  <span className="text-gray-700">Response: {teacher.responseTime}</span>
                </div>
                <div className="flex items-center">
                  <Users className="w-4 h-4 text-gray-400 mr-2" />
                  <span className="text-gray-700">{teacher.students} students</span>
                </div>
                <div className="flex items-center">
                  <BookOpen className="w-4 h-4 text-gray-400 mr-2" />
                  <span className="text-gray-700">{teacher.lessons} lessons</span>
                </div>
              </div>
            </div>

            {/* Education & Certificates */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Education & Certificates</h3>
              <div className="space-y-3">
                <div>
                  <h4 className="font-medium text-gray-900">Education</h4>
                  <p className="text-sm text-gray-600">{teacher.education}</p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Certificates</h4>
                  <div className="space-y-1">
                    {teacher.certificates.map((cert, index) => (
                      <div key={index} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        {cert}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Specialties */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Specialties</h3>
              <div className="flex flex-wrap gap-2">
                {teacher.specialties.map((specialty, index) => (
                  <span
                    key={index}
                    className="px-3 py-2 bg-blue-100 text-blue-800 text-sm rounded-lg"
                  >
                    {specialty}
                  </span>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Achievements</h3>
              <div className="space-y-2">
                {teacher.achievements.map((achievement, index) => (
                  <div key={index} className="flex items-start">
                    <Award className="w-4 h-4 text-yellow-500 mr-2 mt-0.5" />
                    <span className="text-sm text-gray-700">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Booking Actions */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Book a Lesson</h3>
              <div className="space-y-3">
                <button
                  onClick={() => setShowBookingModal(true)}
                  className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Book Regular Lesson
                </button>
                {teacher.trialLesson && (
                  <button className="w-full px-4 py-2 border border-green-600 text-green-600 rounded-lg hover:bg-green-50">
                    Book Free Trial
                  </button>
                )}
                <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Book a Lesson</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
                <select
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Choose a date</option>
                  {availableSlots
                    .filter((slot, index, self) => self.findIndex(s => s.date === slot.date) === index)
                    .map((slot, index) => (
                      <option key={index} value={slot.date}>
                        {formatDate(slot.date)}
                      </option>
                    ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Time</label>
                <select
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={!selectedDate}
                >
                  <option value="">Choose a time</option>
                  {availableSlots
                    .filter(slot => slot.date === selectedDate && slot.available)
                    .map((slot, index) => (
                      <option key={index} value={slot.time}>
                        {formatTime(slot.time)}
                      </option>
                    ))}
                </select>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Lesson Duration:</span>
                  <span className="font-medium text-gray-900">60 minutes</span>
                </div>
                <div className="flex justify-between text-sm mt-2">
                  <span className="text-gray-600">Price:</span>
                  <span className="font-medium text-gray-900">${teacher.price}</span>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowBookingModal(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Cancel
              </button>
              <button
                onClick={handleBooking}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default TeacherProfilePage
