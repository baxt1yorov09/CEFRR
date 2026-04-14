import React from 'react'
import { Bell, Clock, Mail, Home } from 'lucide-react'

const MaintenancePage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* Maintenance Illustration */}
        <div className="mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center">
              <Clock className="w-10 h-10 text-yellow-600" />
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900">Under Maintenance</div>
          <p className="text-gray-600 mt-2">
            We're currently performing scheduled maintenance to improve our service.
          </p>
        </div>

        {/* Maintenance Details */}
        <div className="mb-8 p-4 bg-yellow-50 rounded-lg">
          <div className="flex items-center justify-center mb-2">
            <Bell className="w-5 h-5 text-yellow-600 mr-2" />
            <span className="text-sm font-medium text-yellow-900">Expected Downtime</span>
          </div>
          <p className="text-sm text-yellow-800">
            2:00 AM - 4:00 AM EST
          </p>
          <p className="text-xs text-yellow-600 mt-1">
            We'll be back online shortly. Thank you for your patience!
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-yellow-500 h-2 rounded-full animate-pulse" style={{ width: '65%' }}></div>
          </div>
          <p className="text-xs text-gray-500 mt-2">65% Complete</p>
        </div>

        {/* Contact Information */}
        <div className="mb-8 p-4 bg-blue-50 rounded-lg">
          <div className="flex items-center justify-center mb-2">
            <Mail className="w-5 h-5 text-blue-600 mr-2" />
            <span className="text-sm font-medium text-blue-900">Need Immediate Help?</span>
          </div>
          <p className="text-sm text-blue-800 mb-3">
            Our support team is available during maintenance.
          </p>
          <div className="space-y-2">
            <a
              href="mailto:support@cefr-learning.com"
              className="block text-sm text-blue-600 hover:text-blue-700 underline"
            >
              support@cefr-learning.com
            </a>
            <a
              href="tel:+1-555-123-4567"
              className="block text-sm text-blue-600 hover:text-blue-700 underline"
            >
              +1 (555) 123-4567
            </a>
          </div>
        </div>

        {/* Return Button */}
        <button
          onClick={() => window.location.reload()}
          className="w-full flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors mb-4"
        >
          <Home className="w-4 h-4 mr-2" />
          Check Status
        </button>

        {/* Updates */}
        <div className="mt-6">
          <p className="text-xs text-gray-500">
            Follow us on Twitter for real-time updates:{' '}
            <a
              href="https://twitter.com/cefrlearning"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-700 underline"
            >
              @cefrlearning
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default MaintenancePage
