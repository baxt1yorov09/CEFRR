import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  MessageCircle, 
  UserPlus, 
  Search,
  Filter,
  Settings,
  Bell,
  Send,
  Paperclip,
  Image,
  Mic,
  Video,
  Phone,
  MoreHorizontal,
  Heart,
  Share2,
  Bookmark,
  Eye,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Trophy,
  Star,
  Zap,
  Flame,
  Target,
  Award,
  BarChart3,
  Globe,
  User,
  Hash,
  AtSign,
  Smile,
  Code,
  Bold,
  Italic,
  Link,
  Camera,
  MicOff,
  VideoOff,
  PhoneOff,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Plus,
  LogOut,
  Settings as SettingsIcon
} from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { cn } from '../../utils/cn';

const Social = () => {
  const [currentView, setCurrentView] = useState('friends'); // friends, chat, groups, profile
  const [selectedFriend, setSelectedFriend] = useState(null);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [friendRequests, setFriendRequests] = useState([]);
  const [chatMessages, setChatMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [messageInput, setMessageInput] = useState('');
  const [isVideoCall, setIsVideoCall] = useState(false);
  const [isVoiceCall, setIsVoiceCall] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  // Sample friends data
  const [friends] = useState([
    { 
      id: 1, 
      name: 'Sarah Chen', 
      avatar: '👩', 
      level: 'C1', 
      status: 'online',
      lastSeen: null,
      studyStreak: 12,
      totalStudyTime: 450,
      commonInterests: ['vocabulary', 'speaking'],
      friendshipLevel: 'close',
      joinedDate: '2024-01-15'
    },
    { 
      id: 2, 
      name: 'Mike Johnson', 
      avatar: '👨', 
      level: 'B2', 
      status: 'online',
      lastSeen: null,
      studyStreak: 8,
      totalStudyTime: 320,
      commonInterests: ['grammar', 'reading'],
      friendshipLevel: 'close',
      joinedDate: '2024-01-10'
    },
    { 
      id: 3, 
      name: 'Emma Wilson', 
      avatar: '👩', 
      level: 'B1', 
      status: 'away',
      lastSeen: '2 hours ago',
      studyStreak: 15,
      totalStudyTime: 280,
      commonInterests: ['speaking', 'listening'],
      friendshipLevel: 'good',
      joinedDate: '2024-01-08'
    },
    { 
      id: 4, 
      name: 'Alex Brown', 
      avatar: '👨', 
      level: 'B2', 
      status: 'offline',
      lastSeen: '1 day ago',
      studyStreak: 5,
      totalStudyTime: 210,
      commonInterests: ['vocabulary', 'tests'],
      friendshipLevel: 'good',
      joinedDate: '2024-01-05'
    },
    { 
      id: 5, 
      name: 'Lisa Davis', 
      avatar: '👩', 
      level: 'A2', 
      status: 'online',
      lastSeen: null,
      studyStreak: 3,
      totalStudyTime: 180,
      commonInterests: ['reading', 'movies'],
      friendshipLevel: 'new',
      joinedDate: '2024-01-20'
    },
    { 
      id: 6, 
      name: 'Tom Martinez', 
      avatar: '👨', 
      level: 'B1', 
      status: 'offline',
      lastSeen: '3 days ago',
      studyStreak: 2,
      totalStudyTime: 150,
      commonInterests: ['grammar', 'speaking'],
      friendshipLevel: 'new',
      joinedDate: '2024-01-18'
    }
  ]);

  // Sample groups data
  const [groups] = useState([
    { 
      id: 1, 
      name: 'B2 Speaking Practice', 
      description: 'Practice speaking with B2 level learners',
      icon: '🗣️',
      members: 245,
      category: 'speaking',
      level: 'B2',
      isPrivate: false,
      adminId: 1,
      joinedDate: '2024-01-10',
      lastActivity: '2 hours ago',
      unreadMessages: 5
    },
    { 
      id: 2, 
      name: 'Vocabulary Masters', 
      description: 'Share and learn new vocabulary words',
      icon: '📚',
      members: 189,
      category: 'vocabulary',
      level: 'All Levels',
      isPrivate: false,
      adminId: 2,
      joinedDate: '2024-01-08',
      lastActivity: '1 hour ago',
      unreadMessages: 12
    },
    { 
      id: 3, 
      name: 'Grammar Warriors', 
      description: 'Help each other with grammar exercises',
      icon: '📝',
      members: 156,
      category: 'grammar',
      level: 'B1-B2',
      isPrivate: false,
      adminId: 3,
      joinedDate: '2024-01-12',
      lastActivity: '30 minutes ago',
      unreadMessages: 3
    },
    { 
      id: 4, 
      name: 'Movie Club', 
      description: 'Discuss movies and learn English',
      icon: '🎬',
      members: 98,
      category: 'movies',
      level: 'All Levels',
      isPrivate: false,
      adminId: 4,
      joinedDate: '2024-01-15',
      lastActivity: '5 hours ago',
      unreadMessages: 0
    },
    { 
      id: 5, 
      name: 'IELTS Study Group', 
      description: 'Prepare for IELTS together',
      icon: '🎯',
      members: 67,
      category: 'tests',
      level: 'B2-C1',
      isPrivate: false,
      adminId: 5,
      joinedDate: '2024-01-18',
      lastActivity: '15 minutes ago',
      unreadMessages: 8
    },
    { 
      id: 6, 
      name: 'Advanced Learners', 
      description: 'For C1-C2 level students',
      icon: '🎓',
      members: 45,
      category: 'advanced',
      level: 'C1-C2',
      isPrivate: true,
      adminId: 6,
      joinedDate: '2024-01-20',
      lastActivity: '1 hour ago',
      unreadMessages: 2
    }
  ]);

  // Sample chat messages
  const [messages] = useState([
    {
      id: 1,
      senderId: 1,
      senderName: 'Sarah Chen',
      senderAvatar: '👩',
      text: 'Hey! How was your speaking practice today?',
      timestamp: '10:30 AM',
      type: 'text',
      isRead: true
    },
    {
      id: 2,
      senderId: 2,
      senderName: 'You',
      senderAvatar: '👤',
      text: 'It went really well! I practiced with the AI tutor and got great feedback.',
      timestamp: '10:32 AM',
      type: 'text',
      isRead: true
    },
    {
      id: 3,
      senderId: 1,
      senderName: 'Sarah Chen',
      senderAvatar: '👩',
      text: 'That\'s awesome! I\'ve been working on my pronunciation too.',
      timestamp: '10:35 AM',
      type: 'text',
      isRead: true
    },
    {
      id: 4,
      senderId: 1,
      senderName: 'Sarah Chen',
      senderAvatar: '👩',
      text: 'Would you like to practice together tomorrow?',
      timestamp: '10:36 AM',
      type: 'text',
      isRead: false
    }
  ]);

  const [socialStats] = useState({
    totalFriends: 156,
    onlineFriends: 23,
    totalGroups: 12,
    activeGroups: 8,
    totalMessages: 1234,
    unreadMessages: 15,
    studyPartners: 8,
    studySessions: 45
  });

  const getStatusColor = (status) => {
    const colors = {
      'online': 'bg-success-500',
      'away': 'bg-yellow-500',
      'offline': 'bg-gray-400'
    };
    return colors[status] || 'bg-gray-400';
  };

  const getFriendshipColor = (level) => {
    const colors = {
      'close': 'bg-purple-100 text-purple-700',
      'good': 'bg-blue-100 text-blue-700',
      'new': 'bg-green-100 text-green-700'
    };
    return colors[level] || 'bg-gray-100 text-gray-700';
  };

  const getCategoryColor = (category) => {
    const colors = {
      'speaking': 'bg-green-100 text-green-700',
      'vocabulary': 'bg-purple-100 text-purple-700',
      'grammar': 'bg-blue-100 text-blue-700',
      'movies': 'bg-red-100 text-red-700',
      'tests': 'bg-yellow-100 text-yellow-700',
      'advanced': 'bg-indigo-100 text-indigo-700'
    };
    return colors[category] || 'bg-gray-100 text-gray-700';
  };

  const formatTime = (timestamp) => {
    return timestamp;
  };

  const sendMessage = () => {
    if (messageInput.trim()) {
      const newMessage = {
        id: messages.length + 1,
        senderId: 2,
        senderName: 'You',
        senderAvatar: '👤',
        text: messageInput,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'text',
        isRead: false
      };
      setChatMessages(prev => [...prev, newMessage]);
      setMessageInput('');
      
      // Simulate typing indicator
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
      }, 2000);
    }
  };

  const startVideoCall = () => {
    setIsVideoCall(true);
  };

  const startVoiceCall = () => {
    setIsVoiceCall(true);
  };

  const endCall = () => {
    setIsVideoCall(false);
    setIsVoiceCall(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Social Learning</h1>
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <Users className="w-4 h-4" />
                <span>{socialStats.totalFriends} friends</span>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search friends, groups..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 w-64 rounded-lg bg-gray-100 dark:bg-gray-700 border-0 focus:ring-2 focus:ring-primary-500"
                />
              </div>
              
              {/* Notifications */}
              <div className="relative">
                <Button variant="outline">
                  <Bell className="w-4 h-4" />
                </Button>
                {socialStats.unreadMessages > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-white text-xs font-bold flex items-center justify-center">
                    {socialStats.unreadMessages}
                  </span>
                )}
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
              { id: 'friends', label: 'Friends', icon: Users },
              { id: 'chat', label: 'Chat', icon: MessageCircle },
              { id: 'groups', label: 'Groups', icon: Users },
              { id: 'profile', label: 'Profile', icon: User }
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
        {/* Friends View */}
        {currentView === 'friends' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Friends List */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Friends</h2>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <div className="w-2 h-2 bg-success-500 rounded-full" />
                    <span>{socialStats.onlineFriends} online</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <span>{socialStats.totalFriends} total</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                {friends.map((friend) => (
                  <Card key={friend.id} className="p-4 hover:shadow-lg transition-shadow">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center text-2xl">
                            {friend.avatar}
                          </div>
                          <div className={cn("absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white", getStatusColor(friend.status))} />
                        </div>
                        
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">{friend.name}</h3>
                          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                            <span className={cn("px-2 py-1 rounded-full text-xs font-medium", getFriendshipColor(friend.friendshipLevel))}>
                              {friend.friendshipLevel}
                            </span>
                            <span className={cn("px-2 py-1 rounded-full text-xs font-medium", getCategoryColor(friend.commonInterests[0]))}>
                              {friend.level}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                            <Flame className="w-3 h-3 text-orange-500" />
                            <span>{friend.studyStreak} day streak</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">
                          <MessageCircle className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Video className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Phone className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="mt-3 flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center gap-2">
                        <span>Common interests:</span>
                        <div className="flex gap-1">
                          {friend.commonInterests.map((interest, index) => (
                            <span key={index} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-xs">
                              {interest}
                            </span>
                          ))}
                        </div>
                      </div>
                      <span>Joined {friend.joinedDate}</span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Friend Requests */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Friend Requests</h3>
                <div className="space-y-3">
                  {[
                    { name: 'David Lee', avatar: '👨', level: 'B1', mutualFriends: 12 },
                    { name: 'Nancy White', avatar: '👩', level: 'A2', mutualFriends: 8 },
                    { name: 'Robert Kim', avatar: '👨', level: 'C1', mutualFriends: 15 }
                  ].map((request, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-lg">
                          {request.avatar}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">{request.name}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            Level {request.level} • {request.mutualFriends} mutual
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <CheckCircle className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <XCircle className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Study Partners */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Study Partners</h3>
                <div className="space-y-3">
                  {friends.slice(0, 3).map((friend) => (
                    <div key={friend.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-lg">
                          {friend.avatar}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">{friend.name}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            {friend.level} • {friend.studyStreak} day streak
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">
                          <Target className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <MessageCircle className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Social Stats */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Social Stats</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Friends</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{socialStats.totalFriends}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Online Now</span>
                    <span className="text-sm font-medium text-success-600">{socialStats.onlineFriends}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Study Sessions</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{socialStats.studySessions}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Study Partners</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{socialStats.studyPartners}</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Chat View */}
        {currentView === 'chat' && (
          <div className="max-w-6xl mx-auto">
            <Card className="overflow-hidden">
              <div className="flex h-[600px]">
                {/* Chat Sidebar */}
                <div className="w-80 border-r border-gray-200 dark:border-gray-700">
                  <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                    <h3 className="font-semibold text-gray-900 dark:text-white">Conversations</h3>
                  </div>
                  
                  <div className="overflow-y-auto">
                    {friends.map((friend) => (
                      <div 
                        key={friend.id}
                        className="p-4 border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors"
                        onClick={() => setSelectedFriend(friend)}
                      >
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-lg">
                              {friend.avatar}
                            </div>
                            <div className={cn("absolute bottom-0 right-0 w-2 h-2 rounded-full border-2 border-white", getStatusColor(friend.status))} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <span className="font-medium text-gray-900 dark:text-white">{friend.name}</span>
                              <span className="text-xs text-gray-500 dark:text-gray-400">
                                {friend.status === 'online' ? 'Online' : friend.lastSeen}
                              </span>
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400 truncate">
                              Last message preview...
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Chat Area */}
                <div className="flex-1 flex flex-col">
                  {/* Chat Header */}
                  <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-lg">
                          {selectedFriend?.avatar || '👤'}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">
                            {selectedFriend?.name || 'Select a friend'}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            {selectedFriend?.status === 'online' ? 'Online' : selectedFriend?.lastSeen}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">
                          <Phone className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Video className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.map((message) => (
                      <div 
                        key={message.id}
                        className={cn(
                          "flex gap-3",
                          message.senderId === 2 ? "justify-end" : "justify-start"
                        )}
                      >
                        <div className={cn(
                          "w-8 h-8 rounded-full flex items-center justify-center text-lg",
                          message.senderId === 2 ? "bg-primary-500 text-white" : "bg-gray-300"
                        )}>
                          {message.senderAvatar}
                        </div>
                        <div className={cn(
                          "max-w-xs",
                          message.senderId === 2 ? "text-right" : "text-left"
                        )}>
                          <div className={cn(
                            "inline-block px-4 py-2 rounded-lg",
                            message.senderId === 2 
                              ? "bg-primary-500 text-white" 
                              : "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
                          )}>
                            <p className="text-sm">{message.text}</p>
                            <div className={cn(
                              "text-xs mt-1",
                              message.senderId === 2 ? "text-primary-200" : "text-gray-500 dark:text-gray-400"
                            )}>
                              {message.timestamp}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    {isTyping && (
                      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                        </div>
                        <span>{selectedFriend?.name} is typing...</span>
                      </div>
                    )}
                  </div>

                  {/* Message Input */}
                  <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Paperclip className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Image className="w-4 h-4" />
                      </Button>
                      <div className="flex-1 relative">
                        <input
                          type="text"
                          placeholder="Type a message..."
                          value={messageInput}
                          onChange={(e) => setMessageInput(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                          className="w-full px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 border-0 focus:ring-2 focus:ring-primary-500"
                        />
                      </div>
                      <Button variant="outline" size="sm">
                        <Mic className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Smile className="w-4 h-4" />
                      </Button>
                      <Button variant="primary" size="sm" onClick={sendMessage}>
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Groups View */}
        {currentView === 'groups' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Groups List */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Study Groups</h2>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <span>{socialStats.activeGroups} active</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <span>{socialStats.totalGroups} total</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                {groups.map((group) => (
                  <Card key={group.id} className="p-4 hover:shadow-lg transition-shadow">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-2xl">
                          {group.icon}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">{group.name}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{group.description}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <span className={cn("px-2 py-1 rounded-full text-xs font-medium", getCategoryColor(group.category))}>
                              {group.category}
                            </span>
                            <span className={cn("px-2 py-1 rounded-full text-xs font-medium", getCategoryColor(group.level))}>
                              {group.level}
                            </span>
                            {group.isPrivate && (
                              <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                                Private
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-end gap-2">
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            <span>{group.members}</span>
                          </div>
                          <div className="text-xs">
                            Last activity: {group.lastActivity}
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">
                            Join
                          </Button>
                          <Button variant="outline" size="sm">
                            <MessageCircle className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                    
                    {/* Unread Messages Indicator */}
                    {group.unreadMessages > 0 && (
                      <div className="mt-3 flex items-center justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">
                          {group.unreadMessages} unread messages
                        </span>
                        <Button variant="outline" size="sm">
                          View
                        </Button>
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Create Group */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Create Group</h3>
                <Button className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Create New Group
                </Button>
              </Card>

              {/* Group Categories */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Categories</h3>
                <div className="space-y-2">
                  {[
                    { category: 'speaking', count: 3, icon: '🗣️', color: 'bg-green-100' },
                    { category: 'vocabulary', count: 2, icon: '📚', color: 'bg-purple-100' },
                    { category: 'grammar', count: 2, icon: '📝', color: 'bg-blue-100' },
                    { category: 'movies', count: 1, icon: '🎬', color: 'bg-red-100' },
                    { category: 'tests', count: 1, icon: '🎯', color: 'bg-yellow-100' },
                    { category: 'advanced', count: 1, icon: '🎓', color: 'bg-indigo-100' }
                  ].map((cat) => (
                    <div key={cat.category} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                      <div className="text-2xl">{cat.icon}</div>
                      <div className="flex-1">
                        <span className="font-medium text-gray-900 dark:text-white">{cat.category}</span>
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">{cat.count} groups</div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Your Groups */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Your Groups</h3>
                <div className="space-y-3">
                  {groups.slice(0, 3).map((group) => (
                    <div key={group.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{group.icon}</div>
                        <div className="flex-1">
                          <span className="font-medium text-gray-900 dark:text-white">{group.name}</span>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{group.members} members</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {group.unreadMessages > 0 && (
                          <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                            {group.unreadMessages}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Profile View */}
        {currentView === 'profile' && (
          <div className="max-w-4xl mx-auto">
            <Card className="p-8">
              {/* Profile Header */}
              <div className="text-center mb-8">
                <div className="w-24 h-24 rounded-full bg-gray-300 flex items-center justify-center text-4xl mx-auto mb-4">
                  👤
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">John Doe</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">@johndoe</p>
                
                <div className="flex items-center justify-center gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary-600">{socialStats.totalFriends}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Friends</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-success-600">{socialStats.studyPartners}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Study Partners</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-warning-600">{socialStats.studySessions}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Study Sessions</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-center gap-4">
                  <Button variant="outline">
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Profile
                  </Button>
                  <Button variant="outline">
                    <Settings className="w-4 h-4 mr-2" />
                    Settings
                  </Button>
                </div>
              </div>

              {/* Profile Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">About</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Bio</div>
                      <p className="text-gray-900 dark:text-white">
                        Passionate English learner looking to improve my speaking and vocabulary skills. Love meeting new people and practicing together!
                      </p>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Location</div>
                      <p className="text-gray-900 dark:text-white">New York, USA</p>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Joined</div>
                      <p className="text-gray-900 dark:text-white">January 2024</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Learning Progress</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Current Level</div>
                      <p className="text-gray-900 dark:text-white">B1</p>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Study Streak</div>
                      <p className="text-gray-900 dark:text-white">15 days 🔥</p>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Total Study Time</div>
                      <p className="text-gray-900 dark:text-white">345 hours</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  {[
                    { action: 'Completed speaking exercise with Sarah', time: '2 hours ago', icon: '🗣️' },
                    { action: 'Joined "Vocabulary Masters" group', time: '1 day ago', icon: '📚' },
                    { action: 'Started study partnership with Mike', time: '2 days ago', icon: '👥' },
                    { action: 'Achieved 15-day study streak', time: '3 days ago', icon: '🔥' }
                  ].map((activity, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="text-2xl">{activity.icon}</div>
                      <div className="flex-1">
                        <div className="font-medium text-gray-900 dark:text-white">{activity.action}</div>
                        <div className="text-sm text-gray-500">{activity.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default Social;
