import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Volume2,
  VolumeX,
  Eye,
  EyeOff,
  RotateCcw,
  CheckCircle,
  XCircle,
  Star,
  Brain,
  Clock,
  TrendingUp,
  BookOpen,
  Target,
  Zap,
  Award,
  Shuffle,
  Filter,
  Search,
  Plus,
  Download,
  Upload
} from 'lucide-react';
import { cn } from '../../utils/cn';
import Button from '../ui/Button';
import Card from '../ui/Card';
import { Badge } from '../ui/Badge';
import { CircularProgress } from '../ui/Progress';

const FlashcardSystem = () => {
  const [cards, setCards] = useState([]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [studyMode, setStudyMode] = useState('review'); // review, new, difficult
  const [filterLevel, setFilterLevel] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const [studyStats, setStudyStats] = useState({
    totalCards: 0,
    studiedToday: 0,
    correctAnswers: 0,
    streak: 0,
    sessionTime: 0,
    averageDifficulty: 0
  });
  const [sessionCards, setSessionCards] = useState([]);
  const [currentSessionCard, setCurrentSessionCard] = useState(null);
  const [showResults, setShowResults] = useState(false);

  // Sample vocabulary data
  const sampleCards = [
    {
      id: 1,
      word: "Eloquent",
      pronunciation: "/ˈeləkwənt/",
      definition: "Fluent or persuasive in speaking or writing",
      example: "She gave an eloquent speech at the conference.",
      synonyms: ["articulate", "fluent", "expressive"],
      antonyms: ["inarticulate", "tongue-tied"],
      level: "B2",
      category: "speaking",
      imageUrl: "/api/placeholder/eloquent",
      audioUrl: "/api/audio/eloquent.mp3",
      difficulty: 3,
      lastReviewed: null,
      reviewCount: 0,
      correctCount: 0,
      interval: 1,
      easeFactor: 2.5,
      nextReview: new Date()
    },
    {
      id: 2,
      word: "Serendipity",
      pronunciation: "/ˌserənˈdɪpɪti/",
      definition: "The occurrence of events by chance in a happy way",
      example: "It was pure serendipity that we met at the airport.",
      synonyms: ["fortune", "luck", "chance"],
      antonyms: ["misfortune", "bad luck"],
      level: "C1",
      category: "general",
      imageUrl: "/api/placeholder/serendipity",
      audioUrl: "/api/audio/serendipity.mp3",
      difficulty: 4,
      lastReviewed: null,
      reviewCount: 0,
      correctCount: 0,
      interval: 1,
      easeFactor: 2.5,
      nextReview: new Date()
    },
    {
      id: 3,
      word: "Resilient",
      pronunciation: "/rɪˈzɪliənt/",
      definition: "Able to recover quickly from difficulties",
      example: "She's a resilient person who always bounces back from setbacks.",
      synonyms: ["tough", "strong", "durable"],
      antonyms: ["fragile", "weak", "vulnerable"],
      level: "B1",
      category: "personality",
      imageUrl: "/api/placeholder/resilient",
      audioUrl: "/api/audio/resilient.mp3",
      difficulty: 2,
      lastReviewed: null,
      reviewCount: 0,
      correctCount: 0,
      interval: 1,
      easeFactor: 2.5,
      nextReview: new Date()
    }
  ];

  const categories = [
    { id: 'all', name: 'All Categories', icon: BookOpen },
    { id: 'speaking', name: 'Speaking', icon: Volume2 },
    { id: 'business', name: 'Business', icon: Target },
    { id: 'academic', name: 'Academic', icon: Brain },
    { id: 'daily', name: 'Daily Life', icon: Clock },
    { id: 'personality', name: 'Personality', icon: Star },
    { id: 'general', name: 'General', icon: Globe }
  ];

  const levels = [
    { id: 'all', name: 'All Levels' },
    { id: 'A1', name: 'A1 - Beginner' },
    { id: 'A2', name: 'A2 - Elementary' },
    { id: 'B1', name: 'B1 - Intermediate' },
    { id: 'B2', name: 'B2 - Upper Intermediate' },
    { id: 'C1', name: 'C1 - Advanced' },
    { id: 'C2', name: 'C2 - Proficient' }
  ];

  useEffect(() => {
    // Initialize with sample data
    setCards(sampleCards);
    setStudyStats(prev => ({
      ...prev,
      totalCards: sampleCards.length
    }));
  }, []);

  useEffect(() => {
    // Filter cards based on current settings
    let filtered = [...cards];
    
    if (filterLevel !== 'all') {
      filtered = filtered.filter(card => card.level === filterLevel);
    }
    
    if (filterCategory !== 'all') {
      filtered = filtered.filter(card => card.category === filterCategory);
    }
    
    if (searchTerm) {
      filtered = filtered.filter(card => 
        card.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
        card.definition.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (studyMode === 'new') {
      filtered = filtered.filter(card => card.reviewCount === 0);
    } else if (studyMode === 'difficult') {
      filtered = filtered.filter(card => {
        const accuracy = card.reviewCount > 0 ? card.correctCount / card.reviewCount : 0;
        return accuracy < 0.6;
      });
    }

    setSessionCards(filtered);
    if (filtered.length > 0) {
      setCurrentSessionCard(filtered[0]);
      setCurrentCardIndex(0);
    } else {
      setCurrentSessionCard(null);
    }
  }, [cards, filterLevel, filterCategory, searchTerm, studyMode]);

  const flipCard = () => {
    setIsFlipped(!isFlipped);
    setShowHint(false);
  };

  const playAudio = (audioUrl) => {
    if (audioUrl && isSoundEnabled) {
      const audio = new Audio(audioUrl);
      audio.play();
    }
  };

  const calculateNextReview = (card, quality) => {
    // SuperMemo SM-2 Algorithm
    let { easeFactor, interval, reviewCount } = card;
    
    if (quality < 3) {
      interval = 1;
      reviewCount = 1;
    } else {
      if (reviewCount === 0) {
        interval = 1;
      } else if (reviewCount === 1) {
        interval = 6;
      } else {
        interval = Math.round(interval * easeFactor);
      }
      reviewCount += 1;
    }
    
    easeFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
    easeFactor = Math.max(1.3, easeFactor);
    
    const nextReview = new Date();
    nextReview.setDate(nextReview.getDate() + interval);
    
    return { easeFactor, interval, reviewCount, nextReview };
  };

  const handleAnswer = (quality) => {
    if (!currentSessionCard) return;

    const updatedCard = {
      ...currentSessionCard,
      lastReviewed: new Date(),
      reviewCount: currentSessionCard.reviewCount + 1,
      correctCount: currentSessionCard.correctCount + (quality >= 3 ? 1 : 0),
      ...calculateNextReview(currentSessionCard, quality)
    };

    // Update cards array
    setCards(prev => prev.map(card => 
      card.id === currentSessionCard.id ? updatedCard : card
    ));

    // Update stats
    setStudyStats(prev => ({
      ...prev,
      studiedToday: prev.studiedToday + 1,
      correctAnswers: prev.correctAnswers + (quality >= 3 ? 1 : 0),
      streak: quality >= 3 ? prev.streak + 1 : 0
    }));

    // Move to next card
    if (currentCardIndex < sessionCards.length - 1) {
      setCurrentCardIndex(prev => prev + 1);
      setCurrentSessionCard(sessionCards[currentCardIndex + 1]);
      setIsFlipped(false);
      setShowHint(false);
    } else {
      // Session completed
      setShowResults(true);
    }
  };

  const resetSession = () => {
    setCurrentCardIndex(0);
    setIsFlipped(false);
    setShowHint(false);
    setShowResults(false);
    if (sessionCards.length > 0) {
      setCurrentSessionCard(sessionCards[0]);
    }
  };

  const shuffleCards = () => {
    const shuffled = [...sessionCards].sort(() => Math.random() - 0.5);
    setSessionCards(shuffled);
    setCurrentCardIndex(0);
    if (shuffled.length > 0) {
      setCurrentSessionCard(shuffled[0]);
    }
    setIsFlipped(false);
  };

  if (showResults) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Award className="w-10 h-10 text-green-600" />
          </div>
          
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Session Complete!</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <Card className="text-center">
              <div className="text-2xl font-bold text-primary-600">{studyStats.studiedToday}</div>
              <div className="text-sm text-gray-600">Cards Studied</div>
            </Card>
            <Card className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {studyStats.studiedToday > 0 ? Math.round((studyStats.correctAnswers / studyStats.studiedToday) * 100) : 0}%
              </div>
              <div className="text-sm text-gray-600">Accuracy</div>
            </Card>
            <Card className="text-center">
              <div className="text-2xl font-bold text-orange-600">{studyStats.streak}</div>
              <div className="text-sm text-gray-600">Streak</div>
            </Card>
            <Card className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {Math.round(studyStats.sessionTime / 60)}m
              </div>
              <div className="text-sm text-gray-600">Time Spent</div>
            </Card>
          </div>
          
          <div className="flex justify-center space-x-4">
            <Button onClick={resetSession}>
              <RotateCcw className="w-4 h-4 mr-2" />
              Study Again
            </Button>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Progress
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Vocabulary Flashcards</h1>
            <p className="text-gray-600 mt-2">Master vocabulary with spaced repetition</p>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="text-sm text-gray-600">Session Progress</div>
              <div className="flex items-center space-x-2">
                <div className="text-lg font-semibold text-primary-600">
                  {currentCardIndex + 1}/{sessionCards.length}
                </div>
                <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary-500 transition-all duration-300"
                    style={{ width: `${sessionCards.length > 0 ? ((currentCardIndex + 1) / sessionCards.length) * 100 : 0}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Controls */}
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex flex-wrap items-center gap-4">
            {/* Search */}
            <div className="flex-1 min-w-64">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search words or definitions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Level Filter */}
            <select
              value={filterLevel}
              onChange={(e) => setFilterLevel(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {levels.map(level => (
                <option key={level.id} value={level.id}>{level.name}</option>
              ))}
            </select>

            {/* Category Filter */}
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category.id} value={category.id}>{category.name}</option>
              ))}
            </select>

            {/* Study Mode */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              {['review', 'new', 'difficult'].map(mode => (
                <button
                  key={mode}
                  onClick={() => setStudyMode(mode)}
                  className={cn(
                    "px-4 py-2 rounded-md text-sm font-medium transition-all",
                    studyMode === mode
                      ? "bg-white text-primary-600 shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  )}
                >
                  {mode.charAt(0).toUpperCase() + mode.slice(1)}
                </button>
              ))}
            </div>

            {/* Actions */}
            <Button
              variant="outline"
              size="sm"
              onClick={shuffleCards}
              disabled={sessionCards.length === 0}
            >
              <Shuffle className="w-4 h-4 mr-2" />
              Shuffle
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsSoundEnabled(!isSoundEnabled)}
            >
              {isSoundEnabled ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      {currentSessionCard ? (
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Flashcard */}
          <div className="lg:col-span-2">
            <motion.div
              className="relative h-96 cursor-pointer"
              onClick={flipCard}
              style={{ perspective: '1000px' }}
            >
              <motion.div
                className="absolute inset-0 w-full h-full"
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Front Side */}
                <Card className="absolute inset-0 flex flex-col items-center justify-center p-8 backface-hidden">
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-4 mb-6">
                      <Badge variant={currentSessionCard.level === 'A1' || currentSessionCard.level === 'A2' ? 'success' : 
                                   currentSessionCard.level === 'B1' || currentSessionCard.level === 'B2' ? 'warning' : 'error'}>
                        {currentSessionCard.level}
                      </Badge>
                      <Badge variant="outline">{currentSessionCard.category}</Badge>
                    </div>
                    
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                      {currentSessionCard.word}
                    </h2>
                    
                    <div className="flex items-center justify-center space-x-2 mb-6">
                      <span className="text-lg text-gray-600">{currentSessionCard.pronunciation}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          playAudio(currentSessionCard.audioUrl);
                        }}
                        className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                      >
                        <Volume2 className="w-5 h-5 text-gray-600" />
                      </button>
                    </div>
                    
                    <div className="text-sm text-gray-500">
                      Click to flip • {currentCardIndex + 1} of {sessionCards.length}
                    </div>
                  </div>
                </Card>

                {/* Back Side */}
                <Card className="absolute inset-0 flex flex-col p-8 backface-hidden"
                      style={{ transform: 'rotateY(180deg)' }}>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-semibold text-gray-900">Definition</h3>
                      <div className="flex items-center space-x-2">
                        <Badge variant={currentSessionCard.level === 'A1' || currentSessionCard.level === 'A2' ? 'success' : 
                                     currentSessionCard.level === 'B1' || currentSessionCard.level === 'B2' ? 'warning' : 'error'}>
                          {currentSessionCard.level}
                        </Badge>
                        <Badge variant="outline">{currentSessionCard.category}</Badge>
                      </div>
                    </div>
                    
                    <p className="text-lg text-gray-800 mb-6">
                      {currentSessionCard.definition}
                    </p>
                    
                    <div className="mb-6">
                      <h4 className="font-medium text-gray-900 mb-2">Example:</h4>
                      <p className="text-gray-700 italic">
                        "{currentSessionCard.example}"
                      </p>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Synonyms:</h4>
                        <div className="flex flex-wrap gap-2">
                          {currentSessionCard.synonyms.map((synonym, index) => (
                            <Badge key={index} variant="outline" size="sm">
                              {synonym}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Antonyms:</h4>
                        <div className="flex flex-wrap gap-2">
                          {currentSessionCard.antonyms.map((antonym, index) => (
                            <Badge key={index} variant="outline" size="sm">
                              {antonym}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-center text-sm text-gray-500 mt-4">
                    Click to flip back
                  </div>
                </Card>
              </motion.div>
            </motion.div>

            {/* Answer Buttons */}
            {isFlipped && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6"
              >
                <Card className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">How well did you know this?</h3>
                  <div className="grid grid-cols-5 gap-2">
                    {[1, 2, 3, 4, 5].map(quality => (
                      <button
                        key={quality}
                        onClick={() => handleAnswer(quality)}
                        className={cn(
                          "p-4 rounded-lg border-2 transition-all hover:scale-105",
                          quality <= 2
                            ? "border-red-200 hover:border-red-300 hover:bg-red-50"
                            : quality === 3
                            ? "border-yellow-200 hover:border-yellow-300 hover:bg-yellow-50"
                            : "border-green-200 hover:border-green-300 hover:bg-green-50"
                        )}
                      >
                        <div className="text-center">
                          <div className="text-2xl mb-1">
                            {quality <= 2 ? '😟' : quality === 3 ? '😐' : '🤩'}
                          </div>
                          <div className="text-xs text-gray-600">
                            {quality <= 2 ? 'Hard' : quality === 3 ? 'Good' : 'Easy'}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </Card>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Study Stats */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Study Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Cards Today</span>
                  <span className="font-medium">{studyStats.studiedToday}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Accuracy</span>
                  <span className="font-medium">
                    {studyStats.studiedToday > 0 ? Math.round((studyStats.correctAnswers / studyStats.studiedToday) * 100) : 0}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Current Streak</span>
                  <span className="font-medium text-orange-600">{studyStats.streak} 🔥</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Session Time</span>
                  <span className="font-medium">{Math.round(studyStats.sessionTime / 60)}m</span>
                </div>
              </div>
            </Card>

            {/* Card Progress */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Card Progress</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Review Count</span>
                    <span className="font-medium">{currentSessionCard.reviewCount}</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-500 transition-all duration-300"
                      style={{ width: `${Math.min(currentSessionCard.reviewCount * 20, 100)}%` }}
                    />
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Accuracy</span>
                    <span className="font-medium">
                      {currentSessionCard.reviewCount > 0 ? Math.round((currentSessionCard.correctCount / currentSessionCard.reviewCount) * 100) : 0}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-green-500 transition-all duration-300"
                      style={{ 
                        width: `${currentSessionCard.reviewCount > 0 ? (currentSessionCard.correctCount / currentSessionCard.reviewCount) * 100 : 0}%` 
                      }}
                    />
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Next Review</span>
                    <span className="font-medium">{currentSessionCard.interval} days</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-purple-500 transition-all duration-300"
                      style={{ width: `${Math.min(currentSessionCard.interval * 10, 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Add New Card
                </Button>
                <Button variant="outline" size="sm" className="w-full">
                  <Upload className="w-4 h-4 mr-2" />
                  Import Cards
                </Button>
                <Button variant="outline" size="sm" className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Export Cards
                </Button>
              </div>
            </Card>
          </div>
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <BookOpen className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No cards found</h3>
          <p className="text-gray-600 mb-6">
            Try adjusting your filters or add some new cards to get started.
          </p>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add New Card
          </Button>
        </div>
      )}
    </div>
  );
};

export default FlashcardSystem;
