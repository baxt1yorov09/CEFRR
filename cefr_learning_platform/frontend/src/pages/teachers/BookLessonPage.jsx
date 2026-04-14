import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Calendar, Clock, Users, Target, CheckCircle, AlertCircle, CreditCard, MessageSquare, Video, FileText, Award } from 'lucide-react'
import { toast } from 'react-hot-toast'

const BookLessonPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const [teacher, setTeacher] = useState(null)
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [lessonType, setLessonType] = useState('regular')
  const [lessonDuration, setLessonDuration] = useState(60)
  const [studentNotes, setStudentNotes] = useState('')
  const [availableSlots, setAvailableSlots] = useState([])
  const [currentStep, setCurrentStep] = useState(1)
  const [isBooking, setIsBooking] = useState(false)
  const [bookingComplete, setBookingComplete] = useState(false)
  const [bookingDetails, setBookingDetails] = useState(null)

  useEffect(() => {
    fetchTeacherData()
  }, [id])

  const fetchTeacherData = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockTeacher = {
        id: parseInt(id) || 1,
        name: 'Sarah Johnson',
        title: 'IELTS Specialist',
        avatar: '/images/teachers/sarah.jpg',
        rating: 4.9,
        reviews: 234,
        price: 45,
        currency: 'USD',
        specialties: ['IELTS', 'Writing', 'Reading'],
        languages: ['English', 'Spanish'],
        country: 'United Kingdom',
        timezone: 'GMT',
        trialLesson: true,
        responseTime: '2 hours',
        experience: 8,
        education: 'MA TESOL, University of Cambridge',
        certificates: ['CELTA', 'IELTS Examiner', 'TESOL']
      }

      const mockSlots = [
        { date: '2024-01-15', time: '09:00', available: true },
        { date: '2024-01-15', time: '10:00', available: true },
        { date: '2024-01-15', time: '11:00', available: false },
        { date: '2024-01-15', time: '14:00', available: true },
        { date: '2024-01-15', time: '15:00', available: true },
        { date: '2024-01-15', time: '16:00', available: false },
        { date: '2024-01-16', time: '09:00', available: true },
        { date: '2024-01-16', time: '10:00', available: true },
        { date: '2024-01-16', time: '11:00', available: true },
        { date: '2024-01-16', time: '14:00', available: true },
        { date: '2024-01-16', time: '15:00', available: true },
        { date: '2024-01-17', time: '09:00', available: true },
        { date: '2024-01-17', time: '10:00', available: false },
        { date: '2024-01-17', time: '11:00', available: true },
        { date: '2024-01-17', time: '14:00', available: true },
        { date: '2024-01-17', time: '15:00', available: true }
      ]
      
      setTeacher(mockTeacher)
      setAvailableSlots(mockSlots)
    } catch (error) {
      toast.error('Failed to load teacher data')
    }
  }

  const handleNextStep = () => {
    if (currentStep === 1 && !selectedDate && !selectedTime) {
      toast.error('Please select date and time')
      return
    }
    if (currentStep === 2 && !lessonType) {
      toast.error('Please select lesson type')
      return
    }
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleBooking = async () => {
    setIsBooking(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const booking = {
        id: Math.random().toString(36).substr(2, 9),
        teacherId: teacher.id,
        teacherName: teacher.name,
        date: selectedDate,
        time: selectedTime,
        type: lessonType,
        duration: lessonDuration,
        price: lessonType === 'trial' ? 0 : teacher.price * (lessonDuration / 60),
        notes: studentNotes,
        status: 'confirmed',
        createdAt: new Date().toISOString()
      }
      
      setBookingDetails(booking)
      setBookingComplete(true)
      toast.success('Lesson booked successfully!')
    } catch (error) {
      toast.error('Failed to book lesson')
    } finally {
      setIsBooking(false)
    }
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

  const calculatePrice = () => {
    if (lessonType === 'trial') return 0
    return teacher.price * (lessonDuration / 60)
  }

  const getAvailableDates = () => {
    return availableSlots
      .filter((slot, index, self) => self.findIndex(s => s.date === slot.date) === index)
      .map(slot => slot.date)
  }

  const getAvailableTimes = (date) => {
    return availableSlots
      .filter(slot => slot.date === date && slot.available)
      .map(slot => slot.time)
  }

  if (!teacher) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (bookingComplete) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-sm p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Lesson Booked!</h2>
          <div className="text-left bg-gray-50 rounded-lg p-4 mb-6">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Teacher:</span>
                <span className="font-medium">{bookingDetails.teacherName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Date:</span>
                <span className="font-medium">{formatDate(bookingDetails.date)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Time:</span>
                <span className="font-medium">{formatTime(bookingDetails.time)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Duration:</span>
                <span className="font-medium">{bookingDetails.duration} minutes</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Price:</span>
                <span className="font-medium">${bookingDetails.price}</span>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <button
              onClick={() => navigate('/my-lessons')}
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              View My Lessons
            </button>
            <button
              onClick={() => navigate('/teachers')}
              className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Find More Teachers
            </button>
          </div>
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
              onClick={() => navigate(`/teachers/${id}`)}
              className="flex items-center text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back to Teacher
            </button>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">Step {currentStep} of 3</span>
              <div className="flex space-x-2">
                <div className={`w-8 h-2 rounded-full ${
                  currentStep >= 1 ? 'bg-blue-600' : 'bg-gray-300'
                }`} />
                <div className={`w-8 h-2 rounded-full ${
                  currentStep >= 2 ? 'bg-blue-600' : 'bg-gray-300'
                }`} />
                <div className={`w-8 h-2 rounded-full ${
                  currentStep >= 3 ? 'bg-blue-600' : 'bg-gray-300'
                }`} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-6">Book a Lesson</h1>

              {/* Step 1: Date & Time */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Select Date & Time</h2>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                        <select
                          value={selectedDate}
                          onChange={(e) => {
                            setSelectedDate(e.target.value)
                            setSelectedTime('')
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="">Choose a date</option>
                          {getAvailableDates().map((date, index) => (
                            <option key={index} value={date}>
                              {formatDate(date)}
                            </option>
                          ))}
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Time</label>
                        <div className="grid grid-cols-3 gap-2">
                          {getAvailableTimes(selectedDate).map((time, index) => (
                            <button
                              key={index}
                              onClick={() => setSelectedTime(time)}
                              className={`px-3 py-2 border rounded-md text-sm font-medium transition-colors ${
                                selectedTime === time
                                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                                  : 'border-gray-300 text-gray-700 hover:border-gray-400'
                              }`}
                            >
                              {formatTime(time)}
                            </button>
                          ))}
                        </div>
                        {selectedDate && getAvailableTimes(selectedDate).length === 0 && (
                          <p className="text-sm text-gray-500">No available times for this date</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-start">
                      <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 mr-2" />
                      <div className="text-sm text-blue-800">
                        <p className="font-medium mb-1">Time Zone: {teacher.timezone}</p>
                        <p>All times are shown in the teacher's local time zone.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Lesson Details */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Lesson Details</h2>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Lesson Type</label>
                        <div className="space-y-2">
                          {teacher.trialLesson && (
                            <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:border-blue-400">
                              <input
                                type="radio"
                                name="lessonType"
                                value="trial"
                                checked={lessonType === 'trial'}
                                onChange={(e) => setLessonType(e.target.value)}
                                className="mr-3"
                              />
                              <div className="flex-1">
                                <div className="font-medium text-gray-900">Free Trial Lesson</div>
                                <div className="text-sm text-gray-500">30-minute introductory session</div>
                              </div>
                              <div className="text-green-600 font-medium">Free</div>
                            </label>
                          )}
                          
                          <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:border-blue-400">
                            <input
                              type="radio"
                              name="lessonType"
                              value="regular"
                              checked={lessonType === 'regular'}
                              onChange={(e) => setLessonType(e.target.value)}
                              className="mr-3"
                            />
                            <div className="flex-1">
                              <div className="font-medium text-gray-900">Regular Lesson</div>
                              <div className="text-sm text-gray-500">Standard English lesson</div>
                            </div>
                            <div className="text-gray-900 font-medium">${teacher.price}/hour</div>
                          </label>
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                        <select
                          value={lessonDuration}
                          onChange={(e) => setLessonDuration(parseInt(e.target.value))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value={30}>30 minutes</option>
                          <option value={45}>45 minutes</option>
                          <option value={60}>60 minutes</option>
                          <option value={90}>90 minutes</option>
                          <option value={120}>120 minutes</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Student Notes (Optional)
                        </label>
                        <textarea
                          value={studentNotes}
                          onChange={(e) => setStudentNotes(e.target.value)}
                          rows={4}
                          placeholder="Tell the teacher about your learning goals, current level, or any specific topics you'd like to focus on..."
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Confirmation */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Confirm Booking</h2>
                    
                    <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                          <Users className="w-6 h-6 text-gray-400" />
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900">{teacher.name}</h3>
                          <p className="text-sm text-gray-600">{teacher.title}</p>
                        </div>
                      </div>
                      
                      <div className="border-t pt-4 space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Date:</span>
                          <span className="font-medium">{formatDate(selectedDate)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Time:</span>
                          <span className="font-medium">{formatTime(selectedTime)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Duration:</span>
                          <span className="font-medium">{lessonDuration} minutes</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Lesson Type:</span>
                          <span className="font-medium capitalize">{lessonType}</span>
                        </div>
                        {studentNotes && (
                          <div>
                            <span className="text-gray-600">Notes:</span>
                            <p className="text-sm text-gray-700 mt-1">{studentNotes}</p>
                          </div>
                        )}
                      </div>
                      
                      <div className="border-t pt-4">
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-semibold text-gray-900">Total:</span>
                          <span className="text-2xl font-bold text-blue-600">
                            ${calculatePrice()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="flex justify-between mt-8">
                <button
                  onClick={handlePreviousStep}
                  disabled={currentStep === 1}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                
                {currentStep < 3 ? (
                  <button
                    onClick={handleNextStep}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Next
                  </button>
                ) : (
                  <button
                    onClick={handleBooking}
                    disabled={isBooking}
                    className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isBooking ? 'Booking...' : 'Confirm Booking'}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Teacher Info */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Teacher Info</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-gray-400" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{teacher.name}</h4>
                    <p className="text-sm text-gray-600">{teacher.title}</p>
                  </div>
                </div>
                
                <div className="text-sm space-y-2">
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 mr-2" />
                    <span>{teacher.rating} ({teacher.reviews} reviews)</span>
                  </div>
                  <div className="flex items-center">
                    <Award className="w-4 h-4 text-gray-400 mr-2" />
                    <span>{teacher.experience} years experience</span>
                  </div>
                  <div className="flex items-center">
                    <MessageSquare className="w-4 h-4 text-gray-400 mr-2" />
                    <span>Response: {teacher.responseTime}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Lesson Summary */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Lesson Summary</h3>
              <div className="space-y-3">
                {selectedDate && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Date:</span>
                    <span className="font-medium">{formatDate(selectedDate)}</span>
                  </div>
                )}
                {selectedTime && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Time:</span>
                    <span className="font-medium">{formatTime(selectedTime)}</span>
                  </div>
                )}
                {lessonType && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Type:</span>
                    <span className="font-medium capitalize">{lessonType}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-medium">{lessonDuration} minutes</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between">
                    <span className="font-semibold text-gray-900">Total:</span>
                    <span className="font-bold text-blue-600">${calculatePrice()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* What to Expect */}
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">What to Expect</h3>
              <div className="space-y-3">
                <div className="flex items-start">
                  <Video className="w-5 h-5 text-blue-600 mr-2 mt-0.5" />
                  <div className="text-sm text-gray-700">
                    <p className="font-medium">Live Video Lesson</p>
                    <p>Interactive face-to-face learning</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Target className="w-5 h-5 text-blue-600 mr-2 mt-0.5" />
                  <div className="text-sm text-gray-700">
                    <p className="font-medium">Personalized Content</p>
                    <p>Tailored to your learning goals</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <FileText className="w-5 h-5 text-blue-600 mr-2 mt-0.5" />
                  <div className="text-sm text-gray-700">
                    <p className="font-medium">Lesson Materials</p>
                    <p>Resources and homework provided</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookLessonPage
