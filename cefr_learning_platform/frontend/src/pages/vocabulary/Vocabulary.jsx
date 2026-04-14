import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Volume2, 
  Eye, 
  EyeOff,
  RotateCcw,
  CheckCircle,
  XCircle,
  Clock,
  Target,
  Star,
  Plus,
  Search,
  Filter,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Award,
  Zap,
  TrendingUp,
  Download,
  Share2,
  Heart,
  Bookmark,
  MessageCircle,
  ChevronRight,
  ChevronLeft,
  Settings,
  BarChart3,
  Users,
  Globe,
  Brain,
  Lightbulb
} from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { cn } from '../../utils/cn';

const Vocabulary = () => {
  const [currentView, setCurrentView] = useState('flashcards'); // flashcards, wordlist, games, progress
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [studyMode, setStudyMode] = useState('review'); // review, new, difficult
  const [isPlaying, setIsPlaying] = useState(false);

  // Sample vocabulary data
  const [vocabularyWords] = useState([
    {
      id: 1,
      word: 'Eloquent',
      pronunciation: '/ˈeləkwənt/',
      definition: 'Fluent or persuasive in speaking or writing',
      example: 'She gave an eloquent speech at the conference.',
      synonyms: ['articulate', 'fluent', 'expressive'],
      level: 'C1',
      topic: 'communication',
      imageUrl: '/api/placeholder/word/eloquent',
      audioUrl: '/api/audio/eloquent.mp3',
      timesSeen: 3,
      timesCorrect: 2,
      masteryLevel: 67,
      nextReview: new Date(Date.now() + 86400000), // Tomorrow
      isFavorite: false,
      personalNotes: 'Important for presentations',
      addedAt: new Date('2024-01-15'),
      lastReviewed: new Date('2024-01-20')
    },
    {
      id: 2,
      word: 'Serendipity',
      pronunciation: '/ˌserənˈdɪpɪti/',
      definition: 'The occurrence of events by chance in a happy way',
      example: 'It was pure serendipity that we met at the airport.',
      synonyms: ['fortune', 'luck', 'coincidence'],
      level: 'B2',
      topic: 'general',
      imageUrl: '/api/placeholder/word/serendipity',
      audioUrl: '/api/audio/serendipity.mp3',
      timesSeen: 5,
      timesCorrect: 4,
      masteryLevel: 80,
      nextReview: new Date(Date.now() + 172800000), // Day after tomorrow
      isFavorite: true,
      personalNotes: 'Beautiful word!',
      addedAt: new Date('2024-01-10'),
      lastReviewed: new Date('2024-01-19')
    },
    {
      id: 3,
      word: 'Ubiquitous',
      pronunciation: '/juːˈbɪkwɪtəs/',
      definition: 'Present, appearing, or found everywhere',
      example: 'Smartphones have become ubiquitous in modern society.',
      synonyms: ['everywhere', 'omnipresent', 'universal'],
      level: 'C1',
      topic: 'technology',
      imageUrl: '/api/placeholder/word/ubiquitous',
      audioUrl: '/api/audio/ubiquitous.mp3',
      timesSeen: 2,
      timesCorrect: 1,
      masteryLevel: 50,
      nextReview: new Date(Date.now() + 43200000), // 12 hours from now
      isFavorite: false,
      personalNotes: '',
      addedAt: new Date('2024-01-18'),
      lastReviewed: new Date('2024-01-20')
    }
  ]);

  const [wordSets] = useState([
    { id: 1, name: 'Business English', count: 250, level: 'B2', icon: '💼', color: 'bg-blue-100' },
    { id: 2, name: 'Daily Conversation', count: 400, level: 'A2', icon: '💬', color: 'bg-green-100' },
    { id: 3, name: 'Academic Vocabulary', count: 300, level: 'C1', icon: '🎓', color: 'bg-purple-100' },
    { id: 4, name: 'Travel English', count: 200, level: 'B1', icon: '✈️', color: 'bg-orange-100' },
    { id: 5, name: 'IELTS Vocabulary', count: 500, level: 'B2', icon: '📝', color: 'bg-red-100' },
    { id: 6, name: 'Technology Terms', count: 180, level: 'B2', icon: '💻', color: 'bg-indigo-100' }
  ]);

  const [stats, setStats] = useState({
    totalWords: 1250,
    masteredWords: 450,
    learningWords: 600,
    newWords: 200,
    studyStreak: 12,
    todayStudied: 25,
    weeklyGoal: 150,
    weeklyProgress: 88
  });

  const [wordOfTheDay] = useState({
    word: 'Perspicacious',
    pronunciation: '/ˌpɜːspɪˈkeɪʃəs/',
    definition: 'Having a ready insight into and understanding of things',
    example: 'The perspicacious detective quickly solved the mystery.',
    level: 'C2',
    topic: 'intelligence'
  });

  const getCurrentWord = () => {
    return vocabularyWords[currentCardIndex];
  };

  const handleCardFlip = () => {
    setShowAnswer(!showAnswer);
  };

  const handleQualityRating = (quality) => {
    // SuperMemo SM-2 algorithm would be implemented here
    console.log(`Quality rating: ${quality}`);
    moveToNextCard();
  };

  const moveToNextCard = () => {
    setShowAnswer(false);
    if (currentCardIndex < vocabularyWords.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
    } else {
      setCurrentCardIndex(0); // Loop back to beginning
    }
  };

  const moveToPreviousCard = () => {
    setShowAnswer(false);
    if (currentCardIndex > 0) {
      setCurrentCardIndex(currentCardIndex - 1);
    } else {
      setCurrentCardIndex(vocabularyWords.length - 1); // Loop to end
    }
  };

  const getMasteryColor = (level) => {
    if (level >= 80) return 'bg-success-500';
    if (level >= 60) return 'bg-warning-500';
    return 'bg-error-500';
  };

  const getLevelColor = (level) => {
    const colors = {
      'A1': 'bg-green-100 text-green-700',
      'A2': 'bg-blue-100 text-blue-700',
      'B1': 'bg-yellow-100 text-yellow-700',
      'B2': 'bg-orange-100 text-orange-700',
      'C1': 'bg-red-100 text-red-700',
      'C2': 'bg-purple-100 text-purple-700'
    };
    return colors[level] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Vocabulary Builder</h1>
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <BookOpen className="w-4 h-4" />
                <span>{stats.totalWords.toLocaleString()} words</span>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search words..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 w-64 rounded-lg bg-gray-100 dark:bg-gray-700 border-0 focus:ring-2 focus:ring-primary-500"
                />
              </div>
              
              {/* Filters */}
              <div className="flex items-center gap-2">
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 border-0 text-sm"
                >
                  <option value="all">All Levels</option>
                  <option value="A1">A1</option>
                  <option value="A2">A2</option>
                  <option value="B1">B1</option>
                  <option value="B2">B2</option>
                  <option value="C1">C1</option>
                  <option value="C2">C2</option>
                </select>
                
                <select
                  value={selectedTopic}
                  onChange={(e) => setSelectedTopic(e.target.value)}
                  className="px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 border-0 text-sm"
                >
                  <option value="all">All Topics</option>
                  <option value="business">Business</option>
                  <option value="general">General</option>
                  <option value="technology">Technology</option>
                  <option value="academic">Academic</option>
                </select>
              </div>
              
              {/* Study Mode */}
              <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                <button
                  onClick={() => setStudyMode('review')}
                  className={cn(
                    "px-3 py-1 rounded text-sm font-medium transition-colors",
                    studyMode === 'review' 
                      ? "bg-white dark:bg-gray-600 text-primary-600 dark:text-primary-400" 
                      : "text-gray-600 dark:text-gray-400"
                  )}
                >
                  Review
                </button>
                <button
                  onClick={() => setStudyMode('new')}
                  className={cn(
                    "px-3 py-1 rounded text-sm font-medium transition-colors",
                    studyMode === 'new' 
                      ? "bg-white dark:bg-gray-600 text-primary-600 dark:text-primary-400" 
                      : "text-gray-600 dark:text-gray-400"
                  )}
                >
                  New
                </button>
                <button
                  onClick={() => setStudyMode('difficult')}
                  className={cn(
                    "px-3 py-1 rounded text-sm font-medium transition-colors",
                    studyMode === 'difficult' 
                      ? "bg-white dark:bg-gray-600 text-primary-600 dark:text-primary-400" 
                      : "text-gray-600 dark:text-gray-400"
                  )}
                >
                  Difficult
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {[
              { id: 'flashcards', label: 'Flashcards', icon: BookOpen },
              { id: 'wordlist', label: 'Word List', icon: List },
              { id: 'games', label: 'Games', icon: Zap },
              { id: 'progress', label: 'Progress', icon: BarChart3 }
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
        {/* Flashcards View */}
        {currentView === 'flashcards' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Flashcard */}
            <div className="lg:col-span-2">
              <div className="relative">
                <motion.div
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 min-h-[400px] cursor-pointer"
                  onClick={handleCardFlip}
                  animate={{ rotateY: showAnswer ? 180 : 0 }}
                  transition={{ duration: 0.6 }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Front of card */}
                  <div className="text-center" style={{ backfaceVisibility: 'hidden' }}>
                    <div className="mb-6">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium mb-4 bg-primary-100 text-primary-700">
                        {getCurrentWord().level}
                      </div>
                      <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                        {getCurrentWord().word}
                      </h2>
                      <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
                        {getCurrentWord().pronunciation}
                      </p>
                    </div>
                    
                    <div className="flex justify-center mb-6">
                      <img 
                        src={getCurrentWord().imageUrl} 
                        alt={getCurrentWord().word}
                        className="w-32 h-32 object-cover rounded-lg"
                      />
                    </div>
                    
                    <div className="flex justify-center gap-4 mb-6">
                      <button className="p-3 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                        <Volume2 className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                      </button>
                      <button className="p-3 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                        <Heart className={cn("w-5 h-5", getCurrentWord().isFavorite ? "text-red-500 fill-current" : "text-gray-600 dark:text-gray-400")} />
                      </button>
                      <button className="p-3 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                        <Bookmark className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                      </button>
                    </div>
                    
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Click to reveal answer
                    </p>
                  </div>

                  {/* Back of card */}
                  <div className="text-center" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
                    <div className="mb-6">
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                        Definition
                      </h3>
                      <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
                        {getCurrentWord().definition}
                      </p>
                    </div>
                    
                    <div className="mb-6">
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        Example
                      </h4>
                      <p className="text-gray-700 dark:text-gray-300 italic">
                        "{getCurrentWord().example}"
                      </p>
                    </div>
                    
                    <div className="mb-6">
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        Synonyms
                      </h4>
                      <div className="flex flex-wrap justify-center gap-2">
                        {getCurrentWord().synonyms.map((synonym, index) => (
                          <span key={index} className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm">
                            {synonym}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Click to go back
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Quality Rating */}
              {showAnswer && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6"
                >
                  <Card className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-center">
                      How well did you know this word?
                    </h3>
                    <div className="grid grid-cols-5 gap-2">
                      {[
                        { rating: 1, label: 'Again', icon: XCircle, color: 'bg-red-500' },
                        { rating: 2, label: 'Hard', icon: RotateCcw, color: 'bg-orange-500' },
                        { rating: 3, label: 'Good', icon: CheckCircle, color: 'bg-blue-500' },
                        { rating: 4, label: 'Easy', icon: Star, color: 'bg-green-500' },
                        { rating: 5, label: 'Perfect', icon: Award, color: 'bg-purple-500' }
                      ].map((option) => (
                        <button
                          key={option.rating}
                          onClick={() => handleQualityRating(option.rating)}
                          className={cn(
                            "flex flex-col items-center p-4 rounded-lg border-2 transition-all hover:scale-105",
                            "border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500"
                          )}
                        >
                          <div className={cn("w-8 h-8 rounded-full flex items-center justify-center mb-2", option.color)}>
                            <option.icon className="w-4 h-4 text-white" />
                          </div>
                          <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                            {option.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              )}

              {/* Navigation */}
              <div className="flex items-center justify-between mt-6">
                <Button variant="outline" onClick={moveToPreviousCard}>
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>
                
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <span>{currentCardIndex + 1}</span>
                  <span>/</span>
                  <span>{vocabularyWords.length}</span>
                </div>
                
                <Button variant="outline" onClick={moveToNextCard}>
                  Next
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Word of the Day */}
              <Card className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Star className="w-5 h-5 text-yellow-500" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Word of the Day</h3>
                </div>
                <div className="text-center">
                  <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {wordOfTheDay.word}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {wordOfTheDay.pronunciation}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300 mb-3">
                    {wordOfTheDay.definition}
                  </p>
                  <div className="flex gap-2">
                    <span className={cn("px-2 py-1 rounded-full text-xs font-medium", getLevelColor(wordOfTheDay.level))}>
                      {wordOfTheDay.level}
                    </span>
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                      {wordOfTheDay.topic}
                    </span>
                  </div>
                </div>
              </Card>

              {/* Study Stats */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Today's Progress</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Words Studied</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{stats.todayStudied}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Study Streak</span>
                    <span className="text-sm font-medium text-orange-600">{stats.studyStreak} days 🔥</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Weekly Goal</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{stats.weeklyProgress}%</span>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full"
                      style={{ width: `${stats.weeklyProgress}%` }}
                    />
                  </div>
                </div>
              </Card>

              {/* Quick Actions */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start">
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Word
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="w-4 h-4 mr-2" />
                    Export Words
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share Progress
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Word List View */}
        {currentView === 'wordlist' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Word Sets */}
            <div className="lg:col-span-1">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Word Sets</h3>
              <div className="space-y-2">
                {wordSets.map((set) => (
                  <div key={set.id} className="p-4 rounded-lg border border-gray-200 dark:border-gray-600 hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{set.icon}</span>
                        <span className="font-medium text-gray-900 dark:text-white">{set.name}</span>
                      </div>
                      <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-700">
                        {set.level}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                      <span>{set.count} words</span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Word List */}
            <div className="lg:col-span-3">
              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-600">
                <div className="p-4 border-b border-gray-200 dark:border-gray-600">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">All Words</h3>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Filter className="w-4 h-4 mr-2" />
                        Filter
                      </Button>
                      <Button variant="outline" size="sm">
                        <Settings className="w-4 h-4 mr-2" />
                        Settings
                      </Button>
                    </div>
                  </div>
                </div>
                
                <div className="divide-y divide-gray-200 dark:divide-gray-600">
                  {vocabularyWords.map((word) => (
                    <div key={word.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium text-gray-900 dark:text-white">{word.word}</h4>
                            <span className={cn("text-xs px-2 py-1 rounded-full", getLevelColor(word.level))}>
                              {word.level}
                            </span>
                            <div className="w-full bg-gray-200 rounded-full h-1 max-w-[50px]">
                              <div 
                                className={cn("h-1 rounded-full", getMasteryColor(word.masteryLevel))}
                                style={{ width: `${word.masteryLevel}%` }}
                              />
                            </div>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{word.pronunciation}</p>
                          <p className="text-sm text-gray-700 dark:text-gray-300">{word.definition}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 italic">"{word.example}"</p>
                        </div>
                        <div className="flex items-center gap-2 ml-4">
                          <button className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                            <Volume2 className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                          </button>
                          <button className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                            <Heart className={cn("w-4 h-4", word.isFavorite ? "text-red-500 fill-current" : "text-gray-600 dark:text-gray-400")} />
                          </button>
                          <button className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                            <Bookmark className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Games View */}
        {currentView === 'games' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: 'Crossword Puzzle',
                description: 'Test your vocabulary with interactive crosswords',
                icon: '🧩',
                difficulty: 'Medium',
                time: '15 min',
                color: 'bg-blue-100'
              },
              {
                name: 'Word Matching',
                description: 'Match words with their definitions',
                icon: '🎯',
                difficulty: 'Easy',
                time: '10 min',
                color: 'bg-green-100'
              },
              {
                name: 'Fill in the Blanks',
                description: 'Complete sentences with the correct words',
                icon: '✍️',
                difficulty: 'Medium',
                time: '20 min',
                color: 'bg-yellow-100'
              },
              {
                name: 'Speed Typing',
                description: 'Type words as fast as you can',
                icon: '⚡',
                difficulty: 'Hard',
                time: '5 min',
                color: 'bg-red-100'
              },
              {
                name: 'Word Scramble',
                description: 'Unscramble letters to form words',
                icon: '🔄',
                difficulty: 'Medium',
                time: '12 min',
                color: 'bg-purple-100'
              },
              {
                name: 'Memory Cards',
                description: 'Match word pairs in this memory game',
                icon: '🃏',
                difficulty: 'Easy',
                time: '8 min',
                color: 'bg-orange-100'
              }
            ].map((game, index) => (
              <Card key={index} className="p-6 hover:shadow-xl transition-shadow cursor-pointer">
                <div className={cn("w-16 h-16 rounded-full flex items-center justify-center text-2xl mb-4", game.color)}>
                  {game.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{game.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{game.description}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="px-2 py-1 rounded-full bg-gray-100 text-gray-700">{game.difficulty}</span>
                  <span className="text-gray-500">{game.time}</span>
                </div>
                <Button className="w-full mt-4">Play Now</Button>
              </Card>
            ))}
          </div>
        )}

        {/* Progress View */}
        {currentView === 'progress' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Stats Overview */}
            <div className="lg:col-span-2">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <Card className="p-4 text-center">
                  <div className="text-2xl font-bold text-primary-600 mb-1">{stats.totalWords.toLocaleString()}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Total Words</div>
                </Card>
                <Card className="p-4 text-center">
                  <div className="text-2xl font-bold text-success-600 mb-1">{stats.masteredWords}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Mastered</div>
                </Card>
                <Card className="p-4 text-center">
                  <div className="text-2xl font-bold text-warning-600 mb-1">{stats.learningWords}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Learning</div>
                </Card>
                <Card className="p-4 text-center">
                  <div className="text-2xl font-bold text-error-600 mb-1">{stats.newWords}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">New</div>
                </Card>
              </div>

              {/* Progress Chart */}
              <Card className="p-6 mb-8">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Learning Progress</h3>
                <div className="space-y-4">
                  {[
                    { level: 'A1', progress: 100, words: 200 },
                    { level: 'A2', progress: 100, words: 250 },
                    { level: 'B1', progress: 85, words: 300 },
                    { level: 'B2', progress: 60, words: 280 },
                    { level: 'C1', progress: 30, words: 180 },
                    { level: 'C2', progress: 10, words: 40 }
                  ].map((level) => (
                    <div key={level.level} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-900 dark:text-white">CEFR {level.level}</span>
                        <span className="text-sm text-gray-600 dark:text-gray-400">{level.words} words</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={cn(
                            "h-2 rounded-full transition-all duration-500",
                            level.progress === 100 ? "bg-success-500" :
                            level.progress >= 70 ? "bg-warning-500" :
                            "bg-primary-500"
                          )}
                          style={{ width: `${level.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Activity Calendar */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Study Activity</h3>
                <div className="grid grid-cols-7 gap-1">
                  {Array.from({ length: 35 }, (_, i) => {
                    const intensity = Math.random();
                    return (
                      <div
                        key={i}
                        className={cn(
                          "aspect-square rounded",
                          intensity > 0.8 ? "bg-success-500" :
                          intensity > 0.6 ? "bg-success-400" :
                          intensity > 0.4 ? "bg-success-300" :
                          intensity > 0.2 ? "bg-success-200" :
                          intensity > 0 ? "bg-success-100" :
                          "bg-gray-100"
                        )}
                      />
                    );
                  })}
                </div>
                <div className="flex items-center justify-between mt-4 text-xs text-gray-600 dark:text-gray-400">
                  <span>Less</span>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-success-100 rounded" />
                    <div className="w-3 h-3 bg-success-300 rounded" />
                    <div className="w-3 h-3 bg-success-500 rounded" />
                  </div>
                  <span>More</span>
                </div>
              </Card>
            </div>

            {/* Sidebar Stats */}
            <div className="space-y-6">
              {/* Study Streak */}
              <Card className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Flame className="w-5 h-5 text-orange-500" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Study Streak</h3>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-orange-600 mb-2">{stats.studyStreak}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">days in a row</div>
                  <div className="mt-4">
                    <div className="flex justify-center gap-1">
                      {Array.from({ length: 7 }, (_, i) => (
                        <div
                          key={i}
                          className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold",
                            i < stats.studyStreak ? "bg-orange-500 text-white" : "bg-gray-200 text-gray-500"
                          )}
                        >
                          {i < stats.studyStreak ? '✓' : ''}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>

              {/* Achievements */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Achievements</h3>
                <div className="space-y-3">
                  {[
                    { name: 'Word Master', icon: '🏆', date: '2 days ago' },
                    { name: '100 Words', icon: '💯', date: '1 week ago' },
                    { name: 'Week Warrior', icon: '⚔️', date: '2 weeks ago' }
                  ].map((achievement, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="text-2xl">{achievement.icon}</div>
                      <div>
                        <div className="text-sm font-medium text-gray-900 dark:text-white">{achievement.name}</div>
                        <div className="text-xs text-gray-500">{achievement.date}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Learning Tips */}
              <Card className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Lightbulb className="w-5 h-5 text-yellow-500" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Learning Tips</h3>
                </div>
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <p className="text-sm text-blue-800 dark:text-blue-200">
                      Review words at increasing intervals for better retention
                    </p>
                  </div>
                  <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <p className="text-sm text-green-800 dark:text-green-200">
                      Use words in sentences to understand context better
                    </p>
                  </div>
                  <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <p className="text-sm text-purple-800 dark:text-purple-200">
                      Study consistently rather than cramming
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

export default Vocabulary;
