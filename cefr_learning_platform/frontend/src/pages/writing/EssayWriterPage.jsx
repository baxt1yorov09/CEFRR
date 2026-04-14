import React, { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Edit3, Save, Send, Clock, Target, Award, FileText, ArrowLeft, RotateCcw, CheckCircle, AlertCircle } from 'lucide-react'
import { toast } from 'react-hot-toast'

const EssayWriterPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const [essay, setEssay] = useState(null)
  const [content, setContent] = useState('')
  const [wordCount, setWordCount] = useState(0)
  const [startTime, setStartTime] = useState(null)
  const [writingTime, setWritingTime] = useState(0)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [showPrompt, setShowPrompt] = useState(true)
  const [autoSave, setAutoSave] = useState(true)
  const [lastSaved, setLastSaved] = useState(null)
  const textareaRef = useRef(null)

  useEffect(() => {
    if (id && id !== 'compose') {
      loadEssay(id)
    } else {
      // Create new essay
      const newEssay = {
        id: 'new',
        title: 'Free Writing Practice',
        type: 'Creative',
        prompt: 'Write about anything you want. This is your space to practice writing freely without constraints.',
        wordLimit: 500,
        timeLimit: 30,
        level: 'B1'
      }
      setEssay(newEssay)
      setStartTime(Date.now())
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
    // Auto-save functionality
    if (autoSave && content && !isSubmitted) {
      const timer = setTimeout(() => {
        saveDraft()
      }, 30000) // Auto-save every 30 seconds
      return () => clearTimeout(timer)
    }
  }, [content, autoSave, isSubmitted])

  useEffect(() => {
    // Update word count
    const words = content.trim().split(/\s+/).filter(word => word.length > 0).length
    setWordCount(words)
  }, [content])

  const loadEssay = async (essayId) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      
      const mockEssay = {
        id: essayId,
        title: 'Argumentative Essay: Climate Change',
        type: 'Essay',
        prompt: 'Climate change is one of the most pressing issues of our time. Write an argumentative essay discussing the causes of climate change and propose solutions that individuals and governments can implement.',
        wordLimit: 500,
        timeLimit: 45,
        level: 'B2',
        minWords: 400,
        maxWords: 600
      }
      
      setEssay(mockEssay)
      setStartTime(Date.now())
    } catch (error) {
      toast.error('Failed to load essay')
    }
  }

  const saveDraft = async () => {
    try {
      // Simulate saving draft
      await new Promise(resolve => setTimeout(resolve, 500))
      setLastSaved(new Date())
      toast.success('Draft saved')
    } catch (error) {
      toast.error('Failed to save draft')
    }
  }

  const submitEssay = async () => {
    if (wordCount < (essay?.minWords || 100)) {
      toast.error(`Essay must be at least ${essay?.minWords || 100} words`)
      return
    }

    setIsAnalyzing(true)
    
    try {
      // Simulate AI analysis
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      const mockFeedback = {
        overallScore: 82,
        wordCount: wordCount,
        timeSpent: writingTime,
        categories: {
          grammar: {
            score: 85,
            issues: [
              { type: 'grammar', text: 'Consider using "affect" instead of "effect" in paragraph 2', severity: 'minor' },
              { type: 'punctuation', text: 'Missing comma after introductory phrase', severity: 'minor' }
            ]
          },
          vocabulary: {
            score: 78,
            suggestions: [
              'Consider using more sophisticated vocabulary for academic tone',
              'Good variety of transition words',
              'Some repetitive phrases could be varied'
            ]
          },
          structure: {
            score: 88,
            analysis: 'Clear introduction with thesis statement, well-organized body paragraphs, and effective conclusion'
          },
          coherence: {
            score: 80,
            analysis: 'Good flow between paragraphs, strong topic sentences, logical progression of ideas'
          }
        },
        strengths: [
          'Clear thesis statement and argument structure',
          'Good use of evidence and examples',
          'Effective transitions between paragraphs',
          'Strong conclusion that summarizes key points'
        ],
        improvements: [
          'Vary sentence structure for better flow',
          'Use more academic vocabulary',
          'Check for subject-verb agreement in some sentences',
          'Consider adding counterarguments for stronger persuasive effect'
        ]
      }
      
      setFeedback(mockFeedback)
      setIsSubmitted(true)
      toast.success('Essay submitted and analyzed!')
    } catch (error) {
      toast.error('Failed to submit essay')
    } finally {
      setIsAnalyzing(false)
    }
  }

  const resetEssay = () => {
    setContent('')
    setWordCount(0)
    setWritingTime(0)
    setIsSubmitted(false)
    setFeedback(null)
    setStartTime(Date.now())
    setLastSaved(null)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-600'
    if (score >= 80) return 'text-blue-600'
    if (score >= 70) return 'text-yellow-600'
    return 'text-red-600'
  }

  if (!essay) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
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
                <h2 className="text-lg font-semibold text-gray-900">{essay.title}</h2>
                <p className="text-sm text-gray-600">{essay.type} • {essay.level}</p>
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
              <span>Progress: {wordCount}/{essay.wordLimit} words</span>
              <span>{Math.round((wordCount / essay.wordLimit) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${
                  wordCount >= essay.wordLimit ? 'bg-green-500' : 'bg-blue-600'
                }`}
                style={{ width: `${Math.min((wordCount / essay.wordLimit) * 100, 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Writing Area */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm p-6">
              {/* Prompt */}
              {showPrompt && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-blue-900">Writing Prompt</h3>
                    <button
                      onClick={() => setShowPrompt(false)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      ×
                    </button>
                  </div>
                  <p className="text-blue-800">{essay.prompt}</p>
                  <div className="mt-3 text-sm text-blue-600">
                    Target: {essay.wordLimit} words • Time limit: {essay.timeLimit} minutes
                    {essay.minWords && ` • Minimum: ${essay.minWords} words`}
                  </div>
                </div>
              )}

              {/* Text Editor */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-900">Your Essay</h3>
                  <div className="flex items-center space-x-2">
                    <label className="flex items-center text-sm text-gray-600">
                      <input
                        type="checkbox"
                        checked={autoSave}
                        onChange={(e) => setAutoSave(e.target.checked)}
                        className="mr-2"
                      />
                      Auto-save
                    </label>
                    <button
                      onClick={saveDraft}
                      className="text-sm text-blue-600 hover:text-blue-800"
                    >
                      Save Draft
                    </button>
                  </div>
                </div>

                <textarea
                  ref={textareaRef}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Start writing your essay here..."
                  className="w-full h-96 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  disabled={isSubmitted}
                />

                <div className="flex justify-between items-center">
                  <div className="text-sm text-gray-600">
                    {wordCount} words • {content.length} characters
                  </div>
                  <div className="flex space-x-3">
                    <button
                      onClick={resetEssay}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                    >
                      <RotateCcw className="w-4 h-4 inline mr-2" />
                      Reset
                    </button>
                    <button
                      onClick={submitEssay}
                      disabled={isSubmitted || isAnalyzing || wordCount < (essay?.minWords || 100)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isAnalyzing ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Analyzing...
                        </div>
                      ) : (
                        <>
                          <Send className="w-4 h-4 inline mr-2" />
                          Submit Essay
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Writing Tips */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Writing Tips</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Start with a clear thesis statement
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Use transition words between paragraphs
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Support arguments with specific examples
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  End with a strong conclusion
                </li>
                <li className="flex items-start">
                  <AlertCircle className="w-4 h-4 text-yellow-500 mr-2 mt-0.5 flex-shrink-0" />
                  Proofread for grammar and spelling
                </li>
              </ul>
            </div>

            {/* Word Count Goal */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Word Count Goal</h3>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {wordCount}
                </div>
                <div className="text-sm text-gray-600 mb-4">
                  of {essay.wordLimit} words
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full transition-all duration-300 ${
                      wordCount >= essay.wordLimit ? 'bg-green-500' : 'bg-blue-600'
                    }`}
                    style={{ width: `${Math.min((wordCount / essay.wordLimit) * 100, 100)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Feedback Results */}
            {feedback && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Analysis Results</h3>
                
                <div className="text-center mb-6">
                  <div className={`text-4xl font-bold ${getScoreColor(feedback.overallScore)} mb-2`}>
                    {feedback.overallScore}%
                  </div>
                  <div className="text-sm text-gray-600">Overall Score</div>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Grammar</span>
                      <span className="font-medium">{feedback.categories.grammar.score}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{ width: `${feedback.categories.grammar.score}%` }}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Vocabulary</span>
                      <span className="font-medium">{feedback.categories.vocabulary.score}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${feedback.categories.vocabulary.score}%` }}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Structure</span>
                      <span className="font-medium">{feedback.categories.structure.score}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-purple-500 h-2 rounded-full"
                        style={{ width: `${feedback.categories.structure.score}%` }}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Coherence</span>
                      <span className="font-medium">{feedback.categories.coherence.score}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-orange-500 h-2 rounded-full"
                        style={{ width: `${feedback.categories.coherence.score}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t">
                  <h4 className="font-medium text-gray-900 mb-2">Strengths</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    {feedback.strengths.map((strength, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="w-3 h-3 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        {strength}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4">
                  <h4 className="font-medium text-gray-900 mb-2">Areas for Improvement</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    {feedback.improvements.map((improvement, index) => (
                      <li key={index} className="flex items-start">
                        <AlertCircle className="w-3 h-3 text-yellow-500 mr-2 mt-0.5 flex-shrink-0" />
                        {improvement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default EssayWriterPage
