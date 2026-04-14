import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  Star,
  Calendar,
  Clock,
  Video,
  Mic,
  Award,
  BookOpen,
  Target,
  Globe,
  Languages,
  DollarSign,
  Filter,
  Search,
  ChevronRight,
  Play,
  MessageSquare,
  Heart,
  Share2,
  MapPin,
  Mail,
  Phone,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  UserPlus,
  Calendar as CalendarIcon,
  CreditCard,
  Shield,
  Zap,
  Crown,
  Trophy,
  GraduationCap,
  Briefcase,
  Headphones,
  PenTool
} from 'lucide-react';
import { cn } from '../../utils/cn';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { ProgressBar, CircularProgress } from '../../components/ui/Progress';

const TeachersPlatform = () => {
  const [activeTab, setActiveTab] = useState('browse');
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLevel, setFilterLevel] = useState('all');
  const [filterSubject, setFilterSubject] = useState('all');
  const [sortBy, setSortBy] = useState('rating');

  // Sample teachers data
  const [teachers, setTeachers] = useState([
    {
      id: 1,
      name: 'Sarah Johnson',
      avatar: '/api/avatar/sarah',
      title: 'Certified ESL Teacher',
      bio: '10+ years of experience teaching English to students from over 30 countries. Specialized in Business English and IELTS preparation.',
      rating: 4.9,
      reviews: 234,
      students: 1250,
      lessons: 3420,
      hourlyRate: 45,
      currency: 'USD',
      languages: ['English', 'Spanish', 'French'],
      specialties: ['Business English', 'IELTS', 'Conversation', 'Grammar'],
      level: ['B1', 'B2', 'C1', 'C2'],
      education: 'MA TESOL, University of Cambridge',
      certification: 'CELTA, TESOL',
      experience: 10,
      location: 'London, UK',
      timezone: 'GMT',
      availability: {
        monday: ['09:00', '10:00', '14:00', '15:00', '16:00', '17:00', '18:00'],
        tuesday: ['09:00', '10:00', '14:00', '15:00', '16:00', '17:00', '18:00'],
        wednesday: ['09:00', '10:00', '14:00', '15:00', '16:00', '17:00', '18:00'],
        thursday: ['09:00', '10:00', '14:00', '15:00', '16:00', '17:00', '18:00'],
        friday: ['09:00', '10:00', '14:00', '15:00', '16:00', '17:00', '18:00'],
        saturday: ['10:00', '11:00', '14:00', '15:00'],
        sunday: ['10:00', '11:00', '14:00', '15:00']
      },
      responseTime: 'within 2 hours',
      trialLesson: true,
      trialDuration: 30,
      isPremium: true,
      isOnline: true,
      lastActive: '5 min ago'
    },
    {
      id: 2,
      name: 'Michael Chen',
      avatar: '/api/avatar/michael',
      title: 'IELTS Expert & Speaking Coach',
      bio: 'Former IELTS examiner with 8 years of experience. Helped 500+ students achieve their target scores.',
      rating: 4.8,
      reviews: 189,
      students: 890,
      lessons: 2560,
      hourlyRate: 55,
      currency: 'USD',
      languages: ['English', 'Mandarin', 'Cantonese'],
      specialties: ['IELTS', 'Speaking', 'Pronunciation', 'Writing'],
      level: ['B1', 'B2', 'C1', 'C2'],
      education: 'MA Applied Linguistics, University of Hong Kong',
      certification: 'IELTS Examiner Certification',
      experience: 8,
      location: 'Hong Kong',
      timezone: 'HKT',
      availability: {
        monday: ['10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'],
        tuesday: ['10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'],
        wednesday: ['10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'],
        thursday: ['10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'],
        friday: ['10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'],
        saturday: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
        sunday: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00']
      },
      responseTime: 'within 1 hour',
      trialLesson: true,
      trialDuration: 25,
      isPremium: true,
      isOnline: true,
      lastActive: '2 min ago'
    },
    {
      id: 3,
      name: 'Emma Wilson',
      avatar: '/api/avatar/emma',
      title: 'Conversation & Pronunciation Specialist',
      bio: 'Native speaker with focus on fluency and natural conversation. Fun, engaging lessons for all levels.',
      rating: 4.7,
      reviews: 156,
      students: 670,
      lessons: 1890,
      hourlyRate: 35,
      currency: 'USD',
      languages: ['English', 'German'],
      specialties: ['Conversation', 'Pronunciation', 'Vocabulary', 'Accent Training'],
      level: ['A1', 'A2', 'B1', 'B2'],
      education: 'BA English Literature, University of Manchester',
      certification: 'TEFL, TESOL',
      experience: 6,
      location: 'Manchester, UK',
      timezone: 'GMT',
      availability: {
        monday: ['14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'],
        tuesday: ['14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'],
        wednesday: ['14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'],
        thursday: ['14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'],
        friday: ['14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'],
        saturday: ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'],
        sunday: ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00']
      },
      responseTime: 'within 3 hours',
      trialLesson: true,
      trialDuration: 20,
      isPremium: false,
      isOnline: false,
      lastActive: '1 hour ago'
    }
  ]);

  const [myLessons, setMyLessons] = useState([
    {
      id: 1,
      teacher: teachers[0],
      date: '2024-01-30',
      time: '15:00',
      duration: 60,
      status: 'upcoming',
      type: 'regular',
      topic: 'Business English - Email Writing',
      notes: 'Focus on formal email structure and vocabulary',
      meetingLink: 'https://zoom.us/j/123456789',
      price: 45
    },
    {
      id: 2,
      teacher: teachers[1],
      date: '2024-01-28',
      time: '14:00',
      duration: 60,
      status: 'completed',
      type: 'trial',
      topic: 'IELTS Speaking Practice',
      notes: 'Introduction and assessment',
      meetingLink: 'https://zoom.us/j/987654321',
      price: 0
    },
    {
      id: 3,
      teacher: teachers[2],
      date: '2024-01-25',
      time: '16:00',
      duration: 60,
      status: 'completed',
      type: 'regular',
      topic: 'Conversation Practice',
      notes: 'Discussed travel experiences',
      meetingLink: 'https://zoom.us/j/456789123',
      price: 35
    }
  ]);

  const specialties = [
    'Business English',
    'IELTS',
    'Conversation',
    'Grammar',
    'Speaking',
    'Writing',
    'Pronunciation',
    'Vocabulary',
    'Reading',
    'Listening',
    'TOEFL',
    'Accent Training'
  ];

  const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  const timeSlots = [
    '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', 
    '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'
  ];

  useEffect(() => {
    // Filter teachers based on search and filters
    let filtered = [...teachers];
    
    if (searchTerm) {
      filtered = filtered.filter(teacher =>
        teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.bio.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.specialties.some(spec => spec.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    if (filterLevel !== 'all') {
      filtered = filtered.filter(teacher => teacher.level.includes(filterLevel));
    }
    
    if (filterSubject !== 'all') {
      filtered = filtered.filter(teacher => teacher.specialties.includes(filterSubject));
    }
    
    // Sort teachers
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'price_low':
          return a.hourlyRate - b.hourlyRate;
        case 'price_high':
          return b.hourlyRate - a.hourlyRate;
        case 'experience':
          return b.experience - a.experience;
        case 'students':
          return b.students - a.students;
        default:
          return 0;
      }
    });
    
    // setFilteredTeachers(filtered);
  }, [searchTerm, filterLevel, filterSubject, sortBy, teachers]);

  const openBookingModal = (teacher) => {
    setSelectedTeacher(teacher);
    setShowBookingModal(true);
    setSelectedTimeSlot(null);
  };

  const bookLesson = () => {
    if (selectedTeacher && selectedTimeSlot) {
      const newLesson = {
        id: myLessons.length + 1,
        teacher: selectedTeacher,
        date: selectedTimeSlot.date,
        time: selectedTimeSlot.time,
        duration: 60,
        status: 'upcoming',
        type: 'trial',
        topic: 'Trial Lesson',
        notes: '',
        meetingLink: '',
        price: selectedTeacher.trialLesson ? 0 : selectedTeacher.hourlyRate
      };
      
      setMyLessons(prev => [newLesson, ...prev]);
      setShowBookingModal(false);
      setSelectedTeacher(null);
      setSelectedTimeSlot(null);
    }
  };

  const getRatingColor = (rating) => {
    if (rating >= 4.8) return 'text-green-600';
    if (rating >= 4.5) return 'text-yellow-600';
    return 'text-gray-600';
  };

  const formatCurrency = (amount, currency) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency
    }).format(amount);
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Teachers Platform</h1>
        <p className="text-gray-600">
          Learn from certified English teachers with personalized 1-on-1 lessons
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200 mb-8">
        <nav className="flex space-x-8">
          {[
            { id: 'browse', label: 'Browse Teachers', icon: Users },
            { id: 'my-lessons', label: 'My Lessons', icon: Calendar },
            { id: 'ai-teachers', label: 'AI Teachers', icon: Zap }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center space-x-2 py-4 border-b-2 transition-colors",
                  activeTab === tab.id
                    ? "border-primary-500 text-primary-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                )}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Browse Teachers Tab */}
      {activeTab === 'browse' && (
        <div>
          {/* Filters */}
          <Card className="p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search teachers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              {/* Level Filter */}
              <select
                value={filterLevel}
                onChange={(e) => setFilterLevel(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">All Levels</option>
                {levels.map(level => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>

              {/* Subject Filter */}
              <select
                value={filterSubject}
                onChange={(e) => setFilterSubject(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">All Subjects</option>
                {specialties.map(specialty => (
                  <option key={specialty} value={specialty}>{specialty}</option>
                ))}
              </select>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="rating">Highest Rated</option>
                <option value="price_low">Lowest Price</option>
                <option value="price_high">Highest Price</option>
                <option value="experience">Most Experience</option>
                <option value="students">Most Students</option>
              </select>
            </div>
          </Card>

          {/* Teachers Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teachers.map((teacher) => (
              <motion.div
                key={teacher.id}
                whileHover={{ y: -4 }}
                className="cursor-pointer"
              >
                <Card className="h-full p-6 hover:shadow-lg transition-shadow">
                  {/* Teacher Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <Avatar src={teacher.avatar} alt={teacher.name} size="lg" />
                        {teacher.isOnline && (
                          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                        )}
                        {teacher.isPremium && (
                          <div className="absolute -top-1 -right-1">
                            <Crown className="w-4 h-4 text-yellow-500" />
                          </div>
                        )}
                      </div>
                      
                      <div>
                        <h3 className="font-semibold text-gray-900">{teacher.name}</h3>
                        <p className="text-sm text-gray-600">{teacher.title}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <div className="flex items-center">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span className={cn("text-sm font-medium", getRatingColor(teacher.rating))}>
                              {teacher.rating}
                            </span>
                          </div>
                          <span className="text-sm text-gray-500">({teacher.reviews} reviews)</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-900">
                        {formatCurrency(teacher.hourlyRate, teacher.currency)}
                      </div>
                      <div className="text-sm text-gray-500">per hour</div>
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">{teacher.bio}</p>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 mb-4 text-center">
                    <div>
                      <div className="text-lg font-semibold text-gray-900">{teacher.students}</div>
                      <div className="text-xs text-gray-500">Students</div>
                    </div>
                    <div>
                      <div className="text-lg font-semibold text-gray-900">{teacher.lessons}</div>
                      <div className="text-xs text-gray-500">Lessons</div>
                    </div>
                    <div>
                      <div className="text-lg font-semibold text-gray-900">{teacher.experience}</div>
                      <div className="text-xs text-gray-500">Years Exp.</div>
                    </div>
                  </div>

                  {/* Specialties */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1">
                      {teacher.specialties.slice(0, 3).map((specialty, index) => (
                        <Badge key={index} variant="outline" size="sm">
                          {specialty}
                        </Badge>
                      ))}
                      {teacher.specialties.length > 3 && (
                        <Badge variant="outline" size="sm">
                          +{teacher.specialties.length - 3}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Languages */}
                  <div className="flex items-center space-x-2 mb-4">
                    <Languages className="w-4 h-4 text-gray-400" />
                    <div className="flex flex-wrap gap-1">
                      {teacher.languages.map((lang, index) => (
                        <span key={index} className="text-sm text-gray-600">{lang}</span>
                      ))}
                    </div>
                  </div>

                  {/* Availability */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>{teacher.location}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{teacher.timezone}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-2">
                    <Button
                      onClick={() => openBookingModal(teacher)}
                      className="flex-1"
                    >
                      Book Lesson
                    </Button>
                    <Button variant="outline" size="sm">
                      <MessageSquare className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Heart className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Trial Lesson Info */}
                  {teacher.trialLesson && (
                    <div className="mt-4 p-3 bg-green-50 rounded-lg">
                      <div className="flex items-center space-x-2 text-green-700">
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-sm font-medium">
                          Free {teacher.trialDuration}-minute trial lesson
                        </span>
                      </div>
                    </div>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* My Lessons Tab */}
      {activeTab === 'my-lessons' && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-gray-900">My Lessons</h2>
            <Button>
              <CalendarIcon className="w-4 h-4 mr-2" />
              Schedule New Lesson
            </Button>
          </div>

          <div className="space-y-4">
            {myLessons.map((lesson) => (
              <Card key={lesson.id} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <Avatar src={lesson.teacher.avatar} alt={lesson.teacher.name} />
                    
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="font-semibold text-gray-900">{lesson.topic}</h3>
                        <Badge variant={lesson.status === 'upcoming' ? 'primary' : lesson.status === 'completed' ? 'success' : 'warning'}>
                          {lesson.status}
                        </Badge>
                        <Badge variant="outline" size="sm">
                          {lesson.type === 'trial' ? 'Trial' : 'Regular'}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{lesson.date}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{lesson.time}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Video className="w-4 h-4" />
                          <span>{lesson.duration} min</span>
                        </div>
                      </div>
                      
                      <p className="text-gray-600 text-sm mb-2">{lesson.notes}</p>
                      
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-500">with {lesson.teacher.name}</span>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                          <span className="text-sm">{lesson.teacher.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-lg font-semibold text-gray-900 mb-2">
                      {lesson.price === 0 ? 'Free' : formatCurrency(lesson.price, lesson.teacher.currency)}
                    </div>
                    
                    <div className="space-y-2">
                      {lesson.status === 'upcoming' && (
                        <Button size="sm" className="w-full">
                          <Video className="w-4 h-4 mr-2" />
                          Join Lesson
                        </Button>
                      )}
                      
                      {lesson.status === 'completed' && (
                        <div className="space-y-2">
                          <Button variant="outline" size="sm" className="w-full">
                            <MessageSquare className="w-4 h-4 mr-2" />
                            Leave Review
                          </Button>
                          <Button variant="outline" size="sm" className="w-full">
                            <CalendarIcon className="w-4 h-4 mr-2" />
                            Book Again
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* AI Teachers Tab */}
      {activeTab === 'ai-teachers' && (
        <div>
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">AI Teachers</h2>
            <p className="text-gray-600">
              Available 24/7 for personalized learning sessions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: 'Emma - Conversation Expert',
                avatar: '/api/avatar/emma-ai',
                description: 'Perfect for daily conversation practice and fluency building',
                specialties: ['Conversation', 'Fluency', 'Vocabulary'],
                available: '24/7',
                rating: 4.8,
                price: 0,
                level: ['A1', 'A2', 'B1', 'B2']
              },
              {
                name: 'Michael - Grammar Master',
                avatar: '/api/avatar/michael-ai',
                description: 'Expert in grammar rules and writing improvement',
                specialties: ['Grammar', 'Writing', 'Proofreading'],
                available: '24/7',
                rating: 4.9,
                price: 0,
                level: ['A2', 'B1', 'B2', 'C1']
              },
              {
                name: 'Sarah - Business English',
                avatar: '/api/avatar/sarah-ai',
                description: 'Specialized in business communication and professional English',
                specialties: ['Business', 'Email', 'Presentations'],
                available: '24/7',
                rating: 4.7,
                price: 0,
                level: ['B1', 'B2', 'C1', 'C2']
              }
            ].map((aiTeacher, index) => (
              <motion.div
                key={aiTeacher.name}
                whileHover={{ y: -4 }}
                className="cursor-pointer"
              >
                <Card className="h-full p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <Avatar src={aiTeacher.avatar} alt={aiTeacher.name} size="lg" />
                        <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                          <Zap className="w-3 h-3 text-white" />
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="font-semibold text-gray-900">{aiTeacher.name}</h3>
                        <div className="flex items-center space-x-2">
                          <div className="flex items-center">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span className="text-sm">{aiTeacher.rating}</span>
                          </div>
                          <Badge variant="success" size="sm">AI</Badge>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600">Free</div>
                      <div className="text-sm text-gray-500">Always available</div>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-4">{aiTeacher.description}</p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {aiTeacher.specialties.map((specialty, index) => (
                      <Badge key={index} variant="outline" size="sm">
                        {specialty}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{aiTeacher.available}</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {aiTeacher.level.map((level, index) => (
                        <Badge key={index} variant="outline" size="sm">
                          {level}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button className="w-full">
                    <Play className="w-4 h-4 mr-2" />
                    Start Session
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Booking Modal */}
      <AnimatePresence>
        {showBookingModal && selectedTeacher && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            onClick={() => setShowBookingModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-xl p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Book Lesson</h2>
                <button
                  onClick={() => setShowBookingModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex items-start space-x-4 mb-6">
                <Avatar src={selectedTeacher.avatar} alt={selectedTeacher.name} size="lg" />
                <div>
                  <h3 className="font-semibold text-gray-900">{selectedTeacher.name}</h3>
                  <p className="text-gray-600">{selectedTeacher.title}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="text-sm">{selectedTeacher.rating}</span>
                    <span className="text-sm text-gray-500">({selectedTeacher.reviews} reviews)</span>
                  </div>
                </div>
              </div>

              {selectedTeacher.trialLesson && (
                <div className="mb-6 p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-2 text-green-700">
                    <CheckCircle className="w-5 h-5" />
                    <span className="font-medium">Free trial lesson available</span>
                  </div>
                  <p className="text-sm text-green-600 mt-1">
                    {selectedTeacher.trialDuration} minutes - Perfect for getting to know your teacher
                  </p>
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-4">Select Date & Time</h3>
                
                {/* Calendar would go here - simplified for demo */}
                <div className="grid grid-cols-7 gap-2 mb-4">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
                    <div key={day} className="text-center">
                      <div className="text-sm font-medium text-gray-700 mb-2">{day}</div>
                      <div className="space-y-1">
                        {selectedTeacher.availability[Object.keys(selectedTeacher.availability)[index]]?.slice(0, 3).map((time, timeIndex) => (
                          <button
                            key={time}
                            onClick={() => setSelectedTimeSlot({ date: `2024-01-${25 + index}`, time })}
                            className={cn(
                              "w-full px-2 py-1 text-xs border rounded transition-colors",
                              selectedTimeSlot?.time === time && selectedTimeSlot?.date === `2024-01-${25 + index}`
                                ? "border-primary-500 bg-primary-500 text-white"
                                : "border-gray-200 hover:border-gray-300"
                            )}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-2">Lesson Details</h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Duration:</span>
                    <span className="font-medium">60 minutes</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Type:</span>
                    <span className="font-medium">
                      {selectedTeacher.trialLesson && !selectedTimeSlot ? 'Trial Lesson' : 'Regular Lesson'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Price:</span>
                    <span className="font-medium">
                      {selectedTeacher.trialLesson && !selectedTimeSlot 
                        ? 'Free' 
                        : formatCurrency(selectedTeacher.hourlyRate, selectedTeacher.currency)
                      }
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3">
                <Button
                  onClick={bookLesson}
                  disabled={!selectedTimeSlot}
                  className="flex-1"
                >
                  Confirm Booking
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowBookingModal(false)}
                >
                  Cancel
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TeachersPlatform;
