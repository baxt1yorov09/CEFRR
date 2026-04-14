import React from 'react'
import { Link } from 'react-router-dom'
import { Home, ArrowLeft, Search, HelpCircle } from 'lucide-react'

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* 404 Illustration */}
        <div className="mb-8">
          <div className="text-9xl font-bold text-gray-300">404</div>
          <div className="text-2xl font-semibold text-gray-900 mt-4">Page Not Found</div>
          <p className="text-gray-600 mt-2">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <Link
            to="/dashboard"
            className="w-full flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Home className="w-4 h-4 mr-2" />
            Go to Dashboard
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </button>
        </div>

        {/* Help Section */}
        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <div className="flex items-center justify-center mb-2">
            <HelpCircle className="w-5 h-5 text-blue-600 mr-2" />
            <span className="text-sm font-medium text-blue-900">Need Help?</span>
          </div>
          <p className="text-sm text-blue-800 mb-3">
            If you believe this is an error, please contact our support team.
          </p>
          <div className="flex space-x-2">
            <Link
              to="/support"
              className="text-xs text-blue-600 hover:text-blue-700 underline"
            >
              Contact Support
            </Link>
            <span className="text-xs text-blue-400">•</span>
            <Link
              to="/help"
              className="text-xs text-blue-600 hover:text-blue-700 underline"
            >
              Help Center
            </Link>
          </div>
        </div>

        {/* Search Suggestion */}
        <div className="mt-6">
          <p className="text-sm text-gray-600 mb-2">Try searching for what you're looking for:</p>
          <Link
            to="/search"
            className="inline-flex items-center text-sm text-blue-600 hover:text-blue-700"
          >
            <Search className="w-4 h-4 mr-1" />
            Search
          </Link>
        </div>
      </div>
    </div>
  )
}

export default NotFoundPage
