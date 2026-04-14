import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Brain, CheckCircle, XCircle, ArrowRight, ArrowLeft, Volume2, RefreshCw, Award, Target, Clock } from 'lucide-react'
import { toast } from 'react-hot-toast'

const VocabularyPracticePage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const [userAnswer, setUserAnswer] = useState('')
  const [practiceMode, setPracticeMode] = useState('flashcard') // flashcard, quiz, typing
  const [score, setScore] = useState(0)
  const [correctAnswers, setCorrectAnswers] = useState(0)
  const [incorrectAnswers, setIncorrectAnswers] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [words, setWords] = useState([])
  const [startTime, setStartTime] = useState(Date.now())
  const [studySession, setStudySession] = useState([])

  useEffect(() => {
    fetchVocabularySet()
  }, [id])

  const fetchVocabularySet = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockWords = [
        {
          id: 1,
          word: 'ubiquitous',
          definition: 'present, appearing, or found everywhere',
          pronunciation: 'yoo-BIK-wi-tuhs',
          partOfSpeech: 'adjective',
          example: 'Smartphones have become ubiquitous in modern society.',
          synonyms: ['omnipresent', 'everywhere', 'pervasive'],
          antonyms: ['rare', 'scarce', 'uncommon']
        },
        {
          id: 2,
          word: 'meticulous',
          definition: 'showing great attention to detail; very careful and precise',
          pronunciation: 'muh-TIK-yuh-luhs',
          partOfSpeech: 'adjective',
          example: 'She is meticulous in her research, checking every source twice.',
          synonyms: ['careful', 'precise', 'thorough'],
          antonyms: ['careless', 'sloppy', 'negligent']
        },
        {
          id: 3,
          word: 'procrastinate',
          definition: 'to delay or postpone action; put off doing something',
          pronunciation: 'pruh-KRAS-ti-nayt',
          partOfSpeech: 'verb',
          example: 'I tend to procrastinate when faced with difficult tasks.',
          synonyms: ['delay', 'postpone', 'defer'],
          antonyms: ['act immediately', 'proactive', 'prompt']
        },
        {
          id: 4,
          word: 'ambiguous',
          definition: 'open to more than one interpretation; not having one obvious meaning',
          pronunciation: 'am-BIG-yoo-uhs',
          partOfSpeech: 'adjective',
          example: 'The instructions were ambiguous and confusing.',
          synonyms: ['unclear', 'vague', 'uncertain'],
          antonyms: ['clear', 'definite', 'specific']
        },
        {
          id: 5,
          word: 'resilient',
          definition: 'able to withstand or recover quickly from difficult conditions',
          pronunciation: 'ri-ZIL-yuhnt',
          partOfSpeech: 'adjective',
          example: 'Children are often more resilient than adults think.',
          synonyms: ['tough', 'flexible', 'strong'],
          antonyms: ['fragile', 'vulnerable', 'weak']
        }
      ]
      
      setWords(mockWords)
      setStartTime(Date.now())
    } catch (error) {
      toast.error('Failed to load vocabulary set')
    } finally {
      setIsLoading(false)
    }
  }

  const currentWord = words[currentWordIndex]

  const handleNextWord = () => {
    if (currentWordIndex < words.length - 1) {
      setCurrentWordIndex(currentWordIndex + 1)
      setShowAnswer(false)
      setUserAnswer('')
    } else {
      completeSession()
    }
  }

  const handlePreviousWord = () => {
    if (currentWordIndex > 0) {
      setCurrentWordIndex(currentWordIndex - 1)
      setShowAnswer(false)
      setUserAnswer('')
    }
  }

  const handleAnswerSubmit = () => {
    const isCorrect = userAnswer.toLowerCase().trim() === currentWord.word.toLowerCase().trim()
    
    if (isCorrect) {
      setCorrectAnswers(correctAnswers + 1)
      setScore(score + 10)
      toast.success('Correct! +10 points')
    } else {
      setIncorrectAnswers(incorrectAnswers + 1)
      toast.error(`Incorrect. The answer is: ${currentWord.word}`)
    }
    
    // Track study session
    setStudySession([...studySession, {
      wordId: currentWord.id,
      word: currentWord.word,
      userAnswer,
      isCorrect,
      timestamp: Date.now()
    }])
    
    setShowAnswer(true)
  }

  const handleFlashcardAnswer = (isCorrect) => {
    if (isCorrect) {
      setCorrectAnswers(correctAnswers + 1)
      setScore(score + 5)
      toast.success('Good job! +5 points')
    } else {
      setIncorrectAnswers(incorrectAnswers + 1)
    }
    
    setStudySession([...studySession, {
      wordId: currentWord.id,
      word: currentWord.word,
      isCorrect,
      timestamp: Date.now()
    }])
    
    handleNextWord()
  }

  const completeSession = async () => {
    setIsCompleted(true)
    
    const endTime = Date.now()
    const timeSpent = Math.floor((endTime - startTime) / 1000)
    const accuracy = words.length > 0 ? Math.round((correctAnswers / words.length) * 100) : 0
    
    try {
      // Simulate saving session data
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      toast.success('Practice session completed!')
    } catch (error) {
      toast.error('Failed to save session data')
    }
  }

  const playPronunciation = () => {
    // Simulate text-to-speech
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(currentWord.word)
      utterance.rate = 0.8
      speechSynthesis.speak(utterance)
    } else {
      toast.info('Text-to-speech not supported in your browser')
    }
  }

  const resetSession = () => {
    setCurrentWordIndex(0)
    setShowAnswer(false)
    setUserAnswer('')
    setScore(0)
    setCorrectAnswers(0)
    setIncorrectAnswers(0)
    setIsCompleted(false)
    setStudySession([])
    setStartTime(Date.now())
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (isCompleted) {
    const timeSpent = Math.floor((Date.now() - startTime) / 1000)
    const accuracy = words.length > 0 ? Math.round((correctAnswers / words.length) * 100) : 0
    
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center space-y-6">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <Award className="w-10 h-10 text-green-600" />
              </div>
              
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                  Practice Session Complete!
                </h1>
                <p className="text-lg text-gray-600">
                  Great job! You've completed the vocabulary practice.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
                <div className="text-center p-6 bg-blue-50 rounded-lg">
                  <div className="text-3xl font-bold text-blue-600 mb-2">{score}</div>
                  <div className="text-sm font-medium text-gray-900">Total Score</div>
                </div>
                <div className="text-center p-6 bg-green-50 rounded-lg">
                  <div className="text-3xl font-bold text-green-600 mb-2">{accuracy}%</div>
                  <div className="text-sm font-medium text-gray-900">Accuracy</div>
                </div>
                <div className="text-center p-6 bg-yellow-50 rounded-lg">
                  <div className="text-3xl font-bold text-yellow-600 mb-2">{correctAnswers}</div>
                  <div className="text-sm font-medium text-gray-900">Correct</div>
                </div>
                <div className="text-center p-6 bg-purple-50 rounded-lg">
                  <div className="text-3xl font-bold text-purple-600 mb-2">
                    {Math.floor(timeSpent / 60)}:{(timeSpent % 60).toString().padStart(2, '0')}
                  </div>
                  <div className="text-sm font-medium text-gray-900">Time Spent</div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-2xl mx-auto">
                <h3 className="text-sm font-medium text-blue-800 mb-2">
                  Session Summary
                </h3>
                <div className="text-sm text-blue-700 space-y-1">
                  <div>• Words studied: {words.length}</div>
                  <div>• Correct answers: {correctAnswers}</div>
                  <div>• Incorrect answers: {incorrectAnswers}</div>
                  <div>• Time spent: {Math.floor(timeSpent / 60)} minutes</div>
                </div>
              </div>

              <div className="flex justify-center space-x-4">
                <button
                  onClick={resetSession}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  <RefreshCw className="w-4 h-4 inline mr-2" />
                  Practice Again
                </button>
                <button
                  onClick={() => navigate('/vocabulary')}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Back to Vocabulary
                </button>
              </div>
            </div>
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
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/vocabulary')}
                className="text-gray-600 hover:text-gray-900"
              >
                ← Back to Vocabulary
              </button>
              <div className="text-sm text-gray-500">
                Word {currentWordIndex + 1} of {words.length}
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="text-sm">
                <span className="text-gray-500">Score:</span>
                <span className="ml-2 font-medium text-gray-900">{score}</span>
              </div>
              <div className="text-sm">
                <span className="text-gray-500">Accuracy:</span>
                <span className="ml-2 font-medium text-gray-900">
                  {words.length > 0 ? Math.round((correctAnswers / (correctAnswers + incorrectAnswers)) * 100) : 0}%
                </span>
              </div>
              <select
                value={practiceMode}
                onChange={(e) => setPracticeMode(e.target.value)}
                className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="flashcard">Flashcards</option>
                <option value="quiz">Quiz</option>
                <option value="typing">Typing</option>
              </select>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentWordIndex + 1) / words.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Practice Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {practiceMode === 'flashcard' && (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center space-y-6">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  {showAnswer ? currentWord.word : currentWord.definition}
                </h2>
                
                {showAnswer && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-center space-x-4 text-gray-600">
                      <button onClick={playPronunciation} className="hover:text-blue-600">
                        <Volume2 className="w-5 h-5" />
                      </button>
                      <span className="text-sm">{currentWord.pronunciation}</span>
                    </div>
                    
                    <div className="text-sm text-gray-600">
                      <span className="font-medium">{currentWord.partOfSpeech}</span>
                    </div>
                    
                    <div className="bg-gray-50 rounded-lg p-4 text-left max-w-2xl mx-auto">
                      <p className="text-gray-700 italic">"{currentWord.example}"</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="bg-green-50 rounded-lg p-3">
                        <div className="font-medium text-green-800 mb-1">Synonyms:</div>
                        <div className="text-green-700">{currentWord.synonyms.join(', ')}</div>
                      </div>
                      <div className="bg-red-50 rounded-lg p-3">
                        <div className="font-medium text-red-800 mb-1">Antonyms:</div>
                        <div className="text-red-700">{currentWord.antonyms.join(', ')}</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-center space-x-4">
                {!showAnswer ? (
                  <button
                    onClick={() => setShowAnswer(true)}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Show Answer
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => handleFlashcardAnswer(false)}
                      className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700"
                    >
                      <XCircle className="w-5 h-5 inline mr-2" />
                      Didn't Know
                    </button>
                    <button
                      onClick={() => handleFlashcardAnswer(true)}
                      className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                      <CheckCircle className="w-5 h-5 inline mr-2" />
                      Knew It
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {practiceMode === 'quiz' && (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                What word means: "{currentWord.definition}"?
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
                {[
                  currentWord.word,
                  ...words.filter(w => w.id !== currentWord.id).slice(0, 3).map(w => w.word)
                ].sort(() => Math.random() - 0.5).map((option, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      const isCorrect = option === currentWord.word
                      if (isCorrect) {
                        setCorrectAnswers(correctAnswers + 1)
                        setScore(score + 10)
                        toast.success('Correct! +10 points')
                      } else {
                        setIncorrectAnswers(incorrectAnswers + 1)
                        toast.error(`Incorrect. The answer is: ${currentWord.word}`)
                      }
                      
                      setStudySession([...studySession, {
                        wordId: currentWord.id,
                        word: currentWord.word,
                        userAnswer: option,
                        isCorrect,
                        timestamp: Date.now()
                      }])
                      
                      setTimeout(handleNextWord, 1500)
                    }}
                    className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 text-left"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {practiceMode === 'typing' && (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Type the word for: "{currentWord.definition}"
              </h2>
              
              <div className="max-w-md mx-auto">
                <input
                  type="text"
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAnswerSubmit()}
                  placeholder="Type your answer..."
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center text-lg"
                  autoFocus
                />
                
                {showAnswer && (
                  <div className={`mt-4 p-3 rounded-lg ${
                    userAnswer.toLowerCase().trim() === currentWord.word.toLowerCase().trim()
                      ? 'bg-green-50 text-green-800'
                      : 'bg-red-50 text-red-800'
                  }`}>
                    {userAnswer.toLowerCase().trim() === currentWord.word.toLowerCase().trim()
                      ? 'Correct! Well done!'
                      : `Incorrect. The answer is: ${currentWord.word}`
                    }
                  </div>
                )}
              </div>

              <div className="flex justify-center space-x-4">
                {!showAnswer ? (
                  <button
                    onClick={handleAnswerSubmit}
                    disabled={!userAnswer.trim()}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Submit Answer
                  </button>
                ) : (
                  <button
                    onClick={handleNextWord}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Next Word
                    <ArrowRight className="w-4 h-4 inline ml-2" />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <button
            onClick={handlePreviousWord}
            disabled={currentWordIndex === 0}
            className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Previous
          </button>
          
          {practiceMode === 'flashcard' && showAnswer && (
            <button
              onClick={handleNextWord}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
            >
              Next
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default VocabularyPracticePage
