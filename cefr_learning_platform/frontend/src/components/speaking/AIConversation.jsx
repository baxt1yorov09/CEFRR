import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mic, 
  MicOff, 
  Send, 
  Volume2, 
  VolumeX, 
  Settings,
  Globe,
  User,
  Bot,
  Play,
  Pause,
  RotateCcw,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Clock,
  Star
} from 'lucide-react';
import { cn } from '../../utils/cn';
import Button from '../ui/Button';
import Card from '../ui/Card';
import { Badge } from '../ui/Badge';
import { CircularProgress } from '../ui/Progress';

const AIConversation = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      content: "Hello! I'm Emma, your AI English tutor. Today we'll practice job interview conversations. Are you ready to begin?",
      timestamp: new Date(),
      audioUrl: null
    }
  ]);
  const [currentTranscript, setCurrentTranscript] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [sessionStats, setSessionStats] = useState({
    duration: 0,
    messages: 1,
    pronunciationScore: 0,
    fluencyScore: 0,
    grammarScore: 0
  });
  const [selectedTopic, setSelectedTopic] = useState('job_interview');
  const [difficulty, setDifficulty] = useState('B1');
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);
  const [recordingTime, setRecordingTime] = useState(0);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const timerRef = useRef(null);

  const topics = [
    { id: 'job_interview', name: 'Job Interview', icon: User, level: 'B1-B2' },
    { id: 'travel', name: 'Travel & Tourism', icon: Globe, level: 'A2-B1' },
    { id: 'daily_conversation', name: 'Daily Conversation', icon: User, level: 'A1-A2' },
    { id: 'business', name: 'Business Meeting', icon: User, level: 'B2-C1' },
    { id: 'restaurant', name: 'At Restaurant', icon: User, level: 'A1-A2' },
    { id: 'shopping', name: 'Shopping', icon: User, level: 'A2-B1' }
  ];

  const difficulties = [
    { id: 'A1', name: 'Beginner', color: 'green' },
    { id: 'A2', name: 'Elementary', color: 'blue' },
    { id: 'B1', name: 'Intermediate', color: 'yellow' },
    { id: 'B2', name: 'Upper Intermediate', color: 'orange' },
    { id: 'C1', name: 'Advanced', color: 'red' },
    { id: 'C2', name: 'Proficient', color: 'purple' }
  ];

  useEffect(() => {
    if (isRecording) {
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      setRecordingTime(0);
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isRecording]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        await processAudio(audioBlob);
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
      setCurrentTranscript('');
      setFeedback(null);
    } catch (error) {
      console.error('Error accessing microphone:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
      setIsProcessing(true);
    }
  };

  const processAudio = async (audioBlob) => {
    // Simulate API call for speech-to-text and analysis
    setTimeout(() => {
      const mockTranscript = "I have five years of experience in software development and I'm very interested in this position.";
      setCurrentTranscript(mockTranscript);
      
      const mockFeedback = {
        pronunciation: 85,
        fluency: 78,
        grammar: 92,
        vocabulary: 80,
        overall: 84,
        corrections: [
          {
            original: "I have work for 5 years",
            corrected: "I have worked for 5 years",
            type: "grammar"
          }
        ],
        suggestions: [
          "Try using more varied vocabulary",
          "Great grammar structure!",
          "Work on your 'th' pronunciation"
        ]
      };
      
      setFeedback(mockFeedback);
      setIsProcessing(false);
      
      // Add user message
      const userMessage = {
        id: messages.length + 1,
        type: 'user',
        content: mockTranscript,
        timestamp: new Date(),
        audioUrl: URL.createObjectURL(audioBlob)
      };
      
      setMessages(prev => [...prev, userMessage]);
      
      // Simulate AI response
      setTimeout(() => {
        const aiResponse = {
          id: messages.length + 2,
          type: 'ai',
          content: "That's excellent! Can you tell me more about your experience with team collaboration?",
          timestamp: new Date(),
          audioUrl: null
        };
        setMessages(prev => [...prev, aiResponse]);
        
        // Update stats
        setSessionStats(prev => ({
          ...prev,
          messages: prev.messages + 2,
          pronunciationScore: Math.round((prev.pronunciationScore + mockFeedback.pronunciation) / 2),
          fluencyScore: Math.round((prev.fluencyScore + mockFeedback.fluency) / 2),
          grammarScore: Math.round((prev.grammarScore + mockFeedback.grammar) / 2)
        }));
      }, 2000);
    }, 2000);
  };

  const playAudio = (audioUrl) => {
    if (audioUrl && isSoundEnabled) {
      const audio = new Audio(audioUrl);
      audio.play();
      setIsPlaying(true);
      audio.onended = () => setIsPlaying(false);
    }
  };

  const resetConversation = () => {
    setMessages([
      {
        id: 1,
        type: 'ai',
        content: "Hello! I'm Emma, your AI English tutor. Let's start our conversation practice. Are you ready?",
        timestamp: new Date(),
        audioUrl: null
      }
    ]);
    setSessionStats({
      duration: 0,
      messages: 1,
      pronunciationScore: 0,
      fluencyScore: 0,
      grammarScore: 0
    });
    setFeedback(null);
    setCurrentTranscript('');
  };

  return (
    <div className="flex h-full bg-gray-50">
      {/* Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 p-6 overflow-y-auto">
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Conversation Settings</h3>
          
          {/* Topic Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Topic</label>
            <div className="space-y-2">
              {topics.map(topic => {
                const Icon = topic.icon;
                return (
                  <button
                    key={topic.id}
                    onClick={() => setSelectedTopic(topic.id)}
                    className={cn(
                      "w-full flex items-center justify-between p-3 rounded-lg border transition-all",
                      selectedTopic === topic.id
                        ? "border-primary-500 bg-primary-50 text-primary-700"
                        : "border-gray-200 hover:border-gray-300"
                    )}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className="w-5 h-5" />
                      <div className="text-left">
                        <div className="font-medium">{topic.name}</div>
                        <div className="text-sm text-gray-500">{topic.level}</div>
                      </div>
                    </div>
                    {selectedTopic === topic.id && (
                      <CheckCircle className="w-5 h-5 text-primary-500" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Difficulty Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty Level</label>
            <div className="grid grid-cols-3 gap-2">
              {difficulties.map(level => (
                <button
                  key={level.id}
                  onClick={() => setDifficulty(level.id)}
                  className={cn(
                    "px-3 py-2 rounded-lg border text-sm font-medium transition-all",
                    difficulty === level.id
                      ? `border-${level.color}-500 bg-${level.color}-50 text-${level.color}-700`
                      : "border-gray-200 hover:border-gray-300"
                  )}
                >
                  {level.id}
                </button>
              ))}
            </div>
          </div>

          {/* Session Stats */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-3">Session Stats</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Duration</span>
                <span className="font-medium">{formatTime(sessionStats.duration)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Messages</span>
                <span className="font-medium">{sessionStats.messages}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Pronunciation</span>
                <div className="flex items-center space-x-1">
                  <span className="font-medium">{sessionStats.pronunciationScore}%</span>
                  <TrendingUp className="w-3 h-3 text-green-500" />
                </div>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Fluency</span>
                <span className="font-medium">{sessionStats.fluencyScore}%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Grammar</span>
                <span className="font-medium">{sessionStats.grammarScore}%</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 space-y-2">
            <Button
              variant="outline"
              size="sm"
              onClick={resetConversation}
              className="w-full"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset Conversation
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsSoundEnabled(!isSoundEnabled)}
              className="w-full"
            >
              {isSoundEnabled ? (
                <VolumeX className="w-4 h-4 mr-2" />
              ) : (
                <Volume2 className="w-4 h-4 mr-2" />
              )}
              {isSoundEnabled ? 'Mute' : 'Unmute'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Conversation Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Emma - AI Tutor</h2>
                <div className="flex items-center space-x-2">
                  <Badge variant="success" size="sm">Online</Badge>
                  <span className="text-sm text-gray-500">
                    {topics.find(t => t.id === selectedTopic)?.name} • {difficulty}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-500">{formatTime(sessionStats.duration)}</span>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <AnimatePresence>
            {messages.map(message => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={cn(
                  "flex",
                  message.type === 'user' ? "justify-end" : "justify-start"
                )}
              >
                <div className={cn(
                  "flex items-start space-x-3 max-w-2xl",
                  message.type === 'user' && "flex-row-reverse space-x-reverse"
                )}>
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
                    message.type === 'user' 
                      ? "bg-primary-500 text-white" 
                      : "bg-gradient-to-br from-primary-500 to-primary-600 text-white"
                  )}>
                    {message.type === 'user' ? (
                      <User className="w-4 h-4" />
                    ) : (
                      <Bot className="w-4 h-4" />
                    )}
                  </div>
                  <div className={cn(
                    "rounded-2xl px-4 py-3",
                    message.type === 'user'
                      ? "bg-primary-500 text-white"
                      : "bg-gray-100 text-gray-900"
                  )}>
                    <p className="text-sm">{message.content}</p>
                    {message.audioUrl && (
                      <button
                        onClick={() => playAudio(message.audioUrl)}
                        className="mt-2 flex items-center space-x-1 text-xs opacity-75 hover:opacity-100"
                      >
                        <Play className="w-3 h-3" />
                        <span>Play</span>
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Current Transcript */}
          {currentTranscript && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-end"
            >
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-2xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-blue-700">Your Transcript</span>
                  {isProcessing && (
                    <div className="flex items-center space-x-1 text-blue-600">
                      <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
                      <span className="text-xs">Processing...</span>
                    </div>
                  )}
                </div>
                <p className="text-gray-900">{currentTranscript}</p>
              </div>
            </motion.div>
          )}

          {/* Feedback */}
          {feedback && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-green-50 border border-green-200 rounded-lg p-4"
            >
              <h4 className="font-medium text-green-900 mb-3">Speaking Analysis</h4>
              
              {/* Score Circles */}
              <div className="grid grid-cols-4 gap-4 mb-4">
                <div className="text-center">
                  <CircularProgress
                    value={feedback.pronunciation}
                    size="sm"
                    color="blue"
                    className="mb-1"
                  />
                  <div className="text-xs text-gray-600">Pronunciation</div>
                </div>
                <div className="text-center">
                  <CircularProgress
                    value={feedback.fluency}
                    size="sm"
                    color="green"
                    className="mb-1"
                  />
                  <div className="text-xs text-gray-600">Fluency</div>
                </div>
                <div className="text-center">
                  <CircularProgress
                    value={feedback.grammar}
                    size="sm"
                    color="yellow"
                    className="mb-1"
                  />
                  <div className="text-xs text-gray-600">Grammar</div>
                </div>
                <div className="text-center">
                  <CircularProgress
                    value={feedback.overall}
                    size="sm"
                    color="purple"
                    className="mb-1"
                  />
                  <div className="text-xs text-gray-600">Overall</div>
                </div>
              </div>

              {/* Corrections */}
              {feedback.corrections.length > 0 && (
                <div className="mb-3">
                  <h5 className="text-sm font-medium text-gray-900 mb-2">Corrections</h5>
                  <div className="space-y-1">
                    {feedback.corrections.map((correction, index) => (
                      <div key={index} className="flex items-start space-x-2 text-sm">
                        <AlertCircle className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <span className="line-through text-red-600">{correction.original}</span>
                          <span className="mx-2">→</span>
                          <span className="text-green-600">{correction.corrected}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Suggestions */}
              {feedback.suggestions.length > 0 && (
                <div>
                  <h5 className="text-sm font-medium text-gray-900 mb-2">Suggestions</h5>
                  <div className="space-y-1">
                    {feedback.suggestions.map((suggestion, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span>{suggestion}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </div>

        {/* Recording Controls */}
        <div className="bg-white border-t border-gray-200 p-6">
          <div className="flex items-center justify-center space-x-4">
            {!isRecording ? (
              <Button
                onClick={startRecording}
                size="lg"
                className="w-16 h-16 rounded-full"
                disabled={isProcessing}
              >
                <Mic className="w-6 h-6" />
              </Button>
            ) : (
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-500">{formatTime(recordingTime)}</div>
                  <div className="text-sm text-gray-500">Recording...</div>
                </div>
                <Button
                  onClick={stopRecording}
                  variant="error"
                  size="lg"
                  className="w-16 h-16 rounded-full"
                >
                  <MicOff className="w-6 h-6" />
                </Button>
              </div>
            )}
          </div>
          
          {!isRecording && !isProcessing && (
            <div className="text-center mt-4">
              <p className="text-sm text-gray-500">
                Press and hold the microphone button to speak, or click to start recording
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIConversation;
