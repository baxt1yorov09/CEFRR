import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX,
  Maximize2,
  SkipForward,
  SkipBack,
  Settings,
  Globe,
  Clock,
  Star,
  Heart,
  Bookmark,
  Share2,
  Download,
  Eye,
  EyeOff,
  Subtitles,
  Languages,
  Film,
  Tv,
  Search,
  Filter,
  ChevronRight,
  ChevronLeft,
  PlayCircle,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Calendar,
  Users,
  MessageCircle,
  Zap,
  Award,
  BarChart3,
  Headphones,
  FileText,
  BookOpen,
  Target,
  Lightbulb,
  Hash,
  User
} from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { cn } from '../../utils/cn';

const Movies = () => {
  const [currentView, setCurrentView] = useState('library'); // library, player, progress, vocabulary
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentMovie, setCurrentMovie] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [subtitleLanguage, setSubtitleLanguage] = useState('english');
  const [selectedWords, setSelectedWords] = useState(new Set());
  const [showVocabularyPanel, setShowVocabularyPanel] = useState(false);
  const [watchProgress, setWatchProgress] = useState({});
  const [isFullscreen, setIsFullscreen] = useState(false);
  const videoRef = useRef(null);
  const progressBarRef = useRef(null);

  // Sample movies data
  const [movies] = useState([
    {
      id: 1,
      title: 'The Social Network',
      originalTitle: 'The Social Network',
      year: 2010,
      duration: 120,
      level: 'B2',
      genres: ['Drama', 'Biography'],
      rating: 7.7,
      description: 'The story of Facebook founder Mark Zuckerberg and his rise to fame.',
      thumbnail: '/api/placeholder/movie/social-network',
      videoUrl: '/api/video/social-network.mp4',
      director: 'David Fincher',
      cast: ['Jesse Eisenberg', 'Andrew Garfield', 'Justin Timberlake'],
      language: 'English',
      country: 'USA',
      views: 15420,
      likes: 892,
      tags: ['business', 'technology', 'startup', 'social media'],
      difficulty: 'Medium',
      vocabularyCount: 156,
      watchTime: 45,
      completionRate: 78,
      subtitles: {
        english: [
          { time: 0, text: 'You know, you really don\'t need a forensics team to get to the bottom of this.' },
          { time: 5, text: 'If you guys were the inventors of Facebook, you\'d have invented Facebook.' },
          { time: 10, text: 'Did you know there are more people with genius IQs living in China...' }
        ],
        uzbek: [
          { time: 0, text: 'Bilasiz, sizga bu ishni hal qilish uchun tergov jamoasi kerak emas.' },
          { time: 5, text: 'Agar siz Facebook ixtirochilari bo\'lsangiz, Facebookni ixtirochgan bo\'lardingiz.' },
          { time: 10, text: 'Xitoyda Xitoyda yuqori IQ ga ega bo\'lgan odamlar ko\'proq borligini bilasizmi...' }
        ]
      },
      vocabulary: [
        { word: 'forensics', definition: 'scientific tests or techniques used to investigate crimes', level: 'C1', time: 2 },
        { word: 'inventors', definition: 'people who create or design new things', level: 'B1', time: 8 },
        { word: 'genius', definition: 'someone with exceptional intellectual ability', level: 'B2', time: 15 }
      ]
    },
    {
      id: 2,
      title: 'Friends',
      originalTitle: 'Friends',
      year: 1994,
      duration: 22,
      level: 'A2',
      genres: ['Comedy', 'Romance'],
      rating: 8.9,
      description: 'Six friends living in New York City navigate life and love.',
      thumbnail: '/api/placeholder/movie/friends',
      videoUrl: '/api/video/friends.mp4',
      director: 'Various',
      cast: ['Jennifer Aniston', 'Courteney Cox', 'Lisa Kudrow', 'Matt LeBlanc', 'Matthew Perry', 'David Schwimmer'],
      language: 'English',
      country: 'USA',
      views: 45680,
      likes: 2341,
      tags: ['comedy', 'friends', 'relationships', 'everyday life'],
      difficulty: 'Easy',
      vocabularyCount: 89,
      watchTime: 18,
      completionRate: 92,
      subtitles: {
        english: [
          { time: 0, text: 'Welcome to my apartment! I hope you like it.' },
          { time: 3, text: 'Could I BE any more comfortable?' },
          { time: 6, text: 'How you doin\'?' }
        ],
        uzbek: [
          { time: 0, text: 'Mening kvartirimga xush kelibsiz! Umid qilamanki sizga yoqadi.' },
          { time: 3, text: 'Qanchal qulay bo\'lishi mumkin emas?' },
          { time: 6, text: 'Qalay qilib turibsizmi?' }
        ]
      },
      vocabulary: [
        { word: 'apartment', definition: 'a set of rooms for living in', level: 'A1', time: 1 },
        { word: 'comfortable', definition: 'providing physical ease and relaxation', level: 'A2', time: 4 },
        { word: 'welcome', definition: 'greet someone in a friendly way', level: 'A1', time: 0 }
      ]
    },
    {
      id: 3,
      title: 'The Pursuit of Happyness',
      originalTitle: 'The Pursuit of Happyness',
      year: 2006,
      duration: 117,
      level: 'B1',
      genres: ['Drama', 'Biography'],
      rating: 8.0,
      description: 'A struggling salesman takes custody of his son as they face homelessness.',
      thumbnail: '/api/placeholder/movie/pursuit-happyness',
      videoUrl: '/api/video/pursuit-happyness.mp4',
      director: 'Gabriele Muccino',
      cast: ['Will Smith', 'Jaden Smith', 'Thandie Newton'],
      language: 'English',
      country: 'USA',
      views: 32150,
      likes: 1567,
      tags: ['inspiration', 'family', 'struggle', 'success'],
      difficulty: 'Medium',
      vocabularyCount: 134,
      watchTime: 38,
      completionRate: 85,
      subtitles: {
        english: [
          { time: 0, text: 'This part of my life is called "running."' },
          { time: 5, text: 'I\'m running because I want to catch up with life.' },
          { time: 10, text: 'You got a dream, you gotta protect it.' }
        ],
        uzbek: [
          { time: 0, text: 'Mening hayotimning bu qismi "qochish" deb ataladi.' },
          { time: 5, text: 'Men hayotga yetib olish uchun qochyapman.' },
          { time: 10, text: 'Orzangiz bor, uni himoyalangiz kerak.' }
        ]
      },
      vocabulary: [
        { word: 'struggle', definition: 'difficult effort', level: 'B1', time: 2 },
        { word: 'protect', definition: 'keep safe from harm', level: 'A2', time: 10 },
        { word: 'dream', definition: 'something you want to achieve', level: 'A1', time: 8 }
      ]
    },
    {
      id: 4,
      title: 'Inception',
      originalTitle: 'Inception',
      year: 2010,
      duration: 148,
      level: 'C1',
      genres: ['Sci-Fi', 'Thriller'],
      rating: 8.8,
      description: 'A thief who steals corporate secrets through dream-sharing technology.',
      thumbnail: '/api/placeholder/movie/inception',
      videoUrl: '/api/video/inception.mp4',
      director: 'Christopher Nolan',
      cast: ['Leonardo DiCaprio', 'Marion Cotillard', 'Tom Hardy'],
      language: 'English',
      country: 'USA',
      views: 28940,
      likes: 1987,
      tags: ['science fiction', 'dreams', 'psychology', 'complex'],
      difficulty: 'Hard',
      vocabularyCount: 234,
      watchTime: 52,
      completionRate: 71,
      subtitles: {
        english: [
          { time: 0, text: 'Your mind is the scene of the crime.' },
          { time: 5, text: 'We must extract him with the power of inception.' },
          { time: 10, text: 'Dreams feel real while we\'re in them.' }
        ],
        uzbek: [
          { time: 0, text: 'Sizning aqli - jinoyat sodirining joyi.' },
          { time: 5, text: 'Biz uni inception kuchki bilan uni chiqarishimiz kerak.' },
          { time: 10, text: 'Orzular biz ular ichida haqiqiyatdek tuyuladi.' }
        ]
      },
      vocabulary: [
        { word: 'inception', definition: 'the beginning or start of something', level: 'C1', time: 3 },
        { word: 'extract', definition: 'remove or take out something', level: 'B2', time: 6 },
        { word: 'complex', definition: 'complicated or difficult', level: 'B2', time: 10 }
      ]
    }
  ]);

  const [genres] = useState([
    { id: 1, name: 'Drama', count: 45, icon: '🎭', color: 'bg-purple-100' },
    { id: 2, name: 'Comedy', count: 32, icon: '😄', color: 'bg-yellow-100' },
    { id: 3, name: 'Action', count: 28, icon: '💥', color: 'bg-red-100' },
    { id: 4, name: 'Sci-Fi', count: 25, icon: '🚀', color: 'bg-blue-100' },
    { id: 5, name: 'Romance', count: 38, icon: '💕', color: 'bg-pink-100' },
    { id: 6, name: 'Thriller', count: 22, icon: '🔍', color: 'bg-gray-100' }
  ]);

  const [watchStats, setWatchStats] = useState({
    totalMovies: 156,
    moviesWatched: 87,
    totalWatchTime: 1240, // minutes
    averageSessionTime: 18,
    currentStreak: 8,
    longestStreak: 15,
    vocabularyLearned: 456,
    comprehensionScore: 82
  });

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.volume = volume;
      videoRef.current.playbackRate = playbackSpeed;
    }
  }, [volume, playbackSpeed]);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      setDuration(videoRef.current.duration || 0);
      
      // Update watch progress
      const progress = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setWatchProgress(prev => ({
        ...prev,
        [currentMovie.id]: progress
      }));
    }
  };

  const handleSeek = (e) => {
    const rect = progressBarRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    if (videoRef.current) {
      videoRef.current.currentTime = percentage * videoRef.current.duration;
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
    }
  };

  const handleSpeedChange = (speed) => {
    setPlaybackSpeed(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  };

  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      videoRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const handleWordClick = (word, definition) => {
    if (selectedWords.has(word)) {
      setSelectedWords(prev => {
        const newSet = new Set(prev);
        newSet.delete(word);
        return newSet;
      });
    } else {
      setSelectedWords(prev => new Set(prev).add(word));
    }
    setShowVocabularyPanel(true);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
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

  const getDifficultyColor = (difficulty) => {
    const colors = {
      'Easy': 'bg-green-100 text-green-700',
      'Medium': 'bg-yellow-100 text-yellow-700',
      'Hard': 'bg-red-100 text-red-700'
    };
    return colors[difficulty] || 'bg-gray-100 text-gray-700';
  };

  const getCurrentSubtitle = () => {
    if (!currentMovie || !showSubtitles) return null;
    
    const subtitles = currentMovie.subtitles[subtitleLanguage] || [];
    return subtitles.find(sub => 
      Math.abs(sub.time - currentTime) < 1
    );
  };

  const startWatching = (movie) => {
    setCurrentMovie(movie);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setSelectedWords(new Set());
    setShowVocabularyPanel(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Movies & TV Shows</h1>
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <Film className="w-4 h-4" />
                <span>{watchStats.moviesWatched}/{watchStats.totalMovies} watched</span>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search movies..."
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
                  value={selectedGenre}
                  onChange={(e) => setSelectedGenre(e.target.value)}
                  className="px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 border-0 text-sm"
                >
                  <option value="all">All Genres</option>
                  {genres.map(genre => (
                    <option key={genre.id} value={genre.name}>{genre.name}</option>
                  ))}
                </select>
              </div>
              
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
              { id: 'library', label: 'Movie Library', icon: Film },
              { id: 'progress', label: 'Watch Progress', icon: BarChart3 },
              { id: 'vocabulary', label: 'Vocabulary', icon: BookOpen },
              { id: 'stats', label: 'Statistics', icon: Users }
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
        {/* Movie Library View */}
        {currentView === 'library' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Movies Grid */}
            <div className="lg:col-span-3">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {movies.map((movie) => (
                  <Card key={movie.id} className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group">
                    {/* Movie Thumbnail */}
                    <div className="relative h-64 bg-gray-200">
                      <img 
                        src={movie.thumbnail} 
                        alt={movie.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity duration-300 flex items-center justify-center">
                        <PlayCircle className="w-16 h-16 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                      
                      {/* Level Badge */}
                      <div className="absolute top-2 right-2">
                        <span className={cn("px-2 py-1 rounded-full text-xs font-medium", getLevelColor(movie.level))}>
                          {movie.level}
                        </span>
                      </div>
                      
                      {/* Progress Bar */}
                      {watchProgress[movie.id] && (
                        <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 p-2">
                          <div className="w-full bg-gray-600 rounded-full h-1">
                            <div 
                              className="bg-primary-500 h-1 rounded-full transition-all duration-300"
                              style={{ width: `${watchProgress[movie.id]}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {/* Movie Info */}
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs text-gray-500">{movie.year}</span>
                        <span className="text-xs text-gray-500">•</span>
                        <span className="text-xs text-gray-500">{movie.duration} min</span>
                        <span className="text-xs text-gray-500">•</span>
                        <span className={cn("px-2 py-1 rounded-full text-xs font-medium", getDifficultyColor(movie.difficulty))}>
                          {movie.difficulty}
                        </span>
                      </div>
                      
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                        {movie.title}
                      </h3>
                      
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                        {movie.description}
                      </p>
                      
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                          <span className="text-sm font-medium text-gray-900 dark:text-white">{movie.rating}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <Eye className="w-3 h-3" />
                          <span>{movie.views.toLocaleString()}</span>
                          <Heart className="w-3 h-3" />
                          <span>{movie.likes}</span>
                        </div>
                      </div>
                      
                      {/* Tags */}
                      <div className="flex flex-wrap gap-1 mb-4">
                        {movie.tags.map((tag, index) => (
                          <span key={index} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      {/* Stats */}
                      <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-4">
                        <span>{movie.vocabularyCount} vocabulary words</span>
                        <span>{movie.completionRate}% completion</span>
                      </div>
                      
                      {/* Actions */}
                      <div className="flex gap-2">
                        <Button 
                          className="flex-1"
                          onClick={() => startWatching(movie)}
                        >
                          Watch Now
                        </Button>
                        <Button variant="outline" size="sm">
                          <Bookmark className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Genres */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Genres</h3>
                <div className="space-y-2">
                  {genres.map((genre) => (
                    <div key={genre.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{genre.icon}</span>
                        <span className="font-medium text-gray-900 dark:text-white">{genre.name}</span>
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">{genre.count}</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Watch Stats */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Your Stats</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Movies Watched</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{watchStats.moviesWatched}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Watch Time</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{Math.round(watchStats.totalWatchTime / 60)}h {watchStats.totalWatchTime % 60}m</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Vocabulary Learned</span>
                    <span className="text-sm font-medium text-primary-600">{watchStats.vocabularyLearned}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Current Streak</span>
                    <span className="text-sm font-medium text-orange-600">{watchStats.currentStreak} days 🔥</span>
                  </div>
                </div>
              </Card>

              {/* Quick Actions */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start">
                    <BookMarked className="w-4 h-4 mr-2" />
                    My Watchlist
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="w-4 h-4 mr-2" />
                    Download Videos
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

        {/* Video Player View */}
        {currentView === 'library' && currentMovie && (
          <div className="max-w-6xl mx-auto">
            <Card className="overflow-hidden">
              {/* Video Player */}
              <div className="relative bg-black">
                <video
                  ref={videoRef}
                  src={currentMovie.videoUrl}
                  className="w-full"
                  onTimeUpdate={handleTimeUpdate}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                />
                
                {/* Video Controls Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  {/* Progress Bar */}
                  <div 
                    className="w-full bg-gray-600 rounded-full h-1 cursor-pointer mb-4"
                    ref={progressBarRef}
                    onClick={handleSeek}
                  >
                    <div 
                      className="bg-primary-500 h-1 rounded-full transition-all duration-300"
                      style={{ width: `${(currentTime / duration) * 100}%` }}
                    />
                  </div>
                  
                  {/* Controls */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {/* Play/Pause */}
                      <button
                        onClick={handlePlayPause}
                        className="w-10 h-10 rounded-full bg-primary-500 text-white flex items-center justify-center hover:bg-primary-600 transition-colors"
                      >
                        {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                      </button>
                      
                      {/* Time Display */}
                      <div className="text-white text-sm">
                        <span>{formatTime(currentTime)}</span>
                        <span className="mx-2">/</span>
                        <span>{formatTime(duration)}</span>
                      </div>
                      
                      {/* Skip Controls */}
                      <div className="flex items-center gap-2">
                        <button className="text-white hover:text-gray-300 transition-colors">
                          <SkipBack className="w-5 h-5" />
                        </button>
                        <button className="text-white hover:text-gray-300 transition-colors">
                          <SkipForward className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      {/* Volume Control */}
                      <div className="flex items-center gap-2">
                        <button className="text-white hover:text-gray-300 transition-colors">
                          {volume > 0 ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
                        </button>
                        <input
                          type="range"
                          min="0"
                          max="1"
                          step="0.1"
                          value={volume}
                          onChange={handleVolumeChange}
                          className="w-24 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>
                      
                      {/* Speed Control */}
                      <div className="flex items-center gap-2">
                        <button className="text-white hover:text-gray-300 transition-colors text-sm">
                          {playbackSpeed}x
                        </button>
                        <div className="bg-gray-600 rounded-lg p-1">
                          {[0.5, 0.75, 1, 1.25, 1.5, 2].map(speed => (
                            <button
                              key={speed}
                              onClick={() => handleSpeedChange(speed)}
                              className={cn(
                                "px-2 py-1 rounded text-xs hover:bg-gray-500 transition-colors",
                                playbackSpeed === speed ? "bg-gray-500" : ""
                              )}
                            >
                              {speed}x
                            </button>
                          ))}
                        </div>
                      </div>
                      
                      {/* Subtitle Toggle */}
                      <button
                        onClick={() => setShowSubtitles(!showSubtitles)}
                        className={cn(
                          "p-2 rounded hover:bg-gray-600 transition-colors",
                          showSubtitles ? "bg-gray-600" : ""
                        )}
                      >
                        <Subtitles className="w-5 h-5 text-white" />
                      </button>
                      
                      {/* Language Selection */}
                      <select
                        value={subtitleLanguage}
                        onChange={(e) => setSubtitleLanguage(e.target.value)}
                        className="bg-gray-600 text-white border-0 rounded px-2 py-1 text-sm"
                      >
                        <option value="english">English</option>
                        <option value="uzbek">Uzbek</option>
                      </select>
                      
                      {/* Fullscreen */}
                      <button
                        onClick={handleFullscreen}
                        className="text-white hover:text-gray-300 transition-colors"
                      >
                        <Maximize2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
                
                {/* Subtitles */}
                {showSubtitles && getCurrentSubtitle() && (
                  <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2">
                    <div className="bg-black/80 text-white px-4 py-2 rounded-lg text-center">
                      {getCurrentSubtitle().text}
                    </div>
                  </div>
                )}
              </div>
              
              {/* Movie Info */}
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                      {currentMovie.title}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">{currentMovie.description}</p>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <span>{currentMovie.year}</span>
                      <span>•</span>
                      <span>{currentMovie.duration} min</span>
                      <span>•</span>
                      <span>{currentMovie.director}</span>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span>{currentMovie.rating}</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {currentMovie.genres.map((genre, index) => (
                        <span key={index} className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm">
                          {genre}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex flex-wrap gap-1">
                      {currentMovie.tags.map((tag, index) => (
                        <span key={index} className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Actions */}
                  <div className="flex items-center gap-4">
                    <Button variant="outline">
                      <Heart className="w-4 h-4 mr-2" />
                      Like
                    </Button>
                    <Button variant="outline">
                      <Bookmark className="w-4 h-4 mr-2" />
                      Save
                    </Button>
                    <Button variant="outline">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                    <Button variant="outline">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>
                
                {/* Vocabulary Panel */}
                {showVocabularyPanel && selectedWords.size > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="border-t border-gray-200 dark:border-gray-600 pt-6"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Vocabulary from Movie</h3>
                    <div className="space-y-3">
                      {Array.from(selectedWords).map(word => {
                        const vocab = currentMovie.vocabulary.find(v => v.word === word);
                        return (
                          <div key={word} className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium text-gray-900 dark:text-white">{word}</span>
                              <span className={cn("px-2 py-1 rounded-full text-xs font-medium", getLevelColor(vocab.level))}>
                                {vocab.level}
                              </span>
                            </div>
                            <p className="text-sm text-gray-700 dark:text-gray-300">{vocab.definition}</p>
                            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                              Appears at {vocab.time}s
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </div>
            </Card>
          </div>
        )}

        {/* Watch Progress View */}
        {currentView === 'progress' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Progress Overview */}
            <div className="lg:col-span-2">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <Card className="p-4 text-center">
                  <div className="text-2xl font-bold text-primary-600 mb-1">{watchStats.totalMovies}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Total Movies</div>
                </Card>
                <Card className="p-4 text-center">
                  <div className="text-2xl font-bold text-success-600 mb-1">{watchStats.moviesWatched}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Watched</div>
                </Card>
                <Card className="p-4 text-center">
                  <div className="text-2xl font-bold text-warning-600 mb-1">{watchStats.totalWatchTime}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Minutes</div>
                </Card>
                <Card className="p-4 text-center">
                  <div className="text-2xl font-bold text-orange-600 mb-1">{watchStats.currentStreak}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Day Streak</div>
                </Card>
              </div>

              {/* Watch Activity Chart */}
              <Card className="p-6 mb-8">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Watch Activity</h3>
                <div className="grid grid-cols-7 gap-1 mb-4">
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
                <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400">
                  <span>Less</span>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-success-100 rounded" />
                    <div className="w-3 h-3 bg-success-300 rounded" />
                    <div className="w-3 h-3 bg-success-500 rounded" />
                  </div>
                  <span>More</span>
                </div>
              </Card>

              {/* Level Progress */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">CEFR Level Progress</h3>
                <div className="space-y-4">
                  {[
                    { level: 'A1', completed: 12, total: 15, color: 'bg-green-500' },
                    { level: 'A2', completed: 18, total: 25, color: 'bg-blue-500' },
                    { level: 'B1', completed: 15, total: 30, color: 'bg-yellow-500' },
                    { level: 'B2', completed: 20, total: 35, color: 'bg-orange-500' },
                    { level: 'C1', completed: 12, total: 25, color: 'bg-red-500' },
                    { level: 'C2', completed: 8, total: 20, color: 'bg-purple-500' }
                  ].map((level) => (
                    <div key={level.level} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-900 dark:text-white">CEFR {level.level}</span>
                        <span className="text-sm text-gray-600 dark:text-gray-400">{level.completed}/{level.total}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`${level.color} h-2 rounded-full transition-all duration-500`}
                          style={{ width: `${(level.completed / level.total) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Sidebar Stats */}
            <div className="space-y-6">
              {/* Watch Streak */}
              <Card className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Flame className="w-5 h-5 text-orange-500" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Watch Streak</h3>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-orange-600 mb-2">{watchStats.currentStreak}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">days in a row</div>
                  <div className="mt-4">
                    <div className="flex justify-center gap-1">
                      {Array.from({ length: 7 }, (_, i) => (
                        <div
                          key={i}
                          className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold",
                            i < watchStats.currentStreak ? "bg-orange-500 text-white" : "bg-gray-200 text-gray-500"
                          )}
                        >
                          {i < watchStats.currentStreak ? '✓' : ''}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>

              {/* Vocabulary Mastery */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Vocabulary Mastery</h3>
                <div className="space-y-3">
                  {[
                    { level: 'A1', words: 89, mastered: 75 },
                    { level: 'A2', words: 156, mastered: 120 },
                    { level: 'B1', words: 234, mastered: 180 },
                    { level: 'B2', words: 345, mastered: 250 }
                  ].map((vocab) => (
                    <div key={vocab.level} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-900 dark:text-white">{vocab.level} Words</span>
                        <span className="text-sm text-gray-600 dark:text-gray-400">{vocab.mastered}/{vocab.words}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full"
                          style={{ width: `${(vocab.mastered / vocab.words) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Watching Goals */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Watching Goals</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Daily Goal</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">30 min</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Weekly Goal</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">3 movies</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Monthly Goal</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">12 movies</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Vocabulary View */}
        {currentView === 'vocabulary' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Vocabulary List */}
            <div className="lg:col-span-2">
              <Card className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Movie Vocabulary</h2>
                
                <div className="space-y-4">
                  {movies.map((movie) => (
                    <div key={movie.id} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">{movie.title}</h3>
                          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                            <span className={cn("px-2 py-1 rounded-full text-xs font-medium", getLevelColor(movie.level))}>
                              {movie.level}
                            </span>
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                              {movie.vocabularyCount} words
                            </span>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-2" />
                          Review
                        </Button>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {movie.vocabulary.map((vocab, index) => (
                          <div key={index} className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium text-gray-900 dark:text-white">{vocab.word}</span>
                              <span className={cn("px-2 py-1 rounded-full text-xs font-medium", getLevelColor(vocab.level))}>
                                {vocab.level}
                              </span>
                            </div>
                            <p className="text-sm text-gray-700 dark:text-gray-300">{vocab.definition}</p>
                            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                              From {vocab.time}s
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Vocabulary Stats */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Vocabulary Stats</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Words</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{watchStats.vocabularyLearned}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Mastered</span>
                    <span className="text-sm font-medium text-success-600">312</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Learning</span>
                    <span className="text-sm font-medium text-warning-600">144</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">New</span>
                    <span className="text-sm font-medium text-primary-600">156</span>
                  </div>
                </div>
              </Card>

              {/* Level Distribution */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Level Distribution</h3>
                <div className="space-y-3">
                  {[
                    { level: 'A1-A2', count: 89, percentage: 28, color: 'bg-green-500' },
                    { level: 'B1-B2', count: 156, percentage: 49, color: 'bg-yellow-500' },
                    { level: 'C1-C2', count: 72, percentage: 23, color: 'bg-red-500' }
                  ].map((dist) => (
                    <div key={dist.level} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-900 dark:text-white">{dist.level}</span>
                        <span className="text-sm text-gray-600 dark:text-gray-400">{dist.count} words</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`${dist.color} h-2 rounded-full`}
                          style={{ width: `${dist.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Quick Actions */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start">
                    <FileText className="w-4 h-4 mr-2" />
                    Export Vocabulary
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="w-4 h-4 mr-2" />
                    Download Flashcards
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

        {/* Statistics View */}
        {currentView === 'stats' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Stats */}
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <Card className="p-4 text-center">
                  <div className="text-2xl font-bold text-primary-600 mb-1">{watchStats.totalMovies}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Total Movies</div>
                </Card>
                <Card className="p-4 text-center">
                  <div className="text-2xl font-bold text-success-600 mb-1">{watchStats.moviesWatched}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Movies Watched</div>
                </Card>
                <Card className="p-4 text-center">
                  <div className="text-2xl font-bold text-warning-600 mb-1">{watchStats.averageSessionTime}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Avg Session</div>
                </Card>
                <Card className="p-4 text-center">
                  <div className="text-2xl font-bold text-orange-600 mb-1">{watchStats.currentStreak}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Current Streak</div>
                </Card>
              </div>

              {/* Genre Preferences */}
              <Card className="p-6 mb-8">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Genre Preferences</h3>
                <div className="space-y-3">
                  {[
                    { genre: 'Drama', watched: 28, percentage: 32, color: 'bg-purple-500' },
                    { genre: 'Comedy', watched: 22, percentage: 25, color: 'bg-yellow-500' },
                    { genre: 'Action', watched: 18, percentage: 21, color: 'bg-red-500' },
                    { genre: 'Sci-Fi', watched: 12, percentage: 14, color: 'bg-blue-500' },
                    { genre: 'Romance', watched: 15, percentage: 17, color: 'bg-pink-500' },
                    { genre: 'Thriller', watched: 8, percentage: 9, color: 'bg-gray-500' }
                  ].map((genre) => (
                    <div key={genre.genre} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-900 dark:text-white">{genre.genre}</span>
                        <span className="text-sm text-gray-600 dark:text-gray-400">{genre.watched} movies</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`${genre.color} h-2 rounded-full`}
                          style={{ width: `${genre.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Level Progress */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">CEFR Level Progress</h3>
                <div className="space-y-4">
                  {[
                    { level: 'A1', movies: 12, watched: 10, color: 'bg-green-500' },
                    { level: 'A2', movies: 18, watched: 15, color: 'bg-blue-500' },
                    { level: 'B1', movies: 25, watched: 20, color: 'bg-yellow-500' },
                    { level: 'B2', movies: 30, watched: 18, color: 'bg-orange-500' },
                    { level: 'C1', movies: 20, watched: 8, color: 'bg-red-500' },
                    { level: 'C2', movies: 15, watched: 3, color: 'bg-purple-500' }
                  ].map((level) => (
                    <div key={level.level} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-900 dark:text-white">CEFR {level.level}</span>
                        <span className="text-sm text-gray-600 dark:text-gray-400">{level.watched}/{level.movies}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`${level.color} h-2 rounded-full transition-all duration-500`}
                          style={{ width: `${(level.watched / level.movies) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Top Movies */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Top Rated Movies</h3>
                <div className="space-y-3">
                  {movies.slice(0, 5).map((movie, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-gray-200">
                        <img src={movie.thumbnail} alt={movie.title} className="w-full h-full object-cover rounded" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-gray-900 dark:text-white text-sm line-clamp-1">{movie.title}</div>
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-yellow-500 fill-current" />
                          <span className="text-xs text-gray-600 dark:text-gray-400">{movie.rating}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Recent Activity */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  {[
                    { action: 'Watched "The Social Network"', time: '2 hours ago', icon: '🎬' },
                    { action: 'Completed vocabulary review', time: '5 hours ago', icon: '📚' },
                    { action: 'Started "Friends" marathon', time: '1 day ago', icon: '📺' },
                    { action: 'Earned "Movie Buff" badge', time: '2 days ago', icon: '🏆' }
                  ].map((activity, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <span className="text-xl">{activity.icon}</span>
                      <div>
                        <div className="text-sm font-medium text-gray-900 dark:text-white">{activity.action}</div>
                        <div className="text-xs text-gray-500">{activity.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Achievements */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Achievements</h3>
                <div className="space-y-3">
                  {[
                    { name: 'Movie Marathon', icon: '🎬', description: 'Watch 5 movies in one day', earned: '1 week ago' },
                    { name: 'Vocabulary Master', icon: '📚', description: 'Learn 100 words', earned: '3 days ago' },
                    { name: 'Genre Explorer', icon: '🎭', description: 'Watch all genres', earned: '1 week ago' }
                  ].map((achievement, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="text-2xl">{achievement.icon}</div>
                      <div>
                        <div className="text-sm font-medium text-gray-900 dark:text-white">{achievement.name}</div>
                        <div className="text-xs text-gray-500">{achievement.description}</div>
                        <div className="text-xs text-gray-400">{achievement.earned}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Movies;
