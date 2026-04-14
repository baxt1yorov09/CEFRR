import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Coins, ShoppingCart, Star, Clock, Filter, Search, Sparkles, Gift, Crown, Zap, Heart, BookOpen, Trophy, Target } from 'lucide-react'
import { toast } from 'react-hot-toast'

const CoinShopPage = () => {
  const [products, setProducts] = useState([])
  const [userCoins, setUserCoins] = useState(0)
  const [userPurchases, setUserPurchases] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedPriceRange, setSelectedPriceRange] = useState('all')
  const [isLoading, setIsLoading] = useState(true)
  const [showPurchaseModal, setShowPurchaseModal] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)

  const categories = ['all', 'power-ups', 'customization', 'content', 'boosts', 'special']
  const priceRanges = ['all', '0-100', '101-500', '501-1000', '1000+']

  useEffect(() => {
    fetchShopData()
  }, [])

  useEffect(() => {
    filterProducts()
  }, [products, searchTerm, selectedCategory, selectedPriceRange])

  const fetchShopData = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockUserCoins = 2340
      const mockPurchases = [
        {
          id: 1,
          productId: 5,
          productName: 'Double XP Weekend',
          purchaseDate: '2024-01-10T14:30:00Z',
          price: 500,
          status: 'active',
          expiresAt: '2024-01-12T23:59:59Z'
        },
        {
          id: 2,
          productId: 12,
          productName: 'Gold Avatar Frame',
          purchaseDate: '2024-01-08T10:15:00Z',
          price: 200,
          status: 'permanent',
          expiresAt: null
        }
      ]

      const mockProducts = [
        {
          id: 1,
          name: 'Double XP Weekend',
          description: 'Get double XP on all lessons and activities for 48 hours',
          category: 'power-ups',
          price: 500,
          currency: 'coins',
          icon: '⚡',
          rarity: 'rare',
          isLimited: true,
          stock: 10,
          isActive: true,
          duration: '48 hours',
          benefits: ['2x XP on all activities', 'Stacks with other bonuses', 'Instant activation'],
          tags: ['xp', 'boost', 'weekend'],
          discount: 0,
          originalPrice: 750
        },
        {
          id: 2,
          name: 'Streak Freeze',
          description: 'Protect your learning streak for 7 days even if you miss a day',
          category: 'power-ups',
          price: 300,
          currency: 'coins',
          icon: '❄️',
          rarity: 'uncommon',
          isLimited: false,
          stock: null,
          isActive: true,
          duration: '7 days',
          benefits: ['Protects streak for 7 days', 'No penalty for missed days', 'Peace of mind'],
          tags: ['streak', 'protection', 'freeze'],
          discount: 0,
          originalPrice: null
        },
        {
          id: 3,
          name: 'Instant Lesson Complete',
          description: 'Instantly complete any lesson without going through the content',
          category: 'boosts',
          price: 100,
          currency: 'coins',
          icon: '⚡',
          rarity: 'common',
          isLimited: false,
          stock: null,
          isActive: true,
          duration: 'single use',
          benefits: ['Skip lesson content', 'Get XP immediately', 'Save time'],
          tags: ['lesson', 'skip', 'instant'],
          discount: 0,
          originalPrice: null
        },
        {
          id: 4,
          name: 'Vocabulary Pack Pro',
          description: 'Unlock 500 advanced vocabulary words with examples and audio',
          category: 'content',
          price: 750,
          currency: 'coins',
          icon: '📚',
          rarity: 'rare',
          isLimited: false,
          stock: null,
          isActive: true,
          duration: 'permanent',
          benefits: ['500 advanced words', 'Audio pronunciations', 'Example sentences', 'Spaced repetition'],
          tags: ['vocabulary', 'advanced', 'permanent'],
          discount: 25,
          originalPrice: 1000
        },
        {
          id: 5,
          name: 'Gold Avatar Frame',
          description: 'Customize your profile with a premium gold avatar frame',
          category: 'customization',
          price: 200,
          currency: 'coins',
          icon: '👑',
          rarity: 'uncommon',
          isLimited: false,
          stock: null,
          isActive: true,
          duration: 'permanent',
          benefits: ['Gold avatar frame', 'Premium badge', 'Profile customization'],
          tags: ['avatar', 'customization', 'gold'],
          discount: 0,
          originalPrice: null
        },
        {
          id: 6,
          name: 'Test Answer Reveal',
          description: 'Reveal the correct answer to any test question (5 uses)',
          category: 'boosts',
          price: 150,
          currency: 'coins',
          icon: '🎯',
          rarity: 'common',
          isLimited: false,
          stock: null,
          isActive: true,
          duration: '5 uses',
          benefits: ['Reveal correct answers', '5 uses per purchase', 'Test assistance'],
          tags: ['test', 'answers', 'help'],
          discount: 0,
          originalPrice: null
        },
        {
          id: 7,
          name: 'Mystery Box',
          description: 'Random surprise item worth 100-1000 coins',
          category: 'special',
          price: 250,
          currency: 'coins',
          icon: '🎁',
          rarity: 'epic',
          isLimited: true,
          stock: 50,
          isActive: true,
          duration: 'instant',
          benefits: ['Random reward', 'Chance for rare items', 'Exciting surprises'],
          tags: ['mystery', 'random', 'surprise'],
          discount: 0,
          originalPrice: null
        },
        {
          id: 8,
          name: 'Premium Profile Theme',
          description: 'Unlock exclusive profile themes and backgrounds',
          category: 'customization',
          price: 400,
          currency: 'coins',
          icon: '🎨',
          rarity: 'rare',
          isLimited: false,
          stock: null,
          isActive: true,
          duration: 'permanent',
          benefits: ['5 premium themes', 'Custom backgrounds', 'Profile customization'],
          tags: ['theme', 'profile', 'customization'],
          discount: 20,
          originalPrice: 500
        },
        {
          id: 9,
          name: 'Learning Streak Multiplier',
          description: 'Get 3x streak bonuses for 30 days',
          category: 'power-ups',
          price: 800,
          currency: 'coins',
          icon: '🔥',
          rarity: 'epic',
          isLimited: true,
          stock: 5,
          isActive: true,
          duration: '30 days',
          benefits: ['3x streak bonuses', 'Faster progression', 'Exclusive badge'],
          tags: ['streak', 'multiplier', 'bonus'],
          discount: 0,
          originalPrice: null
        },
        {
          id: 10,
          name: 'All Access Pass',
          description: 'Unlock all premium features for 30 days',
          category: 'special',
          price: 1500,
          currency: 'coins',
          icon: '💎',
          rarity: 'legendary',
          isLimited: false,
          stock: null,
          isActive: true,
          duration: '30 days',
          benefits: ['All premium features', 'No ads', 'Priority support', 'Exclusive content'],
          tags: ['premium', 'all-access', 'vip'],
          discount: 40,
          originalPrice: 2500
        },
        {
          id: 11,
          name: 'Grammar Guru Pack',
          description: 'Advanced grammar lessons with exercises and tests',
          category: 'content',
          price: 600,
          currency: 'coins',
          icon: '📖',
          rarity: 'uncommon',
          isLimited: false,
          stock: null,
          isActive: true,
          duration: 'permanent',
          benefits: ['50 grammar lessons', 'Interactive exercises', 'Progress tracking'],
          tags: ['grammar', 'lessons', 'advanced'],
          discount: 0,
          originalPrice: null
        },
        {
          id: 12,
          name: 'Conversation Starter Pack',
          description: '100 conversation prompts with native speaker audio',
          category: 'content',
          price: 350,
          currency: 'coins',
          icon: '💬',
          rarity: 'common',
          isLimited: false,
          stock: null,
          isActive: true,
          duration: 'permanent',
          benefits: ['100 conversation prompts', 'Native audio', 'Practice topics'],
          tags: ['conversation', 'speaking', 'practice'],
          discount: 0,
          originalPrice: null
        }
      ]
      
      setProducts(mockProducts)
      setUserCoins(mockUserCoins)
      setUserPurchases(mockPurchases)
    } catch (error) {
      toast.error('Failed to load shop data')
    } finally {
      setIsLoading(false)
    }
  }

  const filterProducts = () => {
    let filtered = products

    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory)
    }

    if (selectedPriceRange !== 'all') {
      const [min, max] = selectedPriceRange.split('-').map(p => p === '+' ? Infinity : parseInt(p))
      filtered = filtered.filter(product => {
        if (max === undefined) return product.price >= min
        return product.price >= min && product.price <= max
      })
    }

    return filtered
  }

  const handlePurchase = async (product) => {
    if (userCoins < product.price) {
      toast.error('Insufficient coins!')
      return
    }

    setSelectedProduct(product)
    setShowPurchaseModal(true)
  }

  const confirmPurchase = async () => {
    if (!selectedProduct) return

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setUserCoins(prev => prev - selectedProduct.price)
      setUserPurchases(prev => [
        ...prev,
        {
          id: prev.length + 1,
          productId: selectedProduct.id,
          productName: selectedProduct.name,
          purchaseDate: new Date().toISOString(),
          price: selectedProduct.price,
          status: 'active',
          expiresAt: selectedProduct.duration === 'permanent' ? null : new Date(Date.now() + 86400000 * 7).toISOString()
        }
      ])
      
      setShowPurchaseModal(false)
      setSelectedProduct(null)
      toast.success(`Successfully purchased ${selectedProduct.name}!`)
    } catch (error) {
      toast.error('Failed to complete purchase')
    }
  }

  const getCategoryColor = (category) => {
    const colors = {
      'power-ups': 'bg-blue-100 text-blue-800',
      'customization': 'bg-purple-100 text-purple-800',
      'content': 'bg-green-100 text-green-800',
      'boosts': 'bg-orange-100 text-orange-800',
      'special': 'bg-yellow-100 text-yellow-800'
    }
    return colors[category] || 'bg-gray-100 text-gray-800'
  }

  const getRarityColor = (rarity) => {
    const colors = {
      'common': 'bg-gray-100 text-gray-800',
      'uncommon': 'bg-green-100 text-green-800',
      'rare': 'bg-blue-100 text-blue-800',
      'epic': 'bg-purple-100 text-purple-800',
      'legendary': 'bg-yellow-100 text-yellow-800'
    }
    return colors[rarity] || 'bg-gray-100 text-gray-800'
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const filteredProducts = filterProducts()

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Coin Shop</h1>
            <p className="text-lg text-gray-600">Spend your coins on power-ups, customization, and more!</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white px-6 py-3 rounded-lg flex items-center">
              <Coins className="w-6 h-6 mr-2" />
              <span className="text-xl font-bold">{userCoins.toLocaleString()}</span>
            </div>
            <Link
              to="/earn-coins"
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Earn More Coins
            </Link>
          </div>
        </div>

        {/* Featured Items */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Featured Items</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.filter(p => p.isLimited || p.discount > 0).slice(0, 3).map((product) => (
              <div key={product.id} className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-3xl">{product.icon}</div>
                  {product.discount > 0 && (
                    <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                      -{product.discount}%
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                <p className="text-white text-opacity-90 text-sm mb-4">{product.description}</p>
                <div className="flex items-center justify-between">
                  <div>
                    {product.discount > 0 && (
                      <span className="text-sm line-through text-white text-opacity-60">
                        {product.originalPrice} coins
                      </span>
                    )}
                    <div className="text-2xl font-bold">{product.price} coins</div>
                  </div>
                  <button
                    onClick={() => handlePurchase(product)}
                    className="px-4 py-2 bg-white text-purple-600 rounded-lg hover:bg-gray-100 font-medium"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex flex-wrap gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Category:</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Price:</span>
              <select
                value={selectedPriceRange}
                onChange={(e) => setSelectedPriceRange(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {priceRanges.map(range => (
                  <option key={range} value={range}>
                    {range === 'all' ? 'All' : `${range} coins`}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className={`bg-white rounded-xl shadow-sm hover:shadow-lg transition-all overflow-hidden ${
                !product.isActive ? 'opacity-50' : ''
              }`}
            >
              <div className={`h-2 ${getRarityColor(product.rarity)}`} />
              
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-3xl">{product.icon}</div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{product.name}</h3>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(product.category)}`}>
                          {product.category}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRarityColor(product.rarity)}`}>
                          {product.rarity}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {product.isLimited && product.stock !== null && (
                    <div className="text-sm text-orange-600 font-medium">
                      Only {product.stock} left!
                    </div>
                  )}
                </div>
                
                <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                
                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Duration:</span>
                    <span className="font-medium text-gray-900 capitalize">
                      {product.duration === 'permanent' ? 'Permanent' : product.duration}
                    </span>
                  </div>
                  
                  {product.discount > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Discount:</span>
                      <span className="font-medium text-green-600">-{product.discount}%</span>
                    </div>
                  )}
                </div>
                
                <div className="flex flex-wrap gap-1 mb-4">
                  {product.tags.slice(0, 3).map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t">
                  <div>
                    {product.discount > 0 && (
                      <span className="text-sm line-through text-gray-500">
                        {product.originalPrice} coins
                      </span>
                    )}
                    <div className="flex items-center">
                      <Coins className="w-4 h-4 text-yellow-500 mr-1" />
                      <span className="text-xl font-bold text-gray-900">{product.price}</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => handlePurchase(product)}
                    disabled={!product.isActive || userCoins < product.price}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      !product.isActive
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : userCoins < product.price
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {userCoins < product.price ? 'Insufficient Coins' : 'Buy Now'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-600">Try adjusting your filters or check back later for new items</p>
          </div>
        )}

        {/* Purchase Modal */}
        {showPurchaseModal && selectedProduct && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl p-6 max-w-md w-full">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Confirm Purchase</h3>
              
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{selectedProduct.icon}</div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{selectedProduct.name}</h4>
                    <p className="text-sm text-gray-600">{selectedProduct.description}</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Price:</span>
                  <div className="flex items-center">
                    <Coins className="w-4 h-4 text-yellow-500 mr-1" />
                    <span className="font-medium">{selectedProduct.price}</span>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Your Balance:</span>
                  <div className="flex items-center">
                    <Coins className="w-4 h-4 text-yellow-500 mr-1" />
                    <span className="font-medium">{userCoins}</span>
                  </div>
                </div>
                <div className="flex justify-between font-semibold">
                  <span>Remaining:</span>
                  <div className="flex items-center">
                    <Coins className="w-4 h-4 text-yellow-500 mr-1" />
                    <span>{userCoins - selectedProduct.price}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowPurchaseModal(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmPurchase}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Confirm Purchase
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default CoinShopPage
