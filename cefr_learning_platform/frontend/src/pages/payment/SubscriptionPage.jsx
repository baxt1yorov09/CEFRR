import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Crown, CheckCircle, Star, TrendingUp, Clock, Users, Target, Award, Zap, Shield, Headphones, BookOpen, Video } from 'lucide-react'
import { toast } from 'react-hot-toast'

const SubscriptionPage = () => {
  const [plans, setPlans] = useState([])
  const [currentPlan, setCurrentPlan] = useState(null)
  const [billingCycle, setBillingCycle] = useState('monthly')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchSubscriptionData()
  }, [])

  const fetchSubscriptionData = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockPlans = [
        {
          id: 1,
          name: 'Free',
          description: 'Perfect for getting started with English learning',
          price: {
            monthly: 0,
            yearly: 0
          },
          currency: 'USD',
          features: [
            'Basic lessons (5 per day)',
            'Limited vocabulary access',
            'Community forums',
            'Basic progress tracking',
            'Mobile app access',
            'Email support'
          ],
          limitations: [
            '5 lessons per day limit',
            'Basic vocabulary only',
            'No advanced features',
            'Advertisements',
            'Limited support'
          ],
          badge: 'Free',
          badgeColor: 'bg-gray-100 text-gray-800',
          popular: false,
          icon: '🆓'
        },
        {
          id: 2,
          name: 'Premium',
          description: 'Most popular choice for serious learners',
          price: {
            monthly: 19.99,
            yearly: 199.99
          },
          currency: 'USD',
          features: [
            'Unlimited lessons',
            'Full vocabulary library',
            'Advanced grammar exercises',
            'Speaking practice with AI',
            'Writing feedback',
            'Reading comprehension',
            'Listening exercises',
            'Progress analytics',
            'Achievement system',
            'No advertisements',
            'Priority email support',
            'Mobile app offline mode',
            'Downloadable materials'
          ],
          limitations: [],
          badge: 'Most Popular',
          badgeColor: 'bg-blue-600 text-white',
          popular: true,
          icon: '⭐',
          savings: {
            yearly: 17
          }
        },
        {
          id: 3,
          name: 'Pro',
          description: 'For dedicated learners who want the best experience',
          price: {
            monthly: 39.99,
            yearly: 399.99
          },
          currency: 'USD',
          features: [
            'Everything in Premium',
            '1-on-1 tutoring sessions (4 per month)',
            'Personalized learning path',
            'Advanced AI conversation',
            'Professional writing review',
            'Certification courses',
            'Live group classes',
            'Language exchange program',
            'Career counseling',
            'Resume building assistance',
            'Interview preparation',
            '24/7 priority support',
            'Early access to new features',
            'Custom learning materials',
            'Progress reports for employers'
          ],
          limitations: [],
          badge: 'Best Value',
          badgeColor: 'bg-purple-600 text-white',
          popular: false,
          icon: '👑',
          savings: {
            yearly: 17
          }
        }
      ]

      const mockCurrentPlan = {
        id: 1,
        name: 'Free',
        status: 'active',
        nextBillingDate: null,
        cancelAtPeriodEnd: false,
        subscriptionId: null
      }
      
      setPlans(mockPlans)
      setCurrentPlan(mockCurrentPlan)
    } catch (error) {
      toast.error('Failed to load subscription plans')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubscribe = async (planId) => {
    const plan = plans.find(p => p.id === planId)
    if (!plan) return

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setCurrentPlan({
        id: plan.id,
        name: plan.name,
        status: 'active',
        nextBillingDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        cancelAtPeriodEnd: false,
        subscriptionId: 'sub_' + Math.random().toString(36).substr(2, 9)
      })
      
      toast.success(`Successfully subscribed to ${plan.name}!`)
    } catch (error) {
      toast.error('Failed to process subscription')
    }
  }

  const handleCancel = async () => {
    if (!currentPlan || currentPlan.id === 1) return

    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setCurrentPlan({
        ...currentPlan,
        cancelAtPeriodEnd: true
      })
      
      toast.info('Subscription will be cancelled at the end of the billing period')
    } catch (error) {
      toast.error('Failed to cancel subscription')
    }
  }

  const handleReactivate = async () => {
    if (!currentPlan || !currentPlan.cancelAtPeriodEnd) return

    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setCurrentPlan({
        ...currentPlan,
        cancelAtPeriodEnd: false
      })
      
      toast.success('Subscription reactivated!')
    } catch (error) {
      toast.error('Failed to reactivate subscription')
    }
  }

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
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Learning Plan</h1>
          <p className="text-xl text-gray-600 mb-8">
            Unlock your full potential with our premium English learning features
          </p>
          
          {/* Billing Toggle */}
          <div className="inline-flex items-center bg-white rounded-lg p-1 shadow-sm">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                billingCycle === 'monthly'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                billingCycle === 'yearly'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              Yearly
              <span className="ml-2 text-green-600 text-sm">Save 17%</span>
            </button>
          </div>
        </div>

        {/* Current Plan Status */}
        {currentPlan && currentPlan.id !== 1 && (
          <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Current Subscription</h3>
                <div className="flex items-center space-x-4">
                  <span className="text-2xl font-bold text-gray-900">{currentPlan.name}</span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    currentPlan.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {currentPlan.status}
                  </span>
                  {currentPlan.cancelAtPeriodEnd && (
                    <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">
                      Cancels {new Date(currentPlan.nextBillingDate).toLocaleDateString()}
                    </span>
                  )}
                </div>
                {currentPlan.nextBillingDate && !currentPlan.cancelAtPeriodEnd && (
                  <p className="text-sm text-gray-600">
                    Next billing date: {new Date(currentPlan.nextBillingDate).toLocaleDateString()}
                  </p>
                )}
              </div>
              <div className="flex space-x-3">
                {currentPlan.cancelAtPeriodEnd ? (
                  <button
                    onClick={handleReactivate}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                  >
                    Reactivate
                  </button>
                ) : (
                  <button
                    onClick={handleCancel}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Cancel Subscription
                  </button>
                )}
                <Link
                  to="/payment/invoices"
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  View Invoices
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Pricing Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`bg-white rounded-xl shadow-lg overflow-hidden relative ${
                plan.popular ? 'ring-2 ring-blue-500 transform scale-105' : ''
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-blue-600 text-white px-3 py-1 text-sm font-medium">
                  {plan.badge}
                </div>
              )}
              
              {/* Plan Header */}
              <div className="p-6 border-b">
                <div className="text-center mb-4">
                  <div className="text-4xl mb-2">{plan.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600">{plan.description}</p>
                </div>
                
                <div className="text-center">
                  <div className="text-4xl font-bold text-gray-900 mb-2">
                    ${plan.price[billingCycle]}
                    <span className="text-lg font-normal text-gray-600">
                      /{billingCycle === 'monthly' ? 'month' : 'year'}
                    </span>
                  </div>
                  {plan.savings && billingCycle === 'yearly' && (
                    <p className="text-sm text-green-600">
                      Save ${plan.savings.yearly}% annually
                    </p>
                  )}
                </div>
              </div>
              
              {/* Features */}
              <div className="p-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-900 mb-3">What's included:</h4>
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </div>
                  ))}
                  
                  {plan.limitations && plan.limitations.length > 0 && (
                    <div className="mt-6 pt-4 border-t">
                      <h4 className="font-semibold text-gray-900 mb-3">Limitations:</h4>
                      {plan.limitations.map((limitation, index) => (
                        <div key={index} className="flex items-start">
                          <div className="w-5 h-5 text-gray-400 mr-3 mt-0.5 flex-shrink-0">
                            <div className="w-5 h-5 border-2 border-gray-400 rounded-full" />
                          </div>
                          <span className="text-gray-500 text-sm">{limitation}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
              {/* CTA Button */}
              <div className="p-6 border-t">
                {currentPlan?.id === plan.id ? (
                  <div className="text-center">
                    <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-lg font-medium">
                      <CheckCircle className="w-5 h-5 mr-2" />
                      Current Plan
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => handleSubscribe(plan.id)}
                    className={`w-full px-6 py-3 rounded-lg font-medium transition-colors ${
                      plan.popular
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : plan.price[billingCycle] === 0
                        ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        : 'bg-gray-900 text-white hover:bg-gray-800'
                    }`}
                  >
                    {plan.price[billingCycle] === 0 ? 'Get Started' : 'Subscribe Now'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="mt-16 bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold text-gray-900">Feature Comparison</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Feature
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Free
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Premium
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Pro
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Lessons per day
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                    5
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                    Unlimited
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                    Unlimited
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Vocabulary
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                    Basic
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                    Full Library
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                    Full Library
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    AI Speaking Practice
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                    <div className="w-4 h-4 border-2 border-gray-300 rounded-full mx-auto" />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    1-on-1 Tutoring
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                    <div className="w-4 h-4 border-2 border-gray-300 rounded-full mx-auto" />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                    <div className="w-4 h-4 border-2 border-gray-300 rounded-full mx-auto" />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Certificates
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                    <div className="w-4 h-4 border-2 border-gray-300 rounded-full mx-auto" />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                    <div className="w-4 h-4 border-2 border-gray-300 rounded-full mx-auto" />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Support
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                    Email
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                    Priority Email
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                    24/7 Priority
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Can I change plans anytime?</h3>
              <p className="text-gray-600">
                Yes! You can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Is there a free trial?</h3>
              <p className="text-gray-600">
                Yes! We offer a 14-day free trial for Premium and Pro plans. No credit card required to start.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Can I cancel anytime?</h3>
              <p className="text-gray-600">
                Absolutely. You can cancel your subscription at any time, and you'll continue to have access until the end of your billing period.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">What payment methods do you accept?</h3>
              <p className="text-gray-600">
                We accept all major credit cards, PayPal, and various local payment methods depending on your country.
              </p>
            </div>
          </div>
        </div>

        {/* Money Back Guarantee */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white text-center">
          <Shield className="w-16 h-16 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4">30-Day Money Back Guarantee</h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Try Premium or Pro risk-free for 30 days. If you're not completely satisfied with your learning progress, 
            we'll give you a full refund. No questions asked.
          </p>
          <div className="flex justify-center space-x-4">
            <Link
              to="/payment/checkout"
              className="px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 font-medium"
            >
              Start Free Trial
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 bg-blue-700 text-white rounded-lg hover:bg-blue-800 font-medium"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SubscriptionPage
