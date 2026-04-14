import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Mic, 
  MicOff, 
  Play, 
  Pause, 
  RotateCcw,
  Volume2,
  MessageCircle,
  User,
  Bot,
  Clock,
  Target,
  Award,
  TrendingUp,
  CheckCircle,
  XCircle,
  AlertCircle,
  ChevronRight,
  ChevronLeft,
  Settings,
  Headphones,
  Video,
  FileText,
  Globe,
  Star,
  Zap,
  BarChart3,
  Users,
  BookOpen,
  Languages,
  Record,
  Square,
  Download,
  Share2
} from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { cn } from '../../utils/cn';

const Speaking = () => {
  const [currentView, setCurrentView] = useState('conversation'); // conversation, pronunciation, shadowing, tests
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTopicIndex, setCurrentTopicIndex] = useState(0);
  const [transcription, setTranscription] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [conversationHistory, setConversationHistory] = useState([]);
  const [selectedDifficulty, setSelectedDifficulty] = useState('intermediate');
  const [selectedAccent, setSelectedAccent] = useState('american');
  const [recordingTime, setRecordingTime] = useState(0);
  const [waveformData, setWaveformData] = useState([]);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const recordingIntervalRef = useRef(null);

  // Sample conversation topics
  const [conversationTopics] = useState([
    {
      id: 1,
      title: 'Job Interview',
      description: 'Practice answering common interview questions',
      level: 'B1',
      type: 'interview',
      duration: '15-20 min',
      aiPersonality: 'professional_interviewer',
      prompt: 'Hello! Thank you for coming in today. Let\'s start with you telling me about yourself and your experience.',
      followUpQuestions: [
        'What are your greatest strengths?',
        'How do you handle pressure at work?',
        'Where do you see yourself in 5 years?',
        'Why are you interested in this position?'
      ],
      vocabularyFocus: ['professional', 'experience', 'skills', 'achievement', 'challenge'],
      grammarFocus: ['present perfect', 'conditional sentences', 'modal verbs']
    },
    {
      id: 2,
      title: 'Daily Conversation',
      description: 'Casual chat about daily life and hobbies',
      level: 'A2',
      type: 'conversation',
      duration: '10-15 min',
      aiPersonality: 'friendly_tutor',
      prompt: 'Hey there! How was your day today? Tell me about something interesting that happened.',
      followUpQuestions: [
        'What do you usually do in your free time?',
        'Do you have any hobbies?',
        'How do you like to relax?',
        'What are your plans for the weekend?'
      ],
      vocabularyFocus: ['hobby', 'relax', 'interesting', 'usually', 'weekend'],
      grammarFocus: ['present simple', 'present continuous', 'past simple']
    },
    {
      id: 3,
      title: 'Business Meeting',
      description: 'Professional business discussion',
      level: 'B2',
      type: 'business',
      duration: '20-25 min',
      aiPersonality: 'business_colleague',
      prompt: 'Good morning! Thanks for joining this meeting. Let\'s discuss the quarterly results and our strategy moving forward.',
      followUpQuestions: [
        'What are your thoughts on these numbers?',
        'How can we improve our performance?',
        'What challenges do you foresee?',
        'What opportunities should we pursue?'
      ],
      vocabularyFocus: ['quarterly', 'strategy', 'performance', 'challenges', 'opportunities'],
      grammarFocus: ['business vocabulary', 'formal language', 'present perfect continuous']
    }
  ]);

  // Pronunciation exercises
  const [pronunciationExercises] = useState([
    {
      id: 1,
      sentence: 'The weather is beautiful today',
      phoneticBreakdown: [
        { phoneme: '/ðə/', word: 'The', userPronunciation: null, accuracy: 0 },
        { phoneme: '/ˈweðər/', word: 'weather', userPronunciation: null, accuracy: 0 },
        { phoneme: '/ɪz/', word: 'is', userPronunciation: null, accuracy: 0 },
        { phoneme: '/ˈbjuːtɪfəl/', word: 'beautiful', userPronunciation: null, accuracy: 0 },
        { phoneme: '/təˈdeɪ/', word: 'today', userPronunciation: null, accuracy: 0 }
      ],
      difficulty: 'A2',
      focusSound: 'TH sounds (/ð/ /θ/)',
      tips: 'Place your tongue between your teeth and blow air through'
    },
    {
      id: 2,
      sentence: 'I think it\'s important to practice regularly',
      phoneticBreakdown: [
        { phoneme: '/aɪ/', word: 'I', userPronunciation: null, accuracy: 0 },
        { phoneme: '/θɪŋk/', word: 'think', userPronunciation: null, accuracy: 0 },
        { phoneme: '/ɪts/', word: 'it\'s', userPronunciation: null, accuracy: 0 },
        { phoneme: '/ɪmˈpɔrtənt/', word: 'important', userPronunciation: null, accuracy: 0 },
        { phoneme: '/tuː/', word: 'to', userPronunciation: null, accuracy: 0 },
        { phoneme: '/ˈpræktɪs/', word: 'practice', userPronunciation: null, accuracy: 0 },
        { phoneme: '/ˈreɡjələrli/', word: 'regularly', userPronunciation: null, accuracy: 0 }
      ],
      difficulty: 'B1',
      focusSound: 'TH sounds and R',
      tips: 'Focus on clear TH sounds and proper R pronunciation'
    }
  ]);

  // Shadowing exercises
  const [shadowingExercises] = useState([
    {
      id: 1,
      title: 'News Report',
      audioUrl: '/api/audio/news-report.mp3',
      transcript: 'Good evening. Breaking news from around the world. Scientists have discovered a new species of deep-sea fish that glows in the dark.',
      duration: '2:30',
      level: 'B2',
      topic: 'Current Events',
      phrases: [
        { text: 'Good evening', start: 0, end: 1.2 },
        { text: 'Breaking news', start: 1.5, end: 2.3 },
        { text: 'around the world', start: 2.5, end: 3.8 }
      ]
    },
    {
      id: 2,
      title: 'TED Talk Excerpt',
      audioUrl: '/api/audio/ted-talk.mp3',
      transcript: 'The most successful people are not those who never fail, but those who never quit. Failure is not the opposite of success.',
      duration: '3:15',
      level: 'C1',
      topic: 'Motivation',
      phrases: [
        { text: 'The most successful people', start: 0, end: 2.1 },
        { text: 'never fail', start: 3.2, end: 4.0 },
        { text: 'never quit', start: 5.1, end: 5.8 }
      ]
    }
  ]);

  const [speakingTests] = useState([
    {
      id: 1,
      title: 'IELTS Speaking Test',
      parts: [
        {
          part: 1,
          name: 'Introduction & Interview',
          duration: '4-5 min',
          questions: [
            'Do you work or study?',
            'What do you like about your job/studies?',
            'How do you usually spend your weekends?'
          ]
        },
        {
          part: 2,
          name: 'Individual Long Turn',
          duration: '3-4 min',
          cueCard: 'Describe a place you would like to visit',
          points: ['Where it is', 'What you would do there', 'Why you want to visit']
        },
        {
          part: 3,
          name: 'Two-way Discussion',
          duration: '4-5 min',
          questions: [
            'How important is tourism for your country?',
            'What are the benefits of traveling?'
          ]
        }
      ],
      level: 'B2-C1',
      estimatedScore: null
    },
    {
      id: 2,
      title: 'TOEFL Speaking Test',
      tasks: [
        {
          task: 1,
          name: 'Independent Speaking',
          duration: '45 sec',
          prompt: 'Describe your favorite hobby and explain why you enjoy it.'
        },
        {
          task: 2,
          name: 'Integrated Speaking',
          duration: '60 sec',
          prompt: 'Summarize a short reading passage and audio clip about environmental protection.'
        }
      ],
      level: 'B2-C1',
      estimatedScore: null
    }
  ]);

  const [stats, setStats] = useState({
    totalSessions: 45,
    totalMinutes: 720,
    averageSessionDuration: 16,
    pronunciationAccuracy: 78,
    fluencyScore: 82,
    vocabularyUsage: 65,
    currentStreak: 7,
    bestStreak: 12
  });

  const getCurrentTopic = () => {
    return conversationTopics[currentTopicIndex];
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
        // Here you would send the audio to your backend for transcription
        handleTranscriptionComplete(audioBlob);
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
      setRecordingTime(0);
      
      // Start recording timer
      recordingIntervalRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);

      // Generate waveform visualization
      generateWaveform();
    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert('Please allow microphone access to use this feature.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
      
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current);
      }
    }
  };

  const generateWaveform = () => {
    // Generate random waveform data for visualization
    const waveform = Array.from({ length: 50 }, () => Math.random() * 100);
    setWaveformData(waveform);
  };

  const handleTranscriptionComplete = async (audioBlob) => {
    // Simulate transcription and AI response
    setTimeout(() => {
      const mockTranscription = "I think the weather is really nice today and I'm planning to go outside later";
      setTranscription(mockTranscription);
      
      // Simulate AI response
      setTimeout(() => {
        const mockResponse = "That sounds wonderful! What outdoor activities do you enjoy? I love going for walks in the park when the weather is nice.";
        setAiResponse(mockResponse);
        
        // Add to conversation history
        setConversationHistory(prev => [
          ...prev,
          { type: 'user', text: mockTranscription, timestamp: new Date() },
          { type: 'ai', text: mockResponse, timestamp: new Date() }
        ]);
        
        // Generate feedback
        setFeedback({
          pronunciation: 85,
          fluency: 78,
          grammar: 92,
          vocabulary: 80,
          overall: 84,
          suggestions: [
            'Great job! Your pronunciation is clear.',
            'Try to use more varied vocabulary.',
            'Your grammar is excellent.'
          ]
        });
      }, 1500);
    }, 1000);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-success-600';
    if (score >= 80) return 'text-primary-600';
    if (score >= 70) return 'text-warning-600';
    return 'text-error-600';
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Speaking Practice</h1>
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <Mic className="w-4 h-4" />
                <span>{stats.totalSessions} sessions</span>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Difficulty Selector */}
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 border-0 text-sm"
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
              
              {/* Accent Selector */}
              <select
                value={selectedAccent}
                onChange={(e) => setSelectedAccent(e.target.value)}
                className="px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 border-0 text-sm"
              >
                <option value="american">American</option>
                <option value="british">British</option>
                <option value="australian">Australian</option>
              </select>
              
              <Button variant="outline">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {[
              { id: 'conversation', label: 'AI Conversation', icon: MessageCircle },
              { id: 'pronunciation', label: 'Pronunciation', icon: Volume2 },
              { id: 'shadowing', label: 'Shadowing', icon: Headphones },
              { id: 'tests', label: 'Speaking Tests', icon: FileText }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCurrentView(tab.id)}
                className={cn(
                  "flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors",
                  currentView === tab.id
                    ? "border-primary-500 text-primary-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                )}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* AI Conversation View */}
        {currentView === 'conversation' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Conversation Area */}
            <div className="lg:col-span-2">
              <Card className="p-6">
                {/* Topic Header */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                        {getCurrentTopic().title}
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400">{getCurrentTopic().description}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-700">
                        {getCurrentTopic().level}
                      </span>
                      <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700">
                        {getCurrentTopic().duration}
                      </span>
                    </div>
                  </div>
                  
                  {/* AI Partner Info */}
                  <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                      <Bot className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">AI Tutor</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {getCurrentTopic().aiPersonality.replace('_', ' ')}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Conversation Messages */}
                <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                  {/* AI Initial Message */}
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-primary-600" />
                    </div>
                    <div className="flex-1">
                      <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-3">
                        <p className="text-gray-900 dark:text-white">{getCurrentTopic().prompt}</p>
                      </div>
                      <span className="text-xs text-gray-500 mt-1">AI Tutor</span>
                    </div>
                  </div>

                  {/* Conversation History */}
                  {conversationHistory.map((message, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
                        message.type === 'user' 
                          ? "bg-blue-100" 
                          : "bg-primary-100"
                      )}>
                        {message.type === 'user' ? (
                          <User className="w-4 h-4 text-blue-600" />
                        ) : (
                          <Bot className="w-4 h-4 text-primary-600" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className={cn(
                          "rounded-lg p-3",
                          message.type === 'user'
                            ? "bg-blue-500 text-white ml-auto max-w-xs"
                            : "bg-gray-100 dark:bg-gray-700 max-w-xs"
                        )}>
                          <p>{message.text}</p>
                        </div>
                        <span className="text-xs text-gray-500 mt-1">
                          {message.type === 'user' ? 'You' : 'AI Tutor'}
                        </span>
                      </div>
                    </div>
                  ))}

                  {/* Current Transcription */}
                  {transcription && (
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <User className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <div className="bg-blue-500 text-white rounded-lg p-3 max-w-xs">
                          <p>{transcription}</p>
                        </div>
                        <span className="text-xs text-gray-500 mt-1">You</span>
                      </div>
                    </div>
                  )}

                  {/* AI Response */}
                  {aiResponse && (
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                        <Bot className="w-4 h-4 text-primary-600" />
                      </div>
                      <div className="flex-1">
                        <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-3 max-w-xs">
                          <p>{aiResponse}</p>
                        </div>
                        <span className="text-xs text-gray-500 mt-1">AI Tutor</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Voice Recording Interface */}
                <div className="space-y-4">
                  {/* Recording Status */}
                  {isRecording && (
                    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                          <span className="text-red-700 dark:text-red-300 font-medium">Recording...</span>
                          <span className="text-red-600 dark:text-red-400">{formatTime(recordingTime)}</span>
                        </div>
                        <Button variant="outline" size="sm" onClick={stopRecording}>
                          <Square className="w-4 h-4 mr-2" />
                          Stop
                        </Button>
                      </div>
                      
                      {/* Waveform Visualization */}
                      <div className="mt-3 flex items-center justify-center gap-1">
                        {waveformData.map((height, index) => (
                          <div
                            key={index}
                            className="w-1 bg-red-500 rounded-full"
                            style={{ height: `${height}%` }}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Recording Button */}
                  <div className="flex justify-center">
                    <button
                      onClick={isRecording ? stopRecording : startRecording}
                      className={cn(
                        "w-20 h-20 rounded-full flex items-center justify-center transition-all duration-200",
                        isRecording 
                          ? "bg-red-500 hover:bg-red-600 text-white" 
                          : "bg-primary-500 hover:bg-primary-600 text-white hover:scale-105"
                      )}
                    >
                      {isRecording ? (
                        <Square className="w-8 h-8" />
                      ) : (
                        <Mic className="w-8 h-8" />
                      )}
                    </button>
                  </div>
                  
                  <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                    {isRecording ? 'Release to stop recording' : 'Hold to speak'}
                  </p>
                </div>

                {/* Feedback Panel */}
                {feedback && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6"
                  >
                    <Card className="p-6">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Session Feedback</h3>
                      
                      {/* Score Breakdown */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        <div className="text-center">
                          <div className={cn("text-2xl font-bold mb-1", getScoreColor(feedback.pronunciation))}>
                            {feedback.pronunciation}%
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">Pronunciation</div>
                        </div>
                        <div className="text-center">
                          <div className={cn("text-2xl font-bold mb-1", getScoreColor(feedback.fluency))}>
                            {feedback.fluency}%
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">Fluency</div>
                        </div>
                        <div className="text-center">
                          <div className={cn("text-2xl font-bold mb-1", getScoreColor(feedback.grammar))}>
                            {feedback.grammar}%
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">Grammar</div>
                        </div>
                        <div className="text-center">
                          <div className={cn("text-2xl font-bold mb-1", getScoreColor(feedback.vocabulary))}>
                            {feedback.vocabulary}%
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">Vocabulary</div>
                        </div>
                      </div>
                      
                      {/* Overall Score */}
                      <div className="text-center mb-6">
                        <div className={cn("text-4xl font-bold mb-2", getScoreColor(feedback.overall))}>
                          {feedback.overall}%
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Overall Score</div>
                      </div>
                      
                      {/* Suggestions */}
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white mb-2">Suggestions for Improvement</h4>
                        <ul className="space-y-2">
                          {feedback.suggestions.map((suggestion, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <CheckCircle className="w-4 h-4 text-success-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700 dark:text-gray-300">{suggestion}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Card>
                  </motion.div>
                )}
              </Card>

              {/* Topic Navigation */}
              <div className="flex items-center justify-between mt-6">
                <Button 
                  variant="outline" 
                  onClick={() => setCurrentTopicIndex(Math.max(0, currentTopicIndex - 1))}
                  disabled={currentTopicIndex === 0}
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Previous Topic
                </Button>
                
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <span>{currentTopicIndex + 1}</span>
                  <span>/</span>
                  <span>{conversationTopics.length}</span>
                </div>
                
                <Button 
                  variant="outline" 
                  onClick={() => setCurrentTopicIndex(Math.min(conversationTopics.length - 1, currentTopicIndex + 1))}
                  disabled={currentTopicIndex === conversationTopics.length - 1}
                >
                  Next Topic
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Current Topic Details */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Topic Details</h3>
                <div className="space-y-3">
                  <div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white mb-1">Vocabulary Focus</div>
                    <div className="flex flex-wrap gap-1">
                      {getCurrentTopic().vocabularyFocus.map((word, index) => (
                        <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                          {word}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white mb-1">Grammar Focus</div>
                    <div className="flex flex-wrap gap-1">
                      {getCurrentTopic().grammarFocus.map((grammar, index) => (
                        <span key={index} className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">
                          {grammar}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>

              {/* Session Stats */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Your Stats</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Sessions</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{stats.totalSessions}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Minutes</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{stats.totalMinutes}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Current Streak</span>
                    <span className="text-sm font-medium text-orange-600">{stats.currentStreak} days 🔥</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Avg Accuracy</span>
                    <span className="text-sm font-medium text-primary-600">{stats.pronunciationAccuracy}%</span>
                  </div>
                </div>
              </Card>

              {/* Quick Actions */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="w-4 h-4 mr-2" />
                    Download Session
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share Progress
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Review Vocabulary
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Pronunciation View */}
        {currentView === 'pronunciation' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Pronunciation Exercise */}
            <div>
              <Card className="p-6 mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Pronunciation Practice</h2>
                
                {pronunciationExercises.map((exercise, index) => (
                  <div key={exercise.id} className="mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        Exercise {index + 1}
                      </h3>
                      <span className="px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-700">
                        {exercise.difficulty}
                      </span>
                    </div>
                    
                    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-4">
                      <p className="text-lg text-gray-900 dark:text-white mb-2">{exercise.sentence}</p>
                      <button className="flex items-center gap-2 text-primary-600 hover:text-primary-700">
                        <Volume2 className="w-4 h-4" />
                        Listen to example
                      </button>
                    </div>
                    
                    <div className="mb-4">
                      <h4 className="font-medium text-gray-900 dark:text-white mb-2">Focus Sound: {exercise.focusSound}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{exercise.tips}</p>
                    </div>
                    
                    <div className="space-y-2">
                      {exercise.phoneticBreakdown.map((phoneme, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-sm text-gray-600 dark:text-gray-400">
                              {phoneme.phoneme}
                            </span>
                            <span className="text-gray-900 dark:text-white">{phoneme.word}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            {phoneme.accuracy > 0 && (
                              <div className="flex items-center gap-1">
                                <div className="w-20 bg-gray-200 rounded-full h-2">
                                  <div 
                                    className={cn(
                                      "h-2 rounded-full",
                                      phoneme.accuracy >= 80 ? "bg-success-500" :
                                      phoneme.accuracy >= 60 ? "bg-warning-500" :
                                      "bg-error-500"
                                    )}
                                    style={{ width: `${phoneme.accuracy}%` }}
                                  />
                                </div>
                                <span className="text-xs text-gray-600 dark:text-gray-400">
                                  {phoneme.accuracy}%
                                </span>
                              </div>
                            )}
                            <Button size="sm" variant="outline">
                              <Mic className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </Card>
            </div>

            {/* Progress & Stats */}
            <div>
              <Card className="p-6 mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Pronunciation Progress</h3>
                
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Overall Accuracy</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{stats.pronunciationAccuracy}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full"
                        style={{ width: `${stats.pronunciationAccuracy}%` }}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Fluency Score</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{stats.fluencyScore}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-success-500 to-success-600 h-2 rounded-full"
                        style={{ width: `${stats.fluencyScore}%` }}
                      />
                    </div>
                  </div>
                </div>
              </Card>

              {/* Problem Sounds */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Problem Sounds</h3>
                <div className="space-y-3">
                  {[
                    { sound: 'TH sounds (/θ/ /ð/)', accuracy: 45, practice: 'High' },
                    { sound: 'R sound (/r/)', accuracy: 78, practice: 'Medium' },
                    { sound: 'V vs W (/v/ /w/)', accuracy: 82, practice: 'Low' }
                  ].map((problem, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white">{problem.sound}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Accuracy: {problem.accuracy}%</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={cn(
                          "px-2 py-1 rounded-full text-xs font-medium",
                          problem.practice === 'High' ? "bg-red-100 text-red-700" :
                          problem.practice === 'Medium' ? "bg-yellow-100 text-yellow-700" :
                          "bg-green-100 text-green-700"
                        )}>
                          {problem.practice} priority
                        </span>
                        <Button size="sm" variant="outline">
                          Practice
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Shadowing View */}
        {currentView === 'shadowing' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Shadowing Exercise */}
            <div className="lg:col-span-2">
              <Card className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Shadowing Practice</h2>
                
                {shadowingExercises.map((exercise, index) => (
                  <div key={exercise.id} className="mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {exercise.title}
                      </h3>
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-700">
                          {exercise.level}
                        </span>
                        <span className="text-sm text-gray-600 dark:text-gray-400">{exercise.duration}</span>
                      </div>
                    </div>
                    
                    {/* Audio Player */}
                    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-4">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <button className="w-12 h-12 rounded-full bg-primary-500 text-white flex items-center justify-center hover:bg-primary-600 transition-colors">
                            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                          </button>
                          <div>
                            <div className="text-sm font-medium text-gray-900 dark:text-white">Audio Player</div>
                            <div className="text-xs text-gray-600 dark:text-gray-400">0:00 / {exercise.duration}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                            <RotateCcw className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                          </button>
                          <button className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                            <Volume2 className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                          </button>
                        </div>
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="w-1/3 bg-primary-500 h-2 rounded-full" />
                      </div>
                    </div>
                    
                    {/* Transcript */}
                    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-4">
                      <h4 className="font-medium text-gray-900 dark:text-white mb-2">Transcript</h4>
                      <p className="text-gray-700 dark:text-gray-300 mb-3">{exercise.transcript}</p>
                      <div className="flex flex-wrap gap-2">
                        {exercise.phrases.map((phrase, index) => (
                          <button
                            key={index}
                            className="px-3 py-1 bg-white dark:bg-gray-600 rounded text-sm hover:bg-gray-100 dark:hover:bg-gray-500 transition-colors"
                          >
                            {phrase.text}
                          </button>
                        ))}
                      </div>
                    </div>
                    
                    {/* Recording Section */}
                    <div className="border-t border-gray-200 dark:border-gray-600 pt-4">
                      <h4 className="font-medium text-gray-900 dark:text-white mb-3">Your Turn</h4>
                      <div className="flex justify-center mb-4">
                        <button
                          className={cn(
                            "w-16 h-16 rounded-full flex items-center justify-center transition-all duration-200",
                            isRecording 
                              ? "bg-red-500 hover:bg-red-600 text-white" 
                              : "bg-primary-500 hover:bg-primary-600 text-white hover:scale-105"
                          )}
                        >
                          {isRecording ? (
                            <Square className="w-6 h-6" />
                          ) : (
                            <Mic className="w-6 h-6" />
                          )}
                        </button>
                      </div>
                      <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                        {isRecording ? 'Recording... Click to stop' : 'Click to start recording'}
                      </p>
                    </div>
                  </div>
                ))}
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Shadowing Tips */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Shadowing Tips</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <p className="text-sm text-blue-800 dark:text-blue-200">
                      Listen carefully to the rhythm and intonation
                    </p>
                  </div>
                  <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <p className="text-sm text-green-800 dark:text-green-200">
                      Try to match the speaker's speed and emotion
                    </p>
                  </div>
                  <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <p className="text-sm text-purple-800 dark:text-purple-200">
                      Start with short phrases and gradually increase length
                    </p>
                  </div>
                </div>
              </Card>

              {/* Progress */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Your Progress</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Sessions Completed</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">12</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Average Score</span>
                    <span className="text-sm font-medium text-primary-600">85%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Time Practiced</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">3.5 hours</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Speaking Tests View */}
        {currentView === 'tests' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Test Selection */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Speaking Tests</h2>
              
              <div className="space-y-4">
                {speakingTests.map((test) => (
                  <Card key={test.id} className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{test.title}</h3>
                      <span className="px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-700">
                        {test.level}
                      </span>
                    </div>
                    
                    <div className="space-y-3 mb-4">
                      {test.parts ? (
                        test.parts.map((part, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">Part {part.part}</div>
                              <div className="text-sm text-gray-600 dark:text-gray-400">{part.name}</div>
                              <div className="text-xs text-gray-500">{part.duration}</div>
                            </div>
                            <ChevronRight className="w-5 h-5 text-gray-400" />
                          </div>
                        ))
                      ) : (
                        test.tasks.map((task, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">Task {task.task}</div>
                              <div className="text-sm text-gray-600 dark:text-gray-400">{task.name}</div>
                              <div className="text-xs text-gray-500">{task.duration}</div>
                            </div>
                            <ChevronRight className="w-5 h-5 text-gray-400" />
                          </div>
                        ))
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        Estimated duration: {test.parts ? '11-14 minutes' : '1-2 minutes'}
                      </div>
                      <Button>
                        Start Test
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Test History */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Tests</h3>
                <div className="space-y-3">
                  {[
                    { name: 'IELTS Speaking', date: '2 days ago', score: 7.5, band: 'B2' },
                    { name: 'TOEFL Speaking', date: '1 week ago', score: 24, band: 'B2' },
                    { name: 'IELTS Speaking', date: '2 weeks ago', score: 7.0, band: 'B2' }
                  ].map((test, index) => (
                    <div key={index} className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-gray-900 dark:text-white">{test.name}</span>
                        <span className="text-xs text-gray-500">{test.date}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Score: {test.score}</span>
                        <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700">
                          {test.band}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Test Tips */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Test Tips</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                    <p className="text-sm text-yellow-800 dark:text-yellow-200">
                      Speak clearly and at a natural pace
                    </p>
                  </div>
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <p className="text-sm text-blue-800 dark:text-blue-200">
                      Use a variety of vocabulary and grammar
                    </p>
                  </div>
                  <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <p className="text-sm text-green-800 dark:text-green-200">
                      Stay on topic and answer directly
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Speaking;
