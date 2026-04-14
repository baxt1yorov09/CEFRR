import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Check, 
  X, 
  Star, 
  Users, 
  Award, 
  BookOpen, 
  Headphones, 
  MessageCircle, 
  TrendingUp,
  Zap,
  Shield,
  Crown,
  ArrowRight
} from 'lucide-react';

import { TopNavbar, Sidebar } from '../../components/ui/Navigation';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';

const PricingPage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('pricing');
  const [billingCycle, setBillingCycle] = useState('monthly');

  const plans = [
    {
      id: 'free',
      name: 'Free',
      description: 'Perfect for getting started',
      price: billingCycle === 'monthly' ? 0 : 0,
      yearlyPrice: 0,
      icon: BookOpen,
      color: 'gray',
      popular: false,
      features: [
        'Access to basic lessons',
        'Limited vocabulary exercises',
        'Community support',
        'Basic progress tracking',
        '5 speaking practice sessions/month',
        'Mobile app access'
      ],
      limitations: [
        'No personalized learning path',
        'Limited test attempts',
        'Basic content only',
        'No certificates'
      ]
    },
    {
      id: 'premium',
      name: 'Premium',
      description: 'Most popular choice',
      price: billingCycle === 'monthly' ? 19.99 : 15.99,
      yearlyPrice: 191.88,
      icon: Star,
      color: 'primary',
      popular: true,
      features: [
        'Everything in Free',
        'Unlimited lessons & exercises',
        'AI-powered learning path',
        'Advanced speaking practice',
        'Progress certificates',
        'Offline downloads',
        'Priority support',
        'No ads'
      ],
      limitations: []
    },
    {
      id: 'pro',
      name: 'Professional',
      description: 'For serious learners',
      price: billingCycle === 'monthly' ? 39.99 : 29.99,
      yearlyPrice: 359.88,
      icon: Crown,
      color: 'gold',
      popular: false,
      features: [
        'Everything in Premium',
        '1-on-1 tutoring sessions',
        'Custom study plans',
        'IELTS/TOEFL preparation',
        'Business English course',
        'Live group classes',
        'Advanced analytics',
        'Early access to new features'
      ],
      limitations: []
    }
  ];

  const faqs = [
    {
      question: 'Can I change or cancel my subscription anytime?',
      answer: 'Yes! You can upgrade, downgrade, or cancel your subscription at any time. Changes take effect at the next billing cycle.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and select digital wallets.'
    },
    {
      question: 'Is there a free trial for Premium plans?',
      answer: 'Yes! We offer a 14-day free trial for Premium and Professional plans. No credit card required to start.'
    },
    {
      question: 'Can I switch between monthly and yearly billing?',
      answer: 'Absolutely! You can switch between billing cycles at any time. If you upgrade to yearly, you\'ll get 2 months free.'
    },
    {
      question: 'Do you offer refunds?',
      answer: 'We offer a 30-day money-back guarantee for all paid plans. If you\'re not satisfied, contact our support team.'
    },
    {
      question: 'What happens if I downgrade my plan?',
      answer: 'You\'ll keep access to premium features until the end of your current billing period, then switch to the new plan.'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Student',
      plan: 'Premium',
      content: 'Premium plan helped me improve from B1 to C1 in just 6 months. The AI learning path is amazing!',
      rating: 5
    },
    {
      name: 'Mike Johnson',
      role: 'Professional',
      plan: 'Professional',
      content: 'The 1-on-1 tutoring sessions are invaluable. My business English has improved dramatically.',
      rating: 5
    },
    {
      name: 'Emma Davis',
      role: 'Teacher',
      plan: 'Premium',
      content: 'I use this platform with my students. The progress tracking and certificates are perfect for classroom use.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Navigation */}
      <TopNavbar
        user={{
          name: 'Guest User',
          email: 'guest@example.com',
          avatar: null
        }}
        isSidebarOpen={isSidebarOpen}
        onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />
      
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeItem={activeItem}
        onItemClick={setActiveItem}
        user={{
          name: 'Guest User',
          email: 'guest@example.com',
          avatar: null
        }}
      />

      {/* Main Content */}
      <main className="lg:ml-64 pt-16">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-primary-500 to-primary-700 text-white py-20"
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center">
              <h1 className="text-5xl font-bold mb-6">
                Simple, Transparent Pricing
              </h1>
              <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
                Choose the perfect plan for your learning journey. Start free, upgrade when you're ready.
              </p>
              
              {/* Billing Toggle */}
              <div className="flex items-center justify-center gap-4 mb-8">
                <span className={`text-lg ${billingCycle === 'monthly' ? 'font-semibold' : 'text-primary-200'}`}>
                  Monthly
                </span>
                <button
                  onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
                  className="relative w-16 h-8 bg-primary-600 rounded-full transition-colors"
                >
                  <div
                    className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-transform ${
                      billingCycle === 'yearly' ? 'translate-x-8' : 'translate-x-1'
                    }`}
                  />
                </button>
                <span className={`text-lg ${billingCycle === 'yearly' ? 'font-semibold' : 'text-primary-200'}`}>
                  Yearly
                </span>
                <Badge variant="secondary" className="bg-yellow-400 text-yellow-900">
                  Save 20%
                </Badge>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Pricing Cards */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="py-16"
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {plans.map((plan, index) => {
                const Icon = plan.icon;
                return (
                  <motion.div
                    key={plan.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className={`relative ${plan.popular ? 'transform scale-105' : ''}`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                        <Badge variant="primary" className="bg-yellow-400 text-yellow-900 px-4 py-2">
                          Most Popular
                        </Badge>
                      </div>
                    )}
                    
                    <Card className={`h-full ${plan.popular ? 'border-2 border-primary-500 shadow-xl' : 'border border-gray-200 dark:border-gray-700'}`}>
                      <CardHeader className="text-center pb-4">
                        <div className={`w-16 h-16 ${plan.color === 'primary' ? 'bg-primary-100 dark:bg-primary-900' : plan.color === 'gold' ? 'bg-yellow-100 dark:bg-yellow-900' : 'bg-gray-100 dark:bg-gray-900'} rounded-lg flex items-center justify-center mx-auto mb-4`}>
                          <Icon className={`w-8 h-8 ${plan.color === 'primary' ? 'text-primary-600 dark:text-primary-400' : plan.color === 'gold' ? 'text-yellow-600 dark:text-yellow-400' : 'text-gray-600 dark:text-gray-400'}`} />
                        </div>
                        
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                          {plan.name}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                          {plan.description}
                        </p>
                        
                        <div className="mb-4">
                          {plan.price === 0 ? (
                            <div className="text-4xl font-bold text-gray-900 dark:text-gray-100">
                              Free
                            </div>
                          ) : (
                            <div>
                              <div className="text-4xl font-bold text-gray-900 dark:text-gray-100">
                                ${billingCycle === 'monthly' ? plan.price : plan.yearlyPrice / 12}
                                <span className="text-lg font-normal text-gray-600 dark:text-gray-400">
                                  /month
                                </span>
                              </div>
                              {billingCycle === 'yearly' && (
                                <div className="text-sm text-green-600 dark:text-green-400">
                                  ${plan.yearlyPrice} billed annually
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                        
                        <Button
                          className={`w-full ${plan.popular ? 'bg-primary-600 hover:bg-primary-700' : ''}`}
                          variant={plan.id === 'free' ? 'outline' : 'primary'}
                        >
                          {plan.id === 'free' ? 'Get Started' : 'Start Free Trial'}
                        </Button>
                      </CardHeader>
                      
                      <CardContent className="pt-0">
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                              What's included:
                            </h4>
                            <div className="space-y-2">
                              {plan.features.map((feature, idx) => (
                                <div key={idx} className="flex items-center gap-2">
                                  <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                                  <span className="text-sm text-gray-700 dark:text-gray-300">
                                    {feature}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                          
                          {plan.limitations.length > 0 && (
                            <div>
                              <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                                Limitations:
                              </h4>
                              <div className="space-y-2">
                                {plan.limitations.map((limitation, idx) => (
                                  <div key={idx} className="flex items-center gap-2">
                                    <X className="w-4 h-4 text-red-500 flex-shrink-0" />
                                    <span className="text-sm text-gray-700 dark:text-gray-300">
                                      {limitation}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.section>

        {/* Features Comparison */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="py-16 bg-white dark:bg-gray-800"
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Compare Features
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                See exactly what you get with each plan
              </p>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-4 px-6 font-semibold text-gray-900 dark:text-gray-100">
                      Feature
                    </th>
                    <th className="text-center py-4 px-6 font-semibold text-gray-900 dark:text-gray-100">
                      Free
                    </th>
                    <th className="text-center py-4 px-6 font-semibold text-gray-900 dark:text-gray-100">
                      Premium
                    </th>
                    <th className="text-center py-4 px-6 font-semibold text-gray-900 dark:text-gray-100">
                      Professional
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <td className="py-4 px-6 text-gray-700 dark:text-gray-300">
                      Basic Lessons
                    </td>
                    <td className="text-center py-4 px-6">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                    <td className="text-center py-4 px-6">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                    <td className="text-center py-4 px-6">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <td className="py-4 px-6 text-gray-700 dark:text-gray-300">
                      AI Learning Path
                    </td>
                    <td className="text-center py-4 px-6">
                      <X className="w-5 h-5 text-red-500 mx-auto" />
                    </td>
                    <td className="text-center py-4 px-6">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                    <td className="text-center py-4 px-6">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <td className="py-4 px-6 text-gray-700 dark:text-gray-300">
                      1-on-1 Tutoring
                    </td>
                    <td className="text-center py-4 px-6">
                      <X className="w-5 h-5 text-red-500 mx-auto" />
                    </td>
                    <td className="text-center py-4 px-6">
                      <X className="w-5 h-5 text-red-500 mx-auto" />
                    </td>
                    <td className="text-center py-4 px-6">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <td className="py-4 px-6 text-gray-700 dark:text-gray-300">
                      Certificates
                    </td>
                    <td className="text-center py-4 px-6">
                      <X className="w-5 h-5 text-red-500 mx-auto" />
                    </td>
                    <td className="text-center py-4 px-6">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                    <td className="text-center py-4 px-6">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <td className="py-4 px-6 text-gray-700 dark:text-gray-300">
                      Offline Downloads
                    </td>
                    <td className="text-center py-4 px-6">
                      <X className="w-5 h-5 text-red-500 mx-auto" />
                    </td>
                    <td className="text-center py-4 px-6">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                    <td className="text-center py-4 px-6">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </motion.section>

        {/* Testimonials */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="py-16"
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                What Our Users Say
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Real stories from real learners
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    
                    <p className="text-gray-700 dark:text-gray-300 mb-6 italic">
                      "{testimonial.content}"
                    </p>
                    
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
                        <span className="text-primary-600 dark:text-primary-400 font-semibold">
                          {testimonial.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900 dark:text-gray-100">
                          {testimonial.name}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {testimonial.role} • {testimonial.plan}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </motion.section>

        {/* FAQ Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="py-16 bg-white dark:bg-gray-800"
        >
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Got questions? We've got answers.
              </p>
            </div>
            
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
                      {faq.question}
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300">
                      {faq.answer}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="py-16 bg-gradient-to-br from-primary-500 to-primary-700 text-white"
        >
          <div className="max-w-4xl mx-auto text-center px-6">
            <h2 className="text-3xl font-bold mb-6">
              Ready to Start Learning?
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Join millions of learners improving their English every day.
            </p>
            <div className="flex justify-center gap-4">
              <Button size="lg" className="bg-white text-primary-600 hover:bg-gray-100">
                Start Free Trial
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary-600">
                Contact Sales
              </Button>
            </div>
          </div>
        </motion.section>
      </main>
    </div>
  );
};

export default PricingPage;
