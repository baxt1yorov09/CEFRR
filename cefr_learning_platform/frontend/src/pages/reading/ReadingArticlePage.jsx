import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { BookOpen, Clock, ArrowLeft, Eye, Target, Award, CheckCircle, Bookmark, Volume2, RotateCcw } from 'lucide-react'
import { toast } from 'react-hot-toast'

const ReadingArticlePage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const [article, setArticle] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [readingStartTime, setReadingStartTime] = useState(null)
  const [readingTime, setReadingTime] = useState(0)
  const [showComprehension, setShowComprehension] = useState(false)
  const [comprehensionAnswers, setComprehensionAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)
  const [comprehensionScore, setComprehensionScore] = useState(0)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [fontSize, setFontSize] = useState('base')

  useEffect(() => {
    fetchArticle()
  }, [id])

  useEffect(() => {
    let interval
    if (readingStartTime && !showComprehension) {
      interval = setInterval(() => {
        setReadingTime(Math.floor((Date.now() - readingStartTime) / 1000))
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [readingStartTime, showComprehension])

  const fetchArticle = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockArticle = {
        id: parseInt(id),
        title: 'The Future of Artificial Intelligence',
        content: `
          <h2>Introduction</h2>
          <p>Artificial Intelligence (AI) has rapidly evolved from a theoretical concept to a practical technology that is transforming industries worldwide. From healthcare to finance, education to transportation, AI is reshaping how we work, live, and interact with the world around us.</p>
          
          <h2>The Current State of AI</h2>
          <p>Today's AI systems can perform tasks that once required human intelligence. Machine learning algorithms can analyze vast amounts of data, identify patterns, and make predictions with remarkable accuracy. Natural language processing enables computers to understand and generate human language, while computer vision allows machines to interpret visual information.</p>
          
          <p>Companies like Google, Microsoft, and OpenAI have developed sophisticated AI models that can write essays, create art, and even engage in meaningful conversations. These advancements have opened up new possibilities for businesses and individuals alike.</p>
          
          <h2>Impact on Industries</h2>
          <p>In healthcare, AI is helping doctors diagnose diseases earlier and more accurately. Machine learning algorithms can analyze medical images, detect anomalies, and suggest treatment options. In finance, AI-powered systems detect fraud, manage risk, and provide personalized financial advice.</p>
          
          <p>The transportation industry is being revolutionized by autonomous vehicles. Companies like Tesla and Waymo are developing self-driving cars that could reduce accidents and traffic congestion. In education, AI tutors provide personalized learning experiences, adapting to each student's pace and style.</p>
          
          <h2>Challenges and Concerns</h2>
          <p>Despite its promise, AI also presents significant challenges. There are concerns about job displacement as automation replaces certain roles. Privacy issues arise as AI systems collect and analyze vast amounts of personal data. Algorithmic bias could perpetuate and amplify existing inequalities.</p>
          
          <p>Questions about AI safety and control become more pressing as systems become more powerful. How do we ensure that AI systems align with human values? How do we prevent misuse of AI technology? These are complex questions that require careful consideration.</p>
          
          <h2>The Future Outlook</h2>
          <p>The future of AI holds both exciting possibilities and important responsibilities. As AI technology continues to advance, we must focus on developing systems that are not only intelligent but also ethical, transparent, and beneficial to humanity.</p>
          
          <p>Collaboration between technologists, policymakers, and the public will be crucial in shaping an AI-powered future that enhances human capabilities while addressing legitimate concerns about safety and fairness.</p>
          
          <h2>Conclusion</h2>
          <p>Artificial Intelligence is no longer science fiction – it's a reality that is already transforming our world. By approaching AI development with wisdom, creativity, and ethical consideration, we can harness its potential to solve some of humanity's biggest challenges while creating a future that benefits everyone.</p>
        `,
        level: 'B2',
        category: 'Technology',
        wordCount: 1250,
        readTime: 8,
        difficulty: 'Advanced',
        author: 'Dr. Sarah Chen',
        publishDate: '2024-01-15',
        tags: ['AI', 'Technology', 'Future', 'Innovation'],
        comprehensionQuestions: [
          {
            id: 1,
            question: 'What is the main topic of this article?',
            options: [
              'The history of computers',
              'The current state and future of Artificial Intelligence',
              'How to become an AI engineer',
              'The problems with modern technology'
            ],
            correct: 1
          },
          {
            id: 2,
            question: 'According to the article, which industry is NOT mentioned as being impacted by AI?',
            options: [
              'Healthcare',
              'Finance',
              'Agriculture',
              'Transportation'
            ],
            correct: 2
          },
          {
            id: 3,
            question: 'What concern about AI does the article mention?',
            options: [
              'AI is too expensive to develop',
              'Job displacement and privacy issues',
              'AI systems are not intelligent enough',
              'AI will replace all human jobs'
            ],
            correct: 1
          },
          {
            id: 4,
            question: 'What does the article suggest is necessary for the future of AI?',
            options: [
              'Faster computers and more data',
              'Collaboration between different groups and ethical consideration',
              'Government regulation and control',
              'More funding from technology companies'
            ],
            correct: 1
          }
        ]
      }
      
      setArticle(mockArticle)
      setReadingStartTime(Date.now())
    } catch (error) {
      toast.error('Failed to load article')
    } finally {
      setIsLoading(false)
    }
  }

  const startComprehensionTest = () => {
    setShowComprehension(true)
    toast.info('Comprehension test started. Good luck!')
  }

  const submitComprehensionTest = () => {
    let correct = 0
    article.comprehensionQuestions.forEach((question) => {
      if (comprehensionAnswers[question.id] === question.correct) {
        correct++
      }
    })
    
    const score = Math.round((correct / article.comprehensionQuestions.length) * 100)
    setComprehensionScore(score)
    setShowResults(true)
    
    toast.success(`Test completed! Your score: ${score}%`)
  }

  const handleAnswerChange = (questionId, answerIndex) => {
    setComprehensionAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }))
  }

  const toggleBookmark = () => {
    setIsBookmarked(!isBookmarked)
    toast(isBookmarked ? 'Article removed from bookmarks' : 'Article bookmarked')
  }

  const adjustFontSize = (size) => {
    setFontSize(size)
  }

  const playTextToSpeech = () => {
    if ('speechSynthesis' in window && article) {
      // Extract text content from HTML
      const tempDiv = document.createElement('div')
      tempDiv.innerHTML = article.content
      const textContent = tempDiv.textContent || tempDiv.innerText || ''
      
      const utterance = new SpeechSynthesisUtterance(textContent)
      utterance.rate = 0.9
      speechSynthesis.speak(utterance)
    } else {
      toast.info('Text-to-speech not supported in your browser')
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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Article not found</h2>
          <button
            onClick={() => navigate('/reading')}
            className="text-blue-600 hover:text-blue-700"
          >
            ← Back to Reading
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/reading')}
                className="flex items-center text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="w-4 h-4 mr-1" />
                Back to Reading
              </button>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(article.level)}`}>
                  {article.level}
                </span>
                <span className="text-sm text-gray-500">{article.category}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                <Clock className="w-4 h-4 inline mr-1" />
                {formatTime(readingTime)}
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={toggleBookmark}
                  className={`p-2 rounded-lg transition-colors ${
                    isBookmarked
                      ? 'bg-yellow-100 text-yellow-600'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Bookmark className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} />
                </button>
                <button
                  onClick={playTextToSpeech}
                  className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
                <select
                  value={fontSize}
                  onChange={(e) => adjustFontSize(e.target.value)}
                  className="px-2 py-1 text-sm border border-gray-300 rounded"
                >
                  <option value="sm">Small</option>
                  <option value="base">Normal</option>
                  <option value="lg">Large</option>
                  <option value="xl">Extra Large</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Article Content */}
      {!showComprehension ? (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-xl shadow-sm p-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {article.title}
              </h1>
              
              <div className="flex items-center justify-between text-sm text-gray-600 mb-6">
                <div>
                  by {article.author} • {new Date(article.publishDate).toLocaleDateString()}
                </div>
                <div className="flex items-center space-x-4">
                  <span>{article.wordCount} words</span>
                  <span>~{article.readTime} min read</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <div
              className={`prose prose-lg max-w-none text-${fontSize} leading-relaxed`}
              dangerouslySetInnerHTML={{ __html: article.content }}
            />

            <div className="mt-12 pt-8 border-t">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  Reading time: {formatTime(readingTime)} • 
                  Estimated: {article.readTime} minutes
                </div>
                <button
                  onClick={startComprehensionTest}
                  className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <Target className="w-4 h-4 mr-2" />
                  Take Comprehension Test
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Comprehension Test */
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-xl shadow-sm p-8">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Comprehension Test
              </h2>
              <p className="text-gray-600">
                Test your understanding of the article you just read.
              </p>
            </div>

            {!showResults ? (
              <div className="space-y-6">
                {article.comprehensionQuestions.map((question, index) => (
                  <div key={question.id} className="border rounded-lg p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">
                      {index + 1}. {question.question}
                    </h3>
                    <div className="space-y-3">
                      {question.options.map((option, optionIndex) => (
                        <label
                          key={optionIndex}
                          className={`flex items-center p-3 border rounded-lg cursor-pointer transition-colors ${
                            comprehensionAnswers[question.id] === optionIndex
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <input
                            type="radio"
                            name={`question-${question.id}`}
                            value={optionIndex}
                            checked={comprehensionAnswers[question.id] === optionIndex}
                            onChange={() => handleAnswerChange(question.id, optionIndex)}
                            className="sr-only"
                          />
                          <div className="flex items-center">
                            <div className={`w-4 h-4 rounded-full border-2 mr-3 ${
                              comprehensionAnswers[question.id] === optionIndex
                                ? 'border-blue-500 bg-blue-500'
                                : 'border-gray-300'
                            }`}>
                              {comprehensionAnswers[question.id] === optionIndex && (
                                <div className="w-full h-full rounded-full bg-white scale-50" />
                              )}
                            </div>
                            <span className="text-gray-900">{option}</span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="flex justify-center">
                  <button
                    onClick={submitComprehensionTest}
                    disabled={Object.keys(comprehensionAnswers).length !== article.comprehensionQuestions.length}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Submit Test
                  </button>
                </div>
              </div>
            ) : (
              /* Test Results */
              <div className="text-center space-y-6">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <Award className="w-10 h-10 text-green-600" />
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Test Completed!
                  </h3>
                  <p className="text-lg text-gray-600">
                    Your score: {comprehensionScore}%
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
                  <div className="text-center p-6 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600 mb-2">
                      {Object.keys(comprehensionAnswers).length}
                    </div>
                    <div className="text-sm font-medium text-gray-900">Questions Answered</div>
                  </div>
                  <div className="text-center p-6 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600 mb-2">
                      {Math.round((comprehensionScore / 100) * article.comprehensionQuestions.length)}
                    </div>
                    <div className="text-sm font-medium text-gray-900">Correct Answers</div>
                  </div>
                  <div className="text-center p-6 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600 mb-2">
                      {formatTime(readingTime)}
                    </div>
                    <div className="text-sm font-medium text-gray-900">Reading Time</div>
                  </div>
                </div>

                <div className="flex justify-center space-x-4">
                  <button
                    onClick={() => {
                      setShowComprehension(false)
                      setShowResults(false)
                      setComprehensionAnswers({})
                    }}
                    className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    <RotateCcw className="w-4 h-4 inline mr-2" />
                    Retake Test
                  </button>
                  <button
                    onClick={() => navigate('/reading')}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Back to Reading
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default ReadingArticlePage
