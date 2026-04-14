import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Send, 
  Mic, 
  MicOff, 
  Volume2, 
  Settings, 
  Plus, 
  Star, 
  History, 
  MessageCircle, 
  User, 
  Bot, 
  Camera, 
  Image as ImageIcon, 
  Smile, 
  Globe, 
  Award, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  BookOpen, 
  Target, 
  Zap
} from 'lucide-react';
import { chatbotService } from '../../api/services/chatbotService';

const ChatbotPage = () => {
  const navigate = useNavigate();
  const [currentAI, setCurrentAI] = useState('emma');
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [voiceMode, setVoiceMode] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showSituationModal, setShowSituationModal] = useState(false);
  const [showCorrectionModal, setShowCorrectionModal] = useState(false);
  const [currentCorrection, setCurrentCorrection] = useState(null);
  const [suggestedReplies, setSuggestedReplies] = useState([]);
  const [conversationStats, setConversationStats] = useState(null);
  const [showSummary, setShowSummary] = useState(false);
  
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  const aiPersonalities = [
    {
      id: 'emma',
      name: 'Emma',
      role: 'Friendly Teacher',
      description: 'Patient and encouraging, great for beginners',
      avatar: '/avatars/emma.png',
      online: true,
      rating: 4.9,
      chats: 234,
      color: 'bg-blue-500'
    },
    {
      id: 'alex',
      name: 'Alex',
      role: 'Casual Friend',
      description: 'Relaxed conversation, everyday English',
      avatar: '/avatars/alex.png',
      online: true,
      rating: 4.7,
      chats: 189,
      color: 'bg-green-500'
    },
    {
      id: 'david',
      name: 'David',
      role: 'Business Professional',
      description: 'Formal English, business situations',
      avatar: '/avatars/david.png',
      online: true,
      rating: 4.8,
      chats: 156,
      color: 'bg-purple-500'
    },
    {
      id: 'sophia',
      name: 'Sophia',
      role: 'Grammar Coach',
      description: 'Focused on corrections and explanations',
      avatar: '/avatars/sophia.png',
      online: true,
      rating: 4.9,
      chats: 201,
      color: 'bg-orange-500'
    }
  ];

  const practiceTopics = [
    { id: 'daily', name: '💬 Daily Conversation', icon: MessageCircle },
    { id: 'travel', name: '✈️ Travel & Tourism', icon: Globe },
    { id: 'business', name: '💼 Business English', icon: Target },
    { id: 'interview', name: '🎯 Job Interview', icon: Award },
    { id: 'shopping', name: '🛍️ Shopping', icon: Star },
    { id: 'restaurant', name: '🍽️ Restaurant', icon: BookOpen },
    { id: 'debate', name: '🗣️ Debate Mode', icon: TrendingUp }
  ];

  const conversationHistory = [
    {
      id: 1,
      ai: 'emma',
      preview: "Emma: Let's talk about your hobbies...",
      messageCount: 15,
      time: 'Today',
      timestamp: new Date()
    },
    {
      id: 2,
      ai: 'alex',
      preview: "Alex: How was your weekend?",
      messageCount: 8,
      time: 'Yesterday',
      timestamp: new Date(Date.now() - 86400000)
    },
    {
      id: 3,
      ai: 'david',
      preview: "David: Let's practice job interview...",
      messageCount: 22,
      time: '3 days ago',
      timestamp: new Date(Date.now() - 259200000)
    }
  ];

  const situations = [
    {
      id: 'restaurant',
      name: 'At a Restaurant',
      icon: '🍽️',
      description: 'Practice ordering food, asking questions, paying bill',
      difficulty: 2,
      color: 'bg-green-100 text-green-800'
    },
    {
      id: 'airport',
      name: 'At the Airport',
      icon: '✈️',
      description: 'Check-in, security, boarding, asking directions',
      difficulty: 3,
      color: 'bg-blue-100 text-blue-800'
    },
    {
      id: 'hotel',
      name: 'Hotel Check-in',
      icon: '🏨',
      description: 'Booking room, complaints, requests, checkout',
      difficulty: 2,
      color: 'bg-purple-100 text-purple-800'
    },
    {
      id: 'shopping',
      name: 'Shopping',
      icon: '🛍️',
      description: 'Asking prices, sizes, colors, trying items',
      difficulty: 1,
      color: 'bg-yellow-100 text-yellow-800'
    },
    {
      id: 'doctor',
      name: "Doctor's Visit",
      icon: '🏥',
      description: 'Describing symptoms, understanding diagnosis',
      difficulty: 3,
      color: 'bg-red-100 text-red-800'
    },
    {
      id: 'interview',
      name: 'Job Interview',
      icon: '💼',
      description: 'Answering questions, describing experience',
      difficulty: 4,
      color: 'bg-indigo-100 text-indigo-800'
    }
  ];

  useEffect(() => {
    // Initialize with greeting from current AI
    const greeting = getAIGreeting(currentAI);
    setMessages([{
      id: 1,
      isUser: false,
      text: greeting,
      timestamp: new Date(),
      ai: currentAI
    }]);
  }, [currentAI]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getAIGreeting = (aiId) => {
    const ai = aiPersonalities.find(p => p.id === aiId);
    return ai ? `Hi! I'm ${ai.name}, your ${ai.role}. ${ai.description} How can I help you today?` : "Hello! How can I help you with your English today?";
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const selectAI = (aiId) => {
    setCurrentAI(aiId);
    const greeting = getAIGreeting(aiId);
    setMessages([{
      id: Date.now(),
      isUser: false,
      text: greeting,
      timestamp: new Date(),
      ai: aiId
    }]);
  };

  const startTopic = (topicId) => {
    const topic = practiceTopics.find(t => t.id === topicId);
    if (topic) {
      const topicMessage = `Let's practice ${topic.name}! I'll help you improve your English in this area. What would you like to talk about?`;
      setMessages(prev => [...prev, {
        id: Date.now(),
        isUser: false,
        text: topicMessage,
        timestamp: new Date(),
        ai: currentAI
      }]);
    }
  };

  const startSituation = (situationId) => {
    const situation = situations.find(s => s.id === situationId);
    if (situation) {
      setShowSituationModal(false);
      const situationMessage = `Great choice! Let's practice: ${situation.name}. I'll be the ${getSituationRole(situationId)}. Ready to start?`;
      setMessages(prev => [...prev, {
        id: Date.now(),
        isUser: false,
        text: situationMessage,
        timestamp: new Date(),
        ai: currentAI
      }]);
    }
  };

  const getSituationRole = (situationId) => {
    const roles = {
      restaurant: 'waiter',
      airport: 'airport staff',
      hotel: 'front desk clerk',
      shopping: 'shop assistant',
      doctor: 'doctor',
      interview: 'interviewer'
    };
    return roles[situationId] || 'assistant';
  };

  const sendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage = {
      id: Date.now(),
      isUser: true,
      text: inputText.trim(),
      timestamp: new Date(),
      ai: currentAI
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    try {
      // Simulate AI response
      setTimeout(() => {
        const aiResponse = generateAIResponse(inputText, currentAI);
        const aiMessage = {
          id: Date.now() + 1,
          isUser: false,
          text: aiResponse.text,
          timestamp: new Date(),
          ai: currentAI,
          corrections: aiResponse.corrections,
          suggestions: aiResponse.suggestions
        };

        setMessages(prev => [...prev, aiMessage]);
        
        if (aiResponse.suggestions) {
          setSuggestedReplies(aiResponse.suggestions);
        }
        
        if (aiResponse.corrections) {
          setCurrentCorrection(aiResponse.corrections);
          setShowCorrectionModal(true);
        }
        
        setIsTyping(false);
      }, 1500);
    } catch (error) {
      console.error('Message error:', error);
      setIsTyping(false);
    }
  };

  const generateAIResponse = (userInput, aiId) => {
    const ai = aiPersonalities.find(p => p.id === aiId);
    const input = userInput.toLowerCase();
    
    // Simple response generation based on AI personality and input
    let response = {
      text: `That's interesting! As your ${ai?.role}, I'd like to help you with that. Can you tell me more?`,
      corrections: null,
      suggestions: null
    };

    // Check for common grammar mistakes
    if (input.includes(' i ')) {
      response = {
        text: "I notice you used 'i' instead of 'I'. In English, 'I' is always capitalized when it's a pronoun. Try saying: " + userInput.replace(/ i /g, ' I '),
        corrections: {
          original: userInput,
          corrected: userInput.replace(/ i /g, ' I '),
          errors: [{
            type: 'Capitalization',
            description: 'The pronoun "I" should always be capitalized',
            example: 'I am learning English.'
          }],
          rule: {
            title: 'Capitalization Rules',
            explanation: 'In English, the pronoun "I" is always capitalized, regardless of its position in a sentence.',
            slug: 'capitalization'
          }
        },
        suggestions: ['Can you give me another example?', 'What about other pronouns?']
      };
    }

    // Generate contextual responses
    if (input.includes('hello') || input.includes('hi')) {
      response.text = `Hello there! ${ai?.name} here. How are you doing today?`;
      response.suggestions = ["I'm doing great, thanks!", "I'm a bit tired", "I'm excited to learn!"];
    }

    if (input.includes('how are you')) {
      response.text = `I'm doing wonderfully, thank you for asking! I'm always ready to help you practice English. How about you?`;
      response.suggestions = ["I'm doing great!", "I'm a bit nervous", "I'm ready to learn!"];
    }

    if (input.includes('help') || input.includes('practice')) {
      response.text = `I'd love to help you practice! We can work on conversation, grammar, pronunciation, or specific situations. What would you like to focus on?`;
      response.suggestions = ["Let's practice conversation", "I need help with grammar", "Can we do pronunciation?"];
    }

    return response;
  };

  const sendSuggestion = (suggestion) => {
    setInputText(suggestion);
    setSuggestedReplies([]);
  };

  const toggleVoiceMode = () => {
    setVoiceMode(!voiceMode);
  };

  const startVoiceInput = () => {
    if (!isRecording) {
      setIsRecording(true);
      // Start voice recognition
      setTimeout(() => {
        setIsRecording(false);
        setInputText("Voice input would appear here");
      }, 3000);
    } else {
      setIsRecording(false);
    }
  };

  const playAudio = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      speechSynthesis.speak(utterance);
    }
  };

  const startNewChat = () => {
    const greeting = getAIGreeting(currentAI);
    setMessages([{
      id: Date.now(),
      isUser: false,
      text: greeting,
      timestamp: new Date(),
      ai: currentAI
    }]);
    setConversationStats(null);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const endConversation = () => {
    const stats = {
      messages: messages.length,
      duration: '12:35',
      words: 125,
      accuracy: 92,
      rewards: {
        coins: 25,
        xp: 50,
        badge: 'Conversation Master'
      }
    };
    setConversationStats(stats);
    setShowSummary(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex">
      {/* Sidebar */}
      <div className="w-80 bg-white shadow-lg flex flex-col">
        {/* AI Profiles */}
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose AI Assistant</h3>
          <div className="space-y-3">
            {aiPersonalities.map((ai) => (
              <div
                key={ai.id}
                onClick={() => selectAI(ai.id)}
                className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                  currentAI === ai.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center">
                  <div className="relative">
                    <div className={`w-12 h-12 ${ai.color} rounded-full flex items-center justify-center text-white font-bold`}>
                      {ai.name[0]}
                    </div>
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                  </div>
                  <div className="ml-3 flex-1">
                    <div className="font-medium text-gray-900">{ai.name}</div>
                    <div className="text-sm text-gray-600">{ai.role}</div>
                    <div className="text-xs text-gray-500 mt-1">{ai.description}</div>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                  <span>⭐ {ai.rating}</span>
                  <span>💬 {ai.chats}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Topics */}
        <div className="p-6 border-b flex-1 overflow-y-auto">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Practice Topics</h3>
          <div className="space-y-2">
            {practiceTopics.map((topic) => (
              <button
                key={topic.id}
                onClick={() => startTopic(topic.id)}
                className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center">
                  <topic.icon className="w-5 h-5 mr-3 text-blue-600" />
                  <span className="text-sm font-medium text-gray-900">{topic.name}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* History */}
        <div className="p-6 border-b">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Chat History</h3>
            <button className="text-sm text-blue-600 hover:text-blue-800">View All</button>
          </div>
          <div className="space-y-3">
            {conversationHistory.map((chat) => (
              <div
                key={chat.id}
                className="p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-gray-500">{chat.time}</span>
                  <span className="text-xs text-gray-500">{chat.messageCount} messages</span>
                </div>
                <div className="text-sm text-gray-700 truncate">{chat.preview}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="p-6">
          <button
            onClick={() => setShowSituationModal(true)}
            className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors mb-2"
          >
            🎭 Situation Practice
          </button>
          <button
            onClick={endConversation}
            className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            📊 End Conversation
          </button>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white shadow-sm border-b px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className={`w-10 h-10 ${aiPersonalities.find(ai => ai.id === currentAI)?.color} rounded-full flex items-center justify-center text-white font-bold mr-3`}>
                {aiPersonalities.find(ai => ai.id === currentAI)?.name[0]}
              </div>
              <div>
                <div className="font-medium text-gray-900">
                  {aiPersonalities.find(ai => ai.id === currentAI)?.name}
                </div>
                <div className="text-sm text-gray-600 flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                  Online
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={toggleVoiceMode}
                className={`p-2 rounded-lg transition-colors ${
                  voiceMode
                    ? 'bg-blue-100 text-blue-600'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {voiceMode ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
              </button>
              <button className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200">
                <Settings className="w-5 h-5" />
              </button>
              <button
                onClick={startNewChat}
                className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                + New Chat
              </button>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-start space-x-3 ${
                  message.isUser ? 'justify-end' : 'justify-start'
                }`}
              >
                {!message.isUser && (
                  <div className={`w-8 h-8 ${aiPersonalities.find(ai => ai.id === message.ai)?.color} rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
                    {aiPersonalities.find(ai => ai.id === message.ai)?.name[0]}
                  </div>
                )}
                
                <div className={`max-w-lg ${
                  message.isUser ? 'order-1' : ''
                }`}>
                  <div
                    className={`px-4 py-3 rounded-2xl ${
                      message.isUser
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{message.text}</p>
                    
                    {message.corrections && (
                      <div className="mt-2 p-2 bg-yellow-100 rounded-lg">
                        <div className="flex items-center text-yellow-800 text-sm">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          <span className="font-medium">Grammar Tip:</span>
                        </div>
                        <p className="text-yellow-700 text-sm mt-1">
                          Better: "{message.corrections.corrected}"
                        </p>
                      </div>
                    )}
                  </div>
                  
                  <div className={`flex items-center justify-between mt-1 text-xs text-gray-500 ${
                    message.isUser ? 'text-right' : ''
                  }`}>
                    <span>{formatTime(message.timestamp)}</span>
                    {!message.isUser && (
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => playAudio(message.text)}
                          className="hover:text-gray-700"
                        >
                          <Volume2 className="w-3 h-3" />
                        </button>
                        <button className="hover:text-gray-700">
                          <Globe className="w-3 h-3" />
                        </button>
                        <button className="hover:text-gray-700">
                          <Star className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                
                {message.isUser && (
                  <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 text-sm font-bold flex-shrink-0 order-2">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}
            
            {isTyping && (
              <div className="flex items-start space-x-3">
                <div className={`w-8 h-8 ${aiPersonalities.find(ai => ai.id === currentAI)?.color} rounded-full flex items-center justify-center text-white text-sm font-bold`}>
                  {aiPersonalities.find(ai => ai.id === currentAI)?.name[0]}
                </div>
                <div className="bg-gray-100 rounded-2xl px-4 py-3">
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="bg-white border-t px-6 py-4">
          {suggestedReplies.length > 0 && (
            <div className="mb-3 flex flex-wrap gap-2">
              {suggestedReplies.map((reply, index) => (
                <button
                  key={index}
                  onClick={() => sendSuggestion(reply)}
                  className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm hover:bg-blue-200 transition-colors"
                >
                  {reply}
                </button>
              ))}
            </div>
          )}
          
          <div className="flex items-center space-x-3">
            <div className="flex-1 relative">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                placeholder="Type your message..."
                className="w-full px-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-12"
                disabled={isTyping}
              />
              
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-1">
                <button
                  onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <Smile className="w-5 h-5" />
                </button>
                
                <button
                  onClick={startVoiceInput}
                  className={`${isRecording ? 'text-red-500' : 'text-gray-500'} hover:text-gray-700`}
                >
                  {isRecording ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                </button>
              </div>
            </div>
            
            <button
              onClick={sendMessage}
              disabled={!inputText.trim() || isTyping}
              className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          
          {isRecording && (
            <div className="mt-2 flex items-center justify-center">
              <div className="flex items-center space-x-2 text-red-500">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-sm">Recording... {Math.floor(Math.random() * 5) + 1}s</span>
                <button
                  onClick={() => setIsRecording(false)}
                  className="text-sm text-red-700 underline"
                >
                  Stop
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Situation Practice Modal */}
      {showSituationModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-4xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">🎭 Choose a Situation</h2>
              <button
                onClick={() => setShowSituationModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ×
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {situations.map((situation) => (
                <div
                  key={situation.id}
                  onClick={() => startSituation(situation.id)}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow cursor-pointer"
                >
                  <div className="text-3xl mb-3">{situation.icon}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">{situation.name}</h3>
                  <p className="text-sm text-gray-600 mb-3">{situation.description}</p>
                  <div className="flex items-center">
                    <span className="text-xs text-gray-500">Difficulty:</span>
                    <div className="flex ml-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < situation.difficulty ? 'text-yellow-400 fill-current' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <button className="mt-3 w-full px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                    Start Practice
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Correction Modal */}
      {showCorrectionModal && currentCorrection && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">💡 Grammar Correction</h3>
              <button
                onClick={() => setShowCorrectionModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">You said:</label>
                <div className="p-3 bg-red-50 rounded-lg text-red-800">
                  {currentCorrection.original}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">✅ Correct version:</label>
                <div className="p-3 bg-green-50 rounded-lg text-green-800">
                  {currentCorrection.corrected}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Errors found:</label>
                <div className="space-y-2">
                  {currentCorrection.errors.map((error, index) => (
                    <div key={index} className="p-3 bg-yellow-50 rounded-lg">
                      <div className="font-medium text-yellow-800">{error.type}</div>
                      <div className="text-sm text-yellow-700">{error.description}</div>
                      <div className="text-xs text-yellow-600 mt-1">Example: {error.example}</div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <button
                  onClick={() => playAudio(currentCorrection.corrected)}
                  className="flex items-center px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
                >
                  <Volume2 className="w-4 h-4 mr-2" />
                  Listen
                </button>
                <button
                  onClick={() => setShowCorrectionModal(false)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Got it!
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Conversation Summary Modal */}
      {showSummary && conversationStats && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Great Conversation!</h2>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-gray-900">{conversationStats.messages}</div>
                <div className="text-sm text-gray-600">Messages</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-gray-900">{conversationStats.duration}</div>
                <div className="text-sm text-gray-600">Duration</div>
              </div>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">🎁 Rewards Earned</h3>
              <div className="flex items-center justify-around">
                <div className="text-center">
                  <div className="text-2xl">🪙</div>
                  <div className="text-sm text-gray-600">+{conversationStats.rewards.coins}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl">⭐</div>
                  <div className="text-sm text-gray-600">+{conversationStats.rewards.xp}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl">🏆</div>
                  <div className="text-sm text-gray-600">{conversationStats.rewards.badge}</div>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-3">
              <button
                onClick={() => setShowSummary(false)}
                className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
              >
                Review Chat
              </button>
              <button
                onClick={() => {
                  setShowSummary(false);
                  startNewChat();
                }}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Start New Chat
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatbotPage;
