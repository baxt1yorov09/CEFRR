import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Mic, 
  MicOff, 
  Play, 
  Pause, 
  Square, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  MessageCircle, 
  User, 
  Bot, 
  Clock, 
  Award, 
  TrendingUp, 
  CheckCircle, 
  AlertCircle, 
  Settings,
  Globe,
  Headphones,
  Radio
} from 'lucide-react';

import { TopNavbar, Sidebar } from '../../components/ui/Navigation';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { ProgressBar, CircularProgress } from '../../components/ui/Progress';
import { Avatar } from '../../components/ui/Avatar';

const SpeakingPracticePage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('speaking');
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [currentMode, setCurrentMode] = useState('conversation');
  const [volume, setVolume] = useState(75);
  const [isMuted, setIsMuted] = useState(false);

  const [user, setUser] = useState({
    name: 'John Doe',
    level: 'B1',
    avatar: null
  });

  const [conversation, setConversation] = useState([
    {
      id: 1,
      sender: 'ai',
      message: 'Hello! I\'m Emma, your AI speaking partner. How are you today?',
      timestamp: new Date(),
      audioUrl: null
    }
  ]);

  const [feedback, setFeedback] = useState({
    pronunciation: 85,
    fluency: 78,
    grammar: 92,
    overall: 85,
    corrections: [
      {
        original: 'I go to school yesterday',
        corrected: 'I went to school yesterday',
        explanation: 'Use past tense for yesterday'
      }
    ],
    strengths: ['Good vocabulary', 'Clear pronunciation'],
    improvements: ['Practice past tense', 'Work on fluency']
  });

  const topics = [
    {
      id: 1,
      title: 'Job Interview',
      description: 'Practice common interview questions and answers',
      category: 'Professional',
      level: 'B1',
      duration: '15-20 min',
      icon: User,
      difficulty: 'intermediate'
    },
    {
      id: 2,
      title: 'Travel Conversation',
      description: 'Learn phrases for traveling and tourism',
      category: 'Daily Life',
      level: 'A2',
      duration: '10-15 min',
      icon: Globe,
      difficulty: 'elementary'
    },
    {
      id: 3,
      title: 'Daily Conversation',
      description: 'Everyday topics and small talk',
      category: 'Daily Life',
      level: 'A1',
      duration: '10-15 min',
      icon: MessageCircle,
      difficulty: 'beginner'
    },
    {
      id: 4,
      title: 'Business Meeting',
      description: 'Professional business communication',
      category: 'Professional',
      level: 'B2',
      duration: '20-25 min',
      icon: User,
      difficulty: 'upper-intermediate'
    },
    {
      id: 5,
      title: 'Restaurant Ordering',
      description: 'Order food and drinks confidently',
      category: 'Daily Life',
      level: 'A2',
      duration: '10-15 min',
      icon: MessageCircle,
      difficulty: 'elementary'
    },
    {
      id: 6,
      title: 'Academic Discussion',
      description: 'Participate in academic discussions',
      category: 'Academic',
      level: 'C1',
      duration: '25-30 min',
      icon: User,
      difficulty: 'advanced'
    }
  ];

  const testFormats = [
    {
      id: 1,
      title: 'IELTS Speaking Test',
      description: 'Full IELTS speaking test format',
      duration: '14 minutes',
      parts: 3,
      icon: Award
    },
    {
      id: 2,
      title: 'TOEFL Speaking Test',
      description: 'Complete TOEFL speaking section',
      duration: '17 minutes',
      parts: 4,
      icon: Award
    },
    {
      id: 3,
      title: 'Pronunciation Test',
      description: 'Test your pronunciation skills',
      duration: '10 minutes',
      parts: 1,
      icon: Mic
    }
  ];

  const recordingInterval = useRef(null);

  useEffect(() => {
    if (isRecording) {
      recordingInterval.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } else {
      if (recordingInterval.current) {
        clearInterval(recordingInterval.current);
      }
    }

    return () => {
      if (recordingInterval.current) {
        clearInterval(recordingInterval.current);
      }
    };
  }, [isRecording]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startRecording = () => {
    setIsRecording(true);
    setRecordingTime(0);
  };

  const stopRecording = () => {
    setIsRecording(false);
    // Simulate adding user message
    const newUserMessage = {
      id: conversation.length + 1,
      sender: 'user',
      message: 'User recording would appear here...',
      timestamp: new Date(),
      audioUrl: 'recording_url'
    };
    setConversation([...conversation, newUserMessage]);
    
    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: conversation.length + 2,
        sender: 'ai',
        message: 'Great job! Your pronunciation is improving. Let\'s practice the next phrase.',
        timestamp: new Date(),
        audioUrl: null
      };
      setConversation(prev => [...prev, aiResponse]);
    }, 2000);
  };

  const selectTopic = (topic) => {
    setSelectedTopic(topic);
    setCurrentMode('conversation');
    setConversation([
      {
        id: 1,
        sender: 'ai',
        message: `Great choice! Let's practice ${topic.title}. ${topic.description}`,
        timestamp: new Date(),
        audioUrl: null
      }
    ]);
  };

  const startTest = (testFormat) => {
    setCurrentMode('test');
    setSelectedTopic(testFormat);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Navigation */}
      <TopNavbar
        user={user}
        isSidebarOpen={isSidebarOpen}
        onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />
      
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeItem={activeItem}
        onItemClick={setActiveItem}
        user={user}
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
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              Speaking Practice
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Improve your speaking skills with AI-powered conversations
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Practice Area */}
            <div className="lg:col-span-2 space-y-6">
              {/* Mode Selection */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Choose Practice Mode</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      <Button
                        variant={currentMode === 'conversation' ? 'primary' : 'outline'}
                        onClick={() => setCurrentMode('conversation')}
                        className="h-20 flex-col"
                      >
                        <MessageCircle className="w-6 h-6 mb-2" />
                        <span>Conversation</span>
                      </Button>
                      <Button
                        variant={currentMode === 'test' ? 'primary' : 'outline'}
                        onClick={() => setCurrentMode('test')}
                        className="h-20 flex-col"
                      >
                        <Award className="w-6 h-6 mb-2" />
                        <span>Speaking Test</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Topic Selection or Test Format */}
              {currentMode === 'conversation' && !selectedTopic && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle>Choose a Topic</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {topics.map((topic) => {
                          const Icon = topic.icon;
                          return (
                            <div
                              key={topic.id}
                              onClick={() => selectTopic(topic)}
                              className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 cursor-pointer transition-all"
                            >
                              <div className="flex items-start gap-3">
                                <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center flex-shrink-0">
                                  <Icon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                                </div>
                                <div className="flex-1">
                                  <h3 className="font-medium text-gray-900 dark:text-gray-100">
                                    {topic.title}
                                  </h3>
                                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                    {topic.description}
                                  </p>
                                  <div className="flex items-center gap-2 mt-2">
                                    <Badge variant="outline" size="sm">
                                      {topic.level}
                                    </Badge>
                                    <span className="text-xs text-gray-500">
                                      {topic.duration}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}

              {/* Test Format Selection */}
              {currentMode === 'test' && !selectedTopic && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle>Choose Test Format</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {testFormats.map((test) => {
                          const Icon = test.icon;
                          return (
                            <div
                              key={test.id}
                              onClick={() => startTest(test)}
                              className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 cursor-pointer transition-all"
                            >
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                                  <Icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                                </div>
                                <div className="flex-1">
                                  <h3 className="font-medium text-gray-900 dark:text-gray-100">
                                    {test.title}
                                  </h3>
                                  <p className="text-sm text-gray-600 dark:text-gray-400">
                                    {test.description}
                                  </p>
                                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                                    <span>{test.duration}</span>
                                    <span>{test.parts} parts</span>
                                  </div>
                                </div>
                                <Button>
                                  Start Test
                                </Button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}

              {/* Conversation Interface */}
              {currentMode === 'conversation' && selectedTopic && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Card className="h-[600px] flex flex-col">
                    {/* Header */}
                    <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Avatar
                            fallback="E"
                            size="sm"
                            status="online"
                          />
                          <div>
                            <h3 className="font-medium text-gray-900 dark:text-gray-100">
                              Emma - AI Tutor
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {selectedTopic.title}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedTopic(null)}
                          >
                            Change Topic
                          </Button>
                          <Button variant="outline" size="sm">
                            <Settings className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                      {conversation.map((msg) => (
                        <div
                          key={msg.id}
                          className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div className={`flex items-start gap-2 max-w-[70%] ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                            <Avatar
                              fallback={msg.sender === 'user' ? 'U' : 'E'}
                              size="sm"
                              className={msg.sender === 'user' ? 'bg-primary-500' : 'bg-green-500'}
                            />
                            <div
                              className={`p-3 rounded-lg ${
                                msg.sender === 'user'
                                  ? 'bg-primary-500 text-white'
                                  : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100'
                              }`}
                            >
                              <p className="text-sm">{msg.message}</p>
                              {msg.audioUrl && (
                                <div className="flex items-center gap-2 mt-2">
                                  <Button variant="ghost" size="sm">
                                    <Play className="w-3 h-3" />
                                  </Button>
                                  <span className="text-xs">0:15</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Recording Controls */}
                    <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex items-center justify-center gap-4">
                        {/* Volume Control */}
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setIsMuted(!isMuted)}
                          >
                            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                          </Button>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={volume}
                            onChange={(e) => setVolume(e.target.value)}
                            className="w-20"
                          />
                        </div>

                        {/* Recording Button */}
                        <Button
                          size="lg"
                          variant={isRecording ? 'error' : 'primary'}
                          onClick={isRecording ? stopRecording : startRecording}
                          className="w-20 h-20 rounded-full"
                        >
                          {isRecording ? (
                            <Square className="w-8 h-8" />
                          ) : (
                            <Mic className="w-8 h-8" />
                          )}
                        </Button>

                        {/* Timer */}
                        <div className="text-lg font-mono text-gray-600 dark:text-gray-400">
                          {formatTime(recordingTime)}
                        </div>

                        {/* Additional Controls */}
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">
                            <RotateCcw className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Headphones className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>

                      {/* Recording Status */}
                      {isRecording && (
                        <div className="mt-4 text-center">
                          <Badge variant="error" className="animate-pulse">
                            <Radio className="w-3 h-3 mr-1" />
                            Recording...
                          </Badge>
                        </div>
                      )}
                    </div>
                  </Card>
                </motion.div>
              )}

              {/* Test Interface */}
              {currentMode === 'test' && selectedTopic && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span>{selectedTopic.title}</span>
                        <Button variant="outline" onClick={() => setSelectedTopic(null)}>
                          Change Test
                        </Button>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center py-8">
                        <div className="mb-6">
                          <CircularProgress value={25} size={120} label="Part 1/3" />
                        </div>
                        
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                          Part 1: Introduction and Interview
                        </h3>
                        
                        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 mb-6">
                          <p className="text-gray-700 dark:text-gray-300 mb-4">
                            "Tell me about your hometown. What do you like about living there?"
                          </p>
                          <div className="flex items-center justify-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              <span>Preparation: 1 min</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Mic className="w-4 h-4" />
                              <span>Recording: 2 min</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex justify-center gap-4">
                          <Button size="lg" variant="outline">
                            Preparation Time
                          </Button>
                          <Button size="lg">
                            Start Recording
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Feedback Panel */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5" />
                      Performance Feedback
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Overall Score */}
                      <div className="text-center">
                        <CircularProgress value={feedback.overall} size={80} />
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                          Overall Score
                        </p>
                      </div>

                      {/* Skill Breakdown */}
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Pronunciation</span>
                          <span className="text-sm font-medium">{feedback.pronunciation}%</span>
                        </div>
                        <ProgressBar value={feedback.pronunciation} max={100} size="sm" />

                        <div className="flex justify-between items-center">
                          <span className="text-sm">Fluency</span>
                          <span className="text-sm font-medium">{feedback.fluency}%</span>
                        </div>
                        <ProgressBar value={feedback.fluency} max={100} size="sm" />

                        <div className="flex justify-between items-center">
                          <span className="text-sm">Grammar</span>
                          <span className="text-sm font-medium">{feedback.grammar}%</span>
                        </div>
                        <ProgressBar value={feedback.grammar} max={100} size="sm" />
                      </div>

                      {/* Corrections */}
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">
                          Corrections
                        </h4>
                        <div className="space-y-2">
                          {feedback.corrections.map((correction, index) => (
                            <div key={index} className="p-2 bg-red-50 dark:bg-red-900/20 rounded">
                              <div className="flex items-start gap-2">
                                <AlertCircle className="w-4 h-4 text-red-500 mt-0.5" />
                                <div className="flex-1">
                                  <p className="text-sm text-red-800 dark:text-red-200">
                                    "{correction.original}"
                                  </p>
                                  <p className="text-sm text-green-800 dark:text-green-200">
                                    → "{correction.corrected}"
                                  </p>
                                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                                    {correction.explanation}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Strengths */}
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">
                          Strengths
                        </h4>
                        <div className="space-y-1">
                          {feedback.strengths.map((strength, index) => (
                            <div key={index} className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <span className="text-sm text-gray-700 dark:text-gray-300">
                                {strength}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Improvements */}
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">
                          Areas to Improve
                        </h4>
                        <div className="space-y-1">
                          {feedback.improvements.map((improvement, index) => (
                            <div key={index} className="flex items-center gap-2">
                              <AlertCircle className="w-4 h-4 text-yellow-500" />
                              <span className="text-sm text-gray-700 dark:text-gray-300">
                                {improvement}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Practice Stats */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Practice Stats</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          Total Sessions
                        </span>
                        <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
                          47
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          This Week
                        </span>
                        <span className="text-lg font-bold text-primary-600">
                          5
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          Avg. Score
                        </span>
                        <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
                          82%
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          Streak
                        </span>
                        <span className="text-lg font-bold text-orange-600">
                          3 days 🔥
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SpeakingPracticePage;
