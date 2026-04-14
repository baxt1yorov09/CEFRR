"""
URL configuration for gamification app.
"""
from django.urls import path
from . import views

app_name = 'gamification'

urlpatterns = [
    # User Stats
    path('stats/', views.UserStatsView.as_view(), name='user_stats'),
    path('stats/comprehensive/', views.gamification_stats, name='gamification_stats'),
    
    # Badges
    path('badges/', views.BadgeListView.as_view(), name='badge_list'),
    path('badges/earned/', views.UserBadgeListView.as_view(), name='user_badges'),
    path('badges/progress/', views.badge_progress, name='badge_progress'),
    
    # Daily Goals
    path('goals/', views.DailyGoalView.as_view(), name='daily_goals'),
    path('goals/update/', views.UpdateDailyGoalProgressView.as_view(), name='update_daily_goals'),
    
    # Transactions
    path('transactions/coins/', views.CoinTransactionListView.as_view(), name='coin_transactions'),
    path('transactions/xp/', views.XPTransactionListView.as_view(), name='xp_transactions'),
    path('transactions/transfer/', views.transfer_coins, name='transfer_coins'),
    
    # Leaderboards
    path('leaderboards/', views.LeaderboardView.as_view(), name='leaderboard'),
    path('leaderboards/stats/', views.leaderboard_stats, name='leaderboard_stats'),
    
    # Rewards
    path('rewards/', views.RewardListView.as_view(), name='reward_list'),
    path('rewards/purchase/', views.PurchaseRewardView.as_view(), name='purchase_reward'),
    path('rewards/purchases/', views.UserRewardPurchaseListView.as_view(), name='user_purchases'),
    
    # Streak Freezes
    path('streak/freezes/', views.StreakFreezeListView.as_view(), name='streak_freezes'),
    path('streak/use-freeze/', views.use_streak_freeze, name='use_streak_freeze'),
]
