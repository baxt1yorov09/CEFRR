import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Play, 
  Star, 
  Clock, 
  Heart, 
  Bookmark, 
  Share2,
  Download,
  Volume2,
  Settings,
  Maximize,
  SkipBack,
  SkipForward,
  Pause,
  ChevronRight,
  Globe,
  Users,
  Calendar,
  Award,
  MessageCircle,
  ThumbsUp,
  Eye,
  Film,
  BookOpen,
  Headphones
} from 'lucide-react';

import { TopNavbar, Sidebar } from '../../components/ui/Navigation';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { Tabs } from '../../components/ui/Navigation';

const MovieDetailPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('movies');
  const [activeTab, setActiveTab] = useState('overview');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [selectedSubtitle, setSelectedSubtitle] = useState('english');
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [volume, setVolume] = useState(75);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(7200); // 2 hours in seconds

  // Get movie data from navigation state or use default
  const [movie, setMovie] = useState(() => {
    const passedMovie = location.state?.movie;
    console.log('MovieDetailPage - passedMovie:', passedMovie); // Debug log
    
    if (passedMovie) {
      return {
        ...passedMovie,
        videoUrl: `https://www.youtube.com/watch?v=${passedMovie.youtubeKey || 'dQw4w9WgXc'}`,
        director: passedMovie.director || 'Unknown Director',
        cast: passedMovie.actors || ['Unknown Cast'],
        trailer: passedMovie.trailer || null,
        subtitles: [
          { code: 'en', name: 'English' },
          { code: 'es', name: 'Spanish' },
          { code: 'fr', name: 'French' }
        ],
        audioTracks: [
          { code: 'en', name: 'English' },
          { code: 'es', name: 'Spanish' }
        ],
        vocabulary: passedMovie.vocabulary || [
          { word: 'example', definition: 'Sample vocabulary word', timestamp: '00:05:00' }
        ],
        reviews: passedMovie.reviews || [],
        similarMovies: (passedMovie.similarMovies || []).map(similar => ({
          id: similar?.id || Math.random().toString(36),
          title: similar?.title || 'Unknown Title',
          thumbnail: similar?.thumbnail || '/api/placeholder/movie/1',
          level: similar?.level || 'B1',
          rating: similar?.rating || '0.0'
        }))
      };
    }
    
    // Fallback default movie
    return {
      id: 1,
      title: 'The Social Network',
      originalTitle: 'The Social Network',
      level: 'B2',
      genre: 'Drama',
      category: 'popular',
      duration: 120,
      rating: 4.8,
      year: 2010,
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXc',
      director: 'David Fincher',
      cast: ['Jesse Eisenberg', 'Andrew Garfield', 'Justin Timberlake'],
      description: 'The story of Facebook\'s founding and legal battles that followed. Mark Zuckerberg creates a social networking site while in college and later faces legal consequences from his co-founders.',
      thumbnail: '/api/placeholder/movie/1',
      trailer: '/trailers/social-network.mp4',
      difficulty: 'Medium',
      topics: ['Technology', 'Business', 'Social Media', 'Friendship', 'Legal'],
      subtitles: [
        { code: 'en', name: 'English' },
        { code: 'es', name: 'Spanish' },
        { code: 'fr', name: 'French' },
        { code: 'de', name: 'German' }
      ],
      audioTracks: [
        { code: 'en', name: 'English' },
        { code: 'es', name: 'Spanish' }
      ],
      watched: false,
      favorite: false,
      bookmarked: false,
      views: 15234,
      likes: 892,
      vocabulary: [
        { word: 'lawsuit', definition: 'A claim or dispute brought to a court of law', timestamp: '00:15:30' },
        { word: 'deposition', definition: 'A formal statement of evidence', timestamp: '00:23:45' },
        { word: 'settlement', definition: 'An agreement reached to resolve a dispute', timestamp: '01:05:20' }
      ],
      reviews: [],
      similarMovies: []
    };
  });

  useEffect(() => {
    const passedMovie = location.state?.movie;
    if (passedMovie) {
      setMovie({
        ...passedMovie,
        videoUrl: `https://www.youtube.com/watch?v=${passedMovie.youtubeKey || 'dQw4w9WgXc'}`,
        director: passedMovie.director || 'Unknown Director',
        cast: passedMovie.actors || ['Unknown Cast'],
        trailer: passedMovie.trailer || null,
        subtitles: [
          { code: 'en', name: 'English' },
          { code: 'es', name: 'Spanish' },
          { code: 'fr', name: 'French' }
        ],
        audioTracks: [
          { code: 'en', name: 'English' },
          { code: 'es', name: 'Spanish' }
        ],
        vocabulary: passedMovie.vocabulary || [
          { word: 'example', definition: 'Sample vocabulary word', timestamp: '00:05:00' }
        ],
        reviews: passedMovie.reviews || [],
        similarMovies: passedMovie.similarMovies || []
      });
    }
  }, [location.state]);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePlayPause = () => {
    if (!isPlaying) {
      // Play video directly in the MovieDetailPage
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
    }
  };

  const handleSeek = (e) => {
    const newTime = (e.target.value / 100) * duration;
    setCurrentTime(newTime);
  };

  const handleVolumeChange = (e) => {
    setVolume(e.target.value);
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  const toggleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'A1': case 'A2': return 'success';
      case 'B1': case 'B2': return 'primary';
      case 'C1': case 'C2': return 'error';
      default: return 'default';
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Very Easy': return 'success';
      case 'Easy': return 'success';
      case 'Medium': return 'warning';
      case 'Hard': return 'error';
      default: return 'default';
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
          {/* Video Player Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Card className="overflow-hidden">
              {/* Video Player */}
              <div className="relative aspect-video bg-black">
                {isPlaying ? (
                  <iframe
                    src={movie.videoUrl?.replace('watch?v=', 'embed/').replace('https://www.youtube.com/', 'https://www.youtube-nocookie.com/embed/') || ''}
                    className="w-full h-full"
                    allowFullScreen
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  />
                ) : (
                  <img
                    src={movie.thumbnail}
                    alt={movie.title}
                    className="w-full h-full object-cover"
                  />
                )}
                
                {/* Player Controls Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent">
                  {/* Top Controls */}
                  <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                    <h2 className="text-white text-xl font-semibold">{movie.title}</h2>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" className="text-white border-white hover:bg-white hover:text-black">
                        <Settings className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm" className="text-white border-white hover:bg-white hover:text-black">
                        <Maximize className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  
                  {/* Center Play Button */}
                  {!isPlaying && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Button
                        size="lg"
                        onClick={handlePlayPause}
                        className="bg-white/20 backdrop-blur-sm text-white border-white hover:bg-white/30"
                      >
                        {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8" />}
                      </Button>
                    </div>
                  )}
                  
                  {/* Bottom Controls */}
                  <div className="absolute bottom-4 left-4 right-4">
                    {/* Progress Bar */}
                    <div className="mb-4">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={(currentTime / duration) * 100}
                        onChange={handleSeek}
                        className="w-full h-1 bg-white/30 rounded-lg appearance-none cursor-pointer"
                      />
                      <div className="flex justify-between text-xs text-white mt-1">
                        <span>{formatTime(currentTime)}</span>
                        <span>{formatTime(duration)}</span>
                      </div>
                    </div>
                    
                    {/* Control Buttons */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Button variant="outline" size="sm" className="text-white border-white hover:bg-white hover:text-black">
                          <SkipBack className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handlePlayPause}
                          className="text-white border-white hover:bg-white hover:text-black"
                        >
                          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                        </Button>
                        <Button variant="outline" size="sm" className="text-white border-white hover:bg-white hover:text-black">
                          <SkipForward className="w-4 h-4" />
                        </Button>
                        
                        {/* Volume Control */}
                        <div className="flex items-center gap-2">
                          <Volume2 className="w-4 h-4 text-white" />
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={volume}
                            onChange={handleVolumeChange}
                            className="w-20 h-1 bg-white/30 rounded-lg appearance-none cursor-pointer"
                          />
                        </div>
                        
                        {/* Subtitle Toggle */}
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setShowSubtitles(!showSubtitles)}
                          className={`text-white border-white hover:bg-white hover:text-black ${showSubtitles ? 'bg-white/20' : ''}`}
                        >
                          <Globe className="w-4 h-4" />
                        </Button>
                        
                        {/* Playback Speed */}
                        <select
                          value={playbackSpeed}
                          onChange={(e) => setPlaybackSpeed(parseFloat(e.target.value))}
                          className="bg-black/50 text-white border border-white/30 rounded px-2 py-1 text-sm"
                        >
                          <option value="0.5">0.5x</option>
                          <option value="0.75">0.75x</option>
                          <option value="1">1x</option>
                          <option value="1.25">1.25x</option>
                          <option value="1.5">1.5x</option>
                          <option value="2">2x</option>
                        </select>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" className="text-white border-white hover:bg-white hover:text-black">
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm" className="text-white border-white hover:bg-white hover:text-black">
                          <Share2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Movie Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8"
          >
            {/* Main Info */}
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                        {movie.title}
                      </h1>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        {movie.originalTitle} • {movie.year}
                      </p>
                      
                      <div className="flex items-center gap-4 mb-4">
                        <Badge variant={getLevelColor(movie.level)}>
                          {movie.level}
                        </Badge>
                        <Badge variant={getDifficultyColor(movie.difficulty)}>
                          {movie.difficulty}
                        </Badge>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="font-medium">{movie.rating}</span>
                        </div>
                        <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                          <Eye className="w-4 h-4" />
                          <span>{movie.views.toLocaleString()} views</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={toggleFavorite}
                        className={isFavorite ? 'text-red-500 border-red-500' : ''}
                      >
                        <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={toggleBookmark}
                        className={isBookmarked ? 'text-blue-500 border-blue-500' : ''}
                      >
                        <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 dark:text-gray-300 mb-6">
                    {movie.description}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Director</h3>
                      <p className="text-gray-600 dark:text-gray-400">{movie.director}</p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Cast</h3>
                      <p className="text-gray-600 dark:text-gray-400">{movie.cast.join(', ')}</p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Duration</h3>
                      <p className="text-gray-600 dark:text-gray-400">{movie.duration} minutes</p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Genre</h3>
                      <p className="text-gray-600 dark:text-gray-400">{movie.genre}</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {movie.topics.map((topic, index) => (
                      <Badge key={index} variant="outline">
                        {topic}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
            
            {/* Sidebar */}
            <div>
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Learning Features</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Subtitles</span>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" size="sm">
                        {movie.subtitles.length} languages
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Audio Tracks</span>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" size="sm">
                        {movie.audioTracks.length} languages
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Vocabulary</span>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" size="sm">
                        {movie.vocabulary.length} words
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <Button className="w-full">
                      <BookOpen className="w-4 h-4 mr-2" />
                      Study Vocabulary
                    </Button>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full">
                    <Download className="w-4 h-4 mr-2" />
                    Download for Offline
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Headphones className="w-4 h-4 mr-2" />
                    Audio Only Mode
                  </Button>
                  <Button variant="outline" className="w-full">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Join Discussion
                  </Button>
                </CardContent>
              </Card>
            </div>
          </motion.div>

          {/* Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Tabs
              tabs={[
                { id: 'overview', label: 'Overview' },
                { id: 'vocabulary', label: 'Vocabulary' },
                { id: 'reviews', label: 'Reviews' },
                { id: 'similar', label: 'Similar Movies' }
              ]}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </motion.div>

          {/* Tab Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-6"
          >
            {activeTab === 'overview' && (
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                    About this Movie
                  </h3>
                  <div className="prose dark:prose-invert max-w-none">
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      {movie.description}
                    </p>
                    <h4 className="text-lg font-semibold mb-2">Learning Benefits</h4>
                    <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
                      <li>Improve business and technology vocabulary</li>
                      <li>Practice understanding American accents</li>
                      <li>Learn legal and business terminology</li>
                      <li>Enhance listening comprehension with fast-paced dialogue</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === 'vocabulary' && (
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                    Key Vocabulary
                  </h3>
                  <div className="space-y-4">
                    {movie.vocabulary.map((item, index) => (
                      <div key={index} className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                            {item.word}
                          </h4>
                          <p className="text-gray-600 dark:text-gray-400 mb-2">
                            {item.definition}
                          </p>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" size="sm">
                              <Clock className="w-3 h-3 mr-1" />
                              {item.timestamp}
                            </Badge>
                            <Button variant="outline" size="sm">
                              <Play className="w-3 h-3 mr-1" />
                              Play Scene
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === 'reviews' && (
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                    User Reviews
                  </h3>
                  <div className="space-y-6">
                    {movie.reviews.map((review) => (
                      <div key={review.id} className="border-b border-gray-200 dark:border-gray-700 pb-6 last:border-0">
                        <div className="flex items-start gap-4">
                          <Avatar
                            src={review.avatar}
                            fallback={review.user.charAt(0)}
                            size="md"
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <div>
                                <h4 className="font-semibold text-gray-900 dark:text-gray-100">
                                  {review.user}
                                </h4>
                                <div className="flex items-center gap-2">
                                  <div className="flex items-center">
                                    {[...Array(review.rating)].map((_, i) => (
                                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                                    ))}
                                  </div>
                                  <span className="text-sm text-gray-600 dark:text-gray-400">
                                    {review.date}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <p className="text-gray-700 dark:text-gray-300 mb-3">
                              {review.comment}
                            </p>
                            <div className="flex items-center gap-4">
                              <Button variant="outline" size="sm">
                                <ThumbsUp className="w-4 h-4 mr-1" />
                                Helpful ({review.helpful})
                              </Button>
                              <Button variant="outline" size="sm">
                                <MessageCircle className="w-4 h-4 mr-1" />
                                Reply
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === 'similar' && (
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                  Similar Movies
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {movie.similarMovies?.map((similar) => (
                    <Card key={similar.id || similar.title} className="hover:shadow-lg transition-shadow cursor-pointer">
                      <div className="aspect-video bg-gray-200 dark:bg-gray-700 rounded-t-lg overflow-hidden">
                        <img
                          src={similar.thumbnail || '/api/placeholder/movie/1'}
                          alt={similar.title || 'Unknown Title'}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <CardContent className="p-4">
                        <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                          {similar.title || 'Unknown Title'}
                        </h4>
                        <div className="flex items-center justify-between">
                          <Badge variant={getLevelColor(similar.level || 'B1')}>
                            {similar.level || 'B1'}
                          </Badge>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-400 fill-current" />
                            <span className="text-sm">{similar.rating || '0.0'}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default MovieDetailPage;
