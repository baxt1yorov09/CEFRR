import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Clock, 
  Eye, 
  EyeOff,
  Bookmark,
  Volume2,
  Search,
  Filter,
  Settings,
  TrendingUp,
  Target,
  Award,
  Zap,
  BarChart3,
  Globe,
  Users,
  MessageCircle,
  Heart,
  Share2,
  Download,
  FileText,
  Headphones,
  Play,
  Pause,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  CheckCircle,
  AlertCircle,
  Star,
  Timer,
  BookMarked,
  Highlighter,
  Type,
  Hash,
  Calendar,
  User
} from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { cn } from '../../utils/cn';

const Reading = () => {
  const [currentView, setCurrentView] = useState('library'); // library, article, progress, speed
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentArticle, setCurrentArticle] = useState(null);
  const [readingProgress, setReadingProgress] = useState(0);
  const [readingTime, setReadingTime] = useState(0);
  const [isReading, setIsReading] = useState(false);
  const [fontSize, setFontSize] = useState('medium');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedWords, setSelectedWords] = useState(new Set());
  const [showDefinitions, setShowDefinitions] = useState(false);
  const [readingSpeed, setReadingSpeed] = useState(0);
  const [comprehensionMode, setComprehensionMode] = useState(false);

  // Sample articles
  const [articles] = useState([
    {
      id: 1,
      title: 'The Future of Artificial Intelligence in Education',
      author: 'Sarah Johnson',
      level: 'B2',
      category: 'Technology',
      readTime: 8,
      wordCount: 1200,
      image: '/api/placeholder/article/ai-education',
      publishDate: '2024-01-15',
      tags: ['AI', 'Education', 'Technology', 'Future'],
      description: 'How artificial intelligence is transforming the way we learn and teach in the 21st century.',
      content: `Artificial intelligence is revolutionizing education in ways we never imagined possible. From personalized learning paths to instant feedback systems, AI is making education more accessible, efficient, and effective for students worldwide.

In traditional classrooms, teachers often struggle to address the individual needs of each student. With AI-powered systems, this challenge becomes manageable. These systems can analyze student performance in real-time, identify knowledge gaps, and provide targeted exercises to help students improve.

One of the most significant advantages of AI in education is its ability to provide personalized learning experiences. Machine learning algorithms can adapt to each student's learning style, pace, and preferences. This means that a student who struggles with grammar can receive additional practice exercises, while another student who excels in vocabulary can be challenged with more complex texts.

Moreover, AI tutors are available 24/7, providing students with instant help whenever they need it. These AI tutors can answer questions, explain concepts, and provide feedback on assignments. This constant availability ensures that students never have to wait for help and can learn at their own pace.

Another benefit of AI in education is the automation of administrative tasks. Teachers spend countless hours grading papers, managing attendance, and preparing lesson plans. AI systems can automate many of these tasks, freeing up teachers' time to focus on what they do best: teaching and mentoring students.

However, the integration of AI in education is not without challenges. Privacy concerns, the digital divide, and the need for teacher training are all significant issues that need to be addressed. Additionally, there is the risk of over-reliance on technology, which could potentially hinder the development of critical thinking and social skills.

Despite these challenges, the future of AI in education looks bright. As technology continues to advance, we can expect to see even more innovative applications of AI in education. From virtual reality classrooms to AI-generated textbooks, the possibilities are endless.

In conclusion, artificial intelligence has the potential to transform education in profound ways. By providing personalized learning experiences, instant feedback, and automating administrative tasks, AI can help create a more efficient, effective, and equitable education system for all students.`,
      vocabulary: [
        { word: 'revolutionizing', definition: 'completely changing something', level: 'C1' },
        { word: 'manageable', definition: 'able to be dealt with', level: 'B2' },
        { word: 'significant', definition: 'important or noticeable', level: 'B2' },
        { word: 'personalized', definition: 'designed for a particular person', level: 'B2' },
        { word: 'automation', definition: 'use of automatic equipment', level: 'C1' }
      ],
      comprehensionQuestions: [
        {
          question: 'What is the main advantage of AI in education mentioned in the article?',
          options: [
            'It reduces teacher workload',
            'It provides personalized learning experiences',
            'It makes education cheaper',
            'It improves student attendance'
          ],
          correct: 1
        },
        {
          question: 'According to the passage, what is one challenge of AI in education?',
          options: [
            'High cost of implementation',
            'Privacy concerns and digital divide',
            'Lack of student interest',
            'Limited availability of AI tools'
          ],
          correct: 1
        }
      ],
      readingStats: {
        views: 15420,
        likes: 892,
        comments: 127,
        shares: 234,
        completion_rate: 78
      }
    },
    {
      id: 2,
      title: 'Climate Change: What Can We Do?',
      author: 'Michael Chen',
      level: 'B1',
      category: 'Environment',
      readTime: 6,
      wordCount: 900,
      image: '/api/placeholder/article/climate-change',
      publishDate: '2024-01-12',
      tags: ['Climate', 'Environment', 'Action', 'Sustainability'],
      description: 'Exploring practical steps individuals and communities can take to combat climate change.',
      content: `Climate change is one of the most pressing issues facing our planet today. Rising temperatures, extreme weather events, and melting ice caps are just some of the visible effects of this global phenomenon. While governments and corporations play a crucial role in addressing climate change, individual actions are equally important.

One of the most effective ways individuals can combat climate change is by reducing their carbon footprint. This can be achieved through simple lifestyle changes such as using public transportation, reducing energy consumption at home, and choosing sustainable products. For example, taking the bus or train instead of driving alone can significantly reduce your carbon emissions.

Another important step is to reduce waste. This includes recycling, composting, and avoiding single-use plastics. By properly sorting waste and choosing products with minimal packaging, we can reduce the amount of waste that ends up in landfills and oceans.

Energy conservation is another key area where individuals can make a difference. Simple actions like turning off lights when leaving a room, using energy-efficient appliances, and adjusting thermostats can lead to substantial energy savings. These small changes add up when adopted by millions of people.

Supporting renewable energy is also crucial. This can involve installing solar panels on your home, choosing green energy providers, or advocating for renewable energy policies in your community. While these options may require initial investment, they pay off in the long run both financially and environmentally.

Finally, education and awareness are powerful tools in the fight against climate change. By staying informed about environmental issues and sharing knowledge with others, we can create a collective movement towards sustainable practices.

Climate change may seem like an overwhelming problem, but every action counts. By making conscious choices in our daily lives, we can contribute to a healthier planet for future generations.`,
      vocabulary: [
        { word: 'pressing', definition: 'requiring immediate attention', level: 'B1' },
        { word: 'phenomenon', definition: 'a fact or situation that is observed to exist', level: 'B2' },
        { word: 'sustainable', definition: 'able to be maintained at a certain rate', level: 'B2' },
        { word: 'conservation', definition: 'protection of something', level: 'B1' },
        { word: 'advocating', definition: 'publicly supporting', level: 'B2' }
      ],
      comprehensionQuestions: [
        {
          question: 'What does the article suggest as one way to reduce carbon footprint?',
          options: [
            'Using more electricity',
            'Taking public transportation',
            'Buying more products',
            'Living in larger homes'
          ],
          correct: 1
        }
      ],
      readingStats: {
        views: 12350,
        likes: 654,
        comments: 89,
        shares: 156,
        completion_rate: 82
      }
    },
    {
      id: 3,
      title: 'The Benefits of Regular Exercise',
      author: 'Emma Wilson',
      level: 'A2',
      category: 'Health',
      readTime: 5,
      wordCount: 750,
      image: '/api/placeholder/article/exercise',
      publishDate: '2024-01-10',
      tags: ['Health', 'Exercise', 'Wellness', 'Lifestyle'],
      description: 'Discover how regular physical activity can improve your physical and mental health.',
      content: `Regular exercise is one of the best things you can do for your health. It has many benefits for both your body and mind. Even small amounts of physical activity can make a big difference in how you feel and function.

Physical benefits of exercise include stronger muscles and bones, better weight control, and reduced risk of chronic diseases. When you exercise regularly, your heart becomes stronger and more efficient. This means it can pump more blood with less effort, which lowers your blood pressure and reduces your risk of heart disease.

Exercise also helps control weight by burning calories and building muscle. Muscle tissue burns more calories than fat tissue, even when you're at rest. This means that the more muscle you have, the more calories your body burns throughout the day.

Regular physical activity can also improve your mental health. Exercise releases chemicals in your brain called endorphins, which are natural mood boosters. Many people find that exercise helps reduce stress, anxiety, and symptoms of depression.

Getting started with exercise doesn't have to be difficult. You can begin with simple activities like walking, swimming, or cycling. The key is to find activities you enjoy so you'll stick with them. Aim for at least 30 minutes of moderate exercise most days of the week.

Remember that any exercise is better than no exercise. Even short bursts of activity throughout the day can add up to significant health benefits. Take the stairs instead of the elevator, walk during your lunch break, or do some stretching while watching TV.

Your body and mind will thank you for making regular exercise a part of your life.`,
      vocabulary: [
        { word: 'benefits', definition: 'advantages or good effects', level: 'A2' },
        { word: 'chronic', definition: 'lasting for a long time', level: 'B1' },
        { word: 'efficient', definition: 'working well without waste', level: 'B1' },
        { word: 'endorphins', definition: 'chemicals that make you feel good', level: 'B2' },
        { word: 'significant', definition: 'important or large', level: 'B2' }
      ],
      comprehensionQuestions: [
        {
          question: 'According to the article, what do endorphins do?',
          options: [
            'Help you sleep better',
            'Make you feel happy',
            'Improve your memory',
            'Increase your appetite'
          ],
          correct: 1
        }
      ],
      readingStats: {
        views: 8760,
        likes: 432,
        comments: 56,
        shares: 98,
        completion_rate: 91
      }
    }
  ]);

  const [categories] = useState([
    { id: 1, name: 'Technology', count: 45, icon: '💻', color: 'bg-blue-100' },
    { id: 2, name: 'Health', count: 32, icon: '🏥', color: 'bg-green-100' },
    { id: 3, name: 'Environment', count: 28, icon: '🌍', color: 'bg-emerald-100' },
    { id: 4, name: 'Business', count: 38, icon: '💼', color: 'bg-purple-100' },
    { id: 5, name: 'Culture', count: 25, icon: '🎭', color: 'bg-pink-100' },
    { id: 6, name: 'Science', count: 35, icon: '🔬', color: 'bg-indigo-100' }
  ]);

  const [readingStats, setReadingStats] = useState({
    totalArticles: 203,
    articlesRead: 87,
    totalWordsRead: 65420,
    averageReadingSpeed: 245,
    currentStreak: 12,
    longestStreak: 28,
    timeSpent: 1240, // minutes
    comprehensionScore: 78
  });

  const [speedReadingData, setSpeedReadingData] = useState({
    currentSpeed: 245,
    targetSpeed: 300,
    bestSpeed: 320,
    accuracy: 85,
    timeElapsed: 0,
    wordsRead: 0
  });

  useEffect(() => {
    let interval;
    if (isReading) {
      interval = setInterval(() => {
        setReadingTime(prev => prev + 1);
        // Calculate reading speed (words per minute)
        if (currentArticle) {
          const wordsPerMinute = Math.round((readingProgress / 100) * currentArticle.wordCount / (readingTime / 60));
          setReadingSpeed(wordsPerMinute);
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isReading, readingProgress, currentArticle, readingTime]);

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
    setShowDefinitions(true);
  };

  const startReading = (article) => {
    setCurrentArticle(article);
    setReadingProgress(0);
    setReadingTime(0);
    setIsReading(true);
    setComprehensionMode(false);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getFontSizeClass = () => {
    const sizes = {
      'small': 'text-sm',
      'medium': 'text-base',
      'large': 'text-lg',
      'xlarge': 'text-xl'
    };
    return sizes[fontSize] || 'text-base';
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Reading Practice</h1>
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <BookOpen className="w-4 h-4" />
                <span>{readingStats.articlesRead}/{readingStats.totalArticles} read</span>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search articles..."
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
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 border-0 text-sm"
                >
                  <option value="all">All Categories</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.name}>{cat.name}</option>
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
              { id: 'library', label: 'Article Library', icon: BookOpen },
              { id: 'progress', label: 'Reading Progress', icon: BarChart3 },
              { id: 'speed', label: 'Speed Reading', icon: Zap },
              { id: 'comprehension', label: 'Comprehension', icon: Target }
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
        {/* Article Library View */}
        {currentView === 'library' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Articles Grid */}
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {articles.map((article) => (
                  <Card key={article.id} className="overflow-hidden hover:shadow-xl transition-shadow">
                    {/* Article Image */}
                    <div className="relative h-48 bg-gray-200">
                      <img 
                        src={article.image} 
                        alt={article.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 right-2">
                        <span className={cn("px-2 py-1 rounded-full text-xs font-medium", getLevelColor(article.level))}>
                          {article.level}
                        </span>
                      </div>
                    </div>
                    
                    {/* Article Content */}
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs text-gray-500">{article.category}</span>
                        <span className="text-xs text-gray-500">•</span>
                        <span className="text-xs text-gray-500">{article.readTime} min read</span>
                      </div>
                      
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                        {article.title}
                      </h3>
                      
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                        {article.description}
                      </p>
                      
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-gray-300" />
                          <span className="text-xs text-gray-600 dark:text-gray-400">{article.author}</span>
                        </div>
                        <span className="text-xs text-gray-500">{article.publishDate}</span>
                      </div>
                      
                      {/* Tags */}
                      <div className="flex flex-wrap gap-1 mb-4">
                        {article.tags.map((tag, index) => (
                          <span key={index} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      {/* Stats */}
                      <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-4">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            <span>{article.readingStats.views.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Heart className="w-3 h-3" />
                            <span>{article.readingStats.likes}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MessageCircle className="w-3 h-3" />
                            <span>{article.readingStats.comments}</span>
                          </div>
                        </div>
                        <span>{article.readingStats.completion_rate}% completion</span>
                      </div>
                      
                      {/* Actions */}
                      <div className="flex gap-2">
                        <Button 
                          className="flex-1"
                          onClick={() => startReading(article)}
                        >
                          Read Now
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
              {/* Categories */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <div key={category.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{category.icon}</span>
                        <span className="font-medium text-gray-900 dark:text-white">{category.name}</span>
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">{category.count}</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Reading Stats */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Your Reading Stats</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Articles Read</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{readingStats.articlesRead}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Words Read</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{readingStats.totalWordsRead.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Avg Speed</span>
                    <span className="text-sm font-medium text-primary-600">{readingStats.averageReadingSpeed} WPM</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Current Streak</span>
                    <span className="text-sm font-medium text-orange-600">{readingStats.currentStreak} days 🔥</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Time Spent</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{Math.round(readingStats.timeSpent / 60)}h {readingStats.timeSpent % 60}m</span>
                  </div>
                </div>
              </Card>

              {/* Quick Actions */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start">
                    <BookMarked className="w-4 h-4 mr-2" />
                    My Bookmarks
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="w-4 h-4 mr-2" />
                    Download Articles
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

        {/* Article Reading View */}
        {currentView === 'library' && currentArticle && (
          <div className="max-w-4xl mx-auto">
            <Card className="p-8">
              {/* Article Header */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <span className={cn("px-3 py-1 rounded-full text-sm font-medium", getLevelColor(currentArticle.level))}>
                    {currentArticle.level}
                  </span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">{currentArticle.category}</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">•</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">{currentArticle.readTime} min read</span>
                </div>
                
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  {currentArticle.title}
                </h1>
                
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-300" />
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">{currentArticle.author}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">{currentArticle.publishDate}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Volume2 className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Bookmark className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Reading Controls */}
              <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsReading(!isReading)}
                      className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center transition-colors",
                        isReading 
                          ? "bg-red-500 hover:bg-red-600 text-white" 
                          : "bg-primary-500 hover:bg-primary-600 text-white"
                      )}
                    >
                      {isReading ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                    </button>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {isReading ? 'Pause' : 'Start'} reading
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <Clock className="w-4 h-4" />
                    <span>{formatTime(readingTime)}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <BookOpen className="w-4 h-4" />
                    <span>{readingSpeed} WPM</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <select
                    value={fontSize}
                    onChange={(e) => setFontSize(e.target.value)}
                    className="px-3 py-1 rounded bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 text-sm"
                  >
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                    <option value="xlarge">X-Large</option>
                  </select>
                  
                  <button
                    onClick={() => setIsDarkMode(!isDarkMode)}
                    className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  >
                    {isDarkMode ? '🌙' : '☀️'}
                  </button>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Reading Progress</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">{readingProgress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${readingProgress}%` }}
                  />
                </div>
              </div>

              {/* Article Content */}
              <div className={cn("prose prose-lg max-w-none", getFontSizeClass())}>
                {currentArticle.content.split(' ').map((word, index) => {
                  const vocabularyWord = currentArticle.vocabulary.find(v => v.word.toLowerCase() === word.toLowerCase().replace(/[.,!?;:]/g, ''));
                  const isSelected = selectedWords.has(word);
                  
                  return (
                    <span key={index}>
                      <span
                        className={cn(
                          "cursor-pointer transition-colors",
                          vocabularyWord ? "border-b-2 border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20" : "",
                          isSelected ? "bg-yellow-100 dark:bg-yellow-900/20" : ""
                        )}
                        onClick={() => vocabularyWord && handleWordClick(vocabularyWord.word, vocabularyWord.definition)}
                      >
                        {word}
                      </span>
                      {' '}
                    </span>
                  );
                })}
              </div>

              {/* Word Definitions Panel */}
              {showDefinitions && selectedWords.size > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6"
                >
                  <Card className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Word Definitions</h3>
                    <div className="space-y-3">
                      {Array.from(selectedWords).map(word => {
                        const vocab = currentArticle.vocabulary.find(v => v.word === word);
                        return (
                          <div key={word} className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium text-gray-900 dark:text-white">{word}</span>
                              <span className={cn("px-2 py-1 rounded-full text-xs font-medium", getLevelColor(vocab.level))}>
                                {vocab.level}
                              </span>
                            </div>
                            <p className="text-sm text-gray-700 dark:text-gray-300">{vocab.definition}</p>
                          </div>
                        );
                      })}
                    </div>
                  </Card>
                </motion.div>
              )}

              {/* Comprehension Questions */}
              {comprehensionMode && currentArticle.comprehensionQuestions && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6"
                >
                  <Card className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Comprehension Questions</h3>
                    <div className="space-y-4">
                      {currentArticle.comprehensionQuestions.map((question, index) => (
                        <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <h4 className="font-medium text-gray-900 dark:text-white mb-3">
                            {index + 1}. {question.question}
                          </h4>
                          <div className="space-y-2">
                            {question.options.map((option, optionIndex) => (
                              <label key={optionIndex} className="flex items-center gap-3 cursor-pointer">
                                <input
                                  type="radio"
                                  name={`question-${index}`}
                                  className="w-4 h-4 text-primary-600"
                                />
                                <span className="text-sm text-gray-700 dark:text-gray-300">{option}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                    <Button className="w-full mt-4">
                      Submit Answers
                    </Button>
                  </Card>
                </motion.div>
              )}

              {/* Article Actions */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200 dark:border-gray-600">
                <div className="flex items-center gap-2">
                  <Button variant="outline">
                    <Heart className="w-4 h-4 mr-2" />
                    Like
                  </Button>
                  <Button variant="outline">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Comment
                  </Button>
                  <Button variant="outline">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button variant="outline" onClick={() => setComprehensionMode(!comprehensionMode)}>
                    <Target className="w-4 h-4 mr-2" />
                    {comprehensionMode ? 'Hide' : 'Show'} Questions
                  </Button>
                  <Button variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Reading Progress View */}
        {currentView === 'progress' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Progress Overview */}
            <div className="lg:col-span-2">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <Card className="p-4 text-center">
                  <div className="text-2xl font-bold text-primary-600 mb-1">{readingStats.totalArticles}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Total Articles</div>
                </Card>
                <Card className="p-4 text-center">
                  <div className="text-2xl font-bold text-success-600 mb-1">{readingStats.articlesRead}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Articles Read</div>
                </Card>
                <Card className="p-4 text-center">
                  <div className="text-2xl font-bold text-warning-600 mb-1">{readingStats.averageReadingSpeed}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Avg WPM</div>
                </Card>
                <Card className="p-4 text-center">
                  <div className="text-2xl font-bold text-orange-600 mb-1">{readingStats.currentStreak}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Day Streak</div>
                </Card>
              </div>

              {/* Reading Activity Chart */}
              <Card className="p-6 mb-8">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Reading Activity</h3>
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
                    { level: 'A1', completed: 20, total: 25, color: 'bg-green-500' },
                    { level: 'A2', completed: 18, total: 25, color: 'bg-blue-500' },
                    { level: 'B1', completed: 15, total: 30, color: 'bg-yellow-500' },
                    { level: 'B2', completed: 12, total: 30, color: 'bg-orange-500' },
                    { level: 'C1', completed: 8, total: 25, color: 'bg-red-500' },
                    { level: 'C2', completed: 3, total: 20, color: 'bg-purple-500' }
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
              {/* Reading Streak */}
              <Card className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Flame className="w-5 h-5 text-orange-500" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Reading Streak</h3>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-orange-600 mb-2">{readingStats.currentStreak}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">days in a row</div>
                  <div className="mt-4">
                    <div className="flex justify-center gap-1">
                      {Array.from({ length: 7 }, (_, i) => (
                        <div
                          key={i}
                          className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold",
                            i < readingStats.currentStreak ? "bg-orange-500 text-white" : "bg-gray-200 text-gray-500"
                          )}
                        >
                          {i < readingStats.currentStreak ? '✓' : ''}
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
                    { level: 'A1', words: 245, mastered: 220 },
                    { level: 'A2', words: 380, mastered: 310 },
                    { level: 'B1', words: 520, mastered: 380 },
                    { level: 'B2', words: 680, mastered: 420 }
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

              {/* Reading Goals */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Reading Goals</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Daily Goal</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">30 min</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Weekly Goal</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">5 articles</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Monthly Goal</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">20 articles</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Speed Reading View */}
        {currentView === 'speed' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Speed Reading Exercise */}
            <div className="lg:col-span-2">
              <Card className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Speed Reading Training</h2>
                
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">RSVP Method</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Rapid Serial Visual Presentation</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setIsReading(!isReading)}
                        className={cn(
                          "w-12 h-12 rounded-full flex items-center justify-center transition-colors",
                          isReading 
                            ? "bg-red-500 hover:bg-red-600 text-white" 
                            : "bg-primary-500 hover:bg-primary-600 text-white"
                        )}
                      >
                        {isReading ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                      </button>
                    </div>
                  </div>
                  
                  {/* Speed Display */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="text-2xl font-bold text-primary-600">{speedReadingData.currentSpeed}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Current WPM</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="text-2xl font-bold text-success-600">{speedReadingData.targetSpeed}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Target WPM</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="text-2xl font-bold text-warning-600">{speedReadingData.accuracy}%</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Accuracy</div>
                    </div>
                  </div>
                  
                  {/* RSVP Display */}
                  <div className="bg-gray-900 dark:bg-black rounded-lg p-8 h-32 flex items-center justify-center mb-6">
                    <div className="text-white text-2xl font-mono">
                      {isReading ? 'READING' : 'Click to start'}
                    </div>
                  </div>
                  
                  {/* Speed Control */}
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-900 dark:text-white mb-2">Reading Speed (WPM)</label>
                      <input
                        type="range"
                        min="100"
                        max="500"
                        value={speedReadingData.targetSpeed}
                        onChange={(e) => setSpeedReadingData(prev => ({ ...prev, targetSpeed: parseInt(e.target.value) }))}
                        className="w-full"
                      />
                      <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400">
                        <span>100 WPM</span>
                        <span>{speedReadingData.targetSpeed} WPM</span>
                        <span>500 WPM</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Speed Reading Tips */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Speed Reading Tips</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <p className="text-sm text-blue-800 dark:text-blue-200">
                      Focus on groups of words rather than individual letters
                    </p>
                  </div>
                  <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <p className="text-sm text-green-800 dark:text-green-200">
                      Avoid subvocalization (saying words in your head)
                    </p>
                  </div>
                  <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <p className="text-sm text-purple-800 dark:text-purple-200">
                      Use peripheral vision to see multiple words at once
                    </p>
                  </div>
                  <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                    <p className="text-sm text-orange-800 dark:text-orange-200">
                      Practice regularly to improve your reading speed
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Progress Stats */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Your Progress</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Best Speed</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{speedReadingData.bestSpeed} WPM</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Sessions Completed</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">15</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Time Practiced</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">2.5 hours</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Avg Improvement</span>
                    <span className="text-sm font-medium text-success-600">+45 WPM</span>
                  </div>
                </div>
              </Card>

              {/* Training Exercises */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Training Exercises</h3>
                <div className="space-y-2">
                  {[
                    { name: 'Word Chunking', difficulty: 'Easy', duration: '5 min' },
                    { name: 'Peripheral Vision', difficulty: 'Medium', duration: '10 min' },
                    { name: 'Comprehension Speed', difficulty: 'Hard', duration: '15 min' },
                    { name: 'Technical Reading', difficulty: 'Expert', duration: '20 min' }
                  ].map((exercise, index) => (
                    <div key={index} className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">{exercise.name}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{exercise.duration}</div>
                        </div>
                        <span className={cn(
                          "px-2 py-1 rounded-full text-xs font-medium",
                          exercise.difficulty === 'Easy' ? "bg-green-100 text-green-700" :
                          exercise.difficulty === 'Medium' ? "bg-yellow-100 text-yellow-700" :
                          exercise.difficulty === 'Hard' ? "bg-orange-100 text-orange-700" :
                          "bg-red-100 text-red-700"
                        )}>
                          {exercise.difficulty}
                        </span>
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

export default Reading;
