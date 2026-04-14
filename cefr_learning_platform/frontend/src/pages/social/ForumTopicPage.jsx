import React, { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, MessageSquare, ThumbsUp, Users, Clock, Pin, Lock, CheckCircle, MoreVertical, Reply, Edit, Trash2, Flag } from 'lucide-react'
import { toast } from 'react-hot-toast'

const ForumTopicPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const [topic, setTopic] = useState(null)
  const [replies, setReplies] = useState([])
  const [newReply, setNewReply] = useState('')
  const [isLiked, setIsLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(0)
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [replyingTo, setReplyingTo] = useState(null)
  
  const replyFormRef = useRef(null)

  useEffect(() => {
    fetchTopicData()
  }, [id])

  const fetchTopicData = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockTopic = {
        id: parseInt(id) || 1,
        title: 'How to improve speaking fluency?',
        content: `I've been learning English for 2 years but still struggle with speaking fluency. I can understand most of what I hear and can write reasonably well, but when it comes to speaking, I get nervous and can't find the right words quickly enough.

I try to practice with native speakers, but I always feel like I'm speaking too slowly or making too many mistakes. I've tried shadowing, recording myself, and even joining conversation clubs, but I'm not seeing much improvement.

Does anyone have specific strategies that worked for them? I'm particularly interested in:
1. How to think in English instead of translating from my native language
2. How to reduce hesitation and speak more naturally
3. Any specific exercises or techniques that helped with fluency

I'm at a B2 level and really want to reach C1 in the next 6 months. Any advice would be greatly appreciated!`,
        authorId: 1,
        authorName: 'John Doe',
        authorAvatar: '/images/users/john.jpg',
        authorLevel: 'B2',
        authorReputation: 156,
        category: 'speaking',
        forumId: 3,
        forumName: 'Speaking Practice',
        views: 234,
        likes: 45,
        isPinned: true,
        isLocked: false,
        isSolved: false,
        tags: ['speaking', 'fluency', 'tips'],
        createdAt: '2024-01-14T10:30:00Z',
        lastReply: '2024-01-15T10:30:00Z'
      }

      const mockReplies = [
        {
          id: 1,
          topicId: 1,
          authorId: 2,
          authorName: 'Sarah Johnson',
          authorAvatar: '/images/users/sarah.jpg',
          authorLevel: 'C1',
          authorReputation: 289,
          content: `Great question! I struggled with the same issue for years. Here are some strategies that really helped me:

1. **Think in English**: Start with simple daily thoughts. When you wake up, think "I need to brush my teeth" in English instead of your native language. It feels weird at first but becomes natural over time.

2. **Speak to yourself**: Talk to yourself about your day, your plans, or even what you're seeing around you. No pressure, no judgment.

3. **Use the 3-second rule**: Give yourself 3 seconds to respond to questions. This prevents overthinking and builds confidence.

4. **Learn phrases, not just words**: Instead of learning "improve" and "fluency", learn "improve fluency" as a chunk. This reduces processing time.

It took me about 6 months to see significant improvement. Be patient with yourself!`,
          likes: 23,
          isBestAnswer: false,
          createdAt: '2024-01-14T12:15:00Z',
          isEdited: false
        },
        {
          id: 2,
          topicId: 1,
          authorId: 3,
          authorName: 'Mike Chen',
          authorAvatar: '/images/users/mike.jpg',
          authorLevel: 'C2',
          authorReputation: 445,
          content: `I'm a language teacher and I see this question all the time. Here's my professional advice:

**The Translation Problem**
Most intermediate learners translate in their head. The solution isn't to "stop translating" but to make the translation instant. This happens through massive input and pattern recognition.

**My Recommended Method:**
1. **Listen-Repeat-Understand**: Listen to short audio clips (10-15 seconds), repeat them exactly, then understand what you said. Do this 50+ times daily.

2. **Sentence Mining**: Find 5 sentences you like from movies/books, memorize them exactly, then use them in conversation.

3. **Speed Reading**: Read easy texts out loud as fast as you can. Focus on rhythm and flow, not perfection.

**Timeline Expectation:**
- Month 1-2: You'll feel more comfortable with memorized phrases
- Month 3-4: You'll start combining phrases naturally
- Month 5-6: Real conversational fluency begins

The key is consistency over intensity. 30 minutes daily beats 3 hours once a week.`,
          likes: 45,
          isBestAnswer: true,
          createdAt: '2024-01-14T15:30:00Z',
          isEdited: false
        },
        {
          id: 3,
          topicId: 1,
          authorId: 4,
          authorName: 'Emma Wilson',
          authorAvatar: '/images/users/emma.jpg',
          authorLevel: 'B2',
          authorReputation: 178,
          content: `I'm at the same level and found something that really helped - language exchange apps! 

I use Tandem and HelloTalk to talk with native speakers for 30 minutes every day. At first it was terrifying, but now it's become natural. The key is finding patient partners who understand you're learning.

Also, I started watching YouTube videos in English with English subtitles, then pausing and repeating what they say. It's like shadowing but with real content.`,
          likes: 12,
          isBestAnswer: false,
          createdAt: '2024-01-14T18:45:00Z',
          isEdited: false
        },
        {
          id: 4,
          topicId: 1,
          authorId: 5,
          authorName: 'Carlos Rodriguez',
          authorAvatar: '/images/users/carlos.jpg',
          authorLevel: 'B1',
          authorReputation: 89,
          content: `What about pronunciation practice? I find that when I'm more confident about how I sound, I speak more fluently. I use the app "ELSA Speak" - it gives instant feedback on pronunciation.`,
          likes: 8,
          isBestAnswer: false,
          createdAt: '2024-01-15T09:20:00Z',
          isEdited: false
        },
        {
          id: 5,
          topicId: 1,
          authorId: 1,
          authorName: 'John Doe',
          authorAvatar: '/images/users/john.jpg',
          authorLevel: 'B2',
          authorReputation: 156,
          content: `Thank you everyone for the amazing advice! I'm going to try the 3-second rule and sentence mining starting today. Mike, your timeline really helps set realistic expectations.

Sarah, the "think in English" tip is exactly what I needed. I'm starting small with just morning thoughts.

Emma, I've been hesitant to use language exchange apps, but your experience encourages me to try them.`,
          likes: 5,
          isBestAnswer: false,
          createdAt: '2024-01-15T10:30:00Z',
          isEdited: false
        }
      ]
      
      setTopic(mockTopic)
      setReplies(mockReplies)
      setLikeCount(mockTopic.likes)
      setIsLiked(Math.random() > 0.5)
      setIsSubscribed(Math.random() > 0.5)
    } catch (error) {
      toast.error('Failed to load topic')
    } finally {
      setIsLoading(false)
    }
  }

  const handleLike = async () => {
    try {
      setIsLiked(!isLiked)
      setLikeCount(prev => isLiked ? prev - 1 : prev + 1)
      toast.success(isLiked ? 'Like removed' : 'Topic liked!')
    } catch (error) {
      toast.error('Failed to update like')
    }
  }

  const handleReplyLike = async (replyId) => {
    try {
      setReplies(prev => prev.map(reply =>
        reply.id === replyId
          ? { ...reply, likes: reply.likes + 1 }
          : reply
      ))
      toast.success('Reply liked!')
    } catch (error) {
      toast.error('Failed to like reply')
    }
  }

  const handleReply = async (parentId = null) => {
    if (!newReply.trim()) return
    
    try {
      const reply = {
        id: replies.length + 1,
        topicId: topic.id,
        authorId: 999, // Current user
        authorName: 'You',
        authorAvatar: '/images/users/you.jpg',
        authorLevel: 'B2',
        authorReputation: 156,
        content: newReply,
        likes: 0,
        isBestAnswer: false,
        createdAt: new Date().toISOString(),
        isEdited: false,
        parentId: parentId
      }
      
      if (parentId) {
        // Insert reply as a child of the parent reply
        setReplies(prev => {
          const parentIndex = prev.findIndex(r => r.id === parentId)
          if (parentIndex !== -1) {
            const newReplies = [...prev]
            newReplies.splice(parentIndex + 1, 0, reply)
            return newReplies
          }
          return [...prev, reply]
        })
      } else {
        setReplies([...replies, reply])
      }
      
      setNewReply('')
      setReplyingTo(null)
      toast.success('Reply posted successfully!')
    } catch (error) {
      toast.error('Failed to post reply')
    }
  }

  const handleMarkAsBestAnswer = async (replyId) => {
    try {
      setReplies(prev => prev.map(reply =>
        reply.id === replyId
          ? { ...reply, isBestAnswer: true }
          : { ...reply, isBestAnswer: false }
      ))
      setTopic(prev => ({ ...prev, isSolved: true }))
      toast.success('Marked as best answer!')
    } catch (error) {
      toast.error('Failed to mark as best answer')
    }
  }

  const handleSubscribe = async () => {
    try {
      setIsSubscribed(!isSubscribed)
      toast.success(isSubscribed ? 'Unsubscribed from topic' : 'Subscribed to topic!')
    } catch (error) {
      toast.error('Failed to update subscription')
    }
  }

  const getCategoryColor = (category) => {
    const colors = {
      'grammar': 'bg-blue-100 text-blue-800',
      'vocabulary': 'bg-green-100 text-green-800',
      'speaking': 'bg-orange-100 text-orange-800',
      'listening': 'bg-purple-100 text-purple-800',
      'reading': 'bg-pink-100 text-pink-800',
      'writing': 'bg-yellow-100 text-yellow-800',
      'exam-prep': 'bg-red-100 text-red-800',
      'general': 'bg-gray-100 text-gray-800'
    }
    return colors[category] || 'bg-gray-100 text-gray-800'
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

  const formatRelativeTime = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diff = now - date
    const hours = Math.floor(diff / (1000 * 60 * 60))
    
    if (hours < 1) return 'Just now'
    if (hours < 24) return `${hours}h ago`
    const days = Math.floor(hours / 24)
    return `${days}d ago`
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!topic) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Topic not found</h2>
          <button
            onClick={() => navigate('/forums')}
            className="text-blue-600 hover:text-blue-700"
          >
            ← Back to Forums
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/forums')}
              className="flex items-center text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back to Forums
            </button>
            <div className="flex items-center space-x-3">
              <button
                onClick={handleSubscribe}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isSubscribed
                    ? 'bg-green-100 text-green-700 hover:bg-green-200'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {isSubscribed ? 'Subscribed' : 'Subscribe'}
              </button>
              <button className="p-2 text-gray-600 hover:text-gray-900">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Topic */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-gray-400" />
            </div>
            
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-3">
                {topic.isPinned && (
                  <Pin className="w-4 h-4 text-yellow-500" />
                )}
                {topic.isLocked && (
                  <Lock className="w-4 h-4 text-red-500" />
                )}
                {topic.isSolved && (
                  <CheckCircle className="w-4 h-4 text-green-500" />
                )}
                <h1 className="text-2xl font-bold text-gray-900">{topic.title}</h1>
              </div>
              
              <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(topic.category)}`}>
                  {topic.category}
                </span>
                <span>in {topic.forumName}</span>
                <span>by {topic.authorName}</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(topic.authorLevel)}`}>
                  {topic.authorLevel}
                </span>
                <span>{formatDate(topic.createdAt)}</span>
              </div>
              
              <div className="flex flex-wrap gap-1 mb-4">
                {topic.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              
              <div className="prose max-w-none text-gray-700 mb-6">
                {topic.content.split('\n').map((paragraph, index) => (
                  <p key={index} className="mb-4">{paragraph}</p>
                ))}
              </div>
              
              <div className="flex items-center justify-between pt-4 border-t">
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span className="flex items-center">
                    <Eye className="w-4 h-4 mr-1" />
                    {topic.views} views
                  </span>
                  <span className="flex items-center">
                    <MessageSquare className="w-4 h-4 mr-1" />
                    {replies.length} replies
                  </span>
                </div>
                
                <div className="flex items-center space-x-3">
                  <button
                    onClick={handleLike}
                    className={`flex items-center space-x-1 px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                      isLiked
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <ThumbsUp className="w-4 h-4" />
                    <span>{likeCount}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reply Form */}
        {!topic.isLocked && (
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Post a Reply</h3>
            <textarea
              ref={replyFormRef}
              value={newReply}
              onChange={(e) => setNewReply(e.target.value)}
              placeholder="Share your thoughts on this topic..."
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <div className="flex justify-end mt-4">
              <button
                onClick={() => handleReply()}
                disabled={!newReply.trim()}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Post Reply
              </button>
            </div>
          </div>
        )}

        {/* Replies */}
        <div className="space-y-4">
          {replies.map((reply) => (
            <div key={reply.id} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-gray-400" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <h4 className="font-medium text-gray-900">{reply.authorName}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(reply.authorLevel)}`}>
                        {reply.authorLevel}
                      </span>
                      {reply.isBestAnswer && (
                        <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium">
                          Best Answer
                        </span>
                      )}
                      <span className="text-sm text-gray-500">
                        {formatRelativeTime(reply.createdAt)}
                      </span>
                      {reply.isEdited && (
                        <span className="text-xs text-gray-500">(edited)</span>
                      )}
                    </div>
                    
                    <button className="p-1 text-gray-400 hover:text-gray-600">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="prose max-w-none text-gray-700 mb-4">
                    {reply.content.split('\n').map((paragraph, index) => (
                      <p key={index} className="mb-2">{paragraph}</p>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between pt-3 border-t">
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => handleReplyLike(reply.id)}
                        className="flex items-center space-x-1 text-sm text-gray-500 hover:text-blue-600"
                      >
                        <ThumbsUp className="w-4 h-4" />
                        <span>{reply.likes}</span>
                      </button>
                      <button
                        onClick={() => {
                          setReplyingTo(reply.id)
                          replyFormRef.current?.focus()
                        }}
                        className="flex items-center space-x-1 text-sm text-gray-500 hover:text-blue-600"
                      >
                        <Reply className="w-4 h-4" />
                        <span>Reply</span>
                      </button>
                    </div>
                    
                    {topic.authorId === 999 && !reply.isBestAnswer && (
                      <button
                        onClick={() => handleMarkAsBestAnswer(reply.id)}
                        className="text-sm text-green-600 hover:text-green-700"
                      >
                        Mark as Best Answer
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ForumTopicPage
