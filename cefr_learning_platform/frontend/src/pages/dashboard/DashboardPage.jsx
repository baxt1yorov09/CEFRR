import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { 
  BookOpen, 
  Film, 
  Mic, 
  FileText, 
  TrendingUp, 
  Award, 
  Clock, 
  Target,
  Calendar,
  Users,
  Star,
  Play,
  ArrowRight,
  Flame,
  Coins,
  Trophy,
  BarChart3,
  Activity
} from 'lucide-react';

import { TopNavbar, Sidebar } from '../../components/ui/Navigation';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { ProgressBar, CircularProgress } from '../../components/ui/Progress';
import { Avatar } from '../../components/ui/Avatar';

const Dashboard = () => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('dashboard');
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    level: 'B1',
    coins: 245,
    xp: 1245,
    streak: 15,
    avatar: null,
    status: 'online'
  });

  const [stats, setStats] = useState({
    currentLevel: 'B1',
    coins: 245,
    streak: 15,
    xp: 1245,
    dailyGoalProgress: 60,
    weeklyStudyTime: 180,
    completedLessons: 42,
    testScore: 78
  });

  const [recommendedContent, setRecommendedContent] = useState([
    {
      id: 1,
      type: 'lesson',
      title: 'Advanced Grammar: Conditionals',
      level: 'B1',
      duration: '45 min',
      priority: 'high',
      thumbnail: '/api/placeholder/lesson/1'
    },
    {
      id: 2,
      type: 'movie',
      title: 'The Social Network',
      level: 'B2',
      duration: '120 min',
      priority: 'medium',
      thumbnail: '/api/placeholder/movie/1'
    },
    {
      id: 3,
      type: 'test',
      title: 'IELTS Speaking Practice',
      level: 'B1',
      duration: '30 min',
      priority: 'low',
      thumbnail: '/api/placeholder/test/1'
    }
  ]);

  const [weeklyActivity, setWeeklyActivity] = useState([
    { day: 'Mon', minutes: 45 },
    { day: 'Tue', minutes: 30 },
    { day: 'Wed', minutes: 60 },
    { day: 'Thu', minutes: 25 },
    { day: 'Fri', minutes: 40 },
    { day: 'Sat', minutes: 55 },
    { day: 'Sun', minutes: 35 }
  ]);

  const [skills, setSkills] = useState({
    grammar: 75,
    vocabulary: 82,
    reading: 68,
    writing: 70,
    listening: 65,
    speaking: 58
  });

  const [recentBadges, setRecentBadges] = useState([
    { id: 1, name: 'Week Warrior', icon: Flame, earned: '2 days ago' },
    { id: 2, name: 'Grammar Guru', icon: BookOpen, earned: '1 week ago' },
    { id: 3, name: 'Social Learner', icon: Users, earned: '2 weeks ago' }
  ]);

  const [leaderboard, setLeaderboard] = useState([
    { rank: 1, name: 'Sarah Chen', xp: 2450, level: 'C1', avatar: null },
    { rank: 2, name: 'Mike Johnson', xp: 2180, level: 'B2', avatar: null },
    { rank: 3, name: 'You', xp: 1245, level: 'B1', avatar: null, isCurrentUser: true },
    { rank: 4, name: 'Emma Davis', xp: 1190, level: 'B1', avatar: null },
    { rank: 5, name: 'Alex Kim', xp: 1150, level: 'B1', avatar: null }
  ]);

  const [upcomingEvents, setUpcomingEvents] = useState([
    {
      id: 1,
      type: 'live-class',
      title: 'Business English Workshop',
      time: '2:00 PM',
      teacher: 'Prof. Smith',
      duration: '60 min'
    },
    {
      id: 2,
      type: 'test',
      title: 'Weekly Grammar Quiz',
      time: '4:00 PM',
      duration: '30 min'
    },
    {
      id: 3,
      type: 'speaking',
      title: 'Conversation Practice',
      time: '6:00 PM',
      duration: '45 min'
    }
  ]);

  const [inProgress, setInProgress] = useState([
    {
      id: 1,
      type: 'course',
      title: 'Complete English Course',
      progress: 60,
      totalLessons: 50,
      completedLessons: 30
    },
    {
      id: 2,
      type: 'book',
      title: '1984 by George Orwell',
      progress: 45,
      totalPages: 223,
      currentPage: 102
    },
    {
      id: 3,
      type: 'movie',
      title: 'Friends TV Series',
      progress: 42,
      totalEpisodes: 24,
      currentEpisode: 10
    }
  ]);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'primary';
      default: return 'default';
    }
  };

  const getEventTypeIcon = (type) => {
    switch (type) {
      case 'live-class': return Users;
      case 'test': return FileText;
      case 'speaking': return Mic;
      default: return Calendar;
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
      'listening': '/listening',
      'reading': '/reading',
      'writing': '/writing',
      'tests': '/tests',
      'teachers': '/teachers',
      'books': '/books',
      'vocabulary': '/vocabulary',
      'grammar': '/grammar',
      'translation': '/translation',
      'chatbot': '/chatbot',
      'analytics': '/analytics',
      'certificates': '/certificates',
      'achievements': '/achievements',
      'leaderboard': '/leaderboard',
      'rewards': '/rewards',
      'friends': '/friends',
      'messages': '/messages',
      'groups': '/groups',
      'forums': '/forums',
      'profile': '/profile',
      'settings': '/settings',
      'subscription': '/subscription'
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
          {/* Welcome Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                  Welcome back, {user.name}! 👋
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  {new Date().toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
              
              <div className="flex items-center gap-2">
                <Badge variant="success" icon={<Flame className="w-4 h-4" />}>
                  {stats.streak} day streak
                </Badge>
              </div>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          >
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <Badge variant="primary" size="sm">
                  Level {stats.currentLevel}
                </Badge>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {stats.currentLevel}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Current Level
              </p>
              <ProgressBar value={stats.xp} max={2000} showLabel className="mt-3" />
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                  <Coins className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
                </div>
                <span className="text-green-600 dark:text-green-400 text-sm font-medium">
                  +20 today
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {stats.coins}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                🪙 Total Coins
              </p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
                  <Flame className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                </div>
                <span className="text-green-600 dark:text-green-400 text-sm font-medium">
                  Active
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {stats.streak}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                🔥 Day Streak
              </p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                  <Star className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <span className="text-green-600 dark:text-green-400 text-sm font-medium">
                  Level 12
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {stats.xp}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                ⭐ Total XP
              </p>
            </Card>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-6">
              {/* Daily Goal */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="w-5 h-5" />
                      Daily Goal: 30 minutes
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ProgressBar 
                      value={stats.dailyGoalProgress} 
                      max={100} 
                      showLabel 
                      label="Progress"
                      className="mb-4"
                    />
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded bg-green-500" />
                        <span className="text-sm">✓ Vocabulary Practice</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded bg-green-500" />
                        <span className="text-sm">✓ Speaking Exercise</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded bg-gray-300" />
                        <span className="text-sm">○ Reading Comprehension</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded bg-gray-300" />
                        <span className="text-sm">○ Listening Practice</span>
                      </div>
                    </div>
                    
                    <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <p className="text-sm text-yellow-800 dark:text-yellow-200">
                        🎯 Complete all activities to earn +50 coins!
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Recommended Content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Your Personalized Plan</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recommendedContent.map((content) => (
                        <div key={content.id} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                            {content.type === 'lesson' && <BookOpen className="w-8 h-8 text-gray-500" />}
                            {content.type === 'movie' && <Film className="w-8 h-8 text-gray-500" />}
                            {content.type === 'test' && <FileText className="w-8 h-8 text-gray-500" />}
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-medium text-gray-900 dark:text-gray-100">
                                {content.title}
                              </h4>
                              <Badge variant={getPriorityColor(content.priority)} size="sm">
                                {content.priority}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                              <span>Level {content.level}</span>
                              <span>•</span>
                              <span>{content.duration}</span>
                            </div>
                          </div>
                          
                          <Button size="sm">
                            {content.type === 'movie' ? (
                              <>
                                <Play className="w-4 h-4 mr-1" />
                                Watch
                              </>
                            ) : (
                              <>
                                <ArrowRight className="w-4 h-4 mr-1" />
                                Start
                              </>
                            )}
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Weekly Activity Chart */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5" />
                      Weekly Activity
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-end justify-between h-32">
                        {weeklyActivity.map((day, index) => (
                          <div key={index} className="flex-1 flex flex-col items-center">
                            <div className="w-full max-w-[40px] bg-gray-200 dark:bg-gray-700 rounded-t relative">
                              <div 
                                className="absolute bottom-0 w-full bg-primary-500 rounded-t transition-all duration-500"
                                style={{ height: `${(day.minutes / 60) * 100}%` }}
                              />
                            </div>
                            <span className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                              {day.day}
                            </span>
                          </div>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">
                          Daily goal: 30 min
                        </span>
                        <span className="font-medium text-gray-900 dark:text-gray-100">
                          {stats.weeklyStudyTime} min this week
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Skills Radar */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="w-5 h-5" />
                      Skills Overview
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      {Object.entries(skills).map(([skill, value]) => (
                        <div key={skill} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium capitalize text-gray-700 dark:text-gray-300">
                              {skill}
                            </span>
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              {value}%
                            </span>
                          </div>
                          <ProgressBar value={value} max={100} size="sm" />
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <p className="text-sm text-red-800 dark:text-red-200">
                        💡 Focus on Speaking (58%) - Practice with conversation exercises
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Recent Badges */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Trophy className="w-5 h-5" />
                      Recent Badges
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {recentBadges.map((badge) => {
                        const Icon = badge.icon;
                        return (
                          <div key={badge.id} className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                              <Icon className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                {badge.name}
                              </p>
                              <p className="text-xs text-gray-600 dark:text-gray-400">
                                {badge.earned}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Leaderboard */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="w-5 h-5" />
                      Friends Leaderboard
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {leaderboard.map((user) => (
                        <div 
                          key={user.rank} 
                          className={cn(
                            'flex items-center gap-3 p-2 rounded-lg',
                            user.isCurrentUser && 'bg-primary-50 dark:bg-primary-900/20'
                          )}
                        >
                          <div className={cn(
                            'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold',
                            user.rank === 1 && 'bg-yellow-500 text-white',
                            user.rank === 2 && 'bg-gray-400 text-white',
                            user.rank === 3 && 'bg-orange-600 text-white',
                            user.rank > 3 && 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                          )}>
                            {user.rank}
                          </div>
                          
                          <Avatar
                            src={user.avatar}
                            fallback={user.name.charAt(0)}
                            size="sm"
                          />
                          
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                              {user.name}
                            </p>
                            <p className="text-xs text-gray-600 dark:text-gray-400">
                              Level {user.level} • {user.xp} XP
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Upcoming Events */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="w-5 h-5" />
                      Upcoming Events
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {upcomingEvents.map((event) => {
                        const Icon = getEventTypeIcon(event.type);
                        return (
                          <div key={event.id} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                              <Icon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                            </div>
                            
                            <div className="flex-1">
                              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                {event.title}
                              </p>
                              <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                                <Clock className="w-3 h-3" />
                                <span>{event.time}</span>
                                <span>•</span>
                                <span>{event.duration}</span>
                                {event.teacher && (
                                  <>
                                    <span>•</span>
                                    <span>{event.teacher}</span>
                                  </>
                                )}
                              </div>
                            </div>
                            
                            <Button size="sm" variant="outline">
                              Join
                            </Button>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* In Progress */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>In Progress</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {inProgress.map((item) => (
                        <div key={item.id} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                              {item.title}
                            </span>
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              {item.progress}%
                            </span>
                          </div>
                          <ProgressBar value={item.progress} max={100} size="sm" />
                          <div className="text-xs text-gray-600 dark:text-gray-400">
                            {item.type === 'course' && `${item.completedLessons}/${item.totalLessons} lessons`}
                            {item.type === 'book' && `Page ${item.currentPage}/${item.totalPages}`}
                            {item.type === 'movie' && `Episode ${item.currentEpisode}/${item.totalEpisodes}`}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
