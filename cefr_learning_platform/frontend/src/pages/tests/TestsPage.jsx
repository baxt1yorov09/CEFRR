import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Clock, 
  Award, 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  TrendingUp, 
  Calendar, 
  Users, 
  Star, 
  Play, 
  RotateCcw, 
  Download,
  Filter,
  Search,
  BarChart3,
  Target,
  BookOpen,
  Brain,
  Headphones,
  Mic
} from 'lucide-react';

import { TopNavbar, Sidebar } from '../../components/ui/Navigation';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { LevelBadge } from '../../components/ui/Badge';
import { ProgressBar, CircularProgress } from '../../components/ui/Progress';
import { Tabs } from '../../components/ui/Navigation';

const TestsPage = () => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('tests');
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('recommended');

  const [user, setUser] = useState({
    name: 'John Doe',
    level: 'B1',
    avatar: null
  });

  const [testResults, setTestResults] = useState([
    {
      id: 1,
      testName: 'Grammar Assessment',
      category: 'Grammar',
      level: 'B1',
      score: 85,
      totalQuestions: 50,
      correctAnswers: 43,
      duration: '45 min',
      completedAt: '2024-01-20',
      status: 'passed',
      certificate: true,
      feedback: 'Excellent grammar skills! Focus on complex sentence structures.'
    },
    {
      id: 2,
      testName: 'Vocabulary Test',
      category: 'Vocabulary',
      level: 'B1',
      score: 72,
      totalQuestions: 40,
      correctAnswers: 29,
      duration: '30 min',
      completedAt: '2024-01-18',
      status: 'passed',
      certificate: false,
      feedback: 'Good vocabulary range. Practice business and academic terms.'
    },
    {
      id: 3,
      testName: 'IELTS Speaking Mock',
      category: 'Speaking',
      level: 'B2',
      score: 68,
      totalQuestions: 3,
      correctAnswers: 2,
      duration: '14 min',
      completedAt: '2024-01-15',
      status: 'failed',
      certificate: false,
      feedback: 'Good fluency but pronunciation needs improvement.'
    }
  ]);

  const [availableTests, setAvailableTests] = useState([
    {
      id: 1,
      title: 'Complete English Assessment',
      description: 'Comprehensive test covering all language skills',
      category: 'Comprehensive',
      level: 'B1',
      duration: '90 min',
      questions: 100,
      attempts: 0,
      maxAttempts: 3,
      price: 0,
      isPremium: false,
      rating: 4.8,
      takenBy: 15420,
      difficulty: 'intermediate',
      skills: ['Grammar', 'Vocabulary', 'Reading', 'Writing', 'Listening', 'Speaking'],
      icon: FileText
    },
    {
      id: 2,
      title: 'IELTS Academic Full Test',
      description: 'Complete IELTS Academic test with all sections',
      category: 'IELTS',
      level: 'B2',
      duration: '180 min',
      questions: 150,
      attempts: 1,
      maxAttempts: 5,
      price: 29.99,
      isPremium: true,
      rating: 4.9,
      takenBy: 8934,
      difficulty: 'upper-intermediate',
      skills: ['Reading', 'Writing', 'Listening', 'Speaking'],
      icon: Award
    },
    {
      id: 3,
      title: 'Business English Test',
      description: 'Professional business communication assessment',
      category: 'Business',
      level: 'B2',
      duration: '60 min',
      questions: 60,
      attempts: 0,
      maxAttempts: 3,
      price: 0,
      isPremium: false,
      rating: 4.7,
      takenBy: 6234,
      difficulty: 'upper-intermediate',
      skills: ['Grammar', 'Vocabulary', 'Writing', 'Speaking'],
      icon: Users
    },
    {
      id: 4,
      title: 'TOEFL Practice Test',
      description: 'Full TOEFL iBT practice test',
      category: 'TOEFL',
      level: 'B2',
      duration: '200 min',
      questions: 120,
      attempts: 2,
      maxAttempts: 5,
      price: 19.99,
      isPremium: true,
      rating: 4.8,
      takenBy: 4567,
      difficulty: 'upper-intermediate',
      skills: ['Reading', 'Writing', 'Listening', 'Speaking'],
      icon: Award
    },
    {
      id: 5,
      title: 'Grammar Mastery Test',
      description: 'Advanced grammar and sentence structures',
      category: 'Grammar',
      level: 'C1',
      duration: '45 min',
      questions: 50,
      attempts: 0,
      maxAttempts: 3,
      price: 0,
      isPremium: false,
      rating: 4.6,
      takenBy: 3456,
      difficulty: 'advanced',
      skills: ['Grammar'],
      icon: BookOpen
    },
    {
      id: 6,
      title: 'Pronunciation Assessment',
      description: 'AI-powered pronunciation evaluation',
      category: 'Speaking',
      level: 'B1',
      duration: '20 min',
      questions: 30,
      attempts: 3,
      maxAttempts: 5,
      price: 0,
      isPremium: false,
      rating: 4.5,
      takenBy: 7890,
      difficulty: 'intermediate',
      skills: ['Speaking', 'Pronunciation'],
      icon: Mic
    }
  ]);

  const [upcomingTests, setUpcomingTests] = useState([
    {
      id: 1,
      title: 'Weekly Grammar Quiz',
      date: '2024-01-25',
      time: '3:00 PM',
      duration: '30 min',
      category: 'Grammar',
      registered: true
    },
    {
      id: 2,
      title: 'IELTS Speaking Practice',
      date: '2024-01-26',
      time: '4:00 PM',
      duration: '15 min',
      category: 'Speaking',
      registered: false
    },
    {
      id: 3,
      title: 'Vocabulary Challenge',
      date: '2024-01-27',
      time: '2:00 PM',
      duration: '45 min',
      category: 'Vocabulary',
      registered: true
    }
  ]);

  const [testStats, setTestStats] = useState({
    totalTests: 12,
    passedTests: 9,
    failedTests: 3,
    averageScore: 78,
    bestScore: 92,
    improvementRate: 15,
    certificatesEarned: 5,
    studyHours: 45,
    streak: 3
  });

  const categories = ['All', 'Comprehensive', 'IELTS', 'TOEFL', 'Grammar', 'Vocabulary', 'Speaking', 'Business'];
  const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const sortOptions = [
    { value: 'recommended', label: 'Recommended' },
    { value: 'popular', label: 'Most Popular' },
    { value: 'newest', label: 'Newest' },
    { value: 'rated', label: 'Highest Rated' },
    { value: 'duration', label: 'Duration' }
  ];

  const filteredTests = availableTests.filter(test => {
    const matchesSearch = test.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         test.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = !selectedLevel || test.level === selectedLevel;
    const matchesCategory = !selectedCategory || selectedCategory === 'All' || test.category === selectedCategory;
    
    return matchesSearch && matchesLevel && matchesCategory;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'popular':
        return b.takenBy - a.takenBy;
      case 'newest':
        return b.id - a.id;
      case 'rated':
        return b.rating - a.rating;
      case 'duration':
        return a.duration.localeCompare(b.duration);
      default:
        return 0;
    }
  });

  const getTestStatus = (test) => {
    if (test.attempts >= test.maxAttempts) {
      return { status: 'exhausted', text: 'Attempts Exhausted', color: 'error' };
    }
    if (test.attempts > 0) {
      return { status: 'retake', text: 'Retake Available', color: 'warning' };
    }
    return { status: 'new', text: 'New Test', color: 'success' };
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'success';
    if (score >= 60) return 'warning';
    return 'error';
  };

  const getSkillIcon = (skill) => {
    const icons = {
      'Grammar': BookOpen,
      'Vocabulary': Brain,
      'Reading': FileText,
      'Writing': FileText,
      'Listening': Headphones,
      'Speaking': Mic,
      'Pronunciation': Mic
    };
    return icons[skill] || FileText;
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
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              Tests & Assessments
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Evaluate your English skills with comprehensive tests
            </p>
          </motion.div>

          {/* Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            <Tabs
              tabs={[
                { id: 'all', label: 'All Tests' },
                { id: 'results', label: 'My Results' },
                { id: 'upcoming', label: 'Upcoming' },
                { id: 'statistics', label: 'Statistics' }
              ]}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </motion.div>

          {/* All Tests Tab */}
          {activeTab === 'all' && (
            <div className="space-y-6">
              {/* Search and Filters */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex flex-col lg:flex-row gap-4">
                  <div className="flex-1">
                    <Input
                      placeholder="Search tests..."
                      icon={<Search className="w-5 h-5" />}
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  
                  <div className="flex gap-2">
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-sm"
                    >
                      {categories.map(category => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                    
                    <select
                      value={selectedLevel}
                      onChange={(e) => setSelectedLevel(e.target.value)}
                      className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-sm"
                    >
                      <option value="">All Levels</option>
                      {levels.map(level => (
                        <option key={level} value={level}>
                          {level}
                        </option>
                      ))}
                    </select>
                    
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-sm"
                    >
                      {sortOptions.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </motion.div>

              {/* Tests Grid */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredTests.map((test, index) => {
                    const Icon = test.icon;
                    const testStatus = getTestStatus(test);
                    
                    return (
                      <motion.div
                        key={test.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card className="overflow-hidden hover:shadow-xl transition-all duration-300">
                          {/* Header */}
                          <div className="p-6 bg-gradient-to-r from-primary-500 to-primary-600 text-white">
                            <div className="flex items-start justify-between">
                              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                                <Icon className="w-6 h-6" />
                              </div>
                              <div className="text-right">
                                {test.isPremium && (
                                  <Badge variant="secondary" size="sm" className="mb-2">
                                    Premium
                                  </Badge>
                                )}
                                <div className="flex items-center gap-1">
                                  <Star className="w-4 h-4 fill-current" />
                                  <span className="text-sm">{test.rating}</span>
                                </div>
                              </div>
                            </div>
                            
                            <h3 className="text-xl font-bold mt-4">{test.title}</h3>
                            <p className="text-white/80 text-sm mt-2">{test.description}</p>
                          </div>

                          <CardContent className="p-6">
                            {/* Meta Info */}
                            <div className="space-y-3 mb-4">
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                  <LevelBadge level={test.level} />
                                </span>
                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                  {test.duration}
                                </span>
                              </div>
                              
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                  {test.questions} questions
                                </span>
                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                  {test.takenBy.toLocaleString()} taken
                                </span>
                              </div>
                              
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                  {test.attempts}/{test.maxAttempts} attempts
                                </span>
                                <Badge variant={testStatus.color} size="sm">
                                  {testStatus.text}
                                </Badge>
                              </div>
                            </div>

                            {/* Skills */}
                            <div className="mb-4">
                              <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">Skills tested:</p>
                              <div className="flex flex-wrap gap-1">
                                {test.skills.map((skill, index) => {
                                  const SkillIcon = getSkillIcon(skill);
                                  return (
                                    <Badge key={index} variant="outline" size="sm">
                                      <SkillIcon className="w-3 h-3 mr-1" />
                                      {skill}
                                    </Badge>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Price */}
                            <div className="mb-4">
                              {test.price === 0 ? (
                                <Badge variant="success">Free</Badge>
                              ) : (
                                <div className="flex items-center gap-2">
                                  <span className="text-lg font-bold text-primary-600">
                                    ${test.price}
                                  </span>
                                  <span className="text-sm text-gray-500 line-through">
                                    ${test.price * 2}
                                  </span>
                                </div>
                              )}
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-2">
                              <Button 
                                size="sm" 
                                className="flex-1"
                                disabled={test.attempts >= test.maxAttempts}
                              >
                                {test.attempts >= test.maxAttempts ? (
                                  'Attempts Exhausted'
                                ) : test.attempts > 0 ? (
                                  'Retake Test'
                                ) : (
                                  'Start Test'
                                )}
                              </Button>
                              <Button variant="outline" size="sm">
                                <RotateCcw className="w-4 h-4" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          )}

          {/* My Results Tab */}
          {activeTab === 'results' && (
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <Card>
                    <CardContent className="p-6 text-center">
                      <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                        {testStats.passedTests}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">Tests Passed</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 text-center">
                      <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-4">
                        <TrendingUp className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                        {testStats.averageScore}%
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">Average Score</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 text-center">
                      <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Award className="w-8 h-8 text-yellow-600 dark:text-yellow-400" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                        {testStats.certificatesEarned}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">Certificates</p>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Test History</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {testResults.map((result) => (
                        <div key={result.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h3 className="font-medium text-gray-900 dark:text-gray-100">
                                  {result.testName}
                                </h3>
                                <LevelBadge level={result.level} />
                                <Badge variant={getScoreColor(result.score)}>
                                  {result.status}
                                </Badge>
                              </div>
                              
                              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                                {result.feedback}
                              </p>
                              
                              <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                                <span>Score: {result.score}%</span>
                                <span>•</span>
                                <span>{result.correctAnswers}/{result.totalQuestions} correct</span>
                                <span>•</span>
                                <span>{result.duration}</span>
                                <span>•</span>
                                <span>{result.completedAt}</span>
                              </div>
                            </div>
                            
                            <div className="flex flex-col items-end gap-2">
                              <CircularProgress value={result.score} size={60} />
                              {result.certificate && (
                                <Button variant="outline" size="sm">
                                  <Download className="w-4 h-4 mr-1" />
                                  Certificate
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          )}

          {/* Upcoming Tests Tab */}
          {activeTab === 'upcoming' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="space-y-4">
                {upcomingTests.map((test) => (
                  <Card key={test.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                            <Calendar className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                          </div>
                          
                          <div>
                            <h3 className="font-medium text-gray-900 dark:text-gray-100">
                              {test.title}
                            </h3>
                            <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mt-1">
                              <span>{test.date}</span>
                              <span>•</span>
                              <span>{test.time}</span>
                              <span>•</span>
                              <span>{test.duration}</span>
                              <span>•</span>
                              <Badge variant="outline" size="sm">
                                {test.category}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        
                        <Button
                          variant={test.registered ? 'outline' : 'primary'}
                          disabled={test.registered}
                        >
                          {test.registered ? 'Registered' : 'Register'}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {/* Statistics Tab */}
          {activeTab === 'statistics' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Total Tests</p>
                        <p className="text-xl font-bold text-gray-900 dark:text-gray-100">
                          {testStats.totalTests}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Pass Rate</p>
                        <p className="text-xl font-bold text-gray-900 dark:text-gray-100">
                          {Math.round((testStats.passedTests / testStats.totalTests) * 100)}%
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Best Score</p>
                        <p className="text-xl font-bold text-gray-900 dark:text-gray-100">
                          {testStats.bestScore}%
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                        <Target className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Improvement</p>
                        <p className="text-xl font-bold text-gray-900 dark:text-gray-100">
                          +{testStats.improvementRate}%
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5" />
                      Score Progress
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="h-32 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                        <p className="text-gray-500">Score chart would appear here</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Your scores have improved by {testStats.improvementRate}% over the last month
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Study Time Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="h-32 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                        <p className="text-gray-500">Study time chart would appear here</p>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600 dark:text-gray-400">Total Study Time</p>
                          <p className="font-medium text-gray-900 dark:text-gray-100">
                            {testStats.studyHours} hours
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-600 dark:text-gray-400">Current Streak</p>
                          <p className="font-medium text-gray-900 dark:text-gray-100">
                            {testStats.streak} days 🔥
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
};

export default TestsPage;
