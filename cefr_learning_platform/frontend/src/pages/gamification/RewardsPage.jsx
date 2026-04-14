import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Coins, 
  Trophy, 
  Gift, 
  Star, 
  Zap, 
  Crown,
  Lock,
  Unlock,
  CheckCircle,
  Clock,
  Target,
  Award,
  ShoppingBag,
  Sparkles,
  Flame,
  Gem
} from 'lucide-react';

import { TopNavbar, Sidebar } from '../../components/ui/Navigation';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const RewardsPage = () => {
  const [activeTab, setActiveTab] = useState('available');
  const [userCoins] = useState(2450);

  const rewardCategories = [
    {
      id: 'available',
      label: 'Available Rewards',
      icon: <Gift className="w-4 h-4" />
    },
    {
      id: 'claimed',
      label: 'Claimed Rewards',
      icon: <CheckCircle className="w-4 h-4" />
    },
    {
      id: 'locked',
      label: 'Locked Rewards',
      icon: <Lock className="w-4 h-4" />
    }
  ];

  const availableRewards = [
    {
      id: 1,
      title: 'Premium Lesson Pack',
      description: 'Unlock 5 premium lessons',
      cost: 500,
      icon: <Trophy className="w-8 h-8 text-yellow-500" />,
      category: 'Lessons',
      rarity: 'common',
      claimed: false
    },
    {
      id: 2,
      title: 'Study Streak Bonus',
      description: '7-day streak achievement',
      cost: 300,
      icon: <Flame className="w-8 h-8 text-orange-500" />,
      category: 'Achievements',
      rarity: 'common',
      claimed: false
    },
    {
      id: 3,
      title: 'VIP Badge',
      description: 'Exclusive VIP status for 30 days',
      cost: 1000,
      icon: <Crown className="w-8 h-8 text-purple-500" />,
      category: 'Status',
      rarity: 'rare',
      claimed: false
    },
    {
      id: 4,
      title: 'Double XP Weekend',
      description: '2x XP for all activities',
      cost: 750,
      icon: <Zap className="w-8 h-8 text-blue-500" />,
      category: 'Boosts',
      rarity: 'uncommon',
      claimed: false
    },
    {
      id: 5,
      title: 'Custom Avatar Frame',
      description: 'Exclusive avatar customization',
      cost: 1500,
      icon: <Sparkles className="w-8 h-8 text-pink-500" />,
      category: 'Customization',
      rarity: 'epic',
      claimed: false
    },
    {
      id: 6,
      title: 'Grammar Master Certificate',
      description: 'Official completion certificate',
      cost: 2000,
      icon: <Award className="w-8 h-8 text-green-500" />,
      category: 'Certificates',
      rarity: 'rare',
      claimed: false
    }
  ];

  const claimedRewards = [
    {
      id: 7,
      title: 'Welcome Bonus',
      description: 'Starting reward',
      cost: 100,
      icon: <Gift className="w-8 h-8 text-gray-400" />,
      category: 'Welcome',
      rarity: 'common',
      claimed: true,
      claimedAt: '2024-01-15'
    },
    {
      id: 8,
      title: 'First Lesson Complete',
      description: 'Complete your first lesson',
      cost: 50,
      icon: <CheckCircle className="w-8 h-8 text-gray-400" />,
      category: 'Achievements',
      rarity: 'common',
      claimed: true,
      claimedAt: '2024-01-16'
    }
  ];

  const lockedRewards = [
    {
      id: 9,
      title: 'Diamond Status',
      description: 'Unlock at Level 50',
      cost: 5000,
      icon: <Gem className="w-8 h-8 text-gray-400" />,
      category: 'Status',
      rarity: 'legendary',
      locked: true,
      requirement: 'Reach Level 50'
    },
    {
      id: 10,
      title: 'Teacher Access',
      description: 'Become a certified teacher',
      cost: 10000,
      icon: <Crown className="w-8 h-8 text-gray-400" />,
      category: 'Special',
      rarity: 'legendary',
      locked: true,
      requirement: 'Complete Teacher Certification'
    }
  ];

  const getRarityColor = (rarity) => {
    const colors = {
      common: 'border-gray-300 bg-gray-50',
      uncommon: 'border-green-300 bg-green-50',
      rare: 'border-blue-300 bg-blue-50',
      epic: 'border-purple-300 bg-purple-50',
      legendary: 'border-yellow-300 bg-yellow-50'
    };
    return colors[rarity] || 'border-gray-300 bg-gray-50';
  };

  const getRarityBadge = (rarity) => {
    const badges = {
      common: { text: 'Common', color: 'bg-gray-100 text-gray-600' },
      uncommon: { text: 'Uncommon', color: 'bg-green-100 text-green-600' },
      rare: { text: 'Rare', color: 'bg-blue-100 text-blue-600' },
      epic: { text: 'Epic', color: 'bg-purple-100 text-purple-600' },
      legendary: { text: 'Legendary', color: 'bg-yellow-100 text-yellow-600' }
    };
    return badges[rarity] || badges.common;
  };

  const getCurrentRewards = () => {
    switch (activeTab) {
      case 'available':
        return availableRewards;
      case 'claimed':
        return claimedRewards;
      case 'locked':
        return lockedRewards;
      default:
        return availableRewards;
    }
  };

  const handleClaimReward = (rewardId) => {
    console.log('Claiming reward:', rewardId);
    // Add claim logic here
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
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  Rewards & Achievements
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  Earn coins and unlock exclusive rewards
                </p>
              </div>
              
              {/* Coin Balance */}
              <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
                    <Coins className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Your Balance</p>
                    <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                      {userCoins.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-6">
              {rewardCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveTab(category.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    activeTab === category.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  {category.icon}
                  {category.label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Rewards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {getCurrentRewards().map((reward, index) => (
              <motion.div
                key={reward.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={`h-full ${getRarityColor(reward.rarity)} border-2`}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-white dark:bg-gray-800">
                          {reward.icon}
                        </div>
                        <div>
                          <CardTitle className="text-lg">{reward.title}</CardTitle>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {reward.category}
                          </p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getRarityBadge(reward.rarity).color}`}>
                        {getRarityBadge(reward.rarity).text}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      {reward.description}
                    </p>
                    
                    {reward.claimed && (
                      <div className="mb-4 p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <p className="text-sm text-green-600 dark:text-green-400">
                          Claimed on {reward.claimedAt}
                        </p>
                      </div>
                    )}
                    
                    {reward.locked && (
                      <div className="mb-4 p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          <Lock className="w-4 h-4 inline mr-1" />
                          {reward.requirement}
                        </p>
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Coins className="w-4 h-4 text-yellow-500" />
                        <span className="font-bold text-gray-900 dark:text-gray-100">
                          {reward.cost.toLocaleString()}
                        </span>
                      </div>
                      
                      {reward.claimed ? (
                        <Button variant="outline" disabled>
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Claimed
                        </Button>
                      ) : reward.locked ? (
                        <Button variant="outline" disabled>
                          <Lock className="w-4 h-4 mr-2" />
                          Locked
                        </Button>
                      ) : (
                        <Button 
                          onClick={() => handleClaimReward(reward.id)}
                          disabled={userCoins < reward.cost}
                          className={userCoins < reward.cost ? 'opacity-50 cursor-not-allowed' : ''}
                        >
                          <ShoppingBag className="w-4 h-4 mr-2" />
                          Claim
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Empty State */}
          {getCurrentRewards().length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <Gift className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                No rewards yet
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Keep learning and earning coins to unlock rewards!
              </p>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
};

export default RewardsPage;
