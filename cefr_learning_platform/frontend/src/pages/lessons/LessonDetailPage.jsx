import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { BookOpen, Clock, Users, Star, PlayCircle, CheckCircle, ArrowLeft, Award, Target, Calendar, User } from 'lucide-react'
import { toast } from 'react-hot-toast'

const LessonDetailPage = () => {
  const { id } = useParams()
  const [lesson, setLesson] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isEnrolled, setIsEnrolled] = useState(false)
  const [currentModule, setCurrentModule] = useState(0)

  useEffect(() => {
    fetchLesson()
  }, [id])

  const fetchLesson = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockLesson = {
        id: parseInt(id),
        title: 'Present Perfect Tense',
        description: 'Master the present perfect tense to talk about experiences, past actions with present relevance, and changes over time. This comprehensive lesson covers all aspects of this important English tense.',
        level: 'B1',
        category: 'Grammar',
        duration: 45,
        enrolled: 1234,
        rating: 4.8,
        instructor: {
          name: 'Sarah Johnson',
          title: 'English Grammar Expert',
          avatar: '/images/instructors/sarah.jpg',
          bio: '15+ years teaching English grammar to international students'
        },
        isLocked: false,
        isCompleted: true,
        progress: 100,
        learningObjectives: [
          'Understand when to use present perfect tense',
          'Form sentences correctly using have/has + past participle',
          'Differentiate between present perfect and past simple',
          'Use present perfect in common expressions and situations'
        ],
        modules: [
          {
            id: 1,
            title: 'Introduction to Present Perfect',
            description: 'Learn the basic concept and when to use present perfect tense',
            duration: 10,
            type: 'video',
            isCompleted: true,
            isLocked: false
          },
          {
            id: 2,
            title: 'Forming Present Perfect',
            description: 'Practice forming sentences with have/has and past participles',
            duration: 15,
            type: 'exercise',
            isCompleted: true,
            isLocked: false
          },
          {
            id: 3,
            title: 'Present Perfect vs Past Simple',
            description: 'Understand the differences and when to use each tense',
            duration: 12,
            type: 'video',
            isCompleted: true,
            isLocked: false
          },
          {
            id: 4,
            title: 'Practice Exercises',
            description: 'Test your understanding with interactive exercises',
            duration: 8,
            type: 'quiz',
            isCompleted: false,
            isLocked: false
          }
        ],
        requirements: [
          'Understanding of basic verb tenses',
          'Knowledge of past participles',
          'B1 English level or higher'
        ],
        certificate: {
          available: true,
          earned: true
        }
      }
      
      setLesson(mockLesson)
    } catch (error) {
      toast.error('Failed to load lesson')
    } finally {
      setIsLoading(false)
    }
  }

  const handleEnroll = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      setIsEnrolled(true)
      toast.success('Successfully enrolled in lesson!')
    } catch (error) {
      toast.error('Failed to enroll. Please try again.')
    }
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

  if (!lesson) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Lesson not found</h2>
          <Link to="/lessons" className="text-blue-600 hover:text-blue-700">
            ← Back to Lessons
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center mb-6">
            <Link
              to="/lessons"
              className="inline-flex items-center text-blue-100 hover:text-white mr-4"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back to Lessons
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-4 mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getLevelColor(lesson.level)}`}>
                  {lesson.level}
                </span>
                <span className="text-blue-100">{lesson.category}</span>
                {lesson.isCompleted && (
                  <div className="flex items-center text-green-300">
                    <CheckCircle className="w-5 h-5 mr-1" />
                    Completed
                  </div>
                )}
              </div>

              <h1 className="text-4xl font-bold mb-4">{lesson.title}</h1>
              
              <p className="text-xl text-blue-100 mb-6">
                {lesson.description}
              </p>

              <div className="flex items-center space-x-6 text-blue-100">
                <div className="flex items-center">
                  <Clock className="w-5 h-5 mr-2" />
                  {lesson.duration} minutes
                </div>
                <div className="flex items-center">
                  <Users className="w-5 h-5 mr-2" />
                  {lesson.enrolled.toLocaleString()} enrolled
                </div>
                <div className="flex items-center">
                  <Star className="w-5 h-5 mr-2 text-yellow-400" />
                  {lesson.rating} rating
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="w-10 h-10 text-white" />
                  </div>
                  
                  {lesson.isCompleted ? (
                    <div>
                      <div className="text-2xl font-bold text-green-300 mb-2">Completed!</div>
                      <div className="text-blue-100 mb-4">You've mastered this lesson</div>
                      {lesson.certificate.earned && (
                        <button className="w-full bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                          <Award className="w-4 h-4 inline mr-2" />
                          View Certificate
                        </button>
                      )}
                    </div>
                  ) : (
                    <div>
                      <div className="text-2xl font-bold mb-2">
                        {lesson.progress}% Complete
                      </div>
                      <div className="text-blue-100 mb-4">Keep going!</div>
                      <button className="w-full bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors font-medium">
                        <PlayCircle className="w-4 h-4 inline mr-2" />
                        Continue Learning
                      </button>
                    </div>
                  )}
                </div>

                <div className="border-t border-white border-opacity-20 pt-4">
                  <div className="text-sm text-blue-100">
                    <div className="flex items-center mb-2">
                      <User className="w-4 h-4 mr-2" />
                      <span>Instructor: {lesson.instructor.name}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span>Last updated: 2 days ago</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Learning Objectives */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Target className="w-5 h-5 mr-2 text-blue-600" />
                Learning Objectives
              </h2>
              <ul className="space-y-2">
                {lesson.learningObjectives.map((objective, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{objective}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Lesson Modules */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Lesson Content</h2>
              <div className="space-y-4">
                {lesson.modules.map((module, index) => (
                  <div
                    key={module.id}
                    className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                      currentModule === index
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setCurrentModule(index)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          module.isCompleted
                            ? 'bg-green-100 text-green-600'
                            : module.isLocked
                            ? 'bg-gray-100 text-gray-400'
                            : 'bg-blue-100 text-blue-600'
                        }`}>
                          {module.isCompleted ? (
                            <CheckCircle className="w-5 h-5" />
                          ) : module.isLocked ? (
                            <BookOpen className="w-5 h-5" />
                          ) : (
                            <PlayCircle className="w-5 h-5" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900">{module.title}</h3>
                          <p className="text-sm text-gray-600">{module.description}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-500">{module.duration} min</div>
                        <div className="text-xs text-gray-400 capitalize">{module.type}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Requirements */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Requirements</h2>
              <ul className="space-y-2">
                {lesson.requirements.map((requirement, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    {requirement}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Instructor */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Instructor</h3>
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {lesson.instructor.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">{lesson.instructor.name}</h4>
                  <p className="text-sm text-gray-600">{lesson.instructor.title}</p>
                </div>
              </div>
              <p className="text-sm text-gray-600">{lesson.instructor.bio}</p>
            </div>

            {/* Progress */}
            {!lesson.isCompleted && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Your Progress</h3>
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Overall Progress</span>
                    <span>{lesson.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${lesson.progress}%` }}
                    />
                  </div>
                </div>
                <div className="text-sm text-gray-600">
                  <div className="flex justify-between mb-1">
                    <span>Modules Completed</span>
                    <span>{lesson.modules.filter(m => m.isCompleted).length}/{lesson.modules.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Time Spent</span>
                    <span>32 min</span>
                  </div>
                </div>
              </div>
            )}

            {/* Certificate */}
            {lesson.certificate.earned && (
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-6">
                <div className="text-center">
                  <Award className="w-12 h-12 text-green-600 mx-auto mb-3" />
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Certificate Earned!</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    You've successfully completed this lesson
                  </p>
                  <button className="w-full bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                    Download Certificate
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default LessonDetailPage
