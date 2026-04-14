import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Settings,
  Maximize,
  SkipBack,
  SkipForward,
  RotateCcw,
  Bookmark,
  BookmarkCheck,
  Globe,
  Clock,
  Star,
  Eye,
  EyeOff,
  Download,
  Share2,
  MessageSquare,
  BookOpen,
  Target,
  Zap,
  Award,
  CheckCircle,
  X,
  ChevronLeft,
  ChevronRight,
  Subtitles,
  Languages,
  Headphones
} from 'lucide-react';
import { cn } from '../../utils/cn';
import Button from '../ui/Button';
import Card from '../ui/Card';
import { Badge } from '../ui/Badge';
import { ProgressBar } from '../ui/Progress';

const InteractiveMoviePlayer = () => {
  const videoRef = useRef(null);
  const [movie, setMovie] = useState({
    id: 1,
    title: "The Social Network",
    description: "The story of Facebook's founding and the subsequent lawsuits.",
    duration: 7200, // 2 hours in seconds
    level: "B2",
    genre: "Drama",
    year: 2010,
    rating: 4.5,
    views: 15420,
    thumbnail: "/api/placeholder/movie/social-network",
    videoUrl: "/api/video/social-network.mp4",
    subtitles: {
      en: "/api/subtitles/en.vtt",
      uz: "/api/subtitles/uz.vtt"
    },
    vocabulary: [
      { word: "lawsuit", timestamp: 120, definition: "a claim or dispute brought to a court of law" },
      { word: "entrepreneur", timestamp: 240, definition: "a person who organizes and operates a business" },
      { word: "controversial", timestamp: 480, definition: "giving rise or likely to give rise to controversy" }
    ]
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [subtitleLanguage, setSubtitleLanguage] = useState('en');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [selectedWord, setSelectedWord] = useState(null);
  const [savedWords, setSavedWords] = useState([]);
  const [showVocabularyPanel, setShowVocabularyPanel] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [bookmarkedTimestamps, setBookmarkedTimestamps] = useState([]);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [watchProgress, setWatchProgress] = useState(0);

  const controlsTimeoutRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.addEventListener('loadedmetadata', () => {
        setDuration(video.duration);
      });

      video.addEventListener('timeupdate', () => {
        setCurrentTime(video.currentTime);
        const progress = (video.currentTime / video.duration) * 100;
        setWatchProgress(progress);
      });

      video.addEventListener('ended', () => {
        setIsPlaying(false);
      });
    }

    return () => {
      if (video) {
        video.removeEventListener('loadedmetadata', () => {});
        video.removeEventListener('timeupdate', () => {});
        video.removeEventListener('ended', () => {});
      }
    };
  }, []);

  useEffect(() => {
    const handleMouseMove = () => {
      setShowControls(true);
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 3000);
    };

    const videoContainer = videoRef.current?.parentElement;
    if (videoContainer) {
      videoContainer.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      if (videoContainer) {
        videoContainer.removeEventListener('mousemove', handleMouseMove);
      }
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
    };
  }, []);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (video) {
      if (isPlaying) {
        video.pause();
      } else {
        video.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleSeek = (e) => {
    const video = videoRef.current;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    const newTime = percentage * duration;
    
    video.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    setIsMuted(newVolume === 0);
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (video) {
      video.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const changeSpeed = (speed) => {
    const video = videoRef.current;
    if (video) {
      video.playbackRate = speed;
      setPlaybackSpeed(speed);
    }
    setShowSettings(false);
  };

  const toggleFullscreen = () => {
    const container = videoRef.current?.parentElement;
    if (container) {
      if (!isFullscreen) {
        container.requestFullscreen();
      } else {
        document.exitFullscreen();
      }
      setIsFullscreen(!isFullscreen);
    }
  };

  const handleWordClick = (word, event) => {
    event.preventDefault();
    const rect = event.target.getBoundingClientRect();
    setSelectedWord({
      word,
      definition: `Definition of ${word}`,
      x: rect.left,
      y: rect.top
    });
  };

  const saveWord = (word) => {
    if (!savedWords.find(w => w.word === word.word)) {
      setSavedWords(prev => [...prev, { ...word, savedAt: currentTime }]);
    }
    setSelectedWord(null);
  };

  const toggleBookmark = () => {
    if (bookmarkedTimestamps.includes(currentTime)) {
      setBookmarkedTimestamps(prev => prev.filter(t => t !== currentTime));
    } else {
      setBookmarkedTimestamps(prev => [...prev, currentTime]);
    }
    setIsBookmarked(!isBookmarked);
  };

  const jumpToTimestamp = (timestamp) => {
    const video = videoRef.current;
    if (video) {
      video.currentTime = timestamp;
    }
  };

  const speeds = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{movie.title}</h1>
            <p className="text-gray-600 mb-4">{movie.description}</p>
            <div className="flex items-center space-x-4">
              <Badge variant={movie.level === 'A1' || movie.level === 'A2' ? 'success' : 
                           movie.level === 'B1' || movie.level === 'B2' ? 'warning' : 'error'}>
                {movie.level}
              </Badge>
              <Badge variant="outline">{movie.genre}</Badge>
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="text-sm font-medium">{movie.rating}</span>
              </div>
              <div className="flex items-center space-x-1 text-sm text-gray-600">
                <Eye className="w-4 h-4" />
                <span>{movie.views.toLocaleString()} views</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowVocabularyPanel(!showVocabularyPanel)}
            >
              <BookOpen className="w-4 h-4 mr-2" />
              Vocabulary ({savedWords.length})
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleBookmark}
            >
              {isBookmarked ? (
                <BookmarkCheck className="w-4 h-4" />
              ) : (
                <Bookmark className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Video Player */}
        <div className="lg:col-span-2">
          <div className="relative bg-black rounded-lg overflow-hidden group">
            {/* Video Element */}
            <video
              ref={videoRef}
              className="w-full aspect-video"
              src={movie.videoUrl}
              onClick={togglePlay}
            />

            {/* Word Definition Popup */}
            <AnimatePresence>
              {selectedWord && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="absolute z-50 bg-white rounded-lg shadow-xl p-4 max-w-xs"
                  style={{
                    left: `${selectedWord.x}px`,
                    top: `${selectedWord.y - 100}px`,
                    transform: 'translateX(-50%)'
                  }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{selectedWord.word}</h3>
                    <button
                      onClick={() => setSelectedWord(null)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{selectedWord.definition}</p>
                  <div className="flex space-x-2">
                    <Button size="sm" onClick={() => saveWord(selectedWord)}>
                      <BookOpen className="w-3 h-3 mr-1" />
                      Save
                    </Button>
                    <Button variant="outline" size="sm">
                      <Headphones className="w-3 h-3 mr-1" />
                      Listen
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Controls Overlay */}
            <AnimatePresence>
              {showControls && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none"
                >
                  {/* Top Controls */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-auto">
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="bg-black/50 text-white border-white/20">
                        {formatTime(currentTime)} / {formatTime(duration)}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-white hover:bg-white/20"
                        onClick={() => setShowSubtitles(!showSubtitles)}
                      >
                        <Subtitles className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-white hover:bg-white/20"
                        onClick={() => setShowSettings(!showSettings)}
                      >
                        <Settings className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-white hover:bg-white/20"
                        onClick={toggleFullscreen}
                      >
                        <Maximize className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Bottom Controls */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 pointer-events-auto">
                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div
                        className="relative h-2 bg-white/30 rounded-full cursor-pointer"
                        onClick={handleSeek}
                      >
                        <div
                          className="absolute h-full bg-primary-500 rounded-full transition-all duration-100"
                          style={{ width: `${watchProgress}%` }}
                        />
                        {/* Bookmarks */}
                        {bookmarkedTimestamps.map(timestamp => (
                          <div
                            key={timestamp}
                            className="absolute w-2 h-2 bg-yellow-500 rounded-full transform -translate-x-1/2 -translate-y-1/4"
                            style={{ left: `${(timestamp / duration) * 100}%` }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Control Buttons */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-white hover:bg-white/20"
                          onClick={() => jumpToTimestamp(Math.max(0, currentTime - 10))}
                        >
                          <SkipBack className="w-4 h-4" />
                        </Button>
                        
                        <Button
                          variant="ghost"
                          size="md"
                          className="text-white hover:bg-white/20 w-12 h-12"
                          onClick={togglePlay}
                        >
                          {isPlaying ? (
                            <Pause className="w-6 h-6" />
                          ) : (
                            <Play className="w-6 h-6 ml-1" />
                          )}
                        </Button>
                        
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-white hover:bg-white/20"
                          onClick={() => jumpToTimestamp(Math.min(duration, currentTime + 10))}
                        >
                          <SkipForward className="w-4 h-4" />
                        </Button>
                      </div>

                      <div className="flex items-center space-x-4">
                        {/* Volume Control */}
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-white hover:bg-white/20"
                            onClick={toggleMute}
                          >
                            {isMuted ? (
                              <VolumeX className="w-4 h-4" />
                            ) : (
                              <Volume2 className="w-4 h-4" />
                            )}
                          </Button>
                          <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.1"
                            value={volume}
                            onChange={handleVolumeChange}
                            className="w-20 h-1 bg-white/30 rounded-full appearance-none cursor-pointer"
                          />
                        </div>

                        {/* Speed Control */}
                        <div className="flex items-center space-x-2">
                          <span className="text-white text-sm">{playbackSpeed}x</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Settings Panel */}
            <AnimatePresence>
              {showSettings && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="absolute bottom-20 right-4 bg-black/90 rounded-lg p-4 min-w-48"
                >
                  <h3 className="text-white font-medium mb-3">Playback Speed</h3>
                  <div className="space-y-2">
                    {speeds.map(speed => (
                      <button
                        key={speed}
                        onClick={() => changeSpeed(speed)}
                        className={cn(
                          "w-full text-left px-3 py-2 rounded text-sm transition-colors",
                          playbackSpeed === speed
                            ? "bg-primary-500 text-white"
                            : "text-white hover:bg-white/20"
                        )}
                      >
                        {speed}x
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Interactive Subtitles */}
          {showSubtitles && (
            <Card className="mt-4 p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900">Interactive Subtitles</h3>
                <div className="flex items-center space-x-2">
                  <select
                    value={subtitleLanguage}
                    onChange={(e) => setSubtitleLanguage(e.target.value)}
                    className="text-sm border border-gray-300 rounded px-2 py-1"
                  >
                    <option value="en">English</option>
                    <option value="uz">Uzbek</option>
                  </select>
                  <Button variant="ghost" size="sm">
                    <Languages className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded p-3 text-sm leading-relaxed">
                <p>
                  Mark Zuckerberg: {" "}
                  <span
                    className="text-primary-600 underline cursor-pointer hover:text-primary-700"
                    onClick={(e) => handleWordClick({ word: "lawsuit", definition: "a claim or dispute brought to a court of law" }, e)}
                  >
                    lawsuit
                  </span>
                  {" "}is a claim or dispute brought to a court of law for resolution. 
                  As an {" "}
                  <span
                    className="text-primary-600 underline cursor-pointer hover:text-primary-700"
                    onClick={(e) => handleWordClick({ word: "entrepreneur", definition: "a person who organizes and operates a business" }, e)}
                  >
                    entrepreneur
                  </span>
                  , you need to understand the legal implications of your business decisions.
                </p>
              </div>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Vocabulary Panel */}
          {showVocabularyPanel && (
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Saved Words</h3>
                <Badge variant="outline">{savedWords.length}</Badge>
              </div>
              
              {savedWords.length > 0 ? (
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {savedWords.map((word, index) => (
                    <div key={index} className="flex items-start justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{word.word}</h4>
                        <p className="text-sm text-gray-600">{word.definition}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-xs text-gray-500">
                            <Clock className="w-3 h-3 inline mr-1" />
                            {formatTime(word.savedAt)}
                          </span>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => jumpToTimestamp(word.savedAt)}
                      >
                        <Play className="w-3 h-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500 text-sm">No words saved yet</p>
                  <p className="text-gray-400 text-xs mt-1">Click on words in subtitles to save them</p>
                </div>
              )}
              
              {savedWords.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <Button size="sm" className="w-full">
                    <Download className="w-4 h-4 mr-2" />
                    Export Vocabulary
                  </Button>
                </div>
              )}
            </Card>
          )}

          {/* Movie Info */}
          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Movie Information</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Duration</span>
                <span className="font-medium">{formatTime(movie.duration)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Year</span>
                <span className="font-medium">{movie.year}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Genre</span>
                <span className="font-medium">{movie.genre}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Level</span>
                <Badge variant={movie.level === 'A1' || movie.level === 'A2' ? 'success' : 
                             movie.level === 'B1' || movie.level === 'B2' ? 'warning' : 'error'} size="sm">
                  {movie.level}
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Watch Progress</span>
                <span className="font-medium">{Math.round(watchProgress)}%</span>
              </div>
            </div>
            
            <ProgressBar value={watchProgress} className="mt-4" />
          </Card>

          {/* Quick Actions */}
          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <Button variant="outline" size="sm" className="w-full">
                <Share2 className="w-4 h-4 mr-2" />
                Share Movie
              </Button>
              <Button variant="outline" size="sm" className="w-full">
                <MessageSquare className="w-4 h-4 mr-2" />
                Join Discussion
              </Button>
              <Button variant="outline" size="sm" className="w-full">
                <Target className="w-4 h-4 mr-2" />
                Take Quiz
              </Button>
            </div>
          </Card>

          {/* Related Movies */}
          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Related Movies</h3>
            <div className="space-y-3">
              {[
                { title: "The Founder", level: "B1", rating: 4.3 },
                { title: "Steve Jobs", level: "B2", rating: 4.1 },
                { title: "The Internship", level: "B1", rating: 3.8 }
              ].map((related, index) => (
                <div key={index} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                  <div className="w-12 h-16 bg-gray-200 rounded"></div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 text-sm">{related.title}</h4>
                    <div className="flex items-center space-x-2 text-xs text-gray-600">
                      <Badge variant="outline" size="sm">{related.level}</Badge>
                      <div className="flex items-center">
                        <Star className="w-3 h-3 text-yellow-500 fill-current" />
                        <span>{related.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default InteractiveMoviePlayer;
