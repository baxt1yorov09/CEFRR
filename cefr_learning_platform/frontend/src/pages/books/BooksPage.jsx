import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Headphones, 
  Star, 
  Clock, 
  Filter, 
  Search, 
  Heart,
  Bookmark,
  Download,
  Play,
  Pause,
  Eye,
  TrendingUp,
  Calendar,
  Award,
  FileText,
  Volume2
} from 'lucide-react';

import { TopNavbar, Sidebar } from '../../components/ui/Navigation';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { Avatar } from '../../components/ui/Avatar';
import { ProgressBar } from '../../components/ui/Progress';
import { fetchBooks, fetchNewReleases, fetchAwardWinners } from '../../api/books';

const BooksPage = () => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('books');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('popular');
  const [viewMode, setViewMode] = useState('grid'); // grid or list
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  
  const itemsPerPage = 20;

  const categories = [
    { id: 'all', name: 'All Books', icon: BookOpen },
    { id: 'ebooks', name: 'E-books', icon: FileText },
    { id: 'audiobooks', name: 'Audiobooks', icon: Headphones },
    { id: 'popular', name: 'Popular', icon: TrendingUp },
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
    { id: 'fiction', name: 'Fiction' },
    { id: 'non-fiction', name: 'Non-Fiction' },
    { id: 'biography', name: 'Biography' },
    { id: 'business', name: 'Business' },
    { id: 'science', name: 'Science' },
    { id: 'history', name: 'History' },
    { id: 'self-help', name: 'Self-Help' }
  ];

  const sortOptions = [
    { id: 'popular', name: 'Most Popular' },
    { id: 'newest', name: 'Newest First' },
    { id: 'rating', name: 'Highest Rated' },
    { id: 'duration', name: 'Duration' },
    { id: 'title', name: 'Title A-Z' }
  ];

  const [books, setBooks] = useState([]);

  const loadBooks = useCallback(async (page = 1, append = false) => {
    if (append) {
      setLoadingMore(true);
    } else {
      setLoading(true);
      setError(null);
    }
    
    try {
      let result;
      
      // Kategoriyaga qarab API chaqirish
      if (selectedCategory === 'new') {
        // New Releases - yangi chiqqan kitoblar
        result = await fetchNewReleases(itemsPerPage, (page - 1) * itemsPerPage);
      } else if (selectedCategory === 'award') {
        // Award Winners - mukofotli kitoblar
        result = await fetchAwardWinners(itemsPerPage, (page - 1) * itemsPerPage);
      } else {
        // Boshqa kategoriyalar - umumiy qidiruv
        let category = selectedCategory === 'all' ? '' : selectedCategory;
        let query = searchTerm;
        
        // Map our categories to Google Books search terms
        if (selectedCategory === 'ebooks') {
          query = query || 'english learning';
        } else if (selectedCategory === 'popular') {
          query = query || 'bestselling';
        }
        
        result = await fetchBooks(query, category, itemsPerPage, (page - 1) * itemsPerPage);
      }
      
      if (append) {
        setBooks(prev => [...prev, ...result.books]);
      } else {
        setBooks(result.books);
        setCurrentPage(page);
      }
      
      setTotalItems(result.totalItems);
      setHasMore(result.hasMore);
    } catch (err) {
      setError('Failed to load books. Please try again.');
      console.error('Error loading books:', err);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [selectedCategory, searchTerm, itemsPerPage]);

  // Load books from API
  useEffect(() => {
    loadBooks();
  }, [loadBooks]); // Only load on mount

  useEffect(() => {
    setCurrentPage(1);
    loadBooks(1, false);
  }, [selectedCategory, searchTerm]); // Reload when filters change

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    // loadBooks(1, false) - bu useEffect da avtomatik chaqiriladi
  };

  const loadMoreBooks = () => {
    if (hasMore && !loadingMore) {
      loadBooks(currentPage + 1, true);
    }
  };

  const goToPage = (page) => {
    setCurrentPage(page);
    loadBooks(page, false);
  };

  const displayedBooks = useMemo(() => books.filter(book => {
    const matchesCategory = selectedCategory === 'all' || book.category === selectedCategory;
    const matchesLevel = selectedLevel === 'all' || book.level === selectedLevel;
    const matchesGenre = selectedGenre === 'all' || book.genre === selectedGenre;
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesCategory && matchesLevel && matchesGenre && matchesSearch;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return b.year - a.year;
      case 'rating':
        return b.rating - a.rating;
      case 'duration':
        return (a.duration || a.pages) - (b.duration || b.pages);
      case 'title':
        return a.title.localeCompare(b.title);
      default: // popular
        return b.views - a.views;
    }
  }), [books, selectedCategory, selectedLevel, selectedGenre, searchTerm, sortBy]);

  const handleRead = (book) => {
    // Open book in Google Books or preview if available
    const url = book.previewLink || book.infoLink;
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const toggleFavorite = (bookId) => {
    setBooks(prev => prev.map(book => 
      book.id === bookId ? { ...book, favorite: !book.favorite } : book
    ));
  };

  const toggleBookmark = (bookId) => {
    setBooks(prev => prev.map(book => 
      book.id === bookId ? { ...book, bookmarked: !book.bookmarked } : book
    ));
  };

  const handleDownload = (book) => {
    // Toggle download state
    setBooks(prev => prev.map(b => 
      b.id === book.id ? { ...b, downloaded: !b.downloaded } : b
    ));
    
    // Show download notification
    if (!book.downloaded) {
      // Create a temporary notification
      const notification = document.createElement('div');
      notification.className = 'fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50';
      notification.textContent = `Downloading "${book.title}"...`;
      document.body.appendChild(notification);
      
      // Remove notification after 3 seconds
      setTimeout(() => {
        notification.remove();
      }, 3000);
      
      // Here you would implement actual download logic
      console.log('Downloading book:', book.title);
    } else {
      console.log('Removing download:', book.title);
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

  const getLevelColor = (level) => {
    switch (level) {
      case 'A1': case 'A2': return 'success';
      case 'B1': case 'B2': return 'primary';
      case 'C1': case 'C2': return 'error';
      default: return 'default';
    }
  };

  const formatDuration = (minutes) => {
    if (!minutes) return '';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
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
                  Books & Audiobooks
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  Expand your English with our curated library
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                <form onSubmit={handleSearch} className="flex gap-3">
                  <Input
                    placeholder="Search books..."
                    icon={<Search className="w-5 h-5" />}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-64"
                  />
                  <Button type="submit" variant="primary">
                    Search
                  </Button>
                </form>
                <div className="flex bg-white dark:bg-gray-800 rounded-lg border border-gray-300 dark:border-gray-600">
                  <Button
                    variant={viewMode === 'grid' ? 'primary' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                  >
                    <div className="grid grid-cols-2 gap-1">
                      <div className="w-1 h-1 bg-current rounded-full"></div>
                      <div className="w-1 h-1 bg-current rounded-full"></div>
                      <div className="w-1 h-1 bg-current rounded-full"></div>
                      <div className="w-1 h-1 bg-current rounded-full"></div>
                    </div>
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'primary' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                  >
                    <div className="space-y-1">
                      <div className="w-3 h-0.5 bg-current rounded"></div>
                      <div className="w-3 h-0.5 bg-current rounded"></div>
                      <div className="w-3 h-0.5 bg-current rounded"></div>
                    </div>
                  </Button>
                </div>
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
                {books.length} of {totalItems} books found
              </div>
            </div>
          </motion.div>

          {/* Books Grid/List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {/* Loading State */}
            {loading && (
              <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
                <span className="ml-3 text-gray-600 dark:text-gray-400">Loading books...</span>
              </div>
            )}

            {/* Error State */}
            {error && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-red-500" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  Error Loading Books
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {error}
                </p>
                <Button onClick={loadBooks} variant="primary">
                  Try Again
                </Button>
              </div>
            )}

            {/* Books Display */}
            {!loading && !error && (
              <>
                {viewMode === 'grid' ? (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {displayedBooks.map((book) => (
                        <Card key={book.id} className="hover:shadow-xl transition-shadow cursor-pointer group">
                          <div className="relative">
                      {/* Book Cover */}
                      <div className="aspect-[3/4] bg-gray-200 dark:bg-gray-700 rounded-t-lg overflow-hidden">
                        {/* NEW RELEASE BADGE */}
                        {book.isNewRelease && (
                          <div className="absolute top-2 left-2 z-10">
                            <Badge className="bg-green-500 text-white text-xs font-bold px-2 py-1">
                              📅 NEW
                            </Badge>
                          </div>
                        )}
                        
                        {/* AWARD WINNER BADGE */}
                        {book.isAwardWinner && (
                          <div className="absolute top-2 right-2 z-10">
                            <Badge className="bg-yellow-500 text-white text-xs font-bold px-2 py-1">
                              🏆 AWARD
                            </Badge>
                          </div>
                        )}
                        
                        <a 
                          href={book.previewLink || book.infoLink} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="block w-full h-full"
                        >
                          <img
                            src={book.cover}
                            alt={book.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </a>
                        
                        {/* Overlay with Action Buttons */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="absolute bottom-4 left-4 right-4">
                            <div className="flex gap-2">
                              {book.type === 'audiobook' && (
                                <Button size="sm" className="bg-white text-gray-900 hover:bg-gray-100">
                                  <Play className="w-4 h-4" />
                                </Button>
                              )}
                              <Button 
                                size="sm" 
                                className="bg-white text-gray-900 hover:bg-gray-100"
                                onClick={() => handleRead(book)}
                              >
                                <BookOpen className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                        
                        {/* Type Badge */}
                        <div className="absolute top-2 left-2">
                          <Badge variant="outline" size="sm" className="bg-black/70 text-white border-white/30">
                            {book.type === 'audiobook' ? (
                              <><Headphones className="w-3 h-3 mr-1" />Audio</>
                            ) : (
                              <><FileText className="w-3 h-3 mr-1" />E-book</>
                            )}
                          </Badge>
                        </div>
                        
                        {/* Level Badge */}
                        <div className="absolute top-2 right-2">
                          <Badge variant={getLevelColor(book.level)} size="sm">
                            {book.level}
                          </Badge>
                        </div>
                        
                        {/* Rating */}
                        <div className="absolute top-12 right-2 bg-black/70 text-white px-2 py-1 rounded-lg flex items-center gap-1">
                          <Star className="w-3 h-3 fill-current" />
                          <span className="text-xs">{book.rating}</span>
                        </div>
                        
                        {/* Progress Indicator */}
                        {book.progress > 0 && (
                          <div className="absolute bottom-0 left-0 right-0">
                            <ProgressBar value={book.progress} max={100} size="sm" />
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* Book Info */}
                    <CardContent className="p-4">
                        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1 line-clamp-1">
                          {book.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                          by {book.author}
                        </p>
                        
                        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-3">
                          <div className="flex items-center gap-2">
                            {book.type === 'audiobook' ? (
                              <><Clock className="w-3 h-3" />{formatDuration(book.duration)}</>
                            ) : (
                              <><FileText className="w-3 h-3" />{book.pages} pages</>
                            )}
                          </div>
                          <div>{book.year}</div>
                        </div>
                        
                        <div className="flex items-center justify-between mb-3">
                          <Badge variant={getDifficultyColor(book.difficulty)} size="sm">
                            {book.difficulty}
                          </Badge>
                          <div className="flex items-center gap-1 text-xs text-gray-500">
                            <Eye className="w-3 h-3" />
                            {book.views.toLocaleString()}
                          </div>
                        </div>
                        
                        {/* Topics */}
                        <div className="flex flex-wrap gap-1 mb-3">
                          {book.topics.slice(0, 2).map((topic, index) => (
                            <Badge key={index} variant="outline" size="xs">
                              {topic}
                            </Badge>
                          ))}
                          {book.topics.length > 2 && (
                            <Badge variant="outline" size="xs">
                              +{book.topics.length - 2}
                            </Badge>
                          )}
                        </div>
                        
                        {/* Action Buttons */}
                        <div className="flex items-center justify-between">
                          <div className="flex gap-2">
                            <button
                              onClick={() => toggleFavorite(book.id)}
                              className="w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-red-500 transition-colors"
                            >
                              <Heart className={`w-4 h-4 ${book.favorite ? 'fill-current text-red-500' : ''}`} />
                            </button>
                            <button
                              onClick={() => toggleBookmark(book.id)}
                              className="w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors"
                            >
                              <Bookmark className={`w-4 h-4 ${book.bookmarked ? 'fill-current text-blue-500' : ''}`} />
                            </button>
                          </div>
                          
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleRead(book)}
                            >
                              <BookOpen className="w-4 h-4 mr-1" />
                              Read
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDownload(book)}
                              className={book.downloaded ? 'text-green-600 border-green-600' : ''}
                            >
                              <Download className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                      ))}
                    </div>
              
                    {/* Load More Button */}
                    {hasMore && ( 
                      <div className="flex justify-center mt-8">
                        <Button
                          variant="outline"
                          onClick={loadMoreBooks}
                          disabled={loadingMore}
                          className="px-6"
                        >
                          {loadingMore ? (
                            <>
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-500 mr-2"></div>
                              Loading...
                            </>
                          ) : (
                            <>
                              <BookOpen className="w-4 h-4 mr-2" />
                              Load More Books
                            </>
                          )}
                        </Button>
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <div className="space-y-4">
                      {displayedBooks.map((book) => (
                  <Card key={book.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex gap-6">
                        {/* Book Cover */}
                        <div className="w-24 h-32 bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden flex-shrink-0 relative">
                          {/* NEW RELEASE BADGE */}
                          {book.isNewRelease && (
                            <div className="absolute top-1 left-1 z-10">
                              <Badge className="bg-green-500 text-white text-xs font-bold px-1 py-0.5">
                                📅 NEW
                              </Badge>
                            </div>
                          )}
                          
                          {/* AWARD WINNER BADGE */}
                          {book.isAwardWinner && (
                            <div className="absolute top-1 right-1 z-10">
                              <Badge className="bg-yellow-500 text-white text-xs font-bold px-1 py-0.5">
                                🏆 AWARD
                              </Badge>
                            </div>
                          )}
                          
                          <a 
                            href={book.previewLink || book.infoLink} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="block w-full h-full"
                          >
                            <img
                              src={book.cover}
                              alt={book.title}
                              className="w-full h-full object-cover"
                            />
                          </a>
                        </div>
                        
                        {/* Book Info */}
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-1">
                                {book.title}
                              </h3>
                              <p className="text-gray-600 dark:text-gray-400 mb-2">
                                by {book.author}
                              </p>
                            </div>
                            
                            <div className="flex items-center gap-2">
                              <Badge variant={getLevelColor(book.level)}>
                                {book.level}
                              </Badge>
                              <Badge variant={getDifficultyColor(book.difficulty)}>
                                {book.difficulty}
                              </Badge>
                              <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                <span>{book.rating}</span>
                              </div>
                            </div>
                          </div>
                          
                          <p className="text-gray-700 dark:text-gray-300 mb-4 line-clamp-2">
                            {book.description}
                          </p>
                          
                          <div className="flex items-center gap-6 text-sm text-gray-600 dark:text-gray-400 mb-4">
                            <div className="flex items-center gap-2">
                              {book.type === 'audiobook' ? (
                                <><Headphones className="w-4 h-4" />{formatDuration(book.duration)}</>
                              ) : (
                                <><FileText className="w-4 h-4" />{book.pages} pages</>
                              )}
                            </div>
                            <div>{book.year}</div>
                            <div>{book.readingTime}</div>
                            <div className="flex items-center gap-1">
                              <Eye className="w-4 h-4" />
                              {book.views.toLocaleString()}
                            </div>
                          </div>
                          
                          {/* Progress */}
                          {book.progress > 0 && (
                            <div className="mb-4">
                              <div className="flex justify-between text-sm mb-1">
                                <span className="text-gray-600 dark:text-gray-400">Progress</span>
                                <span className="text-gray-900 dark:text-gray-100">{book.progress}%</span>
                              </div>
                              <ProgressBar value={book.progress} max={100} size="sm" />
                            </div>
                          )}
                          
                          {/* Topics */}
                          <div className="flex flex-wrap gap-2 mb-4">
                            {book.topics.map((topic, index) => (
                              <Badge key={index} variant="outline" size="sm">
                                {topic}
                              </Badge>
                            ))}
                          </div>
                          
                          {/* Action Buttons */}
                          <div className="flex items-center justify-between">
                            <div className="flex gap-2">
                              {book.type === 'audiobook' && (
                                <Button>
                                  <Play className="w-4 h-4 mr-2" />
                                  Play
                                </Button>
                              )}
                              <Button 
                                variant="outline"
                                onClick={() => handleRead(book)}
                              >
                                <BookOpen className="w-4 h-4 mr-2" />
                                Read
                              </Button>
                            </div>
                            
                            <div className="flex gap-2">
                              <button
                                onClick={() => toggleFavorite(book.id)}
                                className="w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-red-500 transition-colors"
                              >
                                <Heart className={`w-4 h-4 ${book.favorite ? 'fill-current text-red-500' : ''}`} />
                              </button>
                              <button
                                onClick={() => toggleBookmark(book.id)}
                                className="w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors"
                              >
                                <Bookmark className={`w-4 h-4 ${book.bookmarked ? 'fill-current text-blue-500' : ''}`} />
                              </button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDownload(book)}
                                className={book.downloaded ? 'text-green-600 border-green-600' : ''}
                              >
                                <Download className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                      ))}
                    </div>
                    
                    {/* Load More Button for List View */}
                    {hasMore && (
                      <div className="flex justify-center mt-8">
                        <Button
                          variant="outline"
                          onClick={loadMoreBooks}
                          disabled={loadingMore}
                          className="px-6"
                        >
                          {loadingMore ? (
                            <>
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-500 mr-2"></div>
                              Loading...
                            </>
                          ) : (
                            <>
                              <BookOpen className="w-4 h-4 mr-2" />
                              Load More Books
                            </>
                          )}
                        </Button>
                      </div>
                    )}
                  </>
                )}
              </>
            )}
          </motion.div>

          {/* No Results */}
          {!loading && !error && displayedBooks.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-12"
            >
              <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                No books found
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Try adjusting your filters or search terms
              </p>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
};

export default BooksPage;
