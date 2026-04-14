import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Search, MessageCircle, Send, Paperclip, Smile, MoreVertical, Phone, Video, Users, Clock, CheckCircle, Check } from 'lucide-react'
import { toast } from 'react-hot-toast'

const MessagesPage = () => {
  const [conversations, setConversations] = useState([])
  const [selectedConversation, setSelectedConversation] = useState(null)
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isTyping, setIsTyping] = useState(false)
  
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    fetchConversations()
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (selectedConversation) {
      fetchMessages(selectedConversation.id)
    }
  }, [selectedConversation])

  const fetchConversations = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockConversations = [
        {
          id: 1,
          participant: {
            id: 1,
            name: 'Emma Wilson',
            avatar: '/images/friends/emma.jpg',
            level: 'B2',
            country: 'Canada',
            isOnline: true,
            lastSeen: '2024-01-15T10:30:00Z'
          },
          lastMessage: {
            content: 'That sounds great! When would you like to practice?',
            timestamp: '2024-01-15T10:30:00Z',
            senderId: 1,
            isRead: false
          },
          unreadCount: 2,
          totalMessages: 45,
          isTyping: false
        },
        {
          id: 2,
          participant: {
            id: 2,
            name: 'Carlos Rodriguez',
            avatar: '/images/friends/carlos.jpg',
            level: 'C1',
            country: 'Spain',
            isOnline: true,
            lastSeen: '2024-01-15T09:15:00Z'
          },
          lastMessage: {
            content: 'Thanks for the study materials!',
            timestamp: '2024-01-14T18:45:00Z',
            senderId: 3, // Current user
            isRead: true
          },
          unreadCount: 0,
          totalMessages: 23,
          isTyping: false
        },
        {
          id: 3,
          participant: {
            id: 3,
            name: 'Yuki Tanaka',
            avatar: '/images/friends/yuki.jpg',
            level: 'B1',
            country: 'Japan',
            isOnline: false,
            lastSeen: '2024-01-14T18:45:00Z'
          },
          lastMessage: {
            content: 'Let me know when you\'re free for conversation practice',
            timestamp: '2024-01-13T14:20:00Z',
            senderId: 3,
            isRead: true
          },
          unreadCount: 0,
          totalMessages: 18,
          isTyping: false
        },
        {
          id: 4,
          participant: {
            id: 4,
            name: 'Study Group: B2 Conversation',
            avatar: '/images/groups/conversation.jpg',
            level: 'B2',
            country: 'Global',
            isOnline: true,
            lastSeen: '2024-01-15T11:00:00Z',
            isGroup: true,
            memberCount: 12
          },
          lastMessage: {
            content: 'Sarah: Don\'t forget tomorrow\'s session at 3 PM',
            timestamp: '2024-01-15T11:00:00Z',
            senderId: 5,
            senderName: 'Sarah',
            isRead: false
          },
          unreadCount: 5,
          totalMessages: 156,
          isTyping: false
        },
        {
          id: 5,
          participant: {
            id: 5,
            name: 'Maria Silva',
            avatar: '/images/friends/maria.jpg',
            level: 'A2',
            country: 'Brazil',
            isOnline: false,
            lastSeen: '2024-01-13T14:20:00Z'
          },
          lastMessage: {
            content: 'Can you help me with pronunciation?',
            timestamp: '2024-01-12T16:30:00Z',
            senderId: 5,
            isRead: true
          },
          unreadCount: 0,
          totalMessages: 8,
          isTyping: true
        }
      ]
      
      setConversations(mockConversations)
      if (mockConversations.length > 0) {
        setSelectedConversation(mockConversations[0])
      }
    } catch (error) {
      toast.error('Failed to load conversations')
    } finally {
      setIsLoading(false)
    }
  }

  const fetchMessages = async (conversationId) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      
      const mockMessages = [
        {
          id: 1,
          conversationId: 1,
          senderId: 3, // Current user
          senderName: 'You',
          content: 'Hi Emma! How are you doing today?',
          timestamp: '2024-01-15T09:00:00Z',
          isRead: true,
          type: 'text'
        },
        {
          id: 2,
          conversationId: 1,
          senderId: 1,
          senderName: 'Emma Wilson',
          content: 'Hi! I\'m doing great, thanks for asking! How about you?',
          timestamp: '2024-01-15T09:05:00Z',
          isRead: true,
          type: 'text'
        },
        {
          id: 3,
          conversationId: 1,
          senderId: 3,
          senderName: 'You',
          content: 'I\'m good too! I was wondering if you\'d like to practice some conversation this week?',
          timestamp: '2024-01-15T10:00:00Z',
          isRead: true,
          type: 'text'
        },
        {
          id: 4,
          conversationId: 1,
          senderId: 1,
          senderName: 'Emma Wilson',
          content: 'That sounds great! When would you like to practice?',
          timestamp: '2024-01-15T10:30:00Z',
          isRead: false,
          type: 'text'
        }
      ]
      
      setMessages(mockMessages.filter(msg => msg.conversationId === conversationId))
    } catch (error) {
      toast.error('Failed to load messages')
    }
  }

  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedConversation) return

    const message = {
      id: messages.length + 1,
      conversationId: selectedConversation.id,
      senderId: 3, // Current user
      senderName: 'You',
      content: newMessage,
      timestamp: new Date().toISOString(),
      isRead: false,
      type: 'text'
    }

    setMessages([...messages, message])
    setNewMessage('')
    
    // Update conversation's last message
    setConversations(prev => prev.map(conv => 
      conv.id === selectedConversation.id
        ? {
            ...conv,
            lastMessage: {
              content: newMessage,
              timestamp: message.timestamp,
              senderId: 3,
              isRead: true
            }
          }
        : conv
    ))

    // Simulate typing indicator and response
    setIsTyping(true)
    setTimeout(() => {
      setIsTyping(false)
      const response = {
        id: messages.length + 2,
        conversationId: selectedConversation.id,
        senderId: selectedConversation.participant.id,
        senderName: selectedConversation.participant.name,
        content: 'Thanks for your message! I\'ll get back to you soon.',
        timestamp: new Date().toISOString(),
        isRead: false,
        type: 'text'
      }
      setMessages(prev => [...prev, response])
    }, 2000)
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const formatTime = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const formatDate = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diff = now - date
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    
    if (days === 0) return 'Today'
    if (days === 1) return 'Yesterday'
    if (days < 7) return `${days}d ago`
    return date.toLocaleDateString()
  }

  const getLevelColor = (level) => {
    const colors = {
      'A1': 'bg-green-100 text-green-800',
      'A2': 'bg-blue-100 text-blue-800',
      'B1': 'bg-yellow-100 text-yellow-800',
      'B2': 'bg-orange-100 text-orange-800',
      'C1': 'bg-red-100 text-red-800',
      'C2': 'bg-purple-100 text-purple-800'
    }
    return colors[level] || 'bg-gray-100 text-gray-800'
  }

  const filteredConversations = conversations.filter(conv =>
    conv.participant.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm h-[600px]">
          <div className="flex h-full">
            {/* Conversations List */}
            <div className="w-80 border-r border-gray-200 flex flex-col">
              {/* Header */}
              <div className="p-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 mb-3">Messages</h2>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search conversations..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
                </div>
              </div>

              {/* Conversations */}
              <div className="flex-1 overflow-y-auto">
                {filteredConversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    onClick={() => setSelectedConversation(conversation)}
                    className={`flex items-center space-x-3 p-4 hover:bg-gray-50 cursor-pointer border-b border-gray-100 ${
                      selectedConversation?.id === conversation.id ? 'bg-blue-50' : ''
                    }`}
                  >
                    <div className="relative">
                      <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                        {conversation.participant.isGroup ? (
                          <Users className="w-6 h-6 text-gray-400" />
                        ) : (
                          <Users className="w-6 h-6 text-gray-400" />
                        )}
                      </div>
                      {conversation.participant.isOnline && !conversation.participant.isGroup && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-medium text-gray-900 truncate">
                          {conversation.participant.name}
                        </h3>
                        <span className="text-xs text-gray-500">
                          {formatDate(conversation.lastMessage.timestamp)}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-600 truncate">
                          {conversation.participant.isGroup && conversation.lastMessage.senderName && (
                            <span className="font-medium">{conversation.lastMessage.senderName}: </span>
                          )}
                          {conversation.lastMessage.content}
                        </p>
                        {conversation.unreadCount > 0 && (
                          <span className="bg-blue-600 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                            {conversation.unreadCount}
                          </span>
                        )}
                      </div>
                      
                      {conversation.isTyping && (
                        <p className="text-xs text-blue-600 mt-1">typing...</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chat Area */}
            {selectedConversation ? (
              <div className="flex-1 flex flex-col">
                {/* Chat Header */}
                <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        {selectedConversation.participant.isGroup ? (
                          <Users className="w-5 h-5 text-gray-400" />
                        ) : (
                          <Users className="w-5 h-5 text-gray-400" />
                        )}
                      </div>
                      {selectedConversation.participant.isOnline && !selectedConversation.participant.isGroup && (
                        <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white"></div>
                      )}
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">
                        {selectedConversation.participant.name}
                      </h3>
                      <div className="flex items-center space-x-2 text-xs text-gray-500">
                        {!selectedConversation.participant.isGroup && (
                          <>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getLevelColor(selectedConversation.participant.level)}`}>
                              {selectedConversation.participant.level}
                            </span>
                            <span>{selectedConversation.participant.country}</span>
                            {selectedConversation.participant.isOnline ? (
                              <span className="text-green-600">Online</span>
                            ) : (
                              <span>Last seen {formatDate(selectedConversation.participant.lastSeen)}</span>
                            )}
                          </>
                        )}
                        {selectedConversation.participant.isGroup && (
                          <span>{selectedConversation.participant.memberCount} members</span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button className="p-2 text-gray-600 hover:text-gray-900">
                      <Phone className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-gray-600 hover:text-gray-900">
                      <Video className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-gray-600 hover:text-gray-900">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.senderId === 3 ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-xs lg:max-w-md ${
                        message.senderId === 3 ? 'order-2' : 'order-1'
                      }`}>
                        <div
                          className={`px-4 py-2 rounded-lg ${
                            message.senderId === 3
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 text-gray-900'
                          }`}
                        >
                          <p className="text-sm">{message.content}</p>
                        </div>
                        <div className={`flex items-center mt-1 text-xs text-gray-500 ${
                          message.senderId === 3 ? 'justify-end' : 'justify-start'
                        }`}>
                          <span>{formatTime(message.timestamp)}</span>
                          {message.senderId === 3 && (
                            <span className="ml-1">
                              {message.isRead ? (
                                <CheckCircle className="w-3 h-3 text-blue-600 inline" />
                              ) : (
                                <Check className="w-3 h-3 text-gray-400 inline" />
                              )}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-gray-100 px-4 py-2 rounded-lg">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>

                {/* Message Input */}
                <div className="p-4 border-t border-gray-200">
                  <div className="flex items-center space-x-2">
                    <button className="p-2 text-gray-600 hover:text-gray-900">
                      <Paperclip className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-gray-600 hover:text-gray-900">
                      <Smile className="w-5 h-5" />
                    </button>
                    <input
                      ref={inputRef}
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                      placeholder="Type a message..."
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                      onClick={sendMessage}
                      disabled={!newMessage.trim()}
                      className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
                  <p className="text-gray-600">Choose a conversation from the list to start messaging</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MessagesPage
