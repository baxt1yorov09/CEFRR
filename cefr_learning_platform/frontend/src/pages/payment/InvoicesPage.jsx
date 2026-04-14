import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FileText, Download, Calendar, DollarSign, Search, Filter, Eye, CheckCircle, Clock, AlertCircle, TrendingUp } from 'lucide-react'
import { toast } from 'react-hot-toast'

const InvoicesPage = () => {
  const [invoices, setInvoices] = useState([])
  const [userStats, setUserStats] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedPeriod, setSelectedPeriod] = useState('all')
  const [isLoading, setIsLoading] = useState(true)

  const statuses = ['all', 'paid', 'pending', 'failed', 'cancelled']
  const periods = ['all', 'this-month', 'last-month', 'last-3-months', 'this-year']

  useEffect(() => {
    fetchInvoicesData()
  }, [])

  useEffect(() => {
    filterInvoices()
  }, [invoices, searchTerm, selectedStatus, selectedPeriod])

  const fetchInvoicesData = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockStats = {
        totalInvoices: 24,
        totalSpent: 2340.50,
        averageMonthly: 195.04,
        pendingAmount: 39.98,
        failedAmount: 0,
        nextBillingDate: '2024-02-15T00:00:00Z'
      }

      const mockInvoices = [
        {
          id: 1,
          invoiceNumber: 'INV-2024-001',
          planName: 'Premium',
          billingCycle: 'monthly',
          amount: 19.99,
          currency: 'USD',
          status: 'paid',
          issueDate: '2024-01-15T00:00:00Z',
          dueDate: '2024-01-15T00:00:00Z',
          paidDate: '2024-01-15T00:05:00Z',
          paymentMethod: 'card',
          paymentDetails: {
            cardType: 'Visa',
            last4: '4242'
          },
          description: 'Premium Plan - Monthly Subscription',
          items: [
            {
              name: 'Premium Plan',
              quantity: 1,
              unitPrice: 19.99,
              total: 19.99
            }
          ],
          tax: 1.60,
          total: 21.59
        },
        {
          id: 2,
          invoiceNumber: 'INV-2024-002',
          planName: 'Premium',
          billingCycle: 'monthly',
          amount: 19.99,
          currency: 'USD',
          status: 'paid',
          issueDate: '2023-12-15T00:00:00Z',
          dueDate: '2023-12-15T00:00:00Z',
          paidDate: '2023-12-15T00:03:00Z',
          paymentMethod: 'paypal',
          cardType: null,
          last4: null,
          description: 'Premium Plan - Monthly Subscription',
          items: [
            {
              name: 'Premium Plan',
              quantity: 1,
              unitPrice: 19.99,
              total: 19.99
            }
          ],
          tax: 1.60,
          total: 21.59
        },
        {
          id: 3,
          invoiceNumber: 'INV-2024-003',
          planName: 'Pro',
          billingCycle: 'yearly',
          amount: 399.99,
          currency: 'USD',
          status: 'pending',
          issueDate: '2024-01-01T00:00:00Z',
          dueDate: '2024-01-01T00:00:00Z',
          paidDate: null,
          paymentMethod: null,
          cardType: null,
          last4: null,
          description: 'Pro Plan - Yearly Subscription',
          items: [
            {
              name: 'Pro Plan',
              quantity: 1,
              unitPrice: 399.99,
              total: 399.99
            }
          ],
          tax: 32.00,
          total: 431.99
        },
        {
          id: 4,
          invoiceNumber: 'INV-2023-012',
          planName: 'Premium',
          billingCycle: 'monthly',
          amount: 19.99,
          currency: 'USD',
          status: 'paid',
          issueDate: '2023-11-15T00:00:00Z',
          dueDate: '2023-11-15T00:00:00Z',
          paidDate: '2023-11-15T00:02:00Z',
          paymentMethod: 'card',
          cardType: 'Mastercard',
          last4: '5555',
          description: 'Premium Plan - Monthly Subscription',
          items: [
            {
              name: 'Premium Plan',
              quantity: 1,
              unitPrice: 19.99,
              total: 19.99
            }
          ],
          tax: 1.60,
          total: 21.59
        },
        {
          id: 5,
          invoiceNumber: 'INV-2023-011',
          planName: 'Premium',
          billingCycle: 'monthly',
          amount: 19.99,
          currency: 'USD',
          status: 'failed',
          issueDate: '2023-10-15T00:00:00Z',
          dueDate: '2023-10-15T00:00:00Z',
          paidDate: null,
          paymentMethod: 'card',
          cardType: 'Visa',
          last4: '1234',
          description: 'Premium Plan - Monthly Subscription',
          items: [
            {
              name: 'Premium Plan',
              quantity: 1,
              unitPrice: 19.99,
              total: 19.99
            }
          ],
          tax: 1.60,
          total: 21.59,
          failureReason: 'Insufficient funds'
        },
        {
          id: 6,
          invoiceNumber: 'INV-2023-010',
          planName: 'Premium',
          billingCycle: 'monthly',
          amount: 19.99,
          currency: 'USD',
          status: 'cancelled',
          issueDate: '2023-09-15T00:00:00Z',
          dueDate: '2023-09-15T00:00:00Z',
          paidDate: null,
          paymentMethod: null,
          cardType: null,
          last4: null,
          description: 'Premium Plan - Monthly Subscription (Cancelled)',
          items: [
            {
              name: 'Premium Plan',
              quantity: 1,
              unitPrice: 19.99,
              total: 19.99
            }
          ],
          tax: 1.60,
          total: 21.59,
          cancellationReason: 'User requested cancellation'
        }
      ]
      
      setInvoices(mockInvoices)
      setUserStats(mockStats)
    } catch (error) {
      toast.error('Failed to load invoices')
    } finally {
      setIsLoading(false)
    }
  }

  const filterInvoices = () => {
    let filtered = invoices

    if (searchTerm) {
      filtered = filtered.filter(invoice =>
        invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        invoice.planName.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedStatus !== 'all') {
      filtered = filtered.filter(invoice => invoice.status === selectedStatus)
    }

    if (selectedPeriod !== 'all') {
      const now = new Date()
      let startDate

      switch (selectedPeriod) {
        case 'this-month':
          startDate = new Date(now.getFullYear(), now.getMonth(), 1)
          break
        case 'last-month':
          startDate = new Date(now.getFullYear(), now.getMonth() - 1, 1)
          break
        case 'last-3-months':
          startDate = new Date(now.getFullYear(), now.getMonth() - 3, 1)
          break
        case 'this-year':
          startDate = new Date(now.getFullYear(), 0, 1)
          break
      }

      filtered = filtered.filter(invoice => new Date(invoice.issueDate) >= startDate)
    }

    return filtered.sort((a, b) => new Date(b.issueDate) - new Date(a.issueDate))
  }

  const handleDownloadInvoice = async (invoiceId) => {
    try {
      // Simulate invoice download
      await new Promise(resolve => setTimeout(resolve, 1000))
      toast.success('Invoice downloaded successfully!')
    } catch (error) {
      toast.error('Failed to download invoice')
    }
  }

  const handleRetryPayment = async (invoiceId) => {
    try {
      // Simulate payment retry
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      setInvoices(prev => prev.map(invoice =>
        invoice.id === invoiceId
          ? { ...invoice, status: 'paid', paidDate: new Date().toISOString() }
          : invoice
      ))
      
      toast.success('Payment successful!')
    } catch (error) {
      toast.error('Failed to process payment')
    }
  }

  const getStatusColor = (status) => {
    const colors = {
      'paid': 'bg-green-100 text-green-800',
      'pending': 'bg-yellow-100 text-yellow-800',
      'failed': 'bg-red-100 text-red-800',
      'cancelled': 'bg-gray-100 text-gray-800'
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }

  const getStatusIcon = (status) => {
    const icons = {
      'paid': <CheckCircle className="w-4 h-4" />,
      'pending': <Clock className="w-4 h-4" />,
      'failed': <AlertCircle className="w-4 h-4" />,
      'cancelled': <AlertCircle className="w-4 h-4" />
    }
    return icons[status] || <FileText className="w-4 h-4" />
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const filteredInvoices = filterInvoices()

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Invoices</h1>
            <p className="text-gray-600 mt-1">Manage your subscription payments and billing history</p>
          </div>
          <Link
            to="/subscription"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Manage Subscription
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Invoices</p>
                <p className="text-2xl font-bold text-gray-900">{userStats.totalInvoices}</p>
              </div>
              <FileText className="w-8 h-8 text-blue-500" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Spent</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(userStats.totalSpent)}</p>
              </div>
              <DollarSign className="w-8 h-8 text-green-500" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Pending Amount</p>
                <p className="text-2xl font-bold text-yellow-600">{formatCurrency(userStats.pendingAmount)}</p>
              </div>
              <Clock className="w-8 h-8 text-yellow-500" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Avg Monthly</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(userStats.averageMonthly)}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-purple-500" />
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex flex-wrap gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search invoices..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Status:</span>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Period:</span>
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {periods.map(period => (
                  <option key={period} value={period}>
                    {period.charAt(0).toUpperCase() + period.slice(1).replace('-', ' ')}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Invoices Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Invoice Number
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Plan
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Billing Cycle
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Issue Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredInvoices.map((invoice) => (
                  <tr key={invoice.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{invoice.invoiceNumber}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{invoice.planName}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900 capitalize">{invoice.billingCycle}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{formatCurrency(invoice.amount)}</div>
                      <div className="text-xs text-gray-500">+{formatCurrency(invoice.tax)} tax</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(invoice.status)}`}>
                        {getStatusIcon(invoice.status)}
                        <span className="ml-1 capitalize">{invoice.status}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatDate(invoice.issueDate)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleDownloadInvoice(invoice.id)}
                          className="text-blue-600 hover:text-blue-800"
                          title="Download Invoice"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        {invoice.status === 'pending' && (
                          <button
                            onClick={() => navigate(`/payment/checkout?invoice=${invoice.id}`)}
                            className="text-green-600 hover:text-green-800"
                            title="Pay Now"
                          >
                            <DollarSign className="w-4 h-4" />
                          </button>
                        )}
                        {invoice.status === 'failed' && (
                          <button
                            onClick={() => handleRetryPayment(invoice.id)}
                            className="text-orange-600 hover:text-orange-800"
                            title="Retry Payment"
                          >
                            <TrendingUp className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          className="text-gray-600 hover:text-gray-800"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredInvoices.length === 0 && (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No invoices found</h3>
            <p className="text-gray-600">
              {selectedStatus !== 'all' || selectedPeriod !== 'all' || searchTerm
                ? 'Try adjusting your filters'
                : 'Your invoices will appear here once you subscribe to a paid plan'
              }
            </p>
          </div>
        )}

        {/* Next Billing Reminder */}
        {userStats.nextBillingDate && (
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Calendar className="w-5 h-5 text-blue-600 mr-3" />
                <div>
                  <h3 className="text-lg font-semibold text-blue-900">Next Billing Date</h3>
                  <p className="text-blue-700">
                    {formatDate(userStats.nextBillingDate)}
                  </p>
                </div>
              </div>
              <Link
                to="/subscription"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Manage Subscription
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default InvoicesPage
