"""
Admin configuration for gamification app.
"""
from django.contrib import admin
from .models import (
    UserStats, Badge, UserBadge, DailyGoal, CoinTransaction,
    XPTransaction, Leaderboard, Reward, UserRewardPurchase, StreakFreeze
)


@admin.register(UserStats)
class UserStatsAdmin(admin.ModelAdmin):
    """User Stats admin."""
    list_display = ['user', 'total_xp', 'current_level', 'current_coins', 'current_streak', 'longest_streak']
    list_filter = ['current_level', 'current_streak', 'created_at']
    search_fields = ['user__email']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'


@admin.register(Badge)
class BadgeAdmin(admin.ModelAdmin):
    """Badge admin."""
    list_display = ['name', 'code', 'category', 'rarity', 'icon', 'is_active']
    list_filter = ['category', 'rarity', 'is_active']
    search_fields = ['name', 'description', 'code']
    list_editable = ['is_active']


@admin.register(UserBadge)
class UserBadgeAdmin(admin.ModelAdmin):
    """User Badge admin."""
    list_display = ['user', 'badge', 'earned_at', 'is_showcased']
    list_filter = ['badge__category', 'badge__rarity', 'is_showcased']
    search_fields = ['user__email', 'badge__name']
    raw_id_fields = ['user', 'badge']
    date_hierarchy = 'earned_at'


@admin.register(DailyGoal)
class DailyGoalAdmin(admin.ModelAdmin):
    """Daily Goal admin."""
    list_display = ['user', 'date', 'is_completed', 'completion_reward_given']
    list_filter = ['is_completed', 'date']
    search_fields = ['user__email']
    raw_id_fields = ['user']
    date_hierarchy = 'date'


@admin.register(CoinTransaction)
class CoinTransactionAdmin(admin.ModelAdmin):
    """Coin Transaction admin."""
    list_display = ['user', 'transaction_type', 'amount', 'description', 'created_at']
    list_filter = ['transaction_type', 'created_at']
    search_fields = ['user__email', 'description']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'


@admin.register(XPTransaction)
class XPTransactionAdmin(admin.ModelAdmin):
    """XP Transaction admin."""
    list_display = ['user', 'amount', 'reason', 'created_at']
    search_fields = ['user__email', 'reason']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'


@admin.register(Leaderboard)
class LeaderboardAdmin(admin.ModelAdmin):
    """Leaderboard admin."""
    list_display = ['user', 'leaderboard_type', 'metric', 'rank', 'score', 'period_start']
    list_filter = ['leaderboard_type', 'metric', 'period_start']
    search_fields = ['user__email']
    raw_id_fields = ['user']
    date_hierarchy = 'period_start'


@admin.register(Reward)
class RewardAdmin(admin.ModelAdmin):
    """Reward admin."""
    list_display = ['name', 'reward_type', 'coin_cost', 'duration_days', 'is_active', 'is_featured']
    list_filter = ['reward_type', 'is_active', 'is_featured']
    search_fields = ['name', 'description']
    list_editable = ['is_active', 'is_featured']


@admin.register(UserRewardPurchase)
class UserRewardPurchaseAdmin(admin.ModelAdmin):
    """User Reward Purchase admin."""
    list_display = ['user', 'reward', 'coins_spent', 'is_active', 'purchased_at']
    list_filter = ['is_active', 'purchased_at']
    search_fields = ['user__email', 'reward__name']
    raw_id_fields = ['user', 'reward']
    date_hierarchy = 'purchased_at'


@admin.register(StreakFreeze)
class StreakFreezeAdmin(admin.ModelAdmin):
    """Streak Freeze admin."""
    list_display = ['user', 'freeze_date', 'source', 'created_at']
    list_filter = ['source', 'created_at']
    search_fields = ['user__email']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'
