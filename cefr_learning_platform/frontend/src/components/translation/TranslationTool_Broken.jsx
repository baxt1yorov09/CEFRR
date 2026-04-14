import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Languages,
  Volume2,
  VolumeX,
  Copy,
  Mic,
  MicOff,
  RefreshCw,
  Bookmark,
  BookmarkCheck,
  History,
  Settings,
  Globe,
  SwapLeftRight,
  Download,
  Upload,
  Search,
  X,
  CheckCircle,
  AlertCircle,
  Info,
  BookOpen,
  Headphones,
  PenTool,
  FileText,
  Image as ImageIcon,
  Camera,
  Play,
  Pause,
  Save,
  Trash2,
  Edit,
  Star,
  Heart,
  MessageSquare,
  Share2,
  Filter,
  ChevronDown,
  Sparkles,
  Zap,
  Target,
  Brain,
  Globe2
} from 'lucide-react';
import { cn } from '../../utils/cn';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';

const TranslationTool = () => {
  const [sourceText, setSourceText] = useState('');
  const [targetText, setTargetText] = useState('');
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('uz');
  const [isTranslating, setIsTranslating] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);
  const [showHistory, setShowHistory] = useState(false);
  const [showSaved, setShowSaved] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [autoDetect, setAutoDetect] = useState(false);
  const [translationMode, setTranslationMode] = useState('text'); // text, voice, image
  
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const audioRef = useRef(null);

  // Translation history
  const [translationHistory, setTranslationHistory] = useState([
    {
      id: 1,
      sourceText: 'Hello, how are you today?',
      targetText: 'Assalom, bugun qalaysiz?',
      sourceLang: 'en',
      targetLang: 'uz',
      timestamp: '2024-01-28T10:30:00Z',
      isFavorite: false
    },
    {
      id: 2,
      sourceText: 'I would like to order a coffee',
      targetText: 'Men qahva buyurt qilishni xohlayman',
      sourceLang: 'en',
      targetLang: 'uz',
      timestamp: '2024-01-28T09:15:00Z',
      isFavorite: true
    },
    {
      id: 3,
      sourceText: 'Where is the nearest restaurant?',
      targetText: 'Eng yaqin restoran qayerda?',
      sourceLang: 'en',
      targetLang: 'uz',
      timestamp: '2024-01-27T16:45:00Z',
      isFavorite: false
    }
  ]);

  // Saved phrases
  const [savedPhrases, setSavedPhrases] = useState([
    {
      id: 1,
      sourceText: 'Good morning',
      targetText: 'Xayrli tong',
      sourceLang: 'en',
      targetLang: 'uz',
      category: 'greetings',
      tags: ['basic', 'daily']
    },
    {
      id: 2,
      sourceText: 'Thank you very much',
      targetText: 'Katta rahmat',
      sourceLang: 'en',
      targetLang: 'uz',
      category: 'politeness',
      tags: ['basic', 'important']
    },
    {
      id: 3,
      sourceText: 'How much does this cost?',
      targetText: 'Buning necha turadi?',
      sourceLang: 'en',
      targetLang: 'uz',
      category: 'shopping',
      tags: ['business', 'travel']
    }
  ]);

  // Languages
  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'uz', name: 'Uzbek', flag: '🇺🇿' },
    { code: 'ru', name: 'Russian', flag: '🇷🇺' },
    { code: 'es', name: 'Spanish', flag: '🇪🇸' },
    { code: 'fr', name: 'French', flag: '🇫🇷' },
    { code: 'de', name: 'German', flag: '🇩🇪' },
    { code: 'it', name: 'Italian', flag: '🇮🇹' },
    { code: 'pt', name: 'Portuguese', flag: '🇵🇹' },
    { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
    { code: 'zh', name: 'Chinese', flag: '🇨🇳' },
    { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
    { code: 'ko', name: 'Korean', flag: '🇰🇷' }
  ];

  // Categories for saved phrases
  const categories = [
    'greetings', 'politeness', 'travel', 'business', 'shopping', 
    'food', 'emergency', 'basic', 'important', 'daily'
  ];

  useEffect(() => {
    // Auto-translate when source text changes
    if (sourceText.trim() && !isTranslating) {
      const timer = setTimeout(() => {
        translateText();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [sourceText]);

  const translateText = async () => {
    if (!sourceText.trim()) return;
    
    setIsTranslating(true);
    
    // Simulate API call
    setTimeout(() => {
      // Mock translation logic
      const mockTranslations = {
        'en-uz': {
          'hello': 'salom',
          'how are you': 'qalaysiz',
          'good morning': 'xayrli tong',
          'thank you': 'rahmat',
          'please': 'iltimos',
          'sorry': 'kechiring',
          'yes': 'ha',
          'no': "yo'q",
          'water': 'suv',
          'food': 'taom',
          'home': 'uy'
        }
      };
      
      // Simple mock translation (in real app, this would call translation API)
      let translated = sourceText.toLowerCase();
      Object.entries(mockTranslations['en-uz']).forEach(([key, value]) => {
        translated = translated.replace(new RegExp(key, 'g'), value);
      });
      
      setTargetText(translated);
      setIsTranslating(false);
      
      // Add to history
      const newHistoryItem = {
        id: translationHistory.length + 1,
        sourceText,
        targetText: translated,
        sourceLang,
        targetLang,
        timestamp: new Date().toISOString(),
        isFavorite: false
      };
      
      setTranslationHistory(prev => [newHistoryItem, ...prev.slice(0, 49)]); // Keep last 50
    }, 1000);
  };

  const swapLanguages = () => {
    const temp = sourceLang;
    setSourceLang(targetLang);
    setTargetLang(temp);
    
    const tempText = sourceText;
    setSourceText(targetText);
    setTargetText(tempText);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // Show toast notification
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
        const audioUrl = URL.createObjectURL(audioBlob);
        
        // Process audio (speech-to-text)
        const transcript = await processAudio(audioBlob);
        setSourceText(transcript);
        
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error accessing microphone:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const processAudio = async (audioBlob) => {
    // Mock speech-to-text (in real app, this would call speech recognition API)
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve('Hello, how are you today?'); // Mock transcript
      }, 2000);
    });
  };

  const playText = (text, lang) => {
    if (!isSoundEnabled || !text) return;
    
    // Mock text-to-speech (in real app, this would call TTS API)
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'uz' ? 'uz-UZ' : lang === 'en' ? 'en-US' : lang;
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;
    
    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => setIsPlaying(false);
    
    speechSynthesis.speak(utterance);
  };

  const saveToFavorites = (id) => {
    setTranslationHistory(prev => prev.map(item => 
      item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
    ));
  };

  const savePhrase = () => {
    if (!sourceText.trim() || !targetText.trim()) return;
    
    const newPhrase = {
      id: savedPhrases.length + 1,
      sourceText,
      targetText,
      sourceLang,
      targetLang,
      category: 'custom',
      tags: []
    };
    
    setSavedPhrases(prev => [newPhrase, ...prev]);
    // Show success notification
  };

  const deleteFromHistory = (id) => {
    setTranslationHistory(prev => prev.filter(item => item.id !== id));
  };

  const deleteFromSaved = (id) => {
    setSavedPhrases(prev => prev.filter(item => item.id !== id));
  };

  const clearAll = () => {
    setSourceText('');
    setTargetText('');
  };

  const exportHistory = () => {
    const data = {
      history: translationHistory,
      saved: savedPhrases,
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'translation-history.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Translation Tool</h1>
        <p className="text-gray-600">
          Real-time translation with voice input and saved phrases
        </p>
      </div>

      {/* Language Selection */}
      <Card className="p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            {/* Source Language */}
            <div className="flex items-center space-x-2">
              <select
                value={sourceLang}
                onChange={(e) => setSourceLang(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {languages.map(lang => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flag} {lang.name}
                  </option>
                ))}
              </select>
              
              <button
                onClick={swapLanguages}
                className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <SwapLeftRight className="w-5 h-5 text-gray-600" />
              </button>
              
              {/* Target Language */}
              <select
                value={targetLang}
                onChange={(e) => setTargetLang(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {languages.map(lang => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flag} {lang.name}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowHistory(!showHistory)}
              >
                <History className="w-4 h-4 mr-2" />
                History ({translationHistory.length})
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowSaved(!showSaved)}
              >
                <Bookmark className="w-4 h-4 mr-2" />
                Saved ({savedPhrases.length})
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={exportHistory}
              >
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowSettings(!showSettings)}
              >
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Translation Mode Selection */}
      <div className="flex space-x-2 mb-6">
        {[
          { id: 'text', label: 'Text', icon: PenTool },
          { id: 'voice', label: 'Voice', icon: Mic },
          { id: 'image', label: 'Image', icon: ImageIcon }
        ].map((mode) => {
          const Icon = mode.icon;
          return (
            <button
              key={mode.id}
              onClick={() => setTranslationMode(mode.id)}
              className={cn(
                "flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors",
                translationMode === mode.id
                  ? "bg-primary-500 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              )}
            >
              <Icon className="w-4 h-4" />
              <span>{mode.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Translation Interface */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Source Text */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Source Text</h3>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">
                {languages.find(l => l.code === sourceLang)?.name}
              </span>
              <div className="text-sm text-gray-500">
                {sourceText.length} characters
              </div>
            </div>
          </div>
          
          <div className="relative">
            <textarea
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              placeholder="Enter text to translate or use voice input..."
              className="w-full h-48 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
            />
            
            {/* Voice Input Controls */}
            <div className="absolute bottom-4 right-4 flex items-center space-x-2">
              <button
                onClick={isRecording ? stopRecording : startRecording}
                className={cn(
                  "p-2 rounded-lg transition-colors",
                  isRecording
                    ? "bg-red-500 text-white hover:bg-red-600"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                )}
              >
                {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
              
              <button
                onClick={() => playText(sourceText, sourceLang)}
                disabled={!sourceText || isPlaying}
                className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              
              <button
                onClick={clearAll}
                className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </Card>

        {/* Target Text */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Translation</h3>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">
                {languages.find(l => l.code === targetLang)?.name}
              </span>
              <div className="text-sm text-gray-500">
                {targetText.length} characters
              </div>
            </div>
          </div>
          
          <div className="relative">
            <textarea
              value={targetText}
              readOnly
              placeholder="Translation will appear here..."
              className="w-full h-48 p-4 border border-gray-300 rounded-lg bg-gray-50 resize-none"
            />
            
            {/* Target Text Controls */}
            <div className="absolute bottom-4 right-4 flex items-center space-x-2">
              <button
                onClick={() => copyToClipboard(targetText)}
                disabled={!targetText}
                className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
              >
                <Copy className="w-4 h-4" />
              </button>
              
              <button
                onClick={() => playText(targetText, targetLang)}
                disabled={!targetText || isPlaying}
                className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              
              <button
                onClick={savePhrase}
                disabled={!sourceText || !targetText}
                className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
              >
                <Bookmark className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          {/* Translation Status */}
          {isTranslating && (
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-2 text-blue-700">
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span className="text-sm font-medium">Translating...</span>
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="p-6 mt-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Button
            variant="outline"
            onClick={() => setSourceText('Hello, how are you?')}
            className="flex items-center justify-center"
          >
            <Globe className="w-4 h-4 mr-2" />
            Common Greeting
          </Button>
          
          <Button
            variant="outline"
            onClick={() => setSourceText('Thank you very much for your help')}
            className="flex items-center justify-center"
          >
            <Heart className="w-4 h-4 mr-2" />
            Express Gratitude
          </Button>
          
          <Button
            variant="outline"
            onClick={() => setSourceText('Where is the nearest restaurant?')}
            className="flex items-center justify-center"
          >
            <MapPin className="w-4 h-4 mr-2" />
            Ask Directions
          </Button>
          
          <Button
            variant="outline"
            onClick={() => setSourceText('How much does this cost?')}
            className="flex items-center justify-center"
          >
            <Target className="w-4 h-4 mr-2" />
            Ask Price
          </Button>
        </div>
      </Card>

      {/* History Sidebar */}
      <AnimatePresence>
        {showHistory && (
          <motion.div
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            className="fixed right-0 top-0 h-full w-80 bg-white shadow-xl z-40 overflow-hidden"
          >
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">Translation History</h3>
                <button
                  onClick={() => setShowHistory(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="overflow-y-auto h-full pb-20">
              {translationHistory.map((item) => (
                <div key={item.id} className="p-4 border-b border-gray-100 hover:bg-gray-50">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <span>{languages.find(l => l.code === item.sourceLang)?.flag}</span>
                      <span>{languages.find(l => l.code === item.targetLang)?.flag}</span>
                    </div>
                    <button
                      onClick={() => saveToFavorites(item.id)}
                      className="text-gray-400 hover:text-yellow-500"
                    >
                      {item.isFavorite ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                    </button>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="p-2 bg-gray-50 rounded">
                      <p className="text-sm text-gray-700">{item.sourceText}</p>
                    </div>
                    <div className="p-2 bg-blue-50 rounded">
                      <p className="text-sm text-gray-700">{item.targetText}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{new Date(item.timestamp).toLocaleString()}</span>
                    <button
                      onClick={() => deleteFromHistory(item.id)}
                      className="text-red-400 hover:text-red-600"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Saved Phrases Sidebar */}
      <AnimatePresence>
        {showSaved && (
          <motion.div
            initial={{ opacity: 0, x: -300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -300 }}
            className="fixed left-0 top-0 h-full w-80 bg-white shadow-xl z-40 overflow-hidden"
          >
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">Saved Phrases</h3>
                <button
                  onClick={() => setShowSaved(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="overflow-y-auto h-full pb-20">
                {/* Category Filter */}
                <div className="p-4 border-b border-gray-100">
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                    <option value="">All Categories</option>
                    {categories.map(category => (
                      <option key={category} value={category}>
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
                
                {savedPhrases.map((phrase) => (
                  <div key={phrase.id} className="p-4 border-b border-gray-100 hover:bg-gray-50">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline" size="sm">
                        {phrase.category}
                      </Badge>
                      <button
                        onClick={() => deleteFromSaved(phrase.id)}
                        className="text-red-400 hover:text-red-600"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="p-2 bg-gray-50 rounded">
                        <p className="text-sm text-gray-700">{phrase.sourceText}</p>
                      </div>
                      <div className="p-2 bg-green-50 rounded">
                        <p className="text-sm text-gray-700">{phrase.targetText}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center space-x-2">
                        <span>{languages.find(l => l.code === phrase.sourceLang)?.flag}</span>
                        <span>{languages.find(l => l.code === phrase.targetLang)?.flag}</span>
                      </div>
                      <div className="flex space-x-1">
                        {phrase.tags.map((tag, index) => (
                          <Badge key={index} variant="outline" size="sm">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Settings Modal */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            onClick={() => setShowSettings(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-xl p-6 max-w-md w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Settings</h2>
                <button
                  onClick={() => setShowSettings(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">Sound Effects</label>
                  <button
                    onClick={() => setIsSoundEnabled(!isSoundEnabled)}
                    className={cn(
                      "w-12 h-6 rounded-full transition-colors",
                      isSoundEnabled ? "bg-primary-500" : "bg-gray-300"
                    )}
                  >
                    <div
                      className={cn(
                        "w-5 h-5 bg-white rounded-full transition-transform",
                        isSoundEnabled ? "translate-x-6" : "translate-x-1"
                      )}
                    />
                  </button>
                </div>
                
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">Auto-translate</label>
                  <button
                    onClick={() => setAutoDetect(!autoDetect)}
                    className={cn(
                      "w-12 h-6 rounded-full transition-colors",
                      autoDetect ? "bg-primary-500" : "bg-gray-300"
                    )}
                  >
                    <div
                      className={cn(
                        "w-5 h-5 bg-white rounded-full transition-transform",
                        autoDetect ? "translate-x-6" : "translate-x-1"
                      )}
                    />
                  </button>
                </div>
                
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">Default Target Language</label>
                  <select
                    value={targetLang}
                    onChange={(e) => setTargetLang(e.target.value)}
                    className="px-3 py-1 border border-gray-300 rounded-lg text-sm"
                  >
                    {languages.map(lang => (
                      <option key={lang.code} value={lang.code}>
                        {lang.flag} {lang.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 mt-6">
                <Button variant="outline" onClick={() => setShowSettings(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setShowSettings(false)}>
                  Save
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TranslationTool;
