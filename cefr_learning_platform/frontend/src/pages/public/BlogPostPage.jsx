import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { Calendar, User, Clock, ArrowLeft, Share2, Heart, MessageCircle, Tag } from 'lucide-react'

const BlogPostPage = () => {
  const { slug } = useParams()

  // Sample blog post data - in a real app, this would come from an API
  const blogPost = {
    slug: 'how-to-improve-english-speaking-skills',
    title: 'How to Improve Your English Speaking Skills',
    content: `
      <h2>Introduction</h2>
      <p>Speaking English fluently is a common goal for many language learners. Whether you're preparing for a job interview, traveling abroad, or simply want to communicate more effectively with native speakers, improving your speaking skills is essential.</p>
      
      <h2>1. Practice Daily</h2>
      <p>Consistency is key when it comes to language learning. Make it a habit to speak English every day, even if it's just for a few minutes. You can talk to yourself, describe your surroundings, or discuss your day out loud.</p>
      
      <h2>2. Listen and Repeat</h2>
      <p>Listen to native English speakers through podcasts, movies, or TV shows. Pay attention to pronunciation, intonation, and rhythm. Try to repeat what you hear to improve your accent and fluency.</p>
      
      <h2>3. Use Technology</h2>
      <p>Language learning apps and AI conversation partners can provide valuable practice opportunities. These tools offer immediate feedback and help you practice speaking in a low-pressure environment.</p>
      
      <h2>4. Join Conversation Groups</h2>
      <p>Find language exchange partners or join conversation groups where you can practice speaking with other learners and native speakers. This real-world practice is invaluable for building confidence.</p>
      
      <h2>5. Record Yourself</h2>
      <p>Record your voice while speaking English and listen back to identify areas for improvement. This helps you become more aware of your pronunciation and speaking patterns.</p>
      
      <h2>Conclusion</h2>
      <p>Improving your English speaking skills takes time and dedication, but with consistent practice and the right strategies, you can achieve fluency. Remember to be patient with yourself and celebrate your progress along the way.</p>
    `,
    author: 'Sarah Johnson',
    date: '2024-01-15',
    readTime: '5 min read',
    category: 'Speaking',
    tags: ['speaking', 'fluency', 'pronunciation', 'practice'],
    relatedPosts: [
      {
        id: 2,
        slug: 'cefr-levels-explained',
        title: 'CEFR Levels Explained: What They Mean for Your Learning'
      },
      {
        id: 3,
        slug: 'vocabulary-building-tips',
        title: '10 Proven Tips for Building English Vocabulary'
      }
    ]
  }

  if (!blogPost) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Blog post not found</h1>
          <Link to="/blog" className="text-blue-600 hover:text-blue-700">
            ← Back to Blog
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link
            to="/blog"
            className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Link>

          <div className="flex items-center text-sm text-gray-500 mb-4">
            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
              {blogPost.category}
            </span>
            <span className="mx-2">•</span>
            <span>{blogPost.readTime}</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            {blogPost.title}
          </h1>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                  {blogPost.author.charAt(0)}
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-900">{blogPost.author}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(blogPost.date).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button className="flex items-center text-gray-600 hover:text-gray-900">
                <Heart className="w-5 h-5 mr-1" />
                <span className="text-sm">Like</span>
              </button>
              <button className="flex items-center text-gray-600 hover:text-gray-900">
                <Share2 className="w-5 h-5 mr-1" />
                <span className="text-sm">Share</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <article className="prose prose-lg max-w-none">
          <div
            dangerouslySetInnerHTML={{ __html: blogPost.content }}
            className="text-gray-700 leading-relaxed"
          />
        </article>

        {/* Tags */}
        <div className="mt-8 pt-8 border-t">
          <div className="flex items-center space-x-2">
            <Tag className="w-4 h-4 text-gray-500" />
            {blogPost.tags.map((tag) => (
              <span
                key={tag}
                className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Related Posts */}
        {blogPost.relatedPosts.length > 0 && (
          <div className="mt-12 pt-8 border-t">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Related Articles</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {blogPost.relatedPosts.map((post) => (
                <Link
                  key={post.id}
                  to={`/blog/${post.slug}`}
                  className="block bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                >
                  <h4 className="font-semibold text-gray-900 mb-2 hover:text-blue-600 transition-colors">
                    {post.title}
                  </h4>
                  <p className="text-sm text-gray-600">Read more →</p>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Comments Section */}
        <div className="mt-12 pt-8 border-t">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Comments</h3>
          
          {/* Comment Form */}
          <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
            <h4 className="font-semibold text-gray-900 mb-4">Leave a Comment</h4>
            <div className="space-y-4">
              <textarea
                placeholder="Share your thoughts..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={4}
              />
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                Post Comment
              </button>
            </div>
          </div>

          {/* Sample Comments */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                  J
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="font-medium text-gray-900">John Doe</span>
                    <span className="text-sm text-gray-500">2 days ago</span>
                  </div>
                  <p className="text-gray-700">
                    Great article! I've been practicing these tips and already see improvement in my speaking confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BlogPostPage
