import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Play, 
  Star, 
  Clock, 
  Filter, 
  Search, 
  ChevronRight,
  Heart,
  Bookmark,
  TrendingUp,
  Calendar,
  Globe,
  Award,
  Eye,
  Loader2
} from 'lucide-react';

import { TopNavbar, Sidebar } from '../../components/ui/Navigation';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { Avatar } from '../../components/ui/Avatar';
import axiosInstance from '../../api/axios';
import API_ENDPOINTS from '../../api/endpoints';

const MoviesPage = () => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('movies');
  const [selectedCategory, setSelectedCategory] = useState('popular');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('popular');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);

  const categories = [
    { id: 'all', name: 'All Movies', icon: Globe },
    { id: 'popular', name: 'Popular', icon: TrendingUp },
    { id: 'trending', name: 'Trending', icon: Eye },
    { id: 'new', name: 'New Releases', icon: Calendar },
    { id: 'award', name: 'Award Winners', icon: Award }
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

  const genres = [
    { id: 'all', name: 'All Genres' },
    { id: 'drama', name: 'Drama' },
    { id: 'comedy', name: 'Comedy' },
    { id: 'action', name: 'Action' },
    { id: 'thriller', name: 'Thriller' },
    { id: 'romance', name: 'Romance' },
    { id: 'documentary', name: 'Documentary' },
    { id: 'animation', name: 'Animation' }
  ];

  const sortOptions = [
    { id: 'popular', name: 'Most Popular' },
    { id: 'newest', name: 'Newest First' },
    { id: 'rating', name: 'Highest Rated' },
    { id: 'duration', name: 'Duration' },
    { id: 'title', name: 'Title A-Z' }
  ];

  // Fetch movies from TMDB API
  const fetchMovies = async () => {
    setLoading(true);
    setError(null);
    
    try {
      let endpoint;
      
      switch (selectedCategory) {
        case 'popular':
          endpoint = API_ENDPOINTS.MOVIES.TMDB_POPULAR;
          break;
        case 'trending':
          endpoint = API_ENDPOINTS.MOVIES.TMDB_NOW_PLAYING;
          break;
        case 'new':
          endpoint = API_ENDPOINTS.MOVIES.TMDB_NOW_PLAYING;
          break;
        case 'award':
          endpoint = API_ENDPOINTS.MOVIES.TMDB_TOP_RATED;
          break;
        default:
          endpoint = API_ENDPOINTS.MOVIES.TMDB_POPULAR;
      }
      
      const response = await axiosInstance.get(`${endpoint}?page=${page}`);
      
      if (response.data.results) {
        // Transform TMDB data to match our frontend format
        const transformedMovies = response.data.results.map(movie => ({
          id: movie.id,
          title: movie.title,
          originalTitle: movie.original_title,
          level: getCEFRLevel(movie.vote_average),
          genre: getGenreName(movie.genre_ids[0]),
          category: selectedCategory,
          duration: movie.runtime || 120,
          rating: movie.vote_average ? movie.vote_average.toFixed(1) : '0.0',
          year: movie.release_date ? new Date(movie.release_date).getFullYear() : 2023,
          description: movie.overview,
          thumbnail: movie.poster_path 
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : '/api/placeholder/movie/1',
          trailer: null,
          difficulty: getDifficulty(movie.vote_average),
          topics: getTopicsFromGenre(movie.genre_ids),
          subtitles: ['English'],
          watched: false,
          favorite: false,
          bookmarked: false,
          views: movie.popularity || 0,
          likes: Math.floor((movie.vote_count || 0) / 10),
          tmdb_id: movie.id
        }));
        
        setMovies(prev => page === 1 ? transformedMovies : [...prev, ...transformedMovies]);
      }
    } catch (err) {
      setError('Failed to fetch movies from TMDB');
      console.error('Error fetching movies:', err);
    } finally {
      setLoading(false);
    }
  };

  // Helper functions to transform TMDB data
  const getCEFRLevel = (rating) => {
    if (rating >= 8) return 'C2';
    if (rating >= 7.5) return 'C1';
    if (rating >= 6.5) return 'B2';
    if (rating >= 5.5) return 'B1';
    if (rating >= 4.5) return 'A2';
    return 'A1';
  };

  const getDifficulty = (rating) => {
    if (rating >= 7) return 'Hard';
    if (rating >= 5) return 'Medium';
    return 'Easy';
  };

  const getGenreName = (genreId) => {
    const genres = {
      28: 'action',
      12: 'adventure',
      16: 'animation',
      35: 'comedy',
      80: 'crime',
      99: 'documentary',
      18: 'drama',
      10751: 'family',
      14: 'fantasy',
      36: 'history',
      27: 'horror',
      10402: 'music',
      9648: 'mystery',
      10749: 'romance',
      878: 'sci_fi',
      53: 'thriller',
      10752: 'war',
      37: 'western'
    };
    return genres[genreId] || 'drama';
  };

  const getTopicsFromGenre = (genreIds) => {
    const topics = {
      28: ['Action', 'Adventure'],
      12: ['Adventure', 'Fantasy'],
      16: ['Family', 'Animation'],
      35: ['Comedy', 'Entertainment'],
      80: ['Crime', 'Mystery'],
      99: ['Documentary', 'Education'],
      18: ['Drama', 'Human Stories'],
      10751: ['Family', 'Children'],
      14: ['Fantasy', 'Magic'],
      36: ['History', 'Culture'],
      27: ['Horror', 'Thriller'],
      10402: ['Music', 'Arts'],
      9648: ['Mystery', 'Suspense'],
      10749: ['Romance', 'Love'],
      878: ['Science Fiction', 'Technology'],
      53: ['Thriller', 'Suspense'],
      10752: ['War', 'History'],
      37: ['Western', 'History']
    };
    return genreIds.length > 0 ? (topics[genreIds[0]] || ['General']) : ['General'];
  };

  // Fetch movies when component mounts or filters change
  useEffect(() => {
    setPage(1);
    setMovies([]);
    fetchMovies();
  }, [selectedCategory, selectedLevel, selectedGenre, sortBy]);

  // Load more movies
  const loadMore = () => {
    setPage(prev => prev + 1);
  };

  useEffect(() => {
    if (page > 1) {
      fetchMovies();
    }
  }, [page]);

  // Handle movie play
  const handlePlayMovie = (movie) => {
    // Navigate to movie detail page or player
    navigate(`/movies/${movie.id}`, { state: { movie } });
  };

  // Handle movie card click
  const handleMovieClick = (movie) => {
    navigate(`/movies/${movie.id}`, { state: { movie } });
  };

  const filteredMovies = movies.filter(movie => {
    const matchesCategory = selectedCategory === 'all' || movie.category === selectedCategory;
    const matchesLevel = selectedLevel === 'all' || movie.level === selectedLevel;
    const matchesGenre = selectedGenre === 'all' || movie.genre === selectedGenre;
    const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         movie.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesCategory && matchesLevel && matchesGenre && matchesSearch;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return b.year - a.year;
      case 'rating':
        return b.rating - a.rating;
      case 'duration':
        return a.duration - b.duration;
      case 'title':
        return a.title.localeCompare(b.title);
      default: // popular
        return b.views - a.views;
    }
  });

  const toggleFavorite = (movieId) => {
    setMovies(prev => prev.map(movie => 
      movie.id === movieId ? { ...movie, favorite: !movie.favorite } : movie
    ));
  };

  const toggleBookmark = (movieId) => {
    setMovies(prev => prev.map(movie => 
      movie.id === movieId ? { ...movie, bookmarked: !movie.bookmarked } : movie
    ));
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

  const getLevelColor = (level) => {
    switch (level) {
      case 'A1': case 'A2': return 'success';
      case 'B1': case 'B2': return 'primary';
      case 'C1': case 'C2': return 'error';
      default: return 'default';
    }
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
                  Movies & TV Shows
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  Learn English through popular movies and TV shows
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                <Input
                  placeholder="Search movies..."
                  icon={<Search className="w-5 h-5" />}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-64"
                />
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Category Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-primary-500 text-white'
                        : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {category.name}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Filters Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-6"
          >
            <div className="flex flex-wrap items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-lg">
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
                  value={selectedGenre}
                  onChange={(e) => setSelectedGenre(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm"
                >
                  {genres.map(genre => (
                    <option key={genre.id} value={genre.id}>{genre.name}</option>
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
                {filteredMovies.length} movies found
              </div>
            </div>
          </motion.div>

          {/* Movies Grid */}
          {loading && movies.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-center py-20"
            >
              <Loader2 className="w-8 h-8 animate-spin text-primary-500" />
              <span className="ml-3 text-gray-600 dark:text-gray-400">Loading movies from TMDB...</span>
            </motion.div>
          ) : error ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-red-500" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Error Loading Movies
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {error}
              </p>
              <Button onClick={fetchMovies} variant="primary">
                Try Again
              </Button>
            </motion.div>
          ) : (
            <>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
            {filteredMovies.map((movie) => (
              <Card 
                key={movie.id} 
                className="hover:shadow-xl transition-shadow cursor-pointer group"
                onClick={() => handleMovieClick(movie)}
              >
                <div className="relative">
                  {/* Movie Thumbnail */}
                  <div className="aspect-video bg-gray-200 dark:bg-gray-700 rounded-t-lg overflow-hidden">
                    <img
                      src={movie.thumbnail}
                      alt={movie.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    
                    {/* Overlay with Play Button */}
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
                      <Button
                        size="lg"
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white text-gray-900 hover:bg-gray-100"
                        onClick={(e) => {
                          e.stopPropagation(); // Prevent card click
                          handlePlayMovie(movie);
                        }}
                      >
                        <Play className="w-6 h-6" />
                      </Button>
                    </div>
                    
                    {/* Level Badge */}
                    <div className="absolute top-2 left-2">
                      <Badge variant={getLevelColor(movie.level)} size="sm">
                        {movie.level}
                      </Badge>
                    </div>
                    
                    {/* Rating */}
                    <div className="absolute top-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded-lg flex items-center gap-1">
                      <Star className="w-3 h-3 fill-current" />
                      <span className="text-xs">{movie.rating}</span>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="absolute bottom-2 right-2 flex gap-2">
                      <button
                        onClick={() => toggleFavorite(movie.id)}
                        className="w-8 h-8 bg-black bg-opacity-70 rounded-full flex items-center justify-center text-white hover:bg-opacity-90 transition-colors"
                      >
                        <Heart className={`w-4 h-4 ${movie.favorite ? 'fill-current text-red-500' : ''}`} />
                      </button>
                      <button
                        onClick={() => toggleBookmark(movie.id)}
                        className="w-8 h-8 bg-black bg-opacity-70 rounded-full flex items-center justify-center text-white hover:bg-opacity-90 transition-colors"
                      >
                        <Bookmark className={`w-4 h-4 ${movie.bookmarked ? 'fill-current text-blue-500' : ''}`} />
                      </button>
                    </div>
                  </div>
                  
                  {/* Movie Info */}
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1 line-clamp-1">
                      {movie.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">
                      {movie.description}
                    </p>
                    
                    <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-3">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3 h-3" />
                        {movie.duration} min
                      </div>
                      <div>{movie.year}</div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <Badge variant={getDifficultyColor(movie.difficulty)} size="sm">
                        {movie.difficulty}
                      </Badge>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Eye className="w-3 h-3" />
                        {movie.views.toLocaleString()}
                      </div>
                    </div>
                    
                    {/* Topics */}
                    <div className="flex flex-wrap gap-1 mt-3">
                      {movie.topics.slice(0, 2).map((topic, index) => (
                        <Badge key={index} variant="outline" size="xs">
                          {topic}
                        </Badge>
                      ))}
                      {movie.topics.length > 2 && (
                        <Badge variant="outline" size="xs">
                          +{movie.topics.length - 2}
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
              </motion.div>

              {/* Load More Button */}
              {!loading && movies.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-center mt-8"
                >
                  <Button 
                    onClick={loadMore} 
                    variant="outline"
                    disabled={loading}
                    className="min-w-32"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin mr-2" />
                        Loading...
                      </>
                    ) : (
                      'Load More Movies'
                    )}
                  </Button>
                </motion.div>
              )}

              {/* No Results */}
              {filteredMovies.length === 0 && !loading && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    No movies found
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Try adjusting your filters or search terms
                  </p>
                </motion.div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default MoviesPage;
