import React, { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { PlayCircle, Clock, ArrowLeft, Target, Award, CheckCircle, AlertCircle, SkipForward, RotateCcw, Volume2 } from 'lucide-react'
import { toast } from 'react-hot-toast'

const TestTakingPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const [test, setTest] = useState(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [timeLeft, setTimeLeft] = useState(0)
  const [isStarted, setIsStarted] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [testResults, setTestResults] = useState(null)
  const [startTime, setStartTime] = useState(null)
  
  const progressBarRef = useRef(null)

  useEffect(() => {
    fetchTest()
  }, [id])

  useEffect(() => {
    let interval
    if (isStarted && timeLeft > 0 && !isSubmitted) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleSubmit()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isStarted, timeLeft, isSubmitted])

  const fetchTest = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockTest = {
        id: parseInt(id) || 1,
        title: 'B1 Level Assessment',
        description: 'Comprehensive test covering grammar, vocabulary, reading, and listening skills for B1 level.',
        level: 'B1',
        category: 'Comprehensive',
        duration: 60,
        passingScore: 70,
        questions: [
          {
            id: 1,
            type: 'grammar',
            question: 'Choose the correct form: "She ___ to London last year."',
            options: ['go', 'went', 'gone', 'going'],
            correct: 1,
            explanation: 'The past tense of "go" is "went" when talking about a completed action in the past.'
          },
          {
            id: 2,
            type: 'vocabulary',
            question: 'What does "ubiquitous" mean?',
            options: ['Rare', 'Everywhere', 'Expensive', 'Ancient'],
            correct: 1,
            explanation: '"Ubiquitous" means present, appearing, or found everywhere.'
          },
          {
            id: 3,
            type: 'reading',
            question: 'Read the passage: "The meticulous scientist carefully recorded every observation." What does "meticulous" mean?',
            passage: 'The meticulous scientist carefully recorded every observation in her notebook, ensuring that no detail was overlooked in her research.',
            options: ['Careless', 'Very careful', 'Fast', 'Lazy'],
            correct: 1,
            explanation: '"Meticulous" means showing great attention to detail; very careful and precise.'
          },
          {
            id: 4,
            type: 'listening',
            question: 'Listen to the audio and answer: What time does the meeting start?',
            audioUrl: '/audio/test/meeting-time.mp3',
            transcript: 'The meeting will start at 3 PM sharp. Please be on time.',
            options: ['2 PM', '3 PM', '4 PM', '5 PM'],
            correct: 1,
            explanation: 'The speaker clearly states that the meeting starts at 3 PM.'
          },
          {
            id: 5,
            type: 'writing',
            question: 'Choose the correct sentence:',
            options: [
              'I have been studying English for three years.',
              'I am study English for three years.',
              'I studying English for three years.',
              'I has been studying English for three years.'
            ],
            correct: 0,
            explanation: 'The present perfect continuous tense "have been studying" is used for an action that started in the past and continues to the present.'
          }
        ]
      }
      
      setTest(mockTest)
      setTimeLeft(mockTest.duration * 60) // Convert minutes to seconds
    } catch (error) {
      toast.error('Failed to load test')
    } finally {
      setIsLoading(false)
    }
  }

  const startTest = () => {
    setIsStarted(true)
    setStartTime(Date.now())
    toast.success('Test started! Good luck!')
  }

  const selectAnswer = (questionId, answerIndex) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }))
  }

  const nextQuestion = () => {
    if (currentQuestion < test.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmit = async () => {
    setIsSubmitted(true)
    setIsLoading(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Calculate results
      let correct = 0
      let categoryScores = {
        grammar: { correct: 0, total: 0 },
        vocabulary: { correct: 0, total: 0 },
        reading: { correct: 0, total: 0 },
        listening: { correct: 0, total: 0 },
        writing: { correct: 0, total: 0 }
      }
      
      test.questions.forEach((question) => {
        if (answers[question.id] === question.correct) {
          correct++
          categoryScores[question.type].correct++
        }
        categoryScores[question.type].total++
      })
      
      const percentage = Math.round((correct / test.questions.length) * 100)
      const timeSpent = startTime ? Math.floor((Date.now() - startTime) / 1000) : 0
      const passed = percentage >= test.passingScore
      
      const results = {
        score: percentage,
        correct,
        total: test.questions.length,
        passed,
        timeSpent,
        categoryScores,
        answers,
        questions: test.questions
      }
      
      setTestResults(results)
      setShowResults(true)
      
      if (passed) {
        toast.success(`Congratulations! You passed with ${percentage}%`)
      } else {
        toast.info(`You scored ${percentage}%. Keep practicing to improve!`)
      }
      
    } catch (error) {
      toast.error('Failed to submit test')
    } finally {
      setIsLoading(false)
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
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

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-600'
    if (score >= 80) return 'text-blue-600'
    if (score >= 70) return 'text-yellow-600'
    return 'text-red-600'
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!test) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Test not found</h2>
          <button
            onClick={() => navigate('/tests')}
            className="text-blue-600 hover:text-blue-700"
          >
            ← Back to Tests
          </button>
        </div>
      </div>
    )
  }

  const currentQ = test.questions[currentQuestion]
  const progress = ((currentQuestion + 1) / test.questions.length) * 100

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/tests')}
                className="flex items-center text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="w-4 h-4 mr-1" />
                Back to Tests
              </button>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(test.level)}`}>
                  {test.level}
                </span>
                <span className="text-sm text-gray-500">{test.category}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className={`flex items-center text-sm ${
                timeLeft < 300 ? 'text-red-600' : 'text-gray-600'
              }`}>
                <Clock className="w-4 h-4 mr-1" />
                {formatTime(timeLeft)}
              </div>
              <div className="text-sm text-gray-600">
                Question {currentQuestion + 1} of {test.questions.length}
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!isStarted ? (
          /* Test Introduction */
          <div className="bg-white rounded-xl shadow-sm p-8">
            <div className="text-center space-y-6">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <Target className="w-10 h-10 text-blue-600" />
              </div>
              
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                  {test.title}
                </h1>
                <p className="text-lg text-gray-600 mb-6">
                  {test.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                <div className="text-center p-6 bg-blue-50 rounded-lg">
                  <div className="text-3xl font-bold text-blue-600 mb-2">{test.questions.length}</div>
                  <div className="text-sm font-medium text-gray-900">Questions</div>
                </div>
                <div className="text-center p-6 bg-green-50 rounded-lg">
                  <div className="text-3xl font-bold text-green-600 mb-2">{test.duration}</div>
                  <div className="text-sm font-medium text-gray-900">Minutes</div>
                </div>
                <div className="text-center p-6 bg-yellow-50 rounded-lg">
                  <div className="text-3xl font-bold text-yellow-600 mb-2">{test.passingScore}%</div>
                  <div className="text-sm font-medium text-gray-900">Passing Score</div>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 max-w-2xl mx-auto">
                <h3 className="text-sm font-medium text-yellow-800 mb-2">
                  Before you start
                </h3>
                <div className="text-sm text-yellow-700 space-y-1">
                  <div>• Find a quiet place where you won't be disturbed</div>
                  <div>• Make sure you have stable internet connection</div>
                  <div>• Read each question carefully before answering</div>
                  <div>• You cannot pause the test once started</div>
                  <div>• You have {test.duration} minutes to complete</div>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={startTest}
                  className="w-full md:w-auto px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                >
                  Start Test
                </button>
                <button
                  onClick={() => navigate('/tests')}
                  className="w-full md:w-auto px-8 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        ) : !isSubmitted ? (
          /* Test Questions */
          <div className="bg-white rounded-xl shadow-sm p-8">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                  {currentQ.type.charAt(0).toUpperCase() + currentQ.type.slice(1)}
                </span>
                <span className="text-sm text-gray-500">
                  Question {currentQuestion + 1} of {test.questions.length}
                </span>
              </div>
              
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                {currentQ.question}
              </h2>

              {/* Passage for reading questions */}
              {currentQ.passage && (
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <p className="text-gray-700 italic">{currentQ.passage}</p>
                </div>
              )}

              {/* Audio for listening questions */}
              {currentQ.audioUrl && (
                <div className="bg-blue-50 rounded-lg p-4 mb-6">
                  <div className="flex items-center space-x-4">
                    <button className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700">
                      <Volume2 className="w-4 h-4" />
                    </button>
                    <div>
                      <p className="text-sm text-blue-800 font-medium">Audio Player</p>
                      <p className="text-xs text-blue-600">Click to play the audio</p>
                    </div>
                  </div>
                  <div className="text-xs text-blue-600 mt-2 italic">
                    Transcript: {currentQ.transcript}
                  </div>
                </div>
              )}

              {/* Answer Options */}
              <div className="space-y-4">
                {currentQ.options.map((option, index) => (
                  <label
                    key={index}
                    className={`block p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                      answers[currentQ.id] === index
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${currentQ.id}`}
                      value={index}
                      checked={answers[currentQ.id] === index}
                      onChange={() => selectAnswer(currentQ.id, index)}
                      className="sr-only"
                    />
                    <div className="flex items-center">
                      <div className={`w-5 h-5 rounded-full border-2 mr-3 ${
                        answers[currentQ.id] === index
                          ? 'border-blue-500 bg-blue-500'
                          : 'border-gray-300'
                      }`}>
                        {answers[currentQ.id] === index && (
                          <div className="w-full h-full rounded-full bg-white scale-50" />
                        )}
                      </div>
                      <span className="text-gray-900">{option}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between">
              <button
                onClick={previousQuestion}
                disabled={currentQuestion === 0}
                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              
              <div className="flex space-x-3">
                {currentQuestion === test.questions.length - 1 ? (
                  <button
                    onClick={handleSubmit}
                    disabled={Object.keys(answers).length < test.questions.length}
                    className="inline-flex items-center px-6 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Submit Test
                  </button>
                ) : (
                  <button
                    onClick={nextQuestion}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                  >
                    Next
                    <SkipForward className="w-4 h-4 ml-1" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Results */
          <div className="bg-white rounded-xl shadow-sm p-8">
            {showResults && testResults && (
              <div className="text-center space-y-6">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <Award className="w-10 h-10 text-green-600" />
                </div>
                
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    {testResults.passed ? 'Congratulations!' : 'Test Completed'}
                  </h2>
                  <p className="text-lg text-gray-600">
                    Your score: <span className={`font-bold ${getScoreColor(testResults.score)}`}>{testResults.score}%</span>
                  {testResults.passed && (
                    <span className="text-green-600 ml-2">• You passed!</span>
                  )}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                  <div className="text-center p-6 bg-blue-50 rounded-lg">
                    <div className="text-3xl font-bold text-blue-600 mb-2">
                      {testResults.correct}/{testResults.total}
                    </div>
                    <div className="text-sm font-medium text-gray-900">Correct Answers</div>
                  </div>
                  <div className="text-center p-6 bg-green-50 rounded-lg">
                    <div className="text-3xl font-bold text-green-600 mb-2">
                      {formatTime(testResults.timeSpent)}
                    </div>
                    <div className="text-sm font-medium text-gray-900">Time Spent</div>
                  </div>
                  <div className="text-center p-6 bg-purple-50 rounded-lg">
                    <div className="text-3xl font-bold text-purple-600 mb-2">
                      {test.passingScore}%
                    </div>
                    <div className="text-sm font-medium text-gray-900">Passing Score</div>
                  </div>
                </div>

                {/* Category Scores */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance by Category</h3>
                  <div className="space-y-3">
                    {Object.entries(testResults.categoryScores).map(([category, scores]) => (
                      <div key={category}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-medium text-gray-900 capitalize">{category}</span>
                          <span className="text-gray-600">
                            {scores.correct}/{scores.total} ({Math.round((scores.correct / scores.total) * 100)}%)
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${(scores.correct / scores.total) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-center space-x-4">
                  <button
                    onClick={() => navigate('/tests')}
                    className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Back to Tests
                  </button>
                  {testResults.passed && (
                    <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                      Download Certificate
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default TestTakingPage
