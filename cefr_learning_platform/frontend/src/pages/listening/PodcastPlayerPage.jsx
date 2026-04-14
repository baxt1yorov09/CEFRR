import React, { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { PlayCircle, Pause, SkipBack, SkipForward, Volume2, ArrowLeft, Clock, Target, Award, CheckCircle, FileText, RotateCcw, Headphones } from 'lucide-react'
import { toast } from 'react-hot-toast'

const PodcastPlayerPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const [podcast, setPodcast] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.8)
  const [playbackSpeed, setPlaybackSpeed] = useState(1)
  const [showTranscript, setShowTranscript] = useState(false)
  const [showComprehension, setShowComprehension] = useState(false)
  const [comprehensionAnswers, setComprehensionAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)
  const [comprehensionScore, setComprehensionScore] = useState(0)
  const [listeningStartTime, setListeningStartTime] = useState(null)
  const [listeningTime, setListeningTime] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)
  
  const audioRef = useRef(null)
  const progressBarRef = useRef(null)

  useEffect(() => {
    fetchPodcast()
  }, [id])

  useEffect(() => {
    let interval
    if (listeningStartTime && isPlaying) {
      interval = setInterval(() => {
        setListeningTime(Math.floor((Date.now() - listeningStartTime) / 1000))
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [listeningStartTime, isPlaying])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateTime = () => setCurrentTime(audio.currentTime)
    const updateDuration = () => setDuration(audio.duration)
    const handleEnded = () => {
      console.log('Audio ended')
      setIsPlaying(false)
      if (!isCompleted) {
        markAsCompleted()
      }
    }

    audio.addEventListener('timeupdate', updateTime)
    audio.addEventListener('loadedmetadata', updateDuration)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.removeEventListener('timeupdate', updateTime)
      audio.removeEventListener('loadedmetadata', updateDuration)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [isCompleted])

  const fetchPodcast = async () => {
    try {
      const token = localStorage.getItem('access_token')
      const headers = {
        'Content-Type': 'application/json'
      }
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`
      }
      
      let apiUrl
      
      // Handle different route patterns
      if (id === 'new' || id === 'daily-news' || id === 'podcast' || id === 'recommendations') {
        // For special routes, get the first available podcast
        apiUrl = '/api/v1/listening/podcasts/'
      } else {
        // For specific ID
        apiUrl = `/api/v1/listening/podcasts/${id}/`
      }
      
      const response = await fetch(apiUrl, {
        headers
      })
      
      if (!response.ok) {
        throw new Error('Failed to fetch podcast')
      }
      
      let data
      
      if (id === 'new' || id === 'daily-news' || id === 'podcast' || id === 'recommendations') {
        // Get first podcast from list
        const listData = await response.json()
        const podcastArray = Array.isArray(listData) ? listData : (listData.results || [])
        
        if (podcastArray.length === 0) {
          throw new Error('No podcasts available')
        }
        
        data = podcastArray[0] // Get first podcast
      } else {
        // Get specific podcast
        data = await response.json()
      }
      
      // Transform API data to frontend format
      const transformedPodcast = {
        id: data.id,
        title: data.title,
        description: data.description,
        level: data.level,
        category: data.topic,
        duration: data.duration_seconds,
        speaker: data.host,
        difficulty: data.level === 'A1' || data.level === 'A2' ? 'Beginner' : 
                   data.level === 'B1' || data.level === 'B2' ? 'Intermediate' : 
                   data.level === 'C1' ? 'Advanced' : 'Expert',
        audioUrl: data.audio_file || 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmGgU7k9n1unEiBC13yO/eizEIHWq+8+OWT',
        transcript: data.transcript || 'Transcript not available for this podcast.',
        comprehensionQuestions: data.comprehension_questions || [
          {
            id: 1,
            question: 'What is the main topic of this podcast?',
            options: [
              'Technology and innovation',
              'Daily life and routines',
              'Business and finance',
              'Education and learning'
            ],
            correct: 0,
            timestamp: '00:00'
          },
          {
            id: 2,
            question: 'What level is this content suitable for?',
            options: [
              'Beginner learners',
              'Intermediate learners',
              'Advanced learners',
              'All levels'
            ],
            correct: data.level === 'A1' || data.level === 'A2' ? 0 :
                    data.level === 'B1' || data.level === 'B2' ? 1 : 2,
            timestamp: '00:30'
          }
        ]
      }
      
      setPodcast(transformedPodcast)
      setDuration(transformedPodcast.duration)
    } catch (error) {
      console.error('Error fetching podcast:', error)
      toast.error('Failed to load podcast')
    }
  }

  const togglePlayPause = () => {
    const audio = audioRef.current
    if (!audio) {
      toast.error('Audio player not available')
      return
    }

    if (isPlaying) {
      audio.pause()
    } else {
      // Check if audio has a valid source
      if (!podcast.audioUrl) {
        toast.error('Audio file not available')
        return
      }
      
      // Reset audio to beginning if it ended
      if (audio.ended) {
        audio.currentTime = 0
      }
      
      audio.play().then(() => {
        if (!listeningStartTime) {
          setListeningStartTime(Date.now())
        }
      }).catch(error => {
        // Ignore AbortError (happens when audio ends immediately)
        if (error.name === 'AbortError') {
          console.log('Audio playback aborted (likely ended immediately)')
          // Set isPlaying to false since audio ended
          setIsPlaying(false)
          return
        }
        
        console.error('Audio play error:', error)
        toast.error('Failed to play audio. File may be missing or corrupted.')
      })
    }
    setIsPlaying(!isPlaying)
  }

  const handleSeek = (e) => {
    const audio = audioRef.current
    const progressBar = progressBarRef.current
    if (!audio || !progressBar) return

    const rect = progressBar.getBoundingClientRect()
    const percent = (e.clientX - rect.left) / rect.width
    const newTime = percent * duration
    audio.currentTime = newTime
    setCurrentTime(newTime)
  }

  const handleVolumeChange = (e) => {
    const audio = audioRef.current
    if (!audio) return

    const newVolume = parseFloat(e.target.value)
    audio.volume = newVolume
    setVolume(newVolume)
  }

  const handleSpeedChange = (speed) => {
    const audio = audioRef.current
    if (!audio) return

    audio.playbackRate = speed
    setPlaybackSpeed(speed)
  }

  const skipForward = () => {
    const audio = audioRef.current
    if (!audio) return

    audio.currentTime = Math.min(audio.currentTime + 15, duration)
  }

  const skipBackward = () => {
    const audio = audioRef.current
    if (!audio) return

    audio.currentTime = Math.max(audio.currentTime - 15, 0)
  }

  const markAsCompleted = async () => {
    setIsCompleted(true)
    toast.success('Podcast completed! You can now take the comprehension test.')
  }

  const startComprehensionTest = () => {
    setShowComprehension(true)
    toast.info('Comprehension test started. Good luck!')
  }

  const submitComprehensionTest = () => {
    let correct = 0
    podcast.comprehensionQuestions.forEach((question) => {
      if (comprehensionAnswers[question.id] === question.correct) {
        correct++
      }
    })
    
    const score = Math.round((correct / podcast.comprehensionQuestions.length) * 100)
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

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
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

  if (!podcast) {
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
                onClick={() => navigate('/listening')}
                className="flex items-center text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="w-4 h-4 mr-1" />
                Back to Listening
              </button>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(podcast.level)}`}>
                  {podcast.level}
                </span>
                <span className="text-sm text-gray-500">{podcast.category}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                <Clock className="w-4 h-4 inline mr-1" />
                {formatTime(listeningTime)}
              </div>
              {isCompleted && (
                <button
                  onClick={startComprehensionTest}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Take Test
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Audio Player */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm p-8">
              {/* Podcast Info */}
              <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 mb-4">
                  {podcast.title}
                </h1>
                <p className="text-gray-600 mb-4">{podcast.description}</p>
                <div className="flex items-center text-sm text-gray-600">
                  <span>Speaker: {podcast.speaker}</span>
                  <span className="mx-2">•</span>
                  <span>Duration: {formatTime(podcast.duration)}</span>
                </div>
              </div>

              {/* Audio Player Controls */}
              <div className="space-y-6">
                {/* Progress Bar */}
                <div>
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                  <div
                    ref={progressBarRef}
                    className="w-full bg-gray-200 rounded-full h-2 cursor-pointer"
                    onClick={handleSeek}
                  >
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${(currentTime / duration) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Control Buttons */}
                <div className="flex items-center justify-center space-x-6">
                  <button
                    onClick={skipBackward}
                    className="p-2 text-gray-600 hover:text-gray-900"
                  >
                    <SkipBack className="w-5 h-5" />
                  </button>
                  
                  <button
                    onClick={togglePlayPause}
                    className="p-4 bg-blue-600 text-white rounded-full hover:bg-blue-700"
                  >
                    {isPlaying ? (
                      <Pause className="w-6 h-6" />
                    ) : (
                      <PlayCircle className="w-6 h-6" />
                    )}
                  </button>
                  
                  <button
                    onClick={skipForward}
                    className="p-2 text-gray-600 hover:text-gray-900"
                  >
                    <SkipForward className="w-5 h-5" />
                  </button>
                </div>

                {/* Volume and Speed Controls */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Volume2 className="w-4 h-4 text-gray-600" />
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.1"
                      value={volume}
                      onChange={handleVolumeChange}
                      className="w-24"
                    />
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Speed:</span>
                    {[0.5, 0.75, 1, 1.25, 1.5].map((speed) => (
                      <button
                        key={speed}
                        onClick={() => handleSpeedChange(speed)}
                        className={`px-2 py-1 text-sm rounded ${
                          playbackSpeed === speed
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                      >
                        {speed}x
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-center space-x-4 mt-8">
                <button
                  onClick={() => setShowTranscript(!showTranscript)}
                  className={`flex items-center px-4 py-2 rounded-lg ${
                    showTranscript
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  <FileText className="w-4 h-4 mr-2" />
                  {showTranscript ? 'Hide' : 'Show'} Transcript
                </button>
                
                {isCompleted && (
                  <button
                    onClick={startComprehensionTest}
                    className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                  >
                    <Target className="w-4 h-4 mr-2" />
                    Comprehension Test
                  </button>
                )}
              </div>
            </div>

            {/* Transcript */}
            {showTranscript && (
              <div className="bg-white rounded-xl shadow-sm p-8 mt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Transcript</h3>
                <div className="prose prose-sm max-w-none">
                  <pre className="whitespace-pre-wrap text-gray-700 text-sm leading-relaxed">
                    {podcast.transcript}
                  </pre>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Podcast Stats */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Session Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Listening Time</span>
                  <span className="font-medium">{formatTime(listeningTime)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Progress</span>
                  <span className="font-medium">{Math.round((currentTime / duration) * 100)}%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Speed</span>
                  <span className="font-medium">{playbackSpeed}x</span>
                </div>
              </div>
            </div>

            {/* Comprehension Test */}
            {showComprehension && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Comprehension Test
                </h3>
                
                {!showResults ? (
                  <div className="space-y-4">
                    {podcast.comprehensionQuestions.map((question, index) => (
                      <div key={question.id} className="border rounded-lg p-4">
                        <h4 className="font-medium text-gray-900 mb-3">
                          {index + 1}. {question.question}
                        </h4>
                        <div className="space-y-2">
                          {question.options.map((option, optionIndex) => (
                            <label
                              key={optionIndex}
                              className={`flex items-center p-2 border rounded cursor-pointer ${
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
                              <span className="text-sm text-gray-900">{option}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}

                    <button
                      onClick={submitComprehensionTest}
                      disabled={Object.keys(comprehensionAnswers).length !== podcast.comprehensionQuestions.length}
                      className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Submit Test
                    </button>
                  </div>
                ) : (
                  /* Test Results */
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                      <Award className="w-8 h-8 text-green-600" />
                    </div>
                    
                    <div>
                      <h4 className="text-xl font-bold text-gray-900">
                        Test Completed!
                      </h4>
                      <p className="text-lg text-gray-600">
                        Score: {comprehensionScore}%
                      </p>
                    </div>

                    <div className="text-sm text-gray-600">
                      <div>Correct: {Object.values(comprehensionAnswers).filter((answer, index) => 
                        answer === podcast.comprehensionQuestions[index].correct
                      ).length}/{podcast.comprehensionQuestions.length}</div>
                    </div>

                    <button
                      onClick={() => {
                        setShowComprehension(false)
                        setShowResults(false)
                        setComprehensionAnswers({})
                      }}
                      className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                    >
                      <RotateCcw className="w-4 h-4 inline mr-2" />
                      Close Test
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Tips */}
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Listening Tips</h3>
              <ul className="text-sm text-gray-700 space-y-2">
                <li>• Listen for main ideas first</li>
                <li>• Don't worry about understanding every word</li>
                <li>• Use the transcript if needed</li>
                <li>• Take notes on key points</li>
                <li>• Practice active listening</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Hidden Audio Element */}
      {podcast.audioUrl ? (
        <audio
          ref={audioRef}
          src={podcast.audioUrl}
          preload="metadata"
          type="audio/wav"
          onError={(e) => {
            const audio = e.target
            console.error('Audio error details:', {
              event: e,
              src: audio.src,
              networkState: audio.networkState,
              readyState: audio.readyState,
              error: audio.error ? {
                code: audio.error.code,
                message: audio.error.message
              } : 'No error object'
            })
            
            if (audio.error) {
              switch(audio.error.code) {
                case 1: // MEDIA_ERR_ABORTED
                  toast.error('Audio loading was aborted')
                  break
                case 2: // MEDIA_ERR_NETWORK
                  toast.error('Network error - unable to load audio')
                  break
                case 3: // MEDIA_ERR_DECODE
                  toast.error('Audio file is corrupted or invalid format')
                  break
                case 4: // MEDIA_ERR_SRC_NOT_SUPPORTED
                  toast.error('Audio format not supported by browser')
                  break
                default:
                  toast.error('Unknown audio error occurred')
              }
            } else {
              toast.error('Audio failed to load')
            }
          }}
          onLoadStart={() => {
            console.log('Audio loading started for:', podcast.audioUrl)
          }}
          onCanPlay={() => {
            console.log('Audio ready to play')
          }}
          onLoadedData={() => {
            console.log('Audio data loaded')
          }}
        />
      ) : (
        <div className="text-center py-8 text-gray-500">
          <Headphones className="w-12 h-12 mx-auto mb-4 text-gray-300" />
          <p>Audio file not available</p>
        </div>
      )}
    </div>
  )
}

export default PodcastPlayerPage
