import React, { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Video, VideoOff, Mic, MicOff, MessageSquare, Users, Clock, Share2, Settings, Maximize2, Minimize2, ScreenShare, Hand, FileText, Award, Volume2 } from 'lucide-react'
import { toast } from 'react-hot-toast'

const LiveClassroomPage = () => {
  const { lessonId } = useParams()
  const navigate = useNavigate()
  
  const [lesson, setLesson] = useState(null)
  const [isVideoOn, setIsVideoOn] = useState(true)
  const [isAudioOn, setIsAudioOn] = useState(true)
  const [isScreenSharing, setIsScreenSharing] = useState(false)
  const [isHandRaised, setIsHandRaised] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [lessonTime, setLessonTime] = useState(0)
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const [whiteboardOpen, setWhiteboardOpen] = useState(false)
  const [materialsOpen, setMaterialsOpen] = useState(false)
  const [participants, setParticipants] = useState([])
  const [connectionQuality, setConnectionQuality] = useState('good')
  
  const videoRef = useRef(null)
  const screenShareRef = useRef(null)
  const messagesEndRef = useRef(null)
  const classroomRef = useRef(null)

  useEffect(() => {
    fetchLessonData()
    startLessonTimer()
    
    return () => {
      // Cleanup on unmount
      if (isRecording) {
        stopRecording()
      }
    }
  }, [lessonId])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const fetchLessonData = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockLesson = {
        id: parseInt(lessonId) || 1,
        teacherId: 1,
        teacherName: 'Sarah Johnson',
        teacherTitle: 'IELTS Specialist',
        teacherAvatar: '/images/teachers/sarah.jpg',
        studentName: 'John Doe',
        date: '2024-01-15T14:00:00Z',
        duration: 60,
        status: 'in-progress',
        type: 'regular',
        price: 45,
        currency: 'USD',
        notes: 'Focus on IELTS writing task 2',
        materials: [
          { id: 1, name: 'Writing Guide', type: 'pdf', url: '/materials/writing-guide.pdf' },
          { id: 2, name: 'Sample Essays', type: 'pdf', url: '/materials/sample-essays.pdf' },
          { id: 3, name: 'Lesson Slides', type: 'ppt', url: '/materials/slides.ppt' }
        ],
        joinUrl: 'https://zoom.us/j/123456789',
        meetingId: '123456789',
        password: 'abc123'
      }

      const mockParticipants = [
        {
          id: 1,
          name: 'Sarah Johnson',
          role: 'teacher',
          avatar: '/images/teachers/sarah.jpg',
          isSpeaking: false,
          isMuted: false,
          hasVideo: true,
          handRaised: false
        },
        {
          id: 2,
          name: 'John Doe',
          role: 'student',
          avatar: '/images/students/john.jpg',
          isSpeaking: false,
          isMuted: true,
          hasVideo: true,
          handRaised: false
        }
      ]

      const mockMessages = [
        {
          id: 1,
          senderId: 1,
          senderName: 'Sarah Johnson',
          role: 'teacher',
          message: 'Welcome to today\'s lesson! Let\'s start with IELTS Writing Task 2.',
          timestamp: '2024-01-15T14:00:00Z'
        },
        {
          id: 2,
          senderId: 2,
          senderName: 'John Doe',
          role: 'student',
          message: 'Thank you! I\'m ready to learn.',
          timestamp: '2024-01-15T14:01:00Z'
        }
      ]
      
      setLesson(mockLesson)
      setParticipants(mockParticipants)
      setMessages(mockMessages)
    } catch (error) {
      toast.error('Failed to load lesson')
    }
  }

  const startLessonTimer = () => {
    const interval = setInterval(() => {
      setLessonTime(prev => prev + 1)
    }, 1000)
    
    return () => clearInterval(interval)
  }

  const toggleVideo = () => {
    setIsVideoOn(!isVideoOn)
    // In real app, this would control the actual video stream
  }

  const toggleAudio = () => {
    setIsAudioOn(!isAudioOn)
    // In real app, this would control the actual audio stream
  }

  const toggleScreenShare = async () => {
    if (!isScreenSharing) {
      try {
        // In real app, this would use Screen Capture API
        await navigator.mediaDevices.getDisplayMedia()
        setIsScreenSharing(true)
        toast.success('Screen sharing started')
      } catch (error) {
        toast.error('Failed to start screen sharing')
      }
    } else {
      setIsScreenSharing(false)
      toast.info('Screen sharing stopped')
    }
  }

  const toggleHandRaise = () => {
    setIsHandRaised(!isHandRaised)
    // In real app, this would notify the teacher
    toast.info(isHandRaised ? 'Hand lowered' : 'Hand raised')
  }

  const startRecording = () => {
    setIsRecording(true)
    toast.info('Recording started')
  }

  const stopRecording = () => {
    setIsRecording(false)
    toast.info('Recording stopped')
  }

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      if (classroomRef.current.requestFullscreen) {
        classroomRef.current.requestFullscreen()
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen()
      }
    }
    setIsFullscreen(!isFullscreen)
  }

  const sendMessage = () => {
    if (!newMessage.trim()) return
    
    const message = {
      id: messages.length + 1,
      senderId: 2,
      senderName: 'John Doe',
      role: 'student',
      message: newMessage,
      timestamp: new Date().toISOString()
    }
    
    setMessages([...messages, message])
    setNewMessage('')
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const formatMessageTime = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const endLesson = () => {
    if (confirm('Are you sure you want to end the lesson?')) {
      navigate('/my-lessons')
      toast.success('Lesson ended')
    }
  }

  if (!lesson) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div ref={classroomRef} className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate('/my-lessons')}
              className="text-gray-300 hover:text-white"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h2 className="font-semibold">{lesson.teacherName}</h2>
              <p className="text-sm text-gray-400">{lesson.teacherTitle}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-gray-400" />
              <span className="text-sm">{formatTime(lessonTime)}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${
                connectionQuality === 'good' ? 'bg-green-500' :
                connectionQuality === 'fair' ? 'bg-yellow-500' : 'bg-red-500'
              }`} />
              <span className="text-sm text-gray-400 capitalize">{connectionQuality}</span>
            </div>
            
            {isRecording && (
              <div className="flex items-center space-x-2 text-red-500">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                <span className="text-sm">Recording</span>
              </div>
            )}
            
            <button
              onClick={toggleFullscreen}
              className="text-gray-300 hover:text-white"
            >
              {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex h-screen pt-16">
        {/* Video Area */}
        <div className="flex-1 flex flex-col">
          {/* Main Video */}
          <div className="flex-1 relative bg-black">
            {isScreenSharing ? (
              <div ref={screenShareRef} className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <ScreenShare className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-400">Screen sharing</p>
                </div>
              </div>
            ) : (
              <div ref={videoRef} className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <Video className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-400">
                    {isVideoOn ? 'Video stream' : 'Camera off'}
                  </p>
                </div>
              </div>
            )}
            
            {/* Participant Videos */}
            <div className="absolute bottom-4 left-4 flex space-x-2">
              {participants.map((participant) => (
                <div
                  key={participant.id}
                  className="w-24 h-24 bg-gray-800 rounded-lg border-2 border-gray-700 flex flex-col items-center justify-center"
                >
                  <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center mb-1">
                    <Users className="w-4 h-4 text-gray-400" />
                  </div>
                  <span className="text-xs text-gray-300 truncate">{participant.name}</span>
                  {participant.isMuted && (
                    <MicOff className="w-3 h-3 text-red-500" />
                  )}
                </div>
              ))}
            </div>
            
            {/* Hand Raise Indicator */}
            {isHandRaised && (
              <div className="absolute top-4 right-4 bg-yellow-500 text-black px-3 py-2 rounded-lg flex items-center">
                <Hand className="w-4 h-4 mr-2" />
                Hand Raised
              </div>
            )}
          </div>
          
          {/* Controls */}
          <div className="bg-gray-800 border-t border-gray-700 px-4 py-4">
            <div className="flex items-center justify-center space-x-4">
              <button
                onClick={toggleAudio}
                className={`p-3 rounded-full ${
                  isAudioOn ? 'bg-gray-700 hover:bg-gray-600' : 'bg-red-600 hover:bg-red-700'
                }`}
              >
                {isAudioOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
              </button>
              
              <button
                onClick={toggleVideo}
                className={`p-3 rounded-full ${
                  isVideoOn ? 'bg-gray-700 hover:bg-gray-600' : 'bg-red-600 hover:bg-red-700'
                }`}
              >
                {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
              </button>
              
              <button
                onClick={toggleScreenShare}
                className={`p-3 rounded-full ${
                  isScreenSharing ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                <ScreenShare className="w-5 h-5" />
              </button>
              
              <button
                onClick={toggleHandRaise}
                className={`p-3 rounded-full ${
                  isHandRaised ? 'bg-yellow-600 hover:bg-yellow-700' : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                <Hand className="w-5 h-5" />
              </button>
              
              <button
                onClick={isRecording ? stopRecording : startRecording}
                className={`p-3 rounded-full ${
                  isRecording ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                <div className={`w-5 h-5 rounded-full ${
                  isRecording ? 'bg-white' : 'bg-gray-400'
                }`} />
              </button>
              
              <button
                onClick={endLesson}
                className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded-full font-medium"
              >
                End Lesson
              </button>
            </div>
          </div>
        </div>
        
        {/* Sidebar */}
        <div className="w-80 bg-gray-800 border-l border-gray-700 flex flex-col">
          {/* Tabs */}
          <div className="flex border-b border-gray-700">
            <button
              onClick={() => {
                setWhiteboardOpen(false)
                setMaterialsOpen(false)
              }}
              className={`flex-1 px-4 py-3 text-sm font-medium ${
                !whiteboardOpen && !materialsOpen
                  ? 'bg-gray-700 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <MessageSquare className="w-4 h-4 inline mr-2" />
              Chat
            </button>
            <button
              onClick={() => {
                setWhiteboardOpen(true)
                setMaterialsOpen(false)
              }}
              className={`flex-1 px-4 py-3 text-sm font-medium ${
                whiteboardOpen
                  ? 'bg-gray-700 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <FileText className="w-4 h-4 inline mr-2" />
              Whiteboard
            </button>
            <button
              onClick={() => {
                setWhiteboardOpen(false)
                setMaterialsOpen(true)
              }}
              className={`flex-1 px-4 py-3 text-sm font-medium ${
                materialsOpen
                  ? 'bg-gray-700 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <FileText className="w-4 h-4 inline mr-2" />
              Materials
            </button>
          </div>
          
          {/* Content Area */}
          <div className="flex-1 overflow-hidden">
            {!whiteboardOpen && !materialsOpen && (
              /* Chat */
              <div className="h-full flex flex-col">
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${
                        message.senderId === 2 ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <div
                        className={`max-w-xs px-3 py-2 rounded-lg ${
                          message.senderId === 2
                            ? 'bg-blue-600 text-white'
                            : message.role === 'teacher'
                            ? 'bg-green-600 text-white'
                            : 'bg-gray-700 text-gray-300'
                        }`}
                      >
                        <div className="text-xs opacity-75 mb-1">
                          {message.senderName} • {formatMessageTime(message.timestamp)}
                        </div>
                        <div className="text-sm">{message.message}</div>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
                
                <div className="border-t border-gray-700 p-4">
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                      placeholder="Type a message..."
                      className="flex-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                    />
                    <button
                      onClick={sendMessage}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg"
                    >
                      Send
                    </button>
                  </div>
                </div>
              </div>
            )}
            
            {whiteboardOpen && (
              /* Whiteboard */
              <div className="h-full p-4">
                <div className="bg-white rounded-lg h-full flex items-center justify-center">
                  <p className="text-gray-500">Whiteboard feature coming soon</p>
                </div>
              </div>
            )}
            
            {materialsOpen && (
              /* Materials */
              <div className="h-full p-4">
                <h3 className="text-sm font-medium text-gray-300 mb-4">Lesson Materials</h3>
                <div className="space-y-2">
                  {lesson.materials.map((material) => (
                    <div
                      key={material.id}
                      className="flex items-center justify-between p-3 bg-gray-700 rounded-lg hover:bg-gray-600 cursor-pointer"
                    >
                      <div className="flex items-center">
                        <FileText className="w-4 h-4 mr-3 text-gray-400" />
                        <div>
                          <div className="text-sm font-medium">{material.name}</div>
                          <div className="text-xs text-gray-400">{material.type.toUpperCase()}</div>
                        </div>
                      </div>
                      <button className="text-blue-400 hover:text-blue-300">
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default LiveClassroomPage
