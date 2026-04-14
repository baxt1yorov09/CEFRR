import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Mic, 
  MicOff, 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  Send, 
  MessageCircle, 
  User, 
  Bot, 
  Clock, 
  Star, 
  TrendingUp, 
  Award,
  Target,
  Brain,
  Languages,
  Globe,
  CheckCircle,
  AlertCircle,
  Settings,
  Download,
  Share2
} from 'lucide-react';

import { TopNavbar, Sidebar } from '../../components/ui/Navigation';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { Avatar } from '../../components/ui/Avatar';
import { Tabs } from '../../components/ui/Navigation';
import { ProgressBar, CircularProgress } from '../../components/ui/Progress';

const AIConversationPage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('speaking');
  const [conversationId, setConversationId] = useState(1);
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [message, setMessage] = useState('');
  const [showTranscript, setShowTranscript] = useState(true);
  const [showFeedback, setShowFeedback] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState('english');
  const [selectedAccent, setSelectedAccent] = useState('american');
  const [selectedTopic, setSelectedTopic] = useState('daily-life');

  const audioRef = useRef(null);
  const messagesEndRef = useRef(null);

  const [conversation, setConversation] = useState({
    id: 1,
    title: 'Daily Conversation - Coffee Shop',
    topic: 'Daily Life',
    difficulty: 'B1',
    language: 'English',
    accent: 'American',
    scenario: 'You are ordering coffee at a coffee shop. Practice your conversation skills with the barista.',
    objectives: [
      'Practice ordering food and drinks',
      'Use polite expressions',
      'Ask questions about menu items',
      'Make small talk'
    ],
    keyPhrases: [
      'I would like to order...',
      'Could you recommend...?',
      'How much is it?',
      'To go or for here?'
    ],
    vocabulary: [
      { word: 'latte', definition: 'Coffee drink with steamed milk' },
      { word: 'pastry', definition: 'Sweet baked good' },
      { word: 'recommend', definition: 'To suggest something' }
    ]
  });

  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      content: 'Hello! Welcome to Coffee Paradise. What can I get for you today?',
      timestamp: '10:00:00',
      audioUrl: '/audio/conversation/ai-1.mp3',
      transcript: 'Hello! Welcome to Coffee Paradise. What can I get for you today?',
      feedback: {
        pronunciation: 95,
        fluency: 88,
        grammar: 92,
        vocabulary: 90
      }
    },
    {
      id: 2,
      type: 'user',
      content: 'Hi, I would like to order a large latte please.',
      timestamp: '10:00:15',
      audioUrl: '/audio/conversation/user-1.mp3',
      transcript: 'Hi, I would like to order a large latte please.',
      feedback: {
        pronunciation: 85,
        fluency: 80,
        grammar: 88,
        vocabulary: 85
      }
    },
    {
      id: 3,
      type: 'ai',
      content: 'Great choice! Would you like anything else? We have fresh pastries today.',
      timestamp: '10:00:30',
      audioUrl: '/audio/conversation/ai-2.mp3',
      transcript: 'Great choice! Would you like anything else? We have fresh pastries today.',
      feedback: null
    }
  ]);

  const [sessionStats, setSessionStats] = useState({
    totalMessages: 3,
    speakingTime: 45, // in seconds
    averageScore: 87,
    improvement: '+5%',
    wordsSpoken: 42,
    uniqueWords: 28,
    grammarErrors: 2,
    pronunciationScore: 85
  });

  const [feedback, setFeedback] = useState({
    overall: 87,
    pronunciation: 85,
    fluency: 80,
    grammar: 88,
    vocabulary: 90,
    strengths: [
      'Good use of polite expressions',
      'Clear pronunciation',
      'Appropriate vocabulary'
    ],
    improvements: [
      'Work on fluency and speed',
      'Practice connecting words smoothly',
      'Use more varied sentence structures'
    ],
    tips: [
      'Try to speak a bit faster',
      'Use contractions like "I\'d" instead of "I would"',
      'Practice common phrases until they become natural'
    ]
  });

  const languages = [
    { id: 'english', name: 'English', flag: '🇺🇸' },
    { id: 'spanish', name: 'Spanish', flag: '🇪🇸' },
    { id: 'french', name: 'French', flag: '🇫🇷' },
    { id: 'german', name: 'German', flag: '🇩🇪' },
    { id: 'italian', name: 'Italian', flag: '🇮🇹' }
  ];

  const accents = [
    { id: 'american', name: 'American', flag: '🇺🇸' },
    { id: 'british', name: 'British', flag: '🇬🇧' },
    { id: 'australian', name: 'Australian', flag: '🇦🇺' },
    { id: 'canadian', name: 'Canadian', flag: '🇨🇦' }
  ];

  const topics = [
    { id: 'daily-life', name: 'Daily Life', icon: MessageCircle },
    { id: 'business', name: 'Business', icon: Target },
    { id: 'travel', name: 'Travel', icon: Globe },
    { id: 'academic', name: 'Academic', icon: Brain },
    { id: 'social', name: 'Social', icon: Users }
  ];

  const conversations = [
    {
      id: 1,
      title: 'Daily Conversation - Coffee Shop',
      topic: 'Daily Life',
      difficulty: 'B1',
      duration: '5-10 min',
      completed: false
    },
    {
      id: 2,
      title: 'Job Interview Practice',
      topic: 'Business',
      difficulty: 'B2',
      duration: '10-15 min',
      completed: true
    },
    {
      id: 3,
      title: 'At the Restaurant',
      topic: 'Daily Life',
      difficulty: 'A2',
      duration: '5-10 min',
      completed: false
    },
    {
      id: 4,
      title: 'Airport Check-in',
      topic: 'Travel',
      difficulty: 'B1',
      duration: '8-12 min',
      completed: true
    }
  ];

  const handleStartRecording = () => {
    setIsRecording(true);
    setCurrentTime(0);
    // Simulate recording
    setTimeout(() => {
      setIsRecording(false);
      setIsProcessing(true);
      // Simulate processing
      setTimeout(() => {
        setIsProcessing(false);
        // Add user message
        const newMessage = {
          id: messages.length + 1,
          type: 'user',
          content: message || 'User response would be here',
          timestamp: new Date().toLocaleTimeString(),
          audioUrl: '/audio/conversation/user-new.mp3',
          transcript: message || 'User response would be here',
          feedback: {
            pronunciation: Math.floor(Math.random() * 20) + 80,
            fluency: Math.floor(Math.random() * 20) + 75,
            grammar: Math.floor(Math.random() * 20) + 85,
            vocabulary: Math.floor(Math.random() * 20) + 80
          }
        };
        setMessages(prev => [...prev, newMessage]);
        setMessage('');
        
        // Simulate AI response
        setTimeout(() => {
          const aiResponse = {
            id: messages.length + 2,
            type: 'ai',
            content: 'That sounds great! Is there anything else I can help you with?',
            timestamp: new Date().toLocaleTimeString(),
            audioUrl: '/audio/conversation/ai-new.mp3',
            transcript: 'That sounds great! Is there anything else I can help you with?',
            feedback: null
          };
          setMessages(prev => [...prev, aiResponse]);
        }, 2000);
      }, 1500);
    }, 3000);
  };

  const handleStopRecording = () => {
    setIsRecording(false);
  };

  const handlePlayAudio = (audioUrl) => {
    setIsPlaying(true);
    // Simulate audio playing
    setTimeout(() => setIsPlaying(false), 2000);
  };

  const handleSendMessage = () => {
    if (message.trim()) {
      const newMessage = {
        id: messages.length + 1,
        type: 'user',
        content: message,
        timestamp: new Date().toLocaleTimeString(),
        audioUrl: '/audio/conversation/user-text.mp3',
        transcript: message,
        feedback: null
      };
      setMessages(prev => [...prev, newMessage]);
      setMessage('');
      
      // Simulate AI response
      setTimeout(() => {
        const aiResponse = {
          id: messages.length + 2,
          type: 'ai',
          content: 'I understand. Let me help you with that.',
          timestamp: new Date().toLocaleTimeString(),
          audioUrl: '/audio/conversation/ai-text.mp3',
          transcript: 'I understand. Let me help you with that.',
          feedback: null
        };
        setMessages(prev => [...prev, aiResponse]);
      }, 1000);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'success';
    if (score >= 80) return 'primary';
    if (score >= 70) return 'warning';
    return 'error';
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Navigation */}
      <TopNavbar
        user={{
          name: 'John Doe',
          email: 'john@example.com',
          avatar: null
        }}
        isSidebarOpen={isSidebarOpen}
        onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />
      
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeItem={activeItem}
        onItemClick={setActiveItem}
        user={{
          name: 'John Doe',
          email: 'john@example.com',
          avatar: null
        }}
      />

      {/* Main Content */}
      <main className="lg:ml-64 pt-16">
        <div className="p-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                  AI Conversation Practice
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  Practice speaking with AI-powered conversations
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                <select
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm"
                >
                  {languages.map(lang => (
                    <option key={lang.id} value={lang.id}>
                      {lang.flag} {lang.name}
                    </option>
                  ))}
                </select>
                
                <select
                  value={selectedAccent}
                  onChange={(e) => setSelectedAccent(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm"
                >
                  {accents.map(accent => (
                    <option key={accent.id} value={accent.id}>
                      {accent.flag} {accent.name}
                    </option>
                  ))}
                </select>
                
                <Button variant="outline">
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Button>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Conversation List */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-1"
            >
              <Card>
                <CardHeader>
                  <CardTitle>Conversations</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="space-y-2">
                    {conversations.map((conv) => (
                      <div
                        key={conv.id}
                        onClick={() => setConversationId(conv.id)}
                        className={`p-4 cursor-pointer transition-colors ${
                          conversationId === conv.id
                            ? 'bg-primary-50 dark:bg-primary-900/20 border-l-4 border-primary-500'
                            : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-medium text-gray-900 dark:text-gray-100 text-sm">
                              {conv.title}
                            </h3>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="outline" size="xs">
                                {conv.topic}
                              </Badge>
                              <Badge variant={conv.difficulty === 'A2' ? 'success' : conv.difficulty === 'B1' ? 'primary' : 'warning'} size="xs">
                                {conv.difficulty}
                              </Badge>
                            </div>
                            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                              {conv.duration}
                            </p>
                          </div>
                          {conv.completed && (
                            <CheckCircle className="w-4 h-4 text-green-500" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Main Conversation Area */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-3"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Chat Area */}
                <div className="lg:col-span-2">
                  <Card className="h-[600px] flex flex-col">
                    <CardHeader className="pb-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                            {conversation.title}
                          </h2>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {conversation.scenario}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setShowTranscript(!showTranscript)}
                            className={showTranscript ? 'bg-primary-50 text-primary-600' : ''}
                          >
                            <MessageCircle className="w-4 h-4 mr-1" />
                            Transcript
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setShowFeedback(!showFeedback)}
                            className={showFeedback ? 'bg-primary-50 text-primary-600' : ''}
                          >
                            <Star className="w-4 h-4 mr-1" />
                            Feedback
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    
                    {/* Messages */}
                    <CardContent className="flex-1 overflow-y-auto p-4">
                      <div className="space-y-4">
                        {messages.map((msg) => (
                          <div
                            key={msg.id}
                            className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                          >
                            <div className={`flex gap-3 max-w-lg ${msg.type === 'user' ? 'flex-row-reverse' : ''}`}>
                              <Avatar
                                src={msg.type === 'ai' ? null : null}
                                fallback={msg.type === 'ai' ? 'AI' : 'You'}
                                size="sm"
                                className={msg.type === 'ai' ? 'bg-primary-500 text-white' : 'bg-gray-500 text-white'}
                              />
                              <div className={`flex-1 ${msg.type === 'user' ? 'text-right' : ''}`}>
                                <div
                                  className={`inline-block p-3 rounded-lg ${
                                    msg.type === 'user'
                                      ? 'bg-primary-500 text-white'
                                      : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100'
                                  }`}
                                >
                                  <p className="text-sm">{msg.content}</p>
                                  <p className="text-xs opacity-70 mt-1">
                                    {msg.timestamp}
                                  </p>
                                </div>
                                
                                {/* Audio Controls */}
                                <div className="flex items-center gap-2 mt-2">
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => handlePlayAudio(msg.audioUrl)}
                                    disabled={isPlaying}
                                  >
                                    <Play className="w-3 h-3" />
                                  </Button>
                                  
                                  {showTranscript && (
                                    <div className="text-xs text-gray-600 dark:text-gray-400 italic">
                                      "{msg.transcript}"
                                    </div>
                                  )}
                                </div>
                                
                                {/* Feedback */}
                                {showFeedback && msg.feedback && (
                                  <div className="mt-2 p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <div className="grid grid-cols-2 gap-2 text-xs">
                                      <div className="flex justify-between">
                                        <span>Pronunciation:</span>
                                        <Badge variant={getScoreColor(msg.feedback.pronunciation)} size="xs">
                                          {msg.feedback.pronunciation}%
                                        </Badge>
                                      </div>
                                      <div className="flex justify-between">
                                        <span>Fluency:</span>
                                        <Badge variant={getScoreColor(msg.feedback.fluency)} size="xs">
                                          {msg.feedback.fluency}%
                                        </Badge>
                                      </div>
                                      <div className="flex justify-between">
                                        <span>Grammar:</span>
                                        <Badge variant={getScoreColor(msg.feedback.grammar)} size="xs">
                                          {msg.feedback.grammar}%
                                        </Badge>
                                      </div>
                                      <div className="flex justify-between">
                                        <span>Vocabulary:</span>
                                        <Badge variant={getScoreColor(msg.feedback.vocabulary)} size="xs">
                                          {msg.feedback.vocabulary}%
                                        </Badge>
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                        <div ref={messagesEndRef} />
                      </div>
                    </CardContent>
                    
                    {/* Input Area */}
                    <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex items-center gap-3">
                        <div className="flex-1">
                          <Input
                            placeholder="Type your message or use voice..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                          />
                        </div>
                        
                        <Button
                          onClick={handleSendMessage}
                          disabled={!message.trim()}
                          variant="outline"
                        >
                          <Send className="w-4 h-4" />
                        </Button>
                        
                        <Button
                          onClick={isRecording ? handleStopRecording : handleStartRecording}
                          disabled={isProcessing}
                          variant={isRecording ? 'danger' : 'primary'}
                          className="relative"
                        >
                          {isRecording ? (
                            <>
                              <MicOff className="w-4 h-4" />
                              <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                            </>
                          ) : (
                            <Mic className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                      
                      {isRecording && (
                        <div className="mt-3 p-2 bg-red-50 dark:bg-red-900/20 rounded-lg">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-red-600 dark:text-red-400">
                              Recording... {formatTime(currentTime)}
                            </span>
                            <Button variant="outline" size="sm" onClick={handleStopRecording}>
                              Stop
                            </Button>
                          </div>
                        </div>
                      )}
                      
                      {isProcessing && (
                        <div className="mt-3 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                            <span className="text-sm text-blue-600 dark:text-blue-400">
                              Processing your speech...
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  {/* Session Stats */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Session Stats</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center">
                        <CircularProgress value={feedback.overall} size={80} />
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                          Overall Score
                        </p>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span>Messages</span>
                          <span className="font-medium">{sessionStats.totalMessages}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Speaking Time</span>
                          <span className="font-medium">{formatTime(sessionStats.speakingTime)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Words Spoken</span>
                          <span className="font-medium">{sessionStats.wordsSpoken}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Improvement</span>
                          <span className="font-medium text-green-600">{sessionStats.improvement}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Objectives */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Objectives</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {conversation.objectives.map((objective, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span className="text-sm text-gray-700 dark:text-gray-300">
                              {objective}
                            </span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Key Phrases */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Key Phrases</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {conversation.keyPhrases.map((phrase, index) => (
                          <div key={index} className="p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <p className="text-sm text-gray-700 dark:text-gray-300 italic">
                              "{phrase}"
                            </p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Vocabulary */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Vocabulary</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {conversation.vocabulary.map((vocab, index) => (
                          <div key={index} className="border-l-2 border-primary-500 pl-3">
                            <p className="font-medium text-sm text-gray-900 dark:text-gray-100">
                              {vocab.word}
                            </p>
                            <p className="text-xs text-gray-600 dark:text-gray-400">
                              {vocab.definition}
                            </p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AIConversationPage;
