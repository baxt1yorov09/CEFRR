import React from 'react'
import { Link } from 'react-router-dom'
import { FileText, AlertCircle, Users, CreditCard } from 'lucide-react'

const TermsPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <FileText className="w-16 h-16 mx-auto mb-4" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Terms of Service
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Please read these terms carefully before using our CEFR English Learning Platform.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-8">
              Last updated: January 15, 2024
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Acceptance of Terms</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  By accessing and using the CEFR English Learning Platform ("Service"), you accept and 
                  agree to be bound by the terms and provision of this agreement. If you do not agree 
                  to abide by the above, please do not use this service.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Description of Service</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Our platform provides comprehensive English language learning services following the 
                  Common European Framework of Reference for Languages (CEFR). This includes:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Interactive lessons and exercises</li>
                  <li>Vocabulary building tools</li>
                  <li>Speaking practice with AI</li>
                  <li>Reading comprehension materials</li>
                  <li>Writing assistance and feedback</li>
                  <li>Progress tracking and analytics</li>
                  <li>Certification upon completion</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Users className="w-6 h-6 mr-2 text-blue-600" />
                3. User Accounts
              </h2>
              <div className="space-y-4 text-gray-700">
                <h3 className="text-lg font-semibold text-gray-900">Registration</h3>
                <p>
                  To access certain features of the Service, you must register for an account. You agree to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Provide accurate, current, and complete information</li>
                  <li>Maintain and update your account information</li>
                  <li>Keep your password secure and confidential</li>
                  <li>Accept responsibility for all activities under your account</li>
                </ul>
                
                <h3 className="text-lg font-semibold text-gray-900 mt-4">Account Termination</h3>
                <p>
                  We reserve the right to suspend or terminate accounts that violate these terms or 
                  engage in fraudulent or harmful activities.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Acceptable Use</h2>
              <div className="space-y-4 text-gray-700">
                <p>You agree to use the Service only for lawful purposes and in accordance with these Terms. 
                You agree not to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Share your account credentials with others</li>
                  <li>Use the Service for any illegal or unauthorized purpose</li>
                  <li>Interfere with or disrupt the Service or servers</li>
                  <li>Attempt to gain unauthorized access to our systems</li>
                  <li>Reproduce, duplicate, or copy any content without permission</li>
                  <li>Upload or transmit malicious code or viruses</li>
                  <li>Harass, abuse, or harm other users</li>
                  <li>Violate any applicable laws or regulations</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Intellectual Property</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  The Service and its original content, features, and functionality are owned by 
                  CEFR Learning Platform and are protected by international copyright, trademark, 
                  patent, trade secret, and other intellectual property laws.
                </p>
                <p>
                  You may not modify, reproduce, distribute, create derivative works, publicly display, 
                  or publicly perform any part of the Service without our prior written consent.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <CreditCard className="w-6 h-6 mr-2 text-blue-600" />
                6. Subscription and Payment
              </h2>
              <div className="space-y-4 text-gray-700">
                <h3 className="text-lg font-semibold text-gray-900">Subscription Plans</h3>
                <p>
                  We offer various subscription plans with different features and pricing. Subscription 
                  fees are charged in advance on a recurring basis (monthly or annually).
                </p>
                
                <h3 className="text-lg font-semibold text-gray-900 mt-4">Payment Terms</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>All payments are processed securely through third-party payment processors</li>
                  <li>Subscription fees are non-refundable except as required by law</li>
                  <li>We may change pricing with 30 days notice</li>
                  <li>You can cancel your subscription at any time</li>
                </ul>
                
                <h3 className="text-lg font-semibold text-gray-900 mt-4">Refund Policy</h3>
                <p>
                  We offer a 30-day money-back guarantee for new subscriptions. After this period, 
                  refunds are provided at our discretion and may be subject to review.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Privacy</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Your privacy is important to us. Please review our Privacy Policy, which also governs 
                  your use of the Service, to understand our practices regarding the collection and use 
                  of your information.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Service Availability</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  We strive to maintain high service availability but cannot guarantee uninterrupted 
                  access. We may temporarily suspend the Service for maintenance, updates, or other 
                  operational reasons.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <AlertCircle className="w-6 h-6 mr-2 text-blue-600" />
                9. Disclaimers and Limitations
              </h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  The Service is provided on an "AS IS" and "AS AVAILABLE" basis. We make no warranties, 
                  expressed or implied, and hereby disclaim all warranties including without limitation, 
                  implied warranties of merchantability, fitness for a particular purpose, and non-infringement.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Limitation of Liability</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  In no event shall CEFR Learning Platform, its directors, employees, partners, agents, 
                  suppliers, or affiliates be liable for any indirect, incidental, special, consequential, 
                  or punitive damages, including without limitation, loss of profits, data, use, goodwill, 
                  or other intangible losses, resulting from your use of the Service.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Governing Law</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  These Terms shall be interpreted and governed by the laws of the jurisdiction in which 
                  CEFR Learning Platform operates, without regard to conflict of law provisions.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Changes to Terms</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  We reserve the right to modify these Terms at any time. If we make material changes, 
                  we will notify you by email or by posting a notice on our site prior to the change 
                  becoming effective.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">13. Contact Information</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  If you have any questions about these Terms of Service, please contact us:
                </p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p><strong>Email:</strong> legal@cefrlearning.com</p>
                  <p><strong>Address:</strong> 123 Learning Street, Education City, EC 12345</p>
                  <p><strong>Phone:</strong> +1 (555) 123-4567</p>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-8">
          <Link
            to="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}

export default TermsPage
