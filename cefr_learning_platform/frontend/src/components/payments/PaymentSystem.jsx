import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CreditCard,
  Shield,
  CheckCircle,
  AlertCircle,
  Clock,
  TrendingUp,
  Zap,
  Crown,
  Star,
  Users,
  BookOpen,
  Mic,
  Headphones,
  Film,
  Target,
  Award,
  Calendar,
  Download,
  RefreshCw,
  ChevronRight,
  ChevronLeft,
  Plus,
  Minus,
  X,
  Info,
  HelpCircle,
  Mail,
  Phone,
  MapPin,
  User,
  Lock,
  Eye,
  EyeOff,
  Wallet,
  Banknote,
  Smartphone,
  Globe,
  Flag,
  Package,
  Gift,
  Sparkles,
  Rocket,
  Trophy,
  Gem,
  BarChart3,
  Building,
  Edit,
  MessageSquare
} from 'lucide-react';
import { cn } from '../../utils/cn';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';

const PaymentSystem = () => {
  const [activeTab, setActiveTab] = useState('plans');
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [billingCycle, setBillingCycle] = useState('monthly'); // monthly, annual
  const [showCheckout, setShowCheckout] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card'); // card, bank, wallet
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [processingPayment, setProcessingPayment] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  
  // Form data
  const [cardData, setCardData] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: '',
    saveCard: false
  });
  
  const [billingInfo, setBillingInfo] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    country: '',
    zipCode: '',
    phone: ''
  });

  // Subscription plans
  const [plans] = useState([
    {
      id: 'free',
      name: 'Free',
      description: 'Perfect for getting started',
      price: 0,
      annualPrice: 0,
      currency: 'USD',
      features: [
        'Basic lessons (A1-B1)',
        'Limited vocabulary',
        'Community access',
        'Daily streak tracking',
        'Basic progress reports',
        '5MB storage'
      ],
      highlighted: false,
      icon: Package,
      color: 'gray',
      buttonText: 'Get Started',
      popular: false
    },
    {
      id: 'premium',
      name: 'Premium',
      description: 'Most popular for serious learners',
      price: 9.99,
      annualPrice: 99.99, // 2 months free
      currency: 'USD',
      features: [
        'All lessons (A1-C2)',
        'Unlimited vocabulary',
        'AI speaking practice',
        'Interactive movies',
        'Personalized learning path',
        'Priority support',
        'Download certificates',
        '50MB storage',
        'No ads',
        'Offline mode'
      ],
      highlighted: true,
      icon: Crown,
      color: 'blue',
      buttonText: 'Start Free Trial',
      popular: true,
      trialDays: 14
    },
    {
      id: 'professional',
      name: 'Professional',
      description: 'For professionals and teams',
      price: 19.99,
      annualPrice: 199.99, // 2 months free
      currency: 'USD',
      features: [
        'Everything in Premium',
        'Live teacher sessions',
        '1-on-1 coaching',
        'Custom study plans',
        'Advanced analytics',
        'Priority booking',
        'Corporate features',
        '500MB storage',
        'API access',
        'Team management'
      ],
      highlighted: false,
      icon: Trophy,
      color: 'purple',
      buttonText: 'Contact Sales',
      popular: false,
      trialDays: 14
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      description: 'Custom solutions for organizations',
      price: null, // Custom pricing
      annualPrice: null,
      currency: 'USD',
      features: [
        'Everything in Professional',
        'Unlimited users',
        'Custom integrations',
        'Dedicated support',
        'White-label options',
        'Advanced security',
        'Unlimited storage',
        'Custom features',
        'SLA guarantee',
        'On-premise deployment'
      ],
      highlighted: false,
      icon: Building,
      color: 'gold',
      buttonText: 'Contact Sales',
      popular: false
    }
  ]);

  // Add-ons
  const [addOns] = useState([
    {
      id: 'extra-storage',
      name: 'Extra Storage',
      description: 'Additional 1GB of cloud storage',
      price: 2.99,
      currency: 'USD',
      icon: Package,
      category: 'storage'
    },
    {
      id: 'live-sessions',
      name: 'Extra Live Sessions',
      description: '5 additional 1-hour live sessions',
      price: 49.99,
      currency: 'USD',
      icon: Users,
      category: 'sessions'
    },
    {
      id: 'certificates',
      name: 'Premium Certificates',
      description: 'Official CEFR certificates with verification',
      price: 29.99,
      currency: 'USD',
      icon: Award,
      category: 'certificates'
    }
  ]);

  // Payment history
  const [paymentHistory] = useState([
    {
      id: 1,
      date: '2024-01-28',
      description: 'Premium Monthly Subscription',
      amount: 9.99,
      currency: 'USD',
      status: 'completed',
      method: 'card',
      cardLast4: '4242',
      invoice: 'INV-2024-001'
    },
    {
      id: 2,
      date: '2024-01-15',
      description: 'Premium Monthly Subscription',
      amount: 9.99,
      currency: 'USD',
      status: 'completed',
      method: 'card',
      cardLast4: '4242',
      invoice: 'INV-2024-002'
    },
    {
      id: 3,
      date: '2024-01-01',
      description: 'Premium Monthly Subscription',
      amount: 9.99,
      currency: 'USD',
      status: 'completed',
      method: 'card',
      cardLast4: '4242',
      invoice: 'INV-2024-003'
    }
  ]);

  // Usage statistics
  const [usageStats] = useState({
    storage: { used: 25, total: 50, unit: 'MB' },
    lessons: { used: 89, total: 'unlimited' },
    liveSessions: { used: 2, total: 5, unit: 'sessions' },
    certificates: { used: 3, total: 'unlimited' }
  });

  const countries = [
    { code: 'US', name: 'United States' },
    { code: 'GB', name: 'United Kingdom' },
    { code: 'CA', name: 'Canada' },
    { code: 'AU', name: 'Australia' },
    { code: 'DE', name: 'Germany' },
    { code: 'FR', name: 'France' },
    { code: 'JP', name: 'Japan' },
    { code: 'KR', name: 'South Korea' },
    { code: 'CN', name: 'China' },
    { code: 'IN', name: 'India' },
    { code: 'BR', name: 'Brazil' },
    { code: 'MX', name: 'Mexico' }
  ];

  const getPlanPrice = (plan) => {
    if (!plan.price) return 'Custom';
    const price = billingCycle === 'annual' && plan.annualPrice ? plan.annualPrice : plan.price;
    return price === 0 ? 'Free' : `${plan.currency} ${price}/${billingCycle === 'annual' ? 'year' : 'month'}`;
  };

  const getPlanSavings = (plan) => {
    if (!plan.price || !plan.annualPrice) return null;
    const monthlyTotal = plan.price * 12;
    const savings = monthlyTotal - plan.annualPrice;
    const percentage = Math.round((savings / monthlyTotal) * 100);
    return { amount: savings, percentage };
  };

  const handlePlanSelect = (plan) => {
    if (plan.id === 'enterprise') {
      // Open contact form or redirect to sales page
      return;
    }
    setSelectedPlan(plan);
    setShowCheckout(true);
  };

  const handlePayment = async () => {
    setProcessingPayment(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setProcessingPayment(false);
      setShowPaymentForm(false);
      setShowSuccessModal(true);
      setShowCheckout(false);
    }, 3000);
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiry = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.slice(0, 2) + '/' + v.slice(2, 4);
    }
    return v;
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Payment & Billing</h1>
        <p className="text-gray-600">
          Manage your subscription, payment methods, and billing information
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200 mb-8">
        <nav className="flex space-x-8">
          {[
            { id: 'plans', label: 'Plans', icon: Package },
            { id: 'billing', label: 'Billing', icon: CreditCard },
            { id: 'usage', label: 'Usage', icon: BarChart3 },
            { id: 'history', label: 'History', icon: Clock }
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

      {/* Plans Tab */}
      {activeTab === 'plans' && (
        <div>
          {/* Billing Cycle Toggle */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center space-x-4">
              <span className={cn(
                "text-lg font-medium",
                billingCycle === 'monthly' ? 'text-gray-900' : 'text-gray-500'
              )}>
                Monthly
              </span>
              <button
                onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
                className={cn(
                  "w-14 h-7 rounded-full transition-colors",
                  billingCycle === 'annual' ? "bg-primary-500" : "bg-gray-300"
                )}
              >
                <div
                  className={cn(
                    "w-6 h-6 bg-white rounded-full transition-transform shadow-md",
                    billingCycle === 'annual' ? "translate-x-7" : "translate-x-1"
                  )}
                />
              </button>
              <span className={cn(
                "text-lg font-medium",
                billingCycle === 'annual' ? 'text-gray-900' : 'text-gray-500'
              )}>
                Annual
              </span>
              {billingCycle === 'annual' && (
                <Badge variant="success" className="ml-2">
                  Save 20%
                </Badge>
              )}
            </div>
          </div>

          {/* Plans Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {plans.map((plan) => {
              const Icon = plan.icon;
              const savings = getPlanSavings(plan);
              
              return (
                <motion.div
                  key={plan.id}
                  whileHover={{ y: -4 }}
                  className={cn(
                    "relative",
                    plan.highlighted && "transform scale-105"
                  )}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-4 py-1">
                        Most Popular
                      </Badge>
                    </div>
                  )}
                  
                  <Card className={cn(
                    "h-full p-6",
                    plan.highlighted 
                      ? "border-2 border-primary-500 shadow-2xl bg-gradient-to-b from-white to-primary-50" 
                      : "border border-gray-200"
                  )}>
                    <div className="text-center mb-6">
                      <div className={cn(
                        "w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4",
                        plan.color === 'gray' ? "bg-gray-100" :
                        plan.color === 'blue' ? "bg-blue-100" :
                        plan.color === 'purple' ? "bg-purple-100" :
                        "bg-yellow-100"
                      )}>
                        <Icon className={cn(
                          "w-8 h-8",
                          plan.color === 'gray' ? "text-gray-600" :
                          plan.color === 'blue' ? "text-blue-600" :
                          plan.color === 'purple' ? "text-purple-600" :
                          "text-yellow-600"
                        )} />
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                      <p className="text-gray-600 text-sm mb-4">{plan.description}</p>
                      
                      <div className="mb-4">
                        <div className="text-3xl font-bold text-gray-900">
                          {getPlanPrice(plan)}
                        </div>
                        {savings && (
                          <div className="text-sm text-green-600 mt-1">
                            Save {savings.currency} {savings.amount} ({savings.percentage}%)
                          </div>
                        )}
                      </div>
                      
                      {plan.trialDays && (
                        <div className="text-sm text-gray-500 mb-4">
                          {plan.trialDays} days free trial
                        </div>
                      )}
                    </div>
                    
                    <div className="space-y-3 mb-6">
                      {plan.features.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <Button
                      onClick={() => handlePlanSelect(plan)}
                      className={cn(
                        "w-full",
                        plan.highlighted 
                          ? "bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600" 
                          : ""
                      )}
                      variant={plan.highlighted ? "primary" : "outline"}
                    >
                      {plan.buttonText}
                    </Button>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Add-ons */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Enhance Your Plan</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {addOns.map((addOn) => {
                const Icon = addOn.icon;
                return (
                  <Card key={addOn.id} className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-gray-600" />
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-2">{addOn.name}</h3>
                        <p className="text-gray-600 text-sm mb-3">{addOn.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-gray-900">
                            {addOn.currency} {addOn.price}
                          </span>
                          <Button size="sm" variant="outline">
                            Add to Plan
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {[
                {
                  question: "Can I change my plan anytime?",
                  answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately and we'll prorate any differences."
                },
                {
                  question: "What payment methods do you accept?",
                  answer: "We accept all major credit cards, debit cards, PayPal, and bank transfers for annual plans."
                },
                {
                  question: "Is there a contract or commitment?",
                  answer: "No, our plans are month-to-month. You can cancel anytime without penalties. Annual plans offer better pricing but no commitment."
                },
                {
                  question: "Can I get a refund?",
                  answer: "We offer a 30-day money-back guarantee for all paid plans. If you're not satisfied, contact us for a full refund."
                }
              ].map((faq, index) => (
                <Card key={index} className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Billing Tab */}
      {activeTab === 'billing' && (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Current Plan */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Current Plan</h3>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Crown className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Premium</h4>
                    <p className="text-gray-600 text-sm">Monthly subscription</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">$9.99</div>
                  <div className="text-sm text-gray-500">per month</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Next billing date</span>
                <span className="font-medium">February 28, 2024</span>
              </div>
              
              <div className="flex space-x-3 mt-4">
                <Button variant="outline" className="flex-1">
                  Change Plan
                </Button>
                <Button variant="outline" className="flex-1">
                  Cancel Subscription
                </Button>
              </div>
            </Card>

            {/* Payment Methods */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Payment Methods</h3>
                <Button size="sm" onClick={() => setShowPaymentForm(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Method
                </Button>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <CreditCard className="w-5 h-5 text-gray-400" />
                    <div>
                      <div className="font-medium text-gray-900">•••• 4242</div>
                      <div className="text-sm text-gray-500">Expires 12/25</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Badge variant="success" size="sm">Default</Badge>
                    <Button variant="ghost" size="sm">
                      <Edit className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Smartphone className="w-5 h-5 text-gray-400" />
                    <div>
                      <div className="font-medium text-gray-900">PayPal</div>
                      <div className="text-sm text-gray-500">john@example.com</div>
                    </div>
                  </div>
                  
                  <Button variant="ghost" size="sm">
                    <Edit className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>

            {/* Billing Information */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Billing Information</h3>
                <Button variant="ghost" size="sm">
                  <Edit className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <User className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-700">John Doe</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-700">john@example.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-700">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-700">123 Main St, New York, NY 10001</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Billing Overview</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">This Month</span>
                  <span className="font-medium">$9.99</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Last Month</span>
                  <span className="font-medium">$9.99</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total This Year</span>
                  <span className="font-medium">$119.88</span>
                </div>
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Download Invoices
                </Button>
                <Button variant="outline" size="sm" className="w-full">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Update Payment Method
                </Button>
                <Button variant="outline" size="sm" className="w-full">
                  <HelpCircle className="w-4 h-4 mr-2" />
                  Get Help
                </Button>
              </div>
            </Card>

            {/* Support */}
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Need Help?</h3>
              <p className="text-gray-600 text-sm mb-4">
                Our support team is here to help with any billing questions.
              </p>
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full">
                  <Mail className="w-4 h-4 mr-2" />
                  Email Support
                </Button>
                <Button variant="outline" size="sm" className="w-full">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Live Chat
                </Button>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Usage Tab */}
      {activeTab === 'usage' && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Usage Statistics</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {Object.entries(usageStats).map(([key, stats]) => (
              <Card key={key} className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </h3>
                  <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                    {key === 'storage' && <Package className="w-4 h-4 text-gray-600" />}
                    {key === 'lessons' && <BookOpen className="w-4 h-4 text-gray-600" />}
                    {key === 'liveSessions' && <Users className="w-4 h-4 text-gray-600" />}
                    {key === 'certificates' && <Award className="w-4 h-4 text-gray-600" />}
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="text-2xl font-bold text-gray-900">
                    {stats.used}
                    {stats.unit && ` ${stats.unit}`}
                  </div>
                  <div className="text-sm text-gray-500">
                    of {stats.total === 'unlimited' ? 'unlimited' : `${stats.total} ${stats.unit || ''}`}
                  </div>
                </div>
                
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary-500 transition-all duration-300"
                    style={{ 
                      width: `${stats.total === 'unlimited' ? Math.min((stats.used / 100) * 100, 30) : (stats.used / stats.total) * 100}%` 
                    }}
                  />
                </div>
              </Card>
            ))}
          </div>

          {/* Detailed Usage */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Detailed Usage</h3>
            
            <div className="space-y-4">
              {[
                {
                  category: 'Lessons Completed',
                  items: ['Grammar Basics', 'Vocabulary Builder', 'Speaking Practice', 'Reading Comprehension'],
                  usage: 89,
                  limit: 'unlimited'
                },
                {
                  category: 'AI Features',
                  items: ['Speaking Analysis', 'Writing Feedback', 'Pronunciation Practice'],
                  usage: 156,
                  limit: 500
                },
                {
                  category: 'Content Downloads',
                  items: ['PDF Lessons', 'Audio Files', 'Video Content'],
                  usage: 23,
                  limit: 100
                }
              ].map((category, index) => (
                <div key={index} className="border-b border-gray-200 pb-4 last:border-0">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-gray-900">{category.category}</h4>
                    <span className="text-sm text-gray-500">
                      {category.usage} of {category.limit === 'unlimited' ? 'unlimited' : category.limit}
                    </span>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((item, itemIndex) => (
                      <Badge key={itemIndex} variant="outline" size="sm">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* History Tab */}
      {activeTab === 'history' && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Payment History</h2>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Download All
            </Button>
          </div>
          
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Description
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Method
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Invoice
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {paymentHistory.map((payment) => (
                    <tr key={payment.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {new Date(payment.date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {payment.description}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {payment.currency} {payment.amount}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <div className="flex items-center space-x-2">
                          {payment.method === 'card' && <CreditCard className="w-4 h-4 text-gray-400" />}
                          <span>•••• {payment.cardLast4}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge variant={payment.status === 'completed' ? 'success' : 'warning'} size="sm">
                          {payment.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {payment.invoice}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default PaymentSystem;
