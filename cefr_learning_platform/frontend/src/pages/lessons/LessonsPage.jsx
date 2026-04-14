import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Search, 
  Filter, 
  Grid, 
  List, 
  Clock, 
  Star, 
  Users, 
  Play, 
  BookOpen, 
  ChevronDown,
  CheckCircle,
  Lock,
  Award,
  TrendingUp
} from 'lucide-react';

import { TopNavbar, Sidebar } from '../../components/ui/Navigation';
import { Card, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { LevelBadge } from '../../components/ui/Badge';
import { ProgressBar } from '../../components/ui/Progress';

const LessonsPage = () => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('lessons');
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedDuration, setSelectedDuration] = useState('');
  const [sortBy, setSortBy] = useState('popular');
  const [showFilters, setShowFilters] = useState(false);

  const [user, setUser] = useState({
    name: 'John Doe',
    level: 'B1',
    coins: 245,
    avatar: null
  });

  const [lessons, setLessons] = useState([
    {
      id: 1,
      title: 'Advanced Grammar: Conditionals',
      description: 'Master conditional sentences with real-world examples and practice exercises',
      category: 'Grammar',
      level: 'B1',
      duration: 45,
      thumbnail: '/api/placeholder/lesson/1',
      rating: 4.8,
      students: 1234,
      views: 5678,
      progress: 75,
      isLocked: false,
      isCompleted: false,
      isStarted: true,
      tags: ['grammar', 'conditionals', 'advanced'],
      instructor: 'Prof. Sarah Johnson',
      difficulty: 'intermediate'
    },
    {
      id: 2,
      title: 'Business English Vocabulary',
      description: 'Essential business vocabulary for professional communication',
      category: 'Vocabulary',
      level: 'B2',
      duration: 30,
      thumbnail: '/api/placeholder/lesson/2',
      rating: 4.9,
      students: 892,
      views: 3456,
      progress: 0,
      isLocked: false,
      isCompleted: false,
      isStarted: false,
      tags: ['business', 'vocabulary', 'professional'],
      instructor: 'Dr. Michael Chen',
      difficulty: 'upper-intermediate'
    },
    {
      id: 3,
      title: 'IELTS Speaking Part 2',
      description: 'Complete guide to IELTS Speaking Part 2 with sample answers and tips',
      category: 'Test Preparation',
      level: 'B2',
      duration: 60,
      thumbnail: '/api/placeholder/lesson/3',
      rating: 4.7,
      students: 2341,
      views: 8901,
      progress: 30,
      isLocked: false,
      isCompleted: false,
      isStarted: true,
      tags: ['ielts', 'speaking', 'exam'],
      instructor: 'Emma Thompson',
      difficulty: 'upper-intermediate'
    },
    {
      id: 4,
      title: 'Pronunciation: American Accent',
      description: 'Improve your American English pronunciation with phonetic exercises',
      category: 'Pronunciation',
      level: 'B1',
      duration: 35,
      thumbnail: '/api/placeholder/lesson/4',
      rating: 4.6,
      students: 1567,
      views: 4567,
      progress: 100,
      isLocked: false,
      isCompleted: true,
      isStarted: true,
      tags: ['pronunciation', 'accent', 'american'],
      instructor: 'John Smith',
      difficulty: 'intermediate'
    },
    {
      id: 5,
      title: 'Writing Essays: Structure & Style',
      description: 'Learn to write well-structured essays with proper academic style',
      category: 'Writing',
      level: 'C1',
      duration: 50,
      thumbnail: '/api/placeholder/lesson/5',
      rating: 4.8,
      students: 789,
      views: 2345,
      progress: 0,
      isLocked: true,
      isCompleted: false,
      isStarted: false,
      tags: ['writing', 'essays', 'academic'],
      instructor: 'Dr. Lisa Anderson',
      difficulty: 'advanced'
    },
    {
      id: 6,
      title: 'Daily Conversations',
      description: 'Common phrases and expressions for everyday conversations',
      category: 'Speaking',
      level: 'A2',
      duration: 25,
      thumbnail: '/api/placeholder/lesson/6',
      rating: 4.5,
      students: 3456,
      views: 9876,
      progress: 60,
      isLocked: false,
      isCompleted: false,
      isStarted: true,
      tags: ['speaking', 'conversation', 'daily'],
      instructor: 'Maria Garcia',
      difficulty: 'elementary'
    }
  ]);

  const categories = [
    'Grammar',
    'Vocabulary',
    'Speaking',
    'Writing',
    'Reading',
    'Listening',
    'Pronunciation',
    'Test Preparation'
  ];

  const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  const durations = [
    { value: '0-10', label: '0-10 min' },
    { value: '10-20', label: '10-20 min' },
    { value: '20-30', label: '20-30 min' },
    { value: '30-45', label: '30-45 min' },
    { value: '45+', label: '45+ min' }
  ];

  const sortOptions = [
    { value: 'popular', label: 'Popular' },
    { value: 'newest', label: 'Newest' },
    { value: 'rated', label: 'Highest Rated' },
    { value: 'duration', label: 'Duration' }
  ];

  const filteredLessons = lessons.filter(lesson => {
    const matchesSearch = lesson.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lesson.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lesson.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesLevel = !selectedLevel || lesson.level === selectedLevel;
    const matchesCategory = !selectedCategory || lesson.category === selectedCategory;
    const matchesDuration = !selectedDuration || 
      (selectedDuration === '0-10' && lesson.duration <= 10) ||
      (selectedDuration === '10-20' && lesson.duration > 10 && lesson.duration <= 20) ||
      (selectedDuration === '20-30' && lesson.duration > 20 && lesson.duration <= 30) ||
      (selectedDuration === '30-45' && lesson.duration > 30 && lesson.duration <= 45) ||
      (selectedDuration === '45+' && lesson.duration > 45);

    return matchesSearch && matchesLevel && matchesCategory && matchesDuration;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'popular':
        return b.students - a.students;
      case 'newest':
        return b.id - a.id;
      case 'rated':
        return b.rating - a.rating;
      case 'duration':
        return a.duration - b.duration;
      default:
        return 0;
    }
  });

  const getActionButton = (lesson) => {
    if (lesson.isLocked) {
      return (
        <Button size="sm" disabled className="opacity-50">
          <Lock className="w-4 h-4 mr-1" />
          Locked
        </Button>
      );
    }
    
    if (lesson.isCompleted) {
      return (
        <Button size="sm" variant="outline">
          <CheckCircle className="w-4 h-4 mr-1" />
          Review
        </Button>
      );
    }
    
    if (lesson.isStarted) {
      return (
        <Button size="sm">
          <Play className="w-4 h-4 mr-1" />
          Continue ({lesson.progress}%)
        </Button>
      );
    }
    
    return (
      <Button size="sm">
        <Play className="w-4 h-4 mr-1" />
        Start
      </Button>
    );
  };

  const clearFilters = () => {
    setSelectedLevel('');
    setSelectedCategory('');
    setSelectedDuration('');
    setSearchTerm('');
  };

  const activeFiltersCount = [selectedLevel, selectedCategory, selectedDuration, searchTerm].filter(Boolean).length;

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
        user={user}
        isSidebarOpen={isSidebarOpen}
        onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />
      
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeItem={activeItem}
        onItemClick={handleNavigation}
        user={user}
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
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                  All Lessons
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  {filteredLessons.length} lessons available
                </p>
              </div>
              
              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === 'grid' ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Search and Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="flex-1">
                <Input
                  placeholder="Search lessons, topics, instructors..."
                  icon={<Search className="w-5 h-5" />}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* Sort */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>

              {/* Filter Toggle */}
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="relative"
              >
                <Filter className="w-4 h-4 mr-2" />
                Filters
                {activeFiltersCount > 0 && (
                  <Badge variant="primary" size="sm" className="absolute -top-2 -right-2">
                    {activeFiltersCount}
                  </Badge>
                )}
              </Button>
            </div>

            {/* Active Filters */}
            {activeFiltersCount > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {selectedLevel && (
                  <Badge variant="secondary">
                    Level: {selectedLevel}
                    <button
                      onClick={() => setSelectedLevel('')}
                      className="ml-1 text-gray-500 hover:text-gray-700"
                    >
                      ×
                    </button>
                  </Badge>
                )}
                {selectedCategory && (
                  <Badge variant="secondary">
                    {selectedCategory}
                    <button
                      onClick={() => setSelectedCategory('')}
                      className="ml-1 text-gray-500 hover:text-gray-700"
                    >
                      ×
                    </button>
                  </Badge>
                )}
                {selectedDuration && (
                  <Badge variant="secondary">
                    {durations.find(d => d.value === selectedDuration)?.label}
                    <button
                      onClick={() => setSelectedDuration('')}
                      className="ml-1 text-gray-500 hover:text-gray-700"
                    >
                      ×
                    </button>
                  </Badge>
                )}
                {searchTerm && (
                  <Badge variant="secondary">
                    "{searchTerm}"
                    <button
                      onClick={() => setSearchTerm('')}
                      className="ml-1 text-gray-500 hover:text-gray-700"
                    >
                      ×
                    </button>
                  </Badge>
                )}
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  Clear all
                </Button>
              </div>
            )}

            {/* Filter Panel */}
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-4 p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Level Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      CEFR Level
                    </label>
                    <div className="space-y-2">
                      {levels.map(level => (
                        <label key={level} className="flex items-center">
                          <input
                            type="checkbox"
                            checked={selectedLevel === level}
                            onChange={(e) => setSelectedLevel(e.target.checked ? level : '')}
                            className="mr-2"
                          />
                          <span className="text-sm">{level}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Category Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Category
                    </label>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {categories.map(category => (
                        <label key={category} className="flex items-center">
                          <input
                            type="checkbox"
                            checked={selectedCategory === category}
                            onChange={(e) => setSelectedCategory(e.target.checked ? category : '')}
                            className="mr-2"
                          />
                          <span className="text-sm">{category}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Duration Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Duration
                    </label>
                    <div className="space-y-2">
                      {durations.map(duration => (
                        <label key={duration.value} className="flex items-center">
                          <input
                            type="checkbox"
                            checked={selectedDuration === duration.value}
                            onChange={(e) => setSelectedDuration(e.target.checked ? duration.value : '')}
                            className="mr-2"
                          />
                          <span className="text-sm">{duration.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Lessons Grid/List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredLessons.map((lesson, index) => (
                  <motion.div
                    key={lesson.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="overflow-hidden hover:shadow-xl transition-all duration-300">
                      {/* Thumbnail */}
                      <div className="relative">
                        <div className="w-full h-48 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                          <BookOpen className="w-16 h-16 text-gray-400" />
                        </div>
                        
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        
                        {/* Level Badge */}
                        <div className="absolute top-3 left-3">
                          <LevelBadge level={lesson.level} />
                        </div>
                        
                        {/* Duration Badge */}
                        <div className="absolute top-3 right-3">
                          <Badge variant="secondary" size="sm">
                            <Clock className="w-3 h-3 mr-1" />
                            {lesson.duration}m
                          </Badge>
                        </div>
                        
                        {/* Lock Overlay */}
                        {lesson.isLocked && (
                          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                            <Lock className="w-8 h-8 text-white" />
                          </div>
                        )}
                      </div>

                      <CardContent className="p-4">
                        {/* Category */}
                        <div className="mb-2">
                          <Badge variant="outline" size="sm">
                            {lesson.category}
                          </Badge>
                        </div>

                        {/* Title */}
                        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2 line-clamp-2">
                          {lesson.title}
                        </h3>

                        {/* Description */}
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                          {lesson.description}
                        </p>

                        {/* Meta Info */}
                        <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span>{lesson.rating}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            <span>{lesson.students}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <TrendingUp className="w-4 h-4" />
                            <span>{lesson.views}</span>
                          </div>
                        </div>

                        {/* Progress */}
                        {lesson.isStarted && (
                          <div className="mb-3">
                            <ProgressBar value={lesson.progress} max={100} size="sm" />
                            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                              {lesson.progress}% complete
                            </p>
                          </div>
                        )}

                        {/* Action Button */}
                        <div className="flex gap-2">
                          {getActionButton(lesson)}
                          <Button variant="outline" size="sm">
                            Bookmark
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredLessons.map((lesson, index) => (
                  <motion.div
                    key={lesson.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="p-4 hover:shadow-lg transition-all duration-300">
                      <div className="flex gap-4">
                        {/* Thumbnail */}
                        <div className="relative w-32 h-24 bg-gray-200 dark:bg-gray-700 rounded-lg flex-shrink-0 flex items-center justify-center">
                          <BookOpen className="w-8 h-8 text-gray-400" />
                          
                          {/* Level Badge */}
                          <div className="absolute top-2 left-2">
                            <LevelBadge level={lesson.level} size="sm" />
                          </div>
                          
                          {/* Lock Overlay */}
                          {lesson.isLocked && (
                            <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center">
                              <Lock className="w-6 h-6 text-white" />
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              {/* Category */}
                              <Badge variant="outline" size="sm" className="mb-2">
                                {lesson.category}
                              </Badge>

                              {/* Title */}
                              <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                                {lesson.title}
                              </h3>

                              {/* Description */}
                              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                                {lesson.description}
                              </p>

                              {/* Meta Info */}
                              <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                                <div className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  <span>{lesson.duration}m</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                                  <span>{lesson.rating}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Users className="w-4 h-4" />
                                  <span>{lesson.students}</span>
                                </div>
                                <span className="text-xs">
                                  by {lesson.instructor}
                                </span>
                              </div>

                              {/* Progress */}
                              {lesson.isStarted && (
                                <div className="mt-3">
                                  <ProgressBar value={lesson.progress} max={100} size="sm" />
                                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                                    {lesson.progress}% complete
                                  </p>
                                </div>
                              )}
                            </div>

                            {/* Actions */}
                            <div className="flex flex-col gap-2">
                              {getActionButton(lesson)}
                              <Button variant="outline" size="sm">
                                Bookmark
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Empty State */}
            {filteredLessons.length === 0 && (
              <div className="text-center py-12">
                <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                  No lessons found
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Try adjusting your filters or search terms
                </p>
                <Button onClick={clearFilters}>
                  Clear filters
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default LessonsPage;
