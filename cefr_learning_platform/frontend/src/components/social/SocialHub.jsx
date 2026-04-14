import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  MessageSquare,
  ThumbsUp,
  Share2,
  Bookmark,
  Search,
  Plus,
  Send,
  Paperclip,
  Smile,
  Phone,
  Video,
  MoreVertical,
  UserPlus,
  UserMinus,
  Trophy,
  Target,
  Calendar,
  Globe,
  Lock,
  Hash,
  Bell,
  Settings,
  Filter,
  TrendingUp,
  Clock,
  Eye,
  Heart,
  Star,
  Award,
  Zap,
  CheckCircle,
  X,
  ChevronDown,
  ChevronRight,
  Edit,
  Trash2,
  Flag,
  Pin,
  Archive
} from 'lucide-react';
import { cn } from '../../utils/cn';
import Button from '../ui/Button';
import Card from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Avatar } from '../ui/Avatar';

const SocialHub = () => {
  const [activeTab, setActiveTab] = useState('friends');
  const [searchTerm, setSearchTerm] = useState('');
  const [showNewPostModal, setShowNewPostModal] = useState(false);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messageInput, setMessageInput] = useState('');
  const [showCreateGroupModal, setShowCreateGroupModal] = useState(false);
  const messagesEndRef = useRef(null);

  // Sample data
  const [friends, setFriends] = useState([
    {
      id: 1,
      name: 'Sarah Johnson',
      username: '@sarahj',
      avatar: '/api/avatar/sarah',
      level: 'B2',
      status: 'online',
      bio: 'Learning English for business communication',
      studyStreak: 45,
      xp: 3240,
      isOnline: true,
      lastSeen: null,
      mutualFriends: 12,
      commonInterests: ['Business', 'Technology', 'Travel']
    },
    {
      id: 2,
      name: 'Mike Chen',
      username: '@mikechen',
      avatar: '/api/avatar/mike',
      level: 'B1',
      status: 'studying',
      bio: 'Preparing for IELTS exam',
      studyStreak: 23,
      xp: 2150,
      isOnline: true,
      lastSeen: null,
      mutualFriends: 8,
      commonInterests: ['IELTS', 'Academic', 'Writing']
    },
    {
      id: 3,
      name: 'Emma Wilson',
      username: '@emmaw',
      avatar: '/api/avatar/emma',
      level: 'C1',
      status: 'offline',
      bio: 'English teacher and language enthusiast',
      studyStreak: 120,
      xp: 8900,
      isOnline: false,
      lastSeen: '2 hours ago',
      mutualFriends: 15,
      commonInterests: ['Teaching', 'Grammar', 'Literature']
    }
  ]);

  const [conversations, setConversations] = useState([
    {
      id: 1,
      participant: friends[0],
      lastMessage: 'That sounds great! When should we practice?',
      timestamp: '2 min ago',
      unreadCount: 2,
      isOnline: true,
      typing: false
    },
    {
      id: 2,
      participant: friends[1],
      lastMessage: 'Can you help me with this grammar question?',
      timestamp: '1 hour ago',
      unreadCount: 0,
      isOnline: true,
      typing: true
    },
    {
      id: 3,
      participant: friends[2],
      lastMessage: 'Thanks for the study materials!',
      timestamp: 'Yesterday',
      unreadCount: 0,
      isOnline: false,
      typing: false
    }
  ]);

  const [messages, setMessages] = useState([
    {
      id: 1,
      conversationId: 1,
      sender: 'other',
      content: 'Hey! Are you free for a speaking practice session later?',
      timestamp: '10:30 AM',
      senderName: 'Sarah Johnson'
    },
    {
      id: 2,
      conversationId: 1,
      sender: 'me',
      content: 'Sure! I\'d love to practice. What time works for you?',
      timestamp: '10:32 AM',
      senderName: 'You'
    },
    {
      id: 3,
      conversationId: 1,
      sender: 'other',
      content: 'How about 3 PM? We can focus on business English vocabulary.',
      timestamp: '10:35 AM',
      senderName: 'Sarah Johnson'
    }
  ]);

  const [studyGroups, setStudyGroups] = useState([
    {
      id: 1,
      name: 'IELTS Preparation Squad',
      description: 'Dedicated group for IELTS exam preparation',
      memberCount: 156,
      isPrivate: false,
      category: 'Exam Prep',
      level: 'B1-C2',
      tags: ['IELTS', 'Speaking', 'Writing', 'Reading'],
      lastActivity: '5 min ago',
      unreadCount: 12,
      isAdmin: false,
      joined: true
    },
    {
      id: 2,
      name: 'Business English Masters',
      description: 'Professional communication and business vocabulary',
      memberCount: 89,
      isPrivate: true,
      category: 'Business',
      level: 'B1-C1',
      tags: ['Business', 'Professional', 'Vocabulary'],
      lastActivity: '1 hour ago',
      unreadCount: 3,
      isAdmin: false,
      joined: true
    },
    {
      id: 3,
      name: 'Daily Conversation Club',
      description: 'Practice everyday English conversations',
      memberCount: 234,
      isPrivate: false,
      category: 'Speaking',
      level: 'A2-B2',
      tags: ['Speaking', 'Daily', 'Conversation'],
      lastActivity: '30 min ago',
      unreadCount: 0,
      isAdmin: true,
      joined: true
    }
  ]);

  const [forumPosts, setForumPosts] = useState([
    {
      id: 1,
      title: 'Best resources for learning business English?',
      author: {
        name: 'Alex Thompson',
        avatar: '/api/avatar/alex',
        level: 'B2'
      },
      category: 'Resources',
      tags: ['Business', 'Resources', 'Recommendations'],
      content: 'I\'m looking for good resources to improve my business English. Any recommendations for books, websites, or apps?',
      likes: 24,
      replies: 18,
      views: 156,
      timestamp: '2 hours ago',
      isPinned: false,
      isLiked: false,
      hasBestAnswer: false
    },
    {
      id: 2,
      title: 'Tips for overcoming speaking anxiety',
      author: {
        name: 'Maria Garcia',
        avatar: '/api/avatar/maria',
        level: 'B1'
      },
      category: 'Speaking',
      tags: ['Speaking', 'Anxiety', 'Tips'],
      content: 'I get really nervous when speaking English, especially with native speakers. Does anyone have tips for building confidence?',
      likes: 45,
      replies: 32,
      views: 289,
      timestamp: '5 hours ago',
      isPinned: true,
      isLiked: true,
      hasBestAnswer: true
    },
    {
      id: 3,
      title: 'Study group for C1 level learners',
      author: {
        name: 'David Kim',
        avatar: '/api/avatar/david',
        level: 'C1'
      },
      category: 'Study Groups',
      tags: ['C1', 'Study Group', 'Advanced'],
      content: 'Starting a study group for advanced learners. We\'ll focus on complex grammar, academic writing, and nuanced vocabulary. Interested?',
      likes: 67,
      replies: 41,
      views: 412,
      timestamp: '1 day ago',
      isPinned: false,
      isLiked: false,
      hasBestAnswer: false
    }
  ]);

  const [leaderboard, setLeaderboard] = useState([
    {
      rank: 1,
      user: {
        name: 'Sarah Johnson',
        avatar: '/api/avatar/sarah',
        level: 'B2'
      },
      xp: 5420,
      streak: 67,
      badges: 15,
      weeklyProgress: 89
    },
    {
      rank: 2,
      user: {
        name: 'You',
        avatar: '/api/avatar/me',
        level: 'B1'
      },
      xp: 4890,
      streak: 45,
      badges: 12,
      weeklyProgress: 76
    },
    {
      rank: 3,
      user: {
        name: 'Mike Chen',
        avatar: '/api/avatar/mike',
        level: 'B1'
      },
      xp: 4230,
      streak: 23,
      badges: 10,
      weeklyProgress: 82
    }
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = () => {
    if (messageInput.trim() && selectedConversation) {
      const newMessage = {
        id: messages.length + 1,
        conversationId: selectedConversation.id,
        sender: 'me',
        content: messageInput,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        senderName: 'You'
      };
      
      setMessages(prev => [...prev, newMessage]);
      setMessageInput('');
      
      // Update conversation
      setConversations(prev => prev.map(conv => 
        conv.id === selectedConversation.id
          ? { ...conv, lastMessage: messageInput, timestamp: 'Just now', unreadCount: 0 }
          : conv
      ));
    }
  };

  const likePost = (postId) => {
    setForumPosts(prev => prev.map(post => 
      post.id === postId
        ? { ...post, likes: post.isLiked ? post.likes - 1 : post.likes + 1, isLiked: !post.isLiked }
        : post
    ));
  };

  const joinGroup = (groupId) => {
    setStudyGroups(prev => prev.map(group => 
      group.id === groupId
        ? { ...group, joined: true, memberCount: group.memberCount + 1 }
        : group
    ));
  };

  const leaveGroup = (groupId) => {
    setStudyGroups(prev => prev.map(group => 
      group.id === groupId
        ? { ...group, joined: false, memberCount: group.memberCount - 1 }
        : group
    ));
  };

  const addFriend = (friendId) => {
    setFriends(prev => prev.map(friend => 
      friend.id === friendId
        ? { ...friend, isFriend: true }
        : friend
    ));
  };

  const removeFriend = (friendId) => {
    setFriends(prev => prev.filter(friend => friend.id !== friendId));
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Social Learning Hub</h1>
        <p className="text-gray-600">
          Connect with fellow learners, join study groups, and participate in discussions
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200 mb-8">
        <nav className="flex space-x-8">
          {[
            { id: 'friends', label: 'Friends', icon: Users },
            { id: 'messages', label: 'Messages', icon: MessageSquare },
            { id: 'groups', label: 'Study Groups', icon: Users },
            { id: 'forums', label: 'Forums', icon: MessageSquare },
            { id: 'leaderboard', label: 'Leaderboard', icon: Trophy }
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

      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search friends, groups, or posts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Friends Tab */}
      {activeTab === 'friends' && (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">My Friends</h2>
              <Button>
                <UserPlus className="w-4 h-4 mr-2" />
                Find Friends
              </Button>
            </div>
            
            <div className="space-y-4">
              {friends.map(friend => (
                <Card key={friend.id} className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div className="relative">
                        <Avatar src={friend.avatar} alt={friend.name} size="lg" />
                        <div className={cn(
                          "absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white",
                          friend.isOnline ? "bg-green-500" : "bg-gray-400"
                        )} />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-semibold text-gray-900">{friend.name}</h3>
                          <Badge variant="outline" size="sm">{friend.level}</Badge>
                          {friend.isOnline && (
                            <Badge variant="success" size="sm">Online</Badge>
                          )}
                        </div>
                        
                        <p className="text-gray-600 text-sm mb-2">{friend.bio}</p>
                        
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center space-x-1">
                            <Flame className="w-4 h-4 text-orange-500" />
                            <span>{friend.studyStreak} day streak</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 text-yellow-500" />
                            <span>{friend.xp} XP</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Users className="w-4 h-4 text-blue-500" />
                            <span>{friend.mutualFriends} mutual</span>
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-1 mt-2">
                          {friend.commonInterests.map((interest, index) => (
                            <Badge key={index} variant="outline" size="sm">
                              {interest}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <MessageSquare className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <UserMinus className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
          
          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Friend Suggestions</h3>
              <div className="space-y-3">
                {[
                  { name: 'John Doe', level: 'B1', mutualFriends: 8 },
                  { name: 'Jane Smith', level: 'B2', mutualFriends: 5 },
                  { name: 'Tom Wilson', level: 'A2', mutualFriends: 12 }
                ].map((suggestion, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Avatar src={`/api/avatar/user${index}`} alt={suggestion.name} />
                      <div>
                        <div className="font-medium text-gray-900">{suggestion.name}</div>
                        <div className="text-xs text-gray-500">{suggestion.mutualFriends} mutual friends</div>
                      </div>
                    </div>
                    <Button size="sm" onClick={() => addFriend(index + 10)}>
                      <UserPlus className="w-3 h-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </Card>
            
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Friend Activity</h3>
              <div className="space-y-3">
                {[
                  { user: 'Sarah', action: 'completed B2 level test', time: '2 hours ago' },
                  { user: 'Mike', action: 'joined Business English group', time: '4 hours ago' },
                  { user: 'Emma', action: 'achieved 30-day streak', time: '1 day ago' }
                ].map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">
                        <span className="font-medium">{activity.user}</span> {activity.action}
                      </p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Messages Tab */}
      {activeTab === 'messages' && (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <Card className="p-4">
              <h3 className="font-semibold text-gray-900 mb-4">Conversations</h3>
              <div className="space-y-2">
                {conversations.map(conversation => (
                  <div
                    key={conversation.id}
                    onClick={() => setSelectedConversation(conversation)}
                    className={cn(
                      "p-3 rounded-lg cursor-pointer transition-all",
                      selectedConversation?.id === conversation.id
                        ? "bg-primary-50 border border-primary-200"
                        : "hover:bg-gray-50"
                    )}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="relative">
                        <Avatar src={conversation.participant.avatar} alt={conversation.participant.name} />
                        <div className={cn(
                          "absolute bottom-0 right-0 w-2 h-2 rounded-full border-2 border-white",
                          conversation.isOnline ? "bg-green-500" : "bg-gray-400"
                        )} />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-medium text-gray-900 truncate">
                            {conversation.participant.name}
                          </h4>
                          <span className="text-xs text-gray-500">{conversation.timestamp}</span>
                        </div>
                        
                        <p className="text-sm text-gray-600 truncate">
                          {conversation.typing ? (
                            <span className="text-primary-600 italic">Typing...</span>
                          ) : (
                            conversation.lastMessage
                          )}
                        </p>
                      </div>
                      
                      {conversation.unreadCount > 0 && (
                        <div className="w-5 h-5 bg-primary-500 text-white text-xs rounded-full flex items-center justify-center">
                          {conversation.unreadCount}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
          
          <div className="lg:col-span-2">
            {selectedConversation ? (
              <Card className="h-[600px] flex flex-col">
                {/* Chat Header */}
                <div className="p-4 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Avatar src={selectedConversation.participant.avatar} alt={selectedConversation.participant.name} />
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {selectedConversation.participant.name}
                        </h3>
                        <div className="text-sm text-gray-500">
                          {selectedConversation.isOnline ? 'Online' : `Last seen ${selectedConversation.participant.lastSeen}`}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button variant="ghost" size="sm">
                        <Phone className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Video className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
                
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages
                    .filter(msg => msg.conversationId === selectedConversation.id)
                    .map(message => (
                      <div
                        key={message.id}
                        className={cn(
                          "flex",
                          message.sender === 'me' ? "justify-end" : "justify-start"
                        )}
                      >
                        <div className={cn(
                          "max-w-xs lg:max-w-md",
                          message.sender === 'me' ? "order-2" : "order-1"
                        )}>
                          <div className={cn(
                            "px-4 py-2 rounded-lg",
                            message.sender === 'me'
                              ? "bg-primary-500 text-white"
                              : "bg-gray-100 text-gray-900"
                          )}>
                            <p className="text-sm">{message.content}</p>
                            <p className={cn(
                              "text-xs mt-1",
                              message.sender === 'me' ? "text-primary-100" : "text-gray-500"
                            )}>
                              {message.timestamp}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  <div ref={messagesEndRef} />
                </div>
                
                {/* Message Input */}
                <div className="p-4 border-t border-gray-200">
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                      <Paperclip className="w-4 h-4" />
                    </Button>
                    <input
                      type="text"
                      placeholder="Type a message..."
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                    <Button variant="ghost" size="sm">
                      <Smile className="w-4 h-4" />
                    </Button>
                    <Button onClick={sendMessage} disabled={!messageInput.trim()}>
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ) : (
              <Card className="h-[600px] flex items-center justify-center">
                <div className="text-center">
                  <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a conversation</h3>
                  <p className="text-gray-600">Choose a conversation from the list to start messaging</p>
                </div>
              </Card>
            )}
          </div>
        </div>
      )}

      {/* Study Groups Tab */}
      {activeTab === 'groups' && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Study Groups</h2>
            <div className="flex space-x-2">
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
              <Button onClick={() => setShowCreateGroupModal(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Create Group
              </Button>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {studyGroups.map(group => (
              <Card key={group.id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{group.name}</h3>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <Users className="w-3 h-3" />
                        <span>{group.memberCount} members</span>
                        {group.isPrivate && <Lock className="w-3 h-3" />}
                      </div>
                    </div>
                  </div>
                  
                  <Badge variant="outline">{group.category}</Badge>
                </div>
                
                <p className="text-gray-600 text-sm mb-4">{group.description}</p>
                
                <div className="flex flex-wrap gap-1 mb-4">
                  {group.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" size="sm">
                      #{tag}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500">
                    Last activity {group.lastActivity}
                  </div>
                  
                  {group.joined ? (
                    <Button variant="outline" size="sm">
                      View Group
                    </Button>
                  ) : (
                    <Button size="sm" onClick={() => joinGroup(group.id)}>
                      Join Group
                    </Button>
                  )}
                </div>
                
                {group.unreadCount > 0 && (
                  <div className="mt-3 flex items-center justify-center">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="ml-2 text-sm text-red-600">{group.unreadCount} new messages</span>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Forums Tab */}
      {activeTab === 'forums' && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Discussion Forums</h2>
            <Button onClick={() => setShowNewPostModal(true)}>
              <Plus className="w-4 h-4 mr-2" />
              New Post
            </Button>
          </div>
          
          <div className="space-y-4">
            {forumPosts.map(post => (
              <Card key={post.id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4">
                    <Avatar src={post.author.avatar} alt={post.author.name} />
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{post.title}</h3>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <span>{post.author.name}</span>
                        <span>•</span>
                        <Badge variant="outline" size="sm">{post.author.level}</Badge>
                        <span>•</span>
                        <span>{post.timestamp}</span>
                      </div>
                    </div>
                  </div>
                  
                  {post.isPinned && (
                    <div className="flex items-center text-yellow-600">
                      <Pin className="w-4 h-4" />
                      <span className="text-sm ml-1">Pinned</span>
                    </div>
                  )}
                </div>
                
                <p className="text-gray-700 mb-4">{post.content}</p>
                
                <div className="flex flex-wrap gap-1 mb-4">
                  {post.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" size="sm">
                      #{tag}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => likePost(post.id)}
                      className={cn(
                        "flex items-center space-x-1 text-sm transition-colors",
                        post.isLiked ? "text-red-600" : "text-gray-500 hover:text-red-600"
                      )}
                    >
                      <Heart className={cn("w-4 h-4", post.isLiked && "fill-current")} />
                      <span>{post.likes}</span>
                    </button>
                    
                    <div className="flex items-center space-x-1 text-sm text-gray-500">
                      <MessageSquare className="w-4 h-4" />
                      <span>{post.replies} replies</span>
                    </div>
                    
                    <div className="flex items-center space-x-1 text-sm text-gray-500">
                      <Eye className="w-4 h-4" />
                      <span>{post.views} views</span>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button variant="ghost" size="sm">
                      <Bookmark className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Share2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                
                {post.hasBestAnswer && (
                  <div className="mt-4 p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center text-green-700 text-sm">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Best answer selected
                    </div>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Leaderboard Tab */}
      {activeTab === 'leaderboard' && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Leaderboard</h2>
            <div className="flex space-x-2">
              <Button variant="outline">Weekly</Button>
              <Button variant="outline">Monthly</Button>
              <Button>All Time</Button>
            </div>
          </div>
          
          <Card className="p-6">
            <div className="space-y-4">
              {leaderboard.map(entry => (
                <div
                  key={entry.rank}
                  className={cn(
                    "flex items-center justify-between p-4 rounded-lg",
                    entry.user.name === 'You' ? "bg-primary-50 border border-primary-200" : ""
                  )}
                >
                  <div className="flex items-center space-x-4">
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm",
                      entry.rank === 1 ? "bg-yellow-500 text-white" :
                      entry.rank === 2 ? "bg-gray-400 text-white" :
                      entry.rank === 3 ? "bg-orange-600 text-white" :
                      "bg-gray-200 text-gray-700"
                    )}>
                      {entry.rank}
                    </div>
                    
                    <Avatar src={entry.user.avatar} alt={entry.user.name} />
                    
                    <div>
                      <h3 className="font-semibold text-gray-900">{entry.user.name}</h3>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <Badge variant="outline" size="sm">{entry.user.level}</Badge>
                        <div className="flex items-center space-x-1">
                          <Flame className="w-3 h-3 text-orange-500" />
                          <span>{entry.streak} days</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Award className="w-3 h-3 text-yellow-500" />
                          <span>{entry.badges} badges</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-lg font-bold text-primary-600">{entry.xp.toLocaleString()}</div>
                    <div className="text-sm text-gray-500">XP</div>
                    <div className="text-xs text-green-600 mt-1">
                      {entry.weeklyProgress}% this week
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default SocialHub;
