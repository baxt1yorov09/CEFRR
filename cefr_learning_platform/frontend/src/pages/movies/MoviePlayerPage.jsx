import React, { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { PlayCircle, Pause, SkipForward, SkipBack, Volume2, ArrowLeft, Clock, Target, Award, BookOpen, Globe, Settings, Subtitles, RotateCcw, Film } from 'lucide-react'
import { toast } from 'react-hot-toast'
import axiosInstance from '../../api/axios'
import API_ENDPOINTS from '../../api/endpoints'
import { Badge } from '../../components/ui/Badge'

const MoviePlayerPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.8)
  const [playbackSpeed, setPlaybackSpeed] = useState(1)
  const [showSubtitles, setShowSubtitles] = useState(true)
  const [showVocabulary, setShowVocabulary] = useState(false)
  const [selectedWord, setSelectedWord] = useState(null)
  const [watchingStartTime, setWatchingStartTime] = useState(null)
  const [watchingTime, setWatchingTime] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)
  const [currentSubtitle, setCurrentSubtitle] = useState('')
  const [showQuiz, setShowQuiz] = useState(false)
  const [quizAnswers, setQuizAnswers] = useState({})
  const [showQuizResults, setShowQuizResults] = useState(false)
  const [quizScore, setQuizScore] = useState(0)
  
  const videoRef = useRef(null)
  const progressBarRef = useRef(null)

  useEffect(() => {
    fetchMovie()
  }, [id])

  useEffect(() => {
    let interval
    if (watchingStartTime && isPlaying) {
      interval = setInterval(() => {
        setWatchingTime(Math.floor((Date.now() - watchingStartTime) / 1000))
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [watchingStartTime, isPlaying])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const updateTime = () => setCurrentTime(video.currentTime)
    const updateDuration = () => setDuration(video.duration)
    const handleEnded = () => {
      setIsCompleted(true)
      setIsPlaying(false)
      toast.success('Movie completed! 🎉')
    }

    video.addEventListener('timeupdate', updateTime)
    video.addEventListener('loadedmetadata', updateDuration)
    video.addEventListener('ended', handleEnded)

    return () => {
      video.removeEventListener('timeupdate', updateTime)
      video.removeEventListener('loadedmetadata', updateDuration)
      video.removeEventListener('ended', handleEnded)
    }
  }, [movie, showSubtitles])

  useEffect(() => {
    // Update subtitles based on current time
    if (movie && showSubtitles) {
      const subtitle = getSubtitleForTime(currentTime)
      setCurrentSubtitle(subtitle)
    }
  }, [currentTime, movie, showSubtitles])

  const fetchMovie = async () => {
    setLoading(true)
    setError(null)
    
    try {
      // First check if movie data is passed in navigation state
      const passedMovie = location.state?.movie
      if (passedMovie) {
        setMovie({
          ...passedMovie,
          videoUrl: `https://www.youtube.com/watch?v=${passedMovie.youtubeKey || 'dQw4w9WgXc'}`, // Fallback to a sample video
          duration: passedMovie.duration * 60 || 7200, // Convert minutes to seconds
          level: passedMovie.level || 'B1',
          genre: passedMovie.genre || 'Drama',
          difficulty: passedMovie.difficulty || 'Intermediate',
          subtitles: [
            { start: 0, end: 5, text: passedMovie.title || 'Movie Title' },
            { start: 5, end: 10, text: 'Starting the movie experience' },
            { start: 10, end: 15, text: 'Enjoy learning English' },
            { start: 15, end: 20, text: 'Follow along with subtitles' },
            { start: 20, end: 25, text: 'Practice vocabulary words' },
            { start: 25, end: 30, text: 'Immerse yourself in the story' }
          ],
          vocabulary: [
            { word: 'movie', definition: 'A film or motion picture', time: 0 },
            { word: 'subtitle', definition: 'Text displayed at bottom of screen', time: 5 },
            { word: 'vocabulary', definition: 'Words used in a language', time: 10 }
          ],
          quizQuestions: [
            {
              id: 1,
              question: `What is the main theme of "${passedMovie.title || 'this movie'}"?`,
              options: [
                'Love and Friendship',
                'Adventure and Discovery',
                'Personal Growth',
                'All of the above'
              ],
              correct: 3,
              timestamp: 30
            }
          ]
        })
        setLoading(false)
        return
      }

      // If no movie in state, fetch from TMDB API
      const response = await axiosInstance.get(API_ENDPOINTS.MOVIES.TMDB_MOVIE_DETAIL(id))
      if (response.data) {
        const tmdbMovie = response.data
        setMovie({
          id: tmdbMovie.id,
          title: tmdbMovie.title,
          videoUrl: `https://www.youtube.com/watch?v=${tmdbMovie.videos?.results?.[0]?.key || 'dQw4w9WgXc'}`,
          duration: (tmdbMovie.runtime || 120) * 60, // Convert minutes to seconds
          level: getCEFRLevel(tmdbMovie.vote_average),
          genre: getGenreName(tmdbMovie.genres?.[0]),
          difficulty: getDifficulty(tmdbMovie.vote_average),
          subtitles: [
            { start: 0, end: 5, text: tmdbMovie.title },
            { start: 5, end: 10, text: 'Starting the movie experience' },
            { start: 10, end: 15, text: 'Enjoy learning English' },
            { start: 15, end: 20, text: 'Follow along with subtitles' },
            { start: 20, end: 25, text: 'Practice vocabulary words' },
            { start: 25, end: 30, text: 'Immerse yourself in the story' }
          ],
          vocabulary: [
            { word: 'movie', definition: 'A film or motion picture', time: 0 },
            { word: 'subtitle', definition: 'Text displayed at bottom of screen', time: 5 },
            { word: 'vocabulary', definition: 'Words used in a language', time: 10 }
          ],
          quizQuestions: [
            {
              id: 1,
              question: `What is the main theme of "${tmdbMovie.title}"?`,
              options: [
                'Love and Friendship',
                'Adventure and Discovery', 
                'Personal Growth',
                'All of the above'
              ],
              correct: 3,
              timestamp: 30
            }
          ]
        })
        setLoading(false)
      } else {
        setError('Movie not found')
        setLoading(false)
      }
    } catch (error) {
      console.error('Error fetching movie:', error)
      setError('Failed to load movie')
      setLoading(false)
      toast.error('Failed to load movie')
    }
  }

  // Helper functions
  const getCEFRLevel = (rating) => {
    if (rating >= 8) return 'C2'
    if (rating >= 7.5) return 'C1'
    if (rating >= 6.5) return 'B2'
    if (rating >= 5.5) return 'B1'
    if (rating >= 4.5) return 'A2'
    return 'A1'
  }

  const getDifficulty = (rating) => {
    if (rating >= 7) return 'Hard'
    if (rating >= 5) return 'Medium'
    return 'Easy'
  }

  const getGenreName = (genre) => {
    if (!genre) return 'Drama'
    const genres = {
      'Action': 'Action',
      'Comedy': 'Comedy',
      'Drama': 'Drama',
      'Horror': 'Horror',
      'Romance': 'Romance',
      'Thriller': 'Thriller'
    }
    return genres[genre] || 'Drama'
  }

  const getSubtitleForTime = (time) => {
    if (!movie || !movie.subtitles) return ''
    
    const subtitle = movie.subtitles.find(sub => 
      time >= sub.start && time <= sub.end
    )
    return subtitle ? subtitle.text : ''
  }

  const togglePlayPause = () => {
    const video = videoRef.current
    if (!video) return

    if (isPlaying) {
      video.pause()
    } else {
      video.play()
      if (!watchingStartTime) {
        setWatchingStartTime(Date.now())
      }
    }
    setIsPlaying(!isPlaying)
  }

  const handleSeek = (e) => {
    const video = videoRef.current
    const progressBar = progressBarRef.current
    if (!video || !progressBar) return

    const rect = progressBar.getBoundingClientRect()
    const percent = (e.clientX - rect.left) / rect.width
    const newTime = percent * duration
    video.currentTime = newTime
    setCurrentTime(newTime)
  }

  const handleVolumeChange = (e) => {
    const video = videoRef.current
    if (!video) return

    const newVolume = parseFloat(e.target.value)
    video.volume = newVolume
    setVolume(newVolume)
  }

  const handleSpeedChange = (speed) => {
    const video = videoRef.current
    if (!video) return

    video.playbackRate = speed
    setPlaybackSpeed(speed)
  }

  const skipForward = () => {
    const video = videoRef.current
    if (!video) return

    video.currentTime = Math.min(video.currentTime + 30, duration)
  }

  const skipBackward = () => {
    const video = videoRef.current
    if (!video) return

    video.currentTime = Math.max(video.currentTime - 30, 0)
  }

  const markAsCompleted = async () => {
    setIsCompleted(true)
    toast.success('Movie completed! You can now take the quiz.')
  }

  const handleWordClick = (word) => {
    setSelectedWord(word)
    setShowVocabulary(true)
  }

  const startQuiz = () => {
    setShowQuiz(true)
    toast.success('Quiz started! Good luck!')
  }

  const submitQuiz = () => {
    let correct = 0
    movie.quizQuestions.forEach((question) => {
      if (quizAnswers[question.id] === question.correct) {
        correct++
      }
    })
    
    const score = Math.round((correct / movie.quizQuestions.length) * 100)
    setQuizScore(score)
    setShowQuizResults(true)
    
    toast.success(`Quiz completed! Your score: ${score}%`)
  }

  const handleQuizAnswer = (questionId, answerIndex) => {
    setQuizAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }))
  }

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = Math.floor(seconds % 60)
    
    if (hours > 0) {
      return `${hours}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/movies')}
                className="flex items-center text-gray-300 hover:text-white"
              >
                <ArrowLeft className="w-4 h-4 mr-1" />
                Back to Movies
              </button>
              <div className="text-white">
                <h2 className="text-lg font-semibold">{movie.title}</h2>
                <p className="text-sm text-gray-400">{movie.level} • {movie.genre}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-300">
                <Clock className="w-4 h-4 inline mr-1" />
                {formatTime(watchingTime)}
              </div>
              {isCompleted && (
                <button
                  onClick={startQuiz}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Take Quiz
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Video Player */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Video Area */}
          <div className="lg:col-span-3">
            <div className="bg-black rounded-xl overflow-hidden">
              {/* Video Element */}
              <div className="relative aspect-video">
                {movie.videoUrl.includes('youtube') ? (
                  <iframe
                    src={movie.videoUrl.replace('watch?v=', 'embed/').replace('https://www.youtube.com/', 'https://www.youtube-nocookie.com/')}
                    className="w-full h-full"
                    allowFullScreen
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  />
                ) : (
                  <video
                    ref={videoRef}
                    src={movie.videoUrl}
                    className="w-full h-full"
                    preload="metadata"
                  />
                )}
                
                {/* Subtitles Overlay */}
                {showSubtitles && currentSubtitle && (
                  <div className="absolute bottom-20 left-0 right-0 text-center">
                    <div className="inline-block bg-black bg-opacity-75 text-white px-4 py-2 rounded-lg">
                      <p className="text-lg">{currentSubtitle}</p>
                    </div>
                  </div>
                )}

                {/* Play Button Overlay */}
                {!isPlaying && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button
                      onClick={togglePlayPause}
                      className="w-20 h-20 bg-white bg-opacity-80 rounded-full flex items-center justify-center hover:bg-opacity-100 transition-all"
                    >
                      <PlayCircle className="w-10 h-10 text-gray-900" />
                    </button>
                  </div>
                )}
              </div>

              {/* Video Controls */}
              <div className="bg-gray-800 p-4">
                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-300 mb-2">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                  <div
                    ref={progressBarRef}
                    className="w-full bg-gray-600 rounded-full h-2 cursor-pointer"
                    onClick={handleSeek}
                  >
                    <div
                      className="bg-blue-500 h-2 rounded-full transition-all"
                      style={{ width: `${(currentTime / duration) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Control Buttons */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={skipBackward}
                      className="p-2 text-gray-300 hover:text-white"
                    >
                      <SkipBack className="w-5 h-5" />
                    </button>
                    
                    <button
                      onClick={togglePlayPause}
                      className="p-2 text-gray-300 hover:text-white"
                    >
                      {isPlaying ? (
                        <Pause className="w-6 h-6" />
                      ) : (
                        <PlayCircle className="w-6 h-6" />
                      )}
                    </button>
                    
                    <button
                      onClick={skipForward}
                      className="p-2 text-gray-300 hover:text-white"
                    >
                      <SkipForward className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => setShowSubtitles(!showSubtitles)}
                      className={`p-2 ${showSubtitles ? 'text-blue-400' : 'text-gray-300'} hover:text-white`}
                    >
                      <Subtitles className="w-5 h-5" />
                    </button>
                    
                    <div className="flex items-center space-x-2">
                      <Volume2 className="w-4 h-4 text-gray-300" />
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.1"
                        value={volume}
                        onChange={handleVolumeChange}
                        className="w-20"
                      />
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-300">Speed:</span>
                      {[0.5, 0.75, 1, 1.25, 1.5].map((speed) => (
                        <button
                          key={speed}
                          onClick={() => handleSpeedChange(speed)}
                          className={`px-2 py-1 text-xs rounded ${
                            playbackSpeed === speed
                              ? 'bg-blue-500 text-white'
                              : 'bg-gray-600 text-gray-300 hover:bg-gray-500'
                          }`}
                        >
                          {speed}x
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quiz Section */}
            {showQuiz && (
              <div className="bg-gray-800 rounded-xl p-6 mt-6">
                <h3 className="text-xl font-bold text-white mb-4">Movie Comprehension Quiz</h3>
                
                {!showQuizResults ? (
                  <div className="space-y-4">
                    {movie.quizQuestions.map((question, index) => (
                      <div key={question.id} className="bg-gray-700 rounded-lg p-4">
                        <h4 className="font-medium text-white mb-3">
                          {index + 1}. {question.question}
                        </h4>
                        <div className="space-y-2">
                          {question.options.map((option, optionIndex) => (
                            <label
                              key={optionIndex}
                              className={`flex items-center p-2 border rounded cursor-pointer ${
                                quizAnswers[question.id] === optionIndex
                                  ? 'border-blue-500 bg-blue-500 bg-opacity-20'
                                  : 'border-gray-600 hover:border-gray-500'
                              }`}
                            >
                              <input
                                type="radio"
                                name={`question-${question.id}`}
                                value={optionIndex}
                                checked={quizAnswers[question.id] === optionIndex}
                                onChange={() => handleQuizAnswer(question.id, optionIndex)}
                                className="sr-only"
                              />
                              <span className="text-gray-300">{option}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}

                    <button
                      onClick={submitQuiz}
                      disabled={Object.keys(quizAnswers).length !== movie.quizQuestions.length}
                      className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Submit Quiz
                    </button>
                  </div>
                ) : (
                  /* Quiz Results */
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                      <Award className="w-8 h-8 text-white" />
                    </div>
                    
                    <div>
                      <h4 className="text-2xl font-bold text-white">
                        Quiz Completed!
                      </h4>
                      <p className="text-lg text-gray-300">
                        Score: {quizScore}%
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setShowQuiz(false)
                        setShowQuizResults(false)
                        setQuizAnswers({})
                      }}
                      className="px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700"
                    >
                      Close Quiz
                    </button>
                  </div>
                )}
          </div>
        )})
      </div>
      
      <button
        onClick={startQuiz}
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
      >
        Submit Quiz
      </button>
    </div>
  ) : (
    <div>
      <h3 className="text-xl font-bold text-white mb-4">Quiz Completed!</h3>
      <p className="text-lg text-gray-300">Score: {quizScore}%</p>
      <button
        onClick={() => {
          setShowQuiz(false)
          setShowQuizResults(false)
          setQuizAnswers({})
        }}
        className="px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700"
      >
        Close Quiz
      </button>
          <div className="bg-gray-800 rounded-xl p-6 max-w-md w-full">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold text-white">{selectedWord?.word || ''}</h3>
              <button
                onClick={() => setSelectedWord(null)}
                className="text-gray-400 hover:text-white"
              >
                ×
              </button>
            </div>
            <p className="text-gray-300 mb-3">{selectedWord?.definition || ''}</p>
            <div className="bg-gray-700 rounded-lg p-3">
              <p className="text-sm text-gray-400">Appears at: {formatTime(selectedWord?.time || 0)}</p>
            </div>
            <div className="mt-4 flex justify-end space-x-3">
              <button
                onClick={() => setSelectedWord(null)}
                className="px-4 py-2 text-gray-300 hover:text-white"
              >
                Close
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Add to Vocabulary
              </button>
            </div>
          </div>
        </div>
      ) 
    </div>
  </div>
  )
}


export default MoviePlayerPage;
