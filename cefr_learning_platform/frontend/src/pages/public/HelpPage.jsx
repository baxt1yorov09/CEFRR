import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Search, 
  BookOpen, 
  MessageCircle, 
  Phone, 
  Mail, 
  Send,
  ChevronRight,
  HelpCircle,
  FileText,
  Video,
  Users,
  Headphones,
  Award,
  Settings
} from 'lucide-react';

import { TopNavbar } from '../../components/ui/Navigation';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

const HelpPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const helpCategories = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      icon: <BookOpen className="w-6 h-6" />,
      color: 'blue',
      articles: [
        {
          title: 'How to create an account',
          description: 'Learn how to sign up and verify your email',
          link: '#getting-started-account'
        },
        {
          title: 'Placement test guide',
          description: 'Find your current English level',
          link: '#getting-started-placement'
        },
        {
          title: 'Dashboard overview',
          description: 'Understanding your learning dashboard',
          link: '#getting-started-dashboard'
        }
      ]
    },
    {
      id: 'lessons',
      title: 'Lessons & Learning',
      icon: <Video className="w-6 h-6" />,
      color: 'green',
      articles: [
        {
          title: 'Lesson types explained',
          description: 'Grammar, vocabulary, speaking, and more',
          link: '#lessons-types'
        },
        {
          title: 'Progress tracking',
          description: 'How to monitor your learning progress',
          link: '#lessons-progress'
        },
        {
          title: 'Study recommendations',
          description: 'Personalized learning suggestions',
          link: '#lessons-recommendations'
        }
      ]
    },
    {
      id: 'features',
      title: 'Features',
      icon: <Award className="w-6 h-6" />,
      color: 'purple',
      articles: [
        {
          title: 'Achievements system',
          description: 'Earn badges and track accomplishments',
          link: '#features-achievements'
        },
        {
          title: 'Coins and rewards',
          description: 'How to earn and use coins',
          link: '#features-coins'
        },
        {
          title: 'Study streaks',
          description: 'Maintain daily learning habits',
          link: '#features-streaks'
        }
      ]
    },
    {
      id: 'technical',
      title: 'Technical Support',
      icon: <Settings className="w-6 h-6" />,
      color: 'orange',
      articles: [
        {
          title: 'Browser compatibility',
          description: 'Supported browsers and devices',
          link: '#technical-browsers'
        },
        {
          title: 'Audio issues',
          description: 'Troubleshooting microphone problems',
          link: '#technical-audio'
        },
        {
          title: 'Account settings',
          description: 'Managing your profile and preferences',
          link: '#technical-account'
        }
      ]
    }
  ];

  const faqItems = [
    {
      question: 'How do I change my English level?',
      answer: 'Take the placement test in the dashboard to get your current level assessment. You can retake it every 30 days.'
    },
    {
      question: 'What are coins and how do I earn them?',
      answer: 'Coins are rewards for completing lessons and activities. You earn them by finishing lessons, maintaining streaks, and achieving high scores.'
    },
    {
      question: 'Can I learn offline?',
      answer: 'Currently, an internet connection is required for most features. Some lessons can be downloaded for offline viewing in premium plans.'
    },
    {
      question: 'How do I cancel my subscription?',
      answer: 'Go to Settings > Subscription > Manage Plan to cancel your subscription. Your access continues until the end of the billing period.'
    },
    {
      question: 'Is my progress saved automatically?',
      answer: 'Yes, your progress is saved in real-time. You can continue from where you left off on any device.'
    }
  ];

  const filteredCategories = activeCategory === 'all' 
    ? helpCategories 
    : helpCategories.filter(cat => cat.id === activeCategory);

  const filteredFAQ = faqItems.filter(item => 
    item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-600 border-blue-200',
      green: 'bg-green-100 text-green-600 border-green-200',
      purple: 'bg-purple-100 text-purple-600 border-purple-200',
      orange: 'bg-orange-100 text-orange-600 border-orange-200'
    };
    return colors[color] || 'bg-gray-100 text-gray-600 border-gray-200';
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Navigation */}
      <TopNavbar />

      {/* Main Content */}
      <main className="lg:ml-64 pt-16">
        <div className="p-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Help Center
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Find answers to your questions and get the most out of your English learning journey
              </p>
            </div>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <Input
                type="search"
                placeholder="Search for help articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                icon={<Search className="w-5 h-5" />}
                className="w-full"
              />
            </div>
          </motion.div>

          {/* Category Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              <button
                onClick={() => setActiveCategory('all')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeCategory === 'all'
                    ? 'bg-blue-600 text-white'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                All Categories
              </button>
              {helpCategories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    activeCategory === category.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  {category.title}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Help Categories */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {filteredCategories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${getColorClasses(category.color)}`}>
                        {category.icon}
                      </div>
                      {category.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {category.articles.map((article, articleIndex) => (
                        <div key={articleIndex} className="group">
                          <Link
                            to={article.link}
                            className="block p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-1 group-hover:text-blue-600">
                                  {article.title}
                                </h4>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                  {article.description}
                                </p>
                              </div>
                              <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 mt-1" />
                            </div>
                          </Link>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* FAQ Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mb-8"
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <HelpCircle className="w-5 h-5" />
                  Frequently Asked Questions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {filteredFAQ.map((faq, index) => (
                    <div key={index} className="border-b border-gray-200 dark:border-gray-700 last:border-0 pb-6 last:pb-0">
                      <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">
                        {faq.question}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-400">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Support */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Still need help?</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <MessageCircle className="w-6 h-6 text-blue-600" />
                    </div>
                    <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">
                      Live Chat
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      Chat with our support team
                    </p>
                    <Button className="w-full">
                      Start Chat
                    </Button>
                  </div>

                  <div className="text-center">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Mail className="w-6 h-6 text-green-600" />
                    </div>
                    <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">
                      Email Support
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      support@cefr-english.com
                    </p>
                    <Button variant="outline" className="w-full">
                      Send Email
                    </Button>
                  </div>

                  <div className="text-center">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Phone className="w-6 h-6 text-purple-600" />
                    </div>
                    <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">
                      Phone Support
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      Mon-Fri, 9AM-6PM EST
                    </p>
                    <Button variant="outline" className="w-full">
                      Call Us
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default HelpPage;
