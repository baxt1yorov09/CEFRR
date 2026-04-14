import React from 'react'
import { Link } from 'react-router-dom'
import { Home, RefreshCw, AlertTriangle, Mail } from 'lucide-react'

const ServerErrorPage = () => {
  const handleRefresh = () => {
    window.location.reload()
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* Error Illustration */}
        <div className="mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-10 h-10 text-red-600" />
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900">Server Error</div>
          <p className="text-gray-600 mt-2">
            Something went wrong on our end. We're working to fix it.
          </p>
        </div>

        {/* Error Details */}
        <div className="mb-8 p-4 bg-red-50 rounded-lg">
          <p className="text-sm text-red-800">
            Error Code: 500
          </p>
          <p className="text-xs text-red-600 mt-1">
            Our team has been notified of this issue.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <button
            onClick={handleRefresh}
            className="w-full flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Try Again
          </button>
          
          <Link
            to="/dashboard"
            className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Home className="w-4 h-4 mr-2" />
            Go to Dashboard
          </Link>
        </div>

        {/* Contact Support */}
        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <div className="flex items-center justify-center mb-2">
            <Mail className="w-5 h-5 text-blue-600 mr-2" />
            <span className="text-sm font-medium text-blue-900">Still having trouble?</span>
          </div>
          <p className="text-sm text-blue-800 mb-3">
            Contact our support team for immediate assistance.
          </p>
          <Link
            to="/support"
            className="text-sm text-blue-600 hover:text-blue-700 underline"
          >
            Contact Support
          </Link>
        </div>

        {/* Status Check */}
        <div className="mt-6">
          <p className="text-xs text-gray-500">
            You can check our system status at{' '}
            <a
              href="https://status.cefr-learning.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-700 underline"
            >
              status.cefr-learning.com
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default ServerErrorPage
