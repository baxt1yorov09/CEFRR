import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Volume2, 
  Star, 
  Clock, 
  Filter, 
  Search, 
  Heart,
  Bookmark,
  TrendingUp,
  Calendar,
  Award,
  Brain,
  Target,
  Zap,
  RefreshCw,
  Play,
  Pause,
  CheckCircle,
  XCircle
} from 'lucide-react';

import { TopNavbar, Sidebar } from '../../components/ui/Navigation';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { Avatar } from '../../components/ui/Avatar';
import { Tabs } from '../../components/ui/Navigation';
import { ProgressBar, CircularProgress } from '../../components/ui/Progress';

const VocabularyPage = () => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('vocabulary');
  const [activeTab, setActiveTab] = useState('my-words');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('recent');
  const [studyMode, setStudyMode] = useState(false);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [showDefinition, setShowDefinition] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const categories = [
    { id: 'all', name: 'All Words', icon: BookOpen },
    { id: 'business', name: 'Business', icon: Target },
    { id: 'academic', name: 'Academic', icon: Brain },
    { id: 'daily', name: 'Daily Life', icon: Calendar },
    { id: 'travel', name: 'Travel', icon: Award },
    { id: 'technology', name: 'Technology', icon: Zap }
  ];

  const levels = [
    { id: 'all', name: 'All Levels' },
    { id: 'a1', name: 'A1 - Beginner' },
    { id: 'a2', name: 'A2 - Elementary' },
    { id: 'b1', name: 'B1 - Intermediate' },
    { id: 'b2', name: 'B2 - Upper Intermediate' },
    { id: 'c1', name: 'C1 - Advanced' },
    { id: 'c2', name: 'C2 - Proficiency' }
  ];

  const sortOptions = [
    { id: 'recent', name: 'Recently Added' },
    { id: 'alphabetical', name: 'Alphabetical' },
    { id: 'difficulty', name: 'Difficulty' },
    { id: 'mastered', name: 'Mastered First' },
    { id: 'need-practice', name: 'Need Practice' }
  ];

  const [vocabularyWords, setVocabularyWords] = useState([
    {
      id: 1,
      word: 'ubiquitous',
      definition: 'Present, appearing, or found everywhere',
      pronunciation: '/juːˈbɪkwɪtəs/',
      partOfSpeech: 'adjective',
      level: 'C1',
      category: 'academic',
      examples: [
        'Smartphones have become ubiquitous in modern society.',
        'The ubiquitous presence of social media affects our daily lives.'
      ],
      synonyms: ['omnipresent', 'everywhere', 'universal'],
      antonyms: ['rare', 'scarce', 'uncommon'],
      etymology: 'From Latin ubiquitas meaning "everywhere"',
      audioUrl: '/audio/ubiquitous.mp3',
      imageUrl: '/api/placeholder/word/1',
      addedDate: '2024-01-20',
      lastStudied: '2024-01-22',
      studyCount: 5,
      masteryLevel: 75,
      correctCount: 8,
      incorrectCount: 2,
      favorite: true,
      bookmarked: false,
      notes: 'Important for academic writing'
    },
    {
      id: 2,
      word: 'meticulous',
      definition: 'Showing great attention to detail; very careful and precise',
      pronunciation: '/məˈtɪkjələs/',
      partOfSpeech: 'adjective',
      level: 'B2',
      category: 'business',
      examples: [
        'She is meticulous in her research and documentation.',
        'The meticulous planning ensured the event\'s success.'
      ],
      synonyms: ['careful', 'precise', 'thorough'],
      antonyms: ['careless', 'sloppy', 'negligent'],
      etymology: 'From Latinmeticulosus meaning "fearful"',
      audioUrl: '/audio/meticulous.mp3',
      imageUrl: '/api/placeholder/word/2',
      addedDate: '2024-01-18',
      lastStudied: '2024-01-21',
      studyCount: 3,
      masteryLevel: 60,
      correctCount: 4,
      incorrectCount: 2,
      favorite: false,
      bookmarked: true,
      notes: 'Good for describing work ethic'
    },
    {
      id: 3,
      word: 'resilient',
      definition: 'Able to recover quickly from difficulties; tough',
      pronunciation: '/rɪˈzɪliənt/',
      partOfSpeech: 'adjective',
      level: 'B1',
      category: 'daily',
      examples: [
        'Children are often more resilient than adults think.',
        'The resilient economy recovered quickly from the crisis.'
      ],
      synonyms: ['strong', 'tough', 'flexible'],
      antonyms: ['fragile', 'weak', 'vulnerable'],
      etymology: 'From Latin resilire meaning "to leap back"',
      audioUrl: '/audio/resilient.mp3',
      imageUrl: '/api/placeholder/word/3',
      addedDate: '2024-01-15',
      lastStudied: '2024-01-20',
      studyCount: 7,
      masteryLevel: 85,
      correctCount: 12,
      incorrectCount: 2,
      favorite: true,
      bookmarked: false,
      notes: 'Very useful word for personal development'
    },
    {
      id: 4,
      word: 'paradigm',
      definition: 'A typical example or pattern of something; a model',
      pronunciation: '/ˈpærədaɪm/',
      partOfSpeech: 'noun',
      level: 'C1',
      category: 'academic',
      examples: [
        'The company is shifting its business paradigm.',
        'This research challenges the current paradigm in physics.'
      ],
      synonyms: ['model', 'pattern', 'example'],
      antonyms: ['exception', 'anomaly', 'deviation'],
      etymology: 'From Greek paradeigma meaning "pattern"',
      audioUrl: '/audio/paradigm.mp3',
      imageUrl: '/api/placeholder/word/4',
      addedDate: '2024-01-12',
      lastStudied: '2024-01-19',
      studyCount: 4,
      masteryLevel: 45,
      correctCount: 3,
      incorrectCount: 4,
      favorite: false,
      bookmarked: false,
      notes: 'Common in academic and business contexts'
    },
    {
      id: 5,
      word: 'eloquent',
      definition: 'Fluent or persuasive in speaking or writing',
      pronunciation: '/ˈeləkwənt/',
      partOfSpeech: 'adjective',
      level: 'B2',
      category: 'business',
      examples: [
        'She gave an eloquent speech at the conference.',
        'His eloquent writing style makes complex ideas easy to understand.'
      ],
      synonyms: ['articulate', 'fluent', 'expressive'],
      antonyms: ['inarticulate', 'tongue-tied', 'hesitant'],
      etymology: 'From Latin eloqui meaning "to speak out"',
      audioUrl: '/audio/eloquent.mp3',
      imageUrl: '/api/placeholder/word/5',
      addedDate: '2024-01-10',
      lastStudied: '2024-01-18',
      studyCount: 6,
      masteryLevel: 90,
      correctCount: 15,
      incorrectCount: 1,
      favorite: true,
      bookmarked: true,
      notes: 'Great for describing communication skills'
    }
  ]);

  const [wordOfTheDay, setWordOfTheDay] = useState({
    word: 'serendipity',
    definition: 'The occurrence of events by chance in a happy way',
    pronunciation: '/ˌserənˈdɪpɪti/',
    partOfSpeech: 'noun',
    level: 'C1',
    category: 'daily',
    examples: [
      'It was pure serendipity that we met at the airport.',
      'The discovery was a happy case of serendipity.'
    ],
    synonyms: ['luck', 'fortune', 'chance'],
    audioUrl: '/audio/serendipity.mp3',
    imageUrl: '/api/placeholder/word/daily'
  });

  const [studyStats, setStudyStats] = useState({
    totalWords: 156,
    masteredWords: 42,
    learningWords: 89,
    newWords: 25,
    studyStreak: 7,
    wordsStudiedToday: 12,
    averageMastery: 68,
    weeklyGoal: 20,
    weeklyProgress: 65
  });

  const filteredWords = vocabularyWords.filter(word => {
    const matchesCategory = selectedCategory === 'all' || word.category === selectedCategory;
    const matchesLevel = selectedLevel === 'all' || word.level === selectedLevel;
    const matchesSearch = word.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         word.definition.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesCategory && matchesLevel && matchesSearch;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'alphabetical':
        return a.word.localeCompare(b.word);
      case 'difficulty':
        return a.level.localeCompare(b.level);
      case 'mastered':
        return b.masteryLevel - a.masteryLevel;
      case 'need-practice':
        return a.masteryLevel - b.masteryLevel;
      default: // recent
        return new Date(b.addedDate) - new Date(a.addedDate);
    }
  });

  const studyWords = filteredWords.filter(word => word.masteryLevel < 80);

  const toggleFavorite = (wordId) => {
    setVocabularyWords(prev => prev.map(word => 
      word.id === wordId ? { ...word, favorite: !word.favorite } : word
    ));
  };

  const toggleBookmark = (wordId) => {
    setVocabularyWords(prev => prev.map(word => 
      word.id === wordId ? { ...word, bookmarked: !word.bookmarked } : word
    ));
  };

  const handlePlayAudio = (audioUrl) => {
    setIsPlaying(true);
    // Simulate audio playing
    setTimeout(() => setIsPlaying(false), 2000);
  };

  const handleStudyAnswer = (correct) => {
    const currentWord = studyWords[currentWordIndex];
    setVocabularyWords(prev => prev.map(word => 
      word.id === currentWord.id 
        ? { 
            ...word, 
            studyCount: word.studyCount + 1,
            correctCount: correct ? word.correctCount + 1 : word.correctCount,
            incorrectCount: correct ? word.incorrectCount : word.incorrectCount + 1,
            masteryLevel: Math.min(100, Math.max(0, 
              correct ? word.masteryLevel + 5 : word.masteryLevel - 3
            ))
          }
        : word
    ));
    
    if (currentWordIndex < studyWords.length - 1) {
      setCurrentWordIndex(currentWordIndex + 1);
      setShowDefinition(false);
    } else {
      setStudyMode(false);
      setCurrentWordIndex(0);
    }
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'A1': case 'A2': return 'success';
      case 'B1': case 'B2': return 'primary';
      case 'C1': case 'C2': return 'error';
      default: return 'default';
    }
  };

  const getMasteryColor = (level) => {
    if (level >= 80) return 'success';
    if (level >= 60) return 'primary';
    if (level >= 40) return 'warning';
    return 'error';
  };

  if (studyMode && studyWords.length > 0) {
    const currentWord = studyWords[currentWordIndex];
    
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <TopNavbar user={{ name: 'John Doe' }} isSidebarOpen={isSidebarOpen} onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)} />
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} activeItem={activeItem} onItemClick={setActiveItem} user={{ name: 'John Doe' }} />

        <main className="lg:ml-64 pt-16">
          <div className="p-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-2xl mx-auto"
            >
              {/* Study Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <Button variant="outline" onClick={() => setStudyMode(false)}>
                    <XCircle className="w-4 h-4 mr-2" />
                    Exit Study
                  </Button>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Word {currentWordIndex + 1} of {studyWords.length}
                  </div>
                </div>
                <ProgressBar value={((currentWordIndex + 1) / studyWords.length) * 100} max={100} className="w-32" />
              </div>

              {/* Study Card */}
              <Card className="overflow-hidden">
                <CardContent className="p-8">
                  <div className="text-center">
                    {/* Progress */}
                    <div className="mb-8">
                      <CircularProgress value={((currentWordIndex + 1) / studyWords.length) * 100} size={80} />
                    </div>

                    {/* Word */}
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                      {currentWord.word}
                    </h1>
                    
                    <div className="flex items-center justify-center gap-4 mb-6">
                      <Badge variant={getLevelColor(currentWord.level)}>
                        {currentWord.level}
                      </Badge>
                      <span className="text-gray-600 dark:text-gray-400">
                        {currentWord.partOfSpeech}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handlePlayAudio(currentWord.audioUrl)}
                        disabled={isPlaying}
                      >
                        <Volume2 className="w-4 h-4" />
                      </Button>
                    </div>

                    {/* Definition (shown on click) */}
                    {showDefinition ? (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8"
                      >
                        <p className="text-xl text-gray-700 dark:text-gray-300 mb-4">
                          {currentWord.definition}
                        </p>
                        
                        <div className="text-left bg-gray-50 dark:bg-gray-800 p-4 rounded-lg mb-6">
                          <h3 className="font-semibold mb-2">Example:</h3>
                          <p className="text-gray-700 dark:text-gray-300 italic">
                            {currentWord.examples[0]}
                          </p>
                        </div>

                        {/* Answer Buttons */}
                        <div className="flex gap-4 justify-center">
                          <Button
                            variant="outline"
                            onClick={() => handleStudyAnswer(false)}
                            className="bg-red-50 border-red-200 text-red-600 hover:bg-red-100"
                          >
                            <XCircle className="w-4 h-4 mr-2" />
                            I didn\'t know this
                          </Button>
                          <Button
                            onClick={() => handleStudyAnswer(true)}
                            className="bg-green-50 border-green-200 text-green-600 hover:bg-green-100"
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            I knew this
                          </Button>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="mb-8">
                        <Button
                          onClick={() => setShowDefinition(true)}
                          size="lg"
                          className="bg-primary-100 text-primary-700 hover:bg-primary-200"
                        >
                          Show Definition
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </main>
      </div>
    );
  };

  const handleNavigation = (itemId) => {
    setActiveItem(itemId);
    
    // Navigate to the appropriate page
    const routes = {
      'dashboard': '/dashboard',
      'lessons': '/lessons',
      'movies': '/movies',
      'speaking': '/speaking',
      'tests': '/tests',
      'books': '/books',
      'vocabulary': '/vocabulary',
      'grammar': '/grammar',
      'analytics': '/analytics',
      'certificates': '/certificates',
      'achievements': '/achievements',
      'friends': '/friends',
      'messages': '/messages',
      'groups': '/groups',
      'profile': '/profile',
      'settings': '/settings'
    };
    
    if (routes[itemId]) {
      navigate(routes[itemId]);
    }
  };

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
        onItemClick={handleNavigation}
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
                  Vocabulary
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  Expand your English vocabulary with smart learning
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                <Input
                  placeholder="Search words..."
                  icon={<Search className="w-5 h-5" />}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-64"
                />
                <Button onClick={() => setStudyMode(true)} disabled={studyWords.length === 0}>
                  <Brain className="w-4 h-4 mr-2" />
                  Study Mode ({studyWords.length})
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Word of the Day */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <Card className="bg-gradient-to-r from-primary-500 to-primary-700 text-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-4">
                      <Award className="w-6 h-6" />
                      <h2 className="text-xl font-semibold">Word of the Day</h2>
                    </div>
                    <h3 className="text-3xl font-bold mb-2">{wordOfTheDay.word}</h3>
                    <p className="text-primary-100 mb-2">{wordOfTheDay.pronunciation}</p>
                    <p className="text-primary-100 mb-4">{wordOfTheDay.definition}</p>
                    <div className="flex items-center gap-4">
                      <Badge variant="secondary" className="bg-white/20 text-white">
                        {wordOfTheDay.level}
                      </Badge>
                      <Button variant="outline" size="sm" className="border-white text-white hover:bg-white hover:text-primary-600">
                        <Volume2 className="w-4 h-4 mr-2" />
                        Listen
                      </Button>
                    </div>
                  </div>
                  <div className="w-32 h-32 bg-white/10 rounded-lg flex items-center justify-center">
                    <BookOpen className="w-16 h-16 text-white/50" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Words</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      {studyStats.totalWords}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Mastered</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      {studyStats.masteredWords}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Study Streak</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      {studyStats.studyStreak} days
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                    <Target className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Avg Mastery</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      {studyStats.averageMastery}%
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-6"
          >
            <Tabs
              tabs={[
                { id: 'my-words', label: 'My Words', icon: BookOpen },
                { id: 'practice', label: 'Practice', icon: Brain },
                { id: 'categories', label: 'Categories', icon: Filter },
                { id: 'progress', label: 'Progress', icon: TrendingUp }
              ]}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </motion.div>

          {/* Tab Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {activeTab === 'my-words' && (
              <div>
                {/* Filters */}
                <div className="flex flex-wrap items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-lg mb-6">
                  <div>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm"
                    >
                      {categories.map(category => (
                        <option key={category.id} value={category.id}>{category.name}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <select
                      value={selectedLevel}
                      onChange={(e) => setSelectedLevel(e.target.value)}
                      className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm"
                    >
                      {levels.map(level => (
                        <option key={level.id} value={level.id}>{level.name}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm"
                    >
                      {sortOptions.map(option => (
                        <option key={option.id} value={option.id}>{option.name}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="text-sm text-gray-600 dark:text-gray-400 ml-auto">
                    {filteredWords.length} words
                  </div>
                </div>

                {/* Words Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredWords.map((word) => (
                    <Card key={word.id} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-1">
                              {word.word}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                              {word.pronunciation}
                            </p>
                          </div>
                          
                          <div className="flex gap-2">
                            <button
                              onClick={() => toggleFavorite(word.id)}
                              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                                word.favorite 
                                  ? 'bg-red-100 text-red-600' 
                                  : 'bg-gray-100 text-gray-600 hover:text-red-500'
                              }`}
                            >
                              <Heart className={`w-4 h-4 ${word.favorite ? 'fill-current' : ''}`} />
                            </button>
                            <button
                              onClick={() => toggleBookmark(word.id)}
                              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                                word.bookmarked 
                                  ? 'bg-blue-100 text-blue-600' 
                                  : 'bg-gray-100 text-gray-600 hover:text-blue-500'
                              }`}
                            >
                              <Bookmark className={`w-4 h-4 ${word.bookmarked ? 'fill-current' : ''}`} />
                            </button>
                          </div>
                        </div>
                        
                        <p className="text-gray-700 dark:text-gray-300 mb-4 line-clamp-2">
                          {word.definition}
                        </p>
                        
                        <div className="flex items-center justify-between mb-4">
                          <Badge variant={getLevelColor(word.level)}>
                            {word.level}
                          </Badge>
                          <Badge variant={getMasteryColor(word.masteryLevel)}>
                            {word.masteryLevel}% mastered
                          </Badge>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600 dark:text-gray-400">Studied</span>
                            <span className="font-medium">{word.studyCount} times</span>
                          </div>
                          <ProgressBar value={word.masteryLevel} max={100} size="sm" />
                        </div>
                        
                        <div className="flex gap-2 mt-4">
                          <Button variant="outline" size="sm" className="flex-1">
                            <Volume2 className="w-4 h-4 mr-1" />
                            Listen
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1">
                            <BookOpen className="w-4 h-4 mr-1" />
                            Study
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'practice' && (
              <Card>
                <CardContent className="p-8 text-center">
                  <Brain className="w-16 h-16 text-primary-600 dark:text-primary-400 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                    Practice Mode
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Test your knowledge with flashcards and spaced repetition
                  </p>
                  <Button size="lg" onClick={() => setStudyMode(true)} disabled={studyWords.length === 0}>
                    <Brain className="w-5 h-5 mr-2" />
                    Start Practice ({studyWords.length} words to review)
                  </Button>
                </CardContent>
              </Card>
            )}

            {activeTab === 'categories' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categories.slice(1).map((category) => {
                  const Icon = category.icon;
                  const count = vocabularyWords.filter(word => word.category === category.id).length;
                  
                  return (
                    <Card key={category.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                            <Icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
                              {category.name}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {count} words
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}

            {activeTab === 'progress' && (
              <div className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                      Weekly Progress
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>Weekly Goal</span>
                          <span>{studyStats.weeklyProgress}%</span>
                        </div>
                        <ProgressBar value={studyStats.weeklyProgress} max={100} />
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600 dark:text-gray-400">Words Studied Today</span>
                          <p className="font-semibold">{studyStats.wordsStudiedToday}</p>
                        </div>
                        <div>
                          <span className="text-gray-600 dark:text-gray-400">Weekly Goal</span>
                          <p className="font-semibold">{studyStats.weeklyGoal} words</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                      Mastery Distribution
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Badge variant="success">Mastered</Badge>
                        <div className="flex-1">
                          <ProgressBar value={(studyStats.masteredWords / studyStats.totalWords) * 100} max={100} size="sm" />
                        </div>
                        <span className="text-sm font-medium">{studyStats.masteredWords}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant="primary">Learning</Badge>
                        <div className="flex-1">
                          <ProgressBar value={(studyStats.learningWords / studyStats.totalWords) * 100} max={100} size="sm" />
                        </div>
                        <span className="text-sm font-medium">{studyStats.learningWords}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant="warning">New</Badge>
                        <div className="flex-1">
                          <ProgressBar value={(studyStats.newWords / studyStats.totalWords) * 100} max={100} size="sm" />
                        </div>
                        <span className="text-sm font-medium">{studyStats.newWords}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </motion.div>
        </div>
      </main>
    </div>
  );
};
export default VocabularyPage;
