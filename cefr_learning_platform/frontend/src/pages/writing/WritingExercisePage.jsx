import React, { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Edit3, Save, Send, Clock, Target, Award, FileText, ArrowLeft, RotateCcw, CheckCircle, AlertCircle } from 'lucide-react'
import { toast } from 'react-hot-toast'

const WritingExercisePage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const [exercise, setExercise] = useState(null)
  const [content, setContent] = useState('')
  const [wordCount, setWordCount] = useState(0)
  const [startTime, setStartTime] = useState(null)
  const [writingTime, setWritingTime] = useState(0)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [autoSave, setAutoSave] = useState(true)
  const [lastSaved, setLastSaved] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [showPrompt, setShowPrompt] = useState(true)
  const textareaRef = useRef(null)

  useEffect(() => {
    if (id) {
      loadExercise(id)
    }
  }, [id])

  useEffect(() => {
    let interval
    if (startTime && !isSubmitted) {
      interval = setInterval(() => {
        setWritingTime(Math.floor((Date.now() - startTime) / 1000))
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [startTime, isSubmitted])

  useEffect(() => {
    const words = content.trim().split(/\s+/).filter(word => word.length > 0).length
    setWordCount(words)
    
    // Auto-save functionality
    if (autoSave && content && !isSubmitted) {
      const saveTimer = setTimeout(() => {
        saveDraft()
      }, 2000) // Save after 2 seconds of inactivity
      return () => clearTimeout(saveTimer)
    }
  }, [content, autoSave, isSubmitted])

  const loadExercise = async (exerciseId) => {
    setIsLoading(true)
    try {
      const token = localStorage.getItem('access_token')
      const headers = {
        'Content-Type': 'application/json'
      }
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`
      }

      const response = await fetch(`/api/v1/writing/prompts/${exerciseId}/`, {
        headers
      })

      if (response.ok) {
        const data = await response.json()
        setExercise(data)
        setStartTime(Date.now())
      } else {
        // Fallback to mock data if API fails
        const mockExercise = {
          id: exerciseId,
          title: 'Writing Exercise',
          description: 'Practice your writing skills',
          prompt: 'Write about the given topic...',
          instructions: 'Follow the instructions carefully',
          min_words: 150,
          max_words: 300,
          time_limit_minutes: 30,
          level: 'B1',
          type: 'essay'
        }
        setExercise(mockExercise)
        setStartTime(Date.now())
      }
    } catch (error) {
      console.error('Error loading exercise:', error)
      toast.error('Failed to load exercise')
      // Fallback to mock data
      const mockExercise = {
        id: exerciseId,
        title: 'Writing Exercise',
        description: 'Practice your writing skills',
        prompt: 'Write about the given topic...',
        instructions: 'Follow the instructions carefully',
        min_words: 150,
        max_words: 300,
        time_limit_minutes: 30,
        level: 'B1',
        type: 'essay'
      }
      setExercise(mockExercise)
      setStartTime(Date.now())
    } finally {
      setIsLoading(false)
    }
  }

  const saveDraft = () => {
    setLastSaved(Date.now())
    // Here you would save to backend/localStorage
    console.log('Draft saved')
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleSubmit = async () => {
    if (wordCount < (exercise?.min_words || 100)) {
      toast.error(`Please write at least ${exercise?.min_words || 100} words`)
      return
    }

    setIsAnalyzing(true)
    
    try {
      // Simulate AI analysis
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const mockFeedback = {
        score: Math.floor(Math.random() * 20) + 80, // 80-99
        grammar: Math.floor(Math.random() * 20) + 80,
        vocabulary: Math.floor(Math.random() * 20) + 80,
        coherence: Math.floor(Math.random() * 20) + 80,
        task_achievement: Math.floor(Math.random() * 20) + 80,
        suggestions: [
          'Great use of vocabulary!',
          'Consider varying your sentence structure.',
          'Your arguments are well-organized.',
          'Try to use more complex sentences.'
        ],
        strengths: [
          'Clear topic sentences',
          'Good use of examples',
          'Strong conclusion'
        ],
        improvements: [
          'Check for subject-verb agreement',
          'Use more transition words',
          'Vary your vocabulary'
        ]
      }
      
      setFeedback(mockFeedback)
      setIsSubmitted(true)
      toast.success('Your writing has been analyzed!')
      
    } catch (error) {
      console.error('Error analyzing writing:', error)
      toast.error('Failed to analyze your writing')
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleReset = () => {
    setContent('')
    setWordCount(0)
    setWritingTime(0)
    setIsSubmitted(false)
    setFeedback(null)
    setStartTime(Date.now())
    setLastSaved(null)
    if (textareaRef.current) {
      textareaRef.current.focus()
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!exercise) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Exercise Not Found</h2>
          <p className="text-gray-600 mb-4">The writing exercise you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/writing')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Back to Writing
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/writing')}
                className="flex items-center text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="w-4 h-4 mr-1" />
                Back to Writing
              </button>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">{exercise.title}</h2>
                <p className="text-sm text-gray-600">{exercise.level} • {exercise.type}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                <Clock className="w-4 h-4 inline mr-1" />
                {formatTime(writingTime)}
              </div>
              <div className="text-sm text-gray-600">
                <FileText className="w-4 h-4 inline mr-1" />
                {wordCount} words
              </div>
              {lastSaved && (
                <div className="text-sm text-green-600">
                  Saved {formatTime(Math.floor((Date.now() - lastSaved) / 1000))} ago
                </div>
              )}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Progress: {wordCount}/{exercise.max_words || 300} words</span>
              <span>{Math.round((wordCount / (exercise.max_words || 300)) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${
                  wordCount >= (exercise.max_words || 300) ? 'bg-green-500' : 'bg-blue-600'
                }`}
                style={{ width: `${Math.min((wordCount / (exercise.max_words || 300)) * 100, 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Prompt and Writing */}
          <div className="lg:col-span-2 space-y-6">
            {/* Exercise Prompt */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Exercise Prompt</h3>
                <button
                  onClick={() => setShowPrompt(!showPrompt)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  {showPrompt ? 'Hide' : 'Show'}
                </button>
              </div>
              
              <div className={`space-y-4 ${showPrompt ? '' : 'hidden'}`}>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Topic:</h4>
                  <p className="text-gray-700">{exercise.title}</p>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Description:</h4>
                  <p className="text-gray-700">{exercise.description}</p>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Instructions:</h4>
                  <p className="text-gray-700">{exercise.instructions || exercise.prompt}</p>
                </div>
                
                <div className="flex items-center space-x-6 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Target className="w-4 h-4 mr-1" />
                    Min: {exercise.min_words || 100} words
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    Time: {exercise.time_limit_minutes || 30} min
                  </div>
                  <div className="flex items-center">
                    <Award className="w-4 h-4 mr-1" />
                    Level: {exercise.level}
                  </div>
                </div>
              </div>
            </div>

            {/* Writing Area */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Your Writing</h3>
                <div className="flex items-center space-x-2">
                  <label className="flex items-center text-sm text-gray-600">
                    <input
                      type="checkbox"
                      checked={autoSave}
                      onChange={(e) => setAutoSave(e.target.checked)}
                      className="mr-1"
                    />
                    Auto-save
                  </label>
                  <button
                    onClick={handleReset}
                    className="text-gray-500 hover:text-gray-700"
                    title="Reset writing"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <textarea
                ref={textareaRef}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Start writing here..."
                className="w-full h-96 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                disabled={isSubmitted}
              />
              
              <div className="flex items-center justify-between mt-4">
                <div className="text-sm text-gray-600">
                  {wordCount < (exercise.min_words || 100) && (
                    <span className="text-orange-600">
                      Minimum {exercise.min_words || 100} words required
                    </span>
                  )}
                  {wordCount >= (exercise.min_words || 100) && wordCount <= (exercise.max_words || 300) && (
                    <span className="text-green-600">
                      Word count looks good!
                    </span>
                  )}
                  {wordCount > (exercise.max_words || 300) && (
                    <span className="text-red-600">
                      Exceeded maximum word limit
                    </span>
                  )}
                </div>
                
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitted || isAnalyzing || wordCount < (exercise.min_words || 100)}
                  className="inline-flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {isAnalyzing ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Submit for Analysis
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Feedback */}
          <div className="space-y-6">
            {feedback && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Feedback</h3>
                
                {/* Overall Score */}
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-blue-600 mb-2">
                    {feedback.score}/100
                  </div>
                  <div className="text-gray-600">Overall Score</div>
                </div>
                
                {/* Score Breakdown */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Grammar</span>
                    <div className="flex items-center">
                      <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                        <div
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: `${feedback.grammar}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{feedback.grammar}%</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Vocabulary</span>
                    <div className="flex items-center">
                      <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: `${feedback.vocabulary}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{feedback.vocabulary}%</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Coherence</span>
                    <div className="flex items-center">
                      <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                        <div
                          className="bg-purple-500 h-2 rounded-full"
                          style={{ width: `${feedback.coherence}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{feedback.coherence}%</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Task Achievement</span>
                    <div className="flex items-center">
                      <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                        <div
                          className="bg-orange-500 h-2 rounded-full"
                          style={{ width: `${feedback.task_achievement}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{feedback.task_achievement}%</span>
                    </div>
                  </div>
                </div>
                
                {/* Suggestions */}
                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-2">Suggestions</h4>
                  <ul className="space-y-1">
                    {feedback.suggestions.map((suggestion, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-start">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-1 mt-0.5 flex-shrink-0" />
                        {suggestion}
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Strengths */}
                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-2">Strengths</h4>
                  <ul className="space-y-1">
                    {feedback.strengths.map((strength, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-start">
                        <Award className="w-4 h-4 text-blue-500 mr-1 mt-0.5 flex-shrink-0" />
                        {strength}
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Areas for Improvement */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Areas for Improvement</h4>
                  <ul className="space-y-1">
                    {feedback.improvements.map((improvement, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-start">
                        <AlertCircle className="w-4 h-4 text-orange-500 mr-1 mt-0.5 flex-shrink-0" />
                        {improvement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
            
            {/* Tips Card */}
            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-3">Writing Tips</h3>
              <ul className="space-y-2 text-sm text-blue-800">
                <li>• Start with a clear topic sentence</li>
                <li>• Use specific examples and details</li>
                <li>• Vary your sentence structure</li>
                <li>• Check your grammar and spelling</li>
                <li>• Stay within the word limit</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WritingExercisePage
