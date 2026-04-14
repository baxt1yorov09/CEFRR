import React, { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { PlayCircle, Pause, SkipForward, SkipBack, Volume2, ArrowLeft, Clock, Target, Award, Book, Headphones, Settings, ChevronLeft, ChevronRight, Bookmark, RotateCcw } from 'lucide-react'
import { toast } from 'react-hot-toast'

const AudiobookPlayerPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const [audiobook, setAudiobook] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.8)
  const [playbackSpeed, setPlaybackSpeed] = useState(1)
  const [currentChapter, setCurrentChapter] = useState(1)
  const [listeningStartTime, setListeningStartTime] = useState(null)
  const [listeningTime, setListeningTime] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)
  const [showTranscript, setShowTranscript] = useState(false)
  const [bookmarks, setBookmarks] = useState([])
  const [showSettings, setShowSettings] = useState(false)
  
  const audioRef = useRef(null)
  const progressBarRef = useRef(null)

  useEffect(() => {
    fetchAudiobook()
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
      setIsPlaying(false)
      if (currentChapter < (audiobook?.chapters?.length || 1)) {
        nextChapter()
      } else {
        if (!isCompleted) {
          markAsCompleted()
        }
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
  }, [currentChapter, audiobook, isCompleted])

  const fetchAudiobook = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockAudiobook = {
        id: parseInt(id) || 1,
        title: 'The Alchemist',
        author: 'Paulo Coelho',
        narrator: 'Jeremy Irons',
        level: 'B1',
        category: 'Fiction',
        totalDuration: 14400, // seconds (4 hours)
        difficulty: 'Intermediate',
        audioUrl: '/audio/audiobooks/alchemist.mp3',
        chapters: [
          {
            id: 1,
            title: 'Part One: The Shepherd',
            duration: 3600, // 1 hour
            audioUrl: '/audio/audiobooks/alchemist-chapter1.mp3',
            transcript: `The boy's name was Santiago. Dusk was falling as the boy arrived with his herd at an abandoned church. The roof had fallen in long ago, and an enormous sycamore had grown on the spot where the sacristy had once stood.
            
            He decided to spend the night there. He swept aside the dust and covered the floor with his sheep. From where he stood, he could see the holly trees that dotted the fields, and the white sand of the desert beyond. He thought about the merchant's daughter.
            
            She lived in a small village that was a four-day journey away. He had been reading books for more than a year, and he had learned that the merchant's daughter was waiting for him to return. He was excited about meeting her again.
            
            Santiago was a shepherd, and he loved his sheep. He knew the names of all of them, and he knew their personalities. Some were curious, some were lazy, and some were brave. He felt that his sheep understood him better than most people did.`
          },
          {
            id: 2,
            title: 'Part Two: The Journey',
            duration: 3600, // 1 hour
            audioUrl: '/audio/audiobooks/alchemist-chapter2.mp3',
            transcript: `He arrived in the village after four days of travel. The marketplace was busy with merchants selling their goods. Santiago sold his wool and went to the merchant's shop.
            
            The merchant's daughter was there. She smiled when she saw him. "I've been waiting for you," she said.
            
            Santiago felt his heart race. "I have something for you," he said, and gave her a small wooden bird he had carved.
            
            "It's beautiful," she said. "Thank you."
            
            They talked for a while, and Santiago told her about his dream. "A child told me to go to the pyramids," he said.
            
            The merchant's daughter looked thoughtful. "Dreams are important," she said. "You should follow yours."`
          },
          {
            id: 3,
            title: 'Part Three: The Discovery',
            duration: 3600, // 1 hour
            audioUrl: '/audio/audiobooks/alchemist-chapter3.mp3',
            transcript: `When he arrived in Egypt, he saw the pyramids for the first time. They were magnificent, rising from the desert like mountains of stone. He felt that he was finally where he was meant to be.
            
            But as he stood there, he realized something important. The treasure wasn't in the pyramids. It was in the journey itself. He had learned so much along the way, and he had become a different person.
            
            Santiago smiled. He understood now that the alchemist was right. The real treasure was the wisdom he had gained on his journey.`
          },
          {
            id: 4,
            title: 'Part Four: The Return',
            duration: 3600, // 1 hour
            audioUrl: '/audio/audiobooks/alchemist-chapter4.mp3',
            transcript: `Santiago returned to Spain with a new understanding of life. He had found his treasure not in gold or jewels, but in the experiences and wisdom he had gained.
            
            He went back to the abandoned church where his journey had begun. There, buried under the sycamore tree, he found the real treasure - gold coins and precious jewels that had been left there by someone else who had also followed their dream.
            
            Santiago realized that the journey had been the real treasure all along. The wisdom, the experiences, and the people he had met were worth more than any material wealth.`
          }
        ],
        vocabulary: [
          { word: 'shepherd', definition: 'A person who tends and rears sheep', chapter: 1, time: 30 },
          { word: 'sacristy', definition: 'A room in a church where sacred vessels are kept', chapter: 1, time: 15 },
          { word: 'sycamore', definition: 'A type of tree with broad leaves', chapter: 1, time: 20 },
          { word: 'marketplace', definition: 'An open area where people buy and sell goods', chapter: 2, time: 10 },
          { word: 'magnificent', definition: 'Extremely beautiful and impressive', chapter: 3, time: 25 }
        ]
      }
      
      setAudiobook(mockAudiobook)
      setDuration(mockAudiobook.chapters[0].duration)
    } catch (error) {
      toast.error('Failed to load audiobook')
    }
  }

  const togglePlayPause = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
    } else {
      audio.play()
      if (!listeningStartTime) {
        setListeningStartTime(Date.now())
      }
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

    audio.currentTime = Math.min(audio.currentTime + 30, duration)
  }

  const skipBackward = () => {
    const audio = audioRef.current
    if (!audio) return

    audio.currentTime = Math.max(audio.currentTime - 30, 0)
  }

  const nextChapter = () => {
    if (currentChapter < audiobook.chapters.length) {
      setCurrentChapter(currentChapter + 1)
      const nextChapterData = audiobook.chapters[currentChapter]
      setDuration(nextChapterData.duration)
      setCurrentTime(0)
      setIsPlaying(false)
    }
  }

  const previousChapter = () => {
    if (currentChapter > 1) {
      setCurrentChapter(currentChapter - 1)
      const prevChapterData = audiobook.chapters[currentChapter - 2]
      setDuration(prevChapterData.duration)
      setCurrentTime(0)
      setIsPlaying(false)
    }
  }

  const markAsCompleted = async () => {
    setIsCompleted(true)
    toast.success('Audiobook completed!')
  }

  const addBookmark = () => {
    const bookmark = {
      chapter: currentChapter,
      timestamp: currentTime,
      note: ''
    }
    setBookmarks([...bookmarks, bookmark])
    toast.success('Bookmark added')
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

  const getCurrentChapterData = () => {
    if (!audiobook) return null
    return audiobook.chapters[currentChapter - 1]
  }

  if (!audiobook) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const currentChapterData = getCurrentChapterData()

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/books')}
                className="flex items-center text-gray-300 hover:text-white"
              >
                <ArrowLeft className="w-4 h-4 mr-1" />
                Back to Library
              </button>
              <div className="text-white">
                <h2 className="text-lg font-semibold">{audiobook.title}</h2>
                <p className="text-sm text-gray-400">by {audiobook.author} • Narrated by {audiobook.narrator}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-300">
                <Clock className="w-4 h-4 inline mr-1" />
                {formatTime(listeningTime)}
              </div>
              <div className="text-sm text-gray-300">
                Chapter {currentChapter} of {audiobook.chapters.length}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Player */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Player Area */}
          <div className="lg:col-span-3 space-y-6">
            {/* Audio Player */}
            <div className="bg-gray-800 rounded-xl p-6">
              {/* Chapter Info */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-2">
                  Chapter {currentChapter}: {currentChapterData?.title}
                </h3>
                <div className="flex items-center space-x-4 text-sm text-gray-400">
                  <span>Duration: {formatTime(currentChapterData?.duration || 0)}</span>
                  <span>•</span>
                  <span>Narrator: {audiobook.narrator}</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-6">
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
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={skipBackward}
                    className="p-2 text-gray-300 hover:text-white"
                  >
                    <SkipBack className="w-5 h-5" />
                  </button>
                  
                  <button
                    onClick={togglePlayPause}
                    className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700"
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

              {/* Chapter Navigation */}
              <div className="flex items-center justify-between">
                <button
                  onClick={previousChapter}
                  disabled={currentChapter === 1}
                  className="flex items-center px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Previous Chapter
                </button>
                
                <button
                  onClick={nextChapter}
                  disabled={currentChapter === audiobook.chapters.length}
                  className="flex items-center px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next Chapter
                  <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>

            {/* Transcript */}
            {showTranscript && (
              <div className="bg-gray-800 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">Transcript</h3>
                  <button
                    onClick={() => setShowTranscript(false)}
                    className="text-gray-400 hover:text-white"
                  >
                    ×
                  </button>
                </div>
                <div className="prose prose-sm max-w-none">
                  <pre className="whitespace-pre-wrap text-gray-300 text-sm leading-relaxed">
                    {currentChapterData?.transcript || 'No transcript available for this chapter.'}
                  </pre>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Player Stats */}
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Session Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Listening Time</span>
                  <span className="font-medium text-white">{formatTime(listeningTime)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Progress</span>
                  <span className="font-medium text-white">{Math.round((currentTime / duration) * 100)}%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Speed</span>
                  <span className="font-medium text-white">{playbackSpeed}x</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Book Progress</span>
                  <span className="font-medium text-white">{Math.round(((currentChapter - 1) / audiobook.chapters.length) * 100)}%</span>
                </div>
              </div>
            </div>

            {/* Chapter List */}
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Chapters</h3>
              <div className="space-y-2">
                {audiobook.chapters.map((chapter, index) => (
                  <button
                    key={chapter.id}
                    onClick={() => {
                      setCurrentChapter(index + 1)
                      setDuration(chapter.duration)
                      setCurrentTime(0)
                      setIsPlaying(false)
                    }}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      currentChapter === index + 1
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    <div className="font-medium">{chapter.title}</div>
                    <div className="text-sm opacity-75">{formatTime(chapter.duration)}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={() => setShowTranscript(!showTranscript)}
                  className={`w-full flex items-center px-4 py-2 rounded-lg ${
                    showTranscript
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  <Book className="w-4 h-4 mr-2" />
                  {showTranscript ? 'Hide' : 'Show'} Transcript
                </button>
                <button
                  onClick={addBookmark}
                  className="w-full flex items-center px-4 py-2 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600"
                >
                  <Bookmark className="w-4 h-4 mr-2" />
                  Add Bookmark
                </button>
                <button className="w-full flex items-center px-4 py-2 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600">
                  <Target className="w-4 h-4 mr-2" />
                  Take Quiz
                </button>
              </div>
            </div>

            {/* Vocabulary */}
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Key Vocabulary</h3>
              <div className="space-y-3">
                {audiobook.vocabulary
                  .filter(vocab => vocab.chapter === currentChapter)
                  .map((vocab, index) => (
                    <div key={index} className="bg-gray-700 rounded-lg p-3">
                      <h4 className="font-medium text-white">{vocab.word}</h4>
                      <p className="text-sm text-gray-300">{vocab.definition}</p>
                      <p className="text-xs text-gray-400 mt-1">At {formatTime(vocab.time)}</p>
                    </div>
                  ))}
              </div>
            </div>

            {/* Tips */}
            <div className="bg-gray-700 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-3">Listening Tips</h3>
              <ul className="text-sm text-gray-300 space-y-2">
                <li>• Follow along with the transcript</li>
                <li>• Adjust speed for better comprehension</li>
                <li>• Take notes on key vocabulary</li>
                <li>• Pause and replay difficult parts</li>
                <li>• Listen in short sessions</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        src={currentChapterData?.audioUrl}
        preload="metadata"
      />
    </div>
  )
}

export default AudiobookPlayerPage
